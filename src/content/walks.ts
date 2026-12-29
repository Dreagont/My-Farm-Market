import { contains, overlap, type Point, type District } from './world';

// Points in navigation are tile indices. The moving avatar has an 8×8 foot centred on tile + .5.
export function walkGrid(d: District) {
  const { width: w, height: h, bridge, river } = d;
  const cells = new Uint8Array(w * h);
  const index = (p: Point) => p.y * w + p.x;
  const position = (i: number) => ({ x: i % w, y: Math.floor(i / w) });
  const inside = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h;
  const open = (x: number, y: number) => inside(x, y) && !!cells[y * w + x];
  for (let i = 0; i < cells.length; i++) {
    const p = position(i);
    if (river && contains(river, p) && !(bridge && contains(bridge, p))) continue;
    if (!d.blocks.some((r) => overlap(r, { x: p.x + 0.25, y: p.y + 0.25, w: 0.5, h: 0.5 }))) cells[i] = 1;
  }
  const neighbors = (i: number) => {
    const { x, y } = position(i);
    const result: number[] = [];
    if (open(x - 1, y)) result.push(i - 1);
    if (open(x + 1, y)) result.push(i + 1);
    if (open(x, y - 1)) result.push(i - w);
    if (open(x, y + 1)) result.push(i + w);
    return result;
  };
  return { open, index, position, neighbors, cells };
}
export function checkRoutes(d: District) {
  const grid = walkGrid(d);
  const start = grid.index(d.spawn);
  const visited = new Set([start]);
  for (const current of visited) for (const n of grid.neighbors(current)) visited.add(n);
  if (!grid.cells[start]) throw Error('Spawn');
  for (const site of d.sites) if (!visited.has(grid.index(site.entry))) throw Error('No route to ' + site.id);
  if (d.bridge) {
    const b = d.bridge;
    for (let y = b.y; y < b.y + b.h; y++)
      for (let x = b.x; x < b.x + b.w; x++) if (!grid.open(x, y)) throw Error('Bridge obstructed');
  }
}
