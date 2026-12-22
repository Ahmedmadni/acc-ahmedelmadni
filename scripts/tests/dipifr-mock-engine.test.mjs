import assert from "node:assert/strict";
import { test } from "node:test";
import {
  EXAM_DURATION_MS,
  QUESTION_GUIDANCE_MINUTES,
  createAttempt,
  reconcileAttempt,
  selectQuestion,
  updateAnswer,
  toggleFlag,
  submitAttempt,
  remainingMs,
  loadAttempt,
  saveAttempt,
  toggleReviewItem,
  attemptStatus,
  storageKey,
} from "../../src/lib/dipifr-mock-engine.ts";
import {
  SHEET_COLUMNS,
  SHEET_ROWS,
  evaluateCell,
  calculateSpreadsheet,
} from "../../src/lib/dipifr-mock-spreadsheet.ts";

const paper = "model-01",
  ids = ["q1", "q2", "q3", "q4"],
  start = 100_000;
const memoryStorage = (entries = []) => {
  const map = new Map(entries);
  return {
    map,
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => map.set(k, v),
  };
};
const timed = () => createAttempt(paper, ids, "timed", start);

test("timed session uses an immutable 195-minute absolute deadline and 45-minute question guide", () => {
  const attempt = timed();
  assert.equal(EXAM_DURATION_MS, 11_700_000);
  assert.equal(QUESTION_GUIDANCE_MINUTES, 45);
  assert.equal(attempt.deadlineAt, start + EXAM_DURATION_MS);
  assert.equal(remainingMs(attempt, start + 1_000), EXAM_DURATION_MS - 1_000);
  const next = selectQuestion(attempt, "q4", start + 45 * 60_000);
  assert.equal(next.currentQuestionId, "q4");
  assert.equal(next.deadlineAt, attempt.deadlineAt);
  assert.equal(remainingMs(next, start), EXAM_DURATION_MS - 45 * 60_000); // clock rollback cannot extend time
});

test("expiry on resume or user interaction immediately submits without changing answers", () => {
  let attempt = updateAnswer(
    timed(),
    "q1",
    { writing: "My independent answer", notes: "work" },
    start + 3,
  );
  const deadline = attempt.deadlineAt;
  const storage = memoryStorage();
  assert.equal(saveAttempt(storage, attempt), true);
  assert.equal(loadAttempt(storage, paper, ids, deadline - 1).status, "in-progress");
  const resumed = loadAttempt(storage, paper, ids, deadline + 60_000);
  assert.equal(resumed.status, "submitted");
  assert.equal(resumed.submitReason, "expired");
  assert.equal(resumed.submittedAt, deadline);
  assert.equal(remainingMs(resumed, deadline + 80_000), 0);
  assert.equal(resumed.answers.q1.writing, "My independent answer");
  assert.deepEqual(
    updateAnswer(attempt, "q1", { writing: "late" }, deadline).answers,
    attempt.answers,
  );
  assert.equal(toggleFlag(attempt, "q1", deadline).answers.q1.flagged, false);
  assert.equal(saveAttempt(storage, resumed), true);
});

test("untimed practice and single question have no deadline and single mode isolates answers", () => {
  const practice = createAttempt(paper, ids, "practice", start);
  assert.equal(practice.deadlineAt, null);
  assert.equal(remainingMs(practice, start + 10 * EXAM_DURATION_MS), null);
  assert.equal(reconcileAttempt(practice, start + 10 * EXAM_DURATION_MS).status, "in-progress");
  const one = createAttempt(paper, ids, "single", start, "q3");
  assert.deepEqual(one.questionIds, ["q3"]);
  assert.equal(one.currentQuestionId, "q3");
  assert.deepEqual(Object.keys(one.answers), ["q3"]);
  assert.equal(selectQuestion(one, "q4", start + 1), one);
  assert.equal(updateAnswer(one, "q1", { writing: "wrong id" }, start + 1), one);
  assert.equal(toggleFlag(one, "q1", start + 1), one);
  assert.throws(() => createAttempt(paper, ids, "single", start, "q0"));
  assert.throws(() => createAttempt(paper, ["q1", "q1"], "practice", start));
});

test("per-question writing/note/cell drafts, flag state and active question persist independently", () => {
  let attempt = timed();
  assert.equal(attemptStatus(attempt, "q1"), "not-started");
  attempt = updateAnswer(
    attempt,
    "q1",
    {
      writing: '[{"text":"Independent solution"}]',
      cells: { A1: "123", A2: "=A1*2" },
    },
    start + 1000,
  );
  assert.equal(attemptStatus(attempt, "q1"), "in-progress");
  attempt = updateAnswer(attempt, "q2", { notes: "راجع هذا الرقم" }, start + 2000);
  attempt = toggleFlag(attempt, "q2", start + 3000);
  assert.equal(attemptStatus(attempt, "q2"), "flagged");
  attempt = selectQuestion(attempt, "q2", start + 4000);
  const storage = memoryStorage();
  assert.equal(saveAttempt(storage, attempt), true);
  assert.deepEqual(loadAttempt(storage, paper, ids, start + 5000), attempt);
  assert.deepEqual(attempt.answers.q3, {
    writing: "",
    notes: "",
    cells: {},
    flagged: false,
    reviewed: [],
  });
  assert.equal(attempt.answers.q1.cells.A2, "=A1*2");
  assert.equal(attempt.answers.q2.notes, "راجع هذا الرقم");
  assert.equal(
    updateAnswer(attempt, "q2", { notes: "x", cells: { Z9: "1" } }, start + 6000),
    attempt,
  );
  assert.equal(updateAnswer(attempt, "q2", { writing: "x".repeat(120001) }, start + 7000), attempt);
  assert.equal(
    updateAnswer(attempt, "q2", { cells: { A1: "x".repeat(257) } }, start + 7001),
    attempt,
  );
  assert.equal(updateAnswer(attempt, "q2", { cells: { A1: "" } }, start + 7002), attempt);
});

test("solutions stay separate from attempt state; rubric review can only persist after submission", () => {
  const initial = timed();
  assert.equal(toggleReviewItem(initial, "q1", "m1", start + 1), initial);
  const written = updateAnswer(initial, "q1", { writing: "Student draft" }, start + 2);
  const finished = submitAttempt(written, start + 300);
  assert.equal(finished.status, "submitted");
  assert.equal(finished.submitReason, "manual");
  assert.equal(finished.submittedAt, start + 300);
  assert.equal(updateAnswer(finished, "q1", { writing: "altered" }, start + 400), finished);
  assert.equal(toggleFlag(finished, "q1", start + 500), finished);
  assert.equal(submitAttempt(finished, start + 600), finished);
  const selected = selectQuestion(finished, "q2", start + 700);
  assert.equal(selected.currentQuestionId, "q2");
  const reviewed = toggleReviewItem(selected, "q1", "m1", start + 800);
  assert.deepEqual(reviewed.answers.q1.reviewed, ["m1"]);
  assert.equal(reviewed.answers.q1.writing, "Student draft");
  assert.deepEqual(toggleReviewItem(reviewed, "q1", "m1", start + 900).answers.q1.reviewed, []);
  const storage = memoryStorage();
  assert.ok(saveAttempt(storage, reviewed));
  assert.deepEqual(loadAttempt(storage, paper, ids, start + 1000), reviewed);
  const raw = storage.getItem(storageKey(paper));
  assert.ok(!raw.includes('"solution"'));
  assert.ok(!raw.includes('"rubric"'));
});

test("malformed and cross-paper snapshots ignored; any injected solution fields stripped", () => {
  const storage = memoryStorage();
  const key = storageKey(paper);
  storage.setItem(key, "{");
  assert.equal(loadAttempt(storage, paper, ids, start), null);
  const attempt = timed();
  storage.setItem(key, JSON.stringify({ ...attempt, paperId: "different" }));
  assert.equal(loadAttempt(storage, paper, ids, start), null);
  storage.setItem(key, JSON.stringify({ ...attempt, deadlineAt: attempt.deadlineAt + 5 }));
  assert.equal(loadAttempt(storage, paper, ids, start), null);
  storage.setItem(
    key,
    JSON.stringify({
      ...attempt,
      questionIds: ["q1", "q9"],
      currentQuestionId: "q9",
    }),
  );
  assert.equal(loadAttempt(storage, paper, ids, start), null);
  storage.setItem(
    key,
    JSON.stringify({
      ...attempt,
      solution: "not allowed",
      answers: {
        ...attempt.answers,
        q1: { ...attempt.answers.q1, solution: "never imported" },
      },
    }),
  );
  const recovered = loadAttempt(storage, paper, ids, start);
  assert.ok(
    recovered &&
      !Object.hasOwn(recovered, "solution") &&
      !Object.hasOwn(recovered.answers.q1, "solution"),
  );
  assert.throws(() => storageKey("__proto__"));
  assert.equal(loadAttempt(storage, paper, ["q1"], start), null);
});

test("storage unavailable or quota failure never throws or clears existing data", () => {
  const storage = {
    getItem() {
      throw Error("disabled");
    },
    setItem() {
      throw Error("disabled");
    },
  };
  assert.equal(loadAttempt(storage, paper, ids, start), null);
  assert.equal(saveAttempt(storage, timed()), false);
  const good = memoryStorage();
  const attempt = timed();
  assert.ok(saveAttempt(good, attempt));
  const original = good.getItem(storageKey(paper));
  good.setItem = () => {
    throw Error("QuotaExceeded");
  };
  assert.equal(
    saveAttempt(good, updateAnswer(attempt, "q1", { writing: "new" }, start + 1)),
    false,
  );
  assert.equal(good.getItem(storageKey(paper)), original);
});

test("stale tabs and stale revisions cannot overwrite later answers; explicit new attempt allowed", () => {
  const storage = memoryStorage();
  const first = timed();
  assert.ok(saveAttempt(storage, first));
  const oldTab = updateAnswer(first, "q1", { writing: "old tab" }, start + 5);
  const newer = updateAnswer(first, "q2", { writing: "new tab" }, start + 10);
  assert.ok(saveAttempt(storage, newer));
  assert.equal(saveAttempt(storage, oldTab), false); // conflicting same revision
  const newest = updateAnswer(newer, "q3", { notes: "third" }, start + 20);
  assert.ok(saveAttempt(storage, newest));
  assert.equal(saveAttempt(storage, newer), false); // stale lower revision
  const replacement = createAttempt(paper, ids, "practice", start + 30);
  assert.equal(saveAttempt(storage, replacement), false);
  assert.ok(saveAttempt(storage, replacement, { replaceExisting: true }));
  assert.equal(saveAttempt(storage, newest), false);
  assert.equal(loadAttempt(storage, paper, ids, start + 31).attemptId, replacement.attemptId);
});

test("formula precedence, parentheses, unary operators, decimals, references and literal input", () => {
  const cells = {
    A1: "1000",
    A2: "1,234.5",
    A3: "١٬٢٣٤٫٥٠",
    A4: "label",
    B1: "=A1+2*3",
    B2: "=(A1+2)*3",
    B3: "=-A1/2",
    B4: "=A2+A3",
    B5: "=--(.5+1.5)",
    B6: "=1e2/4",
    B7: "=a1",
    B8: "=A4",
    B9: "=A4+2",
    C1: "=SUM(B1:B4,A1,3)",
    C2: "=SUM(A4:A5)",
    C3: "=SUM(A3:A1)",
    C4: "=SUM(SUM(A1:A3),-1)",
  };
  const calculated = calculateSpreadsheet(cells);
  const value = (ref) => calculated[ref].value;
  assert.equal(value("A3"), 1234.5);
  assert.equal(value("B1"), 1006);
  assert.equal(value("B2"), 3006);
  assert.equal(value("B3"), -500);
  assert.equal(value("B4"), 2469);
  assert.equal(value("B5"), 2);
  assert.equal(value("B6"), 25);
  assert.equal(value("B7"), 1000);
  assert.equal(value("B8"), "label");
  assert.equal(value("B9"), "#VALUE!");
  assert.equal(value("C1"), 6984);
  assert.equal(value("C2"), 0);
  assert.equal(value("C3"), 3469);
  assert.equal(value("C4"), 3468);
  assert.equal(Object.keys(calculated).length, SHEET_COLUMNS.length * SHEET_ROWS.length);
  assert.equal(cells.B4, "=A2+A3");
});

test("rectangle SUM, blank reference, empty literal and formula recalculate correctly", () => {
  const cells = {
    A1: "1",
    A2: "2",
    B1: "3",
    B2: "4",
    C1: "=SUM(A1:B2)",
    C2: "=A3+1",
    C3: "'=A1",
    C4: "=SUM(B2:A1)",
  };
  assert.equal(evaluateCell(cells, "C1").value, 10);
  assert.equal(evaluateCell(cells, "C2").value, 1);
  assert.deepEqual(evaluateCell(cells, "C3"), { kind: "text", value: "=A1" });
  assert.equal(evaluateCell(cells, "C4").value, 10);
  assert.deepEqual(evaluateCell(cells, "D1"), { kind: "blank", value: "" });
  cells.A2 = "5";
  assert.equal(evaluateCell(cells, "C1").value, 13);
});

test("spreadsheet fails closed for cycles, invalid refs, div/0, malformed or unsafe expressions", () => {
  const cells = {
    A1: "=A2",
    A2: "=A1",
    B1: "=SUM(B1:B3)",
    C1: "=2/0",
    C2: "=2/(1-1)",
    D1: "=M1",
    D2: "=A41",
    D3: "=SUM(A1:M2)",
    E1: "=1+",
    E2: "=alert(1)",
    E3: "=Math.random()",
    E4: "=2**3",
    E5: "=1e300*1e300",
    E6: "=" + "(".repeat(70) + "1" + ")".repeat(70),
    E7: "=".repeat(257),
    E8: "=1;2",
  };
  for (const ref of ["A1", "A2", "B1"]) assert.equal(evaluateCell(cells, ref).value, "#CYCLE!");
  for (const ref of ["C1", "C2"]) assert.equal(evaluateCell(cells, ref).value, "#DIV/0!");
  for (const ref of ["D1", "D2", "D3", "Z1"]) assert.equal(evaluateCell(cells, ref).value, "#REF!");
  for (const ref of ["E1", "E2", "E3", "E4", "E6", "E8"])
    assert.equal(evaluateCell(cells, ref).value, "#ERROR!");
  assert.equal(evaluateCell(cells, "E5").value, "#NUM!");
  assert.equal(evaluateCell(cells, "E7").value, "#VALUE!");
});

test("a fast stale tab with a higher divergent revision cannot roll back a save or a submitted answer", () => {
  const storage = memoryStorage();
  const first = timed();
  assert.ok(saveAttempt(storage, first));
  const separatelyLoaded = loadAttempt(storage, paper, ids, start);
  const saved = updateAnswer(first, "q1", { writing: "accepted answer" }, start + 1);
  assert.ok(saveAttempt(storage, saved));
  let stale = separatelyLoaded;
  for (let i = 0; i < 8; i++)
    stale = updateAnswer(stale, "q2", { writing: String(i) }, start + i + 2);
  assert.ok(stale.revision > saved.revision);
  assert.equal(saveAttempt(storage, stale), false); // different lineage despite comparing revision numbers
  const submitted = submitAttempt(saved, start + 20);
  assert.ok(saveAttempt(storage, submitted));
  const lateSubmission = submitAttempt(stale, start + 30);
  assert.equal(saveAttempt(storage, lateSubmission), false);
  const resumed = loadAttempt(storage, paper, ids, start + 40);
  assert.equal(resumed.answers.q1.writing, "accepted answer");
  const reviewed = toggleReviewItem(
    selectQuestion(resumed, "q4", start + 41),
    "q1",
    "m1",
    start + 42,
  );
  assert.ok(saveAttempt(storage, reviewed));
  assert.equal(loadAttempt(storage, paper, ids, start + 43).answers.q1.writing, "accepted answer");
});

test("corrupted/unknown-version attempts are not deleted or silently restarted", () => {
  const storage = memoryStorage();
  const key = storageKey(paper);
  const raw = JSON.stringify({ ...timed(), version: 999 });
  storage.setItem(key, raw);
  assert.equal(loadAttempt(storage, paper, ids, start + 1), null);
  assert.equal(storage.getItem(key), raw);
  const bad = JSON.stringify({ ...timed(), deadlineAt: start });
  storage.setItem(key, bad);
  assert.equal(loadAttempt(storage, paper, ids, start + 1), null);
  assert.equal(storage.getItem(key), bad);
});
