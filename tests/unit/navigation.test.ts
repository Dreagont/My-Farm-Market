import { it, expect, vi } from 'vitest';
import { district, frontier, contains, type Point } from '../../src/content/world';
import { walkGrid } from '../../src/content/walks';
import { Player } from '../../src/view/player/Player';
import { route } from '../../src/view/navigation/route';
import { CameraController } from '../../src/view/CameraController';
import { hit, walkTo } from '../../src/view/world/InteractionController';
import { plots, anchor } from '../../src/view/world/PlotLayer';
import { opacity } from '../../src/view/world/OcclusionSystem';
import { advanceTo } from '../../src/sim/scheduler';
import { prepare } from '../../src/sim/commands';
import { F00_NEW, plant } from '../fixtures/foundation';
import { firstPlot } from '../../src/sim/newGame';

it('CF-P02.03 changing only the edge removes the trail and option', () => {
  const d = district('family', 'farm_home', 'willow'),
    g = walkGrid(d),
    owned = [firstPlot],
    next = 'plot:farm_home:0:1';
  const before = plots(d, g, owned).find((p) => p.site.id === next)!;
  expect(before.trail?.at(-1)).toEqual(before.site.entry);
  d.links = d.links.filter((e) => !(e.includes(firstPlot) && e.includes(next)));
  expect(frontier(d, owned).has(next)).toBe(false);
  expect(plots(d, g, owned).find((p) => p.site.id === next)).toMatchObject({
    site: before.site,
    status: 'locked',
    trail: null,
  });
});
it('CF-P02.04 SIM-01 and SIM-MAP-02 walking, static and jittered clocks agree over 600 s', () => {
  const d = district('family', 'farm_home', 'orchard');
  const initial = prepare(F00_NEW(), plant, 0, true);
  if (!initial.ok) throw Error(initial.code);
  const control = structuredClone(initial.state);
  advanceTo(control, 600000, 'online');
  for (const fps of [30, 60, 120]) {
    const player = new Player(walkGrid(d), d.spawn),
      s = structuredClone(initial.state);
    let last = 0;
    for (let n = 1; n <= 600 * fps; n++) {
      const now = n === 600 * fps ? 600000 : Math.round((n * 1000) / fps) + (n % 3);
      if (n % (10 * fps) === 1) player.go(n % (20 * fps) === 1 ? d.sites[0]!.entry : d.spawn);
      player.step((now - last) / 1000, null);
      advanceTo(s, now, 'online');
      last = now;
    }
    expect(s).toEqual(control);
  }
});
it('CF-P02.05 A* reaches every service and every occupied district, without diagonal or river shortcuts', () => {
  for (const variant of ['willow', 'orchard'] as const) {
    for (const [stage, id] of [
      ['family', 'farm_home'],
      ['growing', 'farm_home'],
      ['empire', 'farm_home'],
      ['empire', 'market'],
      ['empire', 'ranch'],
    ] as const) {
      const d = district(stage, id, variant, id === 'market' ? 9 : stage === 'family' ? 1 : 6),
        grid = walkGrid(d);
      for (const site of d.sites) {
        const path = route(grid, d.spawn, site.entry);
        if (!path) throw Error(site.id);
        let last = d.spawn;
        for (const p of path) {
          if (Math.abs(last.x - p.x) + Math.abs(last.y - p.y) !== 1) throw Error('Diagonal');
          if (d.river && contains(d.river, p) && !contains(d.bridge!, p)) throw Error('River');
          last = p;
        }
        expect(last).toEqual(site.entry);
        if (site.type === 'plot') expect(contains(site.box, last)).toBe(false);
      }
    }
  }
}, 30000);
it('CF-P02.05 Redirect during a step discards the old callback. Only bridge deck crosses.', () => {
  const d = district('growing', 'farm_home', 'willow'),
    p = new Player(walkGrid(d), { x: 55, y: 18 });
  const stale = vi.fn(),
    arrived = vi.fn();
  p.go({ x: 67, y: 18 }, stale);
  p.step(0.1, null);
  expect(Math.abs(p.position.x - 55) + Math.abs(p.position.y - 18)).toBe(0.5);
  p.go({ x: 68, y: 32 }, arrived);
  const crossing: Point[] = [];
  for (let n = 0; n < 200; n++) {
    p.step(0.05, null);
    if (contains(d.river!, p.cell)) crossing.push(p.cell);
  }
  expect(crossing.length).toBeGreaterThan(0);
  expect(crossing.every((q) => contains(d.bridge!, q))).toBe(true);
  expect(stale).not.toHaveBeenCalled();
  expect(arrived).toHaveBeenCalledOnce();
  expect(p.go({ x: 58, y: 8 })).toBe(false);
});
it('CF-P02.08 MAP-08 three independent view snapshots, pointer anchors and resize', () => {
  const cameras = new Map();
  for (const [i, id] of (['market', 'farm_home', 'ranch'] as const).entries()) {
    const d = district('empire', id, 'willow');
    const c = new CameraController(d.width * 16, d.height * 16);
    c.resize(1920, 1080, 1);
    c.restoreDetail({ x: 800, y: 690 });
    c.wheel(c.middle, -100 * i, true);
    cameras.set(id, c.snapshot(d.sites[i]!.id));
  }
  for (const [id, snapshot] of cameras) {
    const d = district('empire', id, 'willow'),
      c = new CameraController(d.width * 16, d.height * 16);
    c.resize(1024, 768, 1.25);
    c.restore(snapshot, d.spawn);
    c.resize(1366, 768, 1.25);
    expect(c.scale).toBe(snapshot.scale);
    const target = d.sites.find((s) => s.id === snapshot.selection)!;
    const a = anchor(target);
    c.focus(a);
    expect(hit(d, c.world(c.screen(a)))?.id).toBe(target.id);
    c.focus({ x: 810, y: 670 });
    const pointer = { x: 620, y: 305 },
      world = c.world(pointer);
    c.wheel(pointer, -150, false);
    for (let i = 0; i < 8; i++) {
      c.step(15);
      const actual = c.screen(world);
      expect(Math.abs(actual.x - pointer.x)).toBeLessThanOrEqual(0.401);
      expect(Math.abs(actual.y - pointer.y)).toBeLessThanOrEqual(0.401);
    }
    const z = c.scale;
    c.fit();
    expect(c.scale).toBe(c.fitScale);
    c.restoreDetail(a);
    expect(c.scale).toBe(z);
  }
});
it('CF-P02.09 re-read identity, cycle and stock. Never run stale or cancelled work', () => {
  const d = district('family', 'farm_home', 'willow'),
    target = d.sites.find((s) => s.id === 'store')!;
  const initial = { entity: 'entity:2', cycle: 'cycle:1', quantity: '3', action: 'stock' };
  const commit = vi.fn(),
    changed = vi.fn();
  for (const replacement of [
    undefined,
    { ...initial, entity: 'other' },
    { ...initial, quantity: '0' },
    { ...initial, cycle: 'cycle:2' },
    initial,
  ]) {
    const p = new Player(walkGrid(d), d.spawn);
    let current: typeof initial | undefined = initial;
    walkTo(p, target, () => current, commit, changed);
    p.step(0.1, null);
    current = replacement;
    p.step(10, null);
  }
  expect(changed).toHaveBeenCalledTimes(4);
  expect(commit).toHaveBeenCalledOnce();
});
it('CF-P02.11 hit stays on the stall with roof solid or faded', () => {
  const d = district('family', 'farm_home', 'willow'),
    p = { x: 144, y: 65 },
    b = { x: 128, y: 42, w: 64, h: 28 };
  for (const foot of [p, { x: 180, y: 180 }]) {
    expect(opacity(b, foot, undefined)).toBe(foot === p ? 0.45 : 1);
    expect(hit(d, p)?.id).toBe('store');
  }
});

it('CF-P16.05 sealing the deck severs the only east crossing in both Family variants', () => {
  for (const variant of ['willow', 'orchard'] as const) {
    const d = district('family', 'farm_home', variant);
    const east = { x: 62, y: 28 };
    expect(route(walkGrid(d), d.spawn, east)?.at(-1)).toEqual(east);
    d.blocks.push(d.bridge!);
    expect(route(walkGrid(d), d.spawn, east)).toBeNull();
  }
});

it('CF-P16.07 the first plot quote rejects a one coin shortfall without granting the plot', () => {
  const s = F00_NEW();
  s.wallet.coins = s.wallet.lifetimeGiftCoins = 149n;
  const before = structuredClone(s);
  const result = prepare(s, {
    type: 'PurchasePlot',
    targetId: 'plot:farm_home:0:1',
    expectedRevision: '0',
    commandId: 'too-soon',
    payload: { price: '150' },
  }, 0, true);
  expect(result).toMatchObject({ ok: false, code: 'NOT_ENOUGH_MONEY' });
  expect(s).toEqual(before);
});
