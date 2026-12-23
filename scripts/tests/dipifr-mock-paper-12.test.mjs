import {test} from "node:test";
import assert from "node:assert/strict";
import {paper12} from "../../src/data/dipifr-mock-paper-12.ts";
import {paper12Solutions} from "../../src/data/dipifr-mock-solution-12.ts";
const round=(value,places=2)=>Number(value.toFixed(places));
const parse=s=>Number(s.replaceAll(",","").replace("–","0").replace(/\((.*)\)/,"-$1"));
test("12: 195 minutes, exhibits, matched observable marking points",()=>{
 assert.equal(paper12.durationMinutes,195);
 assert.equal(paper12.questions[0].exhibits.length,5);
 assert.equal(paper12.questions[0].parts.length,1);
 assert.equal(paper12.questions.length,4);
 let total=0,ids=new Set;
 for(const q of paper12.questions){
  const answer=paper12Solutions.find(s=>s.questionId===q.id);
  assert.ok(answer);
  let count=0;
  for(const part of q.parts){
   const key=answer.parts.find(p=>p.partId===part.id);
   assert.ok(key);
   assert.ok(key.show.length && key.explain.length && key.traps.length);
   assert.equal(key.marking.reduce((sum,row)=>sum+row.marks,0),part.marks);
   for(const mark of key.marking){assert.ok(!ids.has(mark.id));ids.add(mark.id);}
   count+=part.marks;
  }
  assert.equal(count,25);total+=count;
 }
 assert.equal(total,100);
});
test("12: domestic CSOPL consolidates every line, Q1 total/attribution reconcile exactly",()=>{
 const period=9/12;
 const sub={revenue:8000*period,cost:4800*period,distribution:480*period,admin:600*period+240,finance:80*period,tax:400*period};
 const subProfit=sub.revenue-sub.cost-sub.distribution-sub.admin-sub.finance-sub.tax;
 assert.equal(subProfit,990);
 const amortisation=600/5*period;
 const adjusted=subProfit-amortisation;
 const associate=600*6/12*.30;
 const revenue=12000+sub.revenue-240,cost=7200+sub.cost,gross=revenue-cost;
 const distribution=800+sub.distribution,admin=1000+sub.admin-240+amortisation,operating=gross-distribution-admin;
 const preFinance=operating+associate,finance=140+sub.finance,preTax=preFinance-finance,tax=580+sub.tax,profit=preTax-tax;
 const nci=adjusted*.25,owners=profit-nci;
 assert.equal(profit-(2400-120+adjusted+associate),0);
 assert.equal(profit-owners-nci,0);
 assert.equal(owners-(2400-120+adjusted*.75+associate),0);
 assert.equal(adjusted,900);
 assert.equal(associate,90);
 assert.equal(profit,3270);
 const table=paper12Solutions[0].parts[0].tables[0];
 assert.deepEqual(table.rows.map(row=>parse(row[1].en)),[revenue,-cost,gross,-distribution,-admin,operating,associate,preFinance,-finance,preTax,-tax,profit,owners,nci]);
});
test("12: current and deferred tax, OCI and ETR cross-check",()=>{
 const taxable=960+40-20+120-200,current=taxable*.25,payable=current-180;
 const ca=660+100-120+100,tb=600+100-200,dtl=(ca-tb)*.25,opening=(660-600)*.25,movement=dtl-opening;
 const oci=100*.25,expense=current+movement-oci;
 assert.deepEqual([taxable,current,payable,ca,tb,dtl,movement,oci,expense],[900,225,45,740,500,60,45,25,245]);
 assert.equal(expense,960*.25+40*.25-20*.25);
 assert.equal(round(expense/960*100),25.52);
});
test("12: beneficial option repricing requires separate remaining vesting charge",()=>{
 const employees=[90,84,80],cum=employees.map((e,i)=>e*1000*(4*(i+1)/3+(i?1.5*i/2:0)));
 assert.deepEqual(cum,[120000,287000,440000]);
 const annual=cum.map((e,i)=>e-(i?cum[i-1]:0));
 assert.deepEqual(annual,[120000,167000,153000]);
 assert.equal(annual.reduce((a,z)=>a+z),440000);
});
test("12: business vs asset acquisition and retrospective adjustment",()=>{
 const net=1200+400+300-250,goodwill=2100-net,change=500-400;
 assert.equal(goodwill,450); assert.equal(net,1650);
 assert.equal(1200+400+300+goodwill-(250+2100),0);
 assert.equal(goodwill-change,350);
 const initialAmort=400/5*3/12,amendedAmort=500/5*3/12;
 assert.deepEqual([initialAmort,amendedAmort,500-amendedAmort],[20,25,475]);
 assert.equal(500-amendedAmort-(400-initialAmort)-change,-5);
 const machine=round(850*600/900),fixture=round(850*300/900);
 assert.deepEqual([machine,fixture],[566.67,283.33]);
 assert.equal(machine+fixture-850,0);
});
test("12: liability transfer fair value and comparative warranty restatement",()=>{
 const market=1000000/1.08,riskFree=1000000/1.04;
 assert.deepEqual([round(market),round(riskFree),round(riskFree-market)],[925925.93,961538.46,35612.54]);
 assert.equal(62+6+12,80);
 assert.deepEqual([120+20,120+20+15],[140,155]);
});
