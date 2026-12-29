/** Injected at the application boundary; simulation never reads browser clocks. */
export interface ClockAdapter {
  nowUtcMs(): number;
  nowMonotonicMs(): number;
}

export interface Disposable {
  dispose(): void;
}
