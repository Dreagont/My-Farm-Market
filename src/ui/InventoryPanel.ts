import { control, number, units } from './components/controls';
import { balance } from '../content/catalog';
import type { Farm } from './Hud';

function line() {
  return document.createElement('p');
}

export function inventoryPanel(
  read: () => Farm,
  write: () => boolean,
  stock: (qty: string, sku: string) => void,
) {
  const book = line(),
    warehouse = line(),
    shelf = line(),
    split = line(),
    account = line(),
    reason = line();
  const label = document.createElement('label');
  const input = document.createElement('input');
  input.type = 'number';
  input.setAttribute('aria-label', 'Quantity to display');
  input.min = '1';
  input.step = '1';
  input.value = String(read().stock || 1n);
  const select = document.createElement('select');
  select.setAttribute('aria-label', 'Product');
  for (const item of read().goods) select.append(new Option(item.name, item.sku));
  select.onchange = () => {
    input.value = '1';
    update();
  };
  label.append(select, 'Quantity to display ', input);
  reason.id = 'stock-reason';
  reason.setAttribute('role', 'status');
  input.setAttribute('aria-describedby', reason.id);
  const transfer = control(
    'Move to shelf',
    '',
    () => {
      update();
      if (!transfer.disabled) stock(input.value, select.value);
    },
    true,
    true,
  );
  const all = control('Fill shelf', '', () => {
    update();
    if (!all.disabled) stock(input.max, select.value);
  });
  input.oninput = update;
  input.onkeydown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!e.repeat) transfer.click();
    }
  };
  let prior: Farm | undefined;
  let lastValue = '',
    lastWrite = false;
  function update() {
    const p = read();
    if (p === prior && select.value + input.value === lastValue && lastWrite === write()) return;
    prior = p;
    lastValue = select.value + input.value;
    const item = p.goods.find((t) => t.sku === select.value)!;
    const stand = balance.storeTiers[p.tier - 1]!;
    const fit = p.shelfCapacity - p.shelf;
    const stockable = item.available < fit ? item.available : fit;
    const seed = p.seeds.find((t) => t.id === item.sku);
    lastWrite = write();
    book.textContent = seed
      ? seed.name +
        (seed.owned
          ? ' · Seed level ' + seed.level + ' · Free to plant · ' + number(seed.mastery) + ' mastery XP'
          : ' · See Seed chests for unlocks')
      : item.name +
        (['egg', 'honey', 'milk'].includes(item.sku) ? ' · Animal products' : ' · Processed goods');
    warehouse.textContent =
      'Warehouse · ' + number(p.used) + ' / ' + number(p.capacity) + ' · Available ' + number(item.available);
    split.textContent =
      'Locked ' +
      number(p.locked) +
      ' · Reserved ' +
      number(p.reserved) +
      ' · In orders ' +
      number(p.escrow) +
      ' · Protected ' +
      number(p.protected) +
      ' · Pending ' +
      number(p.pending);
    shelf.textContent =
      stand.name +
      ' · On shelf: ' +
      number(p.shelf) +
      ' / ' +
      number(p.shelfCapacity) +
      ' · ' +
      number(item.shelf) +
      ' ' +
      item.name +
      ' · Current ' +
      units(item.price, 'coin') +
      ' each';
    account.textContent = 'Wallet · ' + p.coins + ' coins';
    input.max = String(stockable);
    const unavailable = !write()
      ? 'Saving is unavailable. Check the farm panel.'
      : p.shelf === p.shelfCapacity
        ? 'Shelf full. Wait for a customer.'
        : !item.available
          ? p.reserved
            ? 'Reserved for an order. Choose another product.'
            : p.locked
              ? 'Locked stock stays in storage. Choose another product.'
              : 'No free ' + item.name + ' in storage.'
          : '';
    const message =
      unavailable ||
      (!/^[1-9]\d*$/.test(input.value) || !input.validity.valid
        ? 'Enter a whole number from 1 to ' + stockable + '.'
        : '');
    if (reason.textContent !== message) reason.textContent = message;
    transfer.disabled = !!message;
    all.disabled = !!unavailable;
    all.textContent = 'Fill shelf · ' + number(stockable);
  }
  update();
  return { update, content: [book, warehouse, split, shelf, label, reason, transfer, all, account] };
}
