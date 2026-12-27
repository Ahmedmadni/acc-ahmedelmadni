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

test("All 205 source originals match transcript page boundaries; each question and answer pack is distinct and valid", async()=>{
 const {createHash}=await import("node:crypto");
 let pairs=0,pages=0;
 for(const [edition,{question,answer}] of Object.entries(collections)){
   const dir=new URL(`../../public/dipifr-source-facsimiles/${edition}/`,import.meta.url);
   const source=JSON.parse(fs.readFileSync(new URL("manifest.json",dir)));
   const packs=new Map();
   for(const kind of ["question","answer"]){
     const records=kind==="question"?question:answer;
     assert.deepEqual(Object.keys(source[kind]).sort(),Object.keys(records).sort(),`${edition} ${kind}`);
     for(const [id,record] of Object.entries(records)){
       const images=source[kind][id];
       assert.equal(images.length,record.pages.length,`${edition}/${kind}/${id}`);
       for(let i=0;i<images.length;i++){
         const img=images[i],p=record.pages[i];
         for(const field of ["page","start","end","unit"])assert.equal(img[field],p[field]);
         assert.match(img.file,new RegExp(`^${kind}-[0-9]{3}\\.bin$`));
         if(!packs.has(img.file))packs.set(img.file,fs.readFileSync(new URL(img.file,dir)));
         const pack=packs.get(img.file);
         assert.ok(img.offset>=0&&img.length>12&&img.offset+img.length<=pack.length);
         const b=pack.subarray(img.offset,img.offset+img.length);
         assert.equal(b.toString("ascii",0,4),"RIFF");assert.equal(b.toString("ascii",8,12),"WEBP");
         assert.equal(createHash("sha256").update(b).digest("hex"),img.sha256);
         assert.ok(img.width>0&&img.height>0);
         pages++;
       }
     }
   }
   pairs+=Object.keys(question).length;
 }
 assert.equal(pairs,205);assert.equal(pages,1043);
});

test("Manually compared current Delta and Gamma preserve source figures, misprints and matching answer IDs",()=>{
  const {question,answer}=collections["bpp-2026-27"];
  const text=r=>r.pages.map(p=>p.text).join("\n");
  for(const id of ["Q04","Q05"]){
    assert.equal(question[id].reviewStatus,"body-checked");
    assert.equal(answer[id].reviewStatus,"body-checked");
    assert.equal(question[id].id,answer[id].id);
  }
  assert.match(text(question.Q04),/costs incurred to 30 June 20X5 but/);
  assert.doesNotMatch(text(question.Q04),/20XS5/);
  assert.match(text(answer.Q04),/Transferred to cost of sales\s+\(26,000\)\s+\(13,000\)/);
  assert.match(text(answer.Q04),/Balance carried forward \(debit\)\s+15,950/);
  // The source itself prints an incomplete figure in W3. Do not silently rewrite it.
  assert.match(text(answer.Q04),/Less: invoiced by 30 June 20X5\s+\(6,00\)/);
  assert.match(text(answer.Q05),/\$88,520,000/);
  assert.match(text(answer.Q05),/\$600,000 on 15 May 20X5\./);
  assert.match(text(question.Q05),/reported in in the financial statements/);
  assert.match(text(answer.Q05),/½ \+ ½/);
  assert.doesNotMatch(text(answer.Q05),/\b(?:Vath|Yet|hth|Ye)\b/);
});

test("All 129 BPP question-answer headings match their numbers; exactly three source title discrepancies are explicit",()=>{
  for(const edition of ["bpp-2024-25","bpp-2026-27"]){
    const {question,answer}=collections[edition];
    const mismatches=[];
    for(const [id,q] of Object.entries(question)){
      const n=Number(id.split("Q").at(-1)), a=answer[id];
      const number=new RegExp("^\\s*(?:Question\\s+)?"+n+"(?:\\s|$)","i");
      const first=r=>r.pages[0].text.split("\n").find(l=>l.trim());
      const qh=first(q), ah=first(a);
      assert.match(qh,number,edition+" "+id+" question");
      assert.match(ah,number,edition+" "+id+" answer");
      const name=h=>h.replace(number,"").replace(/^[\s—-]+/,"").split("(")[0].trim().split(/\s+/)[0].toLowerCase();
      if(name(qh)!==name(ah)){
        mismatches.push(id);
        assert.equal(name(qh),a.sourceHeadingMismatch.question.toLowerCase());
        assert.equal(name(ah),a.sourceHeadingMismatch.answer.toLowerCase());
      }else assert.equal(a.sourceHeadingMismatch,undefined);
    }
    assert.deepEqual(mismatches,edition==="bpp-2024-25"?["M1-Q2","M2-Q2","M2-Q3"]:[]);
  }
  const old=collections["bpp-2024-25"];
  assert.match(old.question.Q40.pages[0].text,/retail value of \$28,000 which cost \$20,000/);
  assert.match(old.answer.Q40.pages[0].text,/total of \$28,000 in revenue/);
  assert.equal(old.answer["M1-Q2"].sourceGap,"old-theta-ethics");
  const latest=collections["bpp-2026-27"].answer.Q07.pages.map(p=>p.text).join("\n");
  assert.match(latest,/Ethical issue/);
  assert.match(latest,/confidentiality/);
  assert.match(latest,/fundamental ethical principle of integrity/);
});

test("Current Theta Q07 preserves five reviewed source segments and the source's printed W1 inconsistency",()=>{
  const {question,answer}=collections["bpp-2026-27"];
  const q=question.Q07,a=answer.Q07;
  assert.equal(q.reviewStatus,"body-checked");
  assert.equal(a.reviewStatus,"body-checked");
  assert.equal(q.id,a.id);
  assert.deepEqual(q.pages.map(p=>p.page),[33,34]);
  assert.deepEqual(a.pages.map(p=>p.page),[113,114,115]);
  assert.match(q.pages[0].text,/An email from the FD/);
  assert.match(q.pages[1].text,/\$8\.52 million/);
  assert.match(a.pages[0].text,/IAS 16 Property, plant and equipment\s+5\.5/);
  assert.match(a.pages[0].text,/Calculations\s+2\.5/);
  assert.match(a.pages[1].text,/\$8,880,000 \(W1\)/);
  assert.match(a.pages[2].text,/Environmental rectification provision\s+1,500\s+8,800/);
  assert.match(a.pages[2].text,/fundamental principle of confidentiality/);
});
