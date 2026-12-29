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
  assert.equal(expansion?.seconds,841,'This measured V3_REFERENCE_1S path must remain visible when pacing changes')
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
