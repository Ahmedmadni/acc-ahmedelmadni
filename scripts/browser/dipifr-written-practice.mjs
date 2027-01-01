import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use a local preview");
const only = process.env.DIPIFR_WRITTEN_STANDARD;
const cases = {
  "ias-23": { id: "ias23-written-exam", expected: ["48,000", "26,000", "20,000"], marks: "8", minutes: "15" },
  "ias-16": { id: "ias16-written-exam", expected: ["280,000", "13,000", "267,000"], marks: "8", minutes: "14:24" },
};
assert.ok(only && only in cases, "Set DIPIFR_WRITTEN_STANDARD to ias-16 or ias-23");
const spec = cases[only];
const latinNumber = text => text.replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) % 16)).replaceAll("٬", ",");
const b = await chromium.launch({ headless: true });
try {
  for (const width of [360, 390]) {
    for (const lang of ["ar", "en"]) {
      const page = await b.newPage({ viewport: { width, height: 850 }, locale: lang });
      await page.addInitScript(lang => localStorage.setItem("accounting-library-ifrs-language-v1", lang), lang);
      await page.goto(new URL(`/library/standards/${only}#${spec.id}`, origin).href, { waitUntil: "networkidle" });
      const root = page.locator(`#${spec.id}`);
      await page.locator(`#${spec.id}[lang="${lang}"]`).waitFor();
      assert.equal(await root.getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
      const prompt = await root.innerText();
      assert.ok(latinNumber(prompt).includes(spec.marks));
      assert.ok(latinNumber(prompt).includes(spec.minutes));
      const solution = root.locator("[data-written-model]");
      assert.ok(await solution.count(), "Use native details for keyboard-accessible reveal");
      const control = solution.locator("summary");
      assert.equal(await solution.evaluate(el => el.open), false, "Answer stays hidden while writing");
      assert.ok(spec.expected.every(value => !latinNumber(prompt).includes(value)), "No answers in the candidate-facing question");
      await control.press("Enter");
      assert.equal(await solution.evaluate(el => el.open), true);
      const model = latinNumber(await solution.innerText());
      for (const n of spec.expected) assert.ok(model.includes(n), "Model amount: " + n);
      const journal = solution.getByRole("table");
      assert.equal(await journal.count(), 1, "Journal entries rendered as a semantic table");
      const totals = [0, 0];
      for (const row of await journal.locator("tbody tr").all()) {
        const amounts = await row.getByRole("cell").allTextContents();
        assert.equal(amounts.length, 2);
        amounts.forEach((amount, i) => { totals[i] += Number(latinNumber(amount).replace(/[^0-9.]/g, "")); });
      }
      assert.ok(totals[0] > 0);
      assert.equal(totals[0], totals[1], "Debit equals credit");
      const rubric = solution.locator("[data-written-rubric]");
      const weights = await rubric.locator("li bdi").allTextContents();
      assert.equal(weights.reduce((total, weight) => total + Number(latinNumber(weight)), 0), Number(spec.marks));
      const outline = await control.evaluate(el => ({focus: el.matches(":focus-visible"), width: parseFloat(getComputedStyle(el).outlineWidth)}));
      assert.ok(outline.focus && outline.width >= 2, "Immediate keyboard focus is visible");
      assert.equal(await control.evaluate(el => getComputedStyle(el).textDecorationLine), "none");
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "No mobile horizontal overflow");
      await control.press("Enter");
      assert.equal(await solution.evaluate(el => el.open), false);
      await page.close();
      console.log(`PASS ${only} ${lang} ${width}px question, keyboard reveal, journal and rubric`);
    }
  }
} finally { await b.close(); }
