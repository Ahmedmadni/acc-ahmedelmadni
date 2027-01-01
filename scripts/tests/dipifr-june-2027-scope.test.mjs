import assert from "node:assert/strict";
import test from "node:test";
import { IFRS_STANDARDS, standardPath } from "../../src/data/ifrs-standards.ts";
import { DIPIFR_JUNE_2027_EXAM_CODES, DIPIFR_JUNE_2027_EXTRA, DIPIFR_JUNE_2027_DOCUMENTS, DIPIFR_JUNE_2027_SYLLABUS, dipIfrJune2027Scope, dipIfrJune2027ExtraReason } from "../../src/data/dipifr-june-2027-scope.ts";
const exam=["IAS 2","IAS 8","IAS 10","IAS 12","IAS 16","IAS 19","IAS 20","IAS 21","IAS 23","IAS 24","IAS 27","IAS 28","IAS 32","IAS 33","IAS 36","IAS 37","IAS 38","IAS 40","IAS 41","IFRS 2","IFRS 3","IFRS 5","IFRS 6","IFRS 8","IFRS 9","IFRS 10","IFRS 11","IFRS 12","IFRS 13","IFRS 15","IFRS 16","IFRS 18","IFRS 19"];
const extra=["IFRS 1","IFRS 7","IFRS 14","IFRS 17","IFRS 20","IAS 1","IAS 7","IAS 26","IAS 29","IAS 34"];
const sorted=x=>[...x].sort();
test("Official ACCA Dec26/Jun27 numbered catalogue partitions exactly 43 identities",()=>{
 const all=IFRS_STANDARDS.map(s=>s.code);assert.equal(all.length,43);assert.equal(new Set(all).size,43);
 assert.deepEqual(sorted(DIPIFR_JUNE_2027_EXAM_CODES),sorted(exam));assert.deepEqual(sorted(Object.keys(DIPIFR_JUNE_2027_EXTRA)),sorted(extra));
 assert.deepEqual(sorted(all.filter(c=>dipIfrJune2027Scope(c)==="exam")),sorted(exam));
 assert.deepEqual(sorted(all.filter(c=>dipIfrJune2027Scope(c)==="extra")),sorted(extra));
 assert.deepEqual(sorted([...exam,...extra]),sorted(all));
 assert.equal(new Set(all.map(standardPath)).size,43);assert.throws(()=>dipIfrJune2027Scope("UNKNOWN"),/Unclassified/);
});
test("Scope labels preserve nuanced excluded/related references and official source",()=>{
 for(const code of extra)for(const lang of ["ar","en"])assert.ok(dipIfrJune2027ExtraReason(code,lang)?.length>20);
 for(const code of exam)assert.equal(dipIfrJune2027ExtraReason(code,"en"),undefined);
 assert.match(dipIfrJune2027ExtraReason("IFRS 7","en"),/Not separately listed/);assert.match(dipIfrJune2027ExtraReason("IAS 1","en"),/Legacy/);
 assert.match(dipIfrJune2027ExtraReason("IAS 7","en"),/expressly excluded/);
 assert.equal(dipIfrJune2027Scope("IFRS 18"),"exam");assert.equal(dipIfrJune2027Scope("IFRS 19"),"exam");
 assert.match(DIPIFR_JUNE_2027_DOCUMENTS,/accaglobal\.com.*dipifr_d26_j27_examinable_docs\.pdf$/);assert.match(DIPIFR_JUNE_2027_SYLLABUS,/accaglobal\.com.*dipifr_d26_j27_syllabus_and_study_guide\.pdf$/);
});
