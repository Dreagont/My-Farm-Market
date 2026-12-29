import { familyMap } from '../world';

// Site identity is shared by layout, placement, view and save validation.
export const familyBays = familyMap.sites.filter((s) => s.id.startsWith('home.proc.')).map((s) => s.id);
export const firstBay = familyBays[0]!;
export const pressId = 'entity:3' as const;
