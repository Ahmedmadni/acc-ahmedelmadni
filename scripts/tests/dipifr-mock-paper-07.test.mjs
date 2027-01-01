import { test } from "node:test";
import assert from "node:assert/strict";
import { paper07 } from "../../src/data/dipifr-mock-paper-07.ts";
import { paper07Solutions } from "../../src/data/dipifr-mock-solution-07.ts";
const r2 = n => Math.round(n*100)/100;
test("mock 07 has 100 available and matched marking points", () => {
 assert.equal(paper07.durationMinutes,195);
 assert.equal(paper07.questions[0].exhibits.length,5);
 let total=0;
 for (const q of paper07.questions) {
  const s=paper07Solutions.find(x=>x.questionId===q.id);
  assert.ok(s);
  let earned=0;
  for (const p of q.parts) {
   const key=s.parts.find(x=>x.partId===p.id);
   assert.ok(key);
   assert.equal(key.marking.reduce((a,m)=>a+m.marks,0),p.marks);
   earned+=p.marks;
  }
  assert.equal(earned,25); total+=earned;
 }
 assert.equal(total,100);
});
test("mock 07 consolidated statement of changes in equity reconciles by column and flows",()=>{
 const pct=.75,nci=1-pct, acqNet=3000+2400+500, goodwill=4850+1550-acqNet;
 const prior=3600-2400-2*500/5;
 const opening=[8000,2000,10500+pct*prior,800+pct*400,1550+nci*(prior+400)];
 const p=2900+40-300+1400-500/5, nciProfit=nci*(1400-500/5);
 const oci=200+240;
 const changes=[[0,0,p-nciProfit,0,nciProfit],[0,0,0,200+pct*240,nci*240],[1000,300-40,0,0,0],[0,0,-600,0,-400*nci]];
 const closing=opening.map((v,i)=>v+changes.reduce((sum,row)=>sum+row[i],0));
 assert.equal(goodwill,500);
 assert.deepEqual(opening,[8000,2000,11250,1100,1900]);
 assert.deepEqual(closing,[9000,2260,14265,1480,2185]);
 assert.equal(closing.slice(0,4).reduce((a,b)=>a+b),27005);
 assert.equal(closing.reduce((a,b)=>a+b)-(opening.reduce((a,b)=>a+b)+p+oci+1260-700),0);
 const tab=paper07Solutions[0].parts[0].tables[0];
 const rows=tab.rows.map(row=>row.slice(1).map(c=>Number(c.en.replaceAll(",","").replace("–","0").replace(/\((.*)\)/,"-$1"))));
 for (const row of rows) assert.equal(row.slice(0,-1).reduce((a,b)=>a+b,0),row.at(-1));
 assert.deepEqual(rows.at(-1),[...closing,29190]);
});
test("mock 07 PPE/employee benefit amounts independently reconcile",()=>{
 const base=900/10+150/5+50/2,old=150-150/5+50-50/2,newDep=900/10+180/6+70/2;
 assert.equal(1100-base-old+180+70-newDep,905);
 assert.equal(r2(100*1.08**2),116.64);
 assert.equal(r2(old+newDep+12+100*1.08*.08),320.64);
 assert.equal(40*12+30*6*2/6+200+35+10+30-25,790);
 assert.equal(40*12+30*6*2/6+35+10+30,615);
});
test("mock 07 lessor investment closes exactly at unguaranteed residual",()=>{
 const initial=220/1.1+220/1.1**2+260/1.1**3;
 let current=initial, totalInterest=0;
 const closings=[];
 for(let y=0;y<3;y++){let interest=current*.1;totalInterest+=interest;current+=interest-220;closings.push(r2(current));}
 assert.deepEqual(closings,[414.88,236.36,40]);
 assert.ok(Math.abs(current-40)<1e-8);
 assert.equal(r2(initial),577.16);
 assert.equal(r2(totalInterest),122.84);
 assert.equal(180/4-240/8-8/4,13);
 assert.equal(240+8-240/8-8/4,216);
});
test("mock 07 rights EPS, key management and material NCI",()=>{
 const factor=5/((4*5+3)/5), weighted=1e6*factor*.5+1.25e6*.5;
 const optionShares=(1e5-1e5*3/5)*.5;
 assert.equal(Number((500000/weighted).toFixed(4)),.4279);
 assert.equal(Number((500000/(weighted+optionShares)).toFixed(4)),.4207);
 assert.equal(Number((.4/factor).toFixed(3)),.368);
 assert.equal(250+30+15+10+45,350);
 assert.equal(260+440*.25-80*.25,350);
});
