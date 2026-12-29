import { balance } from '../content/catalog';
import { cropName } from '../content/crops';
import type { Batch } from '../sim/state';
import { art, cash, cost, element, note, type Actions } from './FamilyPanels';
import { control, number } from './components/controls';
import type { panelManager } from './PanelManager';

const { duplicateThresholds, discoveryPaidUnits } = balance.seedChests;
function fragments(value: bigint, level: number) {
  const next = duplicateThresholds[level - 1];
  return next
    ? number(value) + ' / ' + next + ' fragments to level ' + (level + 1)
    : number(value) + ' lifetime fragments · Max level';
}

function chest() {
  const box = element('div', '', 'chest');
  box.setAttribute('aria-hidden', 'true');
  box.append(element('i', '', 'spark'), element('i', '', 'lid'), element('i', '', 'clasp'));
  return box;
}
function list(batch: Batch) {
  const rows = element('ol', '', 'rewards');
  for (const item of batch.rows) {
    const li = element('li');
    li.style.setProperty('--index', String(item.index - 1));
    const itemName = element('strong', item.index + '. ' + cropName(item.crop) + ' · ' + item.rarity);
    const label = item.first
      ? 'New · Level 1'
      : item.oldLevel === item.level
        ? 'Duplicate · Level ' + item.level
        : 'Level ' + item.oldLevel + ' → ' + item.level;
    const icon = art(item.crop);
    const detail = element('div');
    detail.append(itemName, note(label + ' · ' + fragments(item.after, item.level)));
    li.append(icon, detail);
    if (item.first || item.oldLevel !== item.level) li.className = 'learned';
    rows.append(li);
  }
  return rows;
}
function odds(weight: number, total: number) {
  const chance = ((weight * 100) / total).toLocaleString('en-US', { maximumFractionDigits: 4 });
  return weight + ' / ' + total + ' · ' + chance + '%';
}
export function seedCounter(
  ctx: Actions,
  d: ReturnType<typeof panelManager>,
  options: { effects: boolean; muted: boolean },
  low: boolean,
  chime: () => void,
) {
  const { read, write, submit } = ctx;
  let showing: Batch | undefined;
  let skip: (() => void) | undefined;
  let dismissed: bigint | undefined;
  // Reloads open a durable list immediately, with no second burst or sound.
  const restored = read().unread?.sequence;
  function reveal(batch: Batch) {
    showing = batch;
    const isRare = (r: string) => !['Common', 'Uncommon'].includes(r);
    const rare = batch.rows.find((r) => isRare(r.rarity));
    const scene = element('div', '', 'chest-reveal');
    const header = element('div', '', 'chest-header');
    const text = element('div');
    text.append(
      note('Order #' + number(batch.sequence) + ' · ' + cash(batch.price) + ' paid', 'key-figure'),
      note('Saved to your Seed Book · ' + cash(read().cash) + ' left'),
    );
    header.append(chest(), text);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const animate =
      options.effects && !reduced.matches && restored !== batch.sequence && dismissed !== batch.sequence;
    const button = control('Skip', '', () => skip?.());
    const results = list(batch);
    const live = element('div', '', 'screen-reader');
    live.setAttribute('aria-live', 'polite');
    live.setAttribute('aria-atomic', 'true');
    scene.append(header, results, live);
    const finish = () => {
      scene.classList.remove('animated');
      skip = undefined;
      if (document.activeElement === button)
        d.modal.querySelector<HTMLButtonElement>(':scope > button')?.focus();
      button.remove();
    };
    if (rare) {
      const crest = element('div', rare.rarity + ' · ' + cropName(rare.crop), 'crest');
      crest.style.setProperty('--index', String(rare.index - 1));
      for (let i = 0; i < (low ? 4 : 12); i++) {
        const star = element('i');
        star.style.setProperty('--angle', i * (low ? 90 : 30) + 'deg');
        crest.append(star);
      }
      header.append(crest);
      crest.onanimationstart = (event) => {
        if (event.target === crest && !options.muted && skip && scene.isConnected) chime();
      };
    }
    if (animate) {
      skip = finish;
      scene.classList.add('animated');
      header.append(button);
      scene.onanimationend = (e) => {
        if (
          e.target ===
          (rare && rare.index >= batch.rows.length - 2 ? header.querySelector('.crest') : results.lastChild)
        )
          finish();
      };
    }
    ctx.open('Seed chest results', [scene]);
    if (animate) button.focus();
    live.textContent = [...results.children].map((row) => row.textContent).join('. ');
  }
  d.modal.addEventListener('cancel', (e) => {
    if (skip) {
      e.preventDefault();
      skip();
    }
  });
  function dismiss() {
    skip = undefined;
    if (!showing) return;
    const batch = showing;
    showing = undefined;
    dismissed = batch.sequence;
    if (write() && d.modal.isConnected && read().unread?.sequence === batch.sequence)
      submit({
        type: 'AcknowledgeChest',
        targetId: read().storeId,
        payload: { sequence: String(batch.sequence) },
      });
  }
  function check() {
    const result = read().unread;
    if (showing) {
      if (skip && matchMedia('(prefers-reduced-motion: reduce)').matches) skip();
      return true;
    }
    if (!result || dismissed === result.sequence) return false;
    if (!d.modal.open && document.querySelector('dialog[open]')) return false;
    reveal(result);
    return true;
  }
  function history() {
    const content: HTMLElement[] = [control('Back to chests', '', () => open())];
    for (const batch of read().history.slice().reverse()) {
      content.push(
        note('Order #' + number(batch.sequence) + ' · ' + cash(batch.price), 'key-figure'),
        list(batch),
      );
    }
    if (!read().history.length) content.push(note('No paid orders yet.'));
    ctx.open('Recent orders', content);
  }
  function open(count?: 1 | 10) {
    const p = read();
    if (p.unread) return reveal(p.unread);
    const total = p.seeds.reduce((n, s) => n + s.weight, 0);
    const eligible = p.seeds.filter((s) => s.eligible);
    const hero = element('div', '', 'chest-header');
    const caption = element('div');
    caption.append(
      note(cash(p.cash) + ' available', 'key-figure'),
      note(
        'One seed every time. First copies unlock free planting forever. Duplicates add one fragment each.',
      ),
    );
    hero.append(chest(), caption);
    const content: HTMLElement[] = [hero];
    if (eligible.length === 1 && eligible[0]?.id === 'carrot') {
      const seed = eligible[0];
      content.push(
        note(
          'Carrot is guaranteed. ' +
            (!seed.fragments
              ? 'One duplicate gives 1 / 2 fragments to level 2 with no immediate speed gain.'
              : 'Each duplicate adds one fragment. ' + fragments(seed.fragments, seed.level) + '.') +
            ' Or save ' +
            cash(p.land) +
            ' for plot 2 and add Potato to the pool.',
          'caution',
        ),
      );
    }
    const orders = element('div', '', 'order-options');
    for (const order of [p.single, p.ten]) {
      if (count && order.count !== count) continue;
      const price = BigInt(order.price);
      const card = element('div', '', 'order');
      const action = count ? 'Confirm ' + count : 'Open ' + order.count;
      const choose = () =>
        count ? submit({ type: 'OpenSeedChest', targetId: p.storeId, payload: order }) : open(order.count);
      card.append(
        control(action + ' · ' + cash(price), '', choose, write() && total > 0 && p.cash >= price, true),
        note(cost(p, price)),
      );
      orders.append(card);
    }
    if (count) orders.append(control('Cancel', '', () => open()));
    content.push(orders);
    if (!total) content.push(note('No eligible seeds. Check the unlock requirements below.', 'caution'));
    content.push(
      note(
        'Each opening has the same odds, including in a ten-pack. Duplicates reduce work by 4% per level from your next planting, up to 20%.',
      ),
    );
    const cards = element('div', '', 'odds');
    for (const seed of eligible) {
      const row = element('div', '', 'seed');
      const label = element('div');
      label.append(element('strong', seed.name + ' · ' + seed.rarity + ' · ' + odds(seed.weight, total)));
      label.append(
        note(
          seed.owned
            ? 'Owned · Level ' + seed.level + ' · ' + fragments(seed.fragments, seed.level)
            : 'Discovery · ' +
                number(seed.progress) +
                ' / ' +
                discoveryPaidUnits +
                ' paid units toward a free seed',
        ),
      );
      if (seed.owned) label.append(note(number(seed.mastery) + ' mastery XP'));
      row.append(art(seed.id), label);
      cards.append(row);
    }
    content.push(cards);
    if (!count) {
      const row = element('div', '', 'action-row');
      row.append(control('Recent orders', '', history), control('Manage store', '', ctx.shop));
      content.push(row);
      const gift = p.appleGift
        ? 'Apple pack claimed'
        : p.appleReady
          ? 'Claim Apple pack · Free'
          : 'Apple pack · Locked';
      content.push(
        control(
          gift,
          '',
          () => submit({ type: 'ClaimApple', targetId: 'apple', payload: {} }, () => open()),
          write() && p.appleReady,
        ),
      );
      if (!p.appleGift)
        content.push(
          note('Guaranteed Apple seed and 3 apples. Requires two plots, Tier 2 and 3 free warehouse spaces.'),
        );
    }
    content.push(note('Outside this pool · 0%', 'key-figure'));
    for (const seed of p.seeds.filter((s) => !s.eligible))
      content.push(
        note(
          seed.name +
            ' · ' +
            seed.rarity +
            ' · ' +
            seed.reason +
            (seed.owned ? ' Collected · ' + fragments(seed.fragments, seed.level) : ''),
        ),
      );
    ctx.open(count ? 'Review your order' : 'Seed chests', content, () => open(count));
  }
  return { open: () => open(), dismiss, check };
}
