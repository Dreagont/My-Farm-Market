import { anchor } from '../core/clock';
import type { Words } from '../core/rng';
import { plotId } from '../core/ids';
import { starter } from '../content/foundation';
import { heartbeatMs } from '../platform/ownership';
import { openDatabase, previewDatabase } from '../platform/save/database';
import { SaveCoordinator } from '../platform/save/saveCoordinator';
import { importSave, maxBytes } from '../platform/saveTransfer';
import type { Command } from '../sim/commands';
import { newGame } from '../sim/newGame';
import { farm, summary } from '../sim/queries';
import { download } from '../ui/SavePanel';
import { titleScreen, type TitleModel } from '../ui/TitleScreen';
import { loadGame } from './loadGame';

const clock = { nowUtcMs: () => Date.now(), nowMonotonicMs: () => performance.now() };
export async function mountProfile(root: HTMLElement) {
  const db = await openDatabase(previewDatabase);
  const owner = crypto.randomUUID();
  const host = new SaveCoordinator(db, owner, clock.nowUtcMs);
  const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel(previewDatabase);
  let now = anchor(clock),
    screen: TitleModel['screen'] = 'home';
  let active = false,
    disposed = false,
    busy = false,
    claim = true;
  let warning = '',
    message = '';
  let preview: string | undefined, base: string | undefined;
  await host.heartbeat(true);
  let disk = await host.refresh(),
    loaded = loadGame(disk);
  const ui = titleScreen(root, send);
  function render() {
    const p = host.state ? farm(host.state) : undefined;
    root.closest('.boot-shell')?.classList.toggle('compact', disk.compact);
    ui.draw({
      profile: p,
      writer: host.writer,
      blocked: host.blocked,
      incompatible: loaded.incompatible,
      recovery: loaded.recovery,
      damaged: loaded.recovery || disk.damaged !== undefined,
      backups: loaded.backups.map((b) => summary(b.state)),
      preview: preview ? summary(importSave(preview)) : undefined,
      screen,
      compact: disk.compact,
      message: host.dirty ? 'Đang chờ lưu…' : message,
      warning: warning || loaded.current.error || '',
    });
  }
  function enqueue(job: () => Promise<void>) {
    return host.run(async () => {
      if (disposed) return;
      try {
        await job();
      } catch (e) {
        if (host.blocked) {
          warning =
            'Không thể lưu. Kiểm tra dung lượng và quyền ghi. ' +
            (host.lastSaved !== undefined
              ? 'Lần lưu cuối ' + new Date(host.lastSaved).toLocaleString('vi-VN')
              : '');
          message = '';
        } else warning = e instanceof Error ? e.message : 'Không thể đọc hồ sơ.';
      }
      if (!disposed) render();
    });
  }
  async function reload() {
    disk = await host.refresh();
    loaded = loadGame(disk);
    preview = undefined;
    active = false;
    screen = 'home';
  }
  async function start() {
    const s = host.state;
    if (!s) return;
    const coins = s.wallet.coins,
      sold = s.stats.sold;
    now = anchor(clock);
    if (now() < s.header.simulatedThroughUtc) warning = 'Đồng hồ lùi. Giữ mốc thời gian đã lưu.';
    await host.tick(now(), 'offline', true);
    if (s.stats.sold > sold)
      message =
        'Trong lúc vắng, đã bán ' + (s.stats.sold - sold) + ' món, thu ' + (s.wallet.coins - coins) + ' xu.';
    screen = 'play';
    active = true;
  }
  async function flush() {
    if (active) await host.tick(now(), 'online', true);
  }
  async function heartbeat() {
    const changed = await host.heartbeat(claim);
    if (changed) {
      const resume = active;
      await reload();
      if (resume && host.writer) await start();
    } else if (!host.writer && screen === 'home') await reload();
  }
  async function command(action: string) {
    if (!host.state || !active || !host.writer || host.blocked) return;
    const p = farm(host.state);
    const common = { commandId: crypto.randomUUID(), expectedRevision: p.revision, targetId: p.fieldId };
    let c: Command;
    switch (action) {
      case 'plant':
        c = { ...common, type: 'Plant', payload: { cropId: starter.id } };
        break;
      case 'harvest':
      case 'pending':
        c = {
          ...common,
          type: action === 'harvest' ? 'Harvest' : 'CollectPending',
          payload: { cycleId: p.cycleId },
        };
        break;
      case 'stock':
        c = {
          ...common,
          type: 'StockShelf',
          targetId: p.storeId,
          payload: { sku: starter.id, qty: String(p.stock) },
        };
        break;
      case 'buy':
        c = {
          ...common,
          type: 'PurchasePlot',
          targetId: plotId('farm_home', 0, 1),
          payload: { price: String(p.land) },
        };
        break;
      default:
        return;
    }
    const r = await host.dispatch(c, now());
    if (!r.ok) {
      if (r.code === 'SAVE_FAILED') throw Error(r.code);
      warning =
        r.code === 'CAPACITY_FULL'
          ? 'Kho đã đầy. Hãy bày hàng lên kệ.'
          : 'Không thực hiện được. Kiểm tra lại hồ sơ.';
    } else message = 'Đã lưu · Lần ghi ' + r.revision;
  }
  async function handle(action: string, input?: File | string) {
    if (!host.blocked) {
      warning = '';
      message = '';
    }
    if (action === 'export') {
      if (!host.blocked) {
        if (active) await flush();
        else if (host.writer && screen === 'home') await host.tick(Date.now(), 'offline', true);
      }
      if (host.durable && host.state) download(host.durable, host.state.header.farmName);
      return;
    }
    if (action === 'damaged') {
      download(
        JSON.stringify({ current: disk.main, backups: disk.backups, previous: disk.damaged }),
        'du-lieu-loi',
      );
      return;
    }
    if (action === 'claim') {
      claim = true;
      await heartbeat();
      if (!host.writer) {
        channel?.postMessage({ type: 'request', owner });
        message = 'Đang chờ tab kia lưu và chuyển quyền.';
      }
      return;
    }
    if (action === 'refresh') {
      await reload();
      return;
    }
    if (action === 'continue') {
      await start();
      return;
    }
    if (action === 'back') {
      await flush();
      await reload();
      if (host.writer && host.state && !host.blocked) message = 'Đã lưu trên máy này.';
      return;
    }
    if (!host.writer || loaded.incompatible) return;
    if (action === 'retry') {
      await host.retry(now(), active ? 'online' : 'offline', disk.compact);
      warning = '';
      message = 'Đã kiểm tra quyền ghi. Vui lòng thực hiện lại thao tác.';
      return;
    }
    if (host.blocked) return;
    if (action === 'compact') {
      try {
        await host.settings(!disk.compact);
        disk.compact = !disk.compact;
      } catch {
        warning = 'Không thể lưu cài đặt. Hãy kiểm tra quyền ghi và thử lại.';
      }
      return;
    }
    if (action === 'new') {
      screen = 'new';
      base = host.durable;
      return;
    }
    if (action === 'file' || action.startsWith('restore-')) {
      let text: string;
      if (input instanceof File) {
        if (input.size > maxBytes) throw Error('Tệp vượt 16 MiB.');
        text = await input.text();
      } else text = loaded.backups[Number(action.slice(8))]!.raw;
      importSave(text);
      preview = text;
      base = host.durable;
      screen = 'preview';
      return;
    }
    if (action === 'create' || action === 'confirm') {
      const create = action === 'create';
      if (create && (typeof input !== 'string' || !input.trim())) throw Error('Hãy nhập tên nông trại.');
      const next = create
        ? newGame(
            crypto.randomUUID(),
            String(input),
            Date.now(),
            Array.from(crypto.getRandomValues(new Uint32Array(4))) as Words,
          )
        : importSave(preview!);
      const sold = next.stats.sold;
      await host.replace(next, base);
      await reload();
      now = anchor(clock);
      active = true;
      screen = 'play';
      message = 'Đã lưu trên máy này.';
      if (host.state && host.state.stats.sold > sold)
        message += ' Đã bán thêm ' + (host.state.stats.sold - sold) + ' món trong lúc vắng.';
      return;
    }
    await command(action);
  }
  function send(action: string, input?: File | string) {
    if (busy) return;
    busy = true;
    void enqueue(() => handle(action, input)).finally(() => {
      busy = false;
    });
  }
  const pulse = setInterval(() => {
    if (active && host.writer && !document.hidden && !host.blocked)
      void enqueue(() => host.tick(now(), 'online'));
  }, 250);
  const lease = setInterval(() => {
    void enqueue(heartbeat);
  }, heartbeatMs);
  const focus = () => {
    void enqueue(heartbeat);
  };
  const visibility = () => {
    const hidden = document.hidden;
    void enqueue(async () => {
      if (hidden) await flush();
      else {
        await heartbeat();
        if (active) await start();
      }
    });
  };
  const leave = () => {
    void enqueue(async () => {
      await flush();
      await host.release();
    });
  };
  if (channel)
    channel.onmessage = ({ data }) => {
      void enqueue(async () => {
        if (data?.type === 'request' && host.writer) {
          await flush();
          claim = false;
          await host.release();
          await reload();
          channel.postMessage({ type: 'released', owner: data.owner });
        } else if (data?.type === 'released' && data.owner === owner) await heartbeat();
      });
    };
  document.addEventListener('visibilitychange', visibility);
  window.addEventListener('focus', focus);
  window.addEventListener('pagehide', leave);
  window.addEventListener('pageshow', focus);
  render();
  return () => {
    disposed = true;
    clearInterval(pulse);
    clearInterval(lease);
    channel?.close();
    ui.dispose();
    document.removeEventListener('visibilitychange', visibility);
    window.removeEventListener('focus', focus);
    window.removeEventListener('pagehide', leave);
    window.removeEventListener('pageshow', focus);
    void host.run(async () => {
      try {
        await flush();
        await host.release();
      } finally {
        db.close();
      }
    });
  };
}
