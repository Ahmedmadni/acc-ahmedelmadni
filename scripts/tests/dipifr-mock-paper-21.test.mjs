import assert from "node:assert/strict";
import test from "node:test";
import { paper21 } from "../../src/data/dipifr-mock-paper-21.ts";
import { paper21Solutions } from "../../src/data/dipifr-mock-solution-21.ts";

const sum = (xs) => xs.reduce((a,b)=>a+b,0);
const num = (s) => Number(s.replaceAll(",","").replace("—","0"));
const fmt = (v) => v.toLocaleString("en-US",{maximumFractionDigits:2});
const answer = (qid,pid) => paper21Solutions.find(q=>q.questionId===qid).parts.find(p=>p.partId===pid);
const matches = (qid,pid,values) => {
  const part=answer(qid,pid);
  for (const lang of ["ar","en"]) {
    const text=part.show.map(s=>s[lang]).join(" ");
    for(const v of values) assert.ok(text.includes(fmt(v)),`${qid}/${pid}/${lang} missing ${v}`);
  }
};

test("paper 21 original mock structure, bilingual answers and 25-mark rubrics",()=>{
  assert.equal(paper21.durationMinutes,195);
  assert.equal(paper21.number,21);
  assert.equal(paper21.questions.length,4);
  assert.equal(paper21.questions[0].exhibits.length,5);
  assert.equal(paper21.questions[0].parts.length,1);
  assert.deepEqual(paper21.questions[1].parts.map(p=>p.marks),[10,10,5]);
  assert.deepEqual(paper21.questions[2].parts.map(p=>p.marks),[8,9,8]);
  assert.deepEqual(paper21.questions[3].parts.map(p=>p.marks),[8,8,9]);
  const ids = new Set();
  for(const q of paper21.questions){
    assert.equal(sum(q.parts.map(p=>p.marks)),25);
    const solution = paper21Solutions.find(a=>a.questionId===q.id);
    assert.ok(solution.links.length >= 2);
    assert.equal(solution.parts.length,q.parts.length);
    for(const p of q.parts){
      const a=answer(q.id,p.id);
      assert.equal(sum(a.marking.map(x=>x.marks)),p.marks);
      assert.ok(a.show.length>0 && a.explain.length>0 && a.traps.length>0);
      for(const criterion of a.marking) {
        assert(!ids.has(criterion.id)); ids.add(criterion.id); assert(criterion.marks>0);
      }
      for(const line of [...a.show,...a.explain,...a.traps,...a.marking.map(x=>x.text)]) {
        assert.ok(line.ar && line.en);
      }
    }
  }
});

test("paper 21 Q1 balances individually then independently consolidates land, inspection, loan ECL and NCI",()=>{
  const rows=paper21.questions[0].exhibits[1].table.rows;
  const line=(label,i)=>num(rows.find(x=>x[0]===label)[i]);
  for(const i of [1,2]){
    assert.equal(sum(["Property, plant and equipment","Investment in Tern","Loan receivable","Inventories","Trade and other receivables","Cash"].map(x=>line(x,i))),line("Total assets",i));
    assert.equal(sum(["Ordinary share capital","Retained earnings","Non-current external borrowing","Non-current loan from Larkstone","Trade and other payables"].map(x=>line(x,i))),line("Total equity and liabilities",i));
    assert.equal(line("Total assets",i),line("Total equity and liabilities",i));
  }
  const acqRE=2400, share=.75, uplift=400, dep=uplift/4;
  const acqNA=line("Ordinary share capital",2)+acqRE+uplift;
  const nci0=acqNA*(1-share);
  const goodwill=line("Investment in Tern",1)+nci0-acqNA;
  const land=700-540, inspection=240-60-240/3*6/12;
  const closeNA=line("Ordinary share capital",2)+line("Retained earnings",2)+uplift-dep-land;
  const post=closeNA-acqNA;
  const allowance=line("Non-current loan from Larkstone",2)-line("Loan receivable",1);
  const re=line("Retained earnings",1)+inspection+allowance+post*share;
  const nci=nci0+post*(1-share);
  const ppe=line("Property, plant and equipment",1)+line("Property, plant and equipment",2)+uplift-dep-land+inspection;
  const inv=line("Inventories",1)+line("Inventories",2);
  const rec=line("Trade and other receivables",1)+line("Trade and other receivables",2);
  const cash=line("Cash",1)+line("Cash",2);
  const nc=ppe+goodwill, current=inv+rec+cash, assets=nc+current;
  const cap=line("Ordinary share capital",1), eq=cap+re+nci;
  const borrowing=line("Non-current external borrowing",1), pay=line("Trade and other payables",1)+line("Trade and other payables",2);
  const liab=borrowing+pay;
  assert.equal(acqNA,4800); assert.equal(goodwill,1200); assert.equal(post,380);
  assert.equal(re,8745); assert.equal(nci,1295); assert.equal(assets,20540); assert.equal(eq,16040); assert.equal(liab,4500);
  assert.equal(assets-eq-liab,0);
  const expected={
    "Property, plant and equipment":ppe,"Goodwill":goodwill,"Total non-current assets":nc,
    "Inventories":inv,"Trade and other receivables":rec,"Cash":cash,"Total current assets":current,"Total assets":assets,
    "Parent share capital":cap,"Retained earnings":re,"Non-controlling interests":nci,"Total equity":eq,
    "Non-current external borrowing":borrowing,"Trade and other payables":pay,"Total liabilities":liab,"Total equity and liabilities":eq+liab
  };
  const display=Object.fromEntries(answer("q1","q1a").tables[0].rows.map(row=>[row[0].en,num(row[1].en)]));
  assert.deepEqual(display,expected);
  assert.deepEqual(answer("q1","q1a").tables[0].rows.map(row=>row[1].ar),answer("q1","q1a").tables[0].rows.map(row=>row[1].en));
});

test("paper 21 independently reconciles revenue and pension positions",()=>{
  const days=9,term=24, fee=36000, monthly=7500;
  const consideration=fee+monthly*term,revenue=consideration*days/term, collections=fee+monthly*days;
  const liability=collections-revenue, costs=9600+18000, amort=costs*days/term, asset=costs-amort, expense=amort+2400;
  assert.deepEqual([consideration,revenue,collections,liability,amort,asset,expense],[216000,81000,103500,22500,10350,17250,12750]);
  matches("q2","q2a",[consideration,revenue,collections,liability,amort,asset,expense]);
  const pre=890000-790000, updated=900000-780000, oci=updated-pre, curtail=90000, settlement=80000-72000;
  const final=(900000-curtail-80000)-(780000-72000);
  assert.equal(pre+oci-curtail-settlement,final);
  assert.deepEqual([pre,updated,oci,curtail,settlement,curtail+settlement,final],[100000,120000,20000,90000,8000,98000,22000]);
  matches("q2","q2b",[pre,updated,oci,curtail,settlement,curtail+settlement,final]);
});

test("paper 21 independently reconstructs IFRS 9 interest, liability modification and lifetime credit losses",()=>{
  const cost=384000+16000, interest=cost*.075, carrying=cost+interest-12000;
  assert.deepEqual([cost,interest,carrying],[400000,30000,418000]);matches("q3","q3a",[cost,interest,carrying]);
  const oldPV=540000*100/108, adjustedPV=496800*100/108;
  const difference=oldPV-adjustedPV, ratio=difference/oldPV, expense=adjustedPV*8/100;
  assert.deepEqual([oldPV,adjustedPV,difference,ratio,expense,adjustedPV+expense],[500000,460000,40000,.08,36800,496800]);
  matches("q3","q3b",[oldPV,adjustedPV,difference,expense,adjustedPV+expense]);
  const altPV=475200*100/108, altDifference=oldPV-altPV, fair=450000, gain=oldPV-fair;
  assert.deepEqual([altPV,altDifference,altDifference/oldPV,fair,gain],[440000,60000,.12,450000,50000]);
  matches("q3","q3b",[altPV,altDifference,fair,gain]);
  const net3=315000-75000, int3=net3*.06, trade=160000+60000+30000;
  const matrix=160000*.01+60000*.04+30000*.18;
  assert.deepEqual([net3,int3,matrix,matrix-6500,trade-matrix,matrix-trade*.01],[240000,14400,9400,2900,240600,6900]);matches("q3","q3c",[net3,int3,matrix,matrix-6500,trade-matrix,matrix-trade*.01]);
});

test("paper 21 Q4 joint venture carrying amount reconciles without capital commitment",()=>{
 const netAssets=600000, share=.5, goodwill=20000, investment=netAssets*share+goodwill;
 assert.equal(investment,320000);
 matches("q4","q4a",[netAssets,goodwill,investment,15000,125000]);
});
