import type { Texture } from 'pixi.js';
import { Container, Sprite } from 'pixi.js';
import type { Lookup } from '../assets/BundleManager';

export class ShadowSystem {
  readonly layer = new Container();
  constructor(
    private texture: Lookup,
    private direction: number,
  ) {}
  contact(x: number, y: number, width = 16) {
    const s = this.layer.addChild(new Sprite(this.texture('fx.contact_shadow')));
    s.anchor.set(0.5);
    s.position.set(x, y);
    s.width = width;
    return s;
  }
  cast(t: Texture, x: number, y: number, offset = 0) {
    // Project the authored alpha silhouette away from the source. Keep the foot fixed.
    const s = this.layer.addChild(new Sprite(t));
    s.anchor.set(0.5, 1);
    s.position.set(x + offset * this.direction, y);
    s.tint = 0x112f40;
    s.alpha = 0.39;
    s.scale.y = -0.46;
    s.skew.x = this.direction * 0.73;
    return s;
  }
}
