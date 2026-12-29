import { eventCommands, type Event, type GameState } from '../state';

type EventCommand = (typeof eventCommands)[number];
const keys: Record<EventCommand, string> = {
  CallRush: 'sequence',
  CloseRush: 'sequence',
  SowMega: 'sequence',
  WaterMega: 'megaCycleId',
  FertilizeMega: 'megaCycleId',
  HarvestMega: 'megaCycleId',
  FeedMega: 'confirmed,megaCycleId,qty,sku,unitPrice',
  ResolveMega: 'choice,megaCycleId',
  SellDisplayedMega: 'confirmed,megaCycleId',
};

export function isEventCommand(type: Event['type']): type is EventCommand {
  return eventCommands.some((name) => name === type);
}

// Payloads are flat and ordered here so a transport can reorder properties
// without changing command identity. Reject unrelated fields before commit.
export function eventKey(type: EventCommand, payload: object) {
  const entries = Object.entries(payload).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  if (
    entries.map(([k]) => k).join(',') !== keys[type] ||
    entries.some(([k, v]) =>
      k === 'confirmed' ? typeof v !== 'boolean' : typeof v !== 'string' || !v.length || v.length > 4096,
    )
  )
    throw Error('INVALID_COMMAND');
  return JSON.stringify(entries);
}

// Reports remain durable until acknowledged. A new event cannot dismiss
// a harvest decision or spend the player's ticket behind that decision.
export function eventPriority(s: GameState) {
  if (s.mega?.cycle?.pending) return 'mega';
  if (s.rush?.phase === 'Summary') return 'rush';
  return 'none';
}

// A truck arrival is a notification, never an automatic camera request.
export function allowCamera(
  priority: ReturnType<typeof eventPriority>,
  request: 'player' | 'truck' | 'event',
) {
  return priority !== 'mega' && request === 'player';
}
