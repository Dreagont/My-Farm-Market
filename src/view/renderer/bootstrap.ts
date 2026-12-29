import { Application, WebGLRenderer } from 'pixi.js';

import { supportsFlow } from '../effects/WaterRenderer';
export async function bootWebGL() {
  const app = new Application();
  try {
    await app.init({
      width: 320,
      height: 192,
      preference: 'webgl',
      antialias: false,
      autoStart: false,
      sharedTicker: false,
      resolution: 1,
      background: 0x111823,
      autoDensity: false,
    });
    if (!(app.renderer instanceof WebGLRenderer) || !(app.canvas instanceof HTMLCanvasElement))
      throw Error('WebGL required');
    const gl = app.renderer.gl;
    if (gl.getParameter(gl.MAX_TEXTURE_SIZE) < 1024 || gl.isContextLost())
      throw Error('Atlas size unsupported');
    const medium =
      !!gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)?.precision && supportsFlow(gl);
    return { app, canvas: app.canvas, medium };
  } catch (error) {
    if (app.renderer) app.destroy({ removeView: true }, { children: true });
    else app.stage.destroy({ children: true });
    throw error;
  }
}
