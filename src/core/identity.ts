/** Stable identifiers are shared by content, simulation and presentation. */
export const MAP_IDS = ['farm_home', 'market', 'ranch'] as const;
export type MapId = (typeof MAP_IDS)[number];

export const BUSINESS_STAGES = ['family', 'growing', 'empire'] as const;
export type BusinessStage = (typeof BUSINESS_STAGES)[number];

export const BALANCE_VERSION = 'WEB_BALANCE_V3';
export const CONTENT_VERSION = '3.1.1';

export function isMapId(value: unknown): value is MapId {
  return MAP_IDS.some((id) => id === value);
}

export function isBusinessStage(value: unknown): value is BusinessStage {
  return BUSINESS_STAGES.some((id) => id === value);
}
