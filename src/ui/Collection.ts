import { cropName } from '../content/crops';
import { sizes } from '../content/foundation';
import { mutations } from '../content/specimens';
import type { Find } from '../sim/specimens/collection';
import { trait } from '../sim/specimens/collection';
import { art, cash, element, note, type Actions } from './FamilyPanels';
import { control, number } from './components/controls';
import type { panelManager } from './PanelManager';
import './collection.css';

const title = (s: string) => s[0]!.toUpperCase() + s.slice(1);
export function description(i: Find) {
  return [
    trait(i) !== 'none' ? title(trait(i)) : '',
    i.size === 'normal' ? '' : title(i.size),
    cropName(i.sku),
    i.size === 'normal' ? '· Normal size' : '',
    i.double ? '· Double Money' : '',
  ]
    .filter(Boolean)
    .join(' ');
}
const mass = (n: number) => number(n) + ' g';
function weight(i: Find) {
  return i.pile ? mass(i.pile.min) + ' – ' + mass(i.pile.max) + ' range' : mass(i.grams);
}
function origin(i: Find) {
  if (i.pile)
    return 'Grouped harvests · ' + i.pile.first + ' to ' + i.pile.last + ' · Best recorded in ' + i.pile.best;
  if (!i.source) return i.id + ' · Earlier save · Date unavailable';
  return (
    'Family Farm · Field ' +
    i.source.field.split(':')[1] +
    ' · Cycle ' +
    i.id.split(':')[1] +
    ' · ' +
    title(i.source.profile) +
    ' · ' +
    new Date(i.source.at).toLocaleString('en-US')
  );
}
export function emblem(i: Find) {
  const badge = element('div', '', 'find-icon ' + i.size + ' ' + trait(i));
  badge.append(art(i.sku));
  const rank = ['giant', 'titanic', 'colossal'].indexOf(i.size) + 1;
  if (rank) badge.append(element('b', '◆'.repeat(rank)));
  return badge;
}
const location: Record<string, string> = {
  'warehouse.free': 'Warehouse · Free',
  'warehouse.locked': 'Warehouse · Locked',
  'collection.protected': 'Archive · Protected',
  'collection.showcase': 'Showcase · Locked',
  'warehouse.reserved': 'Reserved',
  'order.escrow': 'Order escrow',
  'store.shelf': 'On shelf',
  'field.pendingOutput': 'Field · Waiting for space',
  'reclaim.pending': 'Return pending',
};
export function collectionPanel(
  ctx: Actions,
  d: ReturnType<typeof panelManager>,
  locate: (s: string) => void,
) {
  let filter = 'All',
    search = '',
    sort = 'Weight',
    page = 0,
    scroll = 0,
    selected = '';
  const { read, open, submit, write } = ctx;
  function list() {
    const p = read(),
      b = p.collection;
    const tabs = element('div', '', 'journal-tabs');
    const nodes: HTMLElement[] = [tabs];
    const grid = element('div', '', 'journal-grid');
    const input = element('input');
    input.type = 'search';
    input.placeholder = 'Find a crop';
    input.setAttribute('aria-label', 'Find a crop');
    input.value = search;
    const order = element('select');
    order.setAttribute('aria-label', 'Sort finds');
    for (const name of ['Weight', 'Price', 'Crop', 'Size', 'Mutation'])
      order.append(new Option(name, name, false, name === sort));
    const tools = element('div', '', 'journal-tools');
    const total = element('strong');
    tools.append(input, order, total);
    const pager = element('div', '', 'action-row');
    function draw() {
      const match = (i: Find) => cropName(i.sku).toLowerCase().includes(search.trim().toLowerCase());
      const all = b.items.filter(
        (i) =>
          match(i) &&
          (filter === 'All' ||
            (filter === 'Protected' && (i.held || i.place === 'collection.showcase')) ||
            (filter === 'New' && b.entries[i.key]?.fresh) ||
            (filter === 'Showcase' && i.place === 'collection.showcase')),
      );
      all.sort((a, b) =>
        sort === 'Price'
          ? Number(b.price - a.price)
          : sort === 'Crop'
            ? a.sku.localeCompare(b.sku)
            : sort === 'Size'
              ? sizes.findIndex((r) => r[0] === b.size) - sizes.findIndex((r) => r[0] === a.size)
              : sort === 'Mutation'
                ? mutations[trait(b)] - mutations[trait(a)]
                : b.grams - a.grams,
      );
      grid.replaceChildren();
      const cards: (() => HTMLElement)[] = [];
      if (filter === 'Records' || filter === 'New') {
        for (const [key, e] of Object.entries(b.entries)
          .filter(([, e]) => match(e.best) && (filter === 'Records' || e.fresh))
          .sort(([, a], [, b]) => b.best.grams - a.best.grams)) {
          const i = e.best;
          cards.push(() => {
            const owned = b.items.some((j) => j.id === i.id);
            const card = element('div', '', 'record-card');
            card.append(
              emblem(i),
              element('strong', description(i) + ' · ' + weight(i)),
              note('Lifetime ' + number(e.count) + ' · ' + (owned ? 'Record owned' : 'Historical record')),
              note(origin(i)),
              note('First seen · ' + new Date(e.first.source!.at).toLocaleDateString('en-US')),
            );
            if (e.fresh)
              card.append(
                control(
                  'Mark seen',
                  '',
                  () => submit({ type: 'MarkSeen', targetId: key, payload: { best: i.id } }, list),
                  write(),
                ),
              );
            return card;
          });
        }
      }
      if (filter === 'Journal')
        for (const i of [...b.recent].reverse().filter(match))
          cards.push(() => {
            const card = element('div', '', 'record-card');
            card.append(
              emblem(i),
              element('strong', description(i) + ' · ' + weight(i)),
              note(
                'Harvest × ' +
                  number(i.qty) +
                  (i.seed
                    ? ' · Seed +1 ' + cropName(i.seed)
                    : i.outcome === 'extra'
                      ? ' · Extra harvest'
                      : '') +
                  (i.record ? (i.previous ? ' · Beat ' + mass(i.previous) : ' · First find') : ''),
              ),
              note(origin(i)),
            );
            const plot = p.fields.find((f) => f.id === i.source!.field)?.plot;
            if (plot) card.append(control('Find field', '', () => locate(plot)));
            return card;
          });
      for (const i of all)
        cards.push(() => {
          const card = control('', '', () => {
            scroll = d.body.scrollTop;
            selected = i.id;
            detail(i.id);
          });
          card.dataset.sample = i.id;
          const text = element('div');
          text.append(
            element('strong', description(i) + (i.pile ? ' × ' + number(i.qty) : '')),
            note(weight(i) + ' · ' + cash(i.price) + ' each'),
            note(location[i.place]!),
          );
          card.append(emblem(i), text);
          return card;
        });
      if (filter === 'All')
        for (const seed of p.seeds.filter(
          (s) =>
            s.eligible &&
            !Object.values(b.entries).some((e) => e.best.sku === s.id) &&
            s.name.toLowerCase().includes(search.toLowerCase()),
        ))
          cards.push(() => {
            const card = element('div', '', 'record-card unseen');
            card.append(art(seed.id), note(seed.name + ' · Harvest to discover'));
            return card;
          });
      if (!cards.length)
        grid.append(
          note('No matching finds.'),
          control('Clear filters', '', () => {
            search = '';
            filter = 'All';
            page = 0;
            list();
          }),
        );
      page = Math.min(page, Math.max(0, Math.ceil(cards.length / 8) - 1));
      total.textContent =
        cards.length + (cards.length === 1 ? ' entry' : ' entries') + ' · Page ' + (page + 1);
      for (const make of cards.slice(page * 8, page * 8 + 8)) grid.append(make());
      pager.replaceChildren();
      if (cards.length > 8)
        pager.append(
          control(
            'Previous',
            '',
            () => {
              page--;
              draw();
            },
            page > 0,
          ),
          control(
            'Next',
            '',
            () => {
              page++;
              draw();
            },
            page * 8 + 8 < cards.length,
          ),
        );
    }
    for (const name of ['All', 'New', 'Protected', 'Showcase', 'Records', 'Journal']) {
      const btn = control(name, '', () => {
        filter = name;
        page = 0;
        list();
      });
      btn.setAttribute('aria-pressed', String(name === filter));
      tabs.append(btn);
    }
    input.oninput = () => {
      search = input.value;
      page = 0;
      draw();
    };
    order.onchange = () => {
      sort = order.value;
      page = 0;
      draw();
    };
    draw();
    nodes.push(tools, grid, pager);
    if (filter === 'Records')
      nodes.push(note('Lifetime records include sold finds. Ordinary candidates can remain in bulk.'));
    if (filter === 'Journal')
      nodes.push(note('Your last 20 harvests. Records stay in your collection after sale.'));
    open('Collection', nodes);
    if (selected) {
      d.body.scrollTop = scroll;
      d.body
        .querySelector<HTMLButtonElement>('[data-sample="' + selected + '"]')
        ?.focus({ preventScroll: true });
      selected = '';
    }
  }
  function detail(targetId: string) {
    const p = read(),
      i = p.collection.items.find((i) => i.id === targetId);
    if (!i) return list();
    const record = p.collection.entries[i.key]?.best;
    const heading = () => {
      const el = element('div', '', 'event-heading');
      const info = element('div');
      info.append(
        note(description(i) + ' · ' + weight(i), 'key-figure'),
        note(location[i.place]! + ' · Owned × ' + number(i.qty)),
        note('Base ' + cash(i.base) + ' · Sell for ' + cash(i.price) + ' each'),
        note(
          record?.id === i.id
            ? 'Personal record'
            : record
              ? 'Best ever · ' + mass(record.grams)
              : 'Earlier save',
        ),
        note(origin(i)),
      );
      el.append(emblem(i), info);
      return el;
    };
    const back = () => detail(targetId);
    const controls: HTMLElement[] = [heading(), control('Back to collection', '', list)];
    const shown = i.place === 'collection.showcase',
      pending = i.place === 'reclaim.pending';
    const room = i.place === 'warehouse.locked' || p.capacity - p.used >= i.qty;
    if (!shown && !pending && !i.held && i.place !== 'warehouse.free') {
      controls.push(note('This find is committed to another location.'));
    } else {
      if (!i.pile && !pending) {
        controls.push(
          control(
            shown ? 'Remove from showcase' : 'Display in showcase',
            '',
            () =>
              submit(
                {
                  type: 'ShowcaseSpecimen',
                  targetId,
                  payload: { action: shown ? 'remove' : 'display', confirmed: true },
                },
                back,
              ),
            write(),
          ),
        );
      }
      if (!shown) {
        const unlock = i.held || pending;
        const lock = (action: 'lock' | 'unlock' | 'pin' | 'unpin') =>
          submit({ type: 'LockSpecimen', targetId, payload: { action, confirmed: true } }, back);
        controls.push(
          control(
            unlock ? 'Unlock to warehouse' : 'Lock specimen',
            '',
            () =>
              unlock
                ? open('Unlock this find?', [
                    heading(),
                    note('All units will be available for stocking. This also removes the pin.'),
                    control('Cancel', '', back),
                    control('Confirm unlock', '', () => lock('unlock')),
                  ])
                : lock('lock'),
            write() && (!unlock || room),
          ),
        );
        if (unlock && !room)
          controls.push(
            note(
              'Free ' + number(i.qty - (p.capacity - p.used)) + ' more spaces in your warehouse.',
              'caution',
            ),
          );
        if (!i.pile && i.held)
          controls.push(
            control(
              i.pinned ? 'Unpin' : 'Pin exact specimen',
              '',
              () => lock(i.pinned ? 'unpin' : 'pin'),
              write(),
            ),
          );
        if (!pending) {
          const qty = element('input');
          qty.inputMode = 'numeric';
          qty.value = '1';
          if (i.pile) {
            const label = element('label', 'Units to sell');
            label.append(qty);
            controls.push(label);
          }
          const review = control(
            i.held ? 'Review protected sale' : 'Review sale',
            '',
            () => {
              const n = BigInt(qty.value);
              const sale = control(
                'Confirm sale · ' + cash(n * i.price),
                '',
                () =>
                  submit(
                    {
                      type: 'SellSpecimen',
                      targetId,
                      payload: { qty: String(n), quote: i.quote, confirmed: true, release: i.held },
                    },
                    list,
                  ),
                !i.held,
                true,
              );
              const dialog: HTMLElement[] = [
                heading(),
                note('Sell ' + number(n) + ' for ' + cash(n * i.price) + '? Your collection record stays.'),
                control('Cancel', '', back),
              ];
              if (i.held) {
                const label = element('label');
                const check = element('input');
                check.type = 'checkbox';
                check.onchange = () => (sale.disabled = !check.checked);
                label.append(check, 'Release protection for this sale only');
                dialog.push(label);
              }
              open('Confirm sale', [...dialog, sale]);
            },
            write(),
          );
          qty.oninput = () =>
            (review.disabled = !write() || !(/^[1-9]\d*$/.test(qty.value) && BigInt(qty.value) <= i.qty));
          controls.push(review);
        }
      }
    }
    open('Inspect find', controls);
  }
  return {
    list,
    latest: () => {
      filter = 'Journal';
      search = '';
      page = 0;
      list();
    },
  };
}
