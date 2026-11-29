import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import ts from "typescript";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src/lib");
function load(name) {
  const module = { exports: {} };
  const filename = path.join(root, name + ".ts");
  const code = ts.transpileModule(fs.readFileSync(filename, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(code, { module, exports: module.exports, require: specifier => {
    if (specifier === "./cma-source-review.shared") return load("cma-source-review.shared");
    throw new Error("Unexpected dependency: " + specifier);
  } }, { filename });
  return module.exports;
}
const { readMockState, finishMockState, expireMockState, MOCK_MS_PER_QUESTION, MOCK_HISTORY_LIMIT } = load("cma-mock-session.shared");
const questions = Array.from({length: 20}, (_, i) => ({ id: "q" + i, topicId: "t", answerIndex: 1, choices: { en: ["A","B"] } }));
const topics = new Map([["t", "a"]]);
const domains = [{ id: "a", part: "part-1", weight: 100 }];
const startedAt = 1000;
const session = { part: "part-1", ids: questions.map(q => q.id), startedAt, deadline: startedAt + 20 * MOCK_MS_PER_QUESTION, answers: { q0: 1, q1: 0 }, flags: ["q2"], index: 2, finishedAt: null };
const state = { session, history: [] };
const restore = value => readMockState(JSON.stringify(value), questions, topics, domains);
const restored = restore(state);
assert.equal(restored.session.index, 2);
assert.equal(restored.session.deadline, session.deadline);
assert.equal(restored.session.flags[0], "q2");
assert.equal(restored.session.answers.q0, 1);
for (const changed of [
  { ids: [...session.ids.slice(0,19), "q0"] },
  { ids: [...session.ids.slice(0,19), "missing"] },
  { answers: { q0: 99 } },
  { answers: { unknown: 1 } },
  { flags: ["unknown"] },
  { deadline: session.deadline + 1000 },
  { part: "part-2" },
  { index: 20 },
]) assert.equal(restore({ ...state, session: { ...session, ...changed } }).session, null);
assert.equal(readMockState(JSON.stringify(state), questions.map((q,i) => i ? q : { ...q, sourceLayoutReview: true }), topics, domains).session, null);
assert.equal(expireMockState(restored, questions, topics, session.deadline - 1), restored);
const expired = expireMockState(restored, questions, topics, session.deadline + 5000);
assert.equal(expired.session.finishedAt, session.deadline);
assert.equal(expired.history.length, 1);
assert.equal(expired.history[0].answered, 2);
assert.equal(expired.history[0].correct, 1);
assert.equal(expired.history[0].total, 20);
assert.equal(expired.history[0].domains[0].correct, 1);
assert.equal(finishMockState(expired, questions, topics, session.deadline + 6000), expired);
assert.equal(restore(expired).history.length, 1);
assert.equal(restore({ ...expired, history: [{ ...expired.history[0], correct: 3 }] }).history.length, 0);
assert.equal(finishMockState({ ...restored, history: Array(MOCK_HISTORY_LIMIT).fill(expired.history[0]) }, questions, topics, startedAt + 1).history.length, MOCK_HISTORY_LIMIT);
console.log("Validated mock session restoration, original deadline, invalid/held questions, expiry, one-time result and history bounds");
