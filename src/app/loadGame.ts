import { importSave } from '../platform/saveTransfer';
import { type snapshot, backupKeys } from '../platform/save/database';
function inspect(raw: string | undefined) {
  if (raw === undefined) return {};
  try {
    return { state: importSave(raw) };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Lỗi dữ liệu' };
  }
}
export function loadGame(disk: Awaited<ReturnType<typeof snapshot>>) {
  const current = inspect(disk.main);
  const backups = disk.backups
    .flatMap((raw, i) => {
      const { state } = inspect(raw);
      return state && raw ? [{ state, raw, key: backupKeys[i]! }] : [];
    })
    .sort((a, b) => b.state.header.simulatedThroughUtc - a.state.header.simulatedThroughUtc);
  return {
    current,
    backups,
    recovery: !current.state && (disk.main !== undefined || disk.backups.some((v) => v !== undefined)),
    incompatible: current.error?.includes('mới hơn') === true,
  };
}
