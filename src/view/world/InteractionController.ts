import { contains, type District, type Site, type Point } from '../../content/world';
import type { Player } from '../player/Player';

export function hit(map: District, p: Point) {
  const tile = { x: p.x / 16, y: p.y / 16 };
  if (map.id === 'market') {
    const fixture = map.sites.find((s) => s.type === 'fixture' && contains(s.box, tile));
    if (fixture) return fixture;
  }
  return map.sites.find((s) => s.type !== 'tree' && s.type !== 'fixture' && contains(s.box, tile));
}
export type Intent = { entity: string; cycle: string; action: string; quantity: string };
export function walkTo(
  player: Player,
  site: Site,
  resolve: (id: string) => Intent | undefined,
  commit: (i: Intent) => void,
  changed: () => void,
) {
  const initial = resolve(site.id);
  if (!initial) {
    player.cancel();
    return false;
  }
  return player.go(site.entry, () => {
    const now = resolve(site.id);
    if (
      !now ||
      now.entity !== initial.entity ||
      now.cycle !== initial.cycle ||
      now.action !== initial.action ||
      now.quantity !== initial.quantity
    ) {
      changed();
      return;
    }
    commit(now);
  });
}
