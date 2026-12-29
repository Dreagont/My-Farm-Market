import { cash, cost, element, note, type Actions, type Page } from './FamilyPanels';
import { art } from './FamilyPanels';
import { control, number } from './components/controls';
import { picture } from './EventPanels';
import { chest } from './SeedCounter';

export function applePack(ctx: Actions, truck: boolean, back: Page, effects: boolean) {
  const p = ctx.read();
  function received() {
    const grant = ctx.read().appleGrant!;
    const row = element('div', '', 'chest-header apple-pack' + (effects ? ' animated unwrap' : ''));
    row.append(
      chest(),
      art('apple'),
      note(grant.first ? 'Apple unlocked · Level 1' : 'Apple · +1 fragment', 'key-figure'),
    );
    ctx.open('Apple chest · Guaranteed', [
      row,
      note(
        '3 apples reserved for your first juice. Saved from ' +
          (grant.via === 'counter' ? 'the Seed Chest counter' : 'the Mystery Truck') +
          '.',
      ),
      control('Continue', '', back),
    ]);
  }
  const list: HTMLElement[] = [];
  if (p.appleGift) {
    list.push(
      note(
        'Apple pack claimed' +
          (p.appleGrant ? ' · ' + (p.appleGrant.via === 'counter' ? 'Seed Chests' : 'Mystery Truck') : ''),
        'key-figure',
      ),
    );
    if (p.truck.reserved)
      list.push(
        note('3 apples reserved for your first juice.'),
        control(
          'Release reservation',
          '',
          () =>
            ctx.open('Release 3 apples?', [
              note('They can be sold. Grow more apples for juice if you use them.'),
              control('Keep reserved', '', back),
              control(
                'Release 3 apples',
                '',
                () =>
                  ctx.submit(
                    { type: 'ReleaseApples', targetId: 'apple', payload: { confirmed: true } },
                    back,
                  ),
                ctx.write(),
              ),
            ]),
          ctx.write(),
        ),
      );
    else list.push(note('Grow more apples by planting an orchard.'));
  } else {
    list.push(
      control(
        p.appleReady ? 'Claim Apple pack · Free' : 'Apple pack · Locked',
        '',
        () =>
          ctx.submit(
            truck
              ? { type: 'TruckGift', targetId: 'apple', payload: { visit: p.truck.id } }
              : { type: 'ClaimApple', targetId: 'apple', payload: {} },
            received,
          ),
        ctx.write() && p.appleReady && (!truck || p.truck.open),
      ),
      note(
        'Guaranteed Apple seed and 3 apples reserved for juice. Requires two plots, Tier 2 and 3 free warehouse spaces.',
      ),
    );
  }
  return list;
}
export function truckPanel(ctx: Actions, options: { effects: boolean }) {
  function open() {
    const p = ctx.read(),
      t = p.truck;
    const vehicles = element('div', '', 'road-guide');
    for (const [kind, title, role] of [
      ['truck', 'Mystery Truck', 'Buy supplies'],
      ['coach', 'Tourist Bus', 'Brings shoppers'],
      ['export', 'Export vehicle', 'Ships orders · Later'],
    ] as const) {
      const el = element('div');
      el.append(picture(kind), element('strong', title), note(role));
      vehicles.append(el);
    }
    const timer = element('strong', '', 'truck-clock');
    const content: HTMLElement[] = [vehicles, timer];
    if (t.open) {
      content.push(note('Wallet · ' + cash(p.cash) + ' · One pack of each per visit'));
      for (const o of t.offers) {
        const row = element('div', '', 'truck-offer');
        const text = element('div');
        text.append(
          element('strong', o.name + ' × ' + o.units + (o.units > 1 ? ' · 10% off' : '')),
          note('Stock ' + (1 - o.bought) + ' · Bought ' + o.bought + ' · Owned ' + number(o.held)),
        );
        const buy = control(
          (o.bought ? 'Sold out' : 'Buy') + ' · ' + cash(o.price),
          '',
          () =>
            ctx.submit(
              { type: 'BuyTruckOffer', targetId: o.id, payload: { visit: t.id, price: String(o.price) } },
              open,
            ),
          ctx.write() && p.cash >= BigInt(o.price) && !o.bought,
        );
        if (!o.bought && p.cash < BigInt(o.price)) text.append(note(cost(p, BigInt(o.price)), 'caution'));
        row.append(text, buy);
        content.push(row);
      }
      content.push(...applePack(ctx, true, open, options.effects));
    } else
      content.push(
        note(
          'The truck has left. Visits last 90 seconds every 5 minutes. Your Apple pack is available at Seed Chests once unlocked.',
        ),
        control('Go to Seed Chests', '', ctx.seeds),
      );
    ctx.open('Mystery Truck · ' + t.id.split(':')[1], content, open);
    timer.textContent = truckTime(t);
  }
  return open;
}
export function truckTime(t: ReturnType<Actions['read']>['truck']) {
  return (
    (t.open ? 'Leaves in ' : 'Back in ') +
    Math.floor(t.seconds / 60) +
    ':' +
    String(t.seconds % 60).padStart(2, '0')
  );
}
