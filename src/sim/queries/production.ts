import { marketBays } from '../../content/stores';
import { services } from '../business/previewExpansion';
import { balance } from '../../content/catalog';
import { recipeFor, recipes } from '../../content/recipes';
import { familyBays } from '../../content/slices/familySlice';
import { animal, feedQuote, species } from '../animals';
import { cargo, initial, offered, paidTypes, siteOf, unlocked } from '../automation/orders';
import { materials, ordinary } from '../factory/allocation';
import { harvestCycles, levelStats, price, tickHour } from '../production';
import type { GameState } from '../state';
import { throughput } from './throughput';
import { bottleneck } from './bottleneck';
import { juiceOwner } from '../shops/truck';

export function production(s: GameState) {
  const o = s.operations ?? initial(s),
    home = s.world.maps.farm_home!;
  const units = o.units.map((u) => {
    const site = siteOf(s, u);
    const a = animal(u.kind),
      r = recipeFor(u.kind);
    const supply = a ? feedQuote(s, u, u.repeat) : undefined;
    const input = r ? materials(s, u) : undefined;
    const available = !!(supply?.quantity ?? input?.quantity);
    const source = (a ?? r)!;
    const pending = s.inventory.stacks.find((i) => i.owner === u.pending)?.qty ?? 0n;
    return {
      ...structuredClone(u),
      site,
      pen: !!a,
      product: a?.product ?? r!.id,
      input: a?.feed ?? r!.input,
      state: pending ? 'Blocked' : u.batch ? 'Running' : !u.enabled ? 'Off' : !available ? 'Starved' : 'Idle',
      available,
      pendingQty: pending,
      supply,
      materials: input,
      max: levelStats(u.level).capacity,
      amount: input ? r!.amount : supply!.per,
      manual: a ? feedQuote(s, u, false).quantity : input!.quantity,
      price: price(u, source.buildPrice, false),
      habitatPrice: price(u, source.buildPrice, true),
      seconds: source.cycleSeconds,
    };
  });
  const hint = bottleneck(s);
  return {
    units,
    offered: offered(s),
    carrots: ordinary(s, 'carrot')?.qty ?? 0n,
    contributed: cargo(s)?.qty ?? 0n,
    appleReserve: ordinary(s, 'apple', juiceOwner)?.qty ?? 0n,
    kit: o.kit,
    delivered: o.delivered,
    saveCarrots: o.saveCarrots,
    tools: balance.automation
      .filter((t) => !['drone', 'farm_manager'].includes(t.id))
      .map((t) => ({ ...t, owned: o.tools.includes(t.id), unlocked: unlocked(s, t.id) })),
    choices: [...species, ...recipes].map((row) => {
      const pen = 'product' in row,
        kind = pen ? row.id : row.machine;
      return {
        kind,
        pen,
        product: pen ? row.product : row.id,
        seconds: row.cycleSeconds,
        input: pen ? row.feed : row.input,
        amount: pen ? BigInt(row.feedQuantity) : row.amount,
        output: pen ? row.baseYield : 1,
        cost: kind === 'chicken' && o.kit ? 0n : BigInt(row.buildPrice),
        unlocked: unlocked(s, kind),
      };
    }),
    plots: home.ownedPlotIds.filter((p) => !home.placements[p]),
    bays: (s.store.market ? marketBays : familyBays).filter((k) => !services(s)[k]),
    fields: structuredClone(o.fields),
    priority: [...o.priority],
    minimum: { ...o.minimum },
    bulk: structuredClone(o.bulk),
    cycles: harvestCycles(s),
    paid: paidTypes(s),
    stock: o.stock,
    autoBuy: s.automation.autoBuyFeed,
    budget: { ...o.budget, spent: tickHour(s) === o.budget.hour ? o.budget.spent : 0n },
    supplies: { ...s.family?.supplies },
    period: s.operations?.since,
    throughput: throughput(s),
    hint:
      !o.hint || hint?.target === o.hint || o.units.some((u) => u.id === hint?.target && u.pending)
        ? hint
        : undefined,
    changes: o.changes,
  };
}
