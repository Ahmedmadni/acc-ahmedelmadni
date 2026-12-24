import assert from "node:assert/strict";
import test from "node:test";
import {paper22} from "../../src/data/dipifr-mock-paper-22.ts";
import {paper22Solutions} from "../../src/data/dipifr-mock-solution-22.ts";

const sum = values => values.reduce((a,b)=>a+b,0);
const number = s => s==="—"?0:s.startsWith("(")?-Number(s.slice(1,-1).replaceAll(",","")):Number(s.replaceAll(",",""));
const part=(q,p)=>paper22Solutions.find(a=>a.questionId===q).parts.find(a=>a.partId===p);
const show=(q,p)=>part(q,p).show.map(x=>x.en).join(" ");
const includes=(q,p,values)=>values.forEach(v=>assert(show(q,p).includes(v.toLocaleString("en-US",{maximumFractionDigits:3})),q+"/"+p+" missing "+v));
const result=(q,p)=>Object.fromEntries(part(q,p).tables[0].rows.map(r=>[r[0].en,number(r[1].en)]));

test("paper 22 keeps 100 marks, original part structure and bilingual solutions",()=>{
  assert.equal(paper22.durationMinutes,195);
  assert.equal(paper22.questions.length,4);
  assert.equal(paper22.questions[0].exhibits.length,5);
  assert.equal(paper22.questions[0].parts.length,1);
  assert.deepEqual(paper22.questions[1].parts.map(p=>p.marks),[10,10,5]);
  assert.equal(paper22.questions[3].parts.length,3);
  const ids=new Set();
  for(const q of paper22.questions){
    assert.equal(sum(q.parts.map(p=>p.marks)),25);
    for(const p of q.parts){
      const a=part(q.id,p.id);
      assert.equal(sum(a.marking.map(x=>x.marks)),p.marks);
      for(const x of a.marking){assert(x.marks>0);assert(!ids.has(x.id));ids.add(x.id);}
      for(const x of [...a.show,...a.explain,...a.traps,...a.marking.map(x=>x.text)])assert(x.ar&&x.en);
    }
  }
});

test("paper 22 restores realised opening profit, eliminates closing profit and proves attribution",()=>{
  const rows=paper22.questions[0].exhibits[1].table.rows;
  const val=(label,i)=>number(rows.find(r=>r[0]===label)[i]);
  for(const i of [1,2]){
    assert.equal(val("Revenue",i)+val("Cost of sales",i),val("Gross profit",i));
    assert.equal(val("Gross profit",i)+val("Other operating income",i)+val("Distribution costs",i)+val("Administrative expenses",i),val("Operating profit",i));
    assert.equal(val("Operating profit",i)+val("Dividend income",i)+val("Finance costs",i),val("Profit before tax",i));
    assert.equal(val("Profit before tax",i)+val("Tax expense",i),val("Profit for the year",i));
  }
  const total=label=>val(label,1)+val(label,2);
  const openingProfit=360-270;
  const closingProfit=(280-200)*.5;
  const increment=(1440-960)/6;
  const internal=900, services=150, dividend=320*.75;
  const revenue=total("Revenue")-internal;
  const cos=total("Cost of sales")+internal+openingProfit-closingProfit-increment;
  const gross=revenue+cos;
  const distribution=total("Distribution costs");
  const administration=total("Administrative expenses")+services;
  const other=total("Other operating income")-services;
  const operating=gross+distribution+administration+other;
  const finance=total("Finance costs");
  const investmentIncome=total("Dividend income")-dividend;
  const pbt=operating+finance+investmentIncome;
  const tax=total("Tax expense"),profit=pbt+tax;
  const nci=(val("Profit for the year",2)-closingProfit-increment)*.25;
  const owners=profit-nci;
  assert.equal(profit,total("Profit for the year")-dividend+openingProfit-closingProfit-increment);
  assert.equal(profit-owners-nci,0);
  assert.equal(profit,2910);assert.equal(owners,2740);assert.equal(nci,170);
  assert.equal(openingProfit,90);assert.equal(closingProfit,40);assert.equal(increment,80);
  assert.deepEqual(result("q1","q1a"),{
    "Revenue":revenue,"Cost of sales":cos,"Gross profit":gross,"Distribution costs":distribution,"Administrative expenses":administration,"Operating profit":operating,"Profit before financing and income taxes":operating+investmentIncome,"Finance costs":finance,"Profit before tax":pbt,"Tax expense":tax,"Profit for the year":profit,"Profit attributable to owners of parent":owners,"Profit attributable to NCI":nci,"Total attributable profit":owners+nci
  });
});

test("paper 22 recomputes lease, grants, PPE, restoration and currency/valuation answers",()=>{
  const annuity=[1,2,3].reduce((t,y)=>t+1/1.08**y,0);
  const liability=95000*annuity, rou=liability-12000+6000;
  const dep=rou/3, interest=liability*.08;
  const end=liability+interest-95000, r=Math.round;
  assert.equal(r(liability),244824);assert.equal(r(rou),238824);assert.equal(r(end),169410);
  includes("q2","q2a",[r(liability),r(rou),r(dep),r(interest),r(end),r(rou-dep),r(dep+interest+7500+15000)]);
  const land=360000, release=land/6, prior=24000;
  includes("q2","q2b",[land,release,land-release,release+prior]);
  const cost=450000-20000+15000+24000+12000+36000;
  const motorDep=117000/3*.5, frameDep=(cost-117000-20000)/8*.5;
  assert.equal(cost,517000);assert.equal(motorDep+frameDep,43250);
  const carrying=cost-motorDep-frameDep;
  assert.equal(carrying,473750);
  const ppe=result("q3","q3a");
  assert.equal(ppe["Total cost"],cost);assert.equal(ppe["Carrying amount"],carrying);
  assert.equal(ppe["Motor depreciation"],-motorDep);assert.equal(ppe["Frame depreciation"],-frameDep);
  includes("q3","q3a",[cost,motorDep,frameDep,carrying,Math.abs(9000-5000-8000-7000-4000-motorDep-frameDep)]);
  includes("q3","q3b",[112000+23000,112000-86000,61000+12000]);
  const revision=73000-55000, revaluedCostModel=184000+revision, annualDep=(revaluedCostModel-4000)/6;
  const unwind=73000*.05, hypotheticalRelease=55000-28000;
  includes("q3","q3c",[revision,revaluedCostModel,annualDep,revaluedCostModel-annualDep,unwind,73000+unwind,hypotheticalRelease,hypotheticalRelease-20000]);
  const historic=100000*2, closing=100000*2.7;
  includes("q4","q4b",[historic,closing,closing-historic]);
  includes("q4","q4c",[76000-4000]);
  assert.match(show("q4","q4c"),/Level 2/);
});
