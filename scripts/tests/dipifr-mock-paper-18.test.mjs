import assert from "node:assert/strict";
import { test } from "node:test";
import { paper18 } from "../../src/data/dipifr-mock-paper-18.ts";
import { paper18Solutions } from "../../src/data/dipifr-mock-solution-18.ts";

const sum = (values) => values.reduce((total, value) => total + value, 0);
const num = (value) => Number(value.replaceAll(",", "").replace("—", "0"));
const solution = (question, part) =>
  paper18Solutions
    .find((item) => item.questionId === question)
    .parts.find((item) => item.partId === part);
const bothLanguagesContain = (part, ...amounts) => {
  for (const amount of amounts) {
    for (const language of ["ar", "en"]) {
      assert.ok(
        part.show.some((row) => row[language].includes(amount)),
        `${part.partId}: missing displayed ${amount} in ${language}`,
      );
    }
  }
};

test("Mock 18 has independently checkable 100 marks and original scope", () => {
  assert.equal(paper18.durationMinutes, 195);
  assert.equal(paper18.questions.length, 4);
  assert.equal(paper18.questions[0].exhibits.length, 5);
  assert.equal(paper18.questions[0].parts.length, 1);
  assert.equal(sum(paper18.questions.flatMap((q) => q.parts.map((p) => p.marks))), 100);
  const ids = new Set();
  for (const question of paper18.questions) {
    assert.equal(sum(question.parts.map((part) => part.marks)), 25);
    for (const part of question.parts) {
      const answer = solution(question.id, part.id);
      assert.equal(sum(answer.marking.map((item) => item.marks)), part.marks);
      assert.ok(answer.show.every((row) => row.ar.trim() && row.en.trim()));
      assert.ok(answer.explain.every((row) => row.ar.trim() && row.en.trim()));
      for (const criterion of answer.marking) {
        assert.ok(criterion.text.ar.trim() && criterion.text.en.trim());
        assert.ok(!ids.has(criterion.id));
        ids.add(criterion.id);
      }
    }
  }
});

test("Q1 consolidates displayed inputs, equity-accounted gains and goods in transit", () => {
  const inputs = Object.fromEntries(
    paper18.questions[0].exhibits[1].table.rows.map(([label, parent, sub]) => [
      label,
      [num(parent), num(sub)],
    ]),
  );
  const each = (label) => sum(inputs[label]);
  const acq = inputs["Ordinary share capital"][1] + 1000 + 400;
  const nciAcq = acq * 0.2;
  const goodwill = inputs["Investment in Reed"][0] + nciAcq - acq;
  const closingUplift = 400 - 400 / 4;
  const postAcq = inputs["Retained earnings"][1] - 1000 - 400 / 4;
  const nci = nciAcq + postAcq * 0.2;
  const associateAcq = 2500 + 900 + 200;
  const embeddedGoodwill = inputs["Investment in Woven"][0] - associateAcq * 0.3;
  const adjustedShare = (300 - ((200 / 5) * 6) / 12) * 0.3;
  const dividend = 60 * 0.3;
  const downstreamGain = 100 * 0.3;
  const associate = inputs["Investment in Woven"][0] + adjustedShare - dividend - downstreamGain;
  const transitProfit = 160 - 120;
  const retained =
    inputs["Retained earnings"][0] +
    postAcq * 0.8 +
    adjustedShare -
    dividend -
    downstreamGain -
    transitProfit;
  const expected = {
    "Property, plant and equipment": each("Property, plant and equipment") + closingUplift,
    Goodwill: goodwill,
    "Investment in associate": associate,
    Inventories: each("Inventories") + 160 - transitProfit,
    Receivables: each("Trade and other receivables") - 160,
    Cash: each("Cash"),
    "Parent share capital": inputs["Ordinary share capital"][0],
    "Retained earnings": retained,
    "Non-controlling interests": nci,
    "Non-current borrowings": each("Non-current borrowings"),
    "Current payables": each("Current trade and other payables") + 160 - 160,
  };
  const ncAssets = expected["Property, plant and equipment"] + goodwill + associate;
  const cAssets = expected.Inventories + expected.Receivables + expected.Cash;
  const assets = ncAssets + cAssets;
  const equity = expected["Parent share capital"] + retained + nci;
  const liabilities = expected["Non-current borrowings"] + expected["Current payables"];
  assert.equal(assets, 22776);
  assert.equal(equity, 14476);
  assert.equal(liabilities, 8300);
  assert.equal(assets - equity - liabilities, 0);
  assert.equal(embeddedGoodwill, 120);
  assert.equal(adjustedShare, 84);
  assert.equal(associate, 1236);
  assert.equal(goodwill, 880);
  assert.equal(nci, 760);
  assert.equal(retained, 7716);
  Object.assign(expected, {
    "Total non-current assets": ncAssets,
    "Total current assets": cAssets,
    "Total assets": assets,
    "Total equity": equity,
    "Total liabilities": liabilities,
    "Total equity and liabilities": equity + liabilities,
  });
  const displayed = solution("q1", "q1a").tables[0].rows;
  assert.equal(displayed.length, Object.keys(expected).length);
  for (const [label, amount] of displayed) {
    for (const language of ["ar", "en"])
      assert.equal(num(amount[language]), expected[label.en], label.en);
  }
  bothLanguagesContain(solution("q1", "q1a"), "1,236", "22,776", "7,716", "760");
});

test("Q2 calculates equity FVOCI and individual functional-currency effects", () => {
  const opening = 480000 + 12000;
  const gain = 530000 - opening;
  const saleLoss = 530000 - 510000;
  assert.equal(opening, 492000);
  assert.equal(gain, 38000);
  assert.equal(saleLoss, 20000);
  assert.equal(gain - saleLoss, 18000);
  bothLanguagesContain(solution("q2", "q2a"), "492,000", "24,000", "38,000", "20,000", "18,000");
  assert.deepEqual(
    [400000, 80000, 120000].map((v) => v * 1.6),
    [640000, 128000, 192000],
  );
  const initial = 300000 * 1.5;
  const closing = 320000 * 1.7;
  assert.equal(initial, 450000);
  assert.equal(closing, 544000);
  assert.equal(closing - initial, 94000);
  assert.ok(Math.abs(300000 * (1.7 - 1.5) + (320000 - 300000) * 1.7 - 94000) < 0.001);
  bothLanguagesContain(
    solution("q2", "q2b"),
    "640,000",
    "128,000",
    "192,000",
    "450,000",
    "544,000",
    "94,000",
  );
});

test("Q3 verifies vesting schedule, reversal and accelerated cancellation", () => {
  const counts = [48, 45, 42];
  const cumulative = counts.map((employees, i) => (employees * 100 * 9 * (i + 1)) / 3);
  const charges = cumulative.map((value, i) => value - (cumulative[i - 1] ?? 0));
  assert.deepEqual(cumulative, [14400, 27000, 37800]);
  assert.deepEqual(charges, [14400, 12600, 10800]);
  const displayed = solution("q3", "q3a").tables[0].rows;
  assert.equal(displayed.length, 3);
  for (let i = 0; i < 3; i++) {
    for (const language of ["ar", "en"]) {
      assert.equal(num(displayed[i][1][language]), counts[i]);
      assert.equal(num(displayed[i][2][language]), cumulative[i]);
      assert.equal(num(displayed[i][3][language]), charges[i]);
    }
  }
  const second = (20 * 300 * 6) / 3;
  assert.equal(second, 12000);
  assert.equal(second - second, 0);
  const cancellationExpense = 30000 - 30000 / 3;
  assert.equal(cancellationExpense, 20000);
  assert.equal(cancellationExpense - 30000 / 3 / 2, 15000);
  bothLanguagesContain(solution("q3", "q3b"), "12,000");
  bothLanguagesContain(solution("q3", "q3c"), "5,000", "15,000", "20,000", "30,000");
});

test("Q4 verifies disposal, contingent recovery and intensity target", () => {
  const oldDepreciation = (600000 - 60000) / 9;
  const revised = (600000 - oldDepreciation * 3 - 24000) / 6;
  const dryerAnnual = 90000 / 5;
  const dryerHalf = dryerAnnual / 2;
  const dryerCarrying = 90000 - dryerAnnual * 3 - dryerHalf;
  assert.equal(revised, 66000);
  assert.equal(revised + dryerHalf, 75000);
  assert.equal(dryerCarrying, 27000);
  assert.equal(dryerCarrying - 22000, 5000);
  bothLanguagesContain(solution("q4", "q4a"), "66,000", "75,000", "27,000", "5,000");
  assert.equal(300000 - 220000, 80000);
  bothLanguagesContain(solution("q4", "q4b"), "300,000", "220,000", "80,000", "90,000");
  const baseline = (24000 * 1000) / 6000000;
  const current = (21600 * 1000) / 7200000;
  const proportion = (baseline - current) / baseline;
  const absolute = (24000 - 21600) / 24000;
  assert.equal(baseline, 4);
  assert.equal(current, 3);
  assert.equal(proportion, 0.25);
  assert.equal(absolute, 0.1);
  assert.equal(baseline * (1 - 0.4), 2.4);
  assert.equal(proportion / 0.4, 0.625);
  bothLanguagesContain(solution("q4", "q4c"), "25%", "10%", "2.4", "62.5%");
});
