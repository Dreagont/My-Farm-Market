export type Coin = bigint;
export type Qty = bigint;
export type ResearchPoint = bigint;
export type ProgressLevel = bigint;
export type Revision = bigint;
export type Sequence = bigint;
export type Experience = bigint;
export type DecimalInteger = string;
export type Bps = number;
export interface Rational { readonly numerator: bigint; readonly denominator: bigint }
export const BPS_BASE = 10_000n;

export function nonnegative(value: bigint): bigint {
  if (typeof value !== 'bigint' || value < 0n) throw new RangeError('Expected nonnegative bigint');
  return value;
}
export function encodeInteger(value: bigint): DecimalInteger {
  return nonnegative(value).toString(10);
}
export function decodeInteger(value: unknown): bigint {
  if (typeof value !== 'string' || value.length > 4096 || !/^(?:0|[1-9][0-9]*)(?![\s\S])/.test(value)) throw new TypeError('Invalid canonical decimal integer');
  return BigInt(value);
}
export function boundedBps(value: number): Bps {
  if (!Number.isSafeInteger(value) || value < 0 || value > 10_000) throw new RangeError('Invalid basis points');
  return value;
}
export function rational(numerator: bigint, denominator: bigint): Rational {
  nonnegative(numerator);
  if (typeof denominator !== 'bigint' || denominator <= 0n) throw new RangeError('Invalid denominator');
  return { numerator, denominator };
}
export function ceilDiv(numerator: bigint, denominator: bigint): bigint {
  rational(numerator, denominator);
  return numerator / denominator + (numerator % denominator === 0n ? 0n : 1n);
}
// Combine all modifiers before rounding once at the transaction/cycle boundary.
export function scaleInteger(value: bigint, factors: readonly Rational[], rounding: 'floor' | 'ceil'): bigint {
  let numerator = nonnegative(value);
  let denominator = 1n;
  for (const factor of factors) {
    rational(factor.numerator, factor.denominator);
    numerator *= factor.numerator;
    denominator *= factor.denominator;
  }
  return rounding === 'ceil' ? ceilDiv(numerator, denominator) : numerator / denominator;
}
export function applyBpsWithRemainder(value: bigint, rate: Bps, remainder: bigint): { whole: bigint; remainder: bigint } {
  nonnegative(remainder);
  if (remainder >= BPS_BASE) throw new RangeError('Invalid basis-point remainder');
  const raw = nonnegative(value) * BigInt(boundedBps(rate)) + remainder;
  return { whole: raw / BPS_BASE, remainder: raw % BPS_BASE };
}
export interface Wallet {
  coins: Coin;
  researchPoints: ResearchPoint;
  lifetimeRetailRevenue: Coin;
  lifetimeExportRevenue: Coin;
  lifetimeGiftCoins: Coin;
  lifetimeSpending: Coin;
}
export type WalletWire = { [K in keyof Wallet]: DecimalInteger };
// Explicit field schema: never revive arbitrary numeric strings as bigints.
export function encodeWallet(wallet: Wallet): WalletWire {
  return {
    coins: encodeInteger(wallet.coins),
    researchPoints: encodeInteger(wallet.researchPoints),
    lifetimeRetailRevenue: encodeInteger(wallet.lifetimeRetailRevenue),
    lifetimeExportRevenue: encodeInteger(wallet.lifetimeExportRevenue),
    lifetimeGiftCoins: encodeInteger(wallet.lifetimeGiftCoins),
    lifetimeSpending: encodeInteger(wallet.lifetimeSpending),
  };
}
export function decodeWallet(value: unknown): Wallet {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new TypeError('Invalid wallet');
  const fields = value as Record<string, unknown>;
  const field = (key: keyof Wallet): bigint => {
    if (!Object.hasOwn(fields, key)) throw new TypeError('Missing wallet field: ' + key);
    return decodeInteger(fields[key]);
  };
  return {
    coins: field('coins'),
    researchPoints: field('researchPoints'),
    lifetimeRetailRevenue: field('lifetimeRetailRevenue'),
    lifetimeExportRevenue: field('lifetimeExportRevenue'),
    lifetimeGiftCoins: field('lifetimeGiftCoins'),
    lifetimeSpending: field('lifetimeSpending'),
  };
}
