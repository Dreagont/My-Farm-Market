import { businessPanels } from './Business';
import { productionPanels } from './Production';
import { truckTime } from './Truck';
import { control, number, units } from './components/controls';
import { cropName } from '../content/crops';
import { getCrop } from '../content/catalog';
import { frontier, district, type Site, type District } from '../content/world';
import type { Command } from '../sim/commands';
import type { Farm } from './Hud';
import type { panelManager } from './PanelManager';
import { seedCounter } from './SeedCounter';
import { eventPanels } from './EventPanels';
import { merchant } from './Merchant';
import './family.css';

export function element<K extends keyof HTMLElementTagNameMap>(tag: K, text = '', cls = '') {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = cls;
  return el;
}
export const note = (text: string, cls = '') => element('p', text, cls);
export const cash = (value: bigint | number) => units(value, 'coin');
export const cost = (p: Farm, price: bigint) =>
  p.cash < price ? 'Need ' + cash(price - p.cash) + ' more' : cash(p.cash - price) + ' left';
export function art(id: string) {
  const img = element('img');
  img.src = import.meta.env.BASE_URL + 'assets/sprites/product.' + id + '.icon.png';
  img.alt = '';
  return img;
}
type Action<C> = C extends Command ? Omit<C, 'commandId' | 'expectedRevision'> : never;
export type Page = () => void;
export interface Actions {
  read: () => Farm;
  write: () => boolean;
  open: (title: string, content: HTMLElement[], refresh?: Page) => void;
  submit: (order: Action<Command>, next?: Page) => void;
  seeds: Page;
  shop: Page;
  inventory: Page;
  build: Page;
}
type Field = Farm['fields'][number];
export function familyPanels(
  d: ReturnType<typeof panelManager>,
  map: District,
  read: () => Farm,
  write: () => boolean,
  send: (value: string) => void,
  focus: (id: string) => void,
  inventory: Page,
  options: { effects: boolean; muted: boolean },
  low: boolean,
  chime: Page,
  recap: Page,
) {
  let refresh: Page | undefined,
    last = '',
    active = false;
  let submitted: { prior: string | undefined; type: string; next: Page | undefined } | undefined;
  const error = element('div', '', 'panel-error');
  error.setAttribute('role', 'alert');
  d.body.before(error);
  function signature() {
    const p = read();
    return [
      write(),
      p.cash,
      p.sold,
      p.offers[0]?.period,
      p.truck.open,
      p.lastAction?.eventId,
      p.production.changes,
      p.production.period,
      p.production.hint?.target,
      p.shelf,
      p.used,
      ...p.fields.map((f) => f.kind),
    ].join('/');
  }
  function open(title: string, content: HTMLElement[], next?: Page) {
    if (!write()) content.unshift(note('Viewing only. Check the farm panel to resume saving.', 'caution'));
    d.open(title, content);
    d.modal.classList.add('family-manager');
    active = true;
    error.textContent = '';
    refresh = next;
    last = signature();
  }
  function submit(order: Action<Command>, next?: Page) {
    if (submitted || !write()) return;
    submitted = { prior: read().lastAction?.eventId, type: order.type, next };
    d.body.inert = true;
    d.body.setAttribute('aria-busy', 'true');
    send(JSON.stringify({ ...order, expectedRevision: read().revision }));
  }
  function settle() {
    d.body.inert = false;
    d.body.removeAttribute('aria-busy');
    submitted = undefined;
  }
  const ctx: Actions = {
    read,
    write,
    open,
    submit,
    seeds: () => seed.open(),
    shop: () => market.shop(),
    inventory,
    build,
  };
  const seed = seedCounter(ctx, d, options, low, chime);
  const business = businessPanels(
    ctx,
    (entity) => {
      const alert = read().business.alerts.find((a) => a.entity === entity);
      if (!alert) {
        error.textContent = 'This notification is no longer active.';
        return;
      }
      d.modal.close();
      focus(alert.map + '|' + alert.site);
    },
    () => {
      d.modal.close();
      recap();
    },
  );
  const market = merchant(ctx, business.preview, business.displays);
  const events = eventPanels(ctx, d, options, chime, market.supplies, (site) => {
    d.modal.close();
    focus(site);
  });
  d.modal.addEventListener('close', () => {
    if (d.modal.open) return;
    active = false;
    refresh = undefined;
    d.modal.classList.remove('family-manager');
    error.textContent = '';
    seed.dismiss();
  });
  function update() {
    const p = read();
    if (submitted) {
      const { prior, type, next } = submitted;
      if (prior !== p.lastAction?.eventId && type === p.lastAction?.type) {
        settle();
        if (active && d.modal.open) {
          if (next) next();
          else if (type !== 'OpenSeedChest') d.modal.close();
        }
      } else {
        const message = d.modal.parentElement?.querySelector(
          '.farm-panel > .warning[role=alert]',
        )?.textContent;
        if (message || !write()) {
          settle();
          error.textContent = message || 'Saving unavailable. Check the farm panel.';
        } else return;
      }
    }
    if (events.update()) return;
    if (seed.check()) return;
    if (!active || !d.modal.open || !d.modal.classList.contains('family-manager')) return;
    production.update();
    const clock = d.body.querySelector('.truck-clock');
    if (clock && clock.textContent !== truckTime(p.truck)) clock.textContent = truckTime(p.truck);
    const timer = d.body.querySelector('time');
    if (timer) {
      const secs = Math.ceil((300000 - (p.utc % 300000)) / 1000);
      const clock = 'Next rotation in ' + Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
      if (timer.textContent !== clock) timer.textContent = clock;
    }
    if (refresh && signature() !== last) {
      const y = d.body.scrollTop,
        index = [...d.body.querySelectorAll('button')].findIndex((b) => b === document.activeElement);
      refresh();
      last = signature();
      d.body.scrollTop = y;
      if (index >= 0) d.body.querySelectorAll('button')[index]?.focus({ preventScroll: true });
    }
  }
  const fieldAt = (id: string) => read().fields.find((f) => f.plot === id);
  const home = map.id === 'market' ? district(read().stage, 'farm_home', read().variant, read().tier) : map;
  const label = (id: string) => home.sites.find((s) => s.id === id)?.name ?? 'Depot';
  const production = productionPanels(
    ctx,
    label,
    (id) => {
      d.modal.close();
      focus(id);
    },
    () => options.effects,
  );
  const unitAt = (id: string) => read().production.units.find((u) => u.site === id);
  const empty = (s: Site) => read().owned.includes(s.id) && !fieldAt(s.id) && !unitAt(s.id);
  const land = home.sites.filter((s) => s.type === 'plot');
  const name = (f: Field) => (f.building === 'field' ? 'Field' : 'Orchard') + ' · Level ' + number(f.level);
  function summary(s: Site) {
    const p = read(),
      f = fieldAt(s.id),
      source = frontier(home, p.owned).get(s.id);
    if (f)
      return (
        s.name +
        ' · ' +
        name(f) +
        ' · ' +
        (f.cropId ? cropName(f.cropId) + ' ' + (f.kind === 'output_blocked' ? 'pending' : f.kind) : 'Empty')
      );
    if (unitAt(s.id)) return s.name + ' · Chicken coop · ' + unitAt(s.id)!.state;
    if (empty(s)) return s.name + ' · Open for building';
    return (
      s.name +
      (source ? ' · From ' + label(source) + ' · ' + cash(p.land) + ' · ' + cost(p, p.land) : ' · Locked')
    );
  }
  function build() {
    const p = read();
    const row = element('div', '', 'action-row');
    row.append(
      control('Store · Tier ' + p.tier, '', market.shop),
      control('Warehouse', '', market.storage),
      control('Supply shop', '', market.supplies),
    );
    const content: HTMLElement[] = [
      row,
      production.nav(),
      note(number(p.plots) + ' / ' + land.length + ' plots · ' + cash(p.cash), 'key-figure'),
      note(
        'Pick an owned garden to plant, move or pack. Select a linked garden to preview its purchase on the map.',
      ),
    ];
    for (const s of land) {
      const card = element('div', '', 'site-row');
      const owned = p.owned.includes(s.id);
      card.append(control(summary(s), '', () => (owned ? manage(s) : locate(s))));
      card.append(control(owned ? 'Locate' : 'Inspect', '', () => (owned ? locate(s) : manage(s))));
      content.push(card);
    }
    const packed = p.fields.filter((f) => !f.plot);
    if (packed.length) {
      content.push(note('Depot · Place stored buildings for free', 'key-figure'));
      for (const f of packed)
        content.push(control(name(f) + ' · No. ' + (p.fields.indexOf(f) + 1), '', () => move(f)));
    }
    content.push(note('Service lots · Find on map', 'key-figure'));
    for (const s of map.sites.filter((s) => s.type === 'service'))
      content.push(control(s.name, '', () => locate(s)));
    open('Land & services', content, build);
  }
  function locate(s: Site) {
    d.modal.close();
    focus(s.id);
  }
  function move(f: Field) {
    const rows = land.map((s) => control(summary(s), '', () => preview(s, f.building, f)));
    open((f.plot ? 'Move ' : 'Place stored ') + name(f), [
      note('From ' + label(f.plot) + ' · The same building, level and any growing crop move together.'),
      ...(!land.some(empty) ? [note('No free plot. Buy land or pack an empty building.', 'caution')] : []),
      control('Back to land', '', build),
      ...rows,
    ]);
  }
  function preview(s: Site, building: Field['building'], f?: Field) {
    const p = read(),
      plot = s.id;
    const why = !p.owned.includes(plot)
      ? 'You must own this plot first.'
      : fieldAt(plot) || unitAt(plot)
        ? 'Already occupied. Choose an empty garden.'
        : p.placementError;
    const title = f ? (f.plot ? 'Move' : 'Place stored') : 'Build';
    const ghost = element('div', '', 'plan' + (why ? ' invalid' : ''));
    const footprint = element('div', building === 'field' ? 'Field' : 'Orchard', 'ghost');
    footprint.prepend(art(f?.cropId || (building === 'field' ? 'carrot' : 'apple')));
    ghost.append(
      footprint,
      element('strong', 'South entrance'),
      element('span', why ? 'Placement blocked' : 'Clear walkway'),
    );
    const order: Action<Command> = f
      ? { type: f.plot ? 'MoveBuilding' : 'PlaceStoredBuilding', targetId: f.id, payload: { plot } }
      : { type: 'PlaceBuilding', targetId: plot, payload: { building, plot } };
    const info = element('div', '', 'blueprint-copy');
    info.append(
      note((f ? name(f) + ' from ' + label(f.plot) : 'New ' + building) + ' → ' + s.name, 'key-figure'),
      note('6 × 6 tiles · Two-tile entrance · Free'),
      note('Wallet after placement · ' + cash(p.cash)),
      note(why || 'All approaches clear. Stand outside the plot before confirming.', why ? 'caution' : ''),
      control('Confirm ' + title.toLowerCase(), '', () => submit(order), write() && !why, true),
      control('Cancel', '', () => d.modal.close()),
    );
    const panel = element('div', '', 'blueprint');
    panel.append(ghost, info);
    open('Placement preview', [panel], () => preview(s, building, f));
  }
  function manage(s: Site) {
    if (s.id === 'mega' || s.id === 'crane') return events.mega();
    if (s.id === 'seed') return seed.open();
    if (s.id === 'store') return market.shop();
    if (s.id === 'warehouse') return market.storage();
    const unit = unitAt(s.id);
    if (unit) return production.inspect(unit.id);
    if (s.id === 'equipment') return production.tools();
    if (s.id === 'animal') return production.animals();
    if (s.id.includes('.checkout.')) return business.crew();
    if (s.id.includes('.shelf.')) return business.edit(Number(s.id.split('.').at(-1)));
    if (s.id.includes('.proc.')) return production.factory();
    if (s.type !== 'plot') return build();
    const p = read(),
      plot = s.id,
      f = fieldAt(plot);
    const content: HTMLElement[] = [control('Back to land', '', build)];
    if (!p.owned.includes(plot)) {
      const source = frontier(home, p.owned).get(plot);
      const neighbors = home.links
        .filter((pair) => pair.includes(plot))
        .flat()
        .filter((id) => id !== plot);
      content.push(
        note('Plot ' + (p.plots + 1) + ' · ' + cash(p.land) + ' · ' + cost(p, p.land), 'key-figure'),
        note(
          source
            ? 'Connected to ' +
                label(source) +
                '. Purchase includes empty land only. ' +
                (p.used === p.capacity ? 'Warehouse full. There is no immediate payback.' : '')
            : 'Locked. First own a linked garden such as ' + label(neighbors[0]!) + '.',
        ),
        note('Current wallet · ' + cash(p.cash)),
        control('Preview on map', '', () => locate(s)),
        control(
          'Buy ' + s.name,
          '',
          () => submit({ type: 'PurchasePlot', targetId: plot, payload: { price: String(p.land) } }),
          write() && !!source && p.canBuy,
          true,
        ),
      );
      if (p.placementError) content.push(note(p.placementError, 'caution'));
    } else if (!f) {
      content.push(
        control('Animal Shop', '', production.animals),
        note('Choose a building · 6 × 6 tiles', 'key-figure'),
        note(
          'Fields grow annual crops. Orchards grow Apple trees that bear fruit again. You can pack an empty building at any time.',
        ),
      );
      for (const building of ['field', 'orchard'] as const) {
        const stored = p.fields.filter((item) => !item.plot && item.building === building);
        if (!stored.length)
          content.push(control('Build ' + building + ' · Free', '', () => preview(s, building)));
        for (const item of stored)
          content.push(
            control('Place stored ' + name(item) + ' · No. ' + (p.fields.indexOf(item) + 1), '', () =>
              preview(s, building, item),
            ),
          );
      }
    } else {
      const orchard = f.building === 'orchard';
      const order = { targetId: f.id, payload: { cycleId: f.cycleId } };
      content.push(note(name(f) + ' · No. ' + (p.fields.indexOf(f) + 1), 'key-figure'));
      if (!f.cropId) {
        const seeds = p.seeds.filter((t) => t.eligible && t.owned && getCrop(t.id).perennial === orchard);
        if (!seeds.length)
          content.push(note('Unlock Apple at Tier 2. Claim your free pack with two plots.', 'caution'));
        for (const t of seeds) {
          const btn = control(
            'Plant ' + t.name + ' · Level ' + t.level + ' · Free',
            '',
            () => submit({ type: 'Plant', targetId: f.id, payload: { cropId: t.id } }),
            write(),
            true,
          );
          btn.prepend(art(t.id));
          content.push(btn);
        }
        content.push(control('Seed book & chests', '', seed.open));
      } else if (f.kind === 'output_blocked') {
        content.push(
          note('Pending ' + cropName(f.cropId) + ' · Free up storage by stocking the shelf.'),
          control(
            'Collect pending goods',
            '',
            () => submit({ ...order, type: 'CollectPending' }),
            write() && p.used < p.capacity,
            true,
          ),
          control('Open inventory', '', inventory),
        );
      } else {
        const crop = cropName(f.cropId);
        content.push(
          note(
            crop +
              ' · Seed level ' +
              f.cycleLevel +
              (f.kind === 'ripe' ? ' · Ready to harvest' : f.watered ? ' · Watered' : ' · Growing'),
          ),
        );
        if (f.kind === 'ripe')
          content.push(
            control('Harvest ' + crop, '', () => submit({ ...order, type: 'Harvest' }), write(), true),
          );
        else if (!f.watered)
          content.push(
            control('Water · +10%', '', () => submit({ ...order, type: 'WaterField' }), write(), true),
          );
        const loss = orchard ? 'Remove tree' : 'Discard crop';
        content.push(
          control(
            loss,
            '',
            () =>
              open(loss + '?', [
                note(
                  'All uncollected ' + crop + ' and progress will be lost. Your seed stays unlocked.',
                  'caution',
                ),
                control('Keep growing', '', () => manage(s)),
                control(
                  'Confirm removal',
                  '',
                  () =>
                    submit({
                      type: 'CancelCrop',
                      targetId: f.id,
                      payload: { ...order.payload, confirmed: true },
                    }),
                  write(),
                ),
              ]),
            write(),
          ),
        );
      }
      const row = element('div', '', 'action-row');
      row.append(
        control('Move building', '', () => move(f)),
        control(
          'Pack building',
          '',
          () => submit({ type: 'PackBuilding', targetId: f.id, payload: { plot } }),
          write() && !f.cropId,
        ),
      );
      content.push(
        row,
        note(
          f.cropId
            ? 'You can move this crop. Clear the garden before packing.'
            : 'Packing keeps the building and its level in your depot.',
        ),
      );
    }
    open(s.name, content, () => manage(s));
  }
  return {
    build,
    manage,
    update,
    business: business.overview,
    dock: events.dock,
    collection: events.collection,
    truck: events.truck,
    seeds: seed.open,
    shop: market.shop,
    storage: market.storage,
    submit,
  };
}
