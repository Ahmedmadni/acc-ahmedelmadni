import assert from "node:assert/strict";
import test from "node:test";
import { paper05 } from "../../src/data/dipifr-mock-paper-05.ts";
import { paper05Solutions } from "../../src/data/dipifr-mock-solution-05.ts";
const sum = xs => xs.reduce((a,b)=>a+b,0);
const round = (x,n=3)=>Number(x.toFixed(n));
const solution = (q,p)=>paper05Solutions.find(x=>x.questionId===q).parts.find(x=>x.partId===p);
function contains(q,p,values){
  for(const lang of ["ar","en"]){
    const show=solution(q,p).show.map(x=>x[lang]).join("\n");
    for(const v of values) assert.ok(show.includes(v.toLocaleString("en-US",{maximumFractionDigits:3})) || show.includes(String(v)), `${q}:${p}:${lang} missing ${v}`);
  }
}
test("Paper 05: all requirements, rubrics and bilingual model answers align",()=>{
  assert.equal(paper05.number,5);
  assert.equal(paper05.durationMinutes,195);
  assert.equal(paper05.questions.length,4);
  assert.equal(paper05.questions[0].exhibits.length,5);
  assert.equal(paper05.questions[0].parts.length,1);
  assert.deepEqual(paper05.questions.map(q=>q.parts.map(p=>p.marks)),[[25],[10,10,5],[10,11,4],[9,8,8]]);
  const ids=new Set(), markingIds=new Set();
  let total=0;
  for (const q of paper05.questions){
    assert.ok(!ids.has(q.id)); ids.add(q.id);
    assert.equal(sum(q.parts.map(p=>p.marks)),25); total+=25;
    for(const e of q.exhibits){
      assert.ok(e.title && (e.paragraphs?.length || e.table?.rows?.length));
      assert.doesNotMatch(e.title+(e.paragraphs??[]).join(" "),/\p{Script=Arabic}/u);
      if(e.table) for(const row of e.table.rows) assert.equal(row.length,e.table.headers.length);
    }
    const model=paper05Solutions.find(x=>x.questionId===q.id);
    assert.ok(model.links.some(x=>x.href==="/library/glossary"));
    assert.equal(model.parts.length,q.parts.length);
    for(const p of q.parts){
      assert.ok(!ids.has(p.id));ids.add(p.id);
      assert.doesNotMatch(p.requirement,/\p{Script=Arabic}/u);
      const a=solution(q.id,p.id);
      assert.equal(sum(a.marking.map(x=>x.marks)),p.marks);
      for(const item of [...a.show,...a.explain,...a.traps,...a.marking.map(x=>x.text)]){
        assert.ok(item.ar.length>10 && /\p{Script=Arabic}/u.test(item.ar));
        assert.ok(item.en.length>10 && !/\p{Script=Arabic}/u.test(item.en));
      }
      for(const k of a.marking){
        assert.ok(k.marks>0&&!markingIds.has(k.id)); markingIds.add(k.id);
      }
    }
  }
  assert.equal(total,100);
});
test("Paper 05 Q1: printed standalone SFPs and consolidated foreign-operation SFP balance",()=>{
  const e=paper05.questions[0].exhibits;
  const rows=e[1].table.rows;
  const val=(name,col)=>Number(rows.find(x=>x[0]===name)[col].replaceAll(",","").replace("—","0"));
  const a=["Property, plant and equipment","Investment in Fjord","Loan to Fjord","Inventories","Trade receivables","Cash and cash equivalents"];
  const l=["Ordinary share capital","Retained earnings","Loan from Orchid","External borrowings","Trade payables"];
  for(const c of [1,2]){
    assert.equal(sum(a.map(k=>val(k,c))),val("Total assets",c));
    assert.equal(sum(l.map(k=>val(k,c))),val("Total equity and liabilities",c));
    assert.equal(val("Total assets",c),val("Total equity and liabilities",c));
  }
  const [initial,average,closing]=e[4].table.rows.map(r=>Number(r[1]));
  const nci=.2, openingRE=1400, uplift=300, life=5, dep=uplift/life;
  const acq=val("Ordinary share capital",2)+openingRE+uplift;
  const gwUSD=val("Investment in Fjord",1)-acq*initial*(1-nci);
  const gwEUR=gwUSD/initial;
  const gwEnd=gwEUR*closing;
  const post=(val("Retained earnings",2)-openingRE-dep)*average;
  const netEnd=(val("Ordinary share capital",2)+val("Retained earnings",2)+uplift-dep)*closing;
  const currency=netEnd-acq*initial-post;
  const parentReserve=currency*(1-nci)+gwEnd-gwUSD;
  const nciEnd=acq*initial*nci+post*nci+currency*nci;
  const re=val("Retained earnings",1)+post*(1-nci);
  const ppe=val(a[0],1)+val(a[0],2)*closing+(uplift-dep)*closing;
  const current=a.slice(3).map(k=>val(k,1)+val(k,2)*closing);
  const assets=ppe+gwEnd+sum(current);
  const liabilities=val(l[3],1)+val(l[3],2)*closing+val(l[4],1)+val(l[4],2)*closing;
  const equity=val("Ordinary share capital",1)+re+parentReserve+nciEnd;
  assert.equal(val("Loan to Fjord",1),val("Loan from Orchid",2)*closing);
  assert.deepEqual([acq,gwUSD,gwEUR,gwEnd,post,netEnd,currency,parentReserve,nciEnd,re,ppe,...current,assets,equity,liabilities].map(x=>round(x,1)),[2700,924,840,1092,468,4017,579,631.2,803.4,5374.4,11562,3070,2210,1370,19304,12809,6495]);
  assert.equal(round(assets-equity-liabilities),0);
  contains("q1","q1a",[2700,2970,594,924,840,1092,168,390,468,374.4,93.6,5374.4,4017,579,631.2,803.4,650,11562,3070,2210,1370,19304,12809,6495]);
});
test("Paper 05 Q2: sale-and-leaseback entry, interest and capitalization reconcile",()=>{
  const proceeds=1200, carry=800,pv=480,rate=.06,years=5;
  const rou=carry*pv/proceeds;
  const saleGain=(proceeds-carry)*(1-pv/proceeds);
  const rent=round(pv*rate/(1-(1+rate)**(-years)));
  const interest=pv*rate, liability=pv+interest-rent, dep=rou/years;
  assert.equal(proceeds+rou,carry+pv+saleGain);
  assert.deepEqual([rou,saleGain,rent,round(interest),round(liability),dep,rou-dep],[320,240,113.95,28.8,394.85,64,256]);
  contains("q2","q2a",[320,240,480,1520,64,256,28.8,394.85,147.2,138.85]);
  const specific=1000*.08, netSpecific=specific*7/12-5;
  const general=600*.06+1400*.09, generalRate=general/(600+1400);
  const capGeneral=400*generalRate*3/12, total=netSpecific+capGeneral;
  const residual=specific+general-5-total;
  assert.ok(capGeneral<=general);
  assert.deepEqual([round(netSpecific),round(generalRate*100),round(capGeneral),round(total),round(residual)],[41.667,8.1,8.1,49.767,187.233]);
  contains("q2","q2b",[46.667,41.667,162,8.1,49.767,187.233,33.333,153.9]);
});
test("Paper 05 Q3: compound instrument and cumulative cash-flow hedge",()=>{
  const liability=40*.925926+40*.857339+1040*.793832;
  const equity=1000-liability, interest=liability*.08;
  const end=liability+interest-40;
  assert.equal(round(liability+equity),1000);
  assert.deepEqual([liability,equity,interest,end].map(v=>round(v)),[896.916,103.084,71.753,928.669]);
  contains("q3","q3a",[896.916,103.084,71.753,928.669,31.753]);
  const previous=Math.min(30,28), latest=Math.min(48,44), movement=latest-previous;
  const ineffective=48-latest, inventory=544-latest;
  assert.deepEqual([previous,latest,movement,ineffective,inventory,inventory-ineffective],[28,44,16,4,500,496]);
  assert.equal(inventory-ineffective,544-48);
  contains("q3","q3b",[28,44,16,500,496]);
});
test("Paper 05 Q4: impairment floor, amortization and agricultural fair value",()=>{
  const recoverable=Math.max(650,620), initial=100+600+200, impairment=initial-recoverable;
  const rest=impairment-100, machineLoss=Math.min(rest*600/800,600-520), rightsLoss=rest-machineLoss;
  assert.deepEqual([impairment,machineLoss,rightsLoss,600-machineLoss,200-rightsLoss],[250,80,70,520,130]);
  assert.equal(600-machineLoss+200-rightsLoss,recoverable);
  contains("q4","q4a",[650,250,112.5,37.5,80,32.5,70,520,130]);
  const licence=180+12, amort=licence/4*6/12, expenses=8+10+25+amort;
  assert.deepEqual([licence,amort,licence-amort,expenses],[192,24,168,67]);
  contains("q4","q4b",[192,24,168,210,25,67]);
  const flockGain=160-120, subsequentGain=160-120-20, wool=30+4;
  assert.deepEqual([flockGain,subsequentGain,wool,flockGain+30],[40,20,34,70]);
  contains("q4","q4c",[160,140,40,30,34,70]);
});
