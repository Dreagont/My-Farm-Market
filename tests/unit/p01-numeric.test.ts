import { describe, expect, it } from 'vitest';
import { batchId, cropId, cycleId, entityId, parsePlotId, plotId, skuId } from '../../src/core/ids';
import { applyBpsWithRemainder, boundedBps, ceilDiv, decodeInteger, decodeWallet, encodeWallet, rational, scaleInteger } from '../../src/core/numeric';
import type { Wallet } from '../../src/core/numeric';
import { advanceSourceWork, durationMs, efficiencyBps, elapsedWorkQ, utcMs, workForDuration } from '../../src/core/time';

const wallet = (coins: bigint): Wallet => ({
  coins, researchPoints: 0n, lifetimeRetailRevenue: 0n, lifetimeExportRevenue: 0n,
  lifetimeGiftCoins: 0n, lifetimeSpending: 0n,
});
describe('P01.01 exact domain primitives', () => {
  it('CF-P01.01 and NUM-01 preserve the last digit across JSON export/import and debit', () => {
    const initial = 10n ** 24n;
    const imported = decodeWallet(JSON.parse(JSON.stringify(encodeWallet(wallet(initial + 1n)))));
    expect(imported.coins).toBe(initial + 1n);
    imported.coins -= 1n;
    expect(decodeWallet(JSON.parse(JSON.stringify(encodeWallet(imported)))).coins).toBe(initial);
    imported.coins -= 1n;
    expect(decodeWallet(JSON.parse(JSON.stringify(encodeWallet(imported)))).coins).toBe(initial - 1n);
  });
  it.each(['01', '-1', '+1', '1e24', '1,000', '10n', ' 1', '1\n', '', 1, null, undefined])('rejects invalid decimal %s', value => {
    expect(() => decodeInteger(value)).toThrow();
  });
  it('checks every wallet field and rejects negative amounts before export', () => {
    expect(() => decodeWallet({ ...encodeWallet(wallet(0n)), researchPoints: 1 })).toThrow();
    const incomplete = { ...encodeWallet(wallet(0n)), coins: undefined };
    expect(() => decodeWallet(incomplete)).toThrow();
    expect(() => encodeWallet(wallet(-1n))).toThrow();
  });
  it('keeps the exact rational and rounds at the boundary', () => {
    expect(scaleInteger(25n, [rational(105n, 100n)], 'floor')).toBe(26n);
    expect(scaleInteger(4n, [rational(105n, 100n)], 'floor')).toBe(4n);
    expect(scaleInteger(1n, [rational(3n, 2n), rational(3n, 2n)], 'floor')).toBe(2n);
    expect(scaleInteger(10n ** 24n + 1n, [rational(1n, 2n)], 'ceil')).toBe(5n * 10n ** 23n + 1n);
    expect(ceilDiv(0n, 3n)).toBe(0n);
    expect(() => ceilDiv(1n, 0n)).toThrow();
    expect(() => rational(-1n, 3n)).toThrow();
  });
  it('carries allocation remainder across four batches', () => {
    let remainder = 0n;
    const results: bigint[] = [];
    for (let i = 0; i < 4; i++) {
      const next = applyBpsWithRemainder(1n, 2500, remainder);
      remainder = next.remainder;
      results.push(next.whole);
    }
    expect(results).toEqual([0n, 0n, 0n, 1n]);
    expect(remainder).toBe(0n);
  });
  it.each([-1, 0.5, 10001, NaN, Infinity])('rejects out-of-range bps %s', value => expect(() => boundedBps(value)).toThrow());
  it('namespaces plots by map and preserves stable sequence IDs', () => {
    expect(plotId('farm_home', 0, 0)).not.toBe(plotId('ranch', 0, 0));
    expect(parsePlotId('plot:farm_home:5:5')).toEqual({ id: 'plot:farm_home:5:5', mapId: 'farm_home', row: 5, col: 5 });
    expect(() => parsePlotId('plot:ranch:6:0')).toThrow();
    expect(() => parsePlotId('plot:unknown:0:0')).toThrow();
    expect(() => plotId('farm_home', 0.5, 0)).toThrow();
    expect(() => skuId('Apple Juice')).toThrow();
    expect(cropId('carrot')).toBe('carrot');
    const sequence = 10n ** 24n + 1n;
    expect(entityId(sequence)).toBe('entity:' + sequence);
    expect(cycleId(sequence)).not.toBe(batchId(sequence));
  });
  it('uses fixed-point work and applies offline efficiency exactly once', () => {
    expect(workForDuration(1000)).toBe(10_000_000n);
    expect(elapsedWorkQ(0, 1000, efficiencyBps('offline', 0))).toBe(7_000_000n);
    expect(efficiencyBps('offline', 3000)).toBe(9000);
    expect(efficiencyBps('online', 3000)).toBe(10000);
    const first = advanceSourceWork(1n, 15001n, 0n);
    const second = advanceSourceWork(1n, 15001n, first.remainder);
    const combined = advanceSourceWork(2n, 15001n, 0n);
    expect(first.progressQ + second.progressQ).toBe(combined.progressQ);
    expect(second.remainder).toBe(combined.remainder);
    expect(() => elapsedWorkQ(1, 0, 10000)).toThrow();
    expect(() => utcMs(Number.MAX_SAFE_INTEGER + 1)).toThrow();
    expect(() => durationMs(0)).toThrow();
  });
});
