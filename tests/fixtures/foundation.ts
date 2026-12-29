import { newGame, fieldId, storeId } from '../../src/sim/newGame';
import type { Command } from '../../src/sim/commands';
export const F00_NEW = () => newGame('fixture', 'Vườn nhà', 0, [1, 2, 3, 4]);
export const F21_HUGE_NUMBERS = () => {
  const s = F00_NEW();
  s.wallet.coins = s.wallet.lifetimeGiftCoins = 10n ** 24n;
  return s;
};
export const plant: Command = {
  type: 'Plant',
  commandId: 'one',
  expectedRevision: '0',
  targetId: fieldId,
  payload: { cropId: 'carrot' },
};
export const harvest: Command = {
  type: 'Harvest',
  commandId: 'two',
  expectedRevision: '1',
  targetId: fieldId,
  payload: { cycleId: 'cycle:1' },
};
export const stock: Command = {
  type: 'StockShelf',
  commandId: 'three',
  expectedRevision: '2',
  targetId: storeId,
  payload: { sku: 'carrot', qty: '3' },
};
