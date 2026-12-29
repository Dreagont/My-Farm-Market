import test from 'node:test'
import assert from 'node:assert/strict'
import { balance } from './render.mjs'
import { validateBalance } from './run.mjs'
import { anchorValue, runController } from './simulate.mjs'

test('ordinary supply funds expansion without windfall and exact ledger balances',()=>{
 const r=runController({seconds:5400,rush:false})
 const expand=r.milestones.find(x=>x.id==='grand_opening')
 assert.ok(expand,'A no-Rush active path should reach Grand Opening in the90-minute model horizon')
 assert.equal(expand.cost,balance.expansions[0].cost)
 assert.equal(r.final.cash,(BigInt(r.final.retail)+BigInt(r.final.export)-BigInt(r.final.spent)).toString())
 assert.equal(r.final.protected.carrot,1n)
 assert.equal(r.milestones.filter(x=>x.id==='grand_opening').length,1)
 assert.equal(r.milestones.filter(x=>x.id==='first_research').length,1)
})

test('before crops mature no sale or cash exists',()=>{
 const r=runController({seconds:14})
 assert.equal(r.final.cash,'0');assert.equal(r.final.retail,'0');assert.deepEqual(r.final.sold,{})
})

test('a congested warehouse preserves source output instead of deleting it',()=>{
 const small=runController({seconds:1800,storageCapacity:100}),normal=runController({seconds:1800})
 assert.ok(Object.values(small.final.sourcePending).some(x=>BigInt(x.quantity)>0n))
 assert.ok(small.final.cycles<normal.final.cycles)
 assert.ok(Object.values(small.final.inventory).reduce((a,b)=>a+b,0n)<=100n)
 assert.equal(small.conservation,'cash and every product reconciled at all one-second boundaries')
})

test('catalog rejects impossible topology, circular recipes and duplicate charges',()=>{
 for(const [change,pattern]of[
  [b=>b.stages[2].totalCapacity=36,/Conflicting plot/],
  [b=>b.expansions[0].route=1,/Circular first/],
  [b=>b.expansions[1].includesTier=7,/Ranch cannot/],
  [b=>b.expansions[0].costBreakdown.tier4='0',/breakdown/],
  [b=>b.storeTiers[3].price=8000,/double-charge/],
  [b=>b.recipes[0].inputs={apple_juice:1},/cycle/],
  [b=>b.recipes[0].inputs={missing_fruit:1},/Missing recipe input/],
  [b=>b.animals=b.animals.filter(a=>a.id!=='goat'),/Missing species goat/],
  [b=>b.offline.absenceDayCap=30,/Offline cap/]
 ]){const b=structuredClone(balance);change(b);assert.match(validateBalance(b).join('\n'),pattern)}
 assert.deepEqual(validateBalance(balance),[])
})

test('premium feeding has an honest whole-product tradeoff',()=>{
 const a=balance.animals.find(x=>x.id==='chicken'),b=balance.feed
 assert.equal(Math.floor(a.baseYield*b.premiumYieldBps/10000),2)
 assert.equal(Math.floor(a.baseYield*6*b.premiumYieldBps/10000),15)
 assert.equal(a.feedQuantity*6*b.feed_basic*(b.premiumInputMultiplier-1),30)
})

test('reference Store Levels use exact anchor interpolation and paid paired branches',()=>{
 assert.deepEqual(Array.from({length:10},(_,i)=>anchorValue(balance.fieldAnchors,'yield',i+1)),[4n,5n,7n,8n,10n,12n,14n,17n,21n,25n])
 assert.deepEqual(Array.from({length:10},(_,i)=>anchorValue(balance.fieldAnchors,'nextLevelCost',i+1)),[60n,86n,123n,176n,251n,359n,513n,734n,1049n,1500n])
 assert.throws(()=>runController({pairedStoreLevelTarget:10}),/target/)
})

test('adversarial catalog faults cannot create resources or impossible progression',()=>{
 for(const [change,pattern] of [
  [b=>b.stages[1].maps=['farm_home','farm_home'],/map identity/],
  [b=>b.crops[0].seedPrice=-10,/seed price/],
  [b=>b.recipes[0].inputs.apple=-3,/recipe input quantity/],
  [b=>b.animals[0].feedQuantity=0,/feed quantity/],
  [b=>b.animals[0].feed='missing_feed',/Unknown feed SKU/],
  [b=>b.land.homePriceByOrdinal[2]='-300',/home plot/],
  [b=>b.expansions[1].to='family',/reverse its transition/],
  [b=>b.storeTiers[3].includedCrew=0,/cannot staff/],
  [b=>b.storeTiers[4].unlock='tier >= 9',/Circular tier unlock/],
  [b=>b.expansions[0].storeTier=7,/circular first expansion/]
 ]){
  const b=structuredClone(balance);change(b)
  assert.match(validateBalance(b).join('\n'),pattern)
 }
 assert.deepEqual(validateBalance(balance),[])
})

test('legal early Store Levels expose an expansion path below the novice pacing target',()=>{
 for(const rush of [false,true]){
  const r=runController({seconds:1800,rush,pairedStoreLevelTarget:9})
  const expansion=r.milestones.find(x=>x.id==='grand_opening')
  const upgrades=r.milestones.filter(x=>x.id.startsWith('paired_store_level_'))
  // Independent published costs: two branches, each ceil(Cfield(n+1)/2).
  assert.deepEqual(upgrades.map(x=>x.cost),['60','86','124','176','252','360','514','734','1050'])
  assert.equal(r.final.pairedStoreLevelSpend,'3356')
  assert.equal(r.final.pairedStoreLevel,9)
  assert.equal(expansion?.seconds,787,'This measured V3_REFERENCE_1S path must remain visible when pacing changes')
  assert.equal(expansion.cost,'20000')
  assert.equal(r.final.cash,(BigInt(r.final.retail)+BigInt(r.final.export)-BigInt(r.final.spent)).toString())
  assert.equal(r.milestones.filter(x=>x.id==='grand_opening').length,1)
 }
})

// Included industrial restocking must sustain the published baseline without
// changing rates when the player dismisses a worker or triggering a hidden Rush boost.
test('catalog restockers sustain base retail using fixed tier productivity', async()=>{
 const {restockBaseRate}=await import('./render.mjs')
 const expected=['2/1','2/1','8/3','20/4','75/6','250/8']
 balance.storeTiers.filter(t=>t.tier>=4).forEach((t,i)=>{
  const rate=restockBaseRate(t),count=BigInt(t.includedCrew-t.checkoutLanes)
  assert.equal(rate.numerator+'/'+rate.denominator,expected[i])
  assert.ok(rate.numerator*count*BigInt(t.rateDen)>=BigInt(t.rateNum)*rate.denominator)
  assert.ok(rate.numerator*(count-1n)<rate.numerator*count)
 })
 for(const key of ['restockMinimumUnitsPerSecond','restockTierBasis','restockVerticalBranch','restockRushMultiplier']){
  const bad=structuredClone(balance);bad.employee[key]=null;assert.ok(validateBalance(bad).some(e=>e.includes('Restock')))
 }
})

import { level, open, pick, poolFor, starterBook } from './chests.mjs'

const quote={id:'batch',count:10,price:1080n,revision:0,epoch:1}
const trial=()=>({cash:1080n,spent:0n,eligible:new Set(['carrot','potato','apple']),book:starterBook([1,2,3,4])})

test('every interval pays exactly one real seed at its published weight',()=>{
 const pool=poolFor(new Set(balance.crops.map(c=>c.id)))
 const counts={}
 for(let i=0;i<pool.total;i++){
  const id=pick(pool,i)
  counts[id]=(counts[id]??0)+1
 }
 assert.equal(Object.keys(counts).length,17)
 for(const crop of balance.crops)assert.equal(counts[crop.id],balance.seedChests.weights[crop.rarity])
 assert.throws(()=>poolFor(new Set()),/EMPTY_POOL/)
 for(const mutate of [r=>r.weights.Secret=0,r=>r.ten=1,r=>r.productionCost=1,r=>r.discoveryPaidUnits=0,r=>r.duplicateThresholds.reverse()]){
  const b=structuredClone(balance);mutate(b.seedChests);assert.ok(validateBalance(b).length)
 }
})

test('one publication, ten ordered rewards, first vs duplicates, persisted cursor and replay',()=>{
 const s=trial(),before=structuredClone(s)
 for(const [change,pattern] of [[{price:120n},/QUOTE/],[{count:2},/COUNT/],[{revision:1},/STALE/],[{epoch:2},/READ_ONLY/]]){
  assert.throws(()=>open(s,{...quote,...change}),pattern)
  assert.deepEqual(s,before)
 }
 assert.throws(()=>open(s,quote,{abort:true}),/ABORT/)
 assert.deepEqual(s,before)
 const receipt=open(s,quote)
 assert.equal(receipt.rows.length,10)
 assert.ok(receipt.rows.some(x=>x.first))
 const check={carrot:1n}
 for(const row of receipt.rows){
  assert.equal(row.first,!check[row.crop])
  check[row.crop]=(check[row.crop]??0n)+1n
  assert.equal(row.after,check[row.crop])
 }
 assert.deepEqual(s.book.copies,check)
 assert.equal(s.book.cursor.draws,22n)
 assert.equal(s.cash,0n);assert.equal(s.spent,1080n)
 const reload=structuredClone(s)
 assert.deepEqual(open(reload,quote),receipt)
 assert.throws(()=>open(reload,{...quote,id:'racing'}),/STALE/)
 assert.throws(()=>open(reload,{...quote,id:'next',revision:1}),/FUNDS/)
 assert.throws(()=>open(reload,{...quote,count:1}),/ID_CONFLICT/)
 assert.deepEqual(reload,s)
 const singles=trial();singles.cash=1200n
 const rows=Array.from({length:10},(_,i)=>open(singles,{...quote,id:String(i),price:120n,count:1,revision:i}).rows[0])
 assert.deepEqual(rows,receipt.rows)
 assert.deepEqual(singles.book.cursor,s.book.cursor)
})

test('a thousand duplicate rolls cross several levels without blocking six paid types',()=>{
 const s=trial()
 s.cash=108000n
 for(let i=0;i<100;i++){
  const receipt=open(s,{...quote,id:String(i),revision:i},{duplicateOnly:true})
  if(!i)assert.deepEqual(receipt.rows.map(x=>x.to),[1,2,2,2,3,3,3,3,4,4])
 }
 assert.equal(s.cash,0n);assert.equal(s.book.copies.carrot,1001n);assert.equal(level(1001n),6)
 // Separate legal zero-start campaign, no synthetic stress funds.
 for(const chestCount of [0,10]){
  const result=runController({seconds:5400,rush:false,chestCount,duplicateOnly:true})
  assert.ok(result.milestones.some(x=>x.id==='grand_opening'))
  assert.ok(Object.keys(result.final.sold).filter(id=>result.final.sold[id]>0n).length>=6)
  assert.equal(result.chestSpend,chestCount?'1080':'0')
  for(const id of ['carrot','potato','tomato','apple','corn','wheat'])assert.ok(result.seedCopies[id]>0n)
 }
})

test('zero-start retail witness funds 1000 duplicates, then earns both SKU predicates',()=>{
 const s={cash:0n,spent:0n,book:starterBook([1,2,3,4]),eligible:new Set(['carrot'])}
 const sold=new Map(),discovery=new Map()
 let units=0,earned=0n
 function qualify(id){s.eligible.add(id);discovery.set(id,units+balance.seedChests.discoveryPaidUnits)}
 // Serial ordinary cycles. Wait for every unit to clear T1 or better before
 // replanting. This witness measures feasibility only, with no time claim.
 function cycle(id,protect=0){
  assert.ok(s.book.copies[id]>0n)
  const c=balance.crops.find(x=>x.id===id)
  const qty=c.baseYield-protect
  const pay=BigInt(qty*c.salePrice)
  s.cash+=pay;earned+=pay;units+=qty;sold.set(id,(sold.get(id)??0)+qty)
  for(const [crop,at] of discovery)if(units>=at&&!s.book.copies[crop])s.book.copies[crop]=1n
 }
 function buy(price,min){
  while(s.cash<BigInt(price)||units<min)cycle('carrot')
  s.cash-=BigInt(price);s.spent+=BigInt(price)
 }
 for(let i=0;i<100;i++){
  while(s.cash<quote.price)cycle('carrot')
  open(s,{...quote,id:String(i),revision:i},{duplicateOnly:true})
 }
 assert.equal(s.cash,0n)
 assert.equal(s.book.copies.carrot,1001n)
 buy(balance.land.homePriceByOrdinal[1],4);qualify('potato');cycle('carrot',1)
 buy(balance.storeTiers[1].price,8);qualify('tomato');qualify('apple')
 s.book.copies.apple=1n
 buy(balance.storeTiers[2].price,20);qualify('corn')
 // Two full carrot harvests go to the restaurant, never the sales ledger.
 assert.equal(2*balance.crops[0].baseYield,8);qualify('wheat')
 for(let i=0;i<3;i++)cycle('carrot')
 for(const id of ['potato','tomato','apple','corn','wheat'])cycle(id)
 assert.equal(sold.size,6)
 for(const e of balance.expansions)assert.ok(sold.size>=e.soldSkuCount)
 assert.equal(s.cash+s.spent,earned)
})
