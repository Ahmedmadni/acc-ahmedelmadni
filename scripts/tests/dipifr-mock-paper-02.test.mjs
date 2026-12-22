import assert from "node:assert/strict";
import test from "node:test";
import { paper02 } from "../../src/data/dipifr-mock-paper-02.ts";
import { paper02Solutions } from "../../src/data/dipifr-mock-solution-02.ts";
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const round=n=>Number(n.toFixed(2));
const parse=s=>Number(s.replaceAll(",","").replace("—","0").replace("(","-").replace(")",""));
const showNumbers=(q,p,values)=>{
 const part=paper02Solutions.find(x=>x.questionId===q).parts.find(x=>x.partId===p);
 for(const lang of ["ar","en"]) for(const v of values){
  const text=part.show.map(x=>x[lang]).join(" ");
  assert.ok(text.includes(v.toLocaleString("en-US",{maximumFractionDigits:3}))||text.includes(String(v)),q+":"+p+":"+lang+" missing "+v);
 }
};
test("paper 02 structural, language and rubric integrity",()=>{
 assert.equal(paper02.id,"dipifr-mock-02");
 assert.equal(paper02.number,2);
 assert.equal(paper02.durationMinutes,195);
 assert.equal(paper02.questions.length,4);
 assert.equal(paper02.questions[0].exhibits.length,5);
 assert.equal(paper02.questions[0].parts.length,1);
 assert.deepEqual(paper02.questions[1].parts.map(p=>p.marks),[10,10,5]);
 assert.ok(paper02.questions[3].parts.every(x=>x.marks>=7&&x.marks<=11));
 let all=0;
 const ids=new Set();
 for(const q of paper02.questions){
  const answer=paper02Solutions.find(x=>x.questionId===q.id);
  assert.equal(sum(q.parts.map(x=>x.marks)),25);
  assert.equal(q.parts.length,answer.parts.length);
  all+=25;
  assert.ok(answer.links.some(x=>x.href==="/library/glossary"));
  for(const e of q.exhibits){
   if(e.table) for(const row of e.table.rows) assert.equal(row.length,e.table.headers.length);
   assert.doesNotMatch(JSON.stringify(e),/\p{Script=Arabic}/u);
  }
  for(const p of q.parts){
   const a=answer.parts.find(x=>x.partId===p.id);
   assert.equal(sum(a.marking.map(x=>x.marks)),p.marks);
   assert.ok(a.show.length&&a.explain.length&&a.traps.length);
   for(const t of [...a.show,...a.explain,...a.traps,...a.marking.map(x=>x.text)]){
    assert.match(t.ar,/\p{Script=Arabic}/u);
    assert.doesNotMatch(t.en,/\p{Script=Arabic}/u);
   }
   for(const m of a.marking){assert.ok(!ids.has(m.id));ids.add(m.id);assert.ok(m.marks>0);}
  }
 }
 assert.equal(all,100);
});
test("Paper 02 Q1 standalone and consolidated profit reconciliations, attribution and subtotals",()=>{
 const rows=paper02.questions[0].exhibits[1].table.rows;
 const val=(label,c)=>parse(rows.find(r=>r[0]===label)[c]);
 for(const c of [1,2]){
  assert.equal(val("Revenue",c)+val("Cost of sales",c),val("Gross profit",c));
  assert.equal(val("Gross profit",c)+val("Operating expenses",c)+val("Gain on disposal of plant",c),val("Operating profit",c));
  assert.equal(val("Operating profit",c)+val("Dividend income (investing)",c)+val("Finance costs",c),val("Profit before tax",c));
  assert.equal(val("Profit before tax",c)+val("Income tax expense",c),val("Profit for the year",c));
 }
 const f=9/12, gain=960-720, intra=900, purp=intra*20/120*.5, dep=800/5*f, share=1000*.30;
 const revenue=val("Revenue",1)+val("Revenue",2)*f-intra;
 const cos=-val("Cost of sales",1)-val("Cost of sales",2)*f-intra+purp+dep;
 const gross=revenue-cos, opEx=-val("Operating expenses",1)-val("Operating expenses",2)*f;
 const operating=gross-opEx, pbfit=operating+share;
 const finance=-val("Finance costs",1)-val("Finance costs",2)*f;
 const tax=-val("Income tax expense",1)-val("Income tax expense",2)*f;
 const profit=pbfit-finance-tax;
 const post=(val("Profit for the year",2)-gain)*f+gain;
 const postAdjusted=post-dep-gain, nci=postAdjusted*.25, parent=profit-nci;
 assert.deepEqual([gain,purp,dep,share,revenue,cos,gross,opEx,operating,pbfit,finance,tax,profit,post,postAdjusted,nci,parent],[240,75,120,300,32700,20295,12405,3900,8505,8805,580,2055,6170,1905,1545,386.25,5783.75]);
 assert.equal(profit,val("Profit for the year",1)+post-dep-gain-purp-val("Dividend income (investing)",1)+share);
 assert.equal(parent+nci,profit);
 showNumbers("q1","q1a",[profit,parent,nci,purp,dep,operating,pbfit]);
});
test("Paper 02 Q2 awards and intangible asset",()=>{
 const eqOpening=(100-5-7)*500*6/3/1000;
 const eqClosing=(100-5-4-3)*500*6*2/3/1000;
 const cashOpening=36*200*4.5/2/1000;
 const cashBefore=35*200*6.2/1000;
 const paid=15*200*6.2/1000;
 const expense=cashBefore-cashOpening;
 assert.deepEqual([eqOpening,eqClosing,eqClosing-eqOpening,cashOpening,cashBefore,round(expense),paid,round(cashBefore-paid)],[88,176,88,16.2,43.4,27.2,18.6,24.8]);
 assert.equal(180+120+360+75+45,780);
 const amort=360/3*3/12, carrying=360-amort, cost=180+120+75+45+amort;
 assert.deepEqual([amort,carrying,cost],[30,330,450]);
 assert.equal(carrying+cost,780);
 showNumbers("q2","q2a",[176,88,16.2,43.4,27.2,18.6,24.8,115.2]);
 showNumbers("q2","q2b",[360,30,330,450]);
});
test("Paper 02 Q3 monetary liability, foreign net investment and translation bridge",()=>{
 const asset=100*1.2, first=40*1.25, old=40*1.2, payable=60*1.35, fx=payable-60*1.2+first-old;
 const dep=asset/5*4/12;
 assert.deepEqual([asset,first,old,payable,fx,dep,asset-dep],[120,50,48,81,11,8,112]);
 const open=2000*1.2, profit=500*1.3, dividend=100*1.35, close=(2000+500-100)*1.4;
 const goodwillOpen=300*1.2, goodwillClose=300*1.4;
 const diff=close-open-profit+dividend, total=diff+goodwillClose-goodwillOpen;
 assert.deepEqual([open,profit,dividend,close,goodwillOpen,goodwillClose,diff,total,total*.8,total*.2],[2400,650,135,3360,360,420,445,505,404,101]);
 assert.equal(open+goodwillOpen+profit-dividend+total,close+goodwillClose);
 assert.equal(round(100*1.4-100*1.2),20);
 showNumbers("q3","q3a",[120,50,48,81,11,8,112]);
 showNumbers("q3","q3b",[3360,420,445,505,404,101]);
 showNumbers("q3","q3c",[120,140,20]);
});
test("Paper 02 Q4 thresholds, location adjustment and property movement",()=>{
 const rows=paper02.questions[3].exhibits[0].table.rows.map(([id,...nums])=>({id,external:parse(nums[0]),internal:parse(nums[1]),profit:parse(nums[2]),assets:parse(nums[3])}));
 const revenue=sum(rows.map(x=>x.external+x.internal)),maxProfit=Math.max(sum(rows.filter(x=>x.profit>0).map(x=>x.profit)),Math.abs(sum(rows.filter(x=>x.profit<0).map(x=>x.profit))));
 const assets=sum(rows.map(x=>x.assets));
 const report=rows.filter(x=>x.external+x.internal>=revenue*.1||Math.abs(x.profit)>=maxProfit*.1||x.assets>=assets*.1);
 assert.deepEqual(report.map(x=>x.id),["A","B","C","D"]);
 const coverage=100*sum(report.map(x=>x.external))/sum(rows.map(x=>x.external));
 assert.equal(round(coverage),95.06);
 assert.deepEqual([48-2-3,52-1-4,48-3],[43,47,45]);
 const cost=2000+80, gain1=2300-cost,gain2=2450-2300,dep=2450/20*6/12;
 assert.deepEqual([cost,gain1,gain2,dep,2450-dep,gain2-dep],[2080,220,150,61.25,2388.75,88.75]);
 showNumbers("q4","q4a",[100,11,770,810,95.06]);
 showNumbers("q4","q4b",[43,47,45]);
 showNumbers("q4","q4c",[2080,220,150,61.25,2388.75]);
});

