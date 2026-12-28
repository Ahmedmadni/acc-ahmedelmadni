import assert from "node:assert/strict";
import test from "node:test";
import { iasEpsHeldSaleTopicWorkbooks as workbooks } from "../../src/components/library/ias-eps-held-sale-topic-workbooks.ts";
const expectedTotals={"IAS 33":Array(12).fill(0),"IFRS 5":[0,0,260000,480000,620000,100000,50000,50000,300000,0,0,0]};
const expectedTopics={"IAS 33":9,"IFRS 5":8};
test("Original bilingual EPS and held-for-sale cases: balanced journals and justified no-entry analyses",()=>{
 let cases=0,journals=0,noJournal=0;const ids=new Set();
 for(const [code,topics] of Object.entries(workbooks)){assert.equal(topics.length,expectedTopics[code]);const totals=[];for(const {sheet,review} of topics){assert.ok(!ids.has(sheet.id));ids.add(sheet.id);for(const field of [sheet.title,sheet.summary,review.exam,review.lens.why,review.lens.trap])assert.ok(field.ar&&field.en);assert.equal(review.working.length,sheet.cases.length);sheet.cases.forEach((c,i)=>{cases++;assert.ok(c.prompt.ar&&c.prompt.en);assert.equal(c.calculation.filter(x=>"math" in x).length,review.working[i].steps.length);assert.ok(c.ref.includes(code)||/(IAS 33|IFRS 5)/.test(c.ref));const dr=c.journals.reduce((n,row)=>n+row.debit,0),cr=c.journals.reduce((n,row)=>n+row.credit,0);assert.equal(dr,cr);totals.push(dr);if(review.entryModes[i]==="reconciliation"){assert.equal(c.journals.length,0);noJournal++;}else{assert.ok(dr>0);journals++;}assert.equal(review.entryUnits[i],"sar");});}assert.deepEqual(totals,expectedTotals[code]);}
 assert.equal(ids.size,17);assert.equal(cases,24);assert.equal(journals,7);assert.equal(noJournal,17);
});
test("Independent IAS 33 weighted shares, rights and diluted EPS arithmetic",()=>{
 const round=n=>Math.round(n*100)/100;
 assert.equal(600000-90000-30000-12000,468000);assert.equal(468000/200000,2.34);
 assert.equal(120000*3/12+180000*6/12+150000*3/12,157500);assert.equal(round(510000/157500),3.24);
 assert.equal(160000*5/4,200000);assert.equal(500000/200000,2.5);assert.equal(360000/200000,1.8);
 assert.equal(400000*2,800000);assert.equal(640000/800000,.8);assert.equal(560000/800000,.7);
 assert.equal(230000/4,57500);assert.equal((4*5+3)/5,4.6);assert.equal(Math.round(230000*5/4.6),250000);assert.equal((250000+287500)/2,268750);assert.equal(537500/268750,2);
 assert.equal(-90000/100000,-.9);assert.equal(-90000/120000,-.75);assert.equal(60000/100000,.6);
 assert.equal(30000*.8,24000);assert.equal(round(384000/140000),2.74);assert.equal((100000+140000)/2,120000);assert.equal(288000/120000,2.4);assert.equal(20000*.8,16000);assert.equal(round(304000/140000),2.17);
 assert.equal((30000-30000*4/10)/2,9000);assert.equal(round(240000/109000),2.2);
 assert.equal(300000/120000,2.5);assert.ok(392000/170000>320000/140000);assert.equal(round(320000/140000),2.29);
 assert.equal(120000/120000,1);assert.equal(-180000/120000,-1.5);assert.equal(-60000/120000,-.5);
 assert.equal(370000/200000,1.85);assert.equal(400000/200000,2);assert.equal(round(380000/220000),1.73);assert.equal(round(410000/220000),1.86);assert.equal(round(30000/220000),.14);
 assert.ok(workbooks["IAS 33"].every(({sheet,review})=>sheet.cases.every((c,i)=>c.journals.length===0&&review.entryModes[i]==="reconciliation")));
});
test("Independent IFRS 5 measurement, group allocation and discontinuation arithmetic",()=>{
 assert.equal(Math.min(200000,210000),200000);assert.equal(Math.min(140000,150000),140000);
 assert.equal(250000-10000,240000);assert.equal(260000-240000,20000);assert.equal(480000/8*6/12,30000);assert.equal(430000-15000,415000);assert.equal(480000-30000-415000,35000);
 assert.equal(560000-500000,60000);assert.equal(560000-20000,540000);
 assert.equal(40000+160000+80000+50000+30000-60000,300000);assert.equal(300000-200000,100000);assert.equal(60000*160000/240000,40000);assert.equal(60000*80000/240000,20000);assert.ok(160000-40000<130000);assert.equal(120000+60000+50000+30000-60000,200000);
 assert.equal(80000-10000,70000);assert.equal(200000+70000-50000,220000);assert.equal(220000-180000,40000);
 assert.equal(Math.min(165000-100000,50000),50000);assert.equal(100000+50000,150000);
 assert.equal(360000-360000/6,300000);assert.equal(Math.min(300000,280000),280000);assert.equal(300000-280000,20000);assert.equal(280000/5,56000);
 assert.equal(600000-500000-25000-(60000-15000),30000);assert.equal(-10000-30000,-40000);assert.equal(20000+40000,60000);assert.equal(50000-20000,30000);assert.equal(30000-8000-5000,17000);
});
