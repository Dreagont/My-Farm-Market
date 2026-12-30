import { art, cash, cost, element, note, type Actions } from './FamilyPanels';
import { control, number, units } from './components/controls';
import { balance } from '../content/catalog';
import { cropName } from '../content/crops';

export function merchant(ctx: Actions, preview: () => void, displays: () => void) {
  const { open, read, submit, write, inventory } = ctx;
  function shop() {
    const p = read(),
      tier = balance.storeTiers[p.tier - 1]!,
      q = p.storeUpgrade;
    const nav = element('div', '', 'action-row');
    nav.append(
      control('Stock shelves', '', inventory),
      control('Warehouse', '', storage),
      control('Supply shop', '', supplies),
    );
    const content: HTMLElement[] = [
      note(
        'Tier ' +
          p.tier +
          ' · ' +
          tier.footprint.join(' × ') +
          ' tiles · ' +
          units(tier.shelfFixtures, 'shelf fixture') +
          (p.business.market
            ? ' · ' + p.business.market.checkout + ' checkouts/s'
            : ' · One checkout every ' + tier.rateDen + ' s'),
        'key-figure',
      ),
      note('Sold ' + number(p.sold) + ' · ' + cash(p.revenue) + ' earned · ' + cash(p.cash) + ' available'),
      nav,
    ];
    if (q) {
      const t = q.target;
      content.push(
        note(
          'Tier ' + t.tier + ' · ' + t.name + ' · ' + cash(t.price) + ' · ' + cost(p, BigInt(t.price)),
          'key-figure',
        ),
        note(
          number(q.progress) +
            ' / ' +
            number(q.need) +
            (p.tier === 4 ? ' exports · ' : p.tier === 5 ? ' route · ' : ' paid units · ') +
            t.footprint.join(' × ') +
            ' tiles · Capacity ' +
            t.shelfCapacity +
            ' · ' +
            t.rateNum +
            ' checkouts per ' +
            t.rateDen +
            ' s',
        ),
        control(
          'Upgrade to Tier ' + t.tier,
          '',
          () =>
            open(
              'Upgrade to ' + t.name + '?',
              [
                note(
                  'Use the new ' +
                    t.footprint.join(' × ') +
                    ' layout and arrange ' +
                    t.shelfFixtures +
                    ' shelf fixtures. All ' +
                    number(p.shelf) +
                    ' displayed items stay in the store. Your production land is unchanged.',
                ),
                note(cash(t.price) + ' · ' + cost(p, BigInt(t.price)), 'key-figure'),
                control(
                  'Confirm upgrade',
                  '',
                  () =>
                    submit({
                      type: 'UpgradeStore',
                      targetId: p.storeId,
                      payload: { tier: t.tier, price: String(t.price) },
                    }),
                  write() && q.ready,
                  true,
                ),
                control('Cancel', '', shop),
              ],
              shop,
            ),
          q.ready && write(),
          true,
        ),
      );
    } else if (p.tier === 3) content.push(control('Grand Opening preview', '', preview));
    if (p.business.market) content.push(control('Displays and assignments', '', displays));
    content.push(
      note(
        'Checkout priority · ' + number(p.shelf) + ' / ' + number(p.shelfCapacity) + ' on display',
        'key-figure',
      ),
    );
    const priority = element('div', '', 'action-row');
    const policy = (key: string, pins: string[] = []) =>
      submit({ type: 'SetPolicy', targetId: p.storeId, payload: { policy: key, pins } }, shop);
    for (const [id, name] of Object.entries({
      rotation: 'Rotate products',
      price: 'Highest price',
      demand: 'Highest demand',
    })) {
      const button = control(name, '', () => policy(id), write());
      button.setAttribute('aria-pressed', String(id === p.policy));
      priority.append(button);
    }
    if (p.plots === 1) content.push(note('Market promotions begin on the next rotation after plot 2.'));
    content.push(
      priority,
      element('time'),
      note(
        'Current price per ordinary item · Demand is applied at checkout. Pin a product to sell it first.',
      ),
    );
    const sale = p.sale;
    if (sale)
      content.push(
        note(
          'Last sale · ' +
            cropName(sale.sku) +
            ' · Quality ×' +
            sale.multiplier +
            ' · Demand ×' +
            (sale.demandBps ?? 10000) / 10000 +
            ' · Paid ' +
            cash(sale.total),
          'key-figure',
        ),
      );
    for (const item of p.goods) {
      const row = element('div', '', 'goods');
      const pin = control('Pin ' + item.name, '', () => policy('pinned', [item.sku]), write());
      pin.setAttribute('aria-pressed', String(p.policy === 'pinned' && p.pins.includes(item.sku)));
      row.append(
        art(item.sku),
        note(
          item.name + ' · ' + number(item.shelf) + ' displayed · ' + number(item.available) + ' available',
        ),
        note('×' + item.demand / 10000 + ' · ' + cash(item.price)),
        pin,
      );
      content.push(row);
    }
    open(tier.name, content, shop);
  }
  function storage() {
    const p = read();
    const room = p.capacity - p.used,
      price = p.warehousePrice;
    const content = [
      note(
        'Level ' +
          p.warehouseLevel +
          ' · ' +
          number(p.used) +
          ' / ' +
          number(p.capacity) +
          ' used · ' +
          number(room) +
          ' free',
        'key-figure',
      ),
      note(
        'Available ' +
          number(p.goods.reduce((n, i) => n + i.available, 0n)) +
          ' · Locked ' +
          number(p.locked) +
          ' · Reserved ' +
          number(p.reserved),
      ),
      note(
        'Outside storage · In orders ' +
          number(p.escrow) +
          ' · Protected ' +
          number(p.protected) +
          ' · Waiting at source ' +
          number(p.pending),
      ),
      note(
        room
          ? 'Stock products from available inventory.'
          : 'Warehouse full. Stock the shelf to free up space, then collect waiting goods.',
        'caution',
      ),
      control('Open inventory', '', inventory),
      control('Find pending crops', '', ctx.build),
      note(
        'Expand to ' + number(p.capacity * 2n) + ' spaces · ' + cash(price) + ' · ' + cost(p, price),
        'key-figure',
      ),
      control(
        'Upgrade warehouse',
        '',
        () =>
          submit(
            {
              type: 'UpgradeWarehouse',
              targetId: 'warehouse',
              payload: { level: p.warehouseLevel + 1, price: String(price) },
            },
            storage,
          ),
        write() && p.cash >= price,
        true,
      ),
    ];
    open('Warehouse', content, storage);
  }
  function supplies() {
    const p = read();
    const content: HTMLElement[] = [
      note('Wallet · ' + cash(p.cash), 'key-figure'),
      element('time'),
      note(
        'One of each supply per rotation. Use Mega inputs and basic fertilizer at the Mega pedestal. Supplies do not unlock crops. They do not use warehouse space.',
      ),
    ];
    for (const item of p.offers) {
      const price = BigInt(item.price);
      content.push(
        note(
          item.name + ' · ' + number(item.held) + ' held · ' + (item.left ? cost(p, price) : 'Sold out'),
          'key-figure',
        ),
        control(
          'Buy 1 ' + item.name + ' · ' + cash(price),
          '',
          () =>
            submit(
              {
                type: 'BuySupply',
                targetId: item.id,
                payload: { period: item.period, price: String(price), qty: '1' },
              },
              supplies,
            ),
          write() && !!item.left && p.cash >= price,
        ),
      );
    }
    content.push(control('Back to store', '', shop));
    open('Supply shop', content, supplies);
  }
  return { shop, storage, supplies };
}
