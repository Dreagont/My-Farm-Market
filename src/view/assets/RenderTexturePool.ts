import { RenderTexture } from 'pixi.js';

// Keep at most two idle native targets. Never hand out the active scene's target.
export class RenderTexturePool {
  private readonly idle: RenderTexture[] = [];
  private readonly used = new Set<RenderTexture>();
  get count() {
    return this.used.size + this.idle.length;
  }
  take(width: number, height: number) {
    const index = this.idle.findIndex((t) => t.width === width && t.height === height);
    const t =
      index < 0
        ? RenderTexture.create({ width, height, scaleMode: 'nearest', resolution: 1 })
        : this.idle.splice(index, 1)[0]!;
    this.used.add(t);
    return t;
  }
  release(t: RenderTexture) {
    if (!this.used.delete(t)) return;
    if (this.idle.length < 2) this.idle.push(t);
    else t.destroy(true);
  }
  destroy() {
    for (const t of [...this.idle, ...this.used]) t.destroy(true);
    this.used.clear();
    this.idle.length = 0;
  }
}
