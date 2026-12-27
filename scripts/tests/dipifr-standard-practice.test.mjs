import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {originalPracticeSlots, sourcePracticeSlot, practiceMatches, practiceOptions} from "../../src/lib/dipifr-standard-practice.ts";
import {storageKey,createAttempt,saveAttempt,loadAttempt} from "../../src/lib/dipifr-mock-engine.ts";
const kit=JSON.parse(fs.readFileSync(new URL("../../src/data/dipifr-kit-index.json",import.meta.url)));
const current=JSON.parse(fs.readFileSync(new URL("../../src/data/dipifr-kit-current-index.json",import.meta.url)));
const history=JSON.parse(fs.readFileSync(new URL("../../src/data/dipifr-acca-historical-index.json",import.meta.url)));
const papers=await Promise.all(Array.from({length:30},async(_,i)=>{const n=String(i+1).padStart(2,"0");return (await import(`../../src/data/dipifr-mock-paper-${n}.ts`))["paper"+n]}));
const manifest=JSON.parse(fs.readFileSync(new URL("../../src/data/dipifr-transcript-manifest.json",import.meta.url)));
const config=(prefix,edition)=>({prefix,label:prefix,edition,available:new Set(manifest[edition])});
const load=(edition,kind)=>JSON.parse(fs.readFileSync(new URL(`../../public/dipifr-transcripts/${edition}/${kind}.json`,import.meta.url)));
const collections=Object.fromEntries(Object.keys(manifest).map(edition=>[edition,{question:load(edition,"questions"),answer:load(edition,"answers")}]));

const all=[...current.map(e=>sourcePracticeSlot(e,config("bpp-current","bpp-2026-27"))),...papers.flatMap(p=>originalPracticeSlots(p)),...kit.map(e=>sourcePracticeSlot(e,config("bpp","bpp-2024-25"))),...history.map(e=>sourcePracticeSlot(e,config("acca","acca-2013-22")))];
test("All 120 original, 71 older BPP, 58 current BPP and 76 historical items, with one visibly incomplete",()=>{
  assert.equal(all.length,326);
  assert.equal(new Set(all.map(x=>x.id)).size,326);
  assert.equal(all.filter(x=>x.paper).length,325);
  assert.equal(kit.filter(x=>!x.complete).map(x=>x.id).join(),"Q38");
  assert.equal(history.length,76);
  assert.equal(current.length,58);
  assert.ok(current.every(x=>x.complete));
  for(const item of all.filter(x=>x.paper)){
    assert.equal(item.paper.questions.length,1);
    assert.ok(item.standards.length);
    assert.equal(item.id,item.paper.id);
    assert.ok(storageKey(item.id));
    const source=item.paper.questions[0].sourceScan;
    if(source){
      const {question,answer}=collections[source.edition];
      for (const [kind,record] of [["question",question[source.entryId]],["answer",answer[source.entryId]]]){
        assert.equal(record.id,source.entryId);
        assert.equal(record.edition,source.edition);
        assert.equal(record.kind,kind);
        assert.ok(record.pages.length);
        assert.ok(record.pages.map(p=>p.text).join(" ").length>80);
        for(const page of record.pages){assert.ok(page.end>page.start);assert.ok(page.page>0);}
      }
      assert.notDeepEqual(question[source.entryId],answer[source.entryId]);
    }
  }
});
test("Filter includes standards across sources, keeps mixed questions once and indexes aliases",()=>{
  const ids=all.filter(s=>practiceMatches(s,"IAS 23")).map(s=>s.id);
  assert.ok(ids.includes("dipifr-bpp-q08"));
  assert.ok(ids.includes("dipifr-bpp-m1-q2"));
  assert.ok(ids.some(id=>id.startsWith("dipifr-acca-")));
  assert.ok(ids.some(id=>id.startsWith("dipifr-mock-")));
  assert.equal(ids.length,new Set(ids).size);
  assert.deepEqual(all.filter(s=>practiceMatches(s,"Ethics")),all.filter(s=>practiceMatches(s,"IESBA Code")));
  assert.ok(practiceOptions(all).includes("IFRS 15"));
});
test("Practice storage is independent of an existing full model and restores single attempt",()=>{
  const p=papers[0], item=originalPracticeSlots(p)[0];
  const map=new Map(), storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
  const t=1700000000000;
  const full=createAttempt(p.id,p.questions.map(q=>q.id),"timed",t);
  const single=createAttempt(item.id,[item.paper.questions[0].id],"single",t,item.paper.questions[0].id);
  assert.ok(saveAttempt(storage,full,{replaceExisting:true}));assert.ok(saveAttempt(storage,single,{replaceExisting:true}));
  assert.notEqual(storageKey(p.id),storageKey(item.id));
  assert.equal(loadAttempt(storage,p.id,p.questions.map(q=>q.id),t).mode,"timed");
  assert.equal(loadAttempt(storage,item.id,[item.paper.questions[0].id],t).mode,"single");
});

test("All paired sources have matching IDs, disjoint answer boundaries, and no reused full answers",()=>{
 for(const [edition,{question,answer}] of Object.entries(collections)){
   assert.deepEqual(Object.keys(question).sort(),Object.keys(answer).sort());
   assert.deepEqual(Object.keys(question).sort(),manifest[edition].slice().sort());
   const segments=[];const texts=new Set();
   for(const [id,record] of Object.entries(answer)){
     const text=record.pages.map(p=>p.text).join("\n");
     assert.ok(!texts.has(text),`duplicate full answer: ${edition} ${id}`);texts.add(text);
     for(const p of record.pages) segments.push({...p,id});
   }
   for(const p of segments)for(const other of segments){
     if(p.id===other.id||p.page!==other.page||p.unit!==other.unit)continue;
     assert.ok(p.end<=other.start+0.01||other.end<=p.start+0.01,`overlap ${edition} p${p.page}: ${p.id} / ${other.id}`);
   }
 }
});
