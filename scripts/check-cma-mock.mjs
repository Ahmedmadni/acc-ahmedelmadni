import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import ts from "typescript";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cache = new Map();
function load(relative) {
  const file = path.resolve(root, "src", relative);
  if (cache.has(file)) return cache.get(file).exports;
  if (file.endsWith(".json")) return { default: JSON.parse(fs.readFileSync(file, "utf8")) };
  const module = { exports: {} };
  cache.set(file, module);
  const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  vm.runInNewContext(code, { module, exports: module.exports, require: specifier => {
    const resolved = specifier.startsWith("@/") ? specifier.slice(2)
      : specifier.startsWith("./") ? path.join(path.dirname(relative), specifier) : null;
    if (!resolved) throw Error("Unexpected mock dependency: " + specifier);
    return load(resolved.endsWith(".json") ? resolved : resolved + ".ts");
  } }, { filename: file });
  return module.exports;
}
const { mockQuotas, buildMockDeck, scoreMock, MOCK_SIZES } = load("lib/cma-mock-exam.shared.ts");
const { CMA_TOPICS, CMA_DOMAINS } = load("data/cma-topics.ts");
const { CMA_LOCAL_QUESTIONS } = load("data/cma-question-bank.ts");
const topicDomains = new Map(CMA_TOPICS.map(topic => [topic.id, topic.domain]));
for (const part of ["part-1", "part-2"]) {
  const domains = CMA_DOMAINS.filter(domain => domain.part === part);
  for (const size of MOCK_SIZES) {
    const quotas = mockQuotas(domains, size);
    assert.equal(quotas.reduce((sum, row) => sum + row.count, 0), size);
    if (size === 100) for (const row of quotas) assert.equal(row.count, domains.find(domain => domain.id === row.id).weight);
    const { questions, coverage } = buildMockDeck(CMA_LOCAL_QUESTIONS, topicDomains, domains, size, () => .5);
    if (coverage.some(row => row.available < row.count)) {
      assert.equal(questions.length, 0, "Shortage must disable the exact blueprint");
      console.log(part, size, "unavailable", JSON.stringify(coverage.filter(row => row.available < row.count)));
      continue;
    }
    assert.equal(questions.length, size);
    assert.equal(new Set(questions.map(question => question.id)).size, size);
    assert.ok(questions.every(question => question.sourceLayoutReview !== true));
    for (const row of quotas) assert.equal(questions.filter(question => topicDomains.get(question.topicId) === row.id).length, row.count);
    const answers = Object.fromEntries(questions.slice(0, 5).map(question => [question.id, question.answerIndex]));
    const scored = scoreMock(questions, answers, topicDomains);
    assert.equal(scored.correct, 5);
    assert.equal(scored.answered, 5);
    assert.equal(scored.unanswered, size - 5);
    assert.equal(scored.domains.reduce((sum, row) => sum + row.total, 0), size);
    console.log(part, size, "weighted blueprint verified");
  }
}
const sample = { id: "sample", topicId: "topic", answerIndex: 1, choices: { en: ["A", "B"], ar: ["أ", "ب"] } };
const held = { ...sample, id: "held", sourceLayoutReview: true };
const topics = new Map([["topic", "a"]]);
const insufficient = buildMockDeck([sample, sample, held], topics, [{ id: "a", weight: 100 }], 20, () => .5);
assert.equal(insufficient.questions.length, 0);
assert.equal(insufficient.coverage[0].available, 1);
assert.equal(scoreMock([sample, held], { sample: 9, held: 1 }, topics).answered, 0);
assert.equal(scoreMock([sample, held], { sample: 1, held: 1 }, topics).total, 1);
console.log("Mock sampling, source exclusions, duplicate IDs, shortages and invalid choice scoring validated");
