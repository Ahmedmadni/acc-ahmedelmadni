import assert from "node:assert/strict";
import test from "node:test";
import {paper23} from "../../src/data/dipifr-mock-paper-23.ts";
import {paper23Solutions} from "../../src/data/dipifr-mock-solution-23.ts";

const sum=xs=>xs.reduce((a,b)=>a+b,0);
const num=s=>Number(s.replaceAll(",","").replace(/^\((.*)\)$/,"-$1").replace("—","0"));
const ans=(q,p)=>paper23Solutions.find(x=>x.questionId===q).parts.find(x=>x.partId===p);
const en=(q,p)=>ans(q,p).show.map(x=>x.en).join(" ");
const fmt=x=>x.toLocaleString("en-US",{maximumFractionDigits:2});
const match=(q,p,...values)=>values.forEach(x=>assert.ok(en(q,p).includes(fmt(x)),`${q}/${p} missing ${fmt(x)}`));
const round=x=>Math.round(x*100)/100;
const table=(q,p)=>Object.fromEntries(ans(q,p).tables[0].rows.map(r=>[r[0].en,num(r.at(-1).en)]));

test("Paper 23 structural, marking, bilingual and workload integrity",()=>{
  assert.equal(paper23.durationMinutes,195);assert.equal(paper23.number,23);
  assert.equal(paper23.questions.length,4);assert.deepEqual(paper23.questions.map(q=>q.exhibits.length),[5,3,3,3]);
  assert.equal(paper23.questions[0].parts.length,1);assert.equal(paper23.questions[1].parts.at(-1).marks,5);
  const ar=/\p{Script=Arabic}/u, marks=new Set();
  const words=paper23.questions.map(q=>[q.title,...q.exhibits.flatMap(e=>[e.title,...(e.paragraphs??[]),...(e.table?.headers??[]),...(e.table?.rows??[]).flat()]),...q.parts.map(x=>x.requirement)].join(" ").trim().split(/\s+/).length);
  assert.ok(words.every(x=>x>=200&&x<=700));assert.ok(sum(words)>=1200&&sum(words)<=2100);
  for(const q of paper23.questions){
    assert.equal(sum(q.parts.map(x=>x.marks)),25);
    for(const p of q.parts){
      const a=ans(q.id,p.id);
      assert.equal(sum(a.marking.map(x=>x.marks)),p.marks);
      assert.ok(a.show.length&&a.explain.length&&a.traps.length);
      for(const x of a.marking){assert.ok(!marks.has(x.id));marks.add(x.id);assert.ok(x.marks>0);}
      for(const line of [...a.show,...a.explain,...a.traps,...a.marking.map(x=>x.text)]){
        assert.match(line.ar,ar);assert.ok(line.en.trim());assert.doesNotMatch(line.en,ar);
      }
      for(const t of a.tables??[])for(const r of t.rows)assert.equal(r.length,t.headers.length);
    }
  }
  assert.equal(sum(paper23.questions.flatMap(q=>q.parts.map(x=>x.marks))),100);
});

test("Paper 23 Q1 independently reconstructs every displayed consolidated SFP line",()=>{
  const rows=paper23.questions[0].exhibits[1].table.rows;
  const line=(label,i)=>num(rows.find(r=>r[0]===label)[i]);
  for(const i of [1,2]){
    assert.equal(sum(["Property, plant and equipment","Investment in Ember Weave","Inventories","Trade and other receivables","Cash"].map(x=>line(x,i))),line("Total assets",i));
    assert.equal(sum(["Ordinary share capital","Retained earnings","Revaluation surplus","Non-current borrowings","Trade and other payables"].map(x=>line(x,i))),line("Total equity and liabilities",i));
    assert.equal(line("Total assets",i),line("Total equity and liabilities",i));
  }
  const lease=385/1.1+847/1.1**2, interest=lease*.1,dep=lease/2;
  const liability=lease+interest-385,leaseAdjustment=dep+interest-385;
  assert.deepEqual([lease,interest,dep,liability,leaseAdjustment].map(round),[1050,105,525,770,245]);
  const fvStock=400,dtlAcq=fvStock*.25;
  const acquisition=2000+1000+fvStock-dtlAcq, nciAcq=acquisition*.2;
  const goodwill=line("Investment in Ember Weave",1)+nciAcq-acquisition-200;
  const post=line("Retained earnings",2)-1000-fvStock+dtlAcq;
  const rev=line("Revaluation surplus",2),revD=rev*.25,netRev=rev-revD;
  const ppe=line("Property, plant and equipment",1)+line("Property, plant and equipment",2)+lease-dep;
  const wc=line("Inventories",1)+line("Inventories",2);
  const receivables=line("Trade and other receivables",1)+line("Trade and other receivables",2)-300;
  const cash=line("Cash",1)+line("Cash",2);
  const cap=line("Ordinary share capital",1), re=line("Retained earnings",1)-leaseAdjustment+post*.8-200;
  const reserve=netRev*.8,nci=nciAcq+(netRev+post)*.2;
  const borrow=line("Non-current borrowings",1)+line("Non-current borrowings",2);
  const pay=line("Trade and other payables",1)+line("Trade and other payables",2)-300;
  const noncurrentAssets=ppe+goodwill,currentAssets=wc+receivables+cash;
  const equity=cap+re+reserve+nci,ncl=borrow+revD,cl=liability+pay,totalAssets=noncurrentAssets+currentAssets;
  assert.deepEqual([acquisition,goodwill,post,re,reserve,nci,equity,ncl+cl,totalAssets].map(round),[3300,560,850,6185,360,920,13465,6070,19535]);
  assert.equal(round(totalAssets-equity-ncl-cl),0);
  const expected={"Property, plant and equipment (including ROU)":ppe,"Goodwill":goodwill,"Total non-current assets":noncurrentAssets,"Inventories":wc,"Trade and other receivables":receivables,"Cash":cash,"Total current assets":currentAssets,"Total assets":totalAssets,"Parent share capital":cap,"Retained earnings":re,"Revaluation surplus":reserve,"Non-controlling interests":nci,"Total equity":equity,"Non-current borrowings":borrow,"Deferred tax liability":revD,"Total non-current liabilities":ncl,"Current lease liability":liability,"Trade and other payables":pay,"Total current liabilities":cl,"Total liabilities":ncl+cl,"Total equity and liabilities":equity+ncl+cl};
  assert.deepEqual(table("q1","q1a"),Object.fromEntries(Object.entries(expected).map(([k,v])=>[k,round(v)])));
});

test("Paper 23 Q2 discounted onerous exit, closure and amended vesting charges reconcile",()=>{
  const fulf=2150000+250000-1900000,exit=462000/1.1,impair=80000,closure=150000;
  const provision=Math.min(fulf,exit);
  assert.deepEqual([fulf,exit,impair,closure,provision+closure,impair+provision+closure].map(round),[500000,420000,80000,150000,570000,650000]);
  match("q2","q2a",fulf,round(exit),impair,closure,round(provision+closure),round(impair+provision+closure),42000);
  const tech=[90*1000*6/3,84*1000*6,84*1000*6];
  const sup=[19*500*8/3,18*500*8*2/3,18*500*8];
  const schedule=tech.map((v,i)=>[num(String(20+i)),round(v),round(v-(tech[i-1]??0)),round(sup[i]),round(sup[i]-(sup[i-1]??0))].slice(1));
  const actual=ans("q2","q2b").tables[0].rows.map(row=>row.slice(1).map(x=>num(x.en)));
  assert.deepEqual(actual,schedule);
  assert.equal(round(sum(actual.map(r=>r[1]))),504000);
  assert.equal(round(sum(actual.map(r=>r[3]))),72000);
  match("q2","q2b",346666.67);
});
test("Paper 23 Q3 bearer plants and grants, harvest location, cost/NRV and crop grant calculations",()=>{
  const bearer=450000+120000,dep=bearer/15/2,grant=150000/15/2;
  assert.equal(bearer-dep,551000);match("q3","q3a",bearer,dep,bearer-dep,grant,150000-grant,30000+18000+dep,30000+18000+dep-grant);
  const harvest=7000*(16-1-1.2),living=64000-4000-2000,gain=harvest+living-48000;
  const packed=harvest+7000,cost=packed/7000,sold=4000*cost,unsold=3000*cost,closing=3000*14,loss=unsold-closing,sales=4000*20,post=sales-sold-loss;
  assert.deepEqual([harvest,living,gain,packed,sold,unsold,closing,loss,post,gain+post].map(round),[96600,58000,106600,103600,59200,44400,42000,2400,18400,125000]);
  match("q3","q3b",...([harvest,living,gain,packed,sold,unsold,closing,loss,post,gain+post].map(round)));
  assert.deepEqual(table("q3","q3b"),{"FV less costs to sell gain":106600,"Sales of crates":80000,"Cost of sales":-59200,"Inventory write-down to NRV":-2400,"Total profit or loss effect":125000});
  match("q3","q3c",84000,120000);
  assert.match(en("q3","q3c"),/No income at 31 December 20X8/);
});

test("Paper 23 Q4 initial application subtotals and segment reconciliation keep total profit consistent",()=>{
  const prev=840000,invest=15000+45000,finance=90000,op=prev-invest;
  assert.equal(op,780000);assert.equal(op+invest-finance,prev-finance);
  match("q4","q4a",invest,op,op+invest,finance,op+invest-finance);
  const seg=paper23.questions[3].exhibits[1].table.rows;
  const line=label=>sum(seg.find(x=>x[0]===label).slice(1).map(num));
  const external=line("External revenue"),internal=line("Inter-segment revenue"),profits=line("Segment operating profit");
  const operating=profits-55-15-9;
  assert.equal(external,1670);assert.equal(internal,180);assert.equal(operating,221);
  assert.equal(operating-31,190);
  assert.deepEqual(table("q4","q4b"),{"Segment revenue":external+internal,"Eliminate internal revenue":-internal,"Consolidated revenue":external,"Segment profit":profits,"Central costs":-55,"Unrealised profit":-15,"Capitalisation policy difference":-9,"Consolidated operating profit":operating,"Finance expense":-31,"Consolidated profit before tax":operating-31});
});
