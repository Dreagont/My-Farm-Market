export const RNG_VERSION = 'mfm-sfc32-v1';
export type Words = [number, number, number, number];
export interface Stream {
  words: Words;
  draws: bigint;
}
export function nextU32(stream: Stream) {
  const [a, b, c, d] = stream.words;
  const t = (a + b + d) >>> 0;
  stream.words = [
    (b ^ (b >>> 9)) >>> 0,
    (c + (c << 3)) >>> 0,
    (((c << 21) | (c >>> 11)) + t) >>> 0,
    (d + 1) >>> 0,
  ];
  stream.draws++;
  return t;
}

export function drawBelow(stream: Stream, n: number) {
  const range = 0x100000000;
  if (!Number.isInteger(n) || n < 1 || n > range) throw new RangeError('INVALID_RNG_BOUND');
  const limit = Math.floor(range / n) * n;
  let draw;
  do {
    draw = nextU32(stream);
  } while (draw >= limit);
  return draw % n;
}

export function warm(words: Words): Stream {
  if (words.length !== 4 || words.some((w) => w !== w >>> 0)) throw new RangeError('Invalid seed');
  const stream: Stream = { words: [...words], draws: 0n };
  for (let i = 0; i < 12; i++) nextU32(stream);
  return stream;
}
export function allocate(source: Stream) {
  return warm([nextU32(source), nextU32(source), nextU32(source), nextU32(source)]);
}
export function periodStream(seed: Words, period: bigint, tag: 1 | 2 | 3 | 4 | 5 | 6) {
  const lo = Number(period & 0xffffffffn),
    hi = Number((period >> 32n) & 0xffffffffn);
  return warm([
    (seed[0] ^ lo ^ tag) >>> 0,
    (seed[1] ^ hi ^ 0x9e3779b9) >>> 0,
    (seed[2] ^ lo ^ 0x85ebca6b) >>> 0,
    (seed[3] ^ hi ^ 0xc2b2ae35) >>> 0,
  ]);
}
// No reference to a gameplay stream escapes into presentation.
export function cosmeticRandom(seed: Words) {
  const privateStream = warm(seed);
  return () => nextU32(privateStream) / 0x100000000;
}
