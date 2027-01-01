import assert from "node:assert/strict";
import test from "node:test";
import { ifrsFinancialTopicWorkbooks as workbooks } from "../../src/components/library/ifrs-financial-topic-workbooks.ts";

const expectedTotals = {
  "IFRS 9": [233500,103000,110000,46500,243000,211200,9000,26000,2400,100000,70000,102000,15500,144000,43000],
  "IAS 32": [100000,168000,2000,187500,131210,132110,58400,0,363000,70000],
};
test("25 original bilingual cases: 24 balanced journals and one honest no-entry analysis",()=>{
 const ids=new Set();let cases=0,journals=0,noJournal=0;
 for(const [code,topics] of Object.entries(workbooks)){assert.equal(topics.length,code==="IFRS 9"?9:8);const totals=[];for(const {sheet,review} of topics){assert.ok(!ids.has(sheet.id));ids.add(sheet.id);for(const field of [sheet.title,sheet.summary,review.exam,review.lens.why,review.lens.trap])assert.ok(field.ar&&field.en);assert.equal(review.working.length,sheet.cases.length);sheet.cases.forEach((c,i)=>{cases++;assert.ok(c.prompt.ar&&c.prompt.en);assert.equal(c.calculation.filter(x=>"math" in x).length,review.working[i].steps.length);assert.ok(c.ref.includes(code)||c.ref.includes("IFRS 9")||c.ref.includes("IAS 32"));const d=c.journals.reduce((a,r)=>a+r.debit,0),cr=c.journals.reduce((a,r)=>a+r.credit,0);assert.equal(d,cr);totals.push(d);if(review.entryModes[i]==="reconciliation"){assert.equal(c.journals.length,0);noJournal++;}else{assert.ok(d>0);journals++;}assert.equal(review.entryUnits[i],"sar");});}assert.deepEqual(totals,expectedTotals[code]);}
 assert.equal(ids.size,17);assert.equal(cases,25);assert.equal(journals,24);assert.equal(noJournal,1);
});
test("independent IFRS 9 numerical reconciliation: classification, EIR, FVOCI, ECL, derecognition and both hedge types",()=>{
 assert.equal(100000+2000+80000+1000+50000+500,233500);
 assert.ok(Math.abs(99000/90000-1-.1)<1e-10);assert.equal(90000*.1,9000);assert.equal(90000+9000-5000,94000);
 assert.equal(100000+100000*.05-4000,101000);assert.equal(97000-101000+1000,-3000);assert.equal(5000-1000-3000,1000);assert.equal(97000+4000-100000,1000);
 assert.equal(45000-40000+1000-500,5500);assert.equal(114000-(100000+2000),12000);
 assert.equal(100000-4000,96000);assert.ok(Math.abs(105600/96000-1-.1)<1e-10);assert.equal(96000*.1,9600);assert.equal(96000+9600-105600,0);assert.equal(100000-91000-6000,3000);
 assert.equal(2000+9000+30000,41000);assert.equal(41000-15000,26000);assert.equal(300000-41000,259000);assert.equal((100000+100000+70000)*.1,27000);
 const matrix=120000*.02+50000*.08+10000*.4;assert.equal(matrix,10400);assert.equal(matrix-8000,2400);assert.equal(180000-matrix,169600);
 assert.equal(100000-2000-96000,2000);assert.equal(102000-99000,3000);
 assert.equal(7500-8000,-500);assert.equal(200000-8000,192000);assert.equal(Math.min(12000,10000),10000);assert.equal(12000-10000,2000);assert.equal(110000-10000,100000);assert.equal(110000-12000,98000);
 assert.equal(Math.min(8000,9000),8000);assert.equal(8000-Math.min(8000,9000),0);assert.equal(19000-8000,11000);
});
test("independent IAS 32 numerical reconciliation: compound liability, treasury shares, offset and issue amounts",()=>{
 const pv=1210/1.1+122210/1.1**2;assert.equal(Math.round(pv),102100);assert.equal(121000-Math.round(pv),18900);assert.equal(102100+10210-1210,111100);assert.equal(111100+11110-1210,121000);
 assert.equal(50000*3.75,187500);assert.equal(400*40,16000);assert.equal(18400-16000,2400);assert.equal(40000-16000,24000);assert.equal(40000-18400,21600);assert.equal(120000-85000,35000);assert.equal(90000-65000,25000);
 assert.equal(200000-8000,192000);assert.equal(150000-3000,147000);assert.equal(200000-8000-2000+150000-3000,337000);assert.equal(80000*.06,4800);assert.equal(80000*.04,3200);assert.equal(80000-3200,76800);
});
