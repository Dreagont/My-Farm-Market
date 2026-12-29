import { truckPanel, truckTime } from './Truck';
import { collectionPanel, description, emblem } from './Collection';
import { cropName } from '../content/crops';
import { eventArt, eventSizes } from '../content/eventArt';
import { art, cash, element, note, type Actions, type Page } from './FamilyPanels';
import { control, number } from './components/controls';
import type { Farm } from './Hud';
import type { panelManager } from './PanelManager';
import './events.css';

type Mega = Farm['mega'];
type Specimen = NonNullable<Mega['pending']>;
const kg = (g: bigint) => number(g / 1000n) + '.' + String(g % 1000n).padStart(3, '0') + ' kg';
function timer(ms: number) {
  const s = Math.ceil(ms / 1000);
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
function label(node: HTMLElement, text: string) {
  if (node.textContent !== text) node.textContent = text;
}
export function picture(kind: Parameters<typeof eventArt>[0]) {
  const icon = element('img', '', kind);
  icon.alt = '';
  const surface = document.createElement('canvas');
  [surface.width, surface.height] = eventSizes[kind];
  const c = surface.getContext('2d')!;
  eventArt(kind, (color, x, y, w, h) => {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  });
  icon.src = surface.toDataURL();
  return icon;
}
function row(...buttons: HTMLElement[]) {
  const group = element('div', '', 'action-row');
  group.append(...buttons);
  return group;
}
function specimen(item: Specimen) {
  return (item.mutation === 'golden' ? 'Golden' : 'Standard') + ' carrot · ' + kg(item.weightGram);
}
function craneArt(item: Specimen, animate: boolean) {
  const stage = element('div', '', 'crane-strip' + (animate ? ' lifting' : ''));
  const lift = element('div', '', 'tackle');
  lift.append(picture('hook'), picture(item.mutation === 'golden' ? 'golden' : 'giant'));
  stage.append(picture('gantry'), picture('pedestal'), lift);
  if (animate)
    for (let i = 0; i < 12; i++) {
      const flake = element('i');
      flake.style.setProperty('--dx', (i % 2 ? -1 : 1) * (22 + i * 5) + 'px');
      flake.style.setProperty('--dy', -18 - ((i * 13) % 37) + 'px');
      stage.append(flake);
    }
  return { stage, lift };
}

export function eventPanels(
  ctx: Actions,
  d: ReturnType<typeof panelManager>,
  options: { effects: boolean; muted: boolean },
  chime: Page,
  supplies: Page,
  locate: (id: string) => void,
) {
  const { read, submit, write, open } = ctx;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const dock = element('nav', '', 'event-dock');
  dock.setAttribute('aria-label', 'Farm events');
  const rushButton = control('', '', rush);
  const megaButton = control('', '', mega);
  function badge(button: HTMLButtonElement, icon: HTMLImageElement, title: string) {
    const badge = element('span');
    button.append(icon, element('strong', title), badge);
    return badge;
  }
  const rushLabel = badge(rushButton, picture('coach'), 'Shopping Rush');
  const megaLabel = badge(megaButton, picture('giant'), 'Mega Crop');
  const truck = truckPanel(ctx, options);
  const journal = collectionPanel(ctx, d, locate);
  const truckButton = control('', '', truck);
  const bookButton = control('', '', journal.list);
  const visit = badge(truckButton, picture('truck'), 'Mystery Truck');
  const count = badge(bookButton, picture('medal'), 'Collection');
  const find = control('', '', journal.latest);
  find.className = 'find-reveal';
  find.hidden = true;
  find.setAttribute('aria-live', 'polite');
  let seen = read().lastAction?.eventId;
  let until = 0;
  let priority = 0;
  dock.append(rushButton, megaButton, truckButton, bookButton, find);
  function reward(p: Farm) {
    const item = p.collection.recent.at(-1);
    const now = performance.now();
    const blocked = p.priority !== 'none' || !!p.unread || !!d.modal.open;
    if (now >= until || blocked) {
      find.hidden = true;
      priority = 0;
    }
    if (seen === p.lastAction?.eventId) return;
    seen = p.lastAction?.eventId;
    if (!item || p.lastAction?.type !== 'Harvest' || blocked) return;
    const rare = item.record || !!item.seed;
    if (!rare && item.outcome === 'normal' && item.size === 'normal' && !item.golden) return;
    if (priority > Number(rare)) return;
    priority = Number(rare);
    until = now + (rare ? 5200 : 2500);
    const badge = emblem(item);
    if (rare)
      for (let k = 0; k < 6; k++) {
        const star = element('i');
        star.style.setProperty('--angle', k * 60 + 'deg');
        badge.append(star);
      }
    const text = element('div');
    const home = p.collection.items.find((i) => i.id === item.id);
    const place =
      home?.held ||
      (!home && (item.mutation !== 'none' || ['giant', 'titanic', 'colossal'].includes(item.size)))
        ? 'Protected in archive'
        : p.fields.find((f) => f.id === item.source?.field)?.kind === 'output_blocked'
          ? 'Check pending goods'
          : 'In storage';
    text.append(
      element(
        'strong',
        item.seed
          ? cropName(item.seed) + ' seed +1'
          : item.record
            ? item.previous
              ? 'New record'
              : 'First find'
            : item.outcome === 'extra'
              ? 'Extra harvest'
              : 'Lucky harvest',
      ),
      note(description(item) + ' · ' + number(item.grams) + ' g'),
      note(place + ' · Harvest × ' + number(item.qty)),
    );
    find.hidden = false;
    find.replaceChildren(badge, text);
    find.classList.toggle('celebrate', rare && options.effects && !motion.matches);
  }

  let shownChoice = '',
    shownReport = '',
    skip: Page | undefined;
  let live: { root: HTMLElement; paint: (f: Farm) => void } | undefined;
  function watch(root: HTMLElement, paint: (f: Farm) => void) {
    live = { root, paint };
    paint(read());
  }
  const close = () => d.modal.close();
  d.modal.addEventListener('cancel', (e) => {
    if (skip) {
      e.preventDefault();
      skip();
    }
  });
  d.modal.addEventListener('close', () => {
    if (!d.modal.open) {
      skip = undefined;
      live = undefined;
    }
  });

  function rush() {
    const p = read(),
      r = p.rush,
      targetId = p.storeId,
      payload = { sequence: r.sequence };
    // A summary may become due while the player is restocking under a pinned choice.
    if (p.priority === 'mega' && r.hasReport) {
      live = undefined;
      mega();
      return;
    }
    const title = note('', 'key-figure'),
      detail = note(''),
      tips = element('div');
    tips.append(title, detail);
    const banner = element('div', '', 'event-heading');
    banner.append(picture('coach'), tips);
    const figures = element('div', '', 'event-numbers');
    const sold = note(''),
      money = note(''),
      demand = note(''),
      empty = note('');
    figures.append(sold, money, demand, empty);
    const cards: HTMLElement[] = [banner, figures];
    let refresh: ((f: Farm) => void) | undefined;
    if (r.hasReport) {
      shownReport = r.sequence;
      const done = control(
        'Done',
        '',
        () => (r.phase === 'Summary' && write() ? submit({ type: 'CloseRush', targetId, payload }) : close()),
        true,
        true,
      );
      cards.push(note(r.tip), note('Checkout proceeds are already in your wallet.'), done);
      open('Rush report', cards);
      done.focus();
    } else {
      const stock = note(''),
        advice = note('');
      const call = control(
        'Call bus · Use ticket',
        '',
        () => submit({ type: 'CallRush', targetId, payload }, rush),
        write() && r.canCall,
        true,
      );
      const lines = p.goods
        .filter((g) => g.available || g.shelf)
        .map(({ sku, name }) => {
          const box = element('div', '', 'shelf-line');
          const counts = note('');
          let qty = 0n;
          const supply = control('', '', () =>
            submit({ type: 'StockShelf', targetId, payload: { sku, qty: String(qty) } }, rush),
          );
          box.append(art(sku), counts, supply);
          return {
            box,
            update(f: Farm) {
              const g = f.goods.find((item) => item.sku === sku)!;
              const fit = f.shelfCapacity - f.shelf;
              qty = g.available < fit ? g.available : fit;
              label(
                counts,
                name + ' · ' + number(g.shelf) + ' on shelf · ' + number(g.available) + ' available',
              );
              label(supply, qty ? 'Restock ' + number(qty) : fit ? 'No reserve' : 'Shelf full');
              supply.disabled = !write() || !qty;
            },
          };
        });
      cards.push(
        stock,
        advice,
        ...lines.map((l) => l.box),
        call,
        row(
          control('Watch checkout', '', () => locate('store')),
          control('Open inventory', '', ctx.inventory),
          control('Find crops', '', ctx.build),
        ),
      );
      open('Shopping Rush', cards);
      if (!call.disabled) call.focus({ preventScroll: true });
      refresh = (f) => {
        if (f.rush.hasReport) {
          rush();
          return;
        }
        label(stock, 'Shelf · ' + number(f.shelf) + ' / ' + number(f.shelfCapacity));
        stock.className = f.shelf ? 'key-figure' : 'caution';
        label(
          advice,
          !f.shelf
            ? f.goods.some((g) => g.available)
              ? 'Empty shelf · Restock now to resume sales.'
              : 'Empty shelf · Harvest more crops to resume sales.'
            : 'The bus arrives 30 seconds after booking. It still runs if you sell out.',
        );
        call.disabled = !write() || !f.rush.canCall;
        label(
          call,
          f.rush.remainingMs ? 'Bus booked · ' + timer(f.rush.remainingMs) : 'Call bus · Use ticket',
        );
        for (const line of lines) line.update(f);
      };
    }
    watch(banner, (f) => {
      const v = f.rush;
      const wave = v.phase === 'Active',
        booked = v.phase === 'Warning';
      label(
        title,
        v.hasReport
          ? '60 seconds · 15 groups'
          : wave
            ? 'Rush · ' + timer(v.remainingMs) + ' left'
            : booked
              ? 'Bus in ' + timer(v.remainingMs)
              : v.ticket
                ? 'Tutorial ticket · Ready'
                : 'Earn a tutorial ticket',
      );
      label(
        detail,
        wave || v.hasReport
          ? 'Group ' + v.groups + ' / 15 · Combo ' + v.combo + ' / 50 · No price bonus'
          : booked
            ? 'Restock now. The rush lasts 60 seconds.'
            : v.reason || '60 seconds of ×10 demand and checkout. Stock up first.',
      );
      figures.hidden = !wave && !v.hasReport;
      label(sold, number(v.units) + ' sold');
      label(money, cash(v.revenue));
      label(demand, number(v.potential) + ' potential sales');
      label(empty, (v.emptyMs / 1000).toFixed(3) + ' s empty');
      refresh?.(f);
    });
  }

  function mega() {
    const m = read().mega,
      targetId = m.id,
      payload = { megaCycleId: m.megaCycleId };
    if (m.pending) return choice(m.pending, false);
    const title = note('', 'key-figure'),
      detail = note(''),
      details = element('div');
    details.append(title, detail);
    const banner = element('div', '', 'event-heading');
    banner.append(picture('giant'), details);
    const cards: HTMLElement[] = [banner];
    const achievements = element('div', '', 'medals');
    const badges = [1, 10, 100, 1000, 10000].map((n) => {
      const tag = element('span', number(n) + ' kg');
      achievements.append(tag);
      return { tag, n };
    });
    cards.push(achievements);
    const water = control('', '', () => submit({ type: 'WaterMega', targetId, payload }, mega));
    if (m.phase === 'Empty') {
      if (m.last)
        cards.push(
          note(
            (m.choice === 'sell' ? 'Sold' : 'Displayed') +
              ' · ' +
              specimen(m.last) +
              ' · ' +
              cash(m.last.price),
          ),
        );
      if (m.reason) cards.push(note(m.reason, 'caution'));
      cards.push(
        note(
          'One pedestal outside the gardens. Grows from 1 kg to 100 kg in 7 minutes online, even without care.',
        ),
        control(
          'Sow Mega carrot · ' + (m.sequence === '0' ? 'Free' : '1 Mega input'),
          '',
          () => submit({ type: 'SowMega', targetId, payload: { sequence: m.sequence } }, mega),
          write() && m.canSow,
          true,
        ),
      );
    } else {
      if (m.phase === 'Liftable') {
        cards.push(
          row(
            control(
              'Call crane',
              '',
              () =>
                submit({ type: 'HarvestMega', targetId, payload }, () => {
                  const pending = read().mega.pending;
                  if (pending) choice(pending, true);
                }),
              write(),
              true,
            ),
            control('Keep growing', '', close),
          ),
        );
      }
      const fed = Object.entries(m.fed)
        .map(([sku, n]) => number(n) + ' ' + cropName(sku))
        .join(', ');
      cards.push(
        note('Water adds 15 seconds of growth every minute. Feeding adds weight only.'),
        row(water, control('Feed crop', '', feed)),
        note('Fed · ' + (fed || 'No goods used') + ' · Fertilized ' + m.fertilizerCount + ' / 5'),
        note(
          number(m.fertilizer) +
            ' basic fertilizer held · Each adds 2 percentage points to the chance of a Golden carrot.',
        ),
        control(
          m.fertilizerCount === 5 ? 'Fertilizer limit reached' : 'Use 1 basic fertilizer',
          '',
          () => submit({ type: 'FertilizeMega', targetId, payload }, mega),
          write() && m.fertilizerCount < 5 && !!m.fertilizer,
        ),
      );
    }
    cards.push(
      row(
        control('Find pedestal', '', () => locate('mega')),
        control('Buy supplies', '', supplies),
        control('Showcase · ' + m.showcase.length, '', () => collection(0)),
      ),
    );
    open('Mega Crop', cards);
    watch(banner, (f) => {
      const v = f.mega;
      if (v.phase !== m.phase) {
        mega();
        return;
      }
      label(
        title,
        v.phase === 'Empty'
          ? 'Ready to sow · ' + number(v.seeds) + ' inputs held'
          : kg(v.weightGram) + (v.remainingMs ? ' · Crane in ' + timer(v.remainingMs) : ' · Crane ready'),
      );
      label(detail, 'Personal best · ' + kg(v.recordGram));
      label(water, v.waterMs ? 'Water in ' + timer(v.waterMs) : 'Water · +15 seconds');
      water.disabled = !write() || !!v.waterMs;
      for (const { tag, n } of badges) {
        const earned = v.badges.includes(n);
        tag.classList.toggle('earned', earned);
        label(tag, (earned ? 'Earned · ' : '') + number(n) + ' kg');
      }
    });
  }
  function feed() {
    const m = read().mega;
    const cards: HTMLElement[] = [
      note(
        'Only ordinary, unreserved goods can be fed. Feeding is permanent and does not shorten the crane timer.',
      ),
    ];
    if (!m.feed.length)
      cards.push(note('No eligible goods. Harvest a crop and keep it in the warehouse.', 'caution'));
    for (const item of m.feed) {
      const btn = control(
        cropName(item.sku) + ' · ' + number(item.available) + ' available',
        '',
        () => amount(item),
        write(),
      );
      btn.prepend(art(item.sku));
      cards.push(btn);
    }
    cards.push(control('Back to crop', '', mega));
    open('Feed Mega Crop', cards);
  }
  function amount(item: Mega['feed'][number]) {
    const m = read().mega;
    const input = element('input');
    input.inputMode = 'numeric';
    input.value = '1';
    input.maxLength = 4096;
    const field = element('label', cropName(item.sku) + ' · Quantity');
    field.append(input);
    const detail = note('', 'key-figure'),
      cost = note('');
    const confirm = control(
      'Confirm feed',
      '',
      () =>
        submit(
          {
            type: 'FeedMega',
            targetId: m.id,
            payload: {
              megaCycleId: m.megaCycleId,
              sku: item.sku,
              qty: input.value,
              confirmed: true,
              unitPrice: String(item.unitPrice),
            },
          },
          mega,
        ),
      false,
      true,
    );
    function preview() {
      const n = /^[1-9][0-9]*$/.test(input.value) ? BigInt(input.value) : 0n;
      const valid = n > 0n && n <= item.available;
      label(
        detail,
        valid
          ? 'Use ' + number(n) + ' · Gain ' + kg(item.grams * n)
          : 'Enter 1 to ' + number(item.available) + '.',
      );
      label(cost, valid ? 'Retail value given up · ' + cash(item.unitPrice * n) : '');
      confirm.disabled = !write() || !valid;
    }
    input.oninput = preview;
    preview();
    open('Review feed', [field, detail, cost, row(confirm, control('Back', '', feed))]);
    input.focus();
    input.select();
  }
  function collection(page: number) {
    const m = read().mega,
      start = page * 5;
    const cards: HTMLElement[] = [note('Protected samples · ' + number(m.showcase.length), 'key-figure')];
    if (!m.showcase.length) cards.push(note('Choose Display after a lift to keep your carrot here.'));
    for (const item of m.showcase.slice(start, start + 5)) {
      const name = specimen(item) + ' · ' + item.megaCycleId;
      cards.push(
        note(name),
        control(
          'Unlock for sale · ' + cash(item.price),
          '',
          () => {
            open('Sell this sample?', [
              note(name, 'key-figure'),
              note('This removes the displayed sample permanently.'),
              row(
                control(
                  'Confirm sale · ' + cash(item.price),
                  '',
                  () =>
                    submit(
                      {
                        type: 'SellDisplayedMega',
                        targetId: m.id,
                        payload: {
                          megaCycleId: item.megaCycleId,
                          confirmed: true,
                        },
                      },
                      () => collection(0),
                    ),
                  write(),
                  true,
                ),
                control('Cancel', '', () => collection(page)),
              ),
            ]);
          },
          write(),
        ),
      );
    }
    if (m.showcase.length > 5)
      cards.push(
        row(
          control('Previous', '', () => collection(page - 1), page > 0),
          control('Next', '', () => collection(page + 1), start + 5 < m.showcase.length),
        ),
      );
    cards.push(control('Back to crop', '', mega));
    open('Mega Showcase', cards);
  }

  function choice(item: Specimen, animate: boolean) {
    shownChoice = item.megaCycleId;
    const { stage, lift } = craneArt(item, animate && options.effects && !motion.matches);
    const result = element('div', '', 'mega-result');
    const action = (choice: 'sell' | 'showcase') =>
      submit({
        type: 'ResolveMega',
        targetId: read().mega.id,
        payload: { megaCycleId: item.megaCycleId, choice },
      });
    const replay = control('Replay lift', '', () => choice(item, true));
    replay.hidden = motion.matches || !options.effects;
    result.append(
      note(specimen(item), 'key-figure'),
      note(
        (item.weightGram > item.previousGram ? 'New record' : 'Previous best stands') +
          ' · Previous best ' +
          kg(item.previousGram),
      ),
      note('Sell now or keep this carrot in your Showcase. Its price is locked.'),
      row(
        control('Sell · ' + cash(item.price), '', () => action('sell'), write()),
        control('Display', '', () => action('showcase'), write()),
        replay,
      ),
    );
    const button = control('Skip', '', () => skip?.());
    const playing = stage.classList.contains('lifting');
    result.hidden = playing;
    button.hidden = !playing;
    skip = undefined;
    open('Mega harvest', [stage, button, result]);
    if (!playing) return;
    button.focus();
    skip = () => {
      skip = undefined;
      stage.classList.remove('lifting');
      stage.querySelectorAll('i').forEach((node) => node.remove());
      result.hidden = false;
      if (document.activeElement === button)
        d.modal.querySelector<HTMLButtonElement>(':scope > button')?.focus();
      button.remove();
    };
    stage.onanimationend = (event) => {
      if (
        event.target === lift &&
        event.animationName === 'crane-carry' &&
        stage.isConnected &&
        d.modal.open &&
        skip
      ) {
        skip();
        if (!options.muted) chime();
      }
    };
  }
  function update() {
    const f = read(),
      r = f.rush,
      m = f.mega;
    label(
      rushLabel,
      r.phase === 'Active'
        ? timer(r.remainingMs) + (f.shelf ? ' · ' + number(f.shelf) + ' left' : ' · Restock!')
        : r.phase === 'Warning'
          ? 'Bus in ' + timer(r.remainingMs)
          : r.hasReport
            ? 'Report'
            : r.ticket
              ? '1 ticket'
              : 'First sale',
    );
    label(
      megaLabel,
      m.pending
        ? 'Choose outcome'
        : m.phase === 'Liftable'
          ? 'Crane ready'
          : m.phase === 'Growing'
            ? timer(m.remainingMs)
            : m.tutorial
              ? 'Free seed'
              : 'Pedestal',
    );
    label(visit, truckTime(f.truck));
    const fresh = Object.values(f.collection.entries).filter((i) => i.fresh).length;
    label(count, fresh ? fresh + ' new' : f.collection.items.length + ' lots');
    reward(f);
    dock.hidden = !f.sold && !f.collection.recent.length;
    rushButton.hidden = megaButton.hidden = truckButton.hidden = !f.sold;
    truckButton.classList.toggle('visiting', f.truck.open);
    rushButton.disabled = !!m.pending && r.hasReport;
    rushButton.title = rushButton.disabled ? 'Resolve your Mega harvest to view the report.' : '';
    dock.classList.toggle('pending', !!m.pending);
    rushButton.classList.toggle('primary', !!r.remainingMs);
    megaButton.classList.toggle('primary', !!m.pending || m.phase === 'Liftable');
    if (!d.modal.open && !document.querySelector('dialog[open]')) {
      if (f.priority === 'mega' && m.pending && m.pending.megaCycleId !== shownChoice)
        choice(m.pending, false);
      else if (f.priority === 'rush' && !f.unread && shownReport !== r.sequence) rush();
    }
    if (skip && motion.matches) skip();
    if (d.modal.open && live && d.body.contains(live.root)) live.paint(f);
    else live = undefined;
    return !!m.pending && d.modal.open;
  }
  return { dock, mega, update, collection: journal.list, truck };
}
