import { contains, type Point, type Rect } from '../../content/world';
export function opacity(bounds: Rect, player: Point, selected: Point | undefined) {
  return contains(bounds, player) || (selected && contains(bounds, selected)) ? 0.45 : 1;
}
