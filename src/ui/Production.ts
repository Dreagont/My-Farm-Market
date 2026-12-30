import { marketBays } from '../content/stores';
import { balance, getCrop } from '../content/catalog';
import { cropName } from '../content/crops';
import { familyBays } from '../content/slices/familySlice';
import type { Farm } from './Hud';
import { art, cash, element, note, type Actions, type Page } from './FamilyPanels';
import { control, number } from './components/controls';
import './production.css';

type Unit = Farm['production']['units'][number];
const labels: Record<string, string> = {
  chicken: 'Chicken coop',
  cow: 'Cow barn',
  bee: 'Bee garden',
  juicer: 'Juicer',
  bakery: 'Bakery',
  cheese_maker: 'Cheese Maker',
  feed_basic: 'Basic feed',
  feed_flower: 'Flower feed',
  sprinkler: 'Sprinkler',
  auto_planter: 'Auto Planter',
  harvester: 'Harvester',
  auto_stocker: 'Auto Stocker',
  auto_feeder: 'Auto Feeder',
  tractor: 'Tractor',
};
const gates: Record<string, string> = {
  chicken: 'Fill the restaurant order',
  cow: 'Tier 4 and one export',
  bee: 'Tier 5 and three exports',
  juicer: 'Fill the order and claim the Apple pack',
  bakery: 'Tier 4 and a Wheat harvest',
  cheese_maker: 'Tier 4 and a cow',
  sprinkler: 'Own two plots',
  auto_planter: 'Sprinkler and 12 harvests',
  harvester: 'Planter and 30 harvests',
  auto_stocker: 'Harvester and three paid products',
  auto_feeder: 'Stocker and a placed pen',
  tractor: 'Tier 3 and four plots',
};
const name = (id: string) => labels[id] ?? cropName(id);
const quantity = (n: bigint, id: string) =>
  number(n) + ' ' + name(id) + (n !== 1n && ['apple', 'carrot', 'egg'].includes(id) ? 's' : '');
const row = (...items: HTMLElement[]) => {
  const r = element('div', '', 'action-row');
  r.append(...items);
  return r;
};
const btn = (label: string, act: Page, ok = true, primary = false) => control(label, '', act, ok, primary);
const rate = (n: bigint) =>
  (n < 0n ? '−' : '') +
  number((n < 0n ? -n : n) / 1000n) +
  '.' +
  String((n < 0n ? -n : n) % 1000n)
    .padStart(3, '0')
    .slice(0, 2);
function strip(id: string, title: string, detail: string, tone = '') {
  const panel = element('div', '', 'mill-strip ' + tone),
    copy = element('div');
  copy.append(element('strong', title), note(detail));
  panel.append(art(id), copy);
  return panel;
}
function amount(label: string, value: bigint) {
  const input = element('input');
  input.type = 'text';
  input.inputMode = 'numeric';
  input.value = String(value);
  input.maxLength = 128;
  const wrap = element('label', label, 'mill-number');
  wrap.append(input);
  return { wrap, input };
}
export function productionPanels(
  ctx: Actions,
  label: (site: string) => string,
  locate: (site: string) => void,
  effects: () => boolean,
) {
  const { read, open, submit, inventory, build, write } = ctx;
  const data = () => read().production;
  const siteName = (site: string) =>
    marketBays.includes(site)
      ? 'Market bay ' + (marketBays.indexOf(site) + 1)
      : familyBays.includes(site)
        ? 'Bay ' + (familyBays.indexOf(site) + 1)
        : label(site);
  const own = (id: string) => !!data().tools.find((t) => t.id === id)?.owned;
  const nav = () =>
    row(
      btn('Production', overview),
      btn('Animal Shop', animals),
      btn('Factory', factory),
      btn('Automation', tools),
    );
  function overview() {
    const p = read(),
      d = p.production,
      r = d.throughput;
    const content: HTMLElement[] = [nav()];
    const text = d.delivered
      ? 'Delivered · Wheat discovery open'
      : d.offered
        ? number(d.contributed) + ' / 8 carrots delivered · ' + number(d.carrots) + ' ordinary available'
        : 'Complete a Rush or make a sale and claim the Apple pack';
    const order = strip('carrot', 'Restaurant order', text, d.delivered ? 'done' : '');
    if (!d.delivered) {
      const n = d.carrots < 8n - d.contributed ? d.carrots : 8n - d.contributed;
      const act = (action: 'give' | 'save' | 'cancel') =>
        submit(
          { type: 'Restaurant', targetId: 'tut.restaurant', payload: { action, qty: String(n) } },
          overview,
        );
      if (d.offered) {
        order.append(
          btn(
            'Give ' + number(n) + (n === 1n ? ' carrot' : ' carrots'),
            () => act('give'),
            !!n && write(),
            true,
          ),
        );
        content.push(
          order,
          row(
            btn(d.saveCarrots ? 'Stop saving carrots' : 'Save next harvests', () => act('save'), write()),
            btn('Return contributions', () => act('cancel'), !!d.contributed && write()),
          ),
        );
      } else {
        order.append(btn('Seed counter', ctx.seeds));
        content.push(order);
      }
      content.push(
        note('Reward · One chicken coop kit and 20 basic feed. The eighth carrot completes delivery.'),
      );
    } else {
      order.append(btn(d.kit ? 'Place kit' : 'View pens', animals));
      content.push(order);
      const juice = d.units.find((u) => u.kind === 'juicer');
      const recovery = !d.appleReserve && !juice?.made && !juice?.batch;
      content.push(
        strip(
          'apple_juice',
          'First squeeze · 3 Apples → 1 Apple Juice',
          juice?.made
            ? number(juice.made) + ' made · Stock and sell at the stall'
            : juice?.batch
              ? 'Pressing · Open Factory to check progress'
              : d.appleReserve
                ? 'Three apples set aside for your first batch.'
                : p.appleGift
                  ? 'Plant Apple in an orchard to replace sold fruit.'
                  : 'Claim the Apple pack at the seed counter.',
        ),
      );
      if (recovery)
        content.push(
          btn(
            p.appleGift ? 'Manage orchards' : 'Claim Apple at seed counter',
            p.appleGift ? ctx.build : ctx.seeds,
          ),
        );
    }
    const hint = d.hint;
    if (hint) content.push(btn(hint.text, () => jump(hint.target)));
    const stats = element('div', '', 'mill-stats');
    for (const [title, value] of [
      ['Produced', rate(r.production)],
      ['Potential', rate(r.potential)],
      ['Inputs used', rate(r.input)],
      ['Retail', rate(r.retail)],
      ['Checkout cap', rate(r.checkout)],
      ['Exports', rate(r.exports)],
      ['Net coins', rate(r.net)],
    ]) {
      const cell = element('div', title);
      cell.append(element('strong', value));
      stats.append(cell);
    }
    content.push(
      note(
        r.ms >= 60000
          ? 'Last complete minute · Units per minute'
          : r.ms
            ? 'First minute · Observed rates per minute'
            : 'Rates per minute · Waiting for activity',
        'key-figure',
      ),
      stats,
      note(
        'Storage ' +
          number(p.used) +
          ' / ' +
          number(p.capacity) +
          ' · ' +
          (r.eta === undefined
            ? 'No net filling trend'
            : r.eta
              ? 'Full in about ' + number(r.eta) + ' s'
              : 'Full') +
          ' · Potential assumes uninterrupted inputs. Net includes purchases.',
      ),
      row(btn('Open inventory', inventory), btn('Build & land', build), btn('Store', ctx.shop)),
    );
    for (const u of d.units) content.push(unitLink(u));
    open('Farm production', content, overview);
  }
  function jump(target: string) {
    if (target === 'inventory') return inventory();
    if (target === 'store') return ctx.shop();
    if (target === 'warehouse') return locate('warehouse');
    const u = data().units.find((u) => u.id === target);
    if (u) return inspect(u.id);
    const f = read().fields.find((f) => f.id === target);
    if (f?.plot) locate(f.plot);
  }
  function unitLink(u: Unit) {
    const line = strip(
      u.product,
      name(u.kind) + ' · ' + siteName(u.site),
      u.state + ' · Level ' + u.level + ' · ' + number(u.made) + ' made',
      u.state,
    );
    line.append(btn('Manage ' + siteName(u.site), () => inspect(u.id)));
    return line;
  }
  function animals() {
    shop(true);
  }
  function factory() {
    shop(false);
  }
  function shop(pen: boolean) {
    const p = read(),
      d = p.production,
      free = pen ? d.plots : d.bays;
    const next = pen ? animals : factory;
    const content: HTMLElement[] = [
      nav(),
      note(cash(p.cash) + ' · ' + free.length + (pen ? ' free plots' : ' free service bays'), 'key-figure'),
    ];
    if (pen)
      for (const sku of ['feed_basic', 'feed_flower'] as const) {
        const price = BigInt(balance.feed[sku]);
        const buy = (n: bigint) =>
          btn(
            'Buy ' + n + ' · ' + cash(n * price),
            () =>
              submit(
                { type: 'BuyFeed', targetId: sku, payload: { qty: String(n), price: String(n * price) } },
                animals,
              ),
            write() && p.cash >= n * price,
          );
        content.push(
          row(note(name(sku) + ' · ' + number(d.supplies[sku] ?? 0n) + ' held'), buy(1n), buy(20n)),
        );
      }
    for (const u of d.units.filter((u) => u.pen === pen)) content.push(unitLink(u));
    if (!free.length)
      content.push(
        btn(
          pen ? 'Buy land or pack an empty field' : 'All bays full · Manage a machine',
          pen ? build : overview,
        ),
      );
    for (const c of d.choices.filter((c) => c.pen === pen)) {
      const packed = d.units.find((u) => u.kind === c.kind && !u.site);
      const line = strip(
        c.product,
        name(c.kind) + ' · ' + (packed ? 'In depot' : !c.cost ? 'Kit ready' : cash(c.cost)),
        c.amount + ' ' + name(c.input) + ' → ' + c.output + ' ' + name(c.product) + ' · ' + c.seconds + ' s',
      );
      if (!c.unlocked) line.append(note(gates[c.kind]!, 'mill-gate'));
      else if (packed) line.append(btn('Place stored', () => move(packed)));
      else
        line.append(
          btn(
            'Place ' + name(c.kind),
            () => {
              open('Place ' + name(c.kind), [
                note((c.cost ? cash(c.cost) : 'One kit') + ' · Select a location to confirm.'),
                btn('Back', next),
                ...free.map((site) =>
                  btn(
                    siteName(site),
                    () =>
                      submit(
                        {
                          type: 'BuildProducer',
                          targetId: site,
                          payload: { kind: c.kind, price: String(c.cost) },
                        },
                        () => inspect(data().units.at(-1)!.id),
                      ),
                    write(),
                  ),
                ),
              ]);
            },
            !!free.length && write() && p.cash >= c.cost,
            true,
          ),
        );
      content.push(line);
    }
    open(pen ? 'Animal Shop' : 'Factory', content, next);
  }
  function move(u: Unit) {
    const sites = u.pen ? data().plots : data().bays;
    const place = (site: string) =>
      submit({ type: 'MoveProducer', targetId: u.id, payload: { site } }, () => inspect(u.id));
    open('Move ' + name(u.kind), [
      note('Work, inputs and pending output travel with the building. Packing turns it off.'),
      btn('Back', () => inspect(u.id)),
      ...sites.map((site) => btn('Move to ' + siteName(site), () => place(site), write())),
      btn('Pack in depot', () => place(''), write() && !!u.site && !u.pending && !u.batch),
    ]);
  }
  function inspect(id: string) {
    const p = read(),
      d = p.production,
      u = d.units.find((x) => x.id === id)!;
    const again = () => inspect(id);
    const cfg = {
      enabled: u.enabled,
      partial: u.partial,
      premium: u.premium,
      priority: u.priority,
      repeat: u.repeat,
      reserve: u.reserve,
      limit: String(u.limit),
      recipe: u.product,
    };
    const apply = (patch: Partial<typeof cfg>) =>
      submit({ type: 'ConfigureProducer', targetId: id, payload: { ...cfg, ...patch } }, again);
    const b = u.batch,
      s = u.supply,
      m = u.materials;
    const desc = b
      ? quantity(b.consumed, b.input) + ' spent → ' + quantity(b.output, b.recipe)
      : u.pending
        ? number(u.pendingQty) + ' waiting · Free storage space'
        : u.state === 'Starved'
          ? 'Need ' + name(u.input) + ' · Check minimum stock'
          : u.enabled
            ? 'Ready for a new batch'
            : 'Turn on to start a batch';
    const head = strip(
      u.product,
      u.state + ' · ' + siteName(u.site) + ' · Level ' + u.level,
      desc,
      u.state + (effects() ? ' motion' : ''),
    );
    if (b) {
      const bar = element('progress');
      bar.max = 1000;
      bar.dataset.work = id;
      const eta = note('');
      eta.dataset.eta = id;
      head.children[1]!.append(bar);
      head.append(eta);
    } else head.append(note(number(u.made) + ' made', 'key-figure'));
    const content: HTMLElement[] = [nav(), head];
    if (!u.site) {
      open(name(u.kind) + ' · Depot', [...content, btn('Place stored', () => move(u))]);
      return;
    }
    if (s)
      content.push(
        note(
          'Comfort · ' +
            (b || s.available ? 'Fed' : 'Hungry') +
            ' · Habitat ' +
            u.habitat +
            '/3 · Mastery ' +
            number(s.m) +
            ' · ' +
            number(s.have) +
            ' feed, ' +
            number(d.minimum[u.input] ?? 0n) +
            ' held back for automation',
        ),
        note(
          'Full cycle · Standard ' +
            number(s.standard) +
            ' for ' +
            cash(s.standardCost) +
            ' vs premium ' +
            number(s.premium) +
            ' for ' +
            cash(s.standardCost * 2n) +
            ' · Premium uses double feed' +
            (s.standard === s.premium ? ' with no extra whole product.' : '.'),
          s.standard === s.premium ? 'caution' : '',
        ),
      );
    if (m) {
      const value = (id: string) => p.goods.find((g) => g.sku === id)!.price;
      content.push(
        note(
          number(m.free) +
            ' free inputs · ' +
            number(m.held) +
            ' reserved here · ' +
            number(m.gift) +
            ' tutorial · Keep ' +
            number(d.minimum[u.input] ?? 0n),
        ),
        note(
          'At current prices · Raw ' +
            cash(value(u.input) * u.amount) +
            ' vs processed ' +
            cash(value(u.product)) +
            ' per batch',
        ),
      );
    }
    content.push(
      note(
        'Next · ' +
          quantity(u.amount, u.input) +
          ' per batch · ' +
          number(u.limit || u.max) +
          ((u.limit || u.max) === 1n ? ' batch in ' : ' batches in ') +
          u.seconds +
          ' s · ' +
          number(u.manual) +
          ' ready',
        'key-figure',
      ),
    );
    content.push(
      row(
        btn(
          u.pen ? 'Feed once' : 'Start once',
          () => submit({ type: 'StartBatch', targetId: id, payload: { recipe: u.product } }, again),
          write() && !!u.manual && !b && !u.pending && u.enabled,
          true,
        ),
        btn(
          u.pending ? 'Free space' : u.pen ? 'Buy feed' : 'Manage crops',
          u.pending ? inventory : u.pen ? animals : build,
        ),
        btn('Locate ' + siteName(u.site), () => locate(u.site)),
      ),
    );
    content.push(
      row(
        btn(u.enabled ? 'Turn off' : 'Turn on', () => apply({ enabled: !u.enabled }), write()),
        u.pen && !own('auto_feeder')
          ? btn('Unlock Auto Feeder', tools)
          : btn(
              u.repeat ? 'Stop after current' : u.pen ? 'Enable Auto Feeder' : 'Start & repeat',
              () => apply({ repeat: !u.repeat }),
              write() && u.enabled,
            ),
        u.pen
          ? btn(u.premium ? 'Use standard' : 'Use premium', () => apply({ premium: !u.premium }), write())
          : btn(
              'Reserve · ' + u.reserve,
              () => apply({ reserve: ({ 0: 1, 1: 2, 2: 5, 5: 0 } as Record<number, number>)[u.reserve]! }),
              write(),
            ),
      ),
    );
    content.push(
      row(
        btn('Partial batches · ' + (u.partial ? 'On' : 'Off'), () => apply({ partial: !u.partial }), write()),
        btn('Batch size & priority', () => settings(u, apply)),
        btn('Keep minimum', () => minimum(u.input, again)),
      ),
    );
    const upgrade = (habitat: boolean, cost: bigint) =>
      btn(
        (habitat ? 'Habitat' : 'Level up') + ' · ' + cash(cost),
        () =>
          submit({ type: 'UpgradeProducer', targetId: id, payload: { habitat, price: String(cost) } }, again),
        write() && p.cash >= cost,
      );
    content.push(
      row(
        upgrade(false, u.price),
        ...(u.pen && u.habitat < 3 ? [upgrade(true, u.habitatPrice)] : []),
        btn('Move or pack', () => move(u)),
      ),
    );
    content.push(note('Changes apply to the next cycle. The current batch always finishes.'));
    open(name(u.kind), content, again);
    update();
  }
  function settings(u: Unit, apply: (patch: { limit: string; priority: number }) => void) {
    const n = amount('Batches · 0 for full capacity', u.limit),
      priority = amount('Priority · 1 first, 999 last', BigInt(u.priority));
    open('Batch settings', [
      note('Maximum ' + number(u.max) + ' batches. Earlier priorities receive inputs first.'),
      n.wrap,
      priority.wrap,
      btn(
        'Apply settings',
        () => apply({ limit: n.input.value, priority: Number(priority.input.value) }),
        write(),
      ),
      btn('Back', () => inspect(u.id)),
    ]);
  }
  function minimum(id: string, back: Page) {
    const n = amount('Keep ' + name(id), data().minimum[id] ?? 0n);
    open('Minimum inventory', [
      note('Automatic use stops at this amount. Existing started batches are unchanged.'),
      n.wrap,
      btn(
        'Save minimum',
        () => submit({ type: 'KeepStock', targetId: id, payload: { qty: n.input.value } }, back),
        write(),
      ),
      btn('Back', back),
    ]);
  }
  function update() {
    const u = data().units;
    for (const bar of document.querySelectorAll<HTMLProgressElement>('progress[data-work]')) {
      const b = u.find((x) => x.id === bar.dataset.work)?.batch;
      if (!b) continue;
      const progress = Number((b.progressQ * 1000n) / b.requiredQ);
      if (!bar.hasAttribute('value') || bar.value !== progress) bar.value = progress;
      const text = bar.closest('.mill-strip')?.querySelector('[data-eta]');
      const eta = number((b.requiredQ - b.progressQ + 9999999n) / 10000000n) + ' s left';
      if (text && text.textContent !== eta) text.textContent = eta;
    }
  }
  function tools() {
    const p = read(),
      d = p.production;
    const content: HTMLElement[] = [
      nav(),
      note(
        cash(p.cash) +
          ' · ' +
          number(d.cycles) +
          ' harvests · ' +
          d.paid +
          (d.paid === 1 ? ' paid product' : ' paid products'),
        'key-figure',
      ),
    ];
    if (own('sprinkler')) content.push(btn('Garden policies', gardens));
    if (own('tractor')) content.push(btn('Drive tractor', tractor));
    if (own('auto_stocker')) content.push(btn('Shelf priority · ' + (d.stock ? 'On' : 'Off'), stock));
    if (own('auto_feeder')) content.push(btn('Feed budget · ' + (d.autoBuy ? 'On' : 'Off'), budget));
    for (const t of d.tools) {
      const price = BigInt(t.price);
      const line = row(
        note(name(t.id), 'key-figure'),
        note(t.owned ? 'Owned' : t.unlocked ? 'Available' : gates[t.id]!),
      );
      if (!t.owned)
        line.append(
          btn(
            'Buy · ' + cash(price),
            () => submit({ type: 'BuyTool', targetId: t.id, payload: { price: t.price } }, tools),
            write() && t.unlocked && p.cash >= price,
          ),
        );
      else
        line.append(
          btn(
            'Configure ' + name(t.id),
            t.id === 'auto_stocker'
              ? stock
              : t.id === 'auto_feeder'
                ? animals
                : t.id === 'tractor'
                  ? tractor
                  : gardens,
          ),
        );
      content.push(line);
    }
    open('Automation', content, tools);
  }
  function gardens() {
    const p = read(),
      content = [
        nav(),
        note(
          'Sprinklers water at planting. Auto Planter uses only your selected permanent seed, with no purchases.',
        ),
      ];
    for (const f of p.fields.filter((f) => f.plot)) {
      const q = p.production.fields[f.id] ?? { water: false, plant: '', harvest: false };
      const change = (patch: Partial<typeof q>) =>
        submit({ type: 'FieldPolicy', targetId: f.id, payload: { ...q, ...patch } }, gardens);
      const plant = () => {
        const seeds = p.seeds.filter(
          (t) => t.eligible && getCrop(t.id).perennial === (f.building === 'orchard'),
        );
        open('Auto Planter · ' + label(f.plot), [
          btn('Stop planting', () => change({ plant: '' })),
          ...seeds.map((t) =>
            btn(
              t.name + (t.owned ? ' · Free' : ' · Wait for discovery'),
              () => change({ plant: t.id }),
              write(),
            ),
          ),
          btn('Back', gardens),
        ]);
      };
      const state =
        f.kind === 'output_blocked' || (q.harvest && p.used === p.capacity && f.kind === 'ripe')
          ? 'Blocked'
          : q.plant && !p.seeds.find((t) => t.id === q.plant)?.owned
            ? 'Waiting for seed'
            : !q.harvest && !q.water && !q.plant
              ? 'Off'
              : f.kind === 'growing'
                ? 'Running'
                : 'Idle';
      content.push(
        note(label(f.plot) + ' · ' + state, 'key-figure'),
        row(
          btn('Water · ' + (q.water ? 'On' : 'Off'), () => change({ water: !q.water }), write()),
          btn('Plant · ' + (q.plant ? name(q.plant) : 'Off'), plant, own('auto_planter') && write()),
          btn(
            'Harvest · ' + (q.harvest ? 'On' : 'Off'),
            () => change({ harvest: !q.harvest }),
            own('harvester') && write(),
          ),
          btn('Locate', () => locate(f.plot)),
        ),
      );
    }
    open('Garden policies', content, gardens);
  }
  function tractor() {
    const p = read(),
      checks = p.fields
        .filter((f) => f.plot)
        .map((f) => {
          const check = element('input');
          check.type = 'checkbox';
          check.checked = true;
          const entry = element(
            'label',
            label(f.plot) + ' · ' + (f.kind === 'ripe' ? 'Ready' : 'Not ready'),
            'mill-select',
          );
          entry.prepend(check);
          return { check, entry, id: f.id, cycle: f.cycleId };
        });
    const go = btn(
      'Harvest selected',
      () =>
        submit(
          {
            type: 'BulkHarvest',
            targetId: p.storeId,
            payload: { rows: checks.filter((i) => i.check.checked).map(({ id, cycle }) => ({ id, cycle })) },
          },
          tractor,
        ),
      write(),
      true,
    );
    open('Tractor', [
      nav(),
      ...p.production.bulk.map((i) =>
        note(
          label(p.fields.find((f) => f.id === i.id)!.plot) +
            ' · ' +
            i.result +
            (i.qty ? ' · ' + number(i.qty) : ''),
          'key-figure',
        ),
      ),
      ...checks.map((i) => i.entry),
      go,
    ]);
  }
  function stock() {
    const p = read(),
      d = p.production;
    const set = (active: boolean, priority: string[]) =>
      submit({ type: 'StockPolicy', targetId: p.storeId, payload: { active, priority } }, stock);
    const content: HTMLElement[] = [
      nav(),
      note('First to last · ' + (d.priority.map(name).join(' → ') || 'Default product order')),
      btn(d.stock ? 'Turn Stocker off' : 'Turn Stocker on', () => set(!d.stock, d.priority), write(), true),
    ];
    for (const item of p.goods)
      content.push(
        row(
          btn(
            'Prioritize ' + item.name,
            () => set(d.stock, [item.sku, ...d.priority.filter((i) => i !== item.sku)]),
            write(),
          ),
          btn('Keep ' + number(d.minimum[item.sku] ?? 0n), () => minimum(item.sku, stock)),
        ),
      );
    open('Auto Stocker', content, stock);
  }
  function budget() {
    const p = read(),
      d = p.production,
      b = d.budget;
    const cap = amount('Spend at most per UTC hour', b.cap),
      hold = amount('Keep in wallet', b.hold);
    const set = (active: boolean) =>
      submit(
        {
          type: 'FeedBudget',
          targetId: p.storeId,
          payload: { active, cap: cap.input.value, hold: hold.input.value },
        },
        budget,
      );
    open('Feed budget', [
      nav(),
      note(
        'Auto-buy · ' +
          (d.autoBuy ? 'On' : 'Off') +
          ' · ' +
          cash(b.spent) +
          ' spent this UTC hour. Changing limits preserves spending.',
      ),
      cap.wrap,
      hold.wrap,
      row(
        btn('Save & enable', () => set(true), write()),
        btn('Save & disable', () => set(false), write()),
      ),
      ...['feed_basic', 'feed_flower'].map((id) =>
        btn('Keep ' + number(d.minimum[id] ?? 0n) + ' ' + name(id), () => minimum(id, budget)),
      ),
    ]);
  }
  return { overview, inspect, animals, factory, tools, gardens, update, nav };
}
