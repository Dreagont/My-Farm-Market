import { familySlice } from '../fixtures/familySlice';
import { exportSave } from '../../src/platform/saveTransfer';
import { prepare } from '../../src/sim/commands';
import { receive } from '../../src/sim/inventory';
import { pressId } from '../../src/content/slices/familySlice';

const starved = process.argv.includes('--starved');
const sample = familySlice(Date.now() - (starved ? 0 : 50000), 1, starved ? 0n : 3n);
if (starved) sample.wallet.coins = sample.wallet.lifetimeGiftCoins = 149n;
else {
  for (const type of ['ReserveJuicer', 'StartJuicer'] as const) {
    const r = prepare(
      sample,
      {
        type,
        payload: { recipe: 'apple_juice' },
        targetId: pressId,
        commandId: type,
        expectedRevision: String(sample.header.revision),
      },
      sample.header.simulatedThroughUtc,
      true,
    );
    if (!r.ok) throw Error(r.code);
    Object.assign(sample, r.state);
  }
  sample.stats.harvested = sample.inventory.capacity;
  receive(sample.inventory, {
    sku: 'carrot',
    qty: sample.stats.harvested,
    place: 'warehouse.free',
    owner: '',
    sample: null,
  });
}
process.stdout.write(exportSave(sample, Date.now()));
