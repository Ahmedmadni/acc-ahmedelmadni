import assert from "node:assert/strict";
import test from "node:test";
import {paper26} from "../../src/data/dipifr-mock-paper-26.ts";
import {paper26Solutions} from "../../src/data/dipifr-mock-solution-26.ts";
const sum=xs=>xs.reduce((a,v)=>a+v,0);
const num=s=>Number(s.replaceAll(",","").replace("—","0"));
const fmt=v=>v.toLocaleString("en-US",{maximumFractionDigits:2});
const answer=(questionId,partId)=>paper26Solutions.find(x=>x.questionId===questionId).parts.find(x=>x.partId===partId);
const matches=(q,p,values)=>{
 for(const lang of ["ar","en"]){
  const text=answer(q,p).show.map(s=>s[lang]).join(" ");
  for(const v of values)assert(text.includes(fmt(v)),q+"/"+p+"/"+lang+" missing "+v);
 }
};
test("Paper 26 schema, bilingual content and 100 independently allocated marks",()=>{
 assert.equal(paper26.number,26);assert.equal(paper26.durationMinutes,195);assert.equal(paper26.questions.length,4);
 assert.equal(paper26.questions[0].exhibits.length,5);assert.equal(paper26.questions[0].parts.length,1);
 assert.deepEqual(paper26.questions[1].parts.map(x=>x.marks),[10,10,5]);
 assert.deepEqual(paper26.questions[2].parts.map(x=>x.marks),[8,10,7]);
 assert.deepEqual(paper26.questions[3].parts.map(x=>x.marks),[8,9,8]);
 const ids=new Set();
 for(const q of paper26.questions){
  assert.equal(sum(q.parts.map(p=>p.marks)),25);
  const solution=paper26Solutions.find(s=>s.questionId===q.id);assert(solution.links.length>=2);
  assert.equal(solution.parts.length,q.parts.length);
  for(const p of q.parts){
   const s=answer(q.id,p.id);assert.equal(sum(s.marking.map(m=>m.marks)),p.marks);
   for(const x of [...s.show,...s.explain,...s.traps,...s.marking.map(m=>m.text)])assert(x.ar&&x.en);
   for(const c of s.marking){assert(c.marks>0&&!ids.has(c.id));ids.add(c.id);}
  }
 }
});
test("26 Q1 reconstruct independently from trial balances, acquisition and settlement",()=>{
 const rows=paper26.questions[0].exhibits[1].table.rows;
 const line=(label,col)=>num(rows.find(r=>r[0]===label)[col]);
 for(const i of [1,2]){
  assert.equal(sum(rows.slice(0,5).map(r=>num(r[i]))),line("Total assets",i));
  assert.equal(sum(rows.slice(6,10).map(r=>num(r[i]))),line("Total equity and liabilities",i));
  assert.equal(line("Total assets",i),line("Total equity and liabilities",i));
 }
 const acqBook=line("Ordinary share capital",2)+1000;
 const acqFair=acqBook+600+500-(250-100);
 const goodwill=line("Investment in Meridian",1)+890-acqFair;
 const dep=600/10*2,amort=500/5*2,settlementExtra=250-100;
 const post=line("Retained earnings",2)-1000-dep-amort+settlementExtra;
 const re=line("Retained earnings",1)-(300-300*4/12)+post*.8;
 const nci=890+post*.2;
 const ppe=line("Property, plant and equipment",1)+line("Property, plant and equipment",2)+600-dep;
 const intang=500-amort;
 const inventory=line("Inventories",1)+line("Inventories",2);
 const rec=line("Trade and other receivables / prepayments",1)+line("Trade and other receivables / prepayments",2)-200-120;
 const cash=line("Cash",1)+line("Cash",2);
 const loans=line("Non-current external loans",1)+line("Non-current external loans",2);
 const pay=line("Trade and other payables",1)+line("Trade and other payables",2)-120;
 const assets=ppe+goodwill+intang+inventory+rec+cash;
 const equity=line("Ordinary share capital",1)+re+nci;
 const liabilities=loans+pay;
 assert.equal(acqFair,3750);assert.equal(post,830);assert.equal(goodwill,1340);assert.equal(re,6664);assert.equal(nci,1056);
 assert.equal(assets,equity+liabilities);assert.equal(assets,18200);assert.equal(equity,12720);assert.equal(liabilities,5480);
 const table=answer("q1","q1a").tables[0].rows;
 for(const [label,value] of [["Property, plant and equipment",ppe],["Goodwill",goodwill],["Intangible assets",intang],["Inventories",inventory],["Trade and other receivables / prepayments",rec],["Cash",cash],["Total assets",assets],["Retained earnings",re],["Non-controlling interests",nci],["Total equity",equity],["Non-current loans",loans],["Trade and other payables",pay],["Total liabilities",liabilities],["Total equity and liabilities",equity+liabilities]]){
  const r=table.find(r=>r[0].en===label);assert(r,label);assert.equal(num(r[1].en),value);assert.equal(num(r[1].ar),value);
 }
 matches("q1","q1a",[3750,1340,830,664,166,6664,1056,18200,12720,5480]);
});
test("26 Q2 exchange and lease, year-end values checked by second calculation",()=>{
 const exchange=240000+60000;
 const cost=exchange+12000;
 const annual=cost/6;
 const alternate=180000+60000+12000;
 assert.equal(cost,312000);assert.equal(annual,52000);assert.equal(cost-annual,260000);assert.equal(alternate,252000);
 matches("q2","q2a",[exchange,240000-180000,cost,annual,cost-annual,alternate,9000+6000]);
 const liability=90000*3.4651;
 const rou=liability+8000+30000;
 const interest=liability*.06,leaseClosing=liability+interest-90000;
 const depreciation=rou/4;
 const provisionClosing=30000*1.06;
 const rounding=Math.round;
 assert.equal(liability,311859);assert.equal(rou,349859);
 assert.equal(rounding(leaseClosing),240571);assert.equal(rounding(rou-depreciation),262394);
 matches("q2","q2b",[liability,rou,rounding(interest),rounding(depreciation),rounding(leaseClosing),rounding(rou-depreciation),provisionClosing,600000*.02]);
});
test("26 Q3 classification, group measurement and abandoned operation",()=>{
 const dep=120000*2/12,pre=900000-dep,loss=pre-850000;
 assert.equal(dep,20000);assert.equal(loss,30000);matches("q3","q3a",[dep,pre,loss,850000]);
 const rows=paper26.questions[2].exhibits[1].table.rows;
 const values=Object.fromEntries(rows.map(r=>[r[0],num(r[1])]));
 const ownStandardLoss=values.Inventory-60+values.Receivables-45;
 const adjustedNet=values.Goodwill+values["Property, plant and equipment"]+values["Finite-life intangible asset"]+60+45-values["Trade liabilities"];
 const groupLoss=adjustedNet-450,residual=groupLoss-values.Goodwill;
 const ppeLoss=residual*400/500,intangLoss=residual*100/500;
 const gain=500-450,closingPpe=400-ppeLoss+gain*.8,closingIntang=100-intangLoss+gain*.2;
 assert.equal(adjustedNet,600);assert.equal(groupLoss,150);assert.equal(closingPpe,384);assert.equal(closingIntang,96);
 const assets=closingPpe+closingIntang+60+45;
 assert.equal(assets-values["Trade liabilities"],500);
 matches("q3","q3b",[adjustedNet,groupLoss,ppeLoss,intangLoss,gain,closingPpe,closingIntang,assets,ownStandardLoss+groupLoss-gain]);
 const posttax=110000+20000-26000,compare=80000-16000;
 matches("q3","q3c",[posttax,compare]);
});
test("26 Q4 market replacement, bonus and tax law calculations",()=>{
 const fair=620000*.8-50000-30000;
 assert.equal(fair,416000);matches("q4","q4a",[620000*.2,fair]);
 const bonus=2400000*.03,oldD=600000*.2,newD=600000*.25;
 assert.equal(bonus,72000);assert.equal(oldD,120000);assert.equal(newD,150000);
 matches("q4","q4b",[bonus,oldD,newD,newD-oldD]);
});
