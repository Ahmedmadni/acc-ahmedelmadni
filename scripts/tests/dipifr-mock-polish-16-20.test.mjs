import test from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {paper16Solutions} from "../../src/data/dipifr-mock-solution-16.ts";
import {paper17Solutions} from "../../src/data/dipifr-mock-solution-17.ts";

const sha=x=>createHash("sha256").update(JSON.stringify(x)).digest("hex");
test("16-Q4a explicitly identifies the assumed reporting date in both languages and leaves remaining solution/rubric unchanged",()=>{
 const copy=structuredClone(paper16Solutions);
 const answer=copy[3].parts[0].show[0];
 assert.match(answer.ar,/نفترض أن تاريخ التقرير هو 31 ديسمبر 2027/);
 assert.match(answer.en,/Assume a reporting date of 31 December 2027 for all three entities/);
 assert.match(answer.ar,/مؤهلة في تاريخ التقرير/);
 assert.match(answer.en,/Eligible at that reporting date/);
 copy[3].parts[0].show[0]=null;
 assert.equal(sha(copy),"c1d49fdfc83aa309be13fffafab9fc2a50771281b120e90741d8bf77b8c162dc");
});
test("17 polish preserves all approved English, numeric strings, rubric points, IDs and links",()=>{
 const projected=JSON.parse(JSON.stringify(paper17Solutions,(k,v)=>k==="ar"?(String(v).match(/\d+(?:[.,]\d+)*/g)??[]):v));
 assert.equal(sha(projected),"51a58e2cf099d6ad144de25f1107947068a642e51db8a980877551e341b4bc9b");
 assert.match(paper17Solutions[2].parts[1].show[2].ar,/تسجيل سداد الدفعة الثابتة/);
 assert.match(paper17Solutions[0].parts[0].show[3].ar,/يُلغى دخل الفائدة لدى الأم/);
});
