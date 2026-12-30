import { releaseEntry } from '../ui/profileScope';
import { units } from '../ui/components/controls';
import { anchor } from '../core/clock';
import type { Words } from '../core/rng';
import { pressId } from '../content/slices/familySlice';
import type { Play } from './world';
import type { Intent } from '../view/world/InteractionController';
import { starter } from '../content/foundation';
import { heartbeatMs } from '../platform/ownership';
import { openDatabase, previewDatabase, releaseDatabase } from '../platform/save/database';
import { SaveCoordinator } from '../platform/save/saveCoordinator';
import { importSave, maxBytes, SaveInputError } from '../platform/saveTransfer';
import type { Command } from '../sim/commands';
import { newGame } from '../sim/newGame';
import { farm, summary } from '../sim/queries';
import { download } from '../ui/SavePanel';
import { titleScreen, type TitleModel } from '../ui/TitleScreen';
import { loadGame } from './loadGame';

const clock = { nowUtcMs: () => Date.now(), nowMonotonicMs: () => performance.now() };
export async function mountProfile(root: HTMLElement, project: (play: Play | undefined) => void) {
  const scope = releaseEntry ? releaseDatabase : previewDatabase;
  const db = await openDatabase(scope);
  const owner = crypto.randomUUID();
  const host = new SaveCoordinator(db, owner, clock.nowUtcMs);
  const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel(scope);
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
    const p = host.state ? farm(host.state, host.epoch) : undefined;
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
      message: host.dirty ? 'Autosave active' : message,
      warning: warning || loaded.current.error || '',
    });
    project(screen === 'play' && p ? { farm: p, write: host.writer && !host.blocked, send } : undefined);
  }
  function enqueue(job: () => Promise<void>) {
    return host.run(async () => {
      if (disposed) return;
      try {
        await job();
      } catch (e) {
        if (host.blocked) {
          warning =
            'Could not save. Check storage space and permissions. ' +
            (host.lastSaved !== undefined
              ? 'Last saved ' + new Date(host.lastSaved).toLocaleString('en-US')
              : '');
          message = '';
        } else warning = e instanceof SaveInputError ? e.message : 'Unable to read your farm. Try again.';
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
    if (now() < s.header.simulatedThroughUtc) warning = 'Your clock moved back. The saved time is unchanged.';
    await host.tick(now(), 'offline', true);
    const resumed = host.state!;
    if (resumed.stats.sold > sold)
      message =
        'While away, you sold ' +
        units(resumed.stats.sold - sold, 'item') +
        ' for ' +
        units(resumed.wallet.coins - coins, 'coin') +
        '.';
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
  async function command(action: string, input?: string) {
    if (!host.state || !active || !host.writer || host.blocked) return;
    const p = farm(host.state, host.epoch);
    let field = p.fields[0]!;
    if (input && action !== 'command' && action !== 'buy' && action !== 'quantity' && action !== 'cancel') {
      const intent = JSON.parse(input) as Intent;
      field = p.fields.find((f) => f.plot && f.id === intent.entity) ?? field;
      if (
        intent.action !== action ||
        intent.entity !== (action === 'stock' ? p.storeId : field.id) ||
        (action === 'stock' ? intent.quantity !== String(p.stock) : intent.cycle !== field.cycleId)
      ) {
        warning = 'This place changed. Check the current action.';
        return;
      }
    }
    const common = { commandId: crypto.randomUUID(), expectedRevision: p.revision, targetId: field.id };
    let c: Command;
    switch (action) {
      case 'command':
        c = { ...JSON.parse(input!), commandId: common.commandId } as Command;
        break;
      case 'plant':
        c = { ...common, type: 'Plant', payload: { cropId: starter.id } };
        break;
      case 'reserve':
      case 'start':
        c = {
          ...common,
          targetId: pressId,
          type: action === 'reserve' ? 'ReserveJuicer' : 'StartJuicer',
          payload: { recipe: 'apple_juice' },
        };
        break;
      case 'water':
        c = { ...common, type: 'WaterField', payload: { cycleId: field.cycleId } };
        break;
      case 'harvest':
      case 'pending':
        c = {
          ...common,
          type: action === 'harvest' ? 'Harvest' : 'CollectPending',
          payload: { cycleId: field.cycleId },
        };
        break;
      case 'cancel':
        c = { ...common, type: 'CancelCrop', payload: { cycleId: input ?? '', confirmed: true } };
        break;
      case 'quantity':
      case 'stock':
        c = {
          ...common,
          type: 'StockShelf',
          targetId: p.storeId,
          payload: { sku: starter.id, qty: action === 'quantity' ? (input ?? '') : String(p.stock) },
        };
        break;
      case 'buy':
        c = {
          ...common,
          type: 'PurchasePlot',
          targetId: input ?? '',
          payload: { price: String(p.land) },
        };
        break;
      default:
        return;
    }
    const r = await host.dispatch(c, now());
    if (!r.ok) {
      if (r.code === 'SAVE_FAILED') throw Error(r.code);
      const reasons: Record<string, string> = {
        NOT_UNLOCKED: 'Review the requirements or unlock this product first.',
        LANE_FULL: 'This lane already has two cashiers.',
        COLD_DISPLAY_REQUIRED: 'Use a chilled display for milk or cheese.',
        MIGRATION_CAPACITY: 'There are not enough market bays. Your farm has not moved.',
        PIN_LIMIT: 'Unpin a find before keeping another exact specimen.',
        PROTECTED: 'This find is protected. Review its current location first.',
        ALREADY_CLAIMED: 'You already collected this Apple pack.',
        MEGA_PENDING: 'Choose Sell or Display before continuing.',
        LOCKED: 'Check your sale history, land and event requirements.',
        LIMIT_REACHED: 'This crop has already received five doses.',
        COOLDOWN: 'Wait for the watering timer to finish.',
        NOT_READY: 'Check the remaining time and try again.',
        CAPACITY_FULL: 'Storage is full. Stock the shelf first.',
        STALE_STATE: 'Your farm changed. Review the updated values and try again.',
        NOT_ENOUGH_MONEY: 'Earn more coins at the stall first.',
        NOT_ENOUGH_ITEMS: 'Check available stock and reserved items.',
        UNREAD_CHEST: 'Review your previous chest first.',
        BUSY_FIELD: 'Clear the crop and collect pending goods before packing.',
        OCCUPIED: 'Choose an empty plot.',
        INVALID_PLOT: 'Select a connected plot inside Family Farm.',
        PATH_BLOCKED: 'Keep the entrance and walking route clear.',
        INVALID_CROP: 'Check the seed and building type before planting.',
        USE_STORED: 'Place the matching building from the depot first.',
        EXPIRED_OFFER: 'The offer changed. Review the new supplies.',
        READ_ONLY_TAB: 'Another tab controls this save. Request control to continue.',
      };
      warning = reasons[r.code] ?? 'The action is unavailable. Refresh your farm and try again.';
    } else message = 'Saved · Revision ' + BigInt(r.revision).toLocaleString('en-US');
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
        'damaged-data',
      );
      return;
    }
    if (action === 'claim') {
      claim = true;
      await heartbeat();
      if (!host.writer) {
        channel?.postMessage({ type: 'request', owner });
        message = 'Waiting for the other tab to save and transfer control.';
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
      if (host.writer && host.state && !host.blocked) message = 'Saved on this computer.';
      return;
    }
    if (!host.writer || loaded.incompatible) return;
    if (action === 'retry') {
      await host.retry(now(), active ? 'online' : 'offline', disk.compact);
      warning = '';
      message = 'Storage is available. Try your action again.';
      return;
    }
    if (host.blocked) return;
    if (action === 'compact') {
      try {
        await host.settings(!disk.compact);
        disk.compact = !disk.compact;
      } catch {
        warning = 'Could not save settings. Check storage permissions and retry.';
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
        if (input.size > maxBytes)
          throw new SaveInputError('Choose a save file smaller than or equal to 16 MiB.');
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
      if (create && (typeof input !== 'string' || !input.trim()))
        throw new SaveInputError('Enter a farm name.');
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
      message = 'Saved on this computer.';
      if (host.state && host.state.stats.sold > sold)
        message += ' You sold ' + units(host.state.stats.sold - sold, 'item') + ' while away.';
      return;
    }
    await command(action, typeof input === 'string' ? input : undefined);
  }
  function send(action: string, input?: File | string) {
    if (busy) return;
    busy = true;
    // A till can finish an autosave while a management click waits in this
    // writer's queue. Bind that click to the current revision only if this
    // writer, save, layout and last accepted player command are unchanged.
    const seen = host.state,
      epoch = host.epoch;
    void enqueue(() => {
      const latest = host.state;
      if (
        action === 'command' &&
        typeof input === 'string' &&
        seen?.store.market &&
        latest &&
        seen !== latest &&
        host.epoch === epoch &&
        seen.header.saveId === latest.header.saveId &&
        seen.world.layoutRevision === latest.world.layoutRevision &&
        seen.receipts.at(-1)?.commandId === latest.receipts.at(-1)?.commandId
      ) {
        const order = JSON.parse(input) as Command;
        if (
          order.expectedRevision === String(seen.header.revision) &&
          ['Train', 'Hire', 'AssignWorker', 'AssignShelfProduct', 'ApplyStoreLayout', 'OpeningRush'].includes(
            order.type,
          )
        ) {
          order.expectedRevision = String(latest.header.revision);
          input = JSON.stringify(order);
        }
      }
      return handle(action, input);
    }).finally(() => {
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
