import { getCrop } from '../../content/catalog';
import { fragments, gate } from '../chests';
import { cycleId } from '../../core/ids';
import { workAtLevel, seedLevel } from '../seeds';
import type { Field, GameState } from '../state';

export function plant(s: GameState, field: Field, cropId: string) {
  const copies = fragments(s, cropId);
  if (field.crop.kind !== 'empty' || !gate(s, cropId) || copies === undefined) throw Error('INVALID_CROP');
  const crop = getCrop(cropId);
  if (crop.perennial !== (field.building === 'orchard')) throw Error('INVALID_CROP');
  const level = seedLevel(copies);
  field.crop = {
    kind: 'growing',
    cropId,
    cycleId: cycleId(++s.header.sequence),
    seedSource: 'book',
    snapshot: { seedLevel: level, fieldLevel: field.level },
    requiredQ: workAtLevel(level, crop.cycleSeconds),
    progressQ: 0n,
    yieldSnapshot: BigInt(crop.baseYield),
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

export function water(field: Field) {
  const crop = field.crop;
  if (crop.kind !== 'growing' || crop.watered) throw Error('STALE_STATE');
  crop.watered = true;
  crop.progressQ += crop.requiredQ / 10n;
  if (crop.progressQ >= crop.requiredQ) {
    const { progressQ: _progress, ...snapshot } = crop;
    field.crop = { ...snapshot, kind: 'ripe', lootTableSnapshotId: 'clear' };
  }
  return 1n;
}
