import assert from "node:assert/strict";
import {paper16} from "../../src/data/dipifr-mock-paper-16.ts";
import {paper16Solutions} from "../../src/data/dipifr-mock-solution-16.ts";

const sum=values=>values.reduce((a,b)=>a+b,0);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8, a+" != "+b);
assert.equal(paper16.durationMinutes,195);
assert.equal(paper16.questions.length,4);
for(const q of paper16.questions){
  assert.equal(sum(q.parts.map(p=>p.marks)),25);
  const solution=paper16Solutions.find(s=>s.questionId===q.id);
  assert(solution);
  for(const p of q.parts){
    const x=solution.parts.find(x=>x.partId===p.id);
    assert(x);
    assert.equal(sum(x.marking.map(m=>m.marks)),p.marks);
    assert(x.show.every(t=>t.ar&&t.en));
    assert(x.explain.every(t=>t.ar&&t.en));
  }
}
assert.equal(paper16.questions[0].exhibits.length,5);
assert.equal(paper16.questions[0].parts.length,1);

// Start with both draft statement totals; recompute acquisition and closing
// adjustments without taking any figures from the worked answer.
const parentDraft=8800+4800+1800+1600+1000;
const subDraft=4200+1200+1050+550;
assert.equal(parentDraft,6000+7100+2900+1600+400);
assert.equal(subDraft,2400+1800+1400+1280+120);
const acqDta=200*.25;
const acqNet=2400+1200+200-acqDta;
const gw=4400+400+900-acqNet;
const upliftClosing=200/2, dtl=upliftClosing*.25;
const post=1800-1200-(200-upliftClosing)+(acqDta-dtl);
const nci=900+post*.2;
const dividendInternal=120*.8, upr=180-120;
const re=7100+post*.8-(560-400)-upr;
const ppe=8800+4200, inv=1800+1200+upliftClosing-upr;
const receivables=1600+1050-dividendInternal-180, cash=1000+550;
const eq=6000+re+nci;
const borrow=2900+1400, tradePay=1600+1280-180, dividendExternal=120-dividendInternal;
const liabilities=borrow+dtl+tradePay+560+dividendExternal;
const assets=ppe+gw+inv+receivables+cash;
assert.equal(acqNet,3750);assert.equal(gw,1950);
assert.equal(re,7300);assert.equal(nci,1005);
assert.equal(eq,14305);assert.equal(liabilities,7609);
assert.equal(assets,21914);assert.equal(assets-eq-liabilities,0);
// Validate the displayed statement as well as independent arithmetic.
const displayed=Object.fromEntries(paper16Solutions[0].parts[0].tables[0].rows.map(r=>[r[0].en,Number(r[1].en.replaceAll(",",""))]));
assert.equal(displayed["Total assets"],assets);
assert.equal(displayed["Total equity"],eq);
assert.equal(displayed["Total liabilities"],liabilities);
assert.equal(displayed["Total equity and liabilities"],eq+liabilities);
assert.equal(displayed.Inventory,inv);
assert.equal(displayed["Trade and other receivables"],receivables);
assert.equal(displayed["Deferred tax liabilities"],dtl);
assert.equal(displayed["Dividends payable to NCI"],dividendExternal);
assert.equal(displayed["Total non-current assets"],ppe+gw);
assert.equal(displayed["Total current assets"],inv+receivables+cash);
assert.equal(displayed["Total non-current liabilities"],borrow+dtl);
assert.equal(displayed["Total current liabilities"],tradePay+560+dividendExternal);

// Q2: independent price allocation, progress, inventory cost floors.
const ssp=180+20+20, product=198*180/ssp, pointShare=198*20/ssp, serviceShare=198*20/ssp;
const totalRevenue=product+pointShare*500/2000+serviceShare*6/24;
near(totalRevenue,171);near(198-totalRevenue,27);
const jointCost=420-24, aTotal=jointCost*240/(240+160)+18, bTotal=jointCost*160/(240+160)+12;
near(aTotal,255.6);near(bTotal,170.4);
const aEndCost=aTotal*3000/12000, bEndCost=bTotal*2000/8000;
const aInv=Math.min(aEndCost,3000*24/1000), bInv=Math.min(bEndCost,2000*20/1000);
near(aInv,63.9);near(bInv,40);near(bEndCost-bInv,2.6);near(aInv+bInv+24,127.9);

// Q3: separate facility dates and genuine periods of weighted spend.
const specificInterest=600*.08*9/12, tempIncome=200*.03*3/12, capA=specificInterest-tempIncome;
const aCost=400+200+capA, aDep=aCost/10*3/12;
near(capA,34.5);near(aCost-aDep,618.6375);
const actualGeneral=1000*.06+1000*.1, capRate=actualGeneral/2000;
const weighted=600*(10-2)/12+360*(7-2)/12+480*3/12, capB=weighted*capRate;
near(weighted,670);near(capRate,.08);near(capB,53.6);assert(capB<=actualGeneral);
near(600+360+480+capB,1493.6);
near(capA+capB,88.1);near(specificInterest+actualGeneral-capA-capB,107.9);
near(specificInterest+actualGeneral-capA-capB-tempIncome,106.4);

// Q4: recognition at classification, lower-of test on abandonment of sale,
// and resumed depreciation. These are not a restoration of historical cost.
const held=Math.min(960,840), withoutSale=960-960/8*6/12, backToPpe=Math.min(withoutSale,870);
const resumed=backToPpe/7.5*6/12;
assert.equal(960-held,120);
assert.equal(withoutSale,900);
assert.equal(backToPpe-held,30);
assert.equal(resumed,58);
assert.equal(backToPpe-resumed,812);
assert.equal(960-held-(backToPpe-held)+resumed,148);
console.log("Mock 16: 100 marks, rubric reconciliation, Q1 21,914 = 14,305 + 7,609, Q2/Q3/Q4 arithmetic and displayed statement checked.");
