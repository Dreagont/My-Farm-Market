import { contains, overlap, type Point, type District } from './world';

// Points in navigation are tile indices. The moving avatar has an 8×8 foot centred on tile + .5.
export function walkGrid(d: District) {
  const { width: w, height: h, bridge, river } = d;
  const cells = new Uint8Array(w * h);
  const index = (p: Point) => p.y * w + p.x;
  const position = (i: number) => ({ x: i % w, y: Math.floor(i / w) });
  const inside = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h;
  const open = (x: number, y: number) => inside(x, y) && !!cells[y * w + x];
  cells.fill(1);
  if (river) {
    for (let y = river.y; y < river.y + river.h; y++)
      for (let x = river.x; x < river.x + river.w; x++)
        if (inside(x, y) && !(bridge && contains(bridge, { x, y }))) cells[y * w + x] = 0;
  }
  // Rasterize only cells touched by a collider. Inset bed edges still use
  // the moving avatar's exact foot box, including fractional boundaries.
  for (const r of d.blocks)
    for (let y = Math.max(0, Math.floor(r.y)); y < Math.min(h, r.y + r.h); y++)
      for (let x = Math.max(0, Math.floor(r.x)); x < Math.min(w, r.x + r.w); x++)
        if (overlap(r, { x: x + 0.25, y: y + 0.25, w: 0.5, h: 0.5 })) cells[y * w + x] = 0;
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
  if (!grid.cells[start]) throw Error('Spawn');
  function flood(wide: boolean) {
    const reached = new Set<number>();
    const visit = (i: number) => {
      if (reached.has(i)) return;
      if (wide) {
        const { x, y } = grid.position(i);
        if (!grid.open(x + 1, y) || !grid.open(x, y + 1) || !grid.open(x + 1, y + 1)) return;
      }
      reached.add(i);
    };
    visit(start);
    for (const current of reached) for (const n of grid.neighbors(current)) visit(n);
    return reached;
  }
  const visited = flood(false);
  for (const site of d.sites) if (!visited.has(grid.index(site.entry))) throw Error('No route to ' + site.id);
  if (d.id !== 'market') {
    const wide = flood(true);
    for (const site of d.sites)
      if (site.type === 'plot' && !wide.has(grid.index(site.entry))) throw Error('Narrow route to ' + site.id);
  }
  if (d.bridge) {
    const b = d.bridge;
    for (let y = b.y; y < b.y + b.h; y++)
      for (let x = b.x; x < b.x + b.w; x++) if (!grid.open(x, y)) throw Error('Bridge obstructed');
  }
}
