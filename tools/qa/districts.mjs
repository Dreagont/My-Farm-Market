// Isolated F57 renderer entry. Never included by vite.config.ts or published.
import { district } from '../../src/content/world';
import { buildScene } from '../../src/view/world/WorldScene';
import { BundleManager } from '../../src/view/assets/BundleManager';
import { RenderTexturePool } from '../../src/view/assets/RenderTexturePool';
import { bootWebGL } from '../../src/view/renderer/bootstrap';
import { prepare } from '../../src/sim/commands';
import { advanceTo } from '../../src/sim/scheduler';
import { F00_NEW, plant } from '../../tests/fixtures/foundation';

const { app, canvas } = await bootWebGL();
document.body.append(canvas);
const manager = await BundleManager.create(),
  pool = new RenderTexturePool();
let current,
  draws = 0;
const gl = app.renderer.gl;
for (const key of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) {
  const draw = gl[key].bind(gl);
  gl[key] = (...args) => {
    draws++;
    return draw(...args);
  };
}
function render(t, cull = true) {
  draws = 0;
  current.draw(t, cull);
  app.render();
  return draws;
}
function info() {
  return {
    ...current.stats,
    targets: pool.count,
    views: app.stage.children.length,
    leases: manager.counters,
    backing: canvas.width * canvas.height * 4,
    renderedWidth: app.stage.getBounds().width,
  };
}
async function mount({
  variant = 'willow',
  id = 'farm_home',
  medium = true,
  full = true,
  preset = medium ? 'Medium' : 'Low',
  sky = 'Day',
  stage = 'empire',
  tier = 6,
} = {}) {
  const map = district(stage, id, variant, tier);
  const surface = { farm_home: 'map.home', market: 'map.market', ranch: 'map.ranch' }[id];
  const lease = await manager.open(surface);
  const owned = map.sites
    .filter((s) => s.type === 'plot')
    .slice(0, full ? 36 : 1)
    .map((p) => p.id);
  const crops = Object.fromEntries(owned.map((key) => [key, 'ripe']));
  const next = buildScene(app, lease, pool, { sky, medium, preset, post: true, surface, walk: false }, map, {
    retail: stage === 'family' ? { shelf: 0, limit: 16, serviceMs: 5000, effects: true } : undefined,
    occupiedBays:
      full && stage === 'family' ? map.sites.filter((s) => s.id.includes('.proc.')).map((s) => s.id) : [],
    owned,
    crops,
  });
  current?.dispose();
  current = next;
  app.stage.addChild(current.root);
  app.renderer.resize(innerWidth, innerHeight, 1);
  current.camera.resize(innerWidth, innerHeight, 1);
  current.camera.fit();
  render(1);
  return info();
}
function detail(point = { x: 438, y: 880 }) {
  current.camera.restoreDetail(point);
  render(1);
}
async function trace(ms) {
  const family = current.map.kind === 'family';
  const renderMs = [],
    intervals = [];
  let priorStamp = 0;
  const times = [],
    calls = [],
    checks = [];
  const s = prepare(F00_NEW(), plant, 0, true).state,
    control = structuredClone(s);
  const start = performance.now();
  let last = start,
    step = -1;
  const next = () => new Promise((resolve) => requestAnimationFrame(resolve));
  while (last - start < ms) {
    const stamp = await next();
    if (priorStamp) intervals.push(Math.round((stamp - priorStamp) * 10) / 10);
    priorStamp = stamp;
    const now = performance.now(),
      elapsed = now - start;
    const mode = Math.min(3, Math.floor((4 * elapsed) / ms));
    if (step !== mode) {
      if (mode % 2 === 0) current.camera.fit();
      else
        current.camera.restoreDetail(
          family
            ? { x: mode === 1 ? 210 : 960, y: mode === 1 ? 220 : 430 }
            : { x: mode === 1 ? 430 : 1050, y: 710 },
        );
      current.player.go(mode % 2 ? { x: 15, y: 14 } : { x: family ? 63 : 66, y: 27 });
      step = mode;
    }
    current.player.step((now - last) / 1000, null);
    advanceTo(s, Math.min(ms, Math.floor(elapsed)), 'online');
    const count = render(elapsed / 1000);
    renderMs.push(Math.round((performance.now() - now) * 100) / 100);
    times.push(Math.round((now - last) * 10) / 10);
    calls.push(count);
    if (!checks[mode]) checks[mode] = { mode, ...info() };
    last = now;
  }
  advanceTo(control, ms, 'online');
  const same =
    JSON.stringify([control], (_, v) => (typeof v === 'bigint' ? String(v) : v)) ===
    JSON.stringify([s], (_, v) => (typeof v === 'bigint' ? String(v) : v));
  const p95 = (a) => [...a].sort((x, y) => x - y)[Math.ceil(a.length * 0.95) - 1];
  return {
    times,
    calls,
    checks,
    intervals,
    renderMs,
    p95Submit: p95(renderMs),
    p95Raf: p95(intervals),
    p95: p95(times),
    maxCalls: Math.max(...calls),
    elapsed: last - start,
    same,
  };
}
function inspect(pass) {
  const hidden = ['shadow', 'light', 'glow', 'bloom', 'sun'];
  for (const child of current.root.children) {
    // Pixi still needs the map's clipping mask for every isolated layer.
    if (child === current.root.mask || child === current.root.children[0]) continue;
    child.visible =
      pass === 'final' || (pass === 'base' ? !hidden.includes(child.label) : child.label === pass);
    if (child.label === 'light') child.blendMode = pass === 'light' ? 'normal' : 'multiply';
  }
  app.render();
}
window.harness = { mount, detail, info, render, trace, inspect };
