import { route, type Grid } from '../navigation/route';
import type { Point } from '../../content/world';

export const center = (p: Point) => ({ x: p.x * 16 + 8, y: p.y * 16 + 8 });
export class Player {
  position: Point;
  facing = 'down';
  walking = false;
  private path: Point[] = [];
  private arrive: (() => void) | undefined;
  constructor(
    readonly grid: Grid,
    spawn: Point,
  ) {
    this.position = { ...spawn };
  }
  get cell() {
    return { x: Math.round(this.position.x), y: Math.round(this.position.y) };
  }
  get foot() {
    return center(this.position);
  }
  cancel() {
    this.path = [];
    this.arrive = undefined;
    this.walking = false;
  }
  steer() {
    this.cancel();
    this.path = [this.cell];
  }
  go(goal: Point, arrival?: () => void) {
    this.cancel();
    const path = route(this.grid, this.cell, goal);
    if (!path) return false;
    this.path = [this.cell, ...path];
    this.arrive = arrival;
    return true;
  }
  step(seconds: number, held: Point | null) {
    let budget = seconds * 5;
    this.walking = false;
    const p = this.position;
    while (budget > 0) {
      if (!this.path.length && held) {
        const c = this.cell,
          next = { x: c.x + held.x, y: c.y + held.y };
        if (!this.grid.open(next.x, next.y)) break;
        this.path.push(next);
      }
      const q = this.path[0];
      if (!q) break;
      const dx = q.x - p.x,
        dy = q.y - p.y,
        d = Math.abs(dx) + Math.abs(dy);
      if (d > 0) {
        this.facing = dx ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
        this.walking = true;
      }
      if (budget < d) {
        p.x += Math.sign(dx) * budget;
        p.y += Math.sign(dy) * budget;
        break;
      }
      p.x = q.x;
      p.y = q.y;
      budget -= d;
      this.path.shift();
      if (!this.path.length && this.arrive) {
        const done = this.arrive;
        this.arrive = undefined;
        done();
        break;
      }
    }
  }
}
