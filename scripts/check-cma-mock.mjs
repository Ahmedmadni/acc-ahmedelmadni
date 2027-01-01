import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import ts from "typescript";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cache = new Map();
const jsonReads=[];
let failJsonOnce=null;
function load(relative) {
  const file = path.resolve(root, "src", relative);
  if (cache.has(file)) return cache.get(file).exports;
  if (file.endsWith(".json")) {
    jsonReads.push(relative);
    if(failJsonOnce===relative){failJsonOnce=null;throw Error("Simulated unit load failure");}
    return { default: JSON.parse(fs.readFileSync(file, "utf8")) };
  }
  const module = { exports: {} };
  cache.set(file, module);
  const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  vm.runInNewContext(code, { module, exports: module.exports, require: specifier => {
    const resolved = specifier.startsWith("@/") ? specifier.slice(2)
      : specifier.startsWith("./") ? path.join(path.dirname(relative), specifier) : null;
    if (!resolved) throw Error("Unexpected mock dependency: " + specifier);
    return load(resolved.endsWith(".json") ? resolved : resolved + ".ts");
  } }, { filename: file });
  return module.exports;
}
const { mockQuotas, buildMockDeck, indexMockPool, mockPoolCoverage, scoreMock, MOCK_SIZES } = load("lib/cma-mock-exam.shared.ts");
const { CMA_TOPICS, CMA_DOMAINS } = load("data/cma-topics.ts");
const {loadGleimUnit}=load("data/cma-gleim-unit-loader.ts");
const {assertGleimSourceRecords}=load("data/cma-gleim-source.shared.ts");
assert.doesNotThrow(()=>assertGleimSourceRecords([{unit:1,section:1,number:1},{unit:1,section:1,number:2,sourceTextStatus:"reconstructed"},{unit:1,section:1,number:3,sourceTextStatus:"table-reflowed"}]));
assert.throws(()=>assertGleimSourceRecords([{unit:1,section:1,number:4,sourceTextStatus:"unexpected"}]),/Unknown Gleim source text status/);

assert.equal(jsonReads.length,0,"Importing the publisher unit loader must not read any question JSON");
const publisherReads=()=>jsonReads.filter(name=>/^data\/cma-gleim-2025-vol[12]-unit-\d+\.json$/.test(name));
const {loadCmaStudyUnit}=load("data/cma-study-unit-loader.ts");
assert.equal(publisherReads().length,0,"Importing supplemental questions must not load any publisher unit");
const part2Rows=await loadCmaStudyUnit("p2-1");
assert.ok(part2Rows.length>0);
assert.equal(publisherReads().length,0,"Part 2 must not request any Part 1 publisher unit");
await assert.rejects(loadCmaStudyUnit("p2-16"),/Unknown CMA study unit/);
await assert.rejects(loadCmaStudyUnit(21),/Unknown CMA study unit/);
const firstUnit=loadGleimUnit(1);
assert.equal(loadGleimUnit(1),firstUnit,"Concurrent requests share one promise");
const firstRows=await firstUnit;
assert.equal(publisherReads().length,1);
assert.equal(publisherReads()[0],"data/cma-gleim-2025-vol1-unit-1.json");
assert.ok(firstRows.length>0&&firstRows.every(q=>q.studyUnit===1));
await assert.rejects(loadGleimUnit(0),/Unknown Gleim study unit/);
await assert.rejects(loadGleimUnit(21),/Unknown Gleim study unit/);
await assert.rejects(loadGleimUnit(1.5),/Unknown Gleim study unit/);
failJsonOnce="data/cma-gleim-2025-vol2-unit-11.json";
await assert.rejects(loadCmaStudyUnit(11),/Simulated unit load failure/);
const retry=await loadGleimUnit(11);
assert.ok(retry.length>0&&retry.every(q=>q.studyUnit===11));
const allUnits=[];
for(let unit=1;unit<=20;unit++)allUnits.push(...await loadGleimUnit(unit));
assert.equal(allUnits.length,2443);
assert.equal(new Set(allUnits.map(q=>q.id)).size,2443);
const { CMA_LOCAL_QUESTIONS } = load("data/cma-question-bank.ts");
const legacySource=CMA_LOCAL_QUESTIONS.filter(q=>q.id.startsWith("cma-gleim-2025-vol"));
assert.equal(JSON.stringify(allUnits),JSON.stringify(legacySource),"Independent unit load must preserve all legacy question fields and source order");
console.log("Validated independent source loading for 20 units, 2,443 records, concurrent caching, retry, and complete aggregate parity");
const completeUnits=[...Array.from({length:20},(_,index)=>index+1),...Array.from({length:15},(_,index)=>"p2-"+(index+1))];
let completeCount=0;
for(const unit of completeUnits){
  const expected=CMA_LOCAL_QUESTIONS.filter(q=>q.studyUnit===unit);
  const actual=await loadCmaStudyUnit(unit);
  assert.equal(JSON.stringify(actual),JSON.stringify(expected),"Complete unit parity: "+unit);
  completeCount+=actual.length;
}
assert.equal(completeCount,CMA_LOCAL_QUESTIONS.length,"Every question belongs to exactly one supported unit");
console.log("Verified complete ordered unit pools across both CMA parts: "+completeCount+" questions");
const {loadCmaPartQuestions}=load("data/cma-study-unit-loader.ts");
const topicPart=new Map(CMA_TOPICS.map(topic=>[topic.id,topic.part]));
for(const part of ["part-1","part-2"]){
  const actual=await loadCmaPartQuestions(part);
  const expected=CMA_LOCAL_QUESTIONS.filter(question=>topicPart.get(question.topicId)===part);
  assert.equal(JSON.stringify(actual),JSON.stringify(expected),"Part-level loader must preserve exact aggregate order and content: "+part);
}
console.log("Verified exact part-level parity for Part 1 and Part 2");
// Compact, content-free index for the next migration: derive counts from the
// canonical bank, not manually entered totals. No question text or keys.
const topicCounts=Object.fromEntries(CMA_TOPICS.map(topic=>[topic.id,0]));
const summary={total:0,bilingualQuestionCount:0,staticSourceArabicCount:0,newEnglishPart2Count:0,icma2024Part2Count:0,englishPart1SourceCount:0};
for(const q of CMA_LOCAL_QUESTIONS){
  assert.ok(Object.hasOwn(topicCounts,q.topicId),"Unknown question topic: "+q.id);
  topicCounts[q.topicId]++;
  summary.total++;
  const publisher=q.id.startsWith("cma-gleim-2025-");
  if(publisher){
    if(q.sourceLanguage==="en")summary.englishPart1SourceCount++;
    else summary.staticSourceArabicCount++;
  }else if(q.sourceLanguage!=="en")summary.bilingualQuestionCount++;
  if(q.id.startsWith("cma-p2-2019-concept-")||q.id.startsWith("cma-p2-2026-independent-"))summary.newEnglishPart2Count++;
  if(q.id.startsWith("IMA2024-P2-"))summary.icma2024Part2Count++;
}
assert.equal(Object.values(topicCounts).reduce((sum,n)=>sum+n,0),summary.total);
assert.equal(summary.staticSourceArabicCount+summary.englishPart1SourceCount,legacySource.length);
const metadataPath=path.resolve(root,"src/data/cma-curriculum-metadata.json");
const { isCmaScorableQuestion } = load("lib/cma-source-review.shared.ts");
const scorableTopicCounts=Object.fromEntries(CMA_TOPICS.map(topic=>[topic.id,0]));
for(const question of CMA_LOCAL_QUESTIONS){
  if(isCmaScorableQuestion(question))scorableTopicCounts[question.topicId]++;
}
assert.equal(Object.values(scorableTopicCounts).reduce((sum,count)=>sum+count,0),CMA_LOCAL_QUESTIONS.filter(isCmaScorableQuestion).length);
console.log("CMA_SCORABLE_TOPIC_COUNTS="+JSON.stringify(scorableTopicCounts));
// Audit the effective scoring gate, not translation completeness or inferred correctness.
// The inventory contains identifiers and recorded evidence only, never stems or keys.
const reviewLedgers = new Map();
for (const unit of Array.from({length:20},(_,index)=>index+1)) {
  const ledger = load("lib/cma-unit"+unit+"-source-review.ts");
  reviewLedgers.set(unit, ledger["getCmaUnit"+unit+"SourceReview"]);
}
const heldRows = CMA_LOCAL_QUESTIONS.filter(question => !isCmaScorableQuestion(question));
const heldInventory = heldRows.map(question => {
  const ledger = reviewLedgers.get(question.studyUnit)?.(question.id);
  const source = question.id.startsWith("cma-gleim-2025-vol1-") ? "gleim-vol1"
    : question.id.startsWith("cma-gleim-2025-vol2-") ? "gleim-vol2"
    : question.id.startsWith("IMA2024-P2-") ? "icma-2024-part2" : "other";
  const reasons = [];
  if (ledger) reasons.push("ledger:"+ledger.kind);
  if (question.answerStatus === "inferred") reasons.push("inferred-key");
  if (["table-reflowed","reconstructed"].includes(question.sourceTextStatus)) reasons.push("extraction:"+question.sourceTextStatus);
  if (question.sourceOptionDuplicate) reasons.push("duplicate-options");
  if (source === "icma-2024-part2") reasons.push("icma-layout-check");
  if (!reasons.length) reasons.push("manual-hold-detail-needed");
  return { id:question.id, unit:question.studyUnit, topicId:question.topicId, source,
    page:question.sourcePage ?? null, ledgerPage:ledger?.page ?? null, reasons };
});
assert.equal(new Set(heldInventory.map(row=>row.id)).size, heldInventory.length, "Every held question has one inventory row");
assert.equal(heldInventory.length, summary.total - Object.values(scorableTopicCounts).reduce((sum,count)=>sum+count,0));
const groupReview = (rows, key) => Object.fromEntries([...rows.reduce((counts,row)=>{
  const value=String(row[key]); counts.set(value,(counts.get(value)??0)+1); return counts;
},new Map())].sort(([a],[b])=>a.localeCompare(b,"en",{numeric:true})));
for (const reviewUnit of Array.from({length:13},(_,index)=>index+1)) {
  const ledger = load("lib/cma-unit"+reviewUnit+"-source-review.ts")["CMA_UNIT"+reviewUnit+"_REVIEW_HOLDS"];
  const held = heldInventory.filter(row=>row.unit===reviewUnit);
  assert.equal(held.length,ledger.length,"Ledger must match all effective holds in Unit "+reviewUnit);
  assert.equal(new Set(ledger.map(entry=>entry.id)).size,ledger.length);
  for(const entry of ledger){
    const [unit,section,number]=entry.id.split(".");
    const id="cma-gleim-2025-vol"+(reviewUnit<=10?1:2)+"-su"+unit+"-s"+section+"-q"+number.padStart(3,"0");
    const row=held.find(row=>row.id===id);
    assert.ok(row,"Missing held record "+entry.id);
    assert.equal(row.page,entry.page,"Source page mismatch "+entry.id);
    assert.ok(row.reasons.includes("ledger:"+entry.kind));
  }
}
// Reconcile the ICMA review queue with canonical raw flags and prior visual
// clearances; an imported page reference is not new visual verification.
const {CMA_ICMA_2024_PART2_RAW}=load("data/cma-icma-2024-part2.ts");
const {CMA_VERIFIED_ICMA_LAYOUTS}=load("data/cma-icma-verified-layouts.ts");
const icmaHeld=heldInventory.filter(row=>row.source==="icma-2024-part2");
const icmaRawHeld=CMA_ICMA_2024_PART2_RAW.filter(row=>row.layoutCheckRecommended);
// Normalize both VM-loaded arrays into the host realm before strict comparison.
assert.deepEqual(Array.from(icmaHeld,row=>row.id).sort(),Array.from(icmaRawHeld,row=>row.id).sort(),
  "ICMA scoring holds must match raw layout flags");
const icmaRawIndex=new Map(CMA_ICMA_2024_PART2_RAW.map(row=>[row.id,row]));
const icmaClearedIds=new Set(CMA_VERIFIED_ICMA_LAYOUTS.map(row=>row.id));
assert.equal(icmaClearedIds.size,CMA_VERIFIED_ICMA_LAYOUTS.length,"Unique ICMA visual clearances");
for(const id of icmaClearedIds){
  assert.ok(icmaRawIndex.has(id),"Unknown ICMA visual clearance "+id);
  assert.equal(icmaRawIndex.get(id).layoutCheckRecommended,false,"Cleared ICMA item still flagged "+id);
}
const icmaReviewQueue=icmaHeld.map(row=>{
  const raw=icmaRawIndex.get(row.id);
  assert.equal(row.page,raw.pdfPage,"ICMA imported page mismatch "+row.id);
  assert.ok(Number.isSafeInteger(raw.pdfPage)&&raw.pdfPage>0);
  assert.ok(!icmaClearedIds.has(row.id),"Pending item already visually cleared "+row.id);
  return {id:row.id,unit:row.unit,topicId:row.topicId,domain:raw.section,
    importedPdfPage:raw.pdfPage,cso:raw.cso,los:raw.los,
    duplicateOptions:row.reasons.includes("duplicate-options"),
    reviewStatus:"visual-source-check-pending"};
}).sort((a,b)=>a.domain.localeCompare(b.domain)||a.importedPdfPage-b.importedPdfPage||a.id.localeCompare(b.id));
const icmaQueueSummary={total:icmaReviewQueue.length,byDomain:groupReview(icmaReviewQueue,"domain"),
  byUnit:groupReview(icmaReviewQueue,"unit"),priorVisualClearances:icmaClearedIds.size,
  duplicateOptions:icmaReviewQueue.filter(row=>row.duplicateOptions).length};
console.log("CMA_ICMA_REVIEW_QUEUE="+JSON.stringify(icmaQueueSummary));
const heldByTopic=groupReview(heldInventory,"topicId");
for(const [topicId,count] of Object.entries(topicCounts)) {
  assert.equal(heldByTopic[topicId]??0,count-scorableTopicCounts[topicId], "Held inventory topic parity: "+topicId);
}
const heldByReason = {};
for(const row of heldInventory) for(const reason of row.reasons) heldByReason[reason]=(heldByReason[reason]??0)+1;
const reviewInventory = { total:heldInventory.length, byUnit:groupReview(heldInventory,"unit"), bySource:groupReview(heldInventory,"source"), byReason:heldByReason, reasonsMayOverlap:true, rows:heldInventory };
const {rows:inventoryRows,...inventorySummary}=reviewInventory;
console.log("CMA_SOURCE_REVIEW_INVENTORY="+JSON.stringify(inventorySummary));
if(process.argv.includes("--write-source-review-inventory")) {
  const output=path.resolve(root,"artifacts/cma-source-review");
  fs.mkdirSync(output,{recursive:true});
  fs.writeFileSync(path.join(output,"inventory.json"),JSON.stringify(reviewInventory,null,2)+"\n");
  fs.writeFileSync(path.join(output,"icma-review-queue.json"),JSON.stringify({ ...icmaQueueSummary, rows:icmaReviewQueue },null,2)+"\n");
}

const {CMA_TOPIC_GUIDES,CMA_STUDY_UNIT_CASES}=load("data/cma-guides.ts");
const guideTopicIds=Object.keys(CMA_TOPIC_GUIDES).sort();
const linkedCaseCount=CMA_STUDY_UNIT_CASES.length;
assert.deepEqual(guideTopicIds,Object.keys(topicCounts).sort(),"Every curriculum topic retains its bilingual guide");
const generatedMetadata=JSON.stringify({summary,topicCounts,scorableTopicCounts,guideTopicIds,linkedCaseCount},null,2)+"\n";
if(process.argv.includes("--write-curriculum-metadata")){
  fs.writeFileSync(metadataPath,generatedMetadata,"utf8");
}
assert.equal(fs.readFileSync(metadataPath,"utf8"),generatedMetadata,
  "Curriculum metadata is stale; regenerate with node scripts/check-cma-mock.mjs --write-curriculum-metadata");
console.log("Verified compact curriculum metadata: "+Buffer.byteLength(generatedMetadata)+" bytes");
const {practiceValidationIndex,readPracticeProgressFromIndex}=load("lib/cma-practice-progress.shared.ts");
const validationRows=practiceValidationIndex(CMA_LOCAL_QUESTIONS);
assert.equal(new Set(validationRows.map(([id])=>id)).size,validationRows.length);
assert.equal(validationRows.length,CMA_LOCAL_QUESTIONS.filter(q=>q.sourceLayoutReview!==true).length);
assert.ok(validationRows.every(([id,count])=>typeof id==="string"&&Number.isSafeInteger(count)&&count>=2));
const allAttempts=Object.fromEntries(CMA_LOCAL_QUESTIONS.map(q=>[q.id,{first:0,latest:q.choices.en.length-1,attempts:2}]));
const validAttempts=readPracticeProgressFromIndex(JSON.stringify(allAttempts),validationRows);
assert.equal(Object.keys(validAttempts).length,validationRows.length);
for(const q of CMA_LOCAL_QUESTIONS)assert.equal(Object.hasOwn(validAttempts,q.id),q.sourceLayoutReview!==true);
const [sampleId,sampleCount]=validationRows[0];
for(const invalid of [{first:sampleCount,latest:0,attempts:2},{first:0,latest:-1,attempts:2},{first:0,latest:1,attempts:1},{first:0,latest:0,attempts:0},{first:0,latest:0,attempts:1.5}]){
  assert.equal(Object.keys(readPracticeProgressFromIndex(JSON.stringify({[sampleId]:invalid}),validationRows)).length,0);
}
assert.equal(Object.keys(readPracticeProgressFromIndex('{"unknown":{"first":0,"latest":0,"attempts":1}}',validationRows)).length,0);
const practiceIndexPath=path.resolve(root,"src/data/cma-practice-validation-index.json");
const generatedPracticeIndex=JSON.stringify(validationRows)+"\n";
if(process.argv.includes("--write-practice-index"))fs.writeFileSync(practiceIndexPath,generatedPracticeIndex,"utf8");
assert.equal(fs.readFileSync(practiceIndexPath,"utf8"),generatedPracticeIndex,"Practice validation index is stale; regenerate with node scripts/check-cma-mock.mjs --write-practice-index");
console.log("Verified practice validation index: "+validationRows.length+" scored questions, "+Buffer.byteLength(generatedPracticeIndex)+" bytes");
const topicDomains = new Map(CMA_TOPICS.map(topic => [topic.id, topic.domain]));
const { bankMockCoverage } = load("lib/cma-bank-coverage.ts");
for (const part of ["part-1", "part-2"]) {
  const domains = CMA_DOMAINS.filter(domain => domain.part === part);
  for (const size of MOCK_SIZES) {
    const quotas = mockQuotas(domains, size);
    assert.equal(quotas.reduce((sum, row) => sum + row.count, 0), size);
    if (size === 100) for (const row of quotas) assert.equal(row.count, domains.find(domain => domain.id === row.id).weight);
    const { questions, coverage } = buildMockDeck(CMA_LOCAL_QUESTIONS, topicDomains, domains, size, () => .5);
    const indexed=bankMockCoverage(part,size);
    assert.equal(JSON.stringify(indexed.coverage),JSON.stringify(coverage));
    assert.equal(indexed.available,questions.length===size);
    if (coverage.some(row => row.available < row.count)) {
      assert.equal(questions.length, 0, "Shortage must disable the exact blueprint");
      console.log(part, size, "unavailable", JSON.stringify(coverage.filter(row => row.available < row.count)));
      continue;
    }
    assert.equal(questions.length, size);
    assert.equal(new Set(questions.map(question => question.id)).size, size);
    assert.ok(questions.every(question => question.sourceLayoutReview !== true));
    for (const row of quotas) assert.equal(questions.filter(question => topicDomains.get(question.topicId) === row.id).length, row.count);
    const answers = Object.fromEntries(questions.slice(0, 5).map(question => [question.id, question.answerIndex]));
    const scored = scoreMock(questions, answers, topicDomains);
    assert.equal(scored.correct, 5);
    assert.equal(scored.answered, 5);
    assert.equal(scored.unanswered, size - 5);
    assert.equal(scored.domains.reduce((sum, row) => sum + row.total, 0), size);
    console.log(part, size, "weighted blueprint verified");
  }
}
const sample = { id: "sample", topicId: "topic", answerIndex: 1, choices: { en: ["A", "B"], ar: ["أ", "ب"] } };
const held = { ...sample, id: "held", sourceLayoutReview: true };
const topics = new Map([["topic", "a"]]);
const insufficient = buildMockDeck([sample, sample, held], topics, [{ id: "a", weight: 100 }], 20, () => .5);
assert.equal(insufficient.questions.length, 0);
assert.equal(insufficient.coverage[0].available, 1);
assert.equal(scoreMock([sample, held], { sample: 9, held: 1 }, topics).answered, 0);
assert.equal(scoreMock([sample, held], { sample: 1, held: 1 }, topics).total, 1);
console.log("Mock sampling, source exclusions, duplicate IDs, shortages and invalid choice scoring validated");

const pool=indexMockPool([sample,sample,held,{...sample,id:"invalid-key",answerIndex:99},{...sample,id:"unmapped",topicId:"missing"}],topics,["a"]);
assert.equal(pool.get("a").length,1);
assert.equal(mockPoolCoverage(pool,[{id:"a",weight:100}],20).available,false);
assert.equal(mockPoolCoverage(pool,[{id:"a",weight:100}],21).coverage.length,0);
assert.equal(mockPoolCoverage(pool,[{id:"a",weight:100}],21).available,false);
const acrossTopics=new Map([["topic","a"],["other","b"]]);
const first={...sample,topicId:"other"};
const second={...sample,topicId:"topic"};
assert.equal(indexMockPool([first,second],acrossTopics,["a"]).get("a")[0],second);
assert.equal(indexMockPool([first,second],acrossTopics,["a","b"]).get("b")[0],first);
assert.equal(indexMockPool([first,second],acrossTopics,["a","b"]).has("a"),false);
let calls=0;
const indexedPool=indexMockPool(CMA_LOCAL_QUESTIONS,topicDomains,CMA_DOMAINS.filter(d=>d.part==="part-1").map(d=>d.id));
for(const size of MOCK_SIZES){
  const domains=CMA_DOMAINS.filter(d=>d.part==="part-1");
  const before=calls;
  const preview=mockPoolCoverage(indexedPool,domains,size);
  assert.equal(calls,before);
  const actual=buildMockDeck(CMA_LOCAL_QUESTIONS,topicDomains,domains,size,()=>{calls++;return .5});
  assert.equal(JSON.stringify(preview.coverage),JSON.stringify(actual.coverage));
  if(preview.available)assert.ok(calls>before);
}
console.log("Verified reusable indexed coverage, exact parity across both parts and sizes, first eligible duplicate semantics, and actual deck randomization");

const {indexCmaQuestionsByDomain}=load("lib/cma-topic-index.shared.ts");
const domainIndex=indexCmaQuestionsByDomain(CMA_LOCAL_QUESTIONS,topicDomains);
for(const domain of CMA_DOMAINS){
  const expected=CMA_LOCAL_QUESTIONS.filter(question=>topicDomains.get(question.topicId)===domain.id);
  const indexed=domainIndex.get(domain.id)??[];
  assert.equal(indexed.length,expected.length);
  assert.ok(expected.every((question,i)=>indexed[i]===question),"Domain index preserves order and original question identity");
}
const unmapped={...sample,topicId:"unknown"};
assert.equal(indexCmaQuestionsByDomain([sample,unmapped],topics).get("a").length,1);
console.log("Verified single-pass domain indexing against the original per-domain filters");
