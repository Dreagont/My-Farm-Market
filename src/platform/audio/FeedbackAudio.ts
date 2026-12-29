// Short, non-musical synthesized foley. No external samples, timers or reward callbacks.
export class FeedbackAudio {
  private context?: AudioContext;
  private voices = new Set<OscillatorNode>();
  private last = -Infinity;

  unlock() {
    if (typeof AudioContext === 'undefined') return;
    try {
      this.context ??= new AudioContext();
      if (this.context.state === 'suspended') void this.context.resume().catch(() => {});
    } catch {
      /* Text feedback remains available without a device. */
    }
  }
  play(kind: string) {
    const ctx = this.context;
    if (!ctx || ctx.state !== 'running' || this.voices.size >= 2 || document.hidden) return;
    const t = ctx.currentTime;
    if (t - this.last < 0.08) return;
    const crane = kind === 'HarvestMega';
    const coin = kind === 'RetailSaleRecorded' || kind === 'chime' || kind === 'ResolveMega';
    const pitch = crane
      ? 92
      : kind === 'CallRush'
        ? 328
        : coin
          ? kind === 'chime'
            ? 2130
            : 1570
          : kind === 'Harvest'
            ? 354
            : kind === 'StockShelf'
              ? 172
              : kind === 'Juice'
                ? 710
                : 240;
    const duration = crane ? 0.72 : kind === 'chime' ? 0.36 : coin ? 0.18 : 0.12;
    const voice = ctx.createOscillator(),
      env = ctx.createGain();
    this.last = t;
    voice.type = coin ? 'sine' : 'triangle';
    voice.frequency.setValueAtTime(pitch, t);
    voice.frequency.exponentialRampToValueAtTime(crane ? 226 : coin ? 1740 : pitch * 0.38, t + duration);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(0.048, t + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    this.voices.add(voice);
    voice.connect(env).connect(ctx.destination);
    voice.onended = () => {
      this.voices.delete(voice);
      voice.disconnect();
      env.disconnect();
    };
    voice.start(t);
    voice.stop(t + duration);
  }
  stop() {
    for (const voice of this.voices) voice.stop();
  }
  dispose() {
    this.stop();
    void this.context?.close();
  }
}
