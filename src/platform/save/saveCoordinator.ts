import { prepare, failure, type Command } from '../../sim/commands';
import { advanceTo, type Mode } from '../../sim/scheduler';
import type { GameState } from '../../sim/state';
import { acquire, owns, release, type Lease } from '../ownership';
import { exportSave, importSave, schemaVersion } from '../saveTransfer';
import { read, snapshot, transact } from './database';

export class SaveCoordinator {
  private token: Lease | undefined;
  private base: string | undefined;
  private committed: GameState | undefined;
  private lastFlush = 0;
  private legacySchema = false;
  private queue: Promise<unknown> = Promise.resolve();
  state: GameState | undefined;
  blocked = false;
  dirty = false;
  constructor(
    readonly db: IDBDatabase,
    private owner: string,
    private wall: () => number,
  ) {}
  get writer() {
    return !!this.token;
  }
  get epoch() {
    return String(this.token?.epoch ?? 0n);
  }
  get durable() {
    return this.base;
  }
  get lastSaved() {
    return this.committed?.header.simulatedThroughUtc;
  }
  // One queue covers timers, handoff, import, commands and exports.
  run<T>(job: () => Promise<T>): Promise<T> {
    const next = this.queue.then(job, job);
    this.queue = next.catch(() => undefined);
    return next;
  }
  async refresh() {
    const disk = await snapshot(this.db);
    this.base = disk.main;
    try {
      this.committed = this.base === undefined ? undefined : importSave(this.base);
      this.legacySchema = !!this.base && JSON.parse(this.base).schemaVersion < schemaVersion;
    } catch {
      this.committed = undefined;
      this.legacySchema = false;
    }
    this.state = structuredClone(this.committed);
    this.dirty = false;
    this.lastFlush = this.wall();
    return disk;
  }
  async heartbeat(claim: boolean) {
    if (!this.token && !claim) return false;
    const token = await acquire(this.db, this.owner, this.wall, this.token);
    const changed = token?.epoch !== this.token?.epoch;
    this.token = token;
    if (changed) await this.refresh();
    return changed;
  }
  async release() {
    if (this.token) await release(this.db, this.token);
    this.token = undefined;
  }
  private async persist(draft: GameState, replacing = false, backup?: GameState) {
    const token = this.token;
    if (!token) throw Error('READ_ONLY_TAB');

    let text: string;
    const expected = this.base;
    const revision = this.committed?.header.revision;
    const migrate = !replacing && (this.legacySchema || (!this.committed?.family && draft.family));
    try {
      text = exportSave(draft, this.wall());
      const before = backup && exportSave(backup, this.wall());
      this.token = await transact(
        this.db,
        ['profiles', 'backups', 'ownership', 'diagnostics', 'reports'],
        'readwrite',
        async (tx) => {
          const [owner, current] = await Promise.all([
            read<Lease>(tx, 'ownership'),
            read<string>(tx, 'profiles'),
          ]);
          // Exact bytes include the revision and save ID, even when replacing a corrupt profile.
          if (
            !owns(owner, token, this.wall()) ||
            current !== expected ||
            (!replacing && owner.savedRevision !== revision)
          )
            throw Error('READ_ONLY_TAB');
          if (current !== undefined) {
            if (this.committed) {
              const backups = tx.objectStore('backups');
              if (migrate) backups.put(current, 'before_migration');
              backups.put(current, replacing ? 'before_import' : 'last_good');
            } else tx.objectStore('diagnostics').put(current, 'damaged');
          }
          if (before) {
            const report = draft.world.completedExpansions.grand_opening!;
            tx.objectStore('backups').put(before, 'before_business_expansion:grand_opening');
            tx.objectStore('reports').put(report, report.reportId);
          }
          const next = {
            ...owner,
            savedRevision: draft.header.revision,
            epoch: owner.epoch + (replacing ? 1n : 0n),
          };
          tx.objectStore('profiles').put(text, 'main');
          tx.objectStore('ownership').put(next, 'main');
          return next;
        },
      );
    } catch (error) {
      this.state = structuredClone(this.committed);
      this.dirty = false;
      if (error instanceof Error && error.message === 'READ_ONLY_TAB') {
        this.token = undefined;
        await this.refresh();
      } else this.blocked = true;
      throw error;
    }
    this.base = text;
    this.legacySchema = false;
    this.committed = draft;
    this.state = structuredClone(draft);
    this.lastFlush = this.wall();
    this.dirty = false;
    this.blocked = false;
  }
  async replace(source: GameState, expected: string | undefined) {
    if (expected !== this.base || this.blocked) throw Error('STALE_STATE');
    const draft = structuredClone(source);
    const revision = this.committed?.header.revision ?? 0n;
    draft.header.revision = (draft.header.revision > revision ? draft.header.revision : revision) + 1n;
    advanceTo(draft, this.wall(), 'offline');
    await this.persist(draft, true);
  }
  async tick(now: number, mode: Mode, flush = false) {
    const s = this.state;
    if (!s || !this.writer || this.blocked) return;
    const sold = s.stats.sold;
    if (now > s.header.simulatedThroughUtc) {
      const draft = structuredClone(s);
      advanceTo(draft, now, mode);
      if (
        draft.stats.sold !== sold ||
        draft.operations?.changes !== s.operations?.changes ||
        draft.rush?.phase !== s.rush?.phase ||
        (s.press?.batch && !draft.press?.batch) ||
        (s.press?.pending && !draft.press?.pending)
      ) {
        draft.header.revision++;
        await this.persist(draft);
        return;
      }
      this.state = draft;
      this.dirty = true;
    }
    if (this.dirty && (flush || this.wall() - this.lastFlush >= 10000)) {
      const draft = structuredClone(this.state!);
      draft.header.revision++;
      await this.persist(draft);
    }
  }
  async dispatch(c: Command, now: number) {
    const s = this.state;
    if (!s) throw Error('NO_PROFILE');
    if (this.blocked) return failure(s, c.commandId, 'SAVE_FAILED');
    const r = prepare(s, c, now, this.writer, this.epoch);
    if (!r.ok) return r;
    if (!r.replayed) {
      try {
        await this.persist(r.state, false, r.backup);
      } catch {
        return failure(s, c.commandId, this.writer ? 'SAVE_FAILED' : 'READ_ONLY_TAB');
      }
    }
    return {
      ...structuredClone(r.receipt),
      revision: String(r.receipt.revision),
      ok: true as const,
      durability: 'committed' as const,
      replayed: r.replayed,
    };
  }
  async retry(now: number, mode: Mode, compact: boolean) {
    if (!this.blocked || !this.writer) return;
    if (this.committed) {
      const draft = structuredClone(this.committed);
      advanceTo(draft, now, mode);
      draft.header.revision++;
      await this.persist(draft);
    } else {
      await this.settings(compact);
      this.blocked = false;
    }
  }
  async settings(compact: boolean) {
    const token = this.token;
    await transact(this.db, ['settings', 'ownership'], 'readwrite', async (tx) => {
      if (!token || !owns(await read<Lease>(tx, 'ownership'), token, this.wall()))
        throw Error('READ_ONLY_TAB');
      tx.objectStore('settings').put({ compact }, 'device');
    });
  }
}
