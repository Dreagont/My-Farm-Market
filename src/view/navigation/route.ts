import type { walkGrid } from '../../content/walks';
import type { Point } from '../../content/world';

export type Grid = ReturnType<typeof walkGrid>;
// Four cardinal edges, unit cost, consistent Manhattan heuristic. Return null on failure.
export function route(g: Grid, from: Point, to: Point): Point[] | null {
  if (!g.open(from.x, from.y) || !g.open(to.x, to.y)) return null;
  const start = g.index(from),
    goal = g.index(to);
  const distance = new Float64Array(g.cells.length).fill(Infinity);
  const parent = new Int32Array(g.cells.length);
  const queue = new Set([start]);
  distance[start] = 0;
  while (queue.size) {
    let best = Infinity,
      current = start;
    for (const i of queue) {
      const p = g.position(i);
      const score = distance[i]! + Math.abs(to.x - p.x) + Math.abs(to.y - p.y);
      if (score < best || (score === best && distance[i]! > distance[current]!)) {
        best = score;
        current = i;
      }
    }
    if (current === goal) {
      const path = [];
      for (let i = goal; i !== start; i = parent[i]!) path.push(g.position(i));
      return path.reverse();
    }
    queue.delete(current);
    for (const next of g.neighbors(current)) {
      const cost = distance[current]! + 1;
      if (cost >= distance[next]!) continue;
      distance[next] = cost;
      parent[next] = current;
      queue.add(next);
    }
  }
  return null;
}
