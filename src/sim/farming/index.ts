import { starter } from '../../content/crops';
import { cycleId } from '../../core/ids';
import { carrotWork, seedLevel } from '../seeds';
import type { Field, GameState } from '../state';

export function plant(s: GameState, field: Field, cropId: string) {
  if (
    field.crop.kind !== 'empty' ||
    cropId !== starter.id ||
    s.seedBook.starter !== cropId ||
    starter.unlock !== 'initial'
  )
    throw Error('INVALID_CROP');
  const copies = s.seedBook.carrotDuplicates;
  field.crop = {
    kind: 'growing',
    cropId,
    cycleId: cycleId(++s.header.sequence),
    seedSource: 'book',
    snapshot: { seedLevel: seedLevel(copies), fieldLevel: field.level },
    requiredQ: carrotWork(copies),
    progressQ: 0n,
    yieldSnapshot: BigInt(starter.baseYield),
  };
  return 1n;
}

export function cancelCrop(field: Field, confirmed: boolean) {
  if (confirmed !== true || !('requiredQ' in field.crop)) throw Error('INVALID_COMMAND');
  field.crop = { kind: 'empty' };
  return 1n;
}

export function growthStage(crop: Field['crop']) {
  if (crop.kind === 'growing') return Number((crop.progressQ * 4n) / crop.requiredQ);
  return crop.kind === 'ripe' ? 4 : -1;
}
