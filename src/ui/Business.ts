import { balance } from '../content/catalog';
import { cropName } from '../content/crops';
import { blueprints, spec } from '../content/stores';
import { confirmation } from '../sim/business/previewExpansion';
import { hireCost } from '../sim/employees';
import { category, checkLayout } from '../sim/retail/layout';
import { control, number } from './components/controls';
import { art, cash, element, note, type Actions } from './FamilyPanels';
import './business.css';

const btn = (title: string, click: () => void, enabled = true, primary = false) =>
  control(title, '', click, enabled, primary);
function row(...items: HTMLElement[]) {
  const d = element('div', '', 'action-row');
  d.append(...items);
  return d;
}
function stockList(stock: { sku: string; place: string; qty: string }[]) {
  return stock.map((i) =>
    note(
      cropName(i.sku) +
        ' × ' +
        number(BigInt(i.qty)) +
        ' · ' +
        i.place.replace('.', ' / ').replace('pendingOutput', 'waiting for space'),
    ),
  );
}
function moves(list: { id: string; from: string; to: string }[]) {
  return list.map(({ id, from, to }) =>
    note(
      id +
        ' · Home ' +
        from.replace('storeServiceLot', 'grocery') +
        ' → Market ' +
        to.replace('storeServiceLot', 'supermarket'),
    ),
  );
}
export function businessPanels(ctx: Actions, follow: (entity: string) => void, watch: () => void) {
  const { read, open, write, submit } = ctx;
  const get = () => read().business.market!;
  function preview(): void {
    const p = read(),
      q = p.business.quote;
    if (!q) return overview();
    const grid = element('div', '', 'opening-grid');
    function requirements(quote: typeof q) {
      grid.replaceChildren();
      for (const r of quote!.requirements.slice(1)) {
        const item = element('div', '', r.pass ? 'met' : 'short');
        item.append(
          element('strong', r.label),
          note(
            number(r.current) +
              ' / ' +
              number(r.target) +
              (r.pass ? ' · Ready' : ' · Need ' + number(r.need)),
          ),
        );
        grid.append(item);
      }
    }
    requirements(q);
    const data = q.assets;
    const after = note('', 'key-figure');
    const report = element('details');
    report.append(
      element('summary', 'Inspect moves and assets at revision ' + q.revision),
      ...moves(q.moves),
      note(
        data.fields +
          ' fields · ' +
          data.pens +
          ' pens · ' +
          data.cycles.length +
          ' crops · ' +
          data.batches.length +
          ' batches · ' +
          data.orders.length +
          ' orders',
      ),
      note(
        'Warehouse ' +
          data.warehouse +
          ' · ' +
          data.policy +
          ' policy · ' +
          (data.autoStock ? 'Auto Stocker on' : 'Manual stocking'),
      ),
      note(
        'Seed Book, chest results, crew progress, reserved and protected items stay with you. Kiosks move east. The grocery lot becomes a plaza.',
      ),
      ...stockList(data.stock),
    );
    const pay = btn(
      'Open supermarket · ' + cash(q.fee),
      () => {
        pay.textContent = 'Rechecking and saving…';
        submit({ type: 'ExpandBusiness', targetId: p.storeId, payload: confirmation(q) });
      },
      write() && !q.reasons.length,
      true,
    );
    const update = () => {
      const live = read().business.quote;
      if (!live || live.quoteId !== q.quoteId) {
        preview();
        return;
      }
      requirements(live);
      pay.disabled = !write() || !!live.reasons.length;
      pay.textContent = 'Open supermarket · ' + cash(q.fee);
      after.textContent =
        live.after.coins < 0n
          ? 'Short by ' + cash(-live.after.coins)
          : 'Wallet after opening · ' + cash(live.after.coins);
    };
    update();
    open(
      'Grand Opening',
      [
        note('Family Farm → Mixed Farm + Town Supermarket', 'key-figure'),
        note(
          'Keep all ' +
            p.plots +
            ' owned plots. Open ' +
            q.newlyEligible +
            ' more to buy, with terraces to the south and river beds across the bridge.',
        ),
        note(
          'Tier 4 · ' +
            number(q.before.shelves) +
            ' → ' +
            number(q.after.shelves) +
            ' display spaces · ' +
            q.after.bays +
            ' processing bays · Two cashiers and one restocker',
        ),
        grid,
        note(
          'Land ' +
            number(BigInt(q.breakdown.land)) +
            ' + construction ' +
            number(BigInt(q.breakdown.tier4!)) +
            ' + relocation ' +
            number(BigInt(q.breakdown.relocation)) +
            ' · One payment',
        ),
        after,
        row(pay, btn('Review land', ctx.build), btn('Manage stock', ctx.inventory)),
        report,
      ],
      update,
    );
  }
  function history() {
    const r = get().report;
    open('Grand Opening report', [
      note(
        'Paid ' + cash(r.fee) + ' once · Tier 3 → 4 · ' + r.assets.owned.length + ' owned · 12 → 36 plots',
        'key-figure',
      ),
      note('Home plaza freed · Processing moved to Market · Seed, equipment and animal kiosks moved east.'),
      note(
        r.assets.fields +
          ' fields · ' +
          r.assets.pens +
          ' pens · ' +
          r.assets.cycles.length +
          ' crops · ' +
          r.assets.batches.length +
          ' batches · ' +
          r.assets.orders.length +
          ' orders',
      ),
      note(
        'Revision ' +
          number(r.committedRevision - 1n) +
          ' → ' +
          number(r.committedRevision) +
          ' · ' +
          r.receipt!.receiptId,
      ),
      ...moves(r.moves),
      ...stockList(r.assets.stock),
      ...r.assets.cycles.map((id) => note('Crop · ' + id)),
      ...r.assets.batches.map((id) => note('Batch · ' + id)),
      ...r.assets.orders.map((id) => note('Order · ' + id)),
      row(btn('Business', overview), btn('Replay celebration', watch)),
    ]);
  }
  function overview(): void {
    const p = read(),
      m = p.business.market;
    if (!m) return preview();
    const r = p.business.revenue;
    const content: HTMLElement[] = [
      note(
        spec(p.tier).name + ' · ' + number(p.shelf) + ' / ' + number(p.shelfCapacity) + ' displayed',
        'key-figure',
      ),
      note(
        m.bottleneck +
          ' · ' +
          m.checkout +
          ' checkout, ' +
          m.restock +
          ' restock capacity, ' +
          m.demand +
          ' demand per work second',
      ),
      note(
        'Queue pressure · ' +
          m.queue +
          ' unserved per minute · ' +
          number(m.substitutions) +
          ' substitutions · Service ' +
          m.score +
          '% last minute',
      ),
      row(btn('Displays', displays), btn('Employees', crew), btn('Store upgrades', ctx.shop)),
      row(
        btn('Stock shelves', ctx.inventory),
        btn('Land & production', ctx.build),
        btn('Opening report', history),
      ),
    ];
    if (p.rush.opening)
      content.push(
        btn(
          'Use opening Rush · 30 s notice + 60 s rush',
          () =>
            submit(
              { type: 'OpeningRush', targetId: p.storeId, payload: { sequence: p.rush.sequence } },
              overview,
            ),
          write() && p.rush.canOpen,
          true,
        ),
        note(
          p.rush.canOpen
            ? 'Your opening ticket is separate from the tutorial ticket.'
            : 'Ticket saved. Finish active events and keep saleable goods on hand.',
        ),
      );
    content.push(
      note(
        'Lifetime sales · Checkout ' +
          cash(r.checkout) +
          ' · Special finds ' +
          cash(r.special) +
          ' · Mega ' +
          cash(r.mega) +
          ' · Export ' +
          cash(r.exports),
      ),
      note('Total spending ' + cash(r.cost) + ' · Seed chests ' + cash(p.chestSpent)),
    );
    for (const a of p.business.alerts)
      content.push(
        btn(a.text + ' · ' + (a.map === 'market' ? 'Market' : 'Mixed Farm') + ' · ' + a.entity, () =>
          follow(a.entity),
        ),
      );
    open('Business overview', content, overview);
  }
  function crew() {
    const m = get(),
      p = read();
    const content: HTMLElement[] = [
      note(m.team.length + ' / ' + m.slots + ' staff · One-time fees, no payroll', 'key-figure'),
      note(
        'Each training level adds 5%. A second cashier adds 25% of a lane. Sales still require demand and stock.',
      ),
      row(
        btn('Business', overview),
        btn(
          'Hire restocker · ' + cash(hireCost('restocker')),
          () => hire('restocker', 0),
          write() && p.cash >= hireCost('restocker') && m.team.length < m.slots,
        ),
      ),
    ];
    function hire(role: 'cashier' | 'restocker', lane: number) {
      submit(
        { type: 'Hire', targetId: p.storeId, payload: { role, lane, price: String(hireCost(role)) } },
        crew,
      );
    }
    const lanes = Array.from({ length: spec(p.tier).checkoutLanes }, (_, i) => i);
    const room = (lane: number) => m.team.filter((w) => w.role === 'cashier' && w.lane === lane).length < 2;
    content.push(
      row(
        ...lanes.map((n) =>
          btn(
            'Hire lane ' + (n + 1) + ' · ' + cash(hireCost('cashier')),
            () => hire('cashier', n),
            write() && p.cash >= hireCost('cashier') && room(n) && m.team.length < m.slots,
          ),
        ),
      ),
    );
    for (const [i, w] of m.team.entries()) {
      const targetId = w.id;
      const assign = (active: boolean, lane = w.lane) =>
        submit({ type: 'AssignWorker', targetId, payload: { active, lane } }, crew);
      const max = w.level >= balance.employee.maxRoleTrainingLevel;
      const other = lanes.find((n) => n !== w.lane && room(n));
      content.push(
        note(
          i +
            1 +
            ' · ' +
            (w.role === 'cashier' ? 'Cashier · Lane ' + (w.lane + 1) : 'Restocker') +
            ' · Level ' +
            w.level +
            ' · ' +
            w.rate +
            '/s · ' +
            number(w.work) +
            ' handled',
          'key-figure',
        ),
        row(
          btn(
            w.active ? 'Pause worker ' + (i + 1) : 'Resume worker ' + (i + 1),
            () => assign(!w.active),
            write(),
          ),
          btn(
            max ? 'Fully trained' : 'Train ' + (i + 1) + ' · ' + cash(w.price),
            () => submit({ type: 'Train', targetId, payload: { price: String(w.price) } }, crew),
            write() && !max && p.cash >= w.price,
          ),
          ...(w.role === 'cashier' && other !== undefined
            ? [btn('Move to lane ' + (other + 1), () => assign(w.active, other), write())]
            : []),
        ),
      );
    }
    open('Employees', content);
  }
  function displays() {
    const m = get();
    const list: HTMLElement[] = [
      row(
        btn('Business', overview),
        btn('Edit floor plan', layout),
        btn('Stock from inventory', ctx.inventory),
      ),
      note(
        'Auto Stocker uses free goods only. Locked items, protected finds, reservations and orders stay put. Lower priority numbers fill first.',
      ),
    ];
    for (const [i, r] of m.shelves.entries()) {
      const label =
        'Display ' +
        (i + 1) +
        (i < 2 ? ' · Chilled' : '') +
        ' · ' +
        (r.enabled ? (r.sku ? cropName(r.sku) : 'Flexible') : 'Paused');
      const b = btn(
        label + ' · ' + (r.capacity - r.room) + ' / ' + r.capacity + ' · Priority ' + r.priority,
        () => edit(i),
      );
      const sku = r.goods[0]?.sku || r.sku;
      if (sku) b.prepend(art(sku));
      list.push(b);
    }
    open('Displays & restocking', list);
  }
  function edit(i: number) {
    const r = get().shelves[i]!,
      p = read();
    const pick = element('select');
    pick.add(new Option('Flexible · Any compatible item', ''));
    for (const g of p.goods) {
      const option = new Option(category(g.sku) + ' · ' + g.name, g.sku);
      option.disabled = category(g.sku) === 'Chilled' && i > 1;
      pick.add(option);
    }
    pick.value = r.sku;
    const field = (label: string, input: HTMLElement) => {
      const l = element('label', label, 'mill-number');
      l.append(input);
      return l;
    };
    const priority = element('input'),
      floor = element('input'),
      active = element('input');
    priority.value = String(r.priority);
    floor.value = String(r.floor);
    active.type = 'checkbox';
    active.checked = r.enabled;
    const transfer = note('');
    const apply = btn(
      'Save display',
      () =>
        submit(
          {
            type: 'AssignShelfProduct',
            targetId: p.storeId,
            payload: {
              fixture: r.id,
              sku: pick.value,
              priority: Number(priority.value),
              floor: floor.value,
              enabled: active.checked,
            },
          },
          displays,
        ),
      write(),
      true,
    );
    const update = () => {
      const qty = r.goods.reduce((n, g) => n + (pick.value && pick.value !== g.sku ? g.qty : 0n), 0n);
      transfer.textContent =
        'Return ' +
        number(qty) +
        ' incompatible items to storage · ' +
        number(p.capacity - p.used) +
        ' spaces available';
      apply.disabled = !write() || qty > p.capacity - p.used;
    };
    pick.onchange = update;
    update();
    open('Display ' + (i + 1), [
      note(r.goods.map((g) => cropName(g.sku) + ' × ' + number(g.qty)).join(' · ') || 'Empty display'),
      field('Product', pick),
      field('Priority · 0 first, 100 last', priority),
      field('Keep in warehouse', floor),
      field('Open for service', active),
      transfer,
      row(apply, btn('Back', displays)),
      note('Stock this display · Current assignment'),
      ...p.goods
        .filter((g) => g.available && (!r.sku || r.sku === g.sku) && (i < 2 || category(g.sku) !== 'Chilled'))
        .map((g) => {
          const qty = r.room < g.available ? r.room : g.available;
          return btn(
            'Move ' + number(qty) + ' × ' + g.name,
            () =>
              submit(
                {
                  type: 'StockShelf',
                  targetId: p.storeId,
                  payload: { fixture: r.id, sku: g.sku, qty: String(qty) },
                },
                displays,
              ),
            write() && r.enabled && qty > 0n,
          );
        }),
    ]);
  }
  function layout() {
    const p = read(),
      plan = blueprints[p.tier - 1]!,
      rows = structuredClone(get().shelves);
    const grid = element('div', '', 'floor-plan'),
      status = note('');
    grid.style.gridTemplateColumns = 'repeat(' + plan.outerSize[0] + ',1fr)';
    grid.style.gridTemplateRows = 'repeat(' + plan.outerSize[1] + ',1fr)';
    grid.style.aspectRatio = plan.outerSize.join('/');
    let selected = 0;
    const apply = btn(
      'Apply floor plan',
      () =>
        submit(
          {
            type: 'ApplyStoreLayout',
            targetId: p.storeId,
            payload: { positions: rows.map(({ x, y, vertical }) => ({ x, y, vertical })) },
          },
          displays,
        ),
      write(),
      true,
    );
    function shift(x: number, y: number, turn = false) {
      const r = rows[selected]!;
      r.x = Math.max(0, Math.min(plan.outerSize[0]! - 2, r.x + x));
      r.y = Math.max(0, Math.min(plan.outerSize[1]! - 2, r.y + y));
      if (turn) r.vertical = !r.vertical;
      paint();
    }
    function paint() {
      grid.replaceChildren();
      for (const f of plan.checkoutFixtures) {
        const box = element('span', 'Till');
        box.style.gridArea = f.localRect[1]! - 3 + '/' + (f.localRect[0]! + 1) + '/span 6/span 2';
        grid.append(box);
      }
      rows.forEach((r, i) => {
        const b = btn(String(i + 1), () => {
          selected = i;
          paint();
          grid.querySelectorAll('button')[i]?.focus();
        });
        b.setAttribute('aria-pressed', String(i === selected));
        b.style.gridArea =
          Math.max(0, r.y) +
          1 +
          '/' +
          (Math.max(0, r.x) + 1) +
          '/span ' +
          (r.vertical ? 2 : 1) +
          '/span ' +
          (r.vertical ? 1 : 2);
        b.draggable = true;
        b.ondragstart = () => {
          selected = i;
        };
        grid.append(b);
      });
      status.textContent = 'Display ' + (selected + 1) + ' · ';
      try {
        checkLayout(p.tier, rows);
        status.textContent += 'Routes clear';
        apply.disabled = !write();
      } catch {
        status.textContent += 'Blocked · Leave two tiles for aisles and keep queues clear';
        apply.disabled = true;
      }
      grid.classList.toggle('blocked', apply.disabled);
    }
    grid.ondragover = (e) => e.preventDefault();
    grid.ondrop = (e) => {
      e.preventDefault();
      const b = grid.getBoundingClientRect();
      const r = rows[selected]!;
      r.x = Math.floor(((e.clientX - b.left) / b.width) * plan.outerSize[0]!);
      r.y = Math.floor(((e.clientY - b.top) / b.height) * plan.outerSize[1]!);
      paint();
    };
    paint();
    open('Store floor plan', [
      note('Select a display and drag or use the direction buttons. Changes are saved together.'),
      grid,
      status,
      row(
        btn('Left', () => shift(-1, 0)),
        btn('Right', () => shift(1, 0)),
        btn('Up', () => shift(0, -1)),
        btn('Down', () => shift(0, 1)),
        btn('Rotate', () => shift(0, 0, true)),
      ),
      row(apply, btn('Cancel', displays)),
    ]);
  }
  return { preview, overview, displays, crew, edit };
}
