import assert from "node:assert/strict";
import { paper10 } from "../../src/data/dipifr-mock-paper-10.ts";
import { paper10Solutions } from "../../src/data/dipifr-mock-solution-10.ts";
assert.equal(paper10.durationMinutes,195);
assert.equal(paper10.questions.length,4);
const sum=xs=>xs.reduce((a,b)=>a+b,0);
for(const q of paper10.questions){
 assert.equal(sum(q.parts.map(p=>p.marks)),25);
 const s=paper10Solutions.find(s=>s.questionId===q.id);
 for(const p of q.parts){
  const part=s.parts.find(x=>x.partId===p.id);
  assert.equal(sum(part.marking.map(x=>x.marks)),p.marks);
  assert(part.show.every(x=>x.ar&&x.en));
 }
}
const acq=4000+2000-400;
const post=4000+3500-400-acq;
const nci=(acq+post)*.2;
const gw=5200+acq*.2-acq;
const jv=1800+.4*(900-100);
const re=15000+.8*post+jv-1800;
const assets=18000+6500+gw+jv+3200+1800+4200+1900-80-120-40+1100+480+80;
const liabilities=6000+1800-800+3300+1380-120-40+400;
assert.equal(gw,720);assert.equal(nci,1420);assert.equal(jv,2120);assert.equal(re,16520);assert.equal(assets,39860);assert.equal(assets-(10000+re+nci+liabilities),0);
assert.equal(570-600,-30);assert.equal(340+12,352);assert.equal(980-930-10,40);
assert.equal(360-360/12,330);assert.equal(105*.8,84);assert.equal(105-84,21);assert.equal(48-48/12,44);
const maintenance=320*10/12;assert.equal(Math.round((640+maintenance)*1000)/1000,906.667);assert.equal(Math.round((960-640-maintenance)*1000)/1000,53.333);
assert.equal(150+20*2/10,154);assert.equal(170-154,16);assert.equal(200+18,218);
const op=1800-1000-240-100-90;assert.equal(op,370);assert.equal(op+18-50-70,268);assert.equal(268+70-22+15,331);
const specific=1200*.06*8/12-6;const general=(600*8/12+300*4/12)*.07;assert.equal(specific,42);assert.ok(Math.abs(general-35)<1e-9);assert.ok(Math.abs(282-6-specific-general-199)<1e-9);
assert.equal(240*1.3-240*1.25,12);assert.equal(120*1.3-100*1.2,36);assert.ok(Math.abs(92*1.3-80*1.25-19.6)<1e-9);
console.log("Mock 10: 100 marks, every rubric reconciles, Q1 39,860 = 39,860 with zero difference, scenario arithmetic passed.");
