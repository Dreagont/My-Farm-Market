import { it, expect, vi } from 'vitest';
import { Leases } from '../../src/view/assets/BundleManager';
it('CF-P15.11 two pending acquisitions share a single allocation until final release', async () => {
  const dispose = vi.fn();
  const load = vi.fn(async () => ({ dispose }));
  const cache = new Leases(load);
  const [a, b] = await Promise.all([cache.acquire('shared'), cache.acquire('shared')]);
  expect(load).toHaveBeenCalledTimes(1);
  expect(a.resource).toBe(b.resource);
  a.release();
  a.release();
  expect(dispose).not.toHaveBeenCalled();
  expect(cache.counters).toEqual({ shared: 1 });
  b.release();
  expect(dispose).toHaveBeenCalledTimes(1);
  expect(cache.counters).toEqual({});
});
