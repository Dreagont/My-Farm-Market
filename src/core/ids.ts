import { isMapId } from './identity';
import type { MapId } from './identity';

declare const idBrand: unique symbol;
type Id<K extends string> = string & { readonly [idBrand]: K };
export type SkuId = Id<'sku'>;
export type CropId = Id<'crop'>;
export type RecipeId = Id<'recipe'>;
export type BuildingTypeId = Id<'buildingType'>;
export type EntityId = Id<'entity'>;
export type PlotId = Id<'plot'>;
export type CycleId = Id<'cycle'>;
export type BatchId = Id<'batch'>;

function catalogId<K extends string>(value: unknown, kind: K): Id<K> {
  if (typeof value !== 'string' || !/^[a-z][a-z0-9]*(?:_[a-z0-9]+)*(?![\\s\\S])/.test(value)) {
    throw new TypeError('Invalid catalog ID: ' + kind);
  }
  return value as Id<K>;
}
export const skuId = (value: unknown): SkuId => catalogId(value, 'sku');
export const cropId = (value: unknown): CropId => catalogId(value, 'crop');
export const recipeId = (value: unknown): RecipeId => catalogId(value, 'recipe');
export const buildingTypeId = (value: unknown): BuildingTypeId => catalogId(value, 'buildingType');

function coordinate(value: number): number {
  if (!Number.isInteger(value) || value < 0 || value > 5) throw new RangeError('Invalid plot coordinate');
  return value;
}
export function plotId(map: MapId, row: number, col: number): PlotId {
  if (!isMapId(map)) throw new TypeError('Unknown map');
  return ('plot:' + map + ':' + coordinate(row) + ':' + coordinate(col)) as PlotId;
}
export function parsePlotId(value: unknown): { id: PlotId; mapId: MapId; row: number; col: number } {
  if (typeof value !== 'string') throw new TypeError('Invalid plot ID');
  const parts = /^plot:([^:]+):([0-5]):([0-5])(?![\\s\\S])/.exec(value);
  const map = parts?.[1];
  if (!parts || !isMapId(map)) throw new TypeError('Invalid plot ID');
  const row = Number(parts[2]);
  const col = Number(parts[3]);
  return { id: plotId(map, row, col), mapId: map, row, col };
}
function sequenceId<K extends 'entity' | 'cycle' | 'batch'>(kind: K, sequence: bigint): Id<K> {
  if (typeof sequence !== 'bigint' || sequence < 0n) throw new RangeError('Invalid ID sequence');
  return (kind + ':' + sequence.toString()) as Id<K>;
}
// The owner of each persisted sequence allocates it; IDs never encode placement.
export const entityId = (sequence: bigint): EntityId => sequenceId('entity', sequence);
export const cycleId = (sequence: bigint): CycleId => sequenceId('cycle', sequence);
export const batchId = (sequence: bigint): BatchId => sequenceId('batch', sequence);
