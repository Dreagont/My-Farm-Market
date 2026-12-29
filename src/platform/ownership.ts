import { read, transact } from './save/database';
export const leaseMs = 15000,
  heartbeatMs = 5000;
export interface Lease {
  ownerId: string;
  epoch: bigint;
  expiresAtUtc: number;
  savedRevision: bigint;
}
export function owns(l: Lease | undefined, token: Lease, now: number): l is Lease {
  return l?.ownerId === token.ownerId && l.epoch === token.epoch && l.expiresAtUtc > now;
}
export function acquire(db: IDBDatabase, ownerId: string, clock: () => number, token?: Lease) {
  return transact(db, ['ownership'], 'readwrite', async (tx) => {
    const current = await read<Lease>(tx, 'ownership');
    const now = clock();
    const renew = token && owns(current, token, now);
    if (current && current.expiresAtUtc > now && !renew) return undefined;
    const next: Lease = {
      ownerId,
      epoch: (current?.epoch ?? 0n) + (renew ? 0n : 1n),
      expiresAtUtc: now + leaseMs,
      savedRevision: current?.savedRevision ?? 0n,
    };
    tx.objectStore('ownership').put(next, 'main');
    return next;
  });
}
export function release(db: IDBDatabase, token: Lease) {
  return transact(db, ['ownership'], 'readwrite', async (tx) => {
    const l = await read<Lease>(tx, 'ownership');
    if (l?.ownerId === token.ownerId && l.epoch === token.epoch)
      tx.objectStore('ownership').put({ ...l, expiresAtUtc: 0 }, 'main');
  });
}
