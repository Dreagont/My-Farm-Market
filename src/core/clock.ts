import { utcMs } from './time';

export interface Clock {
  nowUtcMs(): number;
  nowMonotonicMs(): number;
}

export class FakeClock implements Clock {
  private ticks = 0;
  constructor(private utc: number) {
    utcMs(utc);
  }
  nowUtcMs() {
    return this.utc;
  }
  nowMonotonicMs() {
    return this.ticks;
  }
  step(ms: number) {
    this.ticks += utcMs(ms);
    this.utc = utcMs(this.utc + ms);
  }
  resetWall(utc: number) {
    this.utc = utcMs(utc);
  }
}

export function anchor(clock: Clock) {
  const start = utcMs(clock.nowUtcMs());
  const tick = clock.nowMonotonicMs();
  return () => utcMs(start + Math.floor(clock.nowMonotonicMs() - tick));
}
