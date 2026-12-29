import { sizes, stand } from '../../content/foundation';
import { getCrop } from '../../content/catalog';
import { ceilDiv } from '../../core/numeric';
import { workForDuration } from '../../core/time';
import type { Event, GameState, Sale } from '../state';
import type { Stack } from '../inventory';

export const serviceUnit = workForDuration(stand.rateDen * 1000);
export const receiptLimit = 16;
// Base owner-run demand and checkout have the same catalog rate.
export function serviceSpeed(efficiency: number) {
  const demand = stand.rateNum, checkout = stand.rateNum;
  return BigInt(efficiency) * BigInt(Math.min(demand,checkout));
}
export function multiplierFor(sample: Stack['sample']) {
  return sample ? sizes.find(r=>r[0]===sample.size)![4]*(sample.double?2:1)*(sample.golden?3:1) : 1;
}

// Settle in bulk per price lot. Only materialize the bounded receipt window,
// deriving exact crossing times without scheduling a tick for every shopper.
export function settle(s: GameState,start:number,end:number,speed:bigint,events:(Event|Sale)[]) {
  const initial=s.store.serviceQ;
  const credit=initial+BigInt(end-start)*speed;
  s.store.serviceQ=credit%serviceUnit;
  let capacity=credit/serviceUnit, served=0n;
  if(!capacity)return;
  for (const stack of s.inventory.stacks) {
    if (!capacity) break;
    if (stack.place !== 'store.shelf' || stack.owner!==s.store.id) continue;
    const qty = stack.qty < capacity ? stack.qty : capacity;
    const multiplier=multiplierFor(stack.sample);
    const unitPrice=BigInt(getCrop(stack.sku).salePrice)*BigInt(multiplier);
    const total=unitPrice*qty;
    stack.qty-=qty;
    capacity-=qty;
    s.wallet.coins+=total;
    s.wallet.lifetimeRetailRevenue+=total;
    const previous=s.stats.sold;
    s.stats.sold+=qty;
    const sales=s.store.sales??=[];
    const first=qty>receiptLimit?qty-BigInt(receiptLimit)+1n:1n;
    for(let i=first;i<=qty;i++){
      const id='retail:'+(previous+i);
      sales.push({
        type:'RetailSaleRecorded',eventId:id,sourceOperationId:id,
        occurredAtUtc:start+Number(ceilDiv((served+i)*serviceUnit-initial,speed)),
        targetId:s.store.id,sku:stack.sku,qty:1n,unitPrice,multiplier,total:unitPrice,period:'base'
      });
    }
    if(sales.length>receiptLimit)sales.splice(0,sales.length-receiptLimit);
    served+=qty;
    events.push({...sales.at(-1)!,qty,total});
  }
  if(served)s.inventory.stacks=s.inventory.stacks.filter(x=>x.qty>0n);
}
