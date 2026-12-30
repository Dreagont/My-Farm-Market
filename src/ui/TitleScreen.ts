import { toolIcon } from './toolIcon';
import { cropName } from '../content/crops';
import { balance } from '../content/catalog';
import { starter } from '../content/foundation';
import { frontier, familyMap as starterMap, district } from '../content/world';
import { control, number, units } from './components/controls';
import { describe, type Profile } from './SavePanel';
import type { farm } from '../sim/queries';

export interface TitleModel {
  profile: ReturnType<typeof farm> | undefined;
  preview: Profile | undefined;
  backups: Profile[];
  recovery: boolean;
  damaged: boolean;
  writer: boolean;
  blocked: boolean;
  incompatible: boolean;
  screen: 'home' | 'new' | 'play' | 'preview';
  compact: boolean;
  message: string;
  warning: string;
}
export function titleScreen(root: HTMLElement, send: (action: string, input?: File | string) => void) {
  const panel = document.createElement('section');
  panel.className = 'farm-panel';
  panel.setAttribute('aria-label', 'Farm profile');
  root.append(panel);
  const node = (tag: string, text: string, cls = '') => {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = text;
    panel.append(el);
    return el;
  };
  let last = '';
  let source = 'new';
  function draw(m: TitleModel) {
    const signature = JSON.stringify(
      m.screen === 'play'
        ? {
            ...m,
            profile: { ...m.profile, utc: 0, serviceMs: 0, mega: undefined, rush: m.profile?.rush.phase },
          }
        : m,
      (_, v: unknown) => (typeof v === 'bigint' ? String(v) : v),
    );
    if (signature === last) return;
    last = signature;
    const focus =
      document.activeElement instanceof HTMLElement && panel.contains(document.activeElement)
        ? document.activeElement.dataset.action
        : undefined;
    if (focus === 'new' || focus === 'file' || focus?.startsWith('restore-')) source = focus;
    const typed = panel.querySelector<HTMLInputElement>('input[type=text]')?.value;
    // Frequent checkout updates replace these controls while Chromium can
    // still retain the preceding paint. Retire handlers before detaching.
    panel.querySelectorAll('button').forEach((b) => {
      b.onclick = null;
    });
    panel.replaceChildren();
    if (m.screen !== 'play') {
      delete panel.dataset.plot;
      delete panel.dataset.selected;
    }
    const modal = (m.screen === 'new' || m.screen === 'preview') && m.writer && !m.blocked && !m.incompatible;
    panel.setAttribute('role', modal ? 'dialog' : 'region');
    if (modal) panel.setAttribute('aria-modal', 'true');
    else panel.removeAttribute('aria-modal');
    root
      .closest('.boot-shell')
      ?.querySelectorAll<HTMLElement>('.wordmark,.demo-link,.scene-options')
      .forEach((el) => {
        el.inert = modal;
      });
    const p = m.profile,
      write = m.writer && !m.blocked && !m.incompatible;
    function button(label: string, action: string, enabled = true, primary = false, callback?: () => void) {
      const b = control(label, action, callback ?? (() => send(action)), enabled, primary);
      if (!enabled) {
        const reason = !m.writer
          ? 'Another tab controls this save.'
          : m.blocked
            ? 'Retry saving first.'
            : m.incompatible
              ? 'Open this save in a newer version.'
              : action === 'reserve'
                ? 'Needs 3 free apples.'
                : 'Earn more coins at the stall.';
        const hint = node('p', reason, 'reason');
        hint.id = 'why-' + action;
        b.setAttribute('aria-describedby', hint.id);
      }
      if (m.screen === 'play' && primary)
        b.prepend(toolIcon(action === 'water' ? 'drop' : action === 'stock' ? 'bag' : 'carrot'));
      panel.append(b);
    }
    function back() {
      button('Back', 'back');
    }
    if (m.warning) node('p', m.warning, 'warning').setAttribute('role', 'alert');
    if (m.message) node('p', m.message, 'notice').setAttribute('role', 'status');
    if (m.blocked) button('Retry save', 'retry', true, true);
    if (!m.writer) {
      node('p', 'Read only · Another tab controls this save.', 'warning');
      button('Play in this tab', 'claim');
      button('Refresh', 'refresh');
    }
    if (m.screen === 'new' && write) {
      const label = node('label', 'Farm name');
      const name = document.createElement('input');
      name.type = 'text';
      name.maxLength = 64;
      name.value = typed ?? 'My farm';
      name.dataset.action = 'name';
      label.append(name);
      if (p || m.recovery)
        node('p', 'This replaces the local farm. Export your save first to keep a copy.', 'warning');
      button('Confirm', 'create', true, true, () => send('create', name.value));
      back();
      name.onkeydown = (e) => {
        if (!e.repeat && e.key === 'Enter') send('create', name.value);
      };
    } else if (m.screen === 'preview' && m.preview && write) {
      node('h2', 'Import preview · Version 1');
      node('p', describe(m.preview), 'amount');
      if (p) node('p', 'This will replace ' + describe(p) + '. Device settings stay the same.');
      else node('p', 'Your farm changes only after confirmation.');
      button('Confirm import', 'confirm', true, true);
      back();
    } else if (m.screen === 'play' && p) {
      const stand = balance.storeTiers[p.tier - 1]!;
      const first = p.fields[0]!;
      const familyMap = p.stage === 'family' ? starterMap : district(p.stage, 'farm_home', p.variant, p.tier);
      const growingName = first.cropId ? cropName(first.cropId) : 'Carrot';
      const growingLabel =
        ({ Potato: 'Potatoes', Tomato: 'Tomatoes', Corn: 'Corn' } as Record<string, string>)[growingName] ??
        growingName + 's';
      node('h2', p.name);
      const amount = node(
        'p',
        p.coins + (p.coins === '1' ? ' coin · ' : ' coins · ') + units(p.plots, 'plot'),
        'amount',
      );
      const rank = document.createElement('span');
      rank.textContent = 'Rank ' + number(p.rank);
      amount.append(rank);
      const counts = node(
        'p',
        'Available ' +
          number(p.goods.reduce((n, t) => n + t.available, 0n)) +
          ' · On shelf: ' +
          number(p.shelf),
        'counts',
      );
      const sold = document.createElement('span');
      sold.textContent = 'Sold: ' + number(p.sold);
      counts.append(sold);
      if (p.sale) {
        const sale = p.sale;
        node(
          'p',
          'Receipt #' +
            number(p.sold) +
            ' · ' +
            number(sale.qty) +
            ' × ' +
            cropName(sale.sku) +
            ' · +' +
            units(sale.total, 'coin'),
          'paid',
        ).setAttribute('role', 'status');
      }
      node(
        'p',
        'Free starter chest · ' + cropName(starter.id) + ' unlocked · Seed level ' + number(p.seedLevel),
        'book',
      );
      if (p.tutorial.repair) node('p', p.tutorial.repair, 'warning');
      if (p.used * 5n >= p.capacity * 4n)
        node(
          'p',
          'Storage ' + number(p.used) + ' / ' + number(p.capacity) + ' · Stock the shelf to make room.',
          'warning',
        );
      const feedback = p.lastAction;
      const goodsName = feedback?.sku ?? 'carrot';
      const quantity = (qty: bigint) =>
        goodsName === 'corn' || goodsName === 'apple_juice'
          ? number(qty) + ' ' + cropName(goodsName).toLowerCase()
          : qty !== 1n && ['potato', 'tomato'].includes(goodsName)
            ? number(qty) + ' ' + goodsName + 'es'
            : units(qty, goodsName);
      if (feedback?.type === 'Harvest')
        node('p', 'Harvested ' + quantity(feedback.qty) + ' · ' + number(p.pending) + ' pending', 'feedback');
      if (feedback?.type === 'CancelCrop') node('p', 'Crop cleared. Replant for free.', 'feedback');
      if (p.protected) node('p', 'Protected samples: ' + number(p.protected));
      if (feedback?.type === 'StockShelf')
        node('p', 'Moved ' + quantity(feedback.qty) + ' to the shelf.', 'feedback');
      if (p.press) {
        const m = p.press;
        node(
          'p',
          'Juicer · ' +
            m.state +
            ' · ' +
            number(m.apples) +
            ' apples · ' +
            number(m.reserved) +
            ' held · ' +
            number(m.juice) +
            ' juice',
          'book machine ' + m.state,
        );
        if (m.state === 'running') node('p', units(m.remaining, 'second') + ' left');
        else if (m.state === 'blocked') node('p', 'Make room for 1 juice by stocking carrots.');
        else if (m.reserved) button('Start Juicer', 'start', write);
        else button('Reserve 3 apples', 'reserve', write && m.apples >= 3n);
      }
      if (p.plots > 1 || !first.plot)
        node(
          'p',
          first.plot
            ? 'Quick actions · ' + familyMap.sites.find((s) => s.id === first.plot)?.name
            : 'Field stored · Use Build & land to restore it.',
          'book',
        );
      if (p.kind === 'empty' && first.plot)
        button(
          'Plant carrots · ' + (p.price ? units(p.price, 'coin') : 'Free'),
          'plant',
          write && p.canPlant,
          !p.stock,
        );
      if (p.kind === 'growing') {
        node(
          'p',
          growingLabel + ' ready in ' + units(p.seconds, 'second') + ' · Seed level ' + p.cycleLevel,
          'growing',
        );
        const meter = document.createElement('progress');
        meter.setAttribute('aria-label', growingName + ' growth stage');
        meter.max = 5;
        meter.value = p.stageIndex + 1;
        panel.append(meter);
        if (!p.watered) button('Water · +10%', 'water', write, true);
        else node('p', 'Watered this cycle', 'feedback');
      }
      if (p.kind === 'ripe') node('p', 'Ready to harvest', 'feedback').setAttribute('role', 'status');
      if (p.kind === 'ripe') button('Harvest', 'harvest', write, true);
      if (p.kind === 'growing' || p.kind === 'ripe') {
        button('Cancel crop', 'cancel', write, false, () => {
          const confirm = document.createElement('dialog');
          confirm.className = 'farm-dialog';
          confirm.setAttribute('aria-label', 'Cancel crop');
          const warning = document.createElement('p');
          warning.textContent =
            'Discard this crop and all progress? No harvest or XP. ' + growingName + ' stays unlocked.';
          const keep = control('Keep growing', '', () => confirm.close());
          confirm.append(
            warning,
            keep,
            control('Discard crop', '', () => {
              confirm.close();
              send('cancel', p.cycleId);
            }),
          );
          confirm.onclose = () => {
            confirm.remove();
            panel.querySelector<HTMLButtonElement>('[data-action=cancel]')?.focus();
          };
          root.append(confirm);
          confirm.showModal();
          keep.focus();
        });
      }
      if (p.kind === 'output_blocked') button('Collect pending goods', 'pending', write);
      if (p.stock) button('Stock shelf · ' + number(p.stock), 'stock', write, true);
      const shelfState = !p.shelf
        ? 'Empty'
        : p.shelf * 4n <= p.shelfCapacity
          ? 'Low'
          : p.shelf * 4n <= p.shelfCapacity * 3n
            ? 'Stocked'
            : 'Nearly full';
      const shelf = node('div', '', 'shelf');
      const title = document.createElement('strong');
      title.textContent = stand.name + ' · ' + (p.shelf === p.shelfCapacity ? 'Full' : shelfState);
      const slots = document.createElement('div');
      slots.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < 10; i++) {
        const slot = document.createElement('i');
        if (BigInt(i) * p.shelfCapacity < p.shelf * 10n) slot.className = 'filled';
        slots.append(slot);
      }
      const hint = document.createElement('span');
      hint.textContent = p.shelf
        ? (p.rush.phase === 'Active'
            ? 'Rush ×10 · '
            : p.business.market
              ? 'Checkout ' + p.business.market.checkout + '/s · '
              : 'Serving · 1 every ' + stand.rateDen + ' s · ') +
          number(p.revenue) +
          ' coins earned'
        : p.tutorial.action;
      shelf.append(title, slots, hint);
      if (p.storeUpgrade?.ready)
        node(
          'p',
          'Tier ' +
            p.storeUpgrade.target.tier +
            ' available in Inventory · ' +
            units(p.storeUpgrade.target.price, 'coin'),
          'book',
        );
      const next = frontier(familyMap, p.owned).keys().next().value;
      if (next) {
        const target = () => panel.dataset.plot || next;
        const label = node(
          'p',
          'Purchase ' + familyMap.sites.find((s) => s.id === target())?.name,
          'parcel-target',
        );
        label.hidden = !!panel.dataset.selected && !panel.dataset.plot;
        button('Buy plot · ' + units(p.land, 'coin'), 'buy', write && p.canBuy, false, () =>
          send('buy', target()),
        );
        const quote = node(
          'p',
          p.placementError ||
            'Plot ' +
              (p.plots + 1) +
              ' · ' +
              (p.canBuy
                ? units(p.cash - p.land, 'coin') + ' left'
                : units(p.land - p.cash, 'coin') + ' short'),
          'parcel-cost',
        );
        quote.hidden = label.hidden;
        const buy = panel.querySelector<HTMLButtonElement>('[data-action=buy]')!;
        buy.hidden = label.hidden;
        const reason = panel.querySelector<HTMLElement>('#why-buy');
        if (reason) reason.hidden = label.hidden;
        buy.title = 'Purchase ' + familyMap.sites.find((s) => s.id === target())?.name;
      }
      button('Back to title', 'back');
    } else {
      if (m.recovery) node('h2', 'Recover farm');
      if (p) node('p', describe(p), 'amount');
      if (!p && !m.recovery)
        node('p', 'Saves stay in this browser. Export a copy to play on another computer.');
      if (p) button('Continue', 'continue', !m.blocked, true);
      button('New Farm', 'new', write, !p && !m.recovery);
      if (write) {
        const file = document.createElement('input');
        file.type = 'file';
        file.accept = '.json,application/json';
        file.hidden = true;
        file.onchange = () => {
          const f = file.files?.[0];
          if (f) send('file', f);
          file.value = '';
        };
        panel.append(file);
        button('Import save', 'file', true, false, () => file.click());
        for (const [i, save] of m.backups.entries()) button('Restore · ' + describe(save), 'restore-' + i);
        if (p) button(m.compact ? 'Show description' : 'Hide description', 'compact');
      }
    }
    if (p) button('Export save', 'export');
    if (m.damaged) button('Export damaged data', 'damaged');
    if (focus || modal) {
      const restore =
        m.screen === 'preview'
          ? 'back'
          : m.screen === 'home' && ['back', 'name', 'confirm', 'create'].includes(focus ?? '')
            ? source
            : (focus ?? 'name');
      const next =
        panel.querySelector<HTMLElement>('[data-action="' + CSS.escape(restore) + '"]') ??
        panel.querySelector<HTMLElement>('input[type=text],button:enabled');
      next?.focus();
    }
  }
  panel.onkeydown = (e) => {
    if (e.key === 'Tab' && panel.getAttribute('role') === 'dialog') {
      const fields = panel.querySelectorAll<HTMLElement>('button:enabled,input[type=text]');
      const first = fields[0],
        last = fields[fields.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }
    if (e.repeat && ['Enter', ' '].includes(e.key)) e.preventDefault();
    if (e.key === 'Escape' && panel.getAttribute('role') === 'dialog') send('back');
    e.stopPropagation();
  };
  return { draw, dispose: () => panel.remove() };
}
