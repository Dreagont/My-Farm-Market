import { control, number, units } from './components/controls';
import { cropName, starter } from '../content/crops';
import { stand } from '../content/stores';
import type { Farm } from './Hud';

function line() {
  return document.createElement('p');
}

export function inventoryPanel(read: () => Farm, write: () => boolean, stock: (qty: string) => void) {
  const book = line(),
    warehouse = line(),
    shelf = line(),
    split = line(),
    account = line(),
    reason = line();
  const label = document.createElement('label');
  const input = document.createElement('input');
  input.type = 'number';
  input.min = '1';
  input.step = '1';
  input.value = String(read().stock || 1n);
  label.append('Carrots to display ', input);
  reason.id = 'stock-reason';
  reason.setAttribute('role', 'status');
  input.setAttribute('aria-describedby', reason.id);
  const transfer = control(
    'Move to shelf',
    '',
    () => {
      update();
      if (!transfer.disabled) stock(input.value);
    },
    true,
    true,
  );
  const all = control('Fill shelf', '', () => {
    update();
    if (!all.disabled) stock(String(read().stock));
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
    if (p === prior && input.value === lastValue && lastWrite === write()) return;
    prior = p;
    lastValue = input.value;
    lastWrite = write();
    book.textContent =
      cropName(starter.id) +
      ' · Seed level ' +
      p.seedLevel +
      ' · Free to plant · ' +
      number(p.masteryXp) +
      ' mastery XP';
    warehouse.textContent =
      'Warehouse · ' + number(p.used) + ' / ' + number(p.capacity) + ' · Available ' + number(p.available);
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
      ' · Base ' +
      units(starter.salePrice, 'coin') +
      ' each';
    account.textContent = 'Wallet · ' + p.coins + ' coins';
    input.max = String(p.stock);
    const unavailable = !write()
      ? 'Saving is unavailable. Check the farm panel.'
      : p.shelf === p.shelfCapacity
        ? 'Shelf full. Wait for a customer.'
        : !p.available
          ? p.reserved
            ? 'Reserved for an order. Harvest more carrots.'
            : p.locked
              ? 'Locked stock stays in storage. Harvest more carrots.'
              : 'Harvest carrots to fill the shelf.'
          : '';
    const message =
      unavailable ||
      (!/^[1-9]\d*$/.test(input.value) || !input.validity.valid
        ? 'Enter a whole number from 1 to ' + p.stock + '.'
        : '');
    if (reason.textContent !== message) reason.textContent = message;
    transfer.disabled = !!message;
    all.disabled = !!unavailable;
    all.textContent = 'Fill shelf · ' + number(p.stock);
  }
  update();
  return { update, content: [book, warehouse, split, shelf, label, reason, transfer, all, account] };
}
