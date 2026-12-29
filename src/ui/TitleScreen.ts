import { frontier, familyMap } from '../content/world';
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
      m.screen === 'play' ? { ...m, profile: { ...m.profile, utc: 0 } } : m,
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
              : 'Earn more coins at the stall.';
        const hint = node('p', reason, 'reason');
        hint.id = 'why-' + action;
        b.setAttribute('aria-describedby', hint.id);
      }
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
      node('h2', p.name);
      node(
        'p',
        p.coins +
          (p.coins === '1' ? ' coin · ' : ' coins · ') +
          units(p.plots, 'plot') +
          ' · Rank ' +
          number(p.rank),
        'amount',
      );
      node(
        'p',
        'Available ' + number(p.available) + ' · On shelf: ' + number(p.shelf) + ' · Sold: ' + number(p.sold),
      );
      node('p', 'Free starter chest · Carrot unlocked · Seed level ' + number(p.seedLevel));
      if (p.protected) node('p', 'Protected samples: ' + number(p.protected));
      if (p.kind === 'empty')
        button(
          'Plant carrots · ' + (p.price ? units(p.price, 'coin') : 'Free'),
          'plant',
          write && p.canPlant,
          !p.stock,
        );
      if (p.kind === 'growing') node('p', 'Carrots ready in ' + units(p.seconds, 'second') + '.');
      if (p.kind === 'ripe') button('Harvest', 'harvest', write, true);
      if (p.kind === 'growing' || p.kind === 'ripe') {
        button('Cancel crop', 'cancel', write, false, () => {
          const confirm=document.createElement('dialog');
          confirm.className='farm-dialog';
          confirm.setAttribute('aria-label','Cancel crop');
          const warning=document.createElement('p');
          warning.textContent='Discard this crop and all progress? No harvest or XP. Carrot stays unlocked.';
          const keep=control('Keep growing','',()=>confirm.close());
          confirm.append(warning,keep,control('Discard crop','',()=>{
            confirm.close();
            send('cancel',p.cycleId);
          }));
          confirm.onclose=()=>{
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
      if (p.shelf) node('p', 'The stall is serving customers.');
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
