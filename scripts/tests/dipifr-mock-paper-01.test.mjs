import assert from "node:assert/strict";
import test from "node:test";
import { paper01 } from "../../src/data/dipifr-mock-paper-01.ts";
import { paper01Solutions } from "../../src/data/dipifr-mock-solution-01.ts";

const sum = values => values.reduce((a,b)=>a+b,0);
const round = (n, decimals=1) => Number(n.toFixed(decimals));
const solution = (q, p) => paper01Solutions.find(s=>s.questionId===q).parts.find(s=>s.partId===p);
const numberToken = n => n.toLocaleString("en-US", { maximumFractionDigits: 3 });
function expectNumbers(q,p,nums){
  const s=solution(q,p);
  for (const lang of ["ar","en"]){
    const content=s.show.map(x=>x[lang]).join("\n");
    for(const n of nums) assert.ok(content.includes(numberToken(n)) || content.includes(String(n)), `${q}:${p}:${lang} answer must expose calculated ${n}`);
  }
}
test("Original mock structural and marking integrity",()=>{
  assert.equal(paper01.number,1);
  assert.equal(paper01.durationMinutes,195);
  assert.equal(paper01.questions.length,4);
  assert.equal(paper01.questions[0].exhibits.length,5);
  assert.equal(paper01.questions[0].parts.length,1);
  assert.equal(paper01.questions[0].parts[0].marks,25);
  assert.equal(paper01Solutions[0].parts.length,1);
  assert.equal(paper01Solutions.length,4);
  const ids=new Set(), markingIds=new Set();
  let maxMarks=0;
  for (const [index,q] of paper01.questions.entries()){
    assert.equal(q.number,index+1);
    assert.ok(!ids.has(q.id)); ids.add(q.id);
    assert.ok(q.exhibits.length>=3);
    assert.ok(q.standards.length>=2);
    assert.equal(sum(q.parts.map(p=>p.marks)),25);
    maxMarks+=sum(q.parts.map(p=>p.marks));
    const model=paper01Solutions.find(s=>s.questionId===q.id);
    assert.ok(model);
    assert.equal(model.parts.length,q.parts.length);
    assert.ok(model.links.some(link=>link.href==="/library/glossary"));
    for (const exhibit of q.exhibits){
      assert.ok(exhibit.title);
      assert.ok(exhibit.paragraphs?.length||exhibit.table?.rows.length);
      if(exhibit.table)for(const row of exhibit.table.rows)assert.equal(row.length,exhibit.table.headers.length);
      assert.doesNotMatch(exhibit.paragraphs?.join(" ")??"",/\p{Script=Arabic}/u,"paper text must be English");
    }
    for(const p of q.parts){
      assert.ok(!ids.has(p.id)); ids.add(p.id);
      assert.doesNotMatch(p.requirement,/\p{Script=Arabic}/u);
      const answer=model.parts.find(a=>a.partId===p.id);
      assert.ok(answer);
      assert.equal(sum(answer.marking.map(x=>x.marks)),p.marks);
      for(const entry of [...answer.show,...answer.explain,...answer.traps,...answer.marking.map(x=>x.text)]){
        assert.ok(entry.ar.length>10 && /\p{Script=Arabic}/u.test(entry.ar));
        assert.ok(entry.en.length>10 && !/\p{Script=Arabic}/u.test(entry.en));
      }
      for(const criterion of answer.marking){
        assert.ok(!markingIds.has(criterion.id)); markingIds.add(criterion.id);
        assert.ok(criterion.marks>0);
      }
    }
  }
  assert.equal(maxMarks,100);
  assert.equal(paper01.questions[1].parts.find(p=>p.id==="q2c").marks,5);
});

test("Q1 independent consolidation from printed table: both standalone SFPs and consolidated SFP reconcile",()=>{
  const q=paper01.questions[0];
  const rows=q.exhibits[1].table.rows;
  const val=(name,col)=>Number(rows.find(r=>r[0]===name)[col].replaceAll(",","").replace("—","0"));
  for(const col of [1,2]){
    assert.equal(sum(["Property, plant and equipment","Investment in Moorline","Inventories","Trade receivables","Cash and cash equivalents"].map(k=>val(k,col))),val("Total assets",col));
    assert.equal(sum(["Ordinary share capital","Retained earnings","Long-term borrowings","Trade payables"].map(k=>val(k,col))),val("Total equity and liabilities",col));
    assert.equal(val("Total assets",col),val("Total equity and liabilities",col));
  }
  const uplift=600, years=5, months=6, nci=0.2, impairment=250;
  const acquisitionNet=val("Ordinary share capital",2)+2100+uplift;
  const goodwill=val("Investment in Moorline",1)+1400-acquisitionNet;
  const extraDep=uplift/years*months/12;
  const unrealised=600*25/(100+25)*0.4;
  const post=val("Retained earnings",2)-2100-extraDep-unrealised;
  const re=val("Retained earnings",1)+(1-nci)*post-(1-nci)*impairment;
  const nciEnd=1400+nci*post-nci*impairment;
  const ppe=val("Property, plant and equipment",1)+val("Property, plant and equipment",2)+uplift-extraDep;
  const inventory=val("Inventories",1)+val("Inventories",2)-unrealised;
  const receivables=val("Trade receivables",1)+val("Trade receivables",2)-300;
  const cash=val("Cash and cash equivalents",1)+val("Cash and cash equivalents",2);
  const nonCurrentAssets=ppe+goodwill-impairment;
  const currentAssets=inventory+receivables+cash;
  const assets=nonCurrentAssets+currentAssets;
  const equity=val("Ordinary share capital",1)+re+nciEnd;
  const liabilities=val("Long-term borrowings",1)+val("Long-term borrowings",2)+val("Trade payables",1)+val("Trade payables",2)-300;
  assert.deepEqual([acquisitionNet,goodwill,goodwill-impairment,extraDep,unrealised,post,round(re),round(nciEnd),ppe,inventory,receivables,cash,nonCurrentAssets,currentAssets,assets,equity,liabilities],[6700,1900,1650,60,48,792,11233.6,1508.4,26340,6402,4950,1300,27990,12652,40642,24742,15900]);
  assert.equal(assets,equity+liabilities);
  expectNumbers("q1","q1a",[6700,1900,1650,200,50]);
  expectNumbers("q1","q1a",[900,60,540,48,792,11233.6,1508.4]);
  expectNumbers("q1","q1a",[26340,1650,6402,4950,1300,27990,12652,40642,24742,9500,6400,15900]);
});

test("Q2 IFRS15 transaction price and draft correction; IAS37 provision and reversal",()=>{
  const oldPrice=7200, earlierRevenue=4*600, extra=1200;
  const newPerUnit=(oldPrice-earlierRevenue+extra)/(12-4+4);
  const revenue=earlierRevenue+4*newPerUnit;
  const liability=oldPrice+extra-revenue;
  assert.deepEqual([newPerUnit,revenue,liability],[500,4400,4000]);
  assert.equal(liability,(12-4)*newPerUnit);
  const table=paper01.questions[1].exhibits[2].table.rows;
  const figures=table.slice(0,-1).map(r=>Number(r[1].replace("(","-").replace(")","")));
  const draft=Number(table.at(-1)[1]);
  assert.equal(sum(figures),draft);
  const provision=sum(figures.slice(0,2));
  const reversal=draft-provision;
  assert.deepEqual([provision,reversal],[500,340]);
  expectNumbers("q2","q2a",[2400,4800,6000,500,4400,4000]);
  expectNumbers("q2","q2b",[320,180,500,380,840,340]);
});

test("Q3 exact present-value calculations, journal balance, classification and remeasurement",()=>{
  const r=0.06, pay=120, pv=(payment,periods)=>sum(Array.from({length:periods},(_,i)=>payment/(1+r)**(i+1)));
  const liability=pv(pay,3), rou=liability+8-2+5+4;
  assert.ok(Math.abs(rou-(liability+11+4))<1e-9);
  const year1interest=liability*r,start2=liability+year1interest-pay;
  const dep1=rou/3,end1rou=rou-dep1;
  const current1=pay-start2*r,nonCurrent1=start2-current1;
  assert.ok(Math.abs(nonCurrent1-pay/(1+r))<1e-9);
  const newLiability=pv(132,2),delta=newLiability-start2;
  const rouRevised=end1rou+delta,dep2=rouRevised/2;
  const interest2=newLiability*r,end2liability=newLiability+interest2-132,end2rou=rouRevised-dep2;
  assert.ok(Math.abs(end2liability-132/(1+r))<1e-9);
  assert.ok(Math.abs(end2liability*(1+r)-132)<1e-9);
  assert.ok(Math.abs(end2rou-dep2)<1e-9);
  assert.deepEqual([liability,rou,year1interest,start2,dep1,end1rou,current1,nonCurrent1,newLiability,delta,rouRevised,dep2,interest2,end2liability,end2rou].map(x=>round(x)),[320.8,335.8,19.2,220.0,111.9,223.8,106.8,113.2,242,22,245.8,122.9,14.5,124.5,122.9]);
  expectNumbers("q3","q3a",[320.8,335.8,11,4]);
  expectNumbers("q3","q3b",[19.2,220,111.9,223.8,106.8,113.2]);
  expectNumbers("q3","q3c",[242,22,14.5,124.5,122.9]);
});

test("Q4 independent IAS12 split, IFRS5 reversal cap, IAS10 ECL incremental adjustment",()=>{
  const pre=(2400-1800)*0.25,post=(2400+400-1800)*0.25;
  const pnlExpense=pre-120,ociCharge=post-pre,dta=160*0.25;
  assert.deepEqual([pre,post,pnlExpense,ociCharge,dta,dta-pnlExpense,400-ociCharge],[150,250,30,100,40,10,300]);
  assert.equal(pnlExpense+ociCharge,post-120);
  const initialHfs=Math.min(900,860-30),loss=900-initialHfs;
  const reversal=Math.min(890-30-initialHfs,loss),closingHfs=initialHfs+reversal;
  assert.deepEqual([initialHfs,loss,reversal,closingHfs,loss-reversal],[830,70,30,860,40]);
  const requiredAllowance=230-30,additional=requiredAllowance-20;
  assert.deepEqual([requiredAllowance,additional,230-requiredAllowance],[200,180,30]);
  expectNumbers("q4","q4a",[150,30,250,100,300,40,10]);
  expectNumbers("q4","q4b",[830,70,30,860,40]);
  expectNumbers("q4","q4c",[230,30,200,180,420]);
});
