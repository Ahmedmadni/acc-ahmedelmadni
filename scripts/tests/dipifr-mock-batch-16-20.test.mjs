import assert from "node:assert/strict";
import test from "node:test";
import {getStandardBySlug} from "../../src/data/ifrs-standards.ts";
import {createAttempt,submitAttempt,toggleReviewItem,saveAttempt,loadAttempt,storageKey} from "../../src/lib/dipifr-mock-engine.ts";
import {makeReviewReport,hasCompleteCriterionMapping,criterionStandard} from "../../src/lib/dipifr-mock-review-score.ts";
const kits=await Promise.all(Array.from({length:20},async(_,i)=>{
  const n=String(i+1).padStart(2,"0");
  return [(await import(`../../src/data/dipifr-mock-paper-${n}.ts`))["paper"+n],(await import(`../../src/data/dipifr-mock-solution-${n}.ts`))["paper"+n+"Solutions"]];
}));
const sum=xs=>xs.reduce((n,x)=>n+x,0);
const ar=/\p{Script=Arabic}/u;
const syllabus=new Set(["IAS 2","IAS 8","IAS 10","IAS 12","IAS 16","IAS 19","IAS 20","IAS 21","IAS 23","IAS 24","IAS 27","IAS 28","IAS 32","IAS 33","IAS 36","IAS 37","IAS 38","IAS 40","IAS 41","IFRS 2","IFRS 3","IFRS 5","IFRS 6","IFRS 8","IFRS 9","IFRS 10","IFRS 11","IFRS 12","IFRS 13","IFRS 15","IFRS 16","IFRS 18","IFRS 19","IFRS for SMEs","IFRS S1","IFRS S2","Conceptual Framework","Ethics","IESBA Code"]);
const bilingual=x=>{assert.ok(x.ar.trim()&&ar.test(x.ar),JSON.stringify(x));assert.ok(x.en.trim()&&!ar.test(x.en),JSON.stringify(x));};
test("Twenty stable distinct paper IDs and eighty distinct authored questions",()=>{
 assert.equal(new Set(kits.map(([p])=>p.id)).size,20);
 assert.equal(new Set(kits.map(([p])=>storageKey(p.id))).size,20);
 const fingerprints=kits.flatMap(([p])=>p.questions.map(q=>JSON.stringify({title:q.title,exhibits:q.exhibits,parts:q.parts.map(part=>part.requirement)})));
 assert.equal(fingerprints.length,80);assert.equal(new Set(fingerprints).size,80);
});
for(const [p,solutions] of kits.slice(15)) test(`Paper ${p.number}: scenario, rubric, bilingual and syllabus integrity`,()=>{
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

for(const [p,solutions] of kits.slice(15))test(`Paper ${p.number}: self-assessment thresholds, no leaks, per-standard missed marks and saved review`,()=>{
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
 for(const [p] of kits.slice(15)){
   const words=p.questions.map(q=>qwords(q).length);
   assert.ok(words.every(n=>n>=200&&n<=700),`Paper ${p.number}: ${words}`);
   assert.ok(sum(words)>=1200&&sum(words)<=2100,`Paper ${p.number}: ${sum(words)} words`);
   assert.ok([4,5].includes(p.questions[0].exhibits.length));
 }
 for(const [i,a] of all.entries())if(a.p>=16)for(const b of all.slice(0,i)){
   const shared=[...a.sh].filter(x=>b.sh.has(x)).length;
   assert.ok(shared/(a.sh.size+b.sh.size-shared)<0.35,`Near-identical normalized wording: ${a.p}-${a.q.number} vs ${b.p}-${b.q.number}`);
 }
});

test("The five displayed Q1 statement totals agree with independently reconstructed statements",()=>{
 const number=s=>Number(s.replaceAll(",","").replace(/^\((.*)\)$/,"-$1").replace(/[–—]/,"0"));
 const table=n=>kits[n-1][1][0].parts[0].tables[0].rows;
 const value=(rows,label)=>{const r=rows.find(row=>row[0].en===label);assert.ok(r,`Missing ${label}`);return number(r.at(-1).en);};
 // 16: liability-classified earn-out, stock uplift/tax, dividend and inventory eliminations.
 const acq16=2400+1200+200-50,gw16=4800+900-acq16,post16=1800-1200-100+25;
 const re16=7100-160-60+0.8*post16,nci16=900+0.2*post16;
 const assets16=8800+4200+gw16+1800+1200+100-60+1600+1050-96-180+1000+550;
 const liabilities16=2900+1400+25+1600+1280-180+560+24,equity16=6000+re16+nci16;
 assert.deepEqual([assets16,equity16,liabilities16],[21914,14305,7609]);
 // 18: proportionate downstream unrealised gain in associate, FV depreciation and goods in transit.
 const gw18=3600+(2000+1000+400)*0.2-(2000+1000+400);
 const associate18=1200+0.3*(300-200/5/2)-18-0.3*100;
 const post18=1500-1000-400/4,nci18=0.2*(2000+1000+400+post18),re18=7400-18+0.3*(300-200/5/2)-30-40+0.8*post18;
 const assets18=10500+4000+300+gw18+associate18+1800+1000+120+1400+900-160+500+300;
 const liabilities18=3500+1500+2100+1200,equity18=6000+re18+nci18;
 assert.deepEqual([assets18,equity18,liabilities18],[22776,14476,8300]);
 // 20: control through enforceable rights, indemnity and acquired contingent liability settled.
 const acq20=4000+1600+800+400-500+300,gw20=3800+4200-acq20,post20=2435-1600+500-75-60;
 const re20=7000-120-300-100+0.45*post20,nci20=4200+0.55*post20;
 const assets20=10000+5000+725+340+gw20+1800+950-100+1900+1300-500+1300+600+200;
 const liabilities20=2000+800+920+615-300,equity20=9000+re20+nci20;
 assert.deepEqual([assets20,equity20,liabilities20],[24915,20880,4035]);
 for(const [n,assets,equity,liabilities] of [[16,assets16,equity16,liabilities16],[18,assets18,equity18,liabilities18],[20,assets20,equity20,liabilities20]]){
  const rows=table(n);
  assert.equal(value(rows,"Total assets"),assets);
  assert.equal(value(rows,"Total equity"),equity);
  assert.equal(value(rows,"Total liabilities"),liabilities);
  assert.equal(value(rows,"Total equity and liabilities"),assets);
  assert.equal(assets-equity-liabilities,0);
 }
 const p17=table(17),sub17=4800-2800-400-450-160-40-200-120-40;
 const profit17=3890+sub17-90+72;
 assert.equal(profit17,4462);assert.equal(value(p17,"Profit for the year"),profit17);
 assert.equal(value(p17,"Owners of parent"),profit17-0.2*sub17);assert.equal(value(p17,"Non-controlling interests"),0.2*sub17);
 assert.equal(value(p17,"Profit for the year")-value(p17,"Owners of parent")-value(p17,"Non-controlling interests"),0);
 const p19=table(19);
 const profit19=2250+910-160-240-120+30;
 const nci19=(910-240-120+30)*0.25,oci19=160+100+240*0.75,nciOci19=(100+240*.75)*.25;
 assert.deepEqual([profit19,profit19-nci19,nci19,oci19,profit19+oci19,nci19+nciOci19],[2670,2525,145,440,3110,215]);
 // Check both the consolidated statement and its actual displayed attribution table(s).
 const labels=kits[18][1][0].parts[0].tables.flatMap(t=>t.rows.map(r=>[r[0].en,number(r.at(-1).en)]));
 for(const amount of [2535,135,2670,440,3110,2525,145,2895,215])assert.ok(labels.some(([,v])=>v===amount),`Missing paper 19 displayed amount ${amount}`);
 assert.equal(profit19-(profit19-nci19)-nci19,0);
 assert.equal(profit19+oci19-(profit19+oci19-nci19-nciOci19)-(nci19+nciOci19),0);
});
