import assert from "node:assert/strict";
import test from "node:test";
import { iasTaxImpairmentTopicWorkbooks as workbooks } from "../../src/components/library/ias-tax-impairment-topic-workbooks.ts";

const expectedTotals = {
  "IAS 12": [76000,201000,0,14000,1000,18000,72000,12000,144000,844000,0,0],
  "IAS 36": [0,0,30000,40000,60000,40000,130000,60000,56000,20000,40000,0],
};
test("Original bilingual cases: journal sets balance and measurement-only analyses invent no journal",()=>{
 const ids=new Set();let cases=0,journals=0,noJournal=0;
 for(const [code,topics] of Object.entries(workbooks)){assert.equal(topics.length,code==="IAS 12"?9:8);const totals=[];for(const {sheet,review} of topics){assert.ok(!ids.has(sheet.id));ids.add(sheet.id);for(const field of [sheet.title,sheet.summary,review.exam,review.lens.why,review.lens.trap])assert.ok(field.ar&&field.en);assert.equal(review.working.length,sheet.cases.length);sheet.cases.forEach((c,i)=>{cases++;assert.ok(c.prompt.ar&&c.prompt.en);assert.equal(c.calculation.filter(x=>"math" in x).length,review.working[i].steps.length);assert.ok(c.ref.includes(code)||c.ref.includes("IAS 12")||c.ref.includes("IAS 36"));const d=c.journals.reduce((a,r)=>a+r.debit,0),cr=c.journals.reduce((a,r)=>a+r.credit,0);assert.equal(d,cr);totals.push(d);if(review.entryModes[i]==="reconciliation"){assert.equal(c.journals.length,0);noJournal++;}else{assert.ok(d>0);journals++;}assert.equal(review.entryUnits[i],"sar");});}assert.deepEqual(totals,expectedTotals[code]);}
 assert.equal(ids.size,17);assert.equal(cases,24);assert.equal(journals,18);assert.equal(noJournal,6);
});
test("Independent IAS 36 arithmetic: recoverable amount, VIU, individual impairment, CGU floors, NCI allocation and reversal cap",()=>{
 assert.equal(500000-Math.max(470000,460000),30000);
 assert.equal(Math.round(110000/1.1+121000/1.1**2),200000);assert.equal(240000-200000,40000);
 assert.equal(260000-200000,60000);assert.equal(200000/4,50000);assert.equal(150000-110000,40000);assert.equal(40000-25000,15000);
 assert.equal(360000-230000,130000);assert.equal(130000-60000,70000);assert.equal(70000-25000,45000);
 assert.equal(100000+400000-440000,60000);assert.equal(60000*.8,48000);assert.equal(60000*.2,12000);
 assert.equal(80000/.8,100000);assert.equal(100000+400000-430000,70000);assert.equal(70000*.8,56000);
 assert.equal(Math.min(155000,140000)-120000,20000);assert.equal(140000/4,35000);
 assert.equal(Math.min(160000,150000)-110000,40000);assert.equal(40000-15000,25000);
});
test("Independent IAS 12 arithmetic: tax bases, rate and recognition locations",()=>{
 assert.equal(400000+10000-20000+30000-50000,370000);assert.equal(370000*.2+2000,76000);assert.equal(76000-30000,46000);assert.equal(74000-2000,72000);
 assert.equal(50000*.1,5000);assert.equal(80000*.1,8000);assert.equal(8000-5000,3000);assert.equal(80000-50000,30000);
 assert.equal((140000-95000)*.2,9000);assert.equal(25000*.2,5000);assert.equal(9000-5000,4000);
 assert.equal(30000*.2+20000*.25,11000);assert.equal(12000-11000,1000);
 assert.equal(Math.min(150000,40000+50000)*.2,18000);assert.equal((150000-90000)*.2,12000);
 assert.equal((260000-200000)*.2,12000);assert.equal(60000-12000,48000);assert.equal(10000*.2,2000);assert.equal(10000-2000,8000);
 assert.equal(120000*.2,24000);assert.equal(70000*.2,14000);assert.equal(50000*.2,10000);
 assert.equal(100000*.2,20000);assert.equal(600000+100000-20000,680000);assert.equal(800000-680000,120000);assert.equal(100000/5,20000);assert.equal((100000-20000)*.2,16000);assert.equal(20000-16000,4000);
 assert.equal(200000*.2,40000);assert.equal(50000*.2,10000);assert.equal(14000-9000,5000);assert.equal(11000-3000,8000);assert.equal(200000*.2+10000*.2,42000);assert.equal(42000/200000,.21);
});
