export const previewDatabase = 'my-farm-market-preview';
export const releaseDatabase = 'my-farm-market';
const stores = ['profiles', 'backups', 'ownership', 'reports', 'settings', 'diagnostics'] as const;
export type Store = (typeof stores)[number];
export function openDatabase(name: typeof previewDatabase | typeof releaseDatabase) {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open(name, 1);
    req.onupgradeneeded = () => {
      for (const store of stores)
        if (!req.result.objectStoreNames.contains(store)) req.result.createObjectStore(store);
    };
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(Error('DATABASE_BLOCKED'));
    req.onsuccess = () => {
      const db = req.result;
      db.onversionchange = () => db.close();
      resolve(db);
    };
  });
}

export function read<T>(tx: IDBTransaction, store: Store, key = 'main'): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    const req = tx.objectStore(store).get(key);
    const done = () => {
      req.onsuccess = req.onerror = null;
    };
    req.onsuccess = () => {
      done();
      resolve(req.result as T | undefined);
    };
    req.onerror = () => {
      done();
      reject(req.error);
    };
  });
}

// Only IDB requests may be awaited inside body. A put's success is provisional.
export function transact<T>(
  db: IDBDatabase,
  names: Store[],
  mode: IDBTransactionMode,
  body: (tx: IDBTransaction) => Promise<T>,
) {
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction(names, mode, { durability: 'strict' });
    let value: T, error: unknown;
    const done = () => {
      tx.oncomplete = tx.onabort = null;
    };
    tx.oncomplete = () => {
      done();
      resolve(value);
    };
    tx.onabort = () => {
      done();
      reject(error ?? tx.error ?? Error('SAVE_ABORTED'));
    };
    body(tx).then(
      (result) => {
        value = result;
      },
      (cause) => {
        error = cause;
        try {
          tx.abort();
        } catch {
          reject(cause);
        }
      },
    );
  });
}
export const backupKeys = [
  'last_good',
  'before_import',
  'before_migration',
  'before_business_expansion:grand_opening',
] as const;
export async function snapshot(db: IDBDatabase) {
  return transact(db, ['profiles', 'backups', 'settings', 'diagnostics'], 'readonly', async (tx) => {
    const [main, backups, settings, damaged] = await Promise.all([
      read<string>(tx, 'profiles'),
      Promise.all(backupKeys.map((k) => read<string>(tx, 'backups', k))),
      read<{ compact: boolean }>(tx, 'settings', 'device'),
      read<string>(tx, 'diagnostics', 'damaged'),
    ]);
    return { main, backups, compact: settings?.compact === true, damaged };
  });
}
