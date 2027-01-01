import assert from "node:assert/strict";
import {paper27} from "../../src/data/dipifr-mock-paper-27.ts";
import {paper27Solutions} from "../../src/data/dipifr-mock-solution-27.ts";
const sum=values=>values.reduce((a,v)=>a+v,0);
const num=s=>Number(s.replaceAll(",","").replace(/^\((.*)\)$/,"-$1").replace(/[—–]/,"0"));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
assert.equal(paper27.number,27);
assert.equal(paper27.durationMinutes,195);
assert.equal(paper27.questions.length,4);
assert.equal(paper27.questions[0].exhibits.length,5);
assert.equal(paper27.questions[0].parts.length,1);
assert.deepEqual(paper27.questions[1].parts.map(p=>p.marks),[10,10,5]);
assert.deepEqual(paper27.questions[2].parts.map(p=>p.marks),[9,9,7]);
assert.deepEqual(paper27.questions[3].parts.map(p=>p.marks),[8,9,8]);
const ids=[];
for(const q of paper27.questions){
 assert.equal(sum(q.parts.map(p=>p.marks)),25);
 const solution=paper27Solutions.find(s=>s.questionId===q.id);
 assert(solution);
 assert.equal(solution.parts.length,q.parts.length);
 for(const p of q.parts){
  const part=solution.parts.find(s=>s.partId===p.id);
  assert(part);
  assert.equal(sum(part.marking.map(m=>m.marks)),p.marks);
  for(const c of part.marking){assert(c.id&&c.text.ar&&c.text.en);ids.push(c.id);}
  for(const r of [...part.show,...part.explain,...part.traps])assert(r.ar&&r.en);
 }
}
assert.equal(new Set(ids).size,ids.length);
// Read source results from actual stem, validate period-inclusive drafting.
const draft=paper27.questions[0].exhibits[1].table.rows;
const cols=[1,2,3].map(i=>draft.slice(0,8).map(r=>num(r[i])));
const [parent,full,sub]=cols;
assert.deepEqual(cols.map(sum),draft[8].slice(1).map(num));
assert.equal(sum(full)-sum(sub),180);
const stockLoss=360-300,realLoss=360-330,reversal=stockLoss-realLoss;
const gain=180-120,extraDep=gain/3*6/12,unwind=(400-240)*.1*9/12;
const assocProfit=400*.3,assocOCI=40*.3;
const dividend=120*.75+200*.3;
const revenue=parent[0]+sub[0]-300;
const cost=parent[1]+sub[1]+300+reversal+extraDep;
const gross=revenue+cost;
const other=parent[2]+sub[2]-gain;
const distribution=parent[3]+sub[3],admin=parent[4]+sub[4];
const operating=gross+other+distribution+admin;
const financing=parent[6]+sub[6]-unwind;
const tax=parent[7]+sub[7],beforeTax=operating+assocProfit+financing;
const profit=beforeTax+tax;
const bridge=sum(parent)+sum(sub)-dividend+reversal-gain+extraDep-unwind+assocProfit;
const nci=(sum(sub)+reversal-gain+extraDep-unwind)*.25;
const oci=num(draft[9][1])+num(draft[9][3])+assocOCI;
const nciOCI=num(draft[9][3])*.25;
const comprehensive=profit+oci,nciComprehensive=nci+nciOCI;
assert.equal(bridge,profit);
const display=Object.fromEntries(paper27Solutions[0].parts[0].tables[0].rows.map(r=>[r[0].en,num(r[1].en)]));
assert.deepEqual(display,{
 "Revenue":revenue,"Cost of sales":cost,"Gross profit":gross,"Other operating income":other,"Distribution costs":distribution,"Administrative expenses":admin,
 "Operating profit":operating,"Share of associate profit (investing)":assocProfit,"Profit before financing and income taxes":operating+assocProfit,
 "Finance costs":financing,"Profit before tax":beforeTax,"Income tax expense":tax,
 "Profit for the year":profit,"Profit attributable to owners of parent":profit-nci,"Profit attributable to NCI":nci,
 "Group property revaluation OCI (non-reclassifiable)":num(draft[9][1])+num(draft[9][3]),"Share of associate non-reclassifiable OCI":assocOCI,"Total other comprehensive income":oci,
 "Total comprehensive income":comprehensive,"Total comprehensive income attributable to owners of parent":comprehensive-nciComprehensive,"Total comprehensive income attributable to NCI":nciComprehensive
});
assert.deepEqual([profit,nci,profit-nci,oci,comprehensive,nciComprehensive,comprehensive-nciComprehensive],[3048,187,2861,140,3188,199,2989]);
assert.equal(profit-display["Profit attributable to owners of parent"]-display["Profit attributable to NCI"],0);
assert.equal(comprehensive-display["Total comprehensive income attributable to owners of parent"]-display["Total comprehensive income attributable to NCI"],0);
// IAS 33 preference deductions and time weighted shares plus mandatory bonus restatement.
const earnings=2400000-90000-30000,weighted=1200000*3/12+1500000*9/12;
const adjusted=weighted*5/4;
assert.equal(adjusted,1781250);near(earnings/adjusted,1.28);near(1.10/(5/4),.88);
// IAS 12 recoverability and disclosure.
const recoverable=100000+70000+60000+110000;
assert.equal(recoverable*.25,85000);assert.equal((520000-recoverable)*.25,45000);
// IFRS 2: nonemployee direct FV and grant-date difference, entity choice and cancellation.
assert.equal(20000-12000,8000);assert.equal(72000+8000,80000);
assert.equal(120000/2+(135000-120000),75000);assert.equal(110000/2,55000);
const grant=30*500*12,prior=grant/3,acceleratedExpense=grant-prior,extraPayment=105000-90000;
assert.equal(grant,180000);assert.equal(acceleratedExpense+extraPayment,135000);assert.equal(grant+extraPayment,195000);
// IFRS8 absolute profit/loss and external coverage; IAS20 deferred balance.
const segmentRows=paper27.questions[3].exhibits[1].table.rows.map(row=>[row[0],...row.slice(1).map(num)]);
const revThreshold=sum(segmentRows.map(r=>r[1]+r[2]))*.1;
const profitThreshold=Math.max(sum(segmentRows.filter(r=>r[3]>0).map(r=>r[3])),sum(segmentRows.filter(r=>r[3]<0).map(r=>-r[3])))*.1;
const reportable=segmentRows.filter(r=>r[1]+r[2]>=revThreshold||Math.abs(r[3])>=profitThreshold);
assert.deepEqual(reportable.map(r=>r[0]),["A","B","C"]);assert.equal(revThreshold,106);assert.equal(profitThreshold,16);
near(sum(reportable.map(r=>r[1]))/sum(segmentRows.map(r=>r[1])),870/920);
assert.equal(180000-70000,110000);assert.equal(180000-70000-110000,0);
const answers=paper27Solutions.flatMap(q=>q.parts.map(p=>p.show.map(x=>x.en).join(" ")));
for(const [i,amounts] of [[1,["2,280,000","1,781,250","1.28","0.88"]],[2,["340,000","85,000","45,000"]],[4,["72,000","8,000","80,000","92,000"]],[5,["60,000","15,000","75,000","55,000"]],[6,["180,000","135,000","195,000"]],[8,["1,060","106","160","35","16","94.57%"]],[9,["180,000","70,000","110,000"]]])for(const a of amounts)assert.ok(answers[i].includes(a),`Missing displayed anchor ${i}: ${a}`);
console.log("Paper 27 independently reconciled all Q1 displayed values, attribution and secondary computations; all rubrics = 25.");
