import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
test("General exam tool defers CMA and gates scoring and duplicate checks on the complete bank",()=>{
  const source=readFileSync(new URL("../../src/components/tools/ExamPrep.tsx",import.meta.url),"utf8");
  assert.doesNotMatch(source,/import\s*\{[^}]*CMA_LOCAL_QUESTIONS[^}]*\}\s*from/);
  assert.match(source,/await import\("@\/data\/cma-question-bank"\)/);
  assert.ok(source.includes('const cmaBankRequired=track==="CMA"||(mode==="upload"&&isAdmin)'));
  assert.ok(source.includes("enabled:cmaBankRequired"));
  assert.ok(source.includes('(track !== "CMA" || cmaReady)'));
  assert.ok(source.includes('mode === "quiz" && !cmaBlocked'));
  assert.ok(source.includes("if (!cmaReady)"));
  assert.ok(source.includes("!isAdmin || loading || !cmaReady || uploadText.trim().length < 20"));
  assert.ok(source.indexOf("for (const q of cmaBank.data??[])")<source.indexOf("for (const q of remote) if (!map.has(q.id))"));
  assert.ok(source.includes("cmaBank.refetch()"));
});

test("Timed mock loads only the selected part and coverage avoids question content",()=>{
  const mock=readFileSync(new URL("../../src/components/library/CmaTimedMock.tsx",import.meta.url),"utf8");
  const coverage=readFileSync(new URL("../../src/lib/cma-bank-coverage.ts",import.meta.url),"utf8");
  const loader=readFileSync(new URL("../../src/data/cma-study-unit-loader.ts",import.meta.url),"utf8");
  assert.doesNotMatch(mock,/CMA_LOCAL_QUESTIONS/);
  assert.match(mock,/loadCmaPartQuestions\(part\)/);
  assert.match(mock,/readMockState\(window\.localStorage\.getItem\(MOCK_STORAGE_KEY\), partBank\.data/);
  assert.match(mock,/finishMockState\(stateRef\.current, partBank\.data/);
  assert.match(mock,/buildMockDeck\(partBank\.data/);
  assert.doesNotMatch(coverage,/CMA_LOCAL_QUESTIONS/);
  assert.match(coverage,/scorableTopicCounts/);
  assert.match(loader,/export async function loadCmaPartQuestions/);
});

test("Comprehensive exam loads only the selected part and preserves saved-session validation",()=>{
  const exam=readFileSync(new URL("../../src/components/library/CmaComprehensiveExam.tsx",import.meta.url),"utf8");
  assert.doesNotMatch(exam,/CMA_LOCAL_QUESTIONS/);
  assert.match(exam,/loadCmaPartQuestions\(part\)/);
  assert.match(exam,/readFullExamStorage\(raw,partBank\.data/);
  assert.match(exam,/createFullExam\(partBank\.data/);
  assert.match(exam,/summarizeFullExam\(exam,partBank\.data/);
  assert.match(exam,/recordFullResult\(historyRef\.current,next,partBank\.data/);
  assert.match(exam,/data-bank-status=/);
});
