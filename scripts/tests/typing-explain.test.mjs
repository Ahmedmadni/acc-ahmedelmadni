import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { typingMetrics } from "../../src/lib/typing-metrics.ts";

// Match the application's source alias for independently authored CMA notes.
const src = new URL("../../src/", import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("@/")) {
      const target = new URL(specifier.slice(2) + ".ts", src);
      assert.ok(existsSync(fileURLToPath(target)), specifier);
      return next(target.href, context);
    }
    return next(specifier, context);
  },
});
const { EXPLAIN_TOPICS, EXPLAIN_COLLECTIONS, EXPLAIN_COUNT } =
  await import("../../src/data/typing-explain-catalog.ts");
const { ias23Working } = await import("../../src/components/library/dipifr-ias23-exam-lens.ts");
const { ias16ExamLens } = await import("../../src/components/library/dipifr-ias16-exam-lens.ts");
const { IFRS_STANDARD_GUIDES } = await import("../../src/data/ifrs-standard-guides.ts");
const { IFRS_STANDARD_REFERENCE_NOTES } =
  await import("../../src/data/ifrs-standard-reference-notes.ts");
const { CMA_PART1_BEGINNER_NOTES } = await import("../../src/data/cma-part1-beginner-notes.ts");
const { CMA_PART2_BEGINNER_NOTES } = await import("../../src/data/cma-part2-beginner-notes.ts");

test("397 bilingual paragraphs in four groups, stable unique IDs and valid source links", () => {
  assert.equal(EXPLAIN_COUNT, 397);
  assert.equal(EXPLAIN_TOPICS.length, 78);
  assert.deepEqual(
    EXPLAIN_COLLECTIONS.map((x) => x.id),
    ["dipifr", "ifrs", "cma-1", "cma-2"],
  );
  const counts = Object.fromEntries(
    EXPLAIN_COLLECTIONS.map((c) => [
      c.id,
      EXPLAIN_TOPICS.filter((t) => t.collection === c.id).reduce(
        (sum, t) => sum + t.paragraphs.length,
        0,
      ),
    ]),
  );
  assert.deepEqual(counts, { dipifr: 97, ifrs: 164, "cma-1": 80, "cma-2": 56 });
  const ids = EXPLAIN_TOPICS.flatMap((t) => t.paragraphs.map((p) => p.id));
  assert.equal(ids.length, new Set(ids).size);
  for (const topic of EXPLAIN_TOPICS)
    for (const item of topic.paragraphs) {
      assert.ok(item.text.ar.trim().length > 25 && item.text.en.trim().length > 25, item.id);
      assert.match(item.text.ar, /\p{Script=Arabic}/u);
      assert.match(item.text.en, /\p{Script=Latin}/u);
      assert.ok(item.title.ar.trim() && item.title.en.trim(), item.id);
      assert.match(item.href, /^\/library\/(standards\/(?:ias|ifrs)-\d+(?:#[a-z0-9-]+)?|cma)$/);
    }
});

test("IAS 16 and all twelve explicit IAS 23 working EXPLAIN paragraphs are reused verbatim", () => {
  const i16 = EXPLAIN_TOPICS.find((t) => t.code === "IAS 16");
  const i23 = EXPLAIN_TOPICS.find((t) => t.code === "IAS 23");
  assert.equal(i16.paragraphs.length, 41);
  assert.equal(i23.paragraphs.length, 56);
  for (const [id, lens] of Object.entries(ias16ExamLens)) {
    assert.deepEqual(i16.paragraphs.find((p) => p.id === id + "-why")?.text, lens.why);
  }
  let n = 0;
  for (const [id, items] of Object.entries(ias23Working))
    for (const [index, item] of items.entries()) {
      const actual = i23.paragraphs.find((p) => p.id === id + "-explain-" + (index + 1));
      assert.equal(actual.source, "working-explain");
      assert.deepEqual(actual.text, item.why);
      n++;
    }
  assert.equal(n, 12);
});

test("all other standards and CMA ideas are sourced from original teaching prose; not locked assessment answers", () => {
  for (const topic of EXPLAIN_TOPICS.filter((t) => t.collection === "ifrs")) {
    const guide = IFRS_STANDARD_GUIDES[topic.code];
    const rules = IFRS_STANDARD_REFERENCE_NOTES[topic.code].keyRules;
    for (const item of topic.paragraphs)
      assert.ok([guide.accounting, guide.presentation, ...rules].includes(item.text), item.id);
  }
  for (const topic of EXPLAIN_TOPICS.filter((t) => t.collection.startsWith("cma")))
    for (const item of topic.paragraphs) {
      const notes =
        topic.collection === "cma-1" ? CMA_PART1_BEGINNER_NOTES : CMA_PART2_BEGINNER_NOTES;
      assert.equal(item.source, "cma-original-idea");
      assert.equal(item.text, notes[item.id].idea);
    }
  const raw = readFileSync(new URL("typing-explain-catalog.ts", new URL("data/", src)), "utf8");
  assert.doesNotMatch(
    raw,
    /from\s+["'][^"']*(?:mock-solution|past-exam|gleim|icma|question-bank)/i,
  );
  const view = readFileSync(new URL("components/tools/TypingTest.tsx", src), "utf8");
  assert.match(view, /await import\("@\/data\/typing-explain-catalog"\)/);
});
test("live and complete metrics use the actual typed string, character accuracy and duration", () => {
  assert.deepEqual(typingMetrics("abcdx", "abcde", 30), { correctChars: 4, wpm: 2, accuracy: 80 });
  assert.deepEqual(typingMetrics("abcd", "abcd", 15, true), {
    correctChars: 4,
    wpm: 3,
    accuracy: 100,
  });
  assert.deepEqual(typingMetrics("٢٤٫٧٥", "٢٤٫٧٥", 1, true), {
    correctChars: 5,
    wpm: 60,
    accuracy: 100,
  });
  assert.equal(typingMetrics("", "abc", 0).accuracy, 100);
  assert.equal(typingMetrics("", "abc", 30, true).accuracy, 0);
  assert.equal(typingMetrics("élan", "élan", 30, true).accuracy, 100);
  assert.equal(typingMetrics("niño", "niño", 30, true).accuracy, 100);
});
