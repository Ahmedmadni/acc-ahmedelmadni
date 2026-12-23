import assert from "node:assert/strict";
import test from "node:test";
import { paper06 } from "../../src/data/dipifr-mock-paper-06.ts";
import { paper06Solutions } from "../../src/data/dipifr-mock-solution-06.ts";
import { paper07Solutions } from "../../src/data/dipifr-mock-solution-07.ts";
import { paper10 } from "../../src/data/dipifr-mock-paper-10.ts";
import { paper10Solutions } from "../../src/data/dipifr-mock-solution-10.ts";
const part=(s,q,p)=>s.find(a=>a.questionId===q).parts.find(a=>a.partId===p);
test("06-Q2: independent retrospective inventory policy bridges opening, comparative and current equity with original 10 marks",()=>{
 const from=[420000,510000,540000],to=[400000,465000,492000],diff=from.map((n,i)=>n-to[i]);
 assert.deepEqual(diff,[20000,45000,48000]);
 assert.equal(diff[0]+(diff[1]-diff[0])+(diff[2]-diff[1]),48000);
 assert.deepEqual([diff[1]-diff[0],diff[2]-diff[1]],[25000,3000]);
 assert.match(paper06.questions[1].exhibits[0].paragraphs[0],/\$420,000 and \$400,000/);
 const a=part(paper06Solutions,"q2","q2a"); assert.match(a.show.map(x=>x.en).join(" "),/25,000.*3,000.*48,000/);
 assert.equal(a.marking.reduce((s,x)=>s+x.marks,0),10);
 assert.equal(a.marking.at(-1).id,"2a5");
});
test("06-Q4: two short applied quantitative anchors, original 8/8/9 allocation",()=>{
 assert.equal(600000/6,100000);assert.equal(600000-100000,500000);
 assert.equal(100000+120000,220000);
 assert.equal(1200000/4000000,.3);assert.equal((50000-42000)/50000,.16);
 assert.equal((50000-42000)/(50000-30000),.4);assert.equal(42000-30000,12000);
 assert.deepEqual(paper06.questions[3].parts.map(x=>x.marks),[8,8,9]);
 assert.match(part(paper06Solutions,"q4","q4b").show.map(x=>x.en).join(" "),/220,000/);
 assert.match(part(paper06Solutions,"q4","q4c").show.map(x=>x.en).join(" "),/40% achieved/);
});
test("07-Q3: displayed schedule rows balance exactly at three decimals, without altering accepted rounded values",()=>{
 const rows=part(paper07Solutions,"q3","q3b").tables[0].rows;
 const nums=rows.map(row=>row.slice(1).map(n=>Math.round(Number(n.en.replace(/\((.*)\)/,"-$1"))*1000)));
 for(const [i,r] of nums.entries()){
  assert.equal(r[0]+r[1]+r[2],r[3]);
  if(i>0)assert.equal(r[0],nums[i-1][3]);
 }
 assert.equal(nums.at(-1).at(-1),40000);
 assert.equal(nums.reduce((a,r)=>a+r[1],0),122840);
});
test("10-Q4 exchange rate explicitly given and unchanged solution",()=>{
 assert.match(paper10.questions[3].exhibits[2].paragraphs[0],/transaction-date spot rate was also CU1\.25 per FC/);
 assert.equal(80*1.25,100);assert.equal(Math.round(92*1.3*10)/10,119.6);
 assert.match(part(paper10Solutions,"q4","q4c").show.at(-1).en,/given 1 July transaction rate/);
});
