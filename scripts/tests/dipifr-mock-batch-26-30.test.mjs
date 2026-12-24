import assert from "node:assert/strict";
import test from "node:test";
import {getStandardBySlug} from "../../src/data/ifrs-standards.ts";
import {createAttempt,submitAttempt,toggleReviewItem,saveAttempt,loadAttempt,storageKey} from "../../src/lib/dipifr-mock-engine.ts";
import {makeReviewReport,hasCompleteCriterionMapping,criterionStandard} from "../../src/lib/dipifr-mock-review-score.ts";
const kits=await Promise.all(Array.from({length:30},async(_,i)=>{
  const n=String(i+1).padStart(2,"0");
  return [(await import(`../../src/data/dipifr-mock-paper-${n}.ts`))["paper"+n],(await import(`../../src/data/dipifr-mock-solution-${n}.ts`))["paper"+n+"Solutions"]];
}));
const sum=xs=>xs.reduce((n,x)=>n+x,0);
const ar=/\p{Script=Arabic}/u;
const syllabus=new Set(["IAS 2","IAS 8","IAS 10","IAS 12","IAS 16","IAS 19","IAS 20","IAS 21","IAS 23","IAS 24","IAS 27","IAS 28","IAS 32","IAS 33","IAS 36","IAS 37","IAS 38","IAS 40","IAS 41","IFRS 2","IFRS 3","IFRS 5","IFRS 6","IFRS 8","IFRS 9","IFRS 10","IFRS 11","IFRS 12","IFRS 13","IFRS 15","IFRS 16","IFRS 18","IFRS 19","IFRS for SMEs","IFRS S1","IFRS S2","Conceptual Framework","Ethics","IESBA Code"]);
const bilingual=x=>{assert.ok(x.ar.trim()&&ar.test(x.ar),JSON.stringify(x));assert.ok(x.en.trim()&&!ar.test(x.en),JSON.stringify(x));};
test("Thirty stable distinct paper IDs and 120 distinct authored questions",()=>{
 assert.equal(new Set(kits.map(([p])=>p.id)).size,30);
 assert.equal(new Set(kits.map(([p])=>storageKey(p.id))).size,30);
 const fingerprints=kits.flatMap(([p])=>p.questions.map(q=>JSON.stringify({title:q.title,exhibits:q.exhibits,parts:q.parts.map(part=>part.requirement)})));
 assert.equal(fingerprints.length,120);assert.equal(new Set(fingerprints).size,120);
});
for(const [p,solutions] of kits.slice(25)) test(`Paper ${p.number}: scenario, rubric, bilingual and syllabus integrity`,()=>{
 assert.equal(p.durationMinutes,195);assert.equal(p.id,`dipifr-mock-${String(p.number).padStart(2,"0")}`);
 bilingual(p.title);assert.equal(p.questions.length,4);assert.equal(solutions.length,4);
 assert.equal(p.questions[0].parts.length,1);assert.match(p.questions[0].parts[0].requirement,/prepare|calculate/i);assert.ok([4,5].includes(p.questions[0].exhibits.length));assert.equal(p.questions[1].parts.at(-1).marks,5);assert.match(p.questions[1].parts.at(-1).requirement,/ethic|professional|conduct|threat|principle/i);
 assert.equal(p.questions[3].parts.length,3);assert.ok(p.questions[3].parts.filter(x=>/\bcalculate\b|\bcompute\b|\bquantify\b/i.test(x.requirement)).length<=1, "Q4 should be predominantly discursive");assert.ok(p.questions[3].parts.every(x=>x.marks>=7&&x.marks<=11));
 const ids=new Set(),markIds=new Set();
 for(const [i,q] of p.questions.entries()){
  assert.equal(q.number,i+1);assert.ok(!ids.has(q.id));ids.add(q.id);
  assert.equal(sum(q.parts.map(x=>x.marks)),25); assert.ok(q.exhibits.length>=3);
  assert.ok(q.standards.every(x=>syllabus.has(x)),`Out of syllabus: ${q.standards}`);
  for(const ex of q.exhibits){
   assert.ok(ex.title.trim()&&(ex.paragraphs?.length||ex.table?.rows.length));
   assert.doesNotMatch([ex.title,...(ex.paragraphs??[]),...(ex.table?.headers??[]),...(ex.table?.rows??[]).flat()].join(" "),ar);
   for(const row of ex.table?.rows??[])assert.equal(row.length,ex.table.headers.length);
  }
  const s=solutions.find(x=>x.questionId===q.id);assert.ok(s);assert.equal(s.parts.length,q.parts.length);assert.ok(s.links.length);
  for(const l of s.links){
   bilingual(l.title);assert.match(l.href,/^(\/library\/(standards|glossary)|https:\/\/www\.(ethicsboard|ifrs)\.org\/)/);
   if(l.href.startsWith("/library/standards/"))assert.ok(getStandardBySlug(l.href.split("/").at(-1).split("#")[0]),l.href);
  }
  for(const part of q.parts){
   assert.ok(!ids.has(part.id));ids.add(part.id);
   assert.doesNotMatch(part.requirement,ar);
   const a=s.parts.find(x=>x.partId===part.id);assert.ok(a);
   assert.equal(sum(a.marking.map(x=>x.marks)),part.marks);
   assert.ok(a.show.length&&a.explain.length&&a.traps.length&&a.marking.length);
   for(const line of [...a.show,...a.explain,...a.traps,...a.marking.map(x=>x.text)])bilingual(line);
   for(const [markIndex,mark] of a.marking.entries()){assert.ok(!markIds.has(mark.id));markIds.add(mark.id);assert.ok(mark.marks>0);assert.ok(criterionStandard(p,q.id,part.id,markIndex).split(" / ").every(t=>syllabus.has(t)));}
   for(const t of a.tables??[]){bilingual(t.title);for(const row of t.rows){assert.equal(row.length,t.headers.length);for(const v of row)assert.ok(typeof v.ar==="string"&&typeof v.en==="string");}}
  }
 }
 assert.equal(sum(p.questions.flatMap(q=>q.parts.map(x=>x.marks))),100);
});

for(const [p,solutions] of kits.slice(25))test(`Paper ${p.number}: self-assessment thresholds, no leaks, per-standard missed marks and saved review`,()=>{
 assert.ok(hasCompleteCriterionMapping(p,solutions),"all existing criteria have an audited mapping");
 const epoch=1700000000000,ids=p.questions.map(q=>q.id);
 let a=createAttempt(p.id,ids,"timed",epoch);
 assert.equal(makeReviewReport(p,a,solutions).possible,0);
 assert.equal(toggleReviewItem(a,ids[0],solutions[0].parts[0].marking[0].id,epoch+1).answers[ids[0]].reviewed.length,0);
 a=submitAttempt(a,epoch+2,"manual");
 let report=makeReviewReport(p,a,solutions);
 assert.equal(report.earned,0);assert.equal(report.possible,100);assert.equal(report.markedCount,0);assert.equal(report.passed,null);assert.equal(sum(report.missed.map(x=>x.missed)),100);
 assert.ok(report.missed.every(x=>x.links.length>0));assert.ok(report.questions.every(x=>x.possible===25));
 for(const [i,s] of solutions.entries()){
  for(const mark of s.parts.flatMap(x=>x.marking))a=toggleReviewItem(a,s.questionId,mark.id,epoch+3+i);
  report=makeReviewReport(p,a,solutions);
  assert.equal(report.earned,(i+1)*25);assert.equal(report.percentage,(i+1)*25);
  assert.equal(report.passed,i>=1);assert.equal(sum(report.missed.map(x=>x.missed)),100-report.earned);
 }
 assert.equal(report.missed.length,0);
 const values=new Map();const storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
 assert.ok(saveAttempt(storage,a,{replaceExisting:true}));
 const restored=loadAttempt(storage,p.id,ids);
 assert.equal(makeReviewReport(p,restored,solutions).earned,100);
 const one=submitAttempt(createAttempt(p.id,ids,"single",epoch,ids[0]),epoch+1,"manual");
 const practice=makeReviewReport(p,one,solutions);
 assert.equal(practice.possible,25);assert.equal(practice.passed,null);
});


test("New papers have meaningful original reading workloads and no near-identical case text",()=>{
 const qwords=q=>[q.title,...q.exhibits.flatMap(e=>[e.title,...(e.paragraphs??[]),...(e.table?.headers??[]),...(e.table?.rows??[]).flat()]),...q.parts.map(p=>p.requirement)].join(" ").trim().split(/\s+/u);
 const norm=q=>qwords(q).join(" ").toLowerCase().replace(/[0-9][0-9,.%]*/g,"#").replace(/[^a-z# ]/g," ").split(/\s+/).filter(Boolean);
 const shingles=q=>new Set(norm(q).flatMap((w,i,a)=>i+4<a.length?[a.slice(i,i+5).join(" ")]:[]));
 const all=kits.flatMap(([p])=>p.questions.map(q=>({p:p.number,q,sh:shingles(q)})));
 for(const [p] of kits.slice(25)){
   const words=p.questions.map(q=>qwords(q).length);
   assert.ok(words.every(n=>n>=200&&n<=700),`Paper ${p.number}: ${words}`);
   assert.ok(sum(words)>=1200&&sum(words)<=2100,`Paper ${p.number}: ${sum(words)} words`);
   assert.ok([4,5].includes(p.questions[0].exhibits.length));
 }
 for(const [i,a] of all.entries())if(a.p>=26)for(const b of all.slice(0,i)){
   const shared=[...a.sh].filter(x=>b.sh.has(x)).length;
   assert.ok(shared/(a.sh.size+b.sh.size-shared)<0.35,`Near-identical normalized wording: ${a.p}-${a.q.number} vs ${b.p}-${b.q.number}`);
 }
});


test("All 30 papers have 120 question rubrics, 3,000 marks and stable submitted-answer mappings",()=>{
 let grand=0, questions=0;
 const markIds=new Set();
 for(const [paper,solutions] of kits){
   assert.equal(paper.questions.length,4);
   assert.ok(hasCompleteCriterionMapping(paper,solutions),String(paper.number));
   for(const q of paper.questions){
     const s=solutions.find(a=>a.questionId===q.id);
     assert.ok(s);assert.equal(sum(q.parts.map(x=>x.marks)),25);
     for(const req of q.parts){
       const a=s.parts.find(p=>p.partId===req.id);assert.ok(a);
       assert.equal(sum(a.marking.map(m=>m.marks)),req.marks);
       for(const m of a.marking){const scoped=paper.id+":"+m.id;assert.ok(!markIds.has(scoped),scoped);markIds.add(scoped);}
     }
     grand+=sum(s.parts.flatMap(p=>p.marking.map(m=>m.marks)));questions++;
   }
 }
 assert.equal(grand,3000);assert.equal(questions,120);
});

test("Five new consolidation statements independently reconcile without rounding plugs",()=>{
 const number=s=>Number(s.replaceAll(",","").replace(/^\((.*)\)$/,"-$1").replace(/[–—]/,"0"));
 const rows=n=>kits[n-1][1][0].parts[0].tables.flatMap(t=>t.rows);
 const value=(n,label)=>{const r=rows(n).find(row=>row[0].en===label);assert.ok(r,`Missing paper ${n}: ${label}`);return number(r.at(-1).en);};
 // 26: acquisition-date warranty valuation and subsequent settlement; registered
 // brand and building uplift; correct deferred support prior to elimination.
 const acq26=1800+1000+600+500-150,gw26=4200+890-acq26,post26=2000-1000-120-200+150;
 const nci26=890+post26*.2,re26=6200+post26*.8-200;
 const a26=7800+3600+480+300+gw26+1600+900+1200+700-200-120+400+200,e26=5000+re26+nci26,l26=2500+900+1500+700-120;
 assert.deepEqual([gw26,nci26,re26,a26,e26,l26],[1340,1056,6664,18200,12720,5480]);assert.equal(a26-e26-l26,0);
 assert.equal(value(26,"Total assets"),a26);assert.equal(value(26,"Total equity"),e26);assert.equal(value(26,"Total liabilities"),l26);assert.equal(value(26,"Total equity and liabilities"),a26);
 // 27: use actual controlled period, retain real inventory impairment, correct
 // upstream equipment gain and excessive depreciation; additional unwind and associate OCI.
 const rev27=12000+4200-300,cos27=7200+2500-300-30-10,op27=rev27-cos27+120+60-60-600-240-1200-440;
 const pr27=op27+120-300-120-12-640-180,n27=(780+30-60+10-12)*.25,oci27=80+48+12,t27=pr27+oci27,tn27=n27+48*.25;
 assert.deepEqual([rev27,cos27,op27,pr27,n27,pr27-n27,oci27,t27,tn27,t27-tn27],[15900,9360,4180,3048,187,2861,140,3188,199,2989]);
 assert.equal(value(27,"Profit for the year"),pr27);assert.equal(value(27,"Profit attributable to owners of parent"),pr27-n27);assert.equal(value(27,"Profit attributable to NCI"),n27);
 assert.equal(value(27,"Total comprehensive income"),t27);assert.equal(value(27,"Total comprehensive income attributable to owners of parent"),t27-tn27);assert.equal(value(27,"Total comprehensive income attributable to NCI"),tn27);
 assert.equal(pr27-(pr27-n27)-n27,0);assert.equal(t27-(t27-tn27)-tn27,0);
 // 28: full goodwill; capped impairment at ROU/backlog individual floors;
 // add direct joint operation share and eliminate only own share of component gain.
 const acq28=1000+900+180+90,gw28=2600+620-acq28,cgu28=1850+240+60+120+gw28,imp28=cgu28-2170,plant28=imp28-gw28;
 const post28=1300-900-60-30-imp28,n28=620+post28*.2,jo28=500+110+90+80-160-550,r28=4000+post28*.8+jo28-50;
 const a28=4950+1850-plant28+500-50+240+60+120+800+380+110+750+390+90-120+450+240+80+80,e28=3000+r28+n28,l28=1600+300+160+1050+340+160-40+450;
 assert.deepEqual([gw28,imp28,plant28,n28,r28,a28,e28,l28],[1050,1150,100,452,3348,10820,6800,4020]);assert.equal(a28-e28-l28,0);
 assert.equal(value(28,"Total assets"),a28);assert.equal(value(28,"Total equity"),e28);assert.equal(value(28,"Total liabilities"),l28);assert.equal(value(28,"Total equity and liabilities"),a28);
 // 29: actual seasonal half-year, distinct acquisition contingent liability
 // settlement gain and genuine impairment; present gain separately, not netted.
 const rev29=12900+7100-420,cos29=7600+4400,dist29=700+350,ad29=1100+720+90-180-30-420,claimGain29=240-180,op29=rev29-cos29-dist29-ad29+claimGain29;
 const pr29=op29+35-300-130-40-550-350,n29=(1150-90+240+30)*.3;
 assert.deepEqual([rev29,ad29,claimGain29,op29,pr29,n29,pr29-n29],[19580,1280,60,5310,3975,399,3576]);
 assert.equal(value(29,"Profit for the year"),pr29);assert.equal(value(29,"Profit attributable to owners of parent"),pr29-n29);assert.equal(value(29,"Profit attributable to NCI"),n29);assert.equal(pr29-(pr29-n29)-n29,0);
 // 30: noncash external transfer and equity issue recorded at FV; fees separate,
 // acquired intangible, external NCI dividend, downstream inventory and balances.
 const acq30=2000+2200+500,gw30=300+1700+2800+950-acq30,post30=2900-2200-100;
 const r30=5600+500-100+post30*.8-60,n30=950+post30*.2,e30=5000+2720+r30+n30;
 const a30=9200-1200+4600+gw30+400+2600+1100-60+2100+850-160-200+900+450,l30=3200+1400+1480+700-160-200;
 assert.deepEqual([gw30,r30,n30,a30,e30,l30],[1050,6420,1070,21630,15210,6420]);assert.equal(a30-e30-l30,0);
 assert.equal(value(30,"Total assets"),a30);assert.equal(value(30,"Total equity"),e30);assert.equal(value(30,"Total liabilities"),l30);assert.equal(value(30,"Total equity and liabilities"),a30);
});
