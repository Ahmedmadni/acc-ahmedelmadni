import assert from "node:assert/strict";
import test from "node:test";
import {paper24} from "../../src/data/dipifr-mock-paper-24.ts";
import {paper24Solutions} from "../../src/data/dipifr-mock-solution-24.ts";

const number=s=>Number(s.replaceAll(",","").replace(/^\((.*)\)$/,"-$1"));
const amount=(rows,label,index=-1)=>{
  const line=rows.find(r=>r[0].en===label); assert.ok(line, label);
  return number(line.at(index).en);
};
const sum=xs=>xs.reduce((a,b)=>a+b,0);
test("Paper 24: prior-period error, all SCE columns and independent total reconcile",()=>{
 const opening=[4800,1050,3100,540,160],openingOwners=sum(opening),openingNci=900;
 const error=160-40,errOwners=error*.75,errNci=error*.25;
 const actualProfit=1680+760-108+(500-300)/5;
 const nciProfit=(760+(500-300)/5)*.25,ownersProfit=actualProfit-nciProfit;
 const groupReval=-80+160,nciReval=160*.25,ownerReval=groupReval-nciReval;
 const tci=actualProfit+groupReval+36,ownerTci=ownersProfit+ownerReval+36,nciTci=nciProfit+nciReval;
 const fvociTransfer=160+36,revalTransfer=30+24*.75,divNci=144*.25;
 const end=[opening[0]+240,opening[1]-240,opening[2]-errOwners+ownersProfit+fvociTransfer+revalTransfer-300,opening[3]+ownerReval-revalTransfer,opening[4]+36-fvociTransfer];
 const endOwner=openingOwners-errOwners+ownerTci-300,endNci=openingNci-errNci+nciTci-divNci,total=openingOwners+openingNci-error+tci-300-divNci;
 assert.deepEqual([openingOwners,error,errOwners,errNci,actualProfit,nciProfit,ownersProfit,groupReval,ownerReval,nciReval,tci,ownerTci,nciTci,fvociTransfer,revalTransfer,divNci],[9650,120,90,30,2372,200,2172,80,40,40,2488,2248,240,196,48,36]);
 assert.deepEqual(end,[5040,810,5126,532,0]);
 assert.deepEqual([endOwner,endNci,total],[11508,1074,12582]);
 assert.equal(sum(end)-endOwner,0);assert.equal(total-endOwner-endNci,0);
 const rows=paper24Solutions[0].parts[0].tables[0].rows;
 const numeric=r=>r.slice(1).map(x=>number(x.en));
 for(const r of rows){const v=numeric(r);assert.equal(sum(v.slice(0,5)),v[5],r[0].en);assert.equal(v[5]+v[6],v[7],r[0].en)}
 const openingRow=numeric(rows.find(r=>r[0].en==="Opening as published"));
 const errorRow=numeric(rows.find(r=>r[0].en==="Prior-period correction"));
 const restated=numeric(rows.find(r=>r[0].en==="Restated opening"));
 assert.deepEqual(openingRow.map((x,i)=>x+errorRow[i]),restated);
 const movements=rows.filter(r=>!["Opening as published","Prior-period correction","Restated opening","Total comprehensive income (subtotal)","Closing equity"].includes(r[0].en)).map(numeric);
 const actualClose=numeric(rows.find(r=>r[0].en==="Closing equity"));
 assert.deepEqual(restated.map((x,i)=>x+sum(movements.map(r=>r[i]))),actualClose);
 assert.deepEqual(actualClose,[...end,endOwner,endNci,total]);
 assert.equal(amount(rows,"Total comprehensive income (subtotal)"),tci);
});
test("Paper 24: FVOCI reclassification and deferred taxes through sale/use",()=>{
 const net=1080-100, gross=1000, eir=gross*.06, cash=48, endGross=gross+eir-cash;
 const impairment=30-20, endNet=endGross-30;
 assert.deepEqual([net,eir,endGross,impairment,endNet,eir-impairment],[980,60,1012,10,982,50]);
 const land=(1400-800)*.15,building=(1100-600)*.25,total=land+building,change=total-70-100;
 assert.deepEqual([land,building,total,change],[90,125,215,45]);
 const rows=paper24Solutions[1].parts[1].tables[0].rows;
 assert.equal(amount(rows,"Land",5),land);assert.equal(amount(rows,"Warehouse",5),building);
 assert.equal(amount(rows,"Total",5),total);assert.equal(amount(rows,"Total"),change);
 assert.match(paper24Solutions[1].parts[0].show.join(" ").concat(paper24Solutions[1].parts[0].show.map(x=>x.en).join(" ")),/1,080 − 100 = 980/);
});
test("Paper 24: construction progress, current/cumulative bridge and onerous contract",()=>{
 const progress=600/(1800-300), revenue=300+(2400-300)*progress, expense=600+300+60,profit=revenue-expense;
 const currentRevenue=revenue-420,currentExpense=expense-250,currentProfit=currentRevenue-currentExpense;
 assert.deepEqual([progress,revenue,expense,profit,currentRevenue,currentExpense,currentProfit,revenue-1050,1050-900],[.4,1140,960,180,720,710,10,90,150]);
 const rows=paper24Solutions[2].parts[0].tables[0].rows;
 assert.equal(amount(rows,"Normal work and unit revenue"),currentRevenue);
 assert.equal(amount(rows,"Work, unit and waste expense"),currentExpense);
 assert.equal(amount(rows,"Profit"),currentProfit);
 const certified=480*18/60, cost=105;
 const impairment=95-70, onerous=Math.min(710-impairment-620,120);
 assert.deepEqual([certified,certified-cost,certified-120,impairment,onerous,impairment+onerous],[144,39,24,25,65,90]);
});
test("Paper 24: separate impairment, revalued land reversal, disposal-group recovery",()=>{
 const separateImpair=540-410,reversal=Math.min(830,750)-630,pl=Math.min(80,reversal),oci=reversal-pl;
 assert.deepEqual([separateImpair,reversal,pl,oci],[130,120,80,40]);
 const stockReversal=80-70,netBefore=330+80-80,groupGain=380-netBefore;
 const plant=330+groupGain,assets=plant+80,net=assets-80;
 assert.deepEqual([stockReversal,netBefore,groupGain,plant,assets,net,stockReversal+groupGain],[10,330,50,380,460,380,60]);
 const rows=paper24Solutions[3].parts[2].tables[0].rows;
 assert.equal(amount(rows,"Goodwill"),0);assert.equal(amount(rows,"Plant"),plant);
 assert.equal(amount(rows,"Total assets"),assets);assert.equal(amount(rows,"Net"),net);
});
test("Paper 24: 195 minutes, single Q1 requirement, independent-mark rubric",()=>{
 assert.equal(paper24.durationMinutes,195);assert.equal(paper24.questions[0].parts.length,1);assert.equal(paper24.questions[0].exhibits.length,5);
 const ids=new Set();
 for (const [i,q] of paper24.questions.entries()){
  const sol=paper24Solutions[i];assert.equal(sol.questionId,q.id);assert.equal(sum(q.parts.map(p=>p.marks)),25);
  for(const part of q.parts){
    const p=sol.parts.find(x=>x.partId===part.id);assert.ok(p);assert.equal(sum(p.marking.map(m=>m.marks)),part.marks);
    assert.ok(p.show.length&&p.explain.length&&p.traps.length);
    for(const mark of p.marking){assert.ok(!ids.has(mark.id));ids.add(mark.id);assert.ok(mark.marks>0);assert.match(mark.text.ar,/\p{Script=Arabic}/u);assert.doesNotMatch(mark.text.en,/\p{Script=Arabic}/u);}
  }
 }
 assert.equal(sum(paper24.questions.flatMap(q=>q.parts.map(p=>p.marks))),100);
});
