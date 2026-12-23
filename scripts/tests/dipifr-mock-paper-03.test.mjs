import assert from "node:assert/strict";
import test from "node:test";
import { paper03 as paper } from "../../src/data/dipifr-mock-paper-03.ts";
import { paper03Solutions as solutions } from "../../src/data/dipifr-mock-solution-03.ts";
test("Paper 03: independent arithmetic and key", ()=>{
assert.equal(paper.durationMinutes,195); assert.equal(paper.questions.length,4);
for (const q of paper.questions) {
  assert.equal(q.parts.reduce((s,p)=>s+p.marks,0),25);
  const solution=solutions.find(s=>s.questionId===q.id);
  assert.equal(solution.parts.length,q.parts.length);
  for(const p of q.parts) {
    const sp=solution.parts.find(s=>s.partId===p.id);
    assert.equal(sp.marking.reduce((s,m)=>s+m.marks,0),p.marks, p.id);
    for(const item of [...sp.show,...sp.explain,...sp.traps,...sp.marking.map(x=>x.text)]) {
      assert.ok(item.ar && item.en, p.id);
    }
  }
}
assert.equal(paper.questions[0].exhibits.length,5);
assert.equal(paper.questions[0].parts.length,1);
const parentAssets=18000+6800+4000+3100+1100;
const subAssets=7600+2000+1700+700;
assert.equal(parentAssets,10000+15000+4000+3200+800);
assert.equal(subAssets,4000+4500+2300+1200);
const acqNet=4000+3000+1000-1000*.25;
const goodwill=5000+800+1500+2200-acqNet;
const fvDep=1000/5*6/12,closingDTL=(1000-fvDep)*.25;
const subPost=4500-3000-fvDep+(1000*.25-closingDTL);
const re=15000+1500-1000-(950-800)+subPost*.75;
const nci=2200+subPost*.25;
const assets=parentAssets+subAssets-6800+1000-fvDep+goodwill;
const liabilities=4000+2300+3200+1200+950+closingDTL;
assert.equal(acqNet,7750);assert.equal(goodwill,1750);assert.equal(re,16418.75); assert.equal(nci,2556.25);
assert.equal(assets,40850);assert.equal(liabilities,11875);assert.equal(assets,10000+re+nci+liabilities);
const dbo=6000+6000*.05+500-250;
const plan=4800+4800*.05+300-250;
const oci=(6800-dbo)-(5100-plan);const pnl=500+(6000-4800)*.05;assert.equal(pnl,560);assert.equal(oci,240);assert.equal(1200+pnl+oci-300,6800-5100);
assert.equal(100*120-5*120,11400);assert.equal(5*70,350);assert.equal(95*70,6650);
assert.ok(Math.abs(1210/(1.1**2)-1000)<1e-8);assert.equal(1000*1.1,1100);
assert.equal(1000*(.25*4+.05*20),2000);assert.equal(900-300,600);assert.equal(Math.min(950+200-1000,120),120);
assert.ok(Math.abs(1210/1.1**2-1000)<1e-8);
assert.equal(80+500*.4,280);assert.equal(200*.4,80);assert.equal(300*.4-(25+180*.4),23);assert.equal(240+100*.3-20*.3,264);
assert.ok(Math.abs((1800-100)/(800*.5+1000*.5)-1.8888888889)<1e-8); assert.equal((1800-100+60*.75)/(900+100),1.745);
assert.equal(5000-3000-600+80,1480);assert.equal(1480+40+90,1610);assert.equal(1610-120-300+75,1265);

for(const [q,values] of [[0,[40850,28975,11875,1750,16418.75,2556.25]],[1,[560,240,1700,11400,600,350,6650,1100]],[2,[2000,900,300,120,1000,100]],[3,[23,264,1.889,1.745,1480,1610,1265]]]){
 for(const lang of ["ar","en"]) {
  const text=solutions[q].parts.flatMap(p=>p.show.map(v=>v[lang])).join(" ").replaceAll(",","");
  for(const n of values) assert.ok(text.includes(String(n)), `Paper03 Q${q+1} ${lang} missing ${n}`);
 }
}
});
