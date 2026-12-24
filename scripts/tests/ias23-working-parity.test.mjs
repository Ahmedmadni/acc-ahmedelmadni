import test from "node:test";
import assert from "node:assert/strict";
import { ias23CoreSheets } from "../../src/components/library/dipifr-ias23-core-sheets.ts";
import { ias23EirSheet, ias23FxSheet, ias23ExcludedCostsSheet, ias23PostCapitalisationSheet } from "../../src/components/library/dipifr-ias23-deep-dive.ts";
import { ias23TimingSheet, ias23SpecialCasesSheet, ias23DisclosureSheet, ias23CapstoneSheet } from "../../src/components/library/dipifr-ias23-late.ts";
import { ias23Working, ias23ExamLens } from "../../src/components/library/dipifr-ias23-exam-lens.ts";
import { ias23WrittenPractice } from "../../src/components/library/ias23-written-practice.ts";
import { ias23GeneralWrittenPractice } from "../../src/components/library/ias23-general-written-practice.ts";
const sheets = [ias23CoreSheets[0],ias23ExcludedCostsSheet,ias23TimingSheet,ias23CoreSheets[1],ias23EirSheet,ias23FxSheet,ias23CoreSheets[2],ias23SpecialCasesSheet,ias23PostCapitalisationSheet,ias23DisclosureSheet,ias23CapstoneSheet];
test("Each of eleven sheets and twelve examples has bilingual lenses and complete workings",()=>{
  assert.equal(sheets.length,11);let count=0;
  for(const sheet of sheets){
    assert.ok(ias23ExamLens[sheet.id]);const lens=ias23ExamLens[sheet.id];
    for(const lang of ["ar","en"]) assert.ok(lens.why[lang] && lens.trap[lang]);
    assert.equal(ias23Working[sheet.id].length,sheet.cases.length);
    for(const [i,item] of sheet.cases.entries()){
      const working=ias23Working[sheet.id][i];
      const formulas=item.calculation.filter(part=>"math" in part);
      assert.equal(working.steps.length, formulas.length || working.extra.length);
      for(const lang of ["ar","en"]){assert.ok(working.why[lang]); assert.ok(working.steps.every(x=>x[lang]));}
      const totals=item.journals.reduce(([d,c],r)=>[d+r.debit,c+r.credit],[0,0]);
      assert.ok(totals[0]>0);assert.equal(totals[0],totals[1],sheet.id); count++;
    }
  }
  assert.equal(count,12);
});
test("Independently recompute capitalisation, finance expense and balances from case inputs",()=>{
  const journal=s=>s.cases[0].journals;
  assert.equal(journal(sheets[0])[0].debit,1_200_000*.05*6/12);
  assert.equal(journal(sheets[0])[1].debit,250_000*.08*6/12);
  assert.equal(journal(ias23ExcludedCostsSheet)[0].debit,9000);
  const month=120000*.12/12;
  assert.equal(journal(ias23TimingSheet)[0].debit,5*month);
  assert.equal(journal(ias23TimingSheet)[1].debit,3*month);
  assert.equal(journal(ias23CoreSheets[1])[4].debit,900000*.08*4/12-2000);
  const eir=104500/(97000-2000)-1;
  assert.equal(Math.round((97000-2000)*eir),journal(ias23EirSheet)[2].debit);
  const loss=100000*(4.2-4),interest=100000*.03*4.2,local=400000*.06;
  assert.equal(journal(ias23FxSheet)[0].debit,Math.round(interest+Math.min(loss,local-interest)));
  assert.equal(journal(ias23FxSheet)[1].debit,Math.round(loss-Math.min(loss,local-interest)));
  const gen=ias23CoreSheets[2], rate=(2000000*.06+1000000*.09)/3000000;
  assert.equal(journal(gen)[0].debit,Math.round((900000-150000)*rate*6/12));
  assert.equal(journal(gen)[1].debit,105000-Math.round((900000-150000)*rate*6/12));
  assert.equal(gen.cases[1].journals[0].debit,Math.min(1500000*.1,1000000*.1));
  assert.equal(journal(ias23SpecialCasesSheet)[0].debit,2400);
  assert.equal(journal(ias23PostCapitalisationSheet)[0].debit,(570000+30000)/10);
  assert.equal(journal(ias23PostCapitalisationSheet)[2].debit,6000-(540000-513000)*.2);
  assert.equal(journal(ias23DisclosureSheet)[0].debit,Math.min(300000*.08,21000));
  const cap=400000*.08-3000+(200000+(120000-20000)*.5)*((300000*.06+200000*.09)/500000);
  assert.equal(journal(ias23CapstoneSheet)[4].debit,cap); assert.equal(68000-cap-3000,18000);
  for(const lang of ["ar","en"]){const caseData=ias23WrittenPractice[lang];assert.equal(caseData.rubric.reduce((sum,r)=>sum+r.marks,0),8);assert.equal(caseData.journals.reduce((sum,r)=>sum+Number((r.debit??"0").replaceAll(",","")),0),caseData.journals.reduce((sum,r)=>sum+Number((r.credit??"0").replaceAll(",","")),0));}
});

test("General written case: earlier expenditure, reduction, suspension and ceiling",()=>{
  const rate=(300000*.06+200000*.09)/500000;
  const cap=(200000*7/12+150000*4/12-50000*3/12)*rate;
  const accrued=(300000*.06+200000*.09)*10/12;
  assert.equal(Math.round(cap),11100);
  assert.equal(accrued,30000);
  for (const lang of ["ar","en"]){
    const c=ias23GeneralWrittenPractice[lang];
    assert.equal(c.rubric.reduce((total,item)=>total+item.marks,0),8);
    assert.equal(Number(c.journals[0].debit.replaceAll(",","")),Math.round(cap));
    assert.equal(Number(c.journals[1].debit.replaceAll(",","")),Math.round(accrued-cap));
    assert.equal(Number(c.journals[2].credit.replaceAll(",","")),accrued);
  }
});
