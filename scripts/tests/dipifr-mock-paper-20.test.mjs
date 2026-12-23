import assert from "node:assert/strict";
import test from "node:test";
import {paper20} from "../../src/data/dipifr-mock-paper-20.ts";
import {paper20Solutions} from "../../src/data/dipifr-mock-solution-20.ts";

const sum = (rows) => rows.reduce((a,b)=>a+b,0);
const num = (s) => Number(s.replaceAll(",","").replace("—","0"));
const show = (q,p) => paper20Solutions.find(x=>x.questionId===q).parts.find(x=>x.partId===p);
test("paper 20 is a full, original 195-minute mock with matched rubric",()=>{
  assert.equal(paper20.durationMinutes,195);
  assert.equal(paper20.questions.length,4);
  assert.equal(paper20.questions[0].exhibits.length,5);
  assert.equal(paper20.questions[0].parts.length,1);
  const ids=new Set();
  for(const q of paper20.questions){
    assert.equal(sum(q.parts.map(p=>p.marks)),25);
    for(const p of q.parts){
      const a=show(q.id,p.id);
      assert.equal(sum(a.marking.map(x=>x.marks)),p.marks);
      for(const criterion of a.marking){assert(!ids.has(criterion.id));ids.add(criterion.id);assert(criterion.marks>0);}
      for(const line of [...a.show,...a.explain,...a.traps,...a.marking.map(x=>x.text)]) assert(line.ar && line.en);
    }
  }
});

test("paper 20 Q1 recomputes contractual-control group: both drafts and posted solution balance",()=>{
 const rows=paper20.questions[0].exhibits[1].table.rows;
 const line=(label,idx)=>num(rows.find(x=>x[0]===label)[idx]);
 for(const i of [1,2]){
  assert.equal(sum(["Property, plant and equipment","Investment in Nacre","Inventories","Trade and other receivables","Cash"].map(t=>line(t,i))),line("Total assets",i));
  assert.equal(sum(["Share capital","Retained earnings","Non-current borrowing","Trade and other payables"].map(t=>line(t,i))),line("Total equity and liabilities",i));
 }
 const acqCapital=line("Share capital",2), acqRE=1600;
 const uplift=800, licence=400, acquiredLiability=500, indem=300;
 const nciFair=4200, consideration=3800, fees=line("Investment in Nacre",1)-consideration;
 const acqSub=acqCapital+acqRE+uplift+licence-acquiredLiability;
 const goodwill=consideration+nciFair-acqSub-indem;
 const upliftEnd=uplift-uplift/8*9/12, licenceEnd=licence-licence/5*9/12;
 const closingSub=acqCapital+line("Retained earnings",2)+upliftEnd+licenceEnd;
 const postAcq=closingSub-acqSub;
 assert.equal(postAcq, line("Retained earnings",2)-acqRE-(uplift-upliftEnd)-(licence-licenceEnd)+acquiredLiability);
 const parentRE=line("Retained earnings",1)-fees-indem-(500-300)/2+postAcq*45/100;
 const nci=nciFair+postAcq*55/100;
 const ppe=line("Property, plant and equipment",1)+line("Property, plant and equipment",2)+upliftEnd;
 const inventory=line("Inventories",1)+line("Inventories",2)-(500-300)/2;
 const receivables=line("Trade and other receivables",1)+line("Trade and other receivables",2)-500;
 const cash=line("Cash",1)+line("Cash",2)+200;
 const longTerm=line("Non-current borrowing",1)+line("Non-current borrowing",2);
 const payables=line("Trade and other payables",1)+line("Trade and other payables",2)-300;
 const noncurrent=ppe+goodwill+licenceEnd, current=inventory+receivables+cash;
 const assets=noncurrent+current, equity=line("Share capital",1)+parentRE+nci, liabilities=longTerm+payables;
 assert.equal(acqSub,6300);assert.equal(closingSub,7500);assert.equal(postAcq,1200);assert.equal(goodwill,1400);assert.equal(parentRE,7020);assert.equal(nci,4860);
 assert.equal(assets,24915);assert.equal(equity,20880);assert.equal(liabilities,4035);assert.equal(assets-equity-liabilities,0);
 const displayed=Object.fromEntries(show("q1","q1a").tables[0].rows.map(r=>[r[0].en,num(r[1].en)]));
 const checks={"Property, plant and equipment":ppe,"Licence":licenceEnd,"Goodwill":goodwill,"Total non-current assets":noncurrent,"Inventories":inventory,"Trade and other receivables":receivables,"Cash":cash,"Total current assets":current,"Total assets":assets,"Parent share capital":line("Share capital",1),"Retained earnings":parentRE,"Non-controlling interests":nci,"Total equity":equity,"Non-current borrowing":longTerm,"Trade and other payables":payables,"Total liabilities":liabilities,"Total equity and liabilities":assets};
 assert.deepEqual(displayed,checks);
});

test("paper 20 Q2–Q4 independent monetary checks match model answers",()=>{
 const text=(q,p)=>show(q,p).show.map(s=>s.en).join(" ");
 const fmt=(v)=>v.toLocaleString("en-US",{maximumFractionDigits:2});
 const match=(q,p,v)=>assert(text(q,p).includes(fmt(v)),`${q}/${p} missing ${v}`);
 const debt=1200000-36000, hedge=36000-34000;
 assert.equal(debt,1164000);assert.equal(hedge,2000);match("q2","q2a",debt);match("q2","q2a",60000-hedge);
 const biological=134000-9000, gain=biological+160000-100000-40000, sold=160000*0.75, writeDown=160000-sold-34000;
 for(const v of [biological,gain,sold,writeDown,gain+150000-sold-writeDown])match("q2","q2b",v);
 const fixed=240000*6/24, royalty=380000*.04;for(const v of [fixed,royalty,fixed+royalty,240000-fixed])match("q3","q3a",v);
 const optionSSP=(200000-150000)*.8, allocated=180000*160000/(160000+optionSSP);for(const v of [optionSSP,allocated,180000-allocated])match("q3","q3b",v);
 const breakage=20000*500/800, voucherRevenue=50000+breakage;for(const v of [breakage,voucherRevenue,100000-voucherRevenue])match("q3","q3c",v);
 const appropriateFV=Math.max(420000,495000);match("q4","q4a",appropriateFV);
 const old=300000/5, updated=300000/3;for(const v of [old,updated,updated-old,300000-updated])match("q4","q4b",v);
 const profit=920000-60000, eqOCI=60000*.8, revOCI=45000*.8, debtOCI=35000*.8;
 const display=Object.fromEntries(show("q4","q4c").tables[0].rows.map(r=>[r[0].en,num(r[1].en)]));
 assert.equal(display["Profit after tax"],profit);assert.equal(display["FVOCI equity (non-reclassifiable)"],eqOCI);assert.equal(display["Revaluation surplus (non-reclassifiable)"],revOCI);
 assert.equal(display["Subtotal not reclassified"],eqOCI+revOCI);assert.equal(display["FVOCI debt (may be reclassified)"],debtOCI);
 assert.equal(display["Total OCI"],eqOCI+revOCI+debtOCI);assert.equal(display["Total comprehensive income"],profit+eqOCI+revOCI+debtOCI);
});
