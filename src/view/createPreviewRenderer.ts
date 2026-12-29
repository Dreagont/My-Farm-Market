import { Application, Container, Graphics } from 'pixi.js';

export interface PreviewRenderer {
  readonly canvas: HTMLCanvasElement;
  dispose(): void;
}

/** A static brand mark for the P00 loading shell, not gameplay or final world art. */
export async function createPreviewRenderer(host: HTMLElement): Promise<PreviewRenderer> {
  const app = new Application();
  try {
    await app.init({
      width: Math.max(1, host.clientWidth),
      height: Math.max(1, host.clientHeight),
      preference: 'webgl',
      antialias: false,
      autoStart: false,
      sharedTicker: false,
      backgroundAlpha: 0,
      resolution: Math.min(window.devicePixelRatio || 1, 2),
      autoDensity: true,
    });
  } catch (error) {
    if (app.renderer) app.destroy({ removeView: true }, { children: true });
    else app.stage.destroy({ children: true });
    throw error;
  }

  const canvas = app.canvas;
  if (!(canvas instanceof HTMLCanvasElement)) {
    app.destroy({ removeView: true }, { children: true });
    throw new Error('A browser canvas could not be initialized.');
  }
  canvas.dataset['testid'] = 'preview-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.pointerEvents = 'none';
  host.appendChild(canvas);

  const mark = new Container();
  const halo = new Graphics();
  halo.roundRect(-112, -112, 224, 224, 8).fill({ color: 0x1a2c35, alpha: 0.8 });
  halo.roundRect(-112, -112, 224, 224, 8).stroke({ color: 0x355545, width: 2 });
  halo.roundRect(-104, -104, 208, 208, 4).stroke({ color: 0x284236, width: 1 });
  mark.addChild(halo);

  const seed = new Graphics();
  // Original geometric sprout emblem; the future world uses reviewed sprite assets.
  seed.rect(-52, 54, 104, 8).fill(0x10221d);
  seed.rect(-40, 62, 80, 8).fill(0x0c1a17);
  seed.rect(-40, 30, 80, 24).fill(0x8a5432);
  seed.rect(-48, 22, 96, 16).fill(0xb97a40);
  seed.rect(-40, 22, 80, 8).fill(0xd39b58);
  seed.rect(-32, 38, 16, 8).fill(0x9c6536);
  seed.rect(8, 46, 16, 8).fill(0x6d442d);
  seed.rect(-4, -30, 8, 52).fill(0x7cac50);
  seed.rect(-4, -22, 4, 44).fill(0xb3d879);
  seed.poly([-4,-18,-44,-18,-44,-34,-36,-34,-36,-42,-20,-42,-20,-34,-4,-34]).fill(0x6d9d4c);
  seed.poly([-4,-18,-28,-18,-28,-26,-36,-26,-36,-34,-20,-34,-20,-26,-4,-26]).fill(0x94c45f);
  seed.poly([4,-30,4,-50,12,-50,12,-58,36,-58,36,-50,44,-50,44,-38,36,-38,36,-30]).fill(0x8dbb5a);
  seed.poly([8,-34,8,-46,16,-46,16,-50,36,-50,36,-42,24,-42,24,-34]).fill(0xc1df7c);
  seed.rect(-64,-52,4,12).fill(0xe9b843);
  seed.rect(-68,-48,12,4).fill(0xe9b843);
  seed.rect(60,4,4,12).fill(0xe9b843);
  seed.rect(56,8,12,4).fill(0xe9b843);
  mark.addChild(seed);
  app.stage.addChild(mark);

  let disposed = false;
  const render = (): void => {
    if (disposed) return;
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    app.renderer.resize(width, height);
    mark.position.set(Math.round(width / 2), Math.round(height / 2));
    const scale = width < 300 ? 1 : Math.min(2, Math.floor(Math.min(width, height) / 224));
    mark.scale.set(Math.max(1, scale));
    app.render();
  };
  const observer = new ResizeObserver(render);
  observer.observe(host);
  render();

  return {
    canvas,
    dispose() {
      if (disposed) return;
      disposed = true;
      observer.disconnect();
      app.destroy({ removeView: true }, { children: true });
    },
  };
}
