import assert from "node:assert/strict";
import test from "node:test";
import {paper30} from "../../src/data/dipifr-mock-paper-30.ts";
import {paper30Solutions} from "../../src/data/dipifr-mock-solution-30.ts";
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const num=s=>Number(s.replaceAll(",","").replace(/^\((.*)\)$/,"-$1").replace("—","0"));
const solution=(q,p)=>paper30Solutions.find(x=>x.questionId===q).parts.find(x=>x.partId===p);
const table=(q,p,t)=>Object.fromEntries(solution(q,p).tables[t].rows.map(r=>[r[0].en,num(r.at(-1).en)]));
const en=(q,p)=>solution(q,p).show.map(x=>x.en).join(" ");
const fmt=x=>x.toLocaleString("en-US",{maximumFractionDigits:2});
const match=(q,p,...values)=>values.forEach(x=>assert.ok(en(q,p).includes(fmt(x)),`${q}/${p} missing ${fmt(x)}`));
const ar=/\p{Script=Arabic}/u;
test("Paper 30 workload, requirements, bilingual content and 100-mark marking grid",()=>{
  assert.equal(paper30.number,30); assert.equal(paper30.durationMinutes,195); assert.equal(paper30.id,"dipifr-mock-30");
  assert.equal(paper30.questions.length,4);
  assert.deepEqual(paper30.questions.map(q=>q.exhibits.length),[5,3,3,3]); 
  assert.equal(paper30.questions[0].parts.length,1);
  assert.deepEqual(paper30.questions[1].parts.map(p=>p.marks),[10,10,5]);
  assert.deepEqual(paper30.questions[3].parts.map(p=>p.marks),[8,9,8]);
  const ids=new Set(),wordCounts=paper30.questions.map(q=>[q.title,...q.exhibits.flatMap(e=>[e.title,...(e.paragraphs??[]),...(e.table?.headers??[]),...(e.table?.rows??[]).flat()]),...q.parts.map(x=>x.requirement)].join(" ").split(/\s+/).length);
  assert.ok(wordCounts.every(x=>x>=200&&x<=700)); assert.ok(sum(wordCounts)>=1200&&sum(wordCounts)<=2100); 
  assert.equal(sum(paper30.questions.flatMap(q=>q.parts.map(p=>p.marks))),100); 
  for(const q of paper30.questions){ 
    assert.equal(sum(q.parts.map(p=>p.marks)),25);
    const solved=paper30Solutions.find(x=>x.questionId===q.id); assert.ok(solved.links.length); assert.equal(solved.parts.length,q.parts.length);
    for(const p of q.parts){
      const a=solution(q.id,p.id); assert.equal(sum(a.marking.map(c=>c.marks)),p.marks);
      assert.ok(a.show.length&&a.explain.length&&a.traps.length);
      for(const c of a.marking){assert.ok(c.marks>0&&!ids.has(c.id));ids.add(c.id);assert.match(c.id,/^p30-q[1-4][abc]-\d\d$/);}
      for(const s of [...a.show,...a.explain,...a.traps,...a.marking.map(c=>c.text)]) {assert.match(s.ar,ar);assert.ok(s.en.trim());assert.doesNotMatch(s.en,ar);}
      for(const t of a.tables??[]) for(const r of t.rows) assert.equal(r.length,t.headers.length);
    }
  }
  assert.equal(ids.size,100);
});
test("Paper 30 Q1 independently solves mixed consideration and every statement line; draft and final zero differences",()=>{
  const rows=paper30.questions[0].exhibits[1].table.rows;
  const line=(label,i)=>num(rows.find(r=>r[0]===label)[i]);
  for(const i of [1,2]){
    assert.equal(sum(["Property, plant and equipment","Investment in Tern","Inventories","Trade and other receivables","Cash"].map(k=>line(k,i))),line("Total assets",i));
    assert.equal(sum(["Ordinary share capital","Share premium","Retained earnings","Non-current borrowings","Trade and other payables"].map(k=>line(k,i))),line("Total equity and liabilities",i));
    assert.equal(line("Total assets",i),line("Total equity and liabilities",i));
  }
  const consideration=300+1700+2800,machineGain=1700-1200;
  const correctedInvestment=line("Investment in Tern",1)+1700+2800-80-100;
  assert.equal(correctedInvestment,consideration);
  const acquisitionNetAssets=2000+2200+500;
  const nciAcq=950,goodwill=consideration+nciAcq-acquisitionNetAssets;
  const amort=500/5,intangible=500-amort;
  const adjustedPostProfit=line("Retained earnings",2)-2200+200-amort;
  const nci=nciAcq+.2*adjustedPostProfit-.2*200;
  const purp=(500-400)*.6;
  const re=line("Retained earnings",1)+machineGain-100-.8*200+.8*adjustedPostProfit-purp;
  const reAlt=line("Retained earnings",1)+machineGain-100+.8*(line("Retained earnings",2)-2200-amort)-purp;
  assert.equal(re,reAlt);
  const ppe=line("Property, plant and equipment",1)+line("Property, plant and equipment",2)-1200;
  const inv=line("Inventories",1)+line("Inventories",2)-purp;
  const elim=200+.8*200;
  const rec=line("Trade and other receivables",1)+line("Trade and other receivables",2)-elim;
  const cash=line("Cash",1)+line("Cash",2);
  const cap=line("Ordinary share capital",1)+1000;
  const premium=line("Share premium",1)+2800-1000-80;
  const borrow=line("Non-current borrowings",1)+line("Non-current borrowings",2);
  const pay=line("Trade and other payables",1)+line("Trade and other payables",2)-elim;
  const nca=ppe+intangible+goodwill,ca=inv+rec+cash,total=nca+ca;
  const eq=cap+premium+re+nci,liab=borrow+pay;
  assert.deepEqual([consideration,machineGain,acquisitionNetAssets,goodwill,amort,adjustedPostProfit,nci,re,purp,total,eq,liab],[4800,500,4700,1050,100,800,1070,6420,60,21630,15210,6420]);
  assert.equal(total-eq-liab,0);
  assert.deepEqual(table("q1","q1a",0),{"Cash consideration":300,"Machine fair value":1700,"Shares issued fair value":2800,"Total consideration":consideration,"NCI at fair value":950,"Identifiable net assets":-acquisitionNetAssets,"Goodwill":goodwill});
  assert.deepEqual(table("q1","q1a",1),{"Property, plant and equipment":ppe,"Contractual customer relationships":intangible,"Goodwill":goodwill,"Total non-current assets":nca,"Inventories":inv,"Trade and other receivables":rec,"Cash":cash,"Total current assets":ca,"Total assets":total,"Parent share capital":cap,"Parent share premium":premium,"Group retained earnings":re,"Non-controlling interests":nci,"Total equity":eq,"Non-current borrowings":borrow,"Trade and other payables":pay,"Total liabilities":liab,"Total equity and liabilities":eq+liab});
});
test("Paper 30 Q2 class revaluation, separate gain/loss and equity transfers",()=>{
  const rows=paper30.questions[1].exhibits[0].table.rows;
  const [north,flint,quay]=rows.map(r=>num(r[2])-num(r[1]));
  const pnlNorth=Math.min(100,north),ociNorth=north-pnlNorth;
  const ociFlint=-Math.min(110,-flint),pnlFlint=flint-ociFlint;
  const pnl=pnlNorth+pnlFlint,oci=ociNorth+ociFlint+quay;
  const northSale=930-num(rows[0][2]),quayDep=num(rows[2][2])/6,quayTransfer=quayDep-num(rows[2][1])/6;
  assert.deepEqual([north,flint,quay,pnl,oci,northSale,quayDep,quayTransfer],[170,-210,60,0,20,10,110,10]);
  const actual=solution("q2","q2a").tables[0].rows.map(r=>r.slice(1).map(c=>num(c.en)));
  assert.deepEqual(actual,[[north,pnlNorth,ociNorth,920],[flint,pnlFlint,ociFlint,1030],[quay,0,quay,660],[north+flint+quay,pnl,oci,2610]]);
  match("q2","q2a",10,70,110,550,50);
});
test("Paper 30 Q2 midyear plan settlement — independent full liability bridge",()=>{
  const openObl=4800,openAssets=4200; 
  const half1OblInterest=openObl*.04/2,half1AssetInterest=openAssets*.04/2;
  const expected1Obl=openObl+half1OblInterest+180,expected1Assets=openAssets+half1AssetInterest;
  const r1Obl=5150-expected1Obl,r1Asset=4400-expected1Assets,oci1=r1Obl-r1Asset;
  const gain=900-840;
  const postObl=5150-900,postAssets=4400-840;
  const half2OblInterest=postObl*.05/2,half2AssetInterest=postAssets*.05/2;
  const expected2Obl=postObl+half2OblInterest+165,expected2Assets=postAssets+half2AssetInterest;
  const r2Obl=4600-expected2Obl,r2Asset=3670-expected2Assets,oci2=r2Obl-r2Asset;
  const pnl=180+165+half1OblInterest-half1AssetInterest+half2OblInterest-half2AssetInterest-gain;
  const oci=oci1+oci2,net=4600-3670;
  assert.deepEqual([half1OblInterest,half1AssetInterest,expected1Obl,expected1Assets,r1Obl,r1Asset,oci1,gain,postObl,postAssets,half2OblInterest,half2AssetInterest,expected2Obl,expected2Assets,r2Obl,r2Asset,oci2,pnl,oci,net],[96,84,5076,4284,74,116,-42,60,4250,3560,106.25,89,4521.25,3649,78.75,21,57.75,314.25,15.75,930]);
  assert.equal(openObl-openAssets+pnl+oci,net);
  const actual=solution("q2","q2b").tables[0].rows.map(r=>r.slice(1).map(c=>num(c.en)));
  assert.deepEqual(actual,[[openObl,openAssets,600],[expected1Obl,expected1Assets,792],[r1Obl,r1Asset,oci1],[5150,4400,750],[-900,-840,-gain],[postObl,postAssets,690],[expected2Obl,expected2Assets,872.25],[r2Obl,r2Asset,oci2],[4600,3670,net]]);
  match("q2","q2b",pnl,oci,net);
});
test("Paper 30 Q3 cumulative hedge effectiveness, acquisition basis and discontinued forecast hedge",()=>{
  const d1=60000,d2=75000,e1=Math.min(d1,55000),e2=Math.min(d2,70000);
  const ie1=d1-e1,ie2=d2-e2,basis=760000-e2,dep=basis/5/2,closing=basis-dep;
  assert.deepEqual([e1,e2,ie1,ie2,e2-e1,basis,dep,closing],[55000,70000,5000,5000,15000,690000,69000,621000]);
  assert.equal(basis-(760000-d2),ie2);
  assert.deepEqual(solution("q3","q3a").tables[0].rows.map(r=>r.slice(1).map(c=>num(c.en))),[[d1,e1,ie1],[d2,e2,ie2],[0,0,ie2]]);
  match("q3","q3a",basis,dep,closing);
  const discontinuedLoss=32000,laterGain=9000,settlement=discontinuedLoss-laterGain;
  assert.equal(settlement,23000);match("q3","q3b",discontinuedLoss,laterGain,settlement);
  assert.match(en("q3","q3b"),/no longer highly probable/);assert.match(en("q3","q3b"),/no longer expected/);
});
test("Paper 30 Q4 recognition threshold, associate loss cap/reinstatement and climate target reconciliation",()=>{
  const reported=504000,omitted=7000,threshold=500000;
  assert.equal(reported-omitted,497000);assert.equal(threshold-(reported-omitted),3000);
  match("q4","q4a",240000,54000,497000,3000);
  const ordinary=500000,loan=150000-20000,shareLoss=.3*2400000;
  const recognised=Math.min(shareLoss,ordinary+loan),unrec=shareLoss-recognised;
  const shareProfit=.3*1000000,profit=shareProfit-unrec,restoredLoan=Math.min(loan,profit),restoredOrdinary=profit-restoredLoan;
  assert.deepEqual([loan,shareLoss,recognised,unrec,profit,restoredLoan,restoredOrdinary],[130000,720000,630000,90000,210000,130000,80000]);
  assert.deepEqual(solution("q4","q4b").tables[0].rows.map(r=>r.slice(1).map(c=>num(c.en))),[[ordinary,0,restoredOrdinary],[loan,0,restoredLoan],[ordinary+loan,0,profit],[0,unrec,0]]);
  match("q4","q4b",recognised,unrec,profit,restoredOrdinary);
  const current=600+200,target=900*.7,gap=current-target,reduction=Math.round((900-current)/900*10000)/100,all=current+1900;
  assert.deepEqual([current,target,gap,reduction,all],[800,630,170,11.11,2700]);
  match("q4","q4c",current,target,gap,reduction,all);
});
