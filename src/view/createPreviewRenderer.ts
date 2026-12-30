import type { District } from '../content/world';
import type { Projection } from './world/PlotLayer';
import { buildScene, type WorldScene } from './world/WorldScene';
export interface Session {
  map: District;
  snapshot(): Projection;
  attach(scene: WorldScene, canvas: HTMLCanvasElement): { step(ms: number): void; dispose(): void };
}
import { BundleManager } from './assets/BundleManager';
import { RenderTexturePool } from './assets/RenderTexturePool';
import { bootWebGL } from './renderer/bootstrap';
import { buildWorld, type Crop, type Study } from './renderer/WorldPipeline';

export interface PreviewRenderer {
  readonly canvas: HTMLCanvasElement;
  update(crop: Crop): void;
  configure(options: Study, session?: Session): Promise<void>;
  camera(zoom: number, x: number): void;
  dispose(): void;
}
export async function createPreviewRenderer(
  host: HTMLElement,
  initial: Study,
  status: (message: string, retry: boolean, paused?: boolean) => void,
  restore: () => void,
): Promise<PreviewRenderer> {
  const manager = await BundleManager.create();
  const { app, canvas, medium } = await bootWebGL();
  const pool = new RenderTexturePool();
  let active: ReturnType<typeof buildWorld> | undefined;
  let playing:
    | { scene: WorldScene; input: ReturnType<Session['attach']>; session: Session; resolution: number }
    | undefined;
  let lastFrame = 0,
    lastView = '',
    lastRushGroup = 0;

  function leave() {
    playing?.input.dispose();
    playing?.scene.dispose();
    playing = undefined;
    lastFrame = 0;
    lastView = '';
    lastRushGroup = 0;
    delete canvas.dataset.world;
    canvas.removeAttribute('tabindex');
    canvas.removeAttribute('aria-label');
    canvas.setAttribute('aria-hidden', 'true');
  }
  function resize(scene: WorldScene, cap: number) {
    const w = host.clientWidth,
      h = host.clientHeight,
      r = Math.min(cap, window.devicePixelRatio);
    if (w < 1 || h < 1) return;
    const c = scene.camera;
    const full = Math.max(w, host.parentElement?.clientWidth ?? w);
    if (c.width !== w || c.height !== h || c.resolution !== r || full - w !== c.overscan) {
      app.renderer.resize(full, h, r);
      c.overscan = full - w;
      c.resize(w, h, r);
    }
  }
  let generation = 0,
    disposed = false,
    lost = false,
    frame = 0;
  let crop: Crop = 'study',
    zoom = 1,
    pan = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  canvas.dataset.testid = 'preview-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  function render(time: number) {
    if (!active || disposed || lost) return;
    active.draw(reduce.matches ? 0 : time / 1000, crop);
    app.render();
  }
  let cadence = 30,
    lastTick = -1;
  function animate(time: number) {
    if (disposed || lost) return;
    const tick = Math.floor((time * cadence) / 1000);
    if (playing) {
      const { scene, input, session, resolution } = playing;
      const width = canvas.width,
        height = canvas.height;
      resize(scene, resolution);
      const projection = session.snapshot();
      scene.update(projection);
      input.step(lastFrame ? Math.max(0, time - lastFrame) : 0);
      lastFrame = time;
      const c = scene.camera;
      // The report can open on the very tick the final group leaves.
      // Draw each group boundary, including the empty checkout at Summary,
      // before freezing the background behind a dialog.
      const rushGroup = projection.rush?.phase === 'Active' ? projection.rush.groups : 0;
      // The focused management dialog owns input. Keep its live data ticking,
      // but avoid competing for GPU time with an obscured animated backdrop.
      if (
        lastView &&
        rushGroup === lastRushGroup &&
        (projection.commerce || projection.tier === 3) &&
        width === canvas.width &&
        height === canvas.height &&
        document.querySelector('.family-manager[open]') &&
        canvas.dataset.world
      ) {
        frame = requestAnimationFrame(animate);
        return;
      }
      // A static, off-river view has no cosmetic changes between blinks.
      // Input and simulation keep their own cadence, even in reduced motion.
      const river = scene.map.river;
      const flow =
        river &&
        c.x + (river.x + river.w) * 16 * c.scale >= -64 * c.scale &&
        c.x + river.x * 16 * c.scale <= c.width + c.overscan + 64 * c.scale;
      const cosmetic = reduce.matches
        ? 0
        : flow
          ? Math.floor((time * (resolution === 1 ? 8 : 30)) / 1000)
          : Number(time % 4000 > 3750);
      const animateProducer =
        !reduce.matches &&
        projection.retail?.effects !== false &&
        projection.producers?.some((u) => {
          if (!u.site || (u.kind !== 'chicken' && u.state !== 'Running')) return false;
          const box = scene.map.sites.find((site) => site.id === u.site)?.box;
          return (
            box &&
            c.x + (box.x + box.w) * 16 * c.scale >= 0 &&
            c.x + box.x * 16 * c.scale < c.width + c.overscan &&
            c.y + (box.y + box.h) * 16 * c.scale >= 0 &&
            c.y + box.y * 16 * c.scale < c.height
          );
        }) &&
        !document.querySelector('dialog[open]');
      const signature = [
        scene.map.id,
        c.width,
        c.overscan,
        c.height,
        c.resolution,
        c.x,
        c.y,
        c.scale,
        c.overview,
        c.follow,
        scene.selection?.id,
        scene.player.position.x,
        scene.player.position.y,
        scene.player.facing,
        scene.player.walking,
        cosmetic,
        projection.stageIndex,
        ...(projection.fields ?? []).map((f) => f.plot + f.stageIndex),
        projection.watered,
        projection.carrying,
        ...(projection.producers ?? []).map((u) => u.site + u.state + u.made),
        animateProducer ? Math.floor(time / 125) : 0,
        projection.press?.state,
        projection.press?.state === 'running' && !reduce.matches ? Math.floor(time / 125) : 0,
        projection.action?.eventId,
        projection.mega?.phase,
        Math.round((projection.mega?.scale ?? 0) * 32),
        projection.rush?.phase,
        projection.rush?.groups,
        projection.retail?.limit,
        projection.retail?.effects,
        projection.retail?.shelf,
        projection.retail?.sale?.eventId,
        projection.retail &&
        !reduce.matches &&
        (projection.rush?.phase === 'Active' || projection.retail.shelf || scene.animating(time / 1000))
          ? Math.floor(time / 33)
          : 0,
        ...Object.values(projection.crops),
      ].join('/');
      if (lastView === signature) {
        frame = requestAnimationFrame(animate);
        return;
      }
      lastView = signature;
      lastRushGroup = rushGroup;
      scene.draw(reduce.matches ? 0 : time / 1000);
      app.render();
      canvas.dataset.world = JSON.stringify({
        id: scene.map.id,
        x: c.x,
        y: c.y,
        z: c.scale,
        detail: c.detail,
        fit: c.overview,
        follow: c.follow,
        selection: scene.selection?.id ?? '',
        ...scene.stats,
      });
    } else if (!reduce.matches && tick !== lastTick) {
      render(time);
      lastTick = tick;
    }
    frame = requestAnimationFrame(animate);
  }
  function camera(scale: number, x: number) {
    zoom = scale;
    pan = x;
    if (!active) return;
    const s = active.output;
    s.scale.set(zoom);
    s.position.set(Math.round((320 - 320 * zoom) / 2 + pan), Math.round((192 - 192 * zoom) / 2));
    render(performance.now());
    canvas.dataset.crops = String(active.visibleCrops);
  }
  async function configure(options: Study, session?: Session) {
    const token = ++generation;
    const fallback = options.medium && !medium;
    const lease = await manager
      .open(options.surface, session?.map.kind === 'mixed' || session?.map.kind === 'supermarket')
      .catch((e: unknown) => {
        if (disposed || lost || token !== generation) return;
        throw e;
      });
    if (!lease) return;
    if (disposed || lost || token !== generation) {
      lease.release();
      return;
    }
    if (session) {
      const useMedium = options.medium && medium;
      let scene: WorldScene;
      try {
        scene = buildScene(
          app,
          lease,
          pool,
          { ...options, medium: useMedium },
          session.map,
          session.snapshot(),
        );
      } catch (error) {
        lease.release();
        throw error;
      }
      active?.dispose();
      active = undefined;
      leave();
      const preset = useMedium ? (options.preset ?? 'Medium') : 'Low';
      const resolution = { Low: 1, Medium: 1.25, High: 1.5, Ultra: 2 }[preset];
      resize(scene, resolution);
      app.stage.addChild(scene.root);
      canvas.removeAttribute('aria-hidden');
      canvas.setAttribute('aria-label', session.map.name + ' · Walk with WASD, interact with E');
      canvas.tabIndex = 0;
      playing = { scene, session, input: session.attach(scene, canvas), resolution };
      canvas.dataset.preset = preset;
      canvas.dataset.sky = options.sky;
      canvas.dataset.resources = JSON.stringify({
        leases: manager.counters,
        targets: pool.count,
        views: app.stage.children.length,
      });
      status(fallback ? 'Low graphics active. Water uses animated tiles.' : '', false);
      return;
    }
    if (playing) {
      leave();
      app.renderer.resize(320, 192, 1);
    }
    let next: ReturnType<typeof buildWorld>;
    try {
      next = buildWorld(app, lease, pool, { ...options, medium: options.medium && medium });
    } catch (e) {
      lease.release();
      throw e;
    }
    try {
      next.draw(0, crop);
    } catch (e) {
      next.dispose();
      throw e;
    }
    app.stage.addChild(next.output);
    active?.dispose();
    active = next;
    cadence = options.medium && medium ? 30 : 8;
    camera(zoom, pan);
    canvas.dataset.resources = JSON.stringify({
      leases: manager.counters,
      targets: pool.count,
      sprites: next.sprites,
      views: app.stage.children.length,
    });
    canvas.dataset.preset = cadence === 30 ? 'Medium' : 'Low';
    status(
      fallback
        ? 'Low graphics active. The high-precision water program is unavailable. Water uses four frames and lighting uses baked glows.'
        : '',
      false,
    );
  }
  function loss(event: Event) {
    event.preventDefault();
    lost = true;
    playing?.input.dispose();
    ++generation;
    cancelAnimationFrame(frame);
    status('Graphics paused. Restoring the scene… You can still export your save.', true, true);
  }
  function restored() {
    if (!disposed) restore();
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    ++generation;
    cancelAnimationFrame(frame);
    canvas.removeEventListener('webglcontextlost', loss);
    canvas.removeEventListener('webglcontextrestored', restored);
    leave();
    active?.dispose();
    pool.destroy();
    app.destroy({ removeView: true }, { children: true });
  }
  try {
    await configure(initial);
  } catch (e) {
    dispose();
    throw e;
  }
  canvas.addEventListener('webglcontextlost', loss);
  canvas.addEventListener('webglcontextrestored', restored);
  host.append(canvas);
  frame = requestAnimationFrame(animate);
  return {
    canvas,
    dispose,
    configure,
    camera,
    update(value) {
      if (value !== crop) {
        crop = value;
        render(performance.now());
        if (active) canvas.dataset.crops = String(active.visibleCrops);
      }
    },
  };
}
