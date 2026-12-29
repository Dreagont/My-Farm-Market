import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { balance, renderBalance } from './render.mjs'
import { runController, serialize } from './simulate.mjs'

const root=fileURLToPath(new URL('../../',import.meta.url))
const table=(h,rows)=>['| '+h.join(' | ')+' |','| '+h.map(()=> '---').join(' | ')+' |',...rows.map(r=>'| '+r.join(' | ')+' |')].join('\n')
const stamp=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0')

export function validateBalance(b) {
 const errors=[]
 const check=(condition,message)=>{if(!condition)errors.push(message)}
 const integer=(value,allowZero=false)=>Number.isSafeInteger(value)&&(allowZero?value>=0:value>0)
 const whole=(value,label,allowZero=false)=>{
  const valid=typeof value==='string'?/^(0|[1-9]\d*)$/.test(value):integer(value,true)
  if(!valid){errors.push('Invalid whole amount '+label);return null}
  const n=BigInt(value)
  if(!allowZero&&n===0n){errors.push('Non-positive amount '+label);return null}
  return n
 }
 const array=(value,label)=>{if(!Array.isArray(value)){errors.push('Missing catalog array '+label);return []}return value}
 const unique=(rows,key,label)=>check(rows.length===new Set(rows.map(x=>x[key])).size,'Duplicate '+label)
 if(!b||typeof b!=='object')return ['Balance catalog must be an object']
 check(b.balanceVersion==='WEB_BALANCE_V3','Wrong balance version')
 check(b.starting?.ownedProductionPlots===1&&b.starting?.cash==='0'&&b.starting?.employees===0,'Invalid starting business')
 check(b.starting?.starterChest==='carrot'&&!('autoBuySeeds' in b.starting)&&!('initialCarrotGrants' in b.starting)&&b.starting?.storeTier===1,'Invalid starting entitlement/tier')
 whole(b.starting?.storageCapacity,'starting storage capacity')
 const r=b.seedChests
 check(b.contentVersion==='3.1.1' && r?.revision==='orchard-1','Wrong content revision')
 check(r?.single===120&&r?.ten===1080&&r?.productionCost===0&&r?.discoveryPaidUnits===12,'Invalid chest price or deterministic path')
 check(JSON.stringify(r?.duplicateThresholds)==='[2,5,9,15,24]'&&r.workReductionBpsPerLevel===400,'Invalid duplicate levels')
 check(JSON.stringify(Object.values(r?.weights??{}))==='[100,60,30,15,6,3,1]','Invalid odds')
 const stages=array(b.stages,'stages'),crops=array(b.crops,'crops'),animals=array(b.animals,'animals'),recipes=array(b.recipes,'recipes'),tiers=array(b.storeTiers,'storeTiers'),expansions=array(b.expansions,'expansions')
 check(stages.length===3,'Three business stages required')
 const expectedStages=[['family',12,0,12,['farm_home'],[1,3]],['growing',36,0,36,['farm_home','market'],[4,6]],['empire',36,36,72,['farm_home','market','ranch'],[6,9]]]
 stages.forEach((stage,i)=>{
  const expected=expectedStages[i]
  check(Boolean(expected)&&stage.id===expected[0]&&stage.homeCapacity===expected[1]&&stage.ranchCapacity===expected[2]&&stage.totalCapacity===expected[3]&&JSON.stringify(stage.maps)===JSON.stringify(expected[4]),'Conflicting plot/map capacity or map identity '+stage.id)
  check(Boolean(expected)&&JSON.stringify(stage.storeTiers)===JSON.stringify(expected[5]),'Invalid stage tier range '+stage.id)
 })
 const cropIds=['carrot','potato','tomato','corn','strawberry','wheat','watermelon','pumpkin','apple','pineapple','grape','mango','dragon_fruit','star_fruit','moon_melon','sunflower_king','galaxy_fruit']
 check(crops.length===17,'17 crops required')
 for(const id of cropIds)check(crops.some(c=>c.id===id),'Missing crop '+id)
 check(animals.length===7,'7 animal species required')
 for(const id of ['chicken','cow','bee','sheep','duck','goat','pig'])check(animals.some(a=>a.id===id),'Missing species '+id)
 check(animals.some(a=>a.id==='pig'&&a.product==='truffle'),'Pig must have declared product')
 const ids=[...crops.map(c=>c.id),...animals.map(a=>a.product),...recipes.map(r=>r.id)]
 check(ids.length===new Set(ids).size,'Duplicate product ID')
 for(const item of [...crops,...animals,...recipes]){
  check(integer(item.cycleSeconds)&&integer(item.salePrice),'Invalid cycle/price '+item.id)
  check(typeof item.unlock==='string'&&item.unlock.length>0,'Missing unlock '+item.id)
 }
 for(const crop of crops){check(integer(crop.baseYield),'Invalid crop yield '+crop.id);check(!('seedPrice' in crop),'Obsolete seed price '+crop.id);check(integer(b.seedChests?.weights?.[crop.rarity]),'Invalid seed weight '+crop.id)}
 for(const animal of animals){
  check(integer(animal.baseYield)&&integer(animal.feedQuantity),'Invalid animal yield/feed quantity '+animal.id)
  check(['feed_basic','feed_flower'].includes(animal.feed),'Unknown feed SKU '+animal.feed)
  whole(b.feed?.[animal.feed],'feed price '+animal.feed)
  whole(animal.buildPrice,'animal build price '+animal.id)
 }
 check(b.animalVariant?.id==='golden_hen'&&b.animalVariant?.species==='chicken'&&b.animalVariant?.product==='egg'&&b.animalVariant?.upgradePriceBasis==='chicken','Missing/invalid Golden Hen variant')
 check(b.feed?.premiumInputMultiplier===2&&b.feed?.premiumYieldBps===12500&&b.feed?.habitatMaximumLevel===3&&b.feed?.habitatYieldBpsPerLevel===500,'Feed/habitat contract drift')
 check(recipes.length===6,'Six processors required');unique(recipes,'machine','processor ID')
 for(const recipe of recipes){
  whole(recipe.buildPrice,'processor build price '+recipe.machine)
  check(recipe.inputs&&Object.keys(recipe.inputs).length>0,'Missing recipe inputs '+recipe.id)
  for(const [id,quantity] of Object.entries(recipe.inputs??{}))check(integer(quantity),'Invalid recipe input quantity '+recipe.id+'/'+id)
 }
 const graph=new Map(recipes.map(r=>[r.id,Object.keys(r.inputs??{})])),known=new Set(ids),done=new Set(),visiting=new Set()
 const visit=id=>{if(done.has(id))return;if(visiting.has(id)){errors.push('Recipe dependency cycle '+id);return}visiting.add(id);for(const dep of graph.get(id)??[]){check(known.has(dep),'Missing recipe input '+dep);if(graph.has(dep))visit(dep)}visiting.delete(id);done.add(id)}
 for(const id of graph.keys())visit(id)
 check(b.employee?.restockMinimumUnitsPerSecond===2&&b.employee?.restockTierBasis==='catalogIncludedCrewMinusCheckoutLanes'&&b.employee?.restockVerticalBranch==='checkout'&&b.employee?.restockRushMultiplier===1,'Restock tier/headcount/vertical/Rush contract drift')
 check(tiers.length===9,'Nine tiers required');unique(tiers,'id','store tier ID')
 for(const [i,tier] of tiers.entries()){
  check(tier.tier===i+1,'Tier sequence invalid')
  check(tier.stage===(i<3?'family':i<6?'growing':'empire'),'Wrong business stage for tier '+tier.tier)
  check(integer(tier.shelfCapacity)&&integer(tier.rateNum)&&integer(tier.rateDen)&&integer(tier.shelfFixtures)&&integer(tier.checkoutLanes),'Invalid retail capacity')
  check(integer(tier.employeeCapacity,true)&&integer(tier.includedCrew,true)&&tier.includedCrew<=tier.employeeCapacity,'Crew exceeds slots or invalid crew count')
  check(i<3?tier.includedCrew===0:tier.includedCrew>=tier.checkoutLanes+1,'Included crew cannot staff promised checkout/restocking '+tier.tier)
  check(Array.isArray(tier.footprint)&&tier.footprint.length===2&&tier.footprint.every(n=>integer(n)),'Invalid store footprint '+tier.tier)
  whole(tier.price,'tier price '+tier.tier,i===0)
  if(i)check(tier.shelfCapacity>tiers[i-1].shelfCapacity,'Non-growing shelf capacity')
  check(typeof tier.unlock==='string'&&tier.unlock.length>0,'Missing tier unlock '+tier.tier)
  for(const match of String(tier.unlock).matchAll(/tier\s*>=\s*(\d+)/g))check(Number(match[1])<tier.tier,'Circular tier unlock '+tier.tier)
 }
 check(expansions.length===2,'Two expansions required');unique(expansions,'id','expansion ID')
 for(const expansion of expansions){
  const cost=whole(expansion.cost,'expansion cost '+expansion.id)
  const parts=Object.values(expansion.costBreakdown??{}).map((v,i)=>whole(v,'expansion component '+expansion.id+'/'+i))
  check(parts.length>0&&parts.every(p=>p!==null)&&cost!==null&&cost===parts.reduce((a,p)=>a+(p??0n),0n),'Expansion breakdown mismatch '+expansion.id)
  check(integer(expansion.ownedHomePlots)&&expansion.ownedHomePlots<=(expansion.from==='family'?12:36),'Impossible land gate '+expansion.id)
  check(expansion.from!=='family'||expansion.route===0,'Circular first expansion export gate')
  check(integer(expansion.soldSkuCount),'Invalid expansion diversity gate '+expansion.id)
  whole(expansion.recognizedRevenue,'recognized revenue gate '+expansion.id)
  whole(expansion.retailUnits,'retail units gate '+expansion.id,true)
 }
 const opening=expansions[0],ranch=expansions[1]
 check(opening?.id==='grand_opening'&&opening?.from==='family'&&opening?.to==='growing'&&opening?.storeTier===3,'Invalid or circular first expansion transition/tier')
 check(opening?.includesTier===4&&String(opening?.cost)===String(tiers[3]?.price),'Tier4 double-charge/inclusion mismatch')
 check(ranch?.id==='great_ranch'&&ranch?.from==='growing'&&ranch?.to==='empire'&&ranch?.includesTier===null&&ranch?.storeTier===6&&ranch?.route===3,'Ranch cannot require or grant Tier7/route4 or reverse its transition')
 const homePrices=array(b.land?.homePriceByOrdinal,'home land prices'),ranchPrices=array(b.land?.ranchPriceByOrdinal,'ranch land prices')
 check(homePrices.length===36&&ranchPrices.length===36,'Each full farm requires36 land ordinals')
 homePrices.forEach((p,i)=>whole(p,'home plot '+(i+1),i===0));ranchPrices.forEach((p,i)=>whole(p,'ranch plot '+(i+1),i<6))
 check(homePrices[0]==='0'&&ranchPrices.slice(0,6).every(p=>p==='0'),'Initial land grant must have zero repurchase price')
 check(b.land?.ranchExpansionMinimumGrant===6,'Incorrect ranch starting grant')
 const anchors=array(b.fieldAnchors,'field anchors')
 for(const [i,anchor] of anchors.entries()){
  const yieldAmount=whole(anchor.yield,'field anchor yield '+anchor.level),cost=whole(anchor.nextLevelCost,'field anchor cost '+anchor.level)
  check(integer(anchor.level)&&(i===0?anchor.level===1:anchor.level>anchors[i-1].level),'Invalid field anchor level')
  if(i&&yieldAmount!==null&&cost!==null){const previousYield=whole(anchors[i-1].yield,'previous field yield'),previousCost=whole(anchors[i-1].nextLevelCost,'previous field cost');check(previousYield!==null&&previousCost!==null&&yieldAmount>previousYield&&cost>previousCost,'Non-growing field anchor')}
 }
 check(anchors.some(a=>a.level===10),'Missing early Store-Level anchor')
 check(b.offline?.absenceDayCap===null&&b.offline?.oneGlobalWorkClock,'Offline cap or per-map clock forbidden')
 check(b.offline?.baseEfficiencyBps===7000&&b.offline?.maximumEfficiencyBps===9000,'Offline efficiency drift')
 const routes=array(b.export?.routeQ,'export routes');check(routes.length===10,'Ten routes required')
 routes.forEach((q,i)=>whole(q,'route quota '+(i+1)))
 return errors
}

export function reports() {
 const scenarios=[['balanced',{}],['single',{chestCount:1}],['ten',{chestCount:10}],['ten_duplicates',{chestCount:10,duplicateOnly:true}],['without_rush',{rush:false}],['small_warehouse',{storageCapacity:100}],['active_manual_no_tool_purchase',{automation:false}],['paired_store_levels',{pairedStoreLevelTarget:9}],['paired_store_levels_without_rush',{pairedStoreLevelTarget:9,rush:false}]].map(([id,options])=>({id,...runController({seconds:5400,...options})}))
 const main=scenarios[0]
 const sample=Array.from({length:64},(_,i)=>{
  const s=runController({seconds:1800,chestCount:10,seed:i+1})
  return {seed:i+1,...s.snapshots.at(-1),carrotCopies:s.seedCopies.carrot}
 })
 const mean=k=>(sample.reduce((n,x)=>n+Number(x[k]),0)/sample.length).toFixed(2)
 const optimized=stamp(scenarios.at(-1).milestones.find(x=>x.id==='grand_opening').seconds)
 const md=`# Economy model report — WEB_BALANCE_V3

<!-- Generated by tools/economy/run.mjs from web-balance-v3.json and the reference controller. -->

**Evidence class: deterministic design model, not production gameplay and not human playtesting.** Run \`node tools/economy/run.mjs model\`; [raw results](economy-model-results.json) include every purchase/milestone and full product/cash ledgers. The balance source is [web-balance-v3.json](web-balance-v3.json).

## Scope and reproducibility

Controller V3_REFERENCE_1S advances a declared1-second grid for90minutes. Prices/land/crop/feed/tier/expansion values load from the JSON. It starts with0cash,1crop plot and a permanent free starter Carrot chest. It purchases feed, consumes the8-carrot restaurant order, protects the one Golden tutorial carrot, processes real apple inputs, handles400-capacity storage/pending outputs and finite shelf/service capacity, and tests all Grand Opening gates before paying20,000. It models the first accepted export and one10RP research choice.

Actions are immediate, deliberate active play; owned automation is purchased but this controller does not model clicking travel or human decision latency. Non-tutorial Lucky outcomes are forced ordinary, no mutation/demand price bonus/Mega sale or daily cash reward occurs. This is a declared analytical scenario, not a patch to the eventual game RNG. A single optional tutorial Rush is requested after300s when eligible, with30s warning and60s duration; this controller strategy time is not a game unlock timer. Grand Opening's separate Rush entitlement is not activated by this controller.

The baseline buys no Store Levels. Two adversarial scenarios buy nine levels of both customer flow and checkout as soon as the normal purchase order leaves enough money after Tier 3. The published exact Cfield interpolation determines both real debits; the published rational R(n)=F(n+1)/4 determines capacity. No catalog price, gate, crop yield, planting/feed cost or expansion fee changes between scenarios. Manual restocking remains a declared player action, not an unearned staff service.

Work/service/product arithmetic uses integer quantities and preserved service/allocation remainders. Every simulated second reconciles cash and every SKU across created/gifted/consumed/sold/exported/protected/inventory/shelf/source-pending/contract locations. A source with pending output cannot start its next batch. The1-second controller can delay a13.5-second watered crop to the next boundary; it is **not** the exact event-boundary runtime oracle. It does not certify off-map/RNG/offline parity, IDB transactions, employee assignment, all crop gates, later routes, Stage3 pacing, rendering, FPS, or retention.

## First hour, balanced controller

${table(['Time','Cash','Recognized revenue','Spend','Retail units','Owned plots','Tier/stage','Warehouse used','Distinct retail SKUs'],main.snapshots.map(x=>[stamp(x.seconds),x.cash,x.revenue,x.spent,x.retailUnits,x.owned,x.tier+'/'+x.stage,x.stock,x.distinctSku]))}

${table(['Observed model milestone','Time','Cash after action'],main.milestones.filter(x=>['first_sale','tier_2','tier_3','juicer','harvester','land_10','grand_opening','first_export_delivered','first_research'].includes(x.id)).map(x=>[x.id,stamp(x.seconds),x.cash]))}

## Chest decisions at 30 minutes · orchard-1

All start with the free carrot chest. A missing eligible type gets one guaranteed chest after 12 additional paid retail units. The shared apple tutorial chest arrives at Tier 2 with two plots. Optional buyers take the first affordable order after the restaurant hand-in before further discretionary purchases each tick. Seed words [1,2,3,4], dedicated tag 6, catalog order, draws with replacement. The duplicate stress adapter maps each result to carrot while retaining the original draws in the report.

${table(['Policy','Order at','Chest spend','Cash','Recognized','Harvest cycles','Paid types'],scenarios.slice(0,4).map(s=>{
 const x=s.snapshots[4],order=s.milestones.find(m=>m.id.startsWith('chest_'))
 return [s.id,order?stamp(order.seconds):'None',s.chestSpend,x.cash,x.revenue,x.cycles,x.distinctSku]
}))}

The ten policy across first seed words 1–64 averages ${mean('cash')} cash, ${mean('revenue')} revenue, ${mean('cycles')} cycles and ${mean('carrotCopies')} total carrot copies at 30 minutes. These are sample means for this policy. Raw rows accompany the ledgers. Crop mix and storage blockage can make faster growth less profitable. Compare 120 for one with 1,080 for ten (120 saved), versus 150 for land or 400 for Planter. A single costs three ordinary carrot sales. Ten cost 27, or at least 135 seconds of saturated T1 service. One 15-second field already exceeds T1 sell-through. At 24 duplicates its 12-second cycle supplies 20/min, enough for T3 at base rates. Additional yield would exacerbate warehouse blockage. Keep yield unchanged and the growth bonus bounded. Charge zero for repeat sowing so an unlucky buyer can always restart.

## Sensitivity, same90-minute horizon

${table(['Scenario','Grand Opening','First export','Final cash','Total actual revenue','Reconciliation'],scenarios.map(s=>[s.id,s.milestones.find(x=>x.id==='grand_opening')?stamp(s.milestones.find(x=>x.id==='grand_opening').seconds):'Not reached',s.milestones.find(x=>x.id==='first_export_delivered')?stamp(s.milestones.find(x=>x.id==='first_export_delivered').seconds):'Not reached',s.final.cash,s.final.revenue,'Exact at every modeled boundary']))}

The small warehouse case exposes upstream blockage rather than giving the player hypothetical sales. The manual controller excludes tool purchases, remains actively operated, and must never be presented as a sustainable offline strategy. Compare both cost and throughput before concluding that a tool changes profit. Simulated differences establish a feasible path under the listed assumptions, not a claim about median player time.

## Adversarial Store-Level strategy

The nine paired purchases cost 60, 86, 124, 176, 252, 360, 514, 734 and 1,050 coins: 3,356 total, recorded in spending. At branch level 9, F(10)=25, so both demand and checkout receive 25/4 throughput. A Tier 3 store therefore offers 25/12 units/s before checking stock, versus its base 1/3. One paid branch alone would still be bounded by the other; the scenario purchases both.

${table(['Scenario','Grand Opening','Paid paired Store Levels','Store-Level spend'],scenarios.filter(s=>s.pairedStoreLevelTarget>0).map(s=>[s.id,stamp(s.milestones.find(x=>x.id==='grand_opening').seconds),s.final.pairedStoreLevel,s.final.pairedStoreLevelSpend]))}

This legal strategy reaches Grand Opening in ${optimized} with or without Rush in V3_REFERENCE_1S. The earlier 45–90-minute estimate describes the slower novice/reference path, not a robust progression floor. Cheap existing Store Levels are a meaningful early decision that the original baseline omitted. The wider target is not calibrated, and the report does not justify increasing prices or adding gates to force players to wait. Further review must compare store investment, field levels, crop mix and realistic action delays before claiming an expected completion-time distribution.

## Physical capacity comparison at unchanged level1

| Portfolio | Raw products/minute | Gross base supply value/minute | Feed operating cost/minute | Retail base capacity/minute |
|---|---:|---:|---:|---:|
|12carrot fields, Tier3|192|7,680|0|20|
|18carrot+18cow, Tier6|324|20,520|180|480|
|36carrot+36cow, Tier7|648|41,040|360|1,200|

These rows assume every source has feed and permanent planting rights and no production blockage; raw value is **not** realized revenue. They isolate the capacity change and show that bigger land can worsen a retail bottleneck. Crop choice, real export allocation, processors and vertical upgrades must be evaluated as a network. No blanket2× cost multiplier follows from doubling land.

## Remaining validation

Grand Opening's 45–90-minute novice target is uncalibrated: the baseline paths are near that range, while a legal optimized strategy reaches ${optimized}. There is no enforced minimum duration. Great Ranch8–16hours, late-tier timing, maximum-scale offline processing and employee throughput need the future production simulator and actual game sessions. Human tests must include delayed decisions, missed Rush, Store-Level/field-level investment, alternative crop layouts, animals-heavy mixed farms, empty budgets and cancel/reload paths. Never call this report a retention study or a completed gameplay test.
`
 return {scenarios,md,json:serialize({balanceVersion:balance.balanceVersion,contentVersion:balance.contentVersion,evidence:'design-model-not-playtest',sample,scenarios})}
}

export function run(mode='check') {
 const errors=validateBalance(balance);if(errors.length)throw Error(errors.join('\n'))
 const out=reports()
 const artifacts={'docs/economy/WEB_BALANCE_V3.md':renderBalance(),'docs/economy/ECONOMY_MODEL_REPORT.md':out.md,'docs/economy/economy-model-results.json':out.json}
 for(const [file,text]of Object.entries(artifacts)){
  if(mode==='sync'||mode==='model')writeFileSync(join(root,file),text)
  else if(readFileSync(join(root,file),'utf8')!==text)throw Error('Stale generated economy artifact: '+file)
 }
 console.log('Economy '+mode+' PASS:17crops,7species+variant,6recipes,9tiers,2expansions;9 deterministic90-minute scenarios reconcile, including legal early Store-Level paths.')
}
if(process.argv[1]===fileURLToPath(import.meta.url))run(process.argv[2]??'check')
