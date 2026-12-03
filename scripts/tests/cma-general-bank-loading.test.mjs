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

test("Lesson loader dynamically imports only unit-scoped supplemental groups",()=>{
  const loader=readFileSync(new URL("../../src/data/cma-study-unit-loader.ts",import.meta.url),"utf8");
  const supplemental=readFileSync(new URL("../../src/data/cma-question-bank-supplemental.ts",import.meta.url),"utf8");
  const inline=readFileSync(new URL("../../src/data/cma-question-bank-supplemental-inline.ts",import.meta.url),"utf8");
  const aggregate=readFileSync(new URL("../../src/data/cma-question-bank.ts",import.meta.url),"utf8");
  assert.doesNotMatch(loader,/import \{ CMA_(?:MORE_QUESTIONS|QUESTIONS_UNIT|PART2_)/);
  assert.match(loader,/await import\("@\/data\/cma-questions-units-1-2"\)/);
  assert.match(loader,/import\("@\/data\/cma-part2-questions-1-7"\)/);
  assert.match(loader,/await import\("@\/data\/cma-questions-mcq-vol-1-1-6"\)/);
  assert.doesNotMatch(loader,/import\("@\/data\/cma-questions-mcq-vol-1"\)/);
  assert.doesNotMatch(supplemental,/import \{ CMA_(?:MORE_QUESTIONS|QUESTIONS_UNIT|PART2_)/);
  assert.match(supplemental,/export \{ CMA_PRE_SOURCE_QUESTIONS \}/);
  assert.match(inline,/export const CMA_PRE_SOURCE_QUESTIONS/);
  assert.match(aggregate,/\.\.\.CMA_MORE_QUESTIONS_1_2/);
  assert.match(aggregate,/\.\.\.CMA_ICMA_2024_PART2_QUESTIONS/);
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

test("Curriculum defers full lesson content and preserves metadata navigation",()=>{
  const route=readFileSync(new URL("../../src/routes/library.cma.tsx",import.meta.url),"utf8");
  const lesson=readFileSync(new URL("../../src/data/cma-lesson-content.ts",import.meta.url),"utf8");
  assert.doesNotMatch(route,/import\s*\{[^}]*CMA_TOPIC_GUIDES[^}]*\}\s*from/);
  assert.doesNotMatch(route,/import\s*\{[^}]*CMA_PART[12]_BEGINNER_NOTES[^}]*\}\s*from/);
  assert.match(route,/queryFn: \(\) => import\("@\/data\/cma-lesson-content"\)/);
  assert.match(route,/enabled: selected !== null/);
  assert.match(route,/guideTopicIds\.has\(entry\.id\)/);
  assert.match(route,/lessonContent\.refetch\(\)/);
  assert.match(lesson,/export \{ CMA_TOPIC_GUIDES, CMA_STUDY_UNIT_CASES \}/);
});

test("IFRS standard data is not eagerly imported into unrelated curriculum routes",()=>{
  const route=readFileSync(new URL("../../src/routes/library.standards_.$standardSlug.tsx",import.meta.url),"utf8");
  assert.doesNotMatch(route,/import\s*\{\s*getStandardLearningPage\s*\}\s*from/);
  assert.match(route,/loader: async \(\{ params \}\) => \{\s*const \{ getStandardLearningPage \} = await import\("@\/data\/ifrs-standard-pages"\);/);
  assert.match(route,/const page = getStandardLearningPage\(params.standardSlug\);\s*if \(!page\) throw notFound\(\);\s*return \{ page \};/);
  assert.match(route,/head: \(\{ loaderData \}\)/);
});

test("Pinned Lovable build config matches the clean-install lockfile",()=>{
  const pkg=JSON.parse(readFileSync(new URL("../../package.json",import.meta.url),"utf8"));
  const lock=JSON.parse(readFileSync(new URL("../../package-lock.json",import.meta.url),"utf8"));
  const requested=pkg.devDependencies["@lovable.dev/vite-tanstack-config"];
  assert.equal(requested,"2.27.1","Keep the verified compatible Lovable build config pin");
  assert.equal(lock.packages[""].devDependencies["@lovable.dev/vite-tanstack-config"],requested);
  assert.equal(lock.packages["node_modules/@lovable.dev/vite-tanstack-config"].version,requested);
});
