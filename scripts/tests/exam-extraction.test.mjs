import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { validateExtractedQuestions } from "../../src/features/exams/extractedQuestions.ts";

test("Invalid answer positions are rejected without clamping or defaulting", () => {
  const valid = { question_en: "Which balance increases?", choices_en: ["Assets", "Liabilities"], answerIndex: 1 };
  const { questions, rejected } = validateExtractedQuestions([
    valid, { ...valid, answerIndex: undefined }, { ...valid, answerIndex: -1 },
    { ...valid, answerIndex: 2 }, { ...valid, answerIndex: 0.5 },
    { ...valid, answerIndex: "1" }, { ...valid, choices_en: ["", "Assets"] }, null,
  ]);
  assert.equal(rejected, 7);
  assert.deepEqual(questions, [valid]);
  assert.equal(validateExtractedQuestions(Array(41).fill(valid)).questions.length, 40);
});

test("Extracted questions cannot be published directly through the import UI", async () => {
  const source = await readFile("src/components/tools/ExamPrep.tsx", "utf8");
  const extraction = source.slice(source.indexOf("async function runExtract"), source.indexOf("async function migrateLocalToDb"));
  assert.match(extraction, /answer_index: x\.answerIndex/);
  assert.match(extraction, /is_public: false/);
  assert.match(extraction, /status: "pending_review"/);
  assert.ok(!source.includes("Approve visible"));
  assert.ok(source.includes("proposed answer"));
});
