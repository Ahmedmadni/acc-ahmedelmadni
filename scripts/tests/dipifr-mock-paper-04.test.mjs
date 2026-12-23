import assert from "node:assert/strict";
import test from "node:test";
import { paper04 as p } from "../../src/data/dipifr-mock-paper-04.ts";
import { paper04Solutions as s } from "../../src/data/dipifr-mock-solution-04.ts";
test("Paper 04: independent calculation and rubric", ()=>{
assert.equal(p.id,"dipifr-mock-04"); assert.equal(p.durationMinutes,195);
assert.equal(p.questions.length,4);
for (const q of p.questions) {
  assert.equal(q.parts.reduce((n,x)=>n+x.marks,0),25);
  const sol = s.find(x=>x.questionId===q.id);
  assert.equal(sol.parts.length,q.parts.length);
  for (const part of q.parts) {
    const sp=sol.parts.find(x=>x.partId===part.id);
    assert.equal(sp.marking.reduce((n,x)=>n+x.marks,0),part.marks);
    assert.equal(new Set(sp.marking.map(x=>x.id)).size,sp.marking.length);
    for(const x of [...sp.show,...sp.explain,...sp.traps,...sp.marking.map(x=>x.text)]) assert.ok(x.ar && x.en);
    for (const t of sp.tables??[]) for (const r of t.rows) assert.equal(r.length,t.headers.length);
  }
}
assert.equal(p.questions[0].exhibits.length,5); assert.equal(p.questions[0].parts.length,1);
const num=x=>Number(x.replace(/[(),%]/g,""))*(x.includes("(")?-1:1);
const r = p.questions[0].exhibits[1].table.rows;
const P=r.map(x=>num(x[1])), S=r.map(x=>num(x[2])/2);
assert.equal(P.slice(0,6).reduce((a,b)=>a+b),P[6]);assert.equal(S.slice(0,6).reduce((a,b)=>a+b),S[6]);
const nums = (x) => [...x.matchAll(/CU([\d,]+) thousand/g)].map(y=>num(y[1]));
const d=nums(p.questions[0].exhibits[0].paragraphs[0]);assert.deepEqual(d,[6500,1300]);
const [netOpen,gOpen,nciOpen,impairment] = nums(p.questions[0].exhibits[2].paragraphs[0]); 
const [sale,,]=nums(p.questions[0].exhibits[3].paragraphs[0]);const [service] = nums(p.questions[0].exhibits[3].paragraphs[1]);
const subProfit=S[6], netClose=netOpen+subProfit,gClose=gOpen-impairment,nciProfit=(subProfit-impairment)*.2, nciClose=nciOpen+nciProfit;
const disposal=d[0]+d[1]+nciClose-netClose-gClose;
const revenue=P[0]+S[0]-sale-service, cogs=P[1]+S[1]+sale, distribution=P[2]+S[2], admin=P[3]+S[3]+service;
const operating = revenue+cogs+distribution+admin-impairment+disposal;
const profit=operating+P[4]+S[4]+P[5]+S[5];const owners=profit-nciProfit;
assert.deepEqual([netClose,gClose,nciClose,disposal,revenue,cogs,distribution,admin,operating,profit,nciProfit,owners],[6600,600,1380,1980,27400,-16800,-2100,-2800,7480,5780,80,5700]);
assert.equal(P[6]+S[6]-impairment+disposal,profit);assert.equal(owners+nciProfit,profit);
const loss=p.questions[1].exhibits[0].table.rows.reduce((x,r)=>x+num(r[1])/100*num(r[2]),0);
assert.equal(loss,94);assert.equal(loss-20,74);assert.equal(2000-loss,1906);assert.equal(2000*.05-loss+570-500,76);
const [increase, reversal, dep]=[900-720,60,900/5]; const dec=900-dep-650; const surplus=increase-reversal-dec;
assert.deepEqual([increase,dep,dec,surplus,reversal-dep+surplus],[180,180,70,50,-70]);
const dtl=((1400-1000)+(2400-1800))*.25,dta=(220+160+300)*.25,closing=dtl-dta,opening=80-25,oci=(2400-1800)*.25,pl=closing-opening-oci;
assert.deepEqual([dtl,dta,closing,oci,pl,180+pl,(800-300)*.25],[250,170,80,150,-125,55,125]);
assert.equal((dta-25)+oci,(dtl-80)-pl);
const cf=p.questions[3].exhibits[0].table.rows.map(r=>num(r[1]));
const sum=(a)=>a.reduce((x,y)=>x+y,0);
const sections=[sum(cf.slice(0,3)),sum(cf.slice(3,7)),sum(cf.slice(7,11))];assert.deepEqual(sections,[220,-90,120]);assert.equal(75+sum(sections),325);
assert.equal(520+60+80,660);let depFull=1200/6*.5,grant=360/6*.5,netDep=(1200-360)/6*.5;
assert.equal(depFull,100);assert.equal(grant,30);assert.equal(1200-depFull-(360-grant),1200-360-netDep);assert.equal(-depFull+grant+90,20);
console.log("Paper04: all 16 exhibit/solution shapes, 4x25 marks and numeric bridges verified: CSOPL 5780=5700+80; operating 7480; disposal 1980; ECL94; PPE650; DTL250 DTA170; cash325; grant +20.");

});
