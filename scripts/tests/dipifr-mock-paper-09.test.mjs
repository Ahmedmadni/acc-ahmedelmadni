import assert from 'node:assert/strict';
import test from 'node:test';
import { paper09 } from '../../src/data/dipifr-mock-paper-09.ts';
import { paper09Solutions } from '../../src/data/dipifr-mock-solution-09.ts';
export function test09(){
  const goodwill=3050+3400*.2-3400;
  const na=3600+420+100-150;
  const nci=na*.2;
  const gain=4100+nci-na-goodwill;
  const cont=12800-7000-2100-80-300-650;
  const disc=420+gain;
  const profit=cont+disc, owners=profit-420*.2;
  const oci=170+100, tc=profit+oci, nciTC=(420+100)*.2;
  assert.deepEqual([goodwill,na,nci,gain,cont,disc,profit,owners,oci,tc,nciTC,tc-nciTC],[330,3970,794,594,2670,1014,3684,3600,270,3954,104,3850]);
  assert.equal(3600*.2+420*.2+100*.2-150*.2-nci,0);
  assert.equal(3920-1050-120-80+420+gain-profit,0);
  assert.equal(owners+420*.2-profit,0);
  assert.equal(tc-nciTC+nciTC-tc,0);
  assert.deepEqual([240000*.15,240000*.85,35*180,35*100,65*100,65*180],[36000,204000,6300,3500,6500,11700]);
  assert.deepEqual([25000*.6*6,180000-25000*.6*6,25000*6-90000],[90000,90000,60000]);
  assert.deepEqual([60*140,832000*.04/1.04,(832000-32000)*.04,480000*.08-31200],[8400,32000,32000,7200]);
  assert.deepEqual([900000/6,900000-900000/6,900000-900000/6+240000],[150000,750000,990000]);
}
test("09 independent arithmetic and key",()=>{
  test09();
  for(const [i,figures] of [[0,[330,3970,794,594,2670,1014,3684,3600,270,3954,104,3850]],[1,[36000,204000,6300,3500,6500,11700]],[2,[8400,32000,7200]],[3,[150000,750000,990000]]]){
   const q=paper09.questions[i], answer=paper09Solutions.find(x=>x.questionId===q.id);
   for(const lang of ["ar","en"]){
    const text=answer.parts.flatMap(p=>p.show.map(v=>v[lang])).join(" ").replaceAll(",","");
    for(const n of figures)assert.ok(text.includes(String(n)),`Q${i+1} ${lang}: missing ${n}`);
   }
  }
});
