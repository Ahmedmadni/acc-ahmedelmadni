import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { uniqueExamBatch, hasValidExamChoices } from "../../src/features/exams/batchIntegrity.ts";

test("Duplicate hashes already stored or repeated in a batch are skipped in source order", () => {
  const first = { duplicate_hash: "new", answer_index: 0 };
  const repeated = { duplicate_hash: "new", answer_index: 1 };
  const existing = { duplicate_hash: "old", answer_index: 0 };
  const other = { duplicate_hash: "different", answer_index: 1 };
  assert.deepEqual(uniqueExamBatch([existing, first, repeated, other], ["old"]), [first, other]);
  assert.deepEqual(uniqueExamBatch([existing], ["old"]), []);
});

test("Bilingual option arrays and answer indices must be aligned and nonempty", () => {
  const valid = { choices_ar: ["أصل", "التزام"], choices_en: ["Asset", "Liability"], answer_index: 1 };
  assert.equal(hasValidExamChoices(valid), true);
  for (const invalid of [
    { ...valid, answer_index: 2 }, { ...valid, answer_index: -1 },
    { ...valid, answer_index: 0.5 }, { ...valid, choices_ar: ["أصل"] },
    { ...valid, choices_en: ["Asset", " "] }, { ...valid, choices_ar: ["", "التزام"] },
  ]) assert.equal(hasValidExamChoices(invalid), false);
});

test("Server recomputes hashes and applies batch filtering before insertion", async () => {
  const source = await readFile("src/lib/exam-questions.functions.ts", "utf8");
  assert.match(source, /duplicate_hash: hashQuestion\(q\.question_en \|\| q\.question_ar\)/);
  assert.ok(!source.includes("q.duplicate_hash ?? hashQuestion"));
  assert.ok(source.indexOf("uniqueExamBatch(payload, existingSet)") < source.indexOf(".insert(uniquePayload)"));
  assert.match(source, /\.refine\(hasValidExamChoices/);
});
