import type { overview } from '../../sim/queries/businessOverview';

import type { pressView } from '../../sim/factory';
import type { Demand } from '../customers/queue';
import { frontier, type District, type Site } from '../../content/world';
import { route, type Grid } from '../navigation/route';
import type { Crop } from '../renderer/WorldPipeline';

import type { rushView } from '../../sim/events/rush';
import type { megaView } from '../../sim/mega';
export interface Projection {
  openingAnimation?: boolean;
  commerce?: ReturnType<typeof overview>['market'] | undefined;
  producers?: readonly { site: string; kind: string; state: string; made: bigint }[];
  truck?: boolean;
  rush?: ReturnType<typeof rushView>;
  mega?: ReturnType<typeof megaView>;
  tier?: number;
  fields?: readonly {
    plot: string;
    id: string;
    building: string;
    cropId: string;
    watered: boolean;
    stageIndex: number;
  }[];
  retail?: Demand;
  stageIndex?: number;
  press?: ReturnType<typeof pressView>;
  watered?: boolean;
  carrying?: boolean;
  occupiedBays?: readonly string[];
  action?: { eventId: string; type: string; targetId?: string; sku?: string | undefined } | undefined;
  owned: readonly string[];
  crops: Readonly<Record<string, Crop>>;
}
export function plots(d: District, grid: Grid, owned: readonly string[]) {
  const links = frontier(d, owned);
  return d.sites
    .filter((s) => s.type === 'plot')
    .map((site) => {
      const predecessor = d.sites.find((p) => p.id === links.get(site.id));
      const trail = predecessor ? route(grid, predecessor.entry, site.entry) : null;
      return {
        site,
        predecessor,
        trail,
        status: owned.includes(site.id) ? 'owned' : trail ? 'available' : 'locked',
      };
    });
}
export function anchor(site: Site) {
  const b = site.box;
  return { x: (b.x + b.w / 2) * 16, y: (b.y + b.h / 2) * 16 };
}
