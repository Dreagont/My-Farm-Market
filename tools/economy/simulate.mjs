import { level, open, starterBook } from './chests.mjs'
import { balance } from './render.mjs'

// Design-only, deterministic one-second reference controller. This is not the game
// simulation. It deliberately excludes random gains, demand-price events, UI travel,
// staff training, later routes and long-term offline scheduling.
const sum = values => [...values].reduce((a,b)=>a+b,0n)
const add = (map,k,q) => map[k]=(map[k]??0n)+q
const take = (map,k,q) => { if((map[k]??0n)<q) throw Error('Negative stock '+k); map[k]-=q }
const qsec = seconds => BigInt(seconds)*1000n*10000n
// Exact integer-root interpolation from the catalog, matching Master Plan §7.8.
// The controller only needs levels 1–10; this helper deliberately rejects levels
// outside the supplied anchor domain instead of inventing an endgame formula.
export function anchorValue(anchors, key, level) {
 if(!Number.isSafeInteger(level)||level<anchors[0].level||level>anchors.at(-1).level)throw Error('Level outside reference anchor domain')
 const exact=anchors.find(a=>a.level===level);if(exact)return BigInt(exact[key])
 const right=anchors.findIndex(a=>a.level>level),a=anchors[right-1],b=anchors[right]
 const n=BigInt(b.level-a.level),k=BigInt(level-a.level),value=BigInt(a[key])**(n-k)*BigInt(b[key])**k
 let low=0n,high=BigInt(b[key])
 while(low+1n<high){const middle=(low+high)/2n;if(middle**n>=value)high=middle;else low=middle}
 return high
}

export function runController({ seconds=3600, rush=true, automation=true, storageCapacity=400, pairedStoreLevelTarget=0, chestCount=0, seed=1, duplicateOnly=false, model=balance }={}) {
 if(!Number.isSafeInteger(pairedStoreLevelTarget)||pairedStoreLevelTarget<0||pairedStoreLevelTarget>9)throw Error('Reference paired store target must be 0–9')
 const levelYield=Array.from({length:10},(_,i)=>anchorValue(model.fieldAnchors,'yield',i+1))
 const pairedStoreCosts=Array.from({length:9},(_,i)=>2n*((anchorValue(model.fieldAnchors,'nextLevelCost',i+1)+1n)/2n))
 const crop = Object.fromEntries(model.crops.map(x=>[x.id,x]))
 const chicken = model.animals.find(x=>x.id==='chicken')
 const juicer = model.recipes.find(x=>x.machine==='juicer')
 const firstLandCost = BigInt(model.land.homePriceByOrdinal[1])
 const price = Object.fromEntries([...model.crops,...model.animals.map(a=>({...a,id:a.product})),...model.recipes].map(x=>[x.id,BigInt(x.salePrice)]))
 const s={t:0,work:0n,cash:0n,rp:0n,revenue:0n,spent:0n,retail:0n,exportCash:0n,retailUnits:0n,owned:1,tier:1,stage:'family',storeLevel:0,storeLevelSpend:0n,fields:[],inv:{},shelf:{},pending:{},produced:{},consumed:{},sold:{},gift:{},exported:{},protected:{},supplies:0n,cycles:0,tools:new Set(),flags:new Set(),milestones:[],snapshots:[],service:0n,rr:0,machine:null,egg:null,exportOrder:null,exportRemainder:0n,research:false,rushStart:null}
 s.book=starterBook([seed,2,3,4])
 s.eligible=new Set(['carrot'])
 const entered=new Map()
 const discover=(id,ready)=>{
  if(!ready)return
  if(!entered.has(id)){entered.set(id,s.retailUnits);s.eligible.add(id)}
  if(!s.book.copies[id]&&s.retailUnits-entered.get(id)>=BigInt(model.seedChests.discoveryPaidUnits)){
   s.book.copies[id]=1n;mark('discovery_'+id)
  }
 }
 const duration=id=>{
  const n=level(s.book.copies[id]??0n)
  if(!n)throw Error('Locked '+id)
  return qsec(crop[id].cycleSeconds)*BigInt(10000-(n-1)*model.seedChests.workReductionBpsPerLevel)/10000n*(s.tools.has('sprinkler')?9n:10n)/10n
 }
 const mark=(id,extra={})=>s.milestones.push({id,seconds:s.t,cash:s.cash.toString(),...extra})
 const pay=(amount,id)=>{const q=BigInt(amount);if(s.cash<q) return false;s.cash-=q;s.spent+=q;if(id)mark(id,{cost:q.toString()});return true}
 const occupied=()=>s.fields.length+(s.egg?1:0)
 const storageUsed=()=>sum(Object.values(s.inv))
 const capacity=()=>BigInt(model.storeTiers[s.tier-1].shelfCapacity)
 const free=(sku)=>{const held=sku==='apple'&&(s.flags.has('appleGift')&&!s.machine||s.machine)?3n:0n;return (s.inv[sku]??0n)>held?s.inv[sku]-held:0n}
 const field=id=>{
  s.fields.push({id:'field-'+s.fields.length,crop:id,level:1,due:s.work+duration(id),pending:0n,readyToStart:false})
  return true
 }
 field('carrot')
 const put=(sku,quantity)=>{const room=BigInt(storageCapacity)-storageUsed(),moved=quantity<room?quantity:room;if(moved>0n)add(s.inv,sku,moved);return quantity-moved}
 const output=(sku,quantity,source)=>{
  add(s.produced,sku,quantity)
  if(sku==='carrot'&&!s.flags.has('golden')&&s.owned>=2){add(s.protected,sku,1n);quantity--;s.flags.add('golden');mark('lucky_tutorial_preserved')}
  if(sku==='carrot'&&s.exportOrder&&!s.exportOrder.done){
   const raw=quantity*2500n+s.exportRemainder, want=raw/10000n, need=s.exportOrder.quota-s.exportOrder.cargo
   s.exportRemainder=raw%10000n;const moved=want<need?want:need;s.exportOrder.cargo+=moved;quantity-=moved
  }
  source.pending=put(sku,quantity)
 }
 const totalAvailable=(sku)=>(s.inv[sku]??0n)+(s.shelf[sku]??0n)
 const consumeAvailable=(sku,q)=>{const fromInv=(s.inv[sku]??0n)<q?(s.inv[sku]??0n):q;take(s.inv,sku,fromInv);if(q>fromInv)take(s.shelf,sku,q-fromInv);add(s.consumed,sku,q)}
 const purchaseLand=()=>{const cost=BigInt(model.land.homePriceByOrdinal[s.owned]);if(s.cash<cost+100n)return false;pay(cost,'land_'+(s.owned+1));s.owned++;return true}
 const tool=(id)=>{const t=model.automation.find(x=>x.id===id);if(s.tools.has(id)||s.cash<BigInt(t.price)+100n)return false;pay(t.price,id);s.tools.add(id);return true}
 const decide=()=>{
  if(s.owned===1&&s.cash>=firstLandCost&&s.retailUnits>=4n){pay(firstLandCost,'land_2');s.owned=2;field('carrot')}
  if(s.tier===1&&s.retailUnits>=8n&&s.cash>=BigInt(model.storeTiers[1].price)+50n){pay(model.storeTiers[1].price,'tier_2');s.tier=2}
  if(s.tier>=2&&s.owned>=2&&!s.flags.has('appleGift')){s.flags.add('appleGift');s.eligible.add('apple');s.book.copies.apple=(s.book.copies.apple??0n)+1n;add(s.inv,'apple',3n);add(s.gift,'apple',3n);mark('apple_gift')}
  if(s.tier>=2&&s.owned===2&&purchaseLand())field('apple')
  if(s.tier===2&&s.retailUnits>=20n&&s.cash>=BigInt(model.storeTiers[2].price)+50n){pay(model.storeTiers[2].price,'tier_3');s.tier=3}
  if(s.tier>=3&&!s.flags.has('restaurant')&&totalAvailable('carrot')>=8n){consumeAvailable('carrot',8n);s.supplies+=20n;s.flags.add('restaurant');mark('restaurant_delivery')}
  discover('potato',s.owned>=2)
  discover('tomato',s.tier>=2)
  discover('corn',s.tier>=3)
  discover('wheat',s.flags.has('restaurant'))
  discover('strawberry',(s.sold.apple??0n)>=5n)
  if(chestCount&&s.flags.has('restaurant')&&!s.book.receipts.size){
   const price=BigInt(chestCount===10?model.seedChests.ten:model.seedChests.single)
   if(s.cash>=price){
    open(s,{id:'trial',epoch:1,revision:0,count:chestCount,price},{duplicateOnly})
    mark('chest_'+chestCount,{cost:String(price)})
   }
  }
  if(s.flags.has('restaurant')&&!s.egg&&s.owned===3&&purchaseLand()){s.egg={due:null,pending:0n};mark('chicken_placed')}
  if(s.egg&&!s.machine&&s.cash>=BigInt(juicer.buildPrice)+100n){pay(juicer.buildPrice,'juicer');s.machine={due:null,pending:0n}}
  if(automation&&s.tier>=3&&s.machine){tool('sprinkler');if(s.cycles>=12&&s.tools.has('sprinkler'))tool('auto_planter');if(s.cycles>=30&&s.tools.has('auto_planter'))tool('harvester');if(Object.keys(s.sold).length>=3&&s.tools.has('harvester'))tool('auto_stocker')}
  if(s.machine&&s.owned<10&&(s.tools.has('harvester')||!automation)&&purchaseLand()){
   const choices=['tomato','corn','wheat','carrot','tomato','corn'];const id=choices[(s.owned-5)%choices.length];field(s.book.copies[id]?id:'carrot')
  }
  while(occupied()<s.owned&&s.owned>=5){if(!field('carrot'))break}
  // A legal alternative strategy buys both independent throughput branches.
  // These are real purchases: no free throughput, new balance constant, or timer
  // unlock is introduced. Tier 3 is a controller choice, not a new game gate.
  while(s.tier>=3&&s.storeLevel<pairedStoreLevelTarget&&s.cash>=pairedStoreCosts[s.storeLevel]+100n){
   const cost=pairedStoreCosts[s.storeLevel];pay(cost,'paired_store_level_'+(s.storeLevel+1));s.storeLevel++;s.storeLevelSpend+=cost
  }
  const e=model.expansions[0]
  if(s.stage==='family'&&s.tier===3&&s.owned>=e.ownedHomePlots&&s.retailUnits>=BigInt(e.retailUnits)&&Object.keys(s.sold).length>=e.soldSkuCount&&s.revenue>=BigInt(e.recognizedRevenue)&&s.cash>=BigInt(e.cost)){
   pay(e.cost,'grand_opening');s.stage='growing';s.tier=4
   // Any previously accumulated fractional service is carried as real rational
   // fraction when changing tier; this controller stores time-domain credit below.
  }
  if(s.stage==='growing'&&!s.exportOrder){
   const fields=BigInt(s.fields.filter(f=>f.crop==='carrot').length)
   const numerator=fields*BigInt(crop.carrot.baseYield)*qsec(180)*2500n
   const denominator=duration('carrot')*10000n
   const estimate=(numerator+denominator-1n)/denominator,quota=estimate<4n?4n:estimate>60n?60n:estimate
   s.exportOrder={quota,cargo:0n,done:false};mark('first_export_accepted',{quota:quota.toString()})
  }
  if(s.exportOrder&&!s.exportOrder.done&&s.exportOrder.cargo===s.exportOrder.quota){const q=s.exportOrder.quota,payout=q*BigInt(crop.carrot.salePrice)*BigInt(model.export.payoutBps)/10000n;add(s.exported,'carrot',q);s.exportOrder.cargo=0n;s.exportOrder.done=true;s.cash+=payout;s.revenue+=payout;s.exportCash+=payout;s.rp+=10n;mark('first_export_delivered')}
  if(s.rp>=10n&&!s.research){s.rp-=10n;s.research=true;mark('first_research')}
  if(rush&&s.rushStart===null&&s.t>=300&&s.tier>=3&&sum(Object.values(s.inv))+sum(Object.values(s.shelf))>0n){s.rushStart=s.t+30;mark('rush_announced')}
 }
 const restock=()=>{
  let room=capacity()-sum(Object.values(s.shelf));if(room<=0n)return
  const skus=Object.keys(s.inv).filter(k=>free(k)>0n).sort()
  while(room>0n&&skus.some(k=>free(k)>0n))for(const k of skus){if(room===0n)break;if(free(k)>0n){take(s.inv,k,1n);add(s.shelf,k,1n);room--}}
 }
 // Rational capacity in units/60,000 avoids changing a fractional credit's scale
 // across the initial 1/5, 1/4, 1/3 and 1/1 rate transitions.
 const sell=()=>{
  const t=model.storeTiers[s.tier-1],mult=s.rushStart!==null&&s.t>=s.rushStart&&s.t<s.rushStart+60?10n:1n
  // Demand and checkout each receive their own paid R(n)=F(n+1)/4.
  // They have equal levels in this strategy, so min(demand,checkout) uses one R.
  s.service+=60000n*BigInt(t.rateNum)*levelYield[s.storeLevel]*mult/(BigInt(t.rateDen)*4n)
  let units=s.service/60000n;s.service%=60000n
  while(units>0n){const skus=Object.keys(s.shelf).filter(k=>s.shelf[k]>0n).sort();if(!skus.length)break;const k=skus[s.rr%skus.length];s.rr++;take(s.shelf,k,1n);add(s.sold,k,1n);const p=s.research?price[k]*103n/100n:price[k];s.cash+=p;s.retail+=p;s.revenue+=p;s.retailUnits++;units--;if(!s.flags.has('firstSale')){s.flags.add('firstSale');mark('first_sale')}}
 }
 const assertConserved=()=>{
  if(s.cash!==s.retail+s.exportCash-s.spent)throw Error('Cash does not reconcile at '+s.t)
  const pending={};for(const f of s.fields)add(pending,f.crop,f.pending);if(s.egg)add(pending,'egg',s.egg.pending);if(s.machine)add(pending,'apple_juice',s.machine.pending)
  const keys=new Set([...Object.keys(s.produced),...Object.keys(s.gift)])
  for(const k of keys){const left=(s.produced[k]??0n)+(s.gift[k]??0n),right=(s.inv[k]??0n)+(s.shelf[k]??0n)+(pending[k]??0n)+(s.protected[k]??0n)+(s.sold[k]??0n)+(s.consumed[k]??0n)+(s.exported[k]??0n)+(k==='carrot'?(s.exportOrder?.cargo??0n):0n);if(left!==right)throw Error('Product does not reconcile '+k+' at '+s.t+': '+left+' / '+right)}
  if(storageUsed()>BigInt(storageCapacity)||sum(Object.values(s.shelf))>capacity())throw Error('Capacity exceeded')
 }
 for(s.t=1;s.t<=seconds;s.t++){
  s.work+=qsec(1)
  for(const f of s.fields){
   if(f.pending>0n)f.pending=put(f.crop,f.pending)
   if(f.pending===0n&&f.due!==null&&s.work>=f.due){s.cycles++;f.due=null;output(f.crop,BigInt(crop[f.crop].baseYield)*levelYield[f.level-1]/4n,f);f.readyToStart=true}
  }
  if(s.egg){if(s.egg.pending>0n)s.egg.pending=put('egg',s.egg.pending);if(s.egg.due!==null&&s.work>=s.egg.due){s.egg.due=null;output('egg',BigInt(chicken.baseYield),s.egg)}}
  if(s.machine){if(s.machine.pending>0n)s.machine.pending=put('apple_juice',s.machine.pending);if(s.machine.due!==null&&s.work>=s.machine.due){s.machine.due=null;output('apple_juice',1n,s.machine)}}
  decide()
  // The controller performs voluntary manual actions immediately. Tool purchases
  // are paid progression decisions, not a claim that an offline novice does this.
  for(const f of s.fields)if(f.readyToStart&&f.pending===0n){f.due=s.work+duration(f.crop);f.readyToStart=false}
  if(s.egg&&s.egg.due===null&&s.egg.pending===0n){const need=BigInt(chicken.feedQuantity);if(s.supplies<need&&pay(model.feed[chicken.feed]*chicken.feedQuantity))s.supplies+=need;if(s.supplies>=need){s.supplies-=need;s.egg.due=s.work+qsec(chicken.cycleSeconds)}}
  if(s.machine&&s.machine.due===null&&s.machine.pending===0n&&(s.inv.apple??0n)>=BigInt(juicer.inputs.apple)){const need=BigInt(juicer.inputs.apple);take(s.inv,'apple',need);add(s.consumed,'apple',need);s.machine.due=s.work+qsec(juicer.cycleSeconds)}
  restock();sell();assertConserved()
  if([60,300,600,900,1800,3600].includes(s.t))s.snapshots.push({seconds:s.t,cash:s.cash.toString(),revenue:s.revenue.toString(),spent:s.spent.toString(),retailUnits:s.retailUnits.toString(),owned:s.owned,tier:s.tier,stage:s.stage,pairedStoreLevel:s.storeLevel,stock:storageUsed().toString(),cycles:s.cycles,distinctSku:Object.keys(s.sold).length})
 }
 return {controller:'V3_REFERENCE_1S',chestCount,seed,duplicateOnly,seedCopies:s.book.copies,chestSpend:String(s.book.spent),chestResults:[...s.book.receipts.values()],seconds,rush,automation,storageCapacity,pairedStoreLevelTarget,milestones:s.milestones,snapshots:s.snapshots,final:{cash:s.cash.toString(),revenue:s.revenue.toString(),retail:s.retail.toString(),export:s.exportCash.toString(),spent:s.spent.toString(),owned:s.owned,tier:s.tier,stage:s.stage,pairedStoreLevel:s.storeLevel,pairedStoreLevelSpend:s.storeLevelSpend.toString(),cycles:s.cycles,produced:s.produced,gift:s.gift,consumed:s.consumed,sold:s.sold,exported:s.exported,protected:s.protected,inventory:s.inv,shelf:s.shelf,sourcePending:Object.fromEntries([...s.fields.map(f=>[f.id,{sku:f.crop,quantity:f.pending.toString()}]),...(s.egg?[['egg',{sku:'egg',quantity:s.egg.pending.toString()}]]:[]),...(s.machine?[['juicer',{sku:'apple_juice',quantity:s.machine.pending.toString()}]]:[])])},conservation:'cash and every product reconciled at all one-second boundaries'}
}

export const serialize = value => JSON.stringify(value,(_,v)=>typeof v==='bigint'?v.toString():v,2)+'\n'
