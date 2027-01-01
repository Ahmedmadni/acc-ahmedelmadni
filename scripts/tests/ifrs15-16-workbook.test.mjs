import test from "node:test";
import assert from "node:assert/strict";
import { ifrsTopicWorkbooks } from "../../src/components/library/ifrs-topic-workbooks.ts";

const revenue = ifrsTopicWorkbooks["IFRS 15"];
const lease = ifrsTopicWorkbooks["IFRS 16"];
const J = topic => topic.sheet.cases[0].journals.map(row => [row.debit,row.credit]);
const bi = item => assert.ok(item.ar.trim() && item.en.trim());

test("Fourteen original worksheets have bilingual coverage, complete working and balanced entries", () => {
  assert.equal(revenue.length, 7);
  assert.equal(lease.length, 7);
  const topics = [...revenue,...lease];
  assert.equal(new Set(topics.map(x=>x.sheet.id)).size, 14);
  let cases = 0;
  for(const {sheet,review} of topics) {
    bi(sheet.title); bi(sheet.summary); bi(review.lens.why); bi(review.lens.trap); bi(review.exam);
    assert.ok(sheet.rules.length >= 3 && sheet.flow.length >= 3 && sheet.compare.length >= 2);
    for(const rule of sheet.rules){ bi(rule.title); bi(rule.detail); assert.match(rule.ref,/IFRS 1[56]:/); }
    for(const item of sheet.compare){ bi(item.item); bi(item.treatment); assert.match(item.ref,/IFRS 1[56]:/); }
    for(const item of [...sheet.flow,...sheet.takeaways])bi(item);
    assert.equal(review.working.length,sheet.cases.length);
    for(const [index,item] of sheet.cases.entries()) {
      bi(item.title);bi(item.prompt);bi(review.working[index].why);
      const formulas=item.calculation.filter(part=>"math" in part);
      assert.ok(formulas.every(part=>part.math.includes("=")));
      assert.equal(formulas.length,review.working[index].steps.length);
      review.working[index].steps.forEach(bi);
      assert.ok(item.journals.length);
      for(const row of item.journals){
        bi(row.account);
        assert.ok(Number.isSafeInteger(row.debit)&&Number.isSafeInteger(row.credit));
        assert.ok(row.debit>=0&&row.credit>=0&&((row.debit>0)!==(row.credit>0)));
      }
      const [debits,credits]=item.journals.reduce(([d,c],r)=>[d+r.debit,c+r.credit],[0,0]);
      assert.equal(debits,credits,sheet.id);
      assert.ok(debits>0);
      cases++;
    }
  }
  assert.equal(cases,14);
});

test("IFRS 15 independently recomputes all seven sets of journal amounts", () => {
  const machine = 108000*90000/(90000+30000), service = 108000-machine;
  assert.equal(service,27000);
  assert.deepEqual(J(revenue[0]), [[108000,0],[0,108000],[machine,0],[0,machine]]);
  const sales=(100-5)*1000, refund=5*1000, recovery=5*600, cogs=(100-5)*600;
  assert.deepEqual(J(revenue[1]), [[100000,0],[0,sales],[0,refund],[recovery,0],[cogs,0],[0,60000]]);
  const pv=Math.round(121000/1.1**2), i1=pv*.1,i2=(pv+i1)*.1;
  assert.deepEqual(J(revenue[2]), [[pv,0],[0,pv],[i1,0],[0,i1],[i2,0],[0,i2],[121000,0],[0,121000]]);
  const earned=900000*240000/600000, asset=earned-300000;
  assert.equal(earned-240000,120000);
  assert.deepEqual(J(revenue[3]),[[300000,0],[asset,0],[0,earned],[240000,0],[0,240000]]);
  assert.deepEqual(J(revenue[4]),[[100000,0],[0,85000],[0,100000-85000]]);
  const amort=12000/24*6;
  assert.equal(12000-amort,9000);
  assert.deepEqual(J(revenue[5]),[[12000,0],[0,12000],[amort,0],[0,amort]]);
  assert.equal(30000-10000,20000);
  assert.deepEqual(J(revenue[6]),[[30000,0],[50000-30000,0],[0,50000],[10000,0],[0,10000]]);
});
test("IFRS 16 independently recomputes all seven sets of journal amounts", () => {
  assert.deepEqual(J(lease[0]),[[2000*12,0],[0,2000*12]]);
  const liability=Math.round(110000/1.1+121000/1.1**2), rou=liability+5000+3000+2000;
  assert.deepEqual(J(lease[1]),[[rou,0],[0,liability],[0,5000+3000],[0,2000]]);
  const interest=200000*.1, depreciation=200000/2;
  assert.equal(200000+interest-110000,110000);
  assert.deepEqual(J(lease[2]),[[interest,0],[0,interest],[110000,0],[0,110000],[depreciation,0],[0,depreciation]]);
  const change=Math.round(121000/1.1)-100000;
  assert.deepEqual(J(lease[3]),[[change,0],[0,change]]);
  assert.deepEqual(J(lease[4]),[[liability,0],[0,liability],[interest,0],[0,interest],[110000,0],[0,110000]]);
  const retained=400000/1000000, retainedRou=Math.round(600000*retained), gain=Math.round((1000000-600000)*(1-retained));
  assert.deepEqual(J(lease[5]),[[1000000,0],[retainedRou,0],[0,600000],[0,400000],[0,gain]]);
  const variable=200000*.05;
  assert.deepEqual(J(lease[6]),[[variable,0],[0,variable]]);
});
