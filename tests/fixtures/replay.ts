import { importSave } from '../../src/platform/saveTransfer';
import { advanceTo } from '../../src/sim/scheduler';
import { prepare } from '../../src/sim/commands';
import { plant, harvest, stock } from '../fixtures/foundation';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const { text, committed } = JSON.parse(readFileSync(0, 'utf8'));
const actual = importSave(committed);
let replay = importSave(text);
const timeline = [plant, harvest, stock];
assert.deepEqual(
  actual.receipts.map((r) => r.events[0]!.type),
  timeline.map((c) => c.type),
);
for (const [i, r] of actual.receipts.entries()) {
  const command = timeline[i]!;
  replay.header.revision = r.revision - 1n;
  const intent =
    command.type === 'StockShelf'
      ? { ...command, payload: { sku: 'carrot', qty: String(r.events[0]!.qty) } }
      : command;
  const result = prepare(
    replay,
    { ...intent, commandId: r.commandId, expectedRevision: String(replay.header.revision) },
    r.appliedAtUtc,
    true,
  );
  if (!result.ok) throw Error(result.code);
  replay = result.state;
}
advanceTo(replay, actual.header.simulatedThroughUtc, 'online');
replay.header.revision = actual.header.revision;
assert.deepEqual(replay, actual);
