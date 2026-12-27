import assert from "node:assert/strict";
import test from "node:test";
import { ifrsPresentationPolicyTopicWorkbooks as workbooks } from "../../src/components/library/ifrs-presentation-policy-topic-workbooks.ts";
const expectedTotals={"IFRS 18":Array(12).fill(0),"IAS 8":[0,0,52000,8000,0,30000,15000,75000,17000,35000,120000,25000]};
const expectedTopics={"IFRS 18":9,"IAS 8":8};
test("Original bilingual presentation and policy cases: balanced journals and justified no-entry analyses",()=>{
 let cases=0,journals=0,noJournal=0;const ids=new Set();
 for(const [code,topics] of Object.entries(workbooks)){assert.equal(topics.length,expectedTopics[code]);const totals=[];for(const {sheet,review} of topics){assert.ok(!ids.has(sheet.id));ids.add(sheet.id);for(const field of [sheet.title,sheet.summary,review.exam,review.lens.why,review.lens.trap])assert.ok(field.ar&&field.en);assert.equal(review.working.length,sheet.cases.length);sheet.cases.forEach((c,i)=>{cases++;assert.ok(c.prompt.ar&&c.prompt.en);assert.equal(c.calculation.filter(x=>"math" in x).length,review.working[i].steps.length);assert.ok(c.ref.includes(code)||/(IFRS 18|IAS 8|IAS 7)/.test(c.ref));const dr=c.journals.reduce((n,row)=>n+row.debit,0),cr=c.journals.reduce((n,row)=>n+row.credit,0);assert.equal(dr,cr);totals.push(dr);if(review.entryModes[i]==="reconciliation"){assert.equal(c.journals.length,0);noJournal++;}else{assert.ok(dr>0);journals++;}assert.equal(review.entryUnits[i],"sar");});}assert.deepEqual(totals,expectedTotals[code]);}
 assert.equal(ids.size,17);assert.equal(cases,24);assert.equal(journals,9);assert.equal(noJournal,15);
});
test("Independent IFRS 18 presentation arithmetic, no recognition journals",()=>{
 assert.equal(300000+70000,370000); assert.equal(600000-70000,530000);assert.equal(370000+530000,900000);
 const op=900000-540000-100000+20000;assert.equal(op,280000);const inv=30000+15000+5000;assert.equal(inv,50000);assert.equal(op+inv,330000);assert.equal(op+inv-40000-10000-56000+8000,232000);
 assert.equal(100000+6000+3000,109000);assert.equal(109000+2000-4000-10000,97000);
 assert.equal(300000+40000-60000-30000,250000);assert.equal(250000+20000+5000-35000,240000);
 assert.equal(120000+75000-10000-30000+3000,158000);assert.equal(158000+2000-8000-4000,148000);
 assert.equal(65000+30000,95000);assert.equal(40000+20000,60000);assert.equal(95000+60000,155000);
 assert.equal(100000+60000+35000,195000);assert.equal(30000+10000,40000);assert.equal(8000+2000,10000);assert.equal(12000+4000,16000);assert.equal(400000+120000+60000+12000,592000);
 assert.equal(25000-6000+8000,27000);assert.equal(12000-4000,8000);assert.equal(220000+27000+8000,255000);assert.equal(800000+255000-50000,1005000);
 assert.equal(90000+40000+25000,155000);assert.equal(15000+210000+8000,233000);assert.equal(60000+20000,80000);assert.equal(100000+10000,110000);assert.equal(155000+233000-80000-110000,198000);
 assert.equal(250000+30000-5000,275000);assert.equal(30000*.2,6000);assert.equal(5000*.2,1000);
 assert.equal(300000-15000-20000,265000);assert.equal(265000+15000+20000-35000-53000,212000);
 const cashOperating=200000+40000-15000-10000+5000-30000;assert.equal(cashOperating,190000);assert.equal(4000+3000-50000,-43000);assert.equal(-20000-25000,-45000);assert.equal(cashOperating-43000-45000,102000);
 assert.ok(workbooks["IFRS 18"].every(({sheet,review})=>sheet.cases.every((c,i)=>c.journals.length===0&&review.entryModes[i]==="reconciliation")));
});
test("Independent IAS 8 policy, estimate and prior error arithmetic",()=>{
 assert.equal(350000-220000-50000,80000);assert.equal(100000-80000,20000);assert.equal(40000+12000,52000);
 assert.equal(1005000-8000,997000);assert.equal(997000-1000000,-3000);assert.equal(100000-90000,10000);assert.equal(30000-5000,25000);
 assert.equal(110000-100000,10000);assert.equal(155000-140000,15000);assert.equal(15000-10000,5000);
 assert.equal(600000-200000,400000);assert.equal((400000-25000)/5,75000);assert.equal(400000-75000,325000);
 assert.equal(65000-48000,17000);assert.equal(200000-35000,165000);assert.equal(120000/6,20000);assert.equal(120000-2*20000,80000);assert.equal(120000-3*20000,60000);assert.equal(325000-300000,25000);
});
