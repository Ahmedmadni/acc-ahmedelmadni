import assert from "node:assert/strict";
import test from "node:test";
import {getStandardBySlug} from "../../src/data/ifrs-standards.ts";
import {createAttempt,submitAttempt,toggleReviewItem,saveAttempt,loadAttempt,storageKey} from "../../src/lib/dipifr-mock-engine.ts";
import {makeReviewReport,hasCompleteCriterionMapping,criterionStandard} from "../../src/lib/dipifr-mock-review-score.ts";
const kits=await Promise.all(Array.from({length:25},async(_,i)=>{
  const n=String(i+1).padStart(2,"0");
  return [(await import(`../../src/data/dipifr-mock-paper-${n}.ts`))["paper"+n],(await import(`../../src/data/dipifr-mock-solution-${n}.ts`))["paper"+n+"Solutions"]];
}));
const sum=xs=>xs.reduce((n,x)=>n+x,0);
const ar=/\p{Script=Arabic}/u;
const syllabus=new Set(["IAS 2","IAS 8","IAS 10","IAS 12","IAS 16","IAS 19","IAS 20","IAS 21","IAS 23","IAS 24","IAS 27","IAS 28","IAS 32","IAS 33","IAS 36","IAS 37","IAS 38","IAS 40","IAS 41","IFRS 2","IFRS 3","IFRS 5","IFRS 6","IFRS 8","IFRS 9","IFRS 10","IFRS 11","IFRS 12","IFRS 13","IFRS 15","IFRS 16","IFRS 18","IFRS 19","IFRS for SMEs","IFRS S1","IFRS S2","Conceptual Framework","Ethics","IESBA Code"]);
const bilingual=x=>{assert.ok(x.ar.trim()&&ar.test(x.ar),JSON.stringify(x));assert.ok(x.en.trim()&&!ar.test(x.en),JSON.stringify(x));};
test("Twenty-five stable distinct paper IDs and one hundred distinct authored questions",()=>{
 assert.equal(new Set(kits.map(([p])=>p.id)).size,25);
 assert.equal(new Set(kits.map(([p])=>storageKey(p.id))).size,25);
 const fingerprints=kits.flatMap(([p])=>p.questions.map(q=>JSON.stringify({title:q.title,exhibits:q.exhibits,parts:q.parts.map(part=>part.requirement)})));
 assert.equal(fingerprints.length,100);assert.equal(new Set(fingerprints).size,100);
});
for(const [p,solutions] of kits.slice(20)) test(`Paper ${p.number}: scenario, rubric, bilingual and syllabus integrity`,()=>{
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

for(const [p,solutions] of kits.slice(20))test(`Paper ${p.number}: self-assessment thresholds, no leaks, per-standard missed marks and saved review`,()=>{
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
 for(const [p] of kits.slice(20)){
   const words=p.questions.map(q=>qwords(q).length);
   assert.ok(words.every(n=>n>=200&&n<=700),`Paper ${p.number}: ${words}`);
   assert.ok(sum(words)>=1200&&sum(words)<=2100,`Paper ${p.number}: ${sum(words)} words`);
   assert.ok([4,5].includes(p.questions[0].exhibits.length));
 }
 for(const [i,a] of all.entries())if(a.p>=21)for(const b of all.slice(0,i)){
   const shared=[...a.sh].filter(x=>b.sh.has(x)).length;
   assert.ok(shared/(a.sh.size+b.sh.size-shared)<0.35,`Near-identical normalized wording: ${a.p}-${a.q.number} vs ${b.p}-${b.q.number}`);
 }
});

test("Five Q1 statements independently reconstruct and display zero reconciliation without rounding plugs",()=>{
 const number=s=>Number(s.replaceAll(",","").replace(/^\((.*)\)$/,"-$1").replace(/[–—]/,"0"));
 const rows=n=>kits[n-1][1][0].parts[0].tables.flatMap(t=>t.rows);
 const value=(n,label)=>{const r=rows(n).find(row=>row[0].en===label);assert.ok(r,`Missing paper ${n}: ${label}`);return number(r.at(-1).en);};
 // 21: proportionate NCI, fair-value calibration plant, upstream undepreciated land,
 // parent major-inspection component and complete elimination of intragroup ECL.
 const acq21=2000+2400+400,gw21=4800+0.25*acq21-acq21;
 const post21=3040-2400-400/4-(700-540);
 const nci21=0.25*(acq21+post21);
 const re21=8290+240-60-240/3/2+30+0.75*post21;
 const assets21=8600+3960+400-400/4+240-60-240/3/2-(700-540)+gw21+1900+1180+1400+860+820+340;
 const equity21=6000+re21+nci21,liab21=1800+2000+700;
 assert.deepEqual([assets21,equity21,liab21],[20540,16040,4500]);
 assert.equal(value(21,"Total assets"),assets21);assert.equal(value(21,"Total equity"),equity21);assert.equal(value(21,"Total liabilities"),liab21);assert.equal(value(21,"Total equity and liabilities"),assets21);
 assert.equal(assets21-equity21-liab21,0);
 // 22: both directions across years; prior downstream gain released and current
 // upstream unsold profit eliminated; recurring acquisition-date depreciation.
 const rev22=12600+5400-900,cos22=7600+3300-900-(360-270)+(280-200)*0.5+(1440-960)/6;
 const op22=rev22-cos22-850-350-1300-630+150,profit22=op22-300-120-560-200;
 const nci22=0.25*(800-(280-200)*0.5-(1440-960)/6);
 assert.deepEqual([profit22,profit22-nci22,nci22],[2910,2740,170]);
 assert.equal(value(22,"Profit for the year"),profit22);assert.equal(value(22,"Profit attributable to owners of parent"),profit22-nci22);assert.equal(value(22,"Profit attributable to NCI"),nci22);assert.equal(profit22-(profit22-nci22)-nci22,0);
 // 23: acquisition-date inventory DTL reversed after sale, net revaluation OCI
 // and unrecognised lease with unequal year-end payments.
 const acq23=2000+1000+400-100,gw23=3400+0.2*acq23-acq23-200;
 const subPost23=2150-1000-400+100,oci23=600-150;
 const lease23=385/1.1+847/(1.1**2),dep23=lease23/2,interest23=lease23*0.1;
 const netLease23=lease23+interest23-385,leaseCorrection=385-dep23-interest23;
 const re23=5950+leaseCorrection-200+0.8*subPost23,nci23=0.2*(acq23+subPost23+oci23);
 const equity23=6000+re23+0.8*oci23+nci23,assets23=9000+4700+lease23-dep23+gw23+1100+850+1300+700-300+750+350,liab23=2200+1300+netLease23+1400+550-300+150;
 assert.deepEqual([Math.round(assets23),Math.round(equity23),Math.round(liab23)],[19535,13465,6070]);assert.ok(Math.abs(assets23-equity23-liab23)<1e-8);
 // 24: restate opening provision/DT, realise part of prior upstream machinery gain,
 // transfer FVOCI and revaluation reserve without recycling, bonus issue and distributions.
 const opening24=4800+1050+3100+540+160+900-(160-40);
 const profit24=1680+760-108+(500-300)/5,nciProfit24=0.25*(760+(500-300)/5);
 const oci24=-80+160+36,distributions24=300+0.25*144;
 const cap24=4800+240,premium24=1050-240,reserve24=540-80+0.75*160-30-0.75*24;
 const re24=3100-0.75*(160-40)+profit24-nciProfit24+30+0.75*24+160+36-300;
 const nci24=900-0.25*(160-40)+nciProfit24+0.25*160-0.25*144;
 const end24=cap24+premium24+re24+reserve24+nci24;
 assert.deepEqual([opening24,profit24,oci24,cap24,premium24,re24,reserve24,nci24,end24],[10430,2372,116,5040,810,5126,532,1074,12582]);
 assert.equal(opening24+profit24+oci24-distributions24-end24,0);
 // 25: entire subsidiary disposal (not discontinued); time-specific P&L. Retain
 // post-loss external sale and release downstream stock profit through net assets sold.
 const fvDep25=240/4*8/12,net25=3600+240+730-160-fvDep25,unreal25=(540-360)/3,nci25=0.25*net25;
 const gw25=2900+0.25*3200-3200-80,gain25=3800+nci25-(net25-unreal25)-gw25;
 const revenue25=13600+4800-540,cos25=9300+3060-540+unreal25+fvDep25;
 const profit25=revenue25-cos25-620-260-1080-490+gain25+180+40-120-360-100-620-200;
 const nciP25=0.25*(730-fvDep25),owners25=profit25-nciP25;
 assert.deepEqual([gain25,profit25,owners25,nciP25],[162.5,2472.5,2300,172.5]);
 assert.equal(value(25,"Gain on disposal of subsidiary"),gain25);assert.equal(value(25,"Profit for year"),profit25);assert.equal(value(25,"Attributable to owners"),owners25);assert.equal(value(25,"Attributable to NCI"),nciP25);assert.equal(profit25-owners25-nciP25,0);
 // Check 23 and 24 displayed total rows separately, after independent arithmetic.
 assert.equal(value(23,"Total assets"),Math.round(assets23));
 assert.equal(value(23,"Total equity"),Math.round(equity23));
 assert.equal(value(23,"Total liabilities"),Math.round(liab23));
 assert.equal(value(23,"Total equity and liabilities"),Math.round(assets23));
 assert.equal(value(24,"Restated opening"),opening24);
 assert.equal(value(24,"Profit for the year"),profit24);
 assert.equal(value(24,"Net revaluation OCI")+value(24,"Equity instrument OCI"),oci24);
 assert.equal(value(24,"Closing equity"),end24);
 const closing=rows(24).find(r=>r[0].en==="Closing equity").slice(1).map(c=>number(c.en));
 assert.deepEqual(closing,[cap24,premium24,re24,reserve24,0,end24-nci24,nci24,end24]);
});
