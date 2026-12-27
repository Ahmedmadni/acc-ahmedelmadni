import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname));
const output = path.resolve("artifacts/ias37-40-cheat-sheet");
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : {}),
});
const evidence = [];
try {
  for (const width of [360, 390, 1440]) {
    for (const [slug, amount, newSheet] of [
      ["ias-16", "100,000", false],
      ["ias-23", "16,000", false],
      ["ias-37", "25,000", true],
      ["ias-40", "120,000", true],
    ]) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      await context.route("**/*", route => new URL(route.request().url()).origin === origin.origin ? route.continue() : route.abort());
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      try {
        await page.goto(new URL(`/library/standards/${slug}`, origin).href, { waitUntil: "networkidle", timeout: 90000 });
        const sheet = page.locator("#dipifr-standard-cheat-sheet");
        await sheet.waitFor({ timeout: 60_000 });
        for (const lang of ["en", "ar"]) {
          if ((await sheet.getAttribute("lang")) !== lang) {
            await page.getByRole("button", { name: lang === "ar" ? "التبديل إلى العربية" : "Switch to English", exact: true }).click();
            await page.locator(`#dipifr-standard-cheat-sheet[lang="${lang}"]`).waitFor();
          }
          assert.equal(await sheet.count(), 1);
          assert.equal(await sheet.getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
          assert.deepEqual(await sheet.locator("h3").evaluateAll(headings => headings.map(item => item.id)),
            ["dipifr-cheat-rules", "dipifr-cheat-comparison", "dipifr-cheat-example", "dipifr-cheat-takeaways"]);
          assert.equal(await sheet.locator("table").isVisible(), width >= 768);
          assert.equal(await sheet.locator(width >= 768 ? "tbody tr:visible" : "dl:visible").count(), 3);
          const nextId = newSheet ? "#summary" : "#dipifr-lesson-start";
          assert.ok(await page.evaluate(id => Boolean(document.querySelector("#dipifr-standard-cheat-sheet").compareDocumentPosition(document.querySelector(id)) & Node.DOCUMENT_POSITION_FOLLOWING), nextId));
          assert.ok(await sheet.locator("a[href^='#']").evaluateAll(links => links.every(link => Boolean(document.querySelector(link.getAttribute("href"))))));
          if (newSheet) {
            assert.equal(await page.locator("[data-ias16-study-notes-download], [data-ias23-study-notes-download]").count(), 0, "Do not invent study-note downloads");
            assert.equal(await page.locator("#standard-guide a[href='#dipifr-standard-cheat-sheet']").count(), 1);
            const jump = page.locator("[data-study-jump='dipifr-standard-cheat-sheet']");
            await jump.click();
            assert.equal(await page.evaluate(() => document.activeElement?.id), "dipifr-standard-cheat-sheet");
          }
          const summary = sheet.locator("summary");
          const answer = sheet.locator("details > p");
          assert.equal(await answer.isVisible(), false);
          await summary.focus();
          await page.keyboard.press("Enter");
          await answer.waitFor();
          assert.ok((await answer.innerText()).includes(amount));
          await page.keyboard.press("Enter");
          assert.equal(await answer.isVisible(), false);
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
          assert.deepEqual(errors, []);
          evidence.push({ slug, width, lang, amount, rows: 3, answerRevealedAndClosed: true, overflow: 0 });
          if (newSheet) {
            await sheet.scrollIntoViewIfNeeded();
            await page.screenshot({ path: path.join(output, `${slug}-${width}-${lang}.png`) });
          }
        }
      } finally {
        await context.close();
      }
    }
  }
} finally {
  await fs.writeFile(path.join(output, "results.json"), JSON.stringify(evidence, null, 2));
  await browser.close();
}
assert.equal(evidence.length, 24);
console.log("24/24 real browser checks passed: IAS 37/40 + IAS 16/23 controls, in Arabic/English at 360/390/1440");
