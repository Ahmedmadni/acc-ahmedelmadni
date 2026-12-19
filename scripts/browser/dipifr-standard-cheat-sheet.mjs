import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use a local preview");
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [360, 390, 1024]) {
    for (const [slug, amount] of [["ias-16", "100,000"], ["ias-23", "16,000"]]) {
      const page = await browser.newPage({ viewport: { width, height: 820 } });
      await page.goto(new URL(`/library/standards/${slug}`, origin).href, { waitUntil: "networkidle" });
      const sheet = page.locator("#dipifr-standard-cheat-sheet");
      await sheet.waitFor();
      for (const lang of ["ar", "en"]) {
        if ((await sheet.getAttribute("lang")) !== lang) {
          await page.getByRole("button", { name: lang === "ar" ? "التبديل إلى العربية" : "Switch to English", exact: true }).click();
        }
        await page.locator(`#dipifr-standard-cheat-sheet[lang="${lang}"]`).waitFor();
        assert.equal(await sheet.getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
        assert.equal(await sheet.locator("table").isVisible(), width >= 768);
        if (width < 768) assert.equal(await sheet.locator("dl:visible").count(), 3);
        else assert.equal(await sheet.locator("tbody tr:visible").count(), 3);
        assert.deepEqual(await sheet.locator("h3").evaluateAll(headings => headings.map(item => item.id)),
          ["dipifr-cheat-rules", "dipifr-cheat-comparison", "dipifr-cheat-example", "dipifr-cheat-takeaways"]);
        assert.equal(await page.evaluate(() => Boolean(document.getElementById("dipifr-standard-cheat-sheet")
          ?.compareDocumentPosition(document.getElementById("dipifr-lesson-start")) & Node.DOCUMENT_POSITION_FOLLOWING)), true);
        const summary = sheet.locator("summary");
        const answer = sheet.locator("details > p");
        assert.equal(await answer.isVisible(), false);
        await summary.focus();
        await page.keyboard.press("Enter");
        await answer.waitFor();
        assert.ok((await answer.innerText()).includes(amount));
        await page.keyboard.press("Enter");
        assert.equal(await answer.isVisible(), false);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
      }
      await page.close();
    }
  }
} finally {
  await browser.close();
}
