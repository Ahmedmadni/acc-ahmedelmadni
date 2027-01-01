import assert from "node:assert/strict";
import {paper28} from "../../src/data/dipifr-mock-paper-28.ts";
import {paper28Solutions} from "../../src/data/dipifr-mock-solution-28.ts";
import {getStandardBySlug} from "../../src/data/ifrs-standards.ts";
const sum=xs=>xs.reduce((a,v)=>a+v,0);
const num=v=>Number(v.replaceAll(",","").replace(/[—–]/,"0").replace(/^\((.*)\)$/,"-$1"));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} != ${b}`);
const ar=/\p{Script=Arabic}/u;
const [q1,q2,q3,q4]=paper28.questions;
assert.equal(paper28.number,28);assert.equal(paper28.durationMinutes,195);
assert.equal(paper28.questions.length,4);assert.equal(q1.exhibits.length,5);assert.equal(q1.parts.length,1);
assert.deepEqual(q2.parts.map(x=>x.marks),[10,10,5]);
assert.deepEqual(q3.parts.map(x=>x.marks),[10,8,7]);
assert.deepEqual(q4.parts.map(x=>x.marks),[8,9,8]);
const ids=[];
for(const q of paper28.questions){
  const s=paper28Solutions.find(x=>x.questionId===q.id);assert(s);assert.equal(s.parts.length,q.parts.length);
  assert.equal(sum(q.parts.map(x=>x.marks)),25);
  for(const ex of q.exhibits){assert.ok(ex.paragraphs?.length||ex.table?.rows.length);for(const row of ex.table?.rows??[])assert.equal(row.length,ex.table.headers.length);}
  for(const p of q.parts){
    const a=s.parts.find(x=>x.partId===p.id);assert(a);
    assert.equal(sum(a.marking.map(x=>x.marks)),p.marks);
    for(const c of a.marking){assert(c.id&&c.marks>0);ids.push(c.id);}
    for(const x of [...a.show,...a.explain,...a.traps,...a.marking.map(m=>m.text)]){assert.match(x.ar,ar);assert.doesNotMatch(x.en,ar);}
    for(const t of a.tables??[])for(const row of t.rows)assert.equal(row.length,t.headers.length);
  }
  for(const l of s.links)if(l.href.startsWith("/library/standards/"))assert.ok(getStandardBySlug(l.href.split("/").at(-1)));
}
assert.equal(ids.length,100);
assert.equal(new Set(ids).size,ids.length);
const draft=q1.exhibits[0].table.rows;
const balance=(item,i)=>{const row=draft.find(x=>x[0]===item);assert(row,item);return num(row[i]);};
for(const i of [1,2]){
 const totalLine=draft.findIndex(r=>r[0]==="Total assets");
 const assets=sum(draft.slice(0,totalLine).map(x=>num(x[i])));
 const liabilitiesAndEquity=sum(draft.slice(totalLine+1,-1).map(x=>num(x[i])));
 assert.equal(assets,balance("Total assets",i));
 assert.equal(liabilitiesAndEquity,balance("Total equity and liabilities",i));
 assert.equal(assets,liabilitiesAndEquity);
}
// Calculate the acquisition and impairment from the data, not asserted balancing totals.
const acquisition=balance("Ordinary share capital",2)+900+180+90;
const gw=balance("Investment in Lumen",1)+620-acquisition;
const rou=balance("Right-of-use assets",2)+90-90/3;
const backlog=180-180/3;
const carrying=balance("Property, plant and equipment",2)+rou+backlog+gw;
const loss=carrying-2170;
const plantLoss=loss-gw; // other floors preclude allocation to ROU/backlog
const post=balance("Retained earnings",2)-900-180/3-90/3-loss;
const jointNet=500+110+90+80-160;
const jointResult=jointNet-balance("Investment in Meridian joint operation",1);
const ownProfit=(300-200)*0.5;
const re=balance("Retained earnings",1)+jointResult-ownProfit+post*0.8;
const nci=620+post*0.2;
const groupPPE=balance("Property, plant and equipment",1)+balance("Property, plant and equipment",2)-plantLoss+500-ownProfit;
const inventory=balance("Inventories",1)+balance("Inventories",2)+110;
const receivables=balance("Trade receivables",1)+balance("Trade receivables",2)-120+90;
const cash=balance("Cash",1)+balance("Cash",2)+80+80;
const liabilities=balance("Borrowings",1)+balance("Borrowings",2)+balance("Lease liability",2)+balance("Trade payables",1)+balance("Trade payables",2)-40+160+balance("Other provisions",1);
const equity=balance("Ordinary share capital",1)+re+nci;
const assets=groupPPE+rou+backlog+inventory+receivables+cash;
assert.deepEqual([acquisition,gw,carrying,loss,plantLoss,post,jointNet,jointResult,ownProfit,re,nci,groupPPE,assets,equity,liabilities],[2170,1050,3320,1150,100,-840,620,70,50,3348,452,7150,10820,6800,4020]);
assert.equal(assets-equity-liabilities,0);
const solutionRows=paper28Solutions[0].parts[0].tables[0].rows;
const display=label=>{const row=solutionRows.find(x=>x[0].en===label);assert(row,label);return num(row.at(-1).en);};
for(const [label,value] of Object.entries({"Property, plant and equipment":groupPPE,"Right-of-use assets":rou,"Order backlog intangible":backlog,"Goodwill":0,"Inventories":inventory,"Trade receivables":receivables,"Cash":cash,"Retained earnings":re,"Non-controlling interests":nci,"Total assets":assets,"Total equity":equity,"Total liabilities":liabilities,"Total equity and liabilities":assets}))assert.equal(display(label),value,label);
// Biological movement; harvest cost becomes deemed inventory cost; net expense and asset roll-forward.
const opening=80*300,purchased=10*350,dead=5*300,price=75*(330-300),growth=75*(390-330)+10*(390-350);
const living=(80-5+10)*390;
assert.deepEqual([opening,purchased,dead,price,growth,living],[24000,3500,1500,2250,4900,33150]);
assert.equal(opening+purchased-dead+price+growth,living);
const harvested=2400*5.5,unit=(harvested+1800)/2400,sold=1600*unit,remainingCost=800*unit,nrv=800*5.9,writeDown=remainingCost-nrv;
assert.deepEqual([harvested,unit,sold,remainingCost,nrv,writeDown],[13200,6.25,10000,5000,4720,280]);
assert.equal(living-opening-purchased+harvested+1600*9-sold-writeDown,22970);
// FVTPL ex-coupon reconciliation separately; no transaction fee assets.
const notePnL=42000+486000-510000-8000,sharesPnL=135000-120000+4000-3000;
assert.deepEqual([notePnL,sharesPnL,notePnL+sharesPnL,486000+135000],[10000,16000,26000,621000]);
// Capitalisation period and general funding rate; actual interest remains cap.
const general=2000000*.06+1000000*.09,rate=general/3000000;
const weighted=800000*10/12+600000*6/12+400000*3/12;
const capitalised=rate*weighted;
near(rate,.07);near(capitalised,74666.66666666667);near(general-capitalised,135333.33333333334);assert(capitalised<general);
const specific=1000000*.05*.5,first=1200000*.08*.5,secondRate=(3000000*.08+1000000*.05)/4000000;
const second=(1200000+800000)*secondRate*.5;
const actual=3000000*.08+1000000*.05,cap=specific+first+second;
near(secondRate,.0725);near(cap,145500);near(actual-cap,144500);
const capTable=paper28Solutions[2].parts[1].tables[0].rows;
assert.deepEqual(capTable.at(-1).slice(1).map(x=>num(x.en)),[specific,first+second,actual-cap,actual]);
// Reimbursement is separate; joint obligation partner exposure not offset.
assert.equal(900000-600000,300000);assert.equal(300000-120000,180000);
const nature=paper28Solutions[3].parts[1].tables[0].rows;
assert.deepEqual(nature.map(r=>num(r.at(-1).en)),[60000,12000,252000,26000,7000]);
for(const r of nature)assert.equal(sum(r.slice(1,-1).map(x=>num(x.en))),num(r.at(-1).en));
console.log("Paper 28 passed: 100 marks; Q1 assets 10,820 = equity 6,800 + liabilities 4,020; all independent numerical anchors");
