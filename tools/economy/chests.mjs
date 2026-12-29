// Reference transaction only. The publication boundary represents a single
// writer-fenced IDB commit. No runtime shop or UI depends on this module.
import { drawBelow, periodStream } from '../../src/core/rng.ts'
import { balance } from './render.mjs'

const rules = balance.seedChests
export const level = copies => copies === 0n ? 0 :
  1 + rules.duplicateThresholds.filter(n => copies > n).length

export function starterBook(seed) {
  return { copies: { [balance.starting.starterChest]: 1n }, cursor: periodStream(seed, 0n, 6),
    revision: 0, epoch: 1, spent: 0n, receipts: new Map() }
}

export function poolFor(eligible) {
  const rows = balance.crops.filter(c => eligible.has(c.id))
    .map(c => ({ id: c.id, weight: rules.weights[c.rarity] }))
  const total = rows.reduce((sum, row) => sum + row.weight, 0)
  if (!rows.length || !Number.isSafeInteger(total) || total <= 0) throw Error('EMPTY_POOL')
  return { rows, total }
}

export function pick(pool, roll) {
  for (const row of pool.rows) if ((roll -= row.weight) < 0) return row.id
  throw Error('INVALID_ROLL')
}

export function open(state, command, { abort = false, duplicateOnly = false } = {}) {
  const { id, count, revision, epoch, price } = command
  const prior = state.book.receipts.get(id)
  if (epoch !== state.book.epoch) throw Error('READ_ONLY')
  if (prior) {
    if (prior.count !== count || prior.price !== price) throw Error('ID_CONFLICT')
    return prior
  }
  if (revision !== state.book.revision) throw Error('STALE')
  if (count !== 1 && count !== 10) throw Error('COUNT')
  if (price !== BigInt(count === 1 ? rules.single : rules.ten)) throw Error('QUOTE')
  if (state.cash < price) throw Error('FUNDS')
  const pool = poolFor(state.eligible)
  const next = structuredClone(state.book)
  const rows = []
  for (let i = 0; i < count; i++) {
    const draw = drawBelow(next.cursor, pool.total)
    // A forced lower-bound adapter is for the adversity case only.
    const roll = duplicateOnly ? 0 : draw
    const crop = pick(pool, roll)
    const before = next.copies[crop] ?? 0n
    next.copies[crop] = before + 1n
    rows.push({ crop, roll, draw, first: !before, before, after: before + 1n,
      from: level(before), to: level(before + 1n), cursor: next.cursor.draws })
  }
  next.spent += price
  const receipt = { id, price, count, pool, rows, revision: ++next.revision }
  next.receipts.set(id, receipt)
  if (abort) throw Error('ABORT')
  Object.assign(state, { cash: state.cash - price, spent: state.spent + price, book: next })
  return receipt
}
