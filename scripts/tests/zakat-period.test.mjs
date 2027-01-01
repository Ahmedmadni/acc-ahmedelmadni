import assert from "node:assert/strict";
import test from "node:test";
import { zakat } from "../../src/lib/finance.ts";
import { zakatForPeriod } from "../../src/lib/tax/zakat-period.ts";
import { buildDeclarationExplanationPrompt } from "../../src/lib/tax/declaration-explanation.ts";

const estimate = (start, end, kind) => zakatForPeriod({ start, end, kind });
const near = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) < 1e-10, `${actual} != ${expected}`);

test("full Hijri years use 2.5% regardless of whether they span 354 or 355 days", () => {
  // Umm al-Qura years 1446 and 1447; the final day is inclusive.
  const year1446 = estimate("2024-07-07", "2025-06-25", "hijri");
  const year1447 = estimate("2025-06-26", "2026-06-15", "hijri");
  for (const result of [year1446, year1447]) {
    assert.ok(result.ok);
    assert.equal(result.rule, "15(1)");
    assert.equal(result.ratePct, 2.5);
  }
  assert.deepEqual([year1446.days, year1447.days].sort(), [354, 355]);
});

test("actual-day rules follow the general guideline across leap years and transitions", () => {
  for (const [start, end, days] of [
    ["2024-01-01", "2024-12-31", 366],
    ["2025-01-01", "2025-12-31", 365],
    ["2025-01-01", "2025-09-30", 273],
  ]) {
    const result = estimate(start, end, "other");
    assert.ok(result.ok);
    assert.equal(result.days, days);
    assert.equal(result.rule, "15(2)");
    near(result.ratePct, (2.5 / 354) * days);
    near(zakat(100_000, result.ratePct), (2500 / 354) * days);
  }
});

test("short opening and closing periods differ; the 354th day is not exempt", () => {
  const opening = estimate("2025-01-01", "2025-09-27", "opening");
  assert.ok(opening.ok);
  assert.equal(opening.days, 270);
  assert.equal(opening.rule, "15(2), 15(3)");
  near(opening.ratePct, (2.5 / 354) * 270);
  assert.deepEqual(estimate("2025-01-01", "2025-12-19", "closing"), {
    ok: true,
    days: 353,
    ratePct: 0,
    basis: "shortClosing",
    rule: "15(4)",
  });
  const boundary = estimate("2025-01-01", "2025-12-20", "closing");
  assert.ok(boundary.ok);
  assert.equal(boundary.days, 354);
  assert.equal(boundary.ratePct, 2.5);
  assert.equal(boundary.rule, "15(2)");
  assert.equal(estimate("2025-05-01", "2025-05-01", "closing").days, 1);
});

test("missing inputs, impossible dates, reversed range, and out-of-scope periods have no estimate", () => {
  assert.deepEqual(estimate("", "2025-12-31", "other"), { ok: false, reason: "missing" });
  assert.deepEqual(estimate("2025-01-01", "2025-12-31", ""), { ok: false, reason: "missing" });
  assert.deepEqual(estimate("2025-01-01", "2025-12-31", "unknown"), {
    ok: false,
    reason: "invalid",
  });
  assert.deepEqual(estimate("2025-02-29", "2025-03-01", "other"), { ok: false, reason: "invalid" });
  assert.deepEqual(estimate("2025-03-10", "2025-03-09", "other"), { ok: false, reason: "invalid" });
  assert.deepEqual(estimate("2025-01-01", "2025-12-31", "hijri"), {
    ok: false,
    reason: "hijriLength",
  });
  assert.deepEqual(estimate("2025-01-01", "2030-12-31", "other"), {
    ok: false,
    reason: "unsupportedLength",
  });
  assert.deepEqual(estimate("2023-12-31", "2024-12-30", "other"), { ok: false, reason: "earlier" });
});

test("Zakat explanation carries the selected period rate without asserting a fixed 2.5%", () => {
  const year = estimate("2024-01-01", "2024-12-31", "other");
  const closing = estimate("2025-01-01", "2025-12-19", "closing");
  assert.ok(year.ok && closing.ok);
  for (const lang of ["ar", "en"]) {
    for (const { days, ratePct } of [year, closing]) {
      const prompt = buildDeclarationExplanationPrompt({
        type: "zakat",
        lang,
        input_data: {},
        result_data: { zakat_period_days: days, zakat_rate_pct: ratePct },
      });
      assert.doesNotMatch(prompt, /2\.5%/);
      assert.ok(prompt.includes(`"zakat_period_days": ${days}`));
      assert.ok(prompt.includes(`"zakat_rate_pct": ${ratePct}`));
    }
  }
});

test("VAT explanations keep their existing subject and do not pick up the Zakat prompt", () => {
  const prompt = buildDeclarationExplanationPrompt({ type: "vat", lang: "en", input_data: {}, result_data: {} });
  assert.ok(prompt.startsWith("Subject: Saudi VAT return (15%)\nInputs:\n"));
  assert.doesNotMatch(prompt, /zakat_rate_pct/);
});
