import type { Point } from '../content/world';
export interface Snapshot {
  center: Point;
  scale: number;
  detail: number;
  fit: boolean;
  follow: boolean;
  selection: string;
}
export class CameraController {
  x = 0;
  y = 0;
  scale = 2;
  detail = 2;
  overview = false;
  follow = true;
  width = 1;
  height = 1;
  resolution = 1;
  // Show the extra strip behind the floating HUD without centering the player under it.
  overscan = 0;
  private easing: { pointer: Point; anchor: Point; start: number; target: number; elapsed: number } | null =
    null;
  constructor(
    readonly mapWidth: number,
    readonly mapHeight: number,
  ) {}
  get fitScale() {
    return Math.max(0.001, Math.min((this.width - 32) / this.mapWidth, (this.height - 32) / this.mapHeight));
  }
  get min() {
    return Math.min(this.fitScale, 0.5);
  }
  private clamp(z: number) {
    return Math.min(4, Math.max(z, this.min));
  }
  get middle() {
    return { x: this.width / 2, y: this.height / 2 };
  }
  world(p: Point) {
    return { x: (p.x - this.x) / this.scale, y: (p.y - this.y) / this.scale };
  }
  screen(p: Point) {
    return { x: p.x * this.scale + this.x, y: p.y * this.scale + this.y };
  }
  private place(a: Point, p: Point, z: number) {
    const axis = (v: number, span: number, extent: number) => {
      const room = span - extent * z;
      return (
        Math.round((room >= 0 ? room / 2 : Math.max(room, Math.min(0, v))) * this.resolution) /
        this.resolution
      );
    };
    this.scale = z;
    this.x = axis(p.x - a.x * z, this.width, this.mapWidth);
    this.y = axis(p.y - a.y * z, this.height, this.mapHeight);
  }
  resize(w: number, h: number, resolution: number) {
    const c = this.world(this.middle);
    this.width = w;
    this.height = h;
    this.resolution = resolution;
    this.easing = null;
    this.place(c, this.middle, this.overview ? this.fitScale : this.clamp(this.scale));
  }
  focus(point: Point) {
    this.easing = null;
    this.place(point, this.middle, this.scale);
  }
  fit() {
    this.overview = true;
    this.follow = false;
    this.easing = null;
    this.place({ x: 0, y: 0 }, { x: 0, y: 0 }, this.fitScale);
  }
  restoreDetail(point: Point, follow = false) {
    this.overview = false;
    this.follow = follow;
    this.easing = null;
    this.place(point, this.middle, this.clamp(this.detail));
  }
  pan(dx: number, dy: number) {
    this.easing = null;
    this.follow = false;
    this.place(this.world({ x: 0, y: 0 }), { x: dx, y: dy }, this.scale);
  }
  wheel(pointer: Point, delta: number, instant: boolean) {
    const target = this.clamp((this.easing?.target ?? this.scale) * Math.exp(-0.0015 * delta));
    this.easing = { pointer, anchor: this.world(pointer), start: this.scale, target, elapsed: 0 };
    this.follow = false;
    this.overview = false;
    if (instant) this.step(120);
  }
  step(ms: number) {
    const e = this.easing;
    if (!e) return;
    e.elapsed += ms;
    const u = Math.min(1, e.elapsed / 120);
    const z = e.start + (e.target - e.start) * (1 - (1 - u) ** 3);
    this.place(e.anchor, e.pointer, z);
    if (u === 1 && z > this.fitScale + 0.001) this.detail = z;
    if (u === 1) this.easing = null;
  }
  snapshot(selection: string): Snapshot {
    return {
      center: this.world(this.middle),
      scale: this.scale,
      detail: this.detail,
      fit: this.overview,
      follow: this.follow,
      selection,
    };
  }
  restore(s: Snapshot, player: Point) {
    if (
      !s ||
      ![s.center?.x, s.center?.y, s.scale, s.detail].every(Number.isFinite) ||
      typeof s.fit !== 'boolean' ||
      typeof s.follow !== 'boolean'
    ) {
      this.restoreDetail(player, true);
      return;
    }
    this.detail = this.clamp(s.detail);
    if (s.fit) this.fit();
    else {
      this.overview = false;
      this.follow = s.follow;
      this.easing = null;
      this.place(s.follow ? player : s.center, this.middle, this.clamp(s.scale));
    }
  }
}
