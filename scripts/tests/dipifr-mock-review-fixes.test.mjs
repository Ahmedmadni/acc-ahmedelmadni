import test from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import { createAttempt, submitAttempt, toggleReviewItem } from "../../src/lib/dipifr-mock-engine.ts";
import { makeReviewReport } from "../../src/lib/dipifr-mock-review-score.ts";
import { questionReviewLinks, canonicalStandard } from "../../src/lib/dipifr-mock-links.ts";
import { normalizeShowOrdinal } from "../../src/lib/dipifr-mock-review-display.ts";
import { getStandardBySlug, standardPath, standardSlug } from "../../src/data/ifrs-standards.ts";
import { accaPastExams, accaPastIndex } from "../../src/data/dipifr-acca-past-exams.ts";
const kits=[];
for(let i=1;i<=30;i++){
 const n=String(i).padStart(2,"0");
 kits.push([(await import(`../../src/data/dipifr-mock-paper-${n}.ts`))[`paper${n}`],(await import(`../../src/data/dipifr-mock-solution-${n}.ts`))[`paper${n}Solutions`]]);
}
test("All original stems, exhibits, arithmetic, SHOW, EXPLAIN, rubrics, IDs and marks match main d4b2824",()=>{
 const questions=[],answers=[];
 for(const [p,sols] of kits){
  questions.push({id:p.id,number:p.number,session:p.session,durationMinutes:p.durationMinutes,questions:p.questions.map(q=>({id:q.id,number:q.number,title:q.title,standards:q.standards,exhibits:q.exhibits.map(e=>({title:e.title,paragraphs:e.paragraphs,table:e.table})),parts:q.parts.map(x=>({id:x.id,marks:x.marks,requirement:x.requirement}))}))});
  answers.push(sols.map(s=>({questionId:s.questionId,parts:s.parts})));
 }
 const hash=x=>createHash("sha256").update(JSON.stringify(x)).digest("hex");
 assert.equal(hash(questions),"057442372e913c990ef03271cfd680f1ab5cc88697ccf149d8462604ecda15e1");
 assert.equal(hash(answers),"fee82b1458697268b55647703fa18af238e1c2c66afe464ce6b96118c48197d8");
 assert.equal(questions.flatMap(p=>p.questions).length,120);
});
test("No empty part labels; only identified historical enrichment parts tagged",()=>{
 const marked=[];
 for (const [p] of kits) for (const q of p.questions) for (const part of q.parts){
   assert.ok(part.label.trim(),`Blank label ${p.number} ${part.id}`);
   if(part.enrichment){assert.ok(part.enrichment.ar.trim()&&part.enrichment.en.trim());marked.push(`${p.number}:${part.id}`)}
 }
 assert.deepEqual(marked,["2:q3b","2:q3c","3:q1a","4:q1a","4:q4a","5:q1a","5:q3c"]);
 assert.equal(kits[6][0].questions[0].parts[0].label,"Required");
 assert.equal(normalizeShowOrdinal("١. ٢٠٠ × ٣ = ٦٠٠",7),"1. ٢٠٠ × ٣ = ٦٠٠");
 assert.equal(normalizeShowOrdinal("١. ٢٠٠ × ٣ = ٦٠٠",8),"١. ٢٠٠ × ٣ = ٦٠٠");
 assert.equal(normalizeShowOrdinal("٣٠٠ × ٥ = ١٥٠٠",7),"٣٠٠ × ٥ = ١٥٠٠");
});
test("All 120 questions expose exactly the declared standards, one glossary and canonical ethics; no wrong destinations",()=>{
 let count=0;
 for(const [p,sols] of kits)for(const q of p.questions){
  const solution=sols.find(s=>s.questionId===q.id);
  const links=questionReviewLinks(q,solution);
  assert.deepEqual(links.filter(l=>l.standard!=="Glossary").map(l=>l.standard).sort(),[...new Set(q.standards.map(canonicalStandard))].sort(),`${p.number}/${q.id}`);
  assert.equal(links.filter(l=>l.href==="/library/glossary").length,1);
  assert.equal(new Set(links.map(l=>l.href)).size,links.length);
  for(const link of links){
    if(link.standard==="IESBA Code")assert.equal(link.href,"https://www.ethicsboard.org/iesba-code");
    if(/^IAS \d+$|^IFRS \d+$/.test(link.standard)){const topic=getStandardBySlug(standardSlug(link.standard));assert.ok(topic);assert.equal(link.href,standardPath(topic.code));}
  }
  count++;
 }
 assert.equal(count,120);
});
test("Unmarked submitted state is neither fail nor pass, exact first mark and complete marks unchanged",()=>{
 for(const [p,sols] of kits){
  let a=submitAttempt(createAttempt(p.id,p.questions.map(q=>q.id),"practice",1700000000000),1700000000001,"manual");
  let r=makeReviewReport(p,a,sols);
  assert.equal(r.markedCount,0);assert.equal(r.passed,null);assert.equal(r.earned,0);assert.equal(r.possible,100);
  const first=sols[0].parts[0].marking[0];
  a=toggleReviewItem(a,sols[0].questionId,first.id,1700000000002);
  r=makeReviewReport(p,a,sols);assert.equal(r.markedCount,1);assert.equal(r.earned,first.marks);assert.equal(r.passed,false);
  a=toggleReviewItem(a,sols[0].questionId,first.id,1700000000003);
  assert.equal(makeReviewReport(p,a,sols).passed,null);
  for(const s of sols)for(const mark of s.parts.flatMap(x=>x.marking))a=toggleReviewItem(a,s.questionId,mark.id,1700000000004);
  r=makeReviewReport(p,a,sols);assert.equal(r.earned,100);assert.equal(r.passed,true);assert.equal(r.missed.length,0);
 }
});
test("Official ACCA index has exactly six dated sessions, 24 original topic summaries and twelve official links",()=>{
 assert.equal(new URL(accaPastIndex).hostname,"www.accaglobal.com");
 assert.deepEqual(accaPastExams.map(s=>s.key),["Dec23","Jun24","Dec24","Jun25","Dec25","Jun26"]);
 const urls=[];
 for(const s of accaPastExams){
  assert.equal(s.topics.length,4);
  assert.ok(s.topics.every(t=>t.ar.trim()&&t.en.trim()));
  const q=new URL(s.questionUrl),a=new URL(s.answerUrl);
  assert.equal(q.hostname,"www.accaglobal.com");assert.equal(q.pathname,"/bin/specimenexam");assert.equal(q.searchParams.get("c"),"IFR_INT_Sample_"+s.key);
  assert.equal(a.hostname,"www.accaglobal.com");assert.match(a.pathname,/^\/content\/dam\/acca\/global\/PDF-students\/ifr\/ifrint\/exampapers\//);
  assert.match(a.pathname,/\.pdf$/);urls.push(q.href,a.href);
 }
 assert.equal(new Set(urls).size,12);
});
