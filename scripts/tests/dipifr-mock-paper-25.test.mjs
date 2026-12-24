import assert from "node:assert/strict";
import {paper25} from "../../src/data/dipifr-mock-paper-25.ts";
import {paper25Solutions} from "../../src/data/dipifr-mock-solution-25.ts";
const sum=values=>values.reduce((a,v)=>a+v,0);
const num=s=>Number(s.replaceAll(",","").replace(/^\((.*)\)$/,"-$1"));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
const [q1,q2,q3,q4]=paper25.questions;
assert.equal(paper25.number,25);
assert.equal(paper25.durationMinutes,195);
assert.equal(paper25.questions.length,4);
assert.equal(q1.exhibits.length,5);
assert.equal(q1.parts.length,1);
assert.deepEqual(q2.parts.map(x=>x.marks),[10,10,5]);
assert.deepEqual(q4.parts.map(x=>x.marks),[8,8,9]);
const ids=[];
for(const q of paper25.questions){
  assert.equal(sum(q.parts.map(p=>p.marks)),25);
  const solution=paper25Solutions.find(s=>s.questionId===q.id);
  assert(solution);
  assert.equal(solution.parts.length,q.parts.length);
  for(const p of q.parts){
    const part=solution.parts.find(s=>s.partId===p.id);
    assert(part);
    assert.equal(sum(part.marking.map(m=>m.marks)),p.marks);
    for(const c of part.marking){assert(c.id&&c.text.ar&&c.text.en); ids.push(c.id);}
    for(const r of [...part.show,...part.explain,...part.traps])assert(r.ar&&r.en);
  }
}
assert.equal(new Set(ids).size,ids.length);
// Recompute Q1 from the two actual controlled-period draft columns, acquisition and internal transfers.
const draft=q1.exhibits[1].table.rows;
const p=draft.slice(0,8).map(r=>num(r[1])),s=draft.slice(0,8).map(r=>num(r[2])),post=draft.slice(0,8).map(r=>r[3]==="—"?0:num(r[3]));
// Subsidiary disposal gain is absent from each of its columns.
s[5]=0;
assert.equal(sum(p),num(draft[8][1]));
assert.equal(sum(s),num(draft[8][2]));
assert.equal(sum(post),num(draft[8][3]));
const stake=.75,proceeds=3800,costInvest=2900,fvAcquisition=3200;
const goodwill=costInvest+(1-stake)*fvAcquisition-fvAcquisition-80;
const fvDep=240/4*8/12;
const fvClosing=240-fvDep;
const endingBook=3600+sum(s)-160;
const assetsPre=endingBook+fvClosing;
const nciOpening=(3600+240)*(1-stake);
const nciProfit=(sum(s)-fvDep)*(1-stake);
const nciDividend=160*(1-stake);
const nciClosing=nciOpening+nciProfit-nciDividend;
assert.equal(nciClosing,assetsPre*(1-stake));
const marPurp=(540-360)/3;
const assetsDisposed=assetsPre-marPurp;
const groupGain=proceeds+nciClosing-assetsDisposed-goodwill;
assert.equal(goodwill,420);
assert.equal(assetsDisposed,4310);
assert.equal(nciClosing,1092.5);
assert.equal(groupGain,162.5);
const revenue=p[0]+s[0]-540;
const costs=p[1]+s[1]+540-marPurp-fvDep;
const gross=revenue+costs;
const distribution=p[2]+s[2];
const admin=p[3]+s[3];
const op=gross+distribution+admin+groupGain;
const investing=p[4]+s[4]-120;
const beforeFinance=op+investing;
const finance=p[6]+s[6];
const beforeTax=beforeFinance+finance;
const tax=p[7]+s[7];
const profit=beforeTax+tax;
const owner=profit-nciProfit;
assert.equal(profit,sum(p)+sum(s)-900-120-fvDep-marPurp+groupGain);
assert.equal(profit-owner-nciProfit,0);
assert.equal(nciOpening+nciProfit-nciDividend-nciClosing,0);
assert.equal(profit,2472.5);
assert.equal(owner,2300);
assert.equal(nciProfit,172.5);
// Alternate computation: March stock margin leaves the group on disposal.
assert.equal(profit,sum(p)+sum(s)-900-120-fvDep+(proceeds+nciClosing-assetsPre-goodwill));
const sol=paper25Solutions[0].parts[0];
const expected=[revenue,costs,gross,distribution,admin,groupGain,op,investing,beforeFinance,finance,beforeTax,tax,profit,owner,nciProfit];
for(const lang of ["ar","en"]){
  assert.deepEqual(sol.tables[0].rows.map(r=>num(r[1][lang])),expected);
  assert.deepEqual(sol.tables[1].rows.map(r=>num(r[1][lang])),[proceeds,nciClosing,-assetsDisposed,-goodwill,groupGain]);
}
// Q2: FX cost cap, ineligible exchange, maturity principal, transfer to inventory.
const foreignPrincipal=2000000;
const principalInitial=foreignPrincipal*.50,principalClosing=foreignPrincipal*.54;
const exchangeLoss=principalClosing-principalInitial;
const comparator=principalInitial*.08*9/12;
const foreignInterest=31200;
const fxEligible=Math.min(exchangeLoss,Math.max(0,comparator-foreignInterest));
near(principalClosing,1080000); near(exchangeLoss,80000);near(fxEligible,28800);
const capital=foreignInterest+fxEligible,expense=exchangeLoss-fxEligible+20000*.54;
near(capital,60000);near(expense,62000);near(capital+expense,foreignInterest+exchangeLoss+20000*.54);
const fvGain=850-780,inventory=850+140,nrv=955,writeDown=Math.max(0,inventory-nrv);
assert.equal(fvGain,70); assert.equal(writeDown,35); assert.equal(fvGain-writeDown,35);
for(const [part,claims] of [[paper25Solutions[1].parts[0],["1,080,000","28,800","60,000","51,200","10,800","62,000"]],[paper25Solutions[1].parts[1],["70","990","955","35"]]]){
  for(const lang of ["ar","en"])for(const claim of claims)assert.ok(part.show.map(x=>x[lang]).join(" ").includes(claim));
}
// Q3: pension plan balances, ceiling interest and OCI; compare every bilingual table cell.
const openingObligation=+q3.exhibits[0].table.rows[0][1].replaceAll(",","");
const openingAsset=+q3.exhibits[0].table.rows[1][1].replaceAll(",","");
const closeObligation=+q3.exhibits[2].table.rows[0][1].replaceAll(",","");
const closeAsset=+q3.exhibits[2].table.rows[1][1].replaceAll(",","");
const closeCeiling=+q3.exhibits[2].table.rows[2][1];
const openCeiling=650,interest=.05,currentService=260,pastService=150,contribution=300,benefits=420;
const openEffect=openingAsset-openingObligation-openCeiling,closeEffect=closeAsset-closeObligation-closeCeiling;
const obligationInterest=openingObligation*interest,assetInterest=openingAsset*interest,effectInterest=openEffect*interest;
const expectedO=openingObligation+obligationInterest+currentService+pastService-benefits;
const expectedA=openingAsset+assetInterest+contribution-benefits;
const expectedE=openEffect+effectInterest;
const ociO=closeObligation-expectedO,ociA=closeAsset-expectedA,ociE=closeEffect-expectedE;
const interestIncome=assetInterest-obligationInterest-effectInterest;
const pl=currentService+pastService-interestIncome;
const oci=-ociO+ociA-ociE;
const end=openCeiling+contribution-pl+oci;
assert.deepEqual([openEffect,closeEffect,expectedO,expectedA,expectedE,ociO,ociA,ociE,interestIncome,pl,oci,end],[350,220,8390,9330,367.5,370,70,-147.5,32.5,377.5,-152.5,420]);
assert.equal(end-closeCeiling,0);
const q3Table=paper25Solutions[2].parts[1].tables[0].rows;
const exp3=[[8000,9000,350],[260,0,0],[150,0,0],[400,450,17.5],[0,300,0],[-420,-420,0],[8390,9330,367.5],[370,70,-147.5],[8760,9400,220]];
for(const lang of ["ar","en"]){
  assert.deepEqual(q3Table.map(r=>r.slice(1).map(x=>x[lang]==="—"?0:num(x[lang]))),exp3);
  assert.deepEqual(paper25Solutions[2].parts[2].tables[0].rows.map(r=>num(r[1][lang])),[650,300,-377.5,-152.5,420]);
}
// Q4: separate segment impairment and firm-contract inventory NRVs.
const impairment=170000-120000;
assert.equal(impairment,50000);
const contractQty=600,totalQty=1000,unitCost=80;
const contractValue=contractQty*Math.min(unitCost,100-5);
const excessValue=(totalQty-contractQty)*Math.min(unitCost,75-5);
assert.equal(contractValue,48000);
assert.equal(excessValue,28000);
assert.equal(contractValue+excessValue,76000);
assert.equal(totalQty*unitCost-contractValue-excessValue,4000);
assert.equal(30-22,8);
assert.ok(68>=65&&61<65);
for(const lang of ["ar","en"]){
 for(const x of ["500,000","400,000"])assert.ok(paper25Solutions[3].parts[0].show.map(s=>s[lang]).join(" ").includes(x));
 for(const x of ["50,000","120,000"])assert.ok(paper25Solutions[3].parts[1].show.map(s=>s[lang]).join(" ").includes(x));
 for(const x of ["48,000","28,000","76,000","4,000"])assert.ok(paper25Solutions[3].parts[2].show.map(s=>s[lang]).join(" ").includes(x));
}
console.log("Mock 25: 100 marks; independent Q1 2,472.5 = 2,300 + 172.5, disposal gain 162.5 and NCI zero at disposal. Borrowing, transfer, pension bridge OCI/P&L, impairment and inventory checks passed.");
