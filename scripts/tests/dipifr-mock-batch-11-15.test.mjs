import assert from "node:assert/strict";
import test from "node:test";
import {getStandardBySlug} from "../../src/data/ifrs-standards.ts";
import {createAttempt,submitAttempt,toggleReviewItem,saveAttempt,loadAttempt,storageKey} from "../../src/lib/dipifr-mock-engine.ts";
import {makeReviewReport,hasCompleteCriterionMapping} from "../../src/lib/dipifr-mock-review-score.ts";
const kits=await Promise.all(Array.from({length:15},async(_,i)=>{
  const n=String(i+1).padStart(2,"0");
  return [(await import(`../../src/data/dipifr-mock-paper-${n}.ts`))["paper"+n],(await import(`../../src/data/dipifr-mock-solution-${n}.ts`))["paper"+n+"Solutions"]];
}));
const sum=xs=>xs.reduce((n,x)=>n+x,0);
const ar=/\p{Script=Arabic}/u;
const syllabus=new Set(["IAS 2","IAS 8","IAS 10","IAS 12","IAS 16","IAS 19","IAS 20","IAS 21","IAS 23","IAS 24","IAS 27","IAS 28","IAS 32","IAS 33","IAS 36","IAS 37","IAS 38","IAS 40","IAS 41","IFRS 2","IFRS 3","IFRS 5","IFRS 6","IFRS 8","IFRS 9","IFRS 10","IFRS 11","IFRS 12","IFRS 13","IFRS 15","IFRS 16","IFRS 18","IFRS 19","IFRS for SMEs","IFRS S1","IFRS S2","Conceptual Framework","Ethics","IESBA Code"]);
const bilingual=x=>{assert.ok(x.ar.trim()&&ar.test(x.ar),JSON.stringify(x));assert.ok(x.en.trim()&&!ar.test(x.en),JSON.stringify(x));};
test("Fifteen stable distinct paper IDs and sixty distinct authored questions",()=>{
 assert.equal(new Set(kits.map(([p])=>p.id)).size,15);
 assert.equal(new Set(kits.map(([p])=>storageKey(p.id))).size,15);
 const fingerprints=kits.flatMap(([p])=>p.questions.map(q=>JSON.stringify({title:q.title,exhibits:q.exhibits,parts:q.parts.map(part=>part.requirement)})));
 assert.equal(fingerprints.length,60);assert.equal(new Set(fingerprints).size,60);
});
for(const [p,solutions] of kits.slice(10)) test(`Paper ${p.number}: scenario, rubric, bilingual and syllabus integrity`,()=>{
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
   for(const mark of a.marking){assert.ok(!markIds.has(mark.id));markIds.add(mark.id);assert.ok(mark.marks>0);}
   for(const t of a.tables??[]){bilingual(t.title);for(const row of t.rows){assert.equal(row.length,t.headers.length);for(const v of row)assert.ok(typeof v.ar==="string"&&typeof v.en==="string");}}
  }
 }
 assert.equal(sum(p.questions.flatMap(q=>q.parts.map(x=>x.marks))),100);
});

for(const [p,solutions] of kits)test(`Paper ${p.number}: self-assessment thresholds, no leaks, per-standard missed marks and saved review`,()=>{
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

test("All five newly displayed Q1 statement totals reconcile to independent expected figures",()=>{
 const number=x=>Number(x.replaceAll(",","").replace(/\((.*)\)/,"-$1").replace("–","0"));
 const table=n=>kits[n-1][1][0].parts[0].tables[0].rows;
 const value=(rows,label)=>{const r=rows.find(row=>row[0].en===label);assert.ok(r,label);return number(r.at(-1).en);};
 const s11=table(11),s13=table(13),s15=table(15);
 for(const [rows,assets,equity,liabilities] of [[s11,19850,14384,5466],[s13,19670,12850,6820],[s15,27915,19440,8475]]){
  assert.equal(value(rows,"Total assets"),assets);
  assert.equal(value(rows,"Total equity"),equity);
  assert.equal(value(rows,"Total liabilities"),liabilities);
  assert.equal(value(rows,"Total equity and liabilities"),assets);
  assert.equal(assets-equity-liabilities,0);
 }
 const p12=table(12); assert.equal(value(p12,"Profit for the year"),3270); assert.equal(value(p12,"Owners of parent"),3045);assert.equal(value(p12,"Non-controlling interests"),225);
 assert.equal(value(p12,"Profit for the year")-value(p12,"Owners of parent")-value(p12,"Non-controlling interests"),0);
 const sce=table(14).map(row=>row.slice(1).map(x=>number(x.en)));
 for(const row of sce){assert.equal(sum(row.slice(0,6)),row[6]);assert.equal(row[6]+row[7],row[8]);}
 for(let j=0;j<sce[0].length;j++)assert.equal(sum(sce.slice(0,-1).map(r=>r[j])),sce.at(-1)[j]);
 assert.deepEqual(sce.at(-1).slice(-3),[13954,925,14879]);
});
