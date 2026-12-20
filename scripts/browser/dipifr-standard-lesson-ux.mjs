import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use an isolated local preview");
const browser = await chromium.launch();
try {
  for (const width of [360, 390]) {
    for (const [slug, practice] of [
      ["ias-16", "ias16-initial-cost-practice"],
      ["ias-23", "ias23-capitalisation-practice"],
    ]) {
      const page = await browser.newPage({ viewport: { width, height: 800 } });
      await page.goto(new URL(`/library/standards/${slug}`, origin).href, { waitUntil: "networkidle" });
      const start = page.locator("#dipifr-lesson-start");
      for (const lang of ["ar", "en"]) {
        if (await start.getAttribute("lang") !== lang) {
          await page.getByRole("button", { name: lang === "ar" ? "التبديل إلى العربية" : "Switch to English", exact: true }).click();
        }
        await page.locator(`#dipifr-lesson-start[lang="${lang}"]`).waitFor();
        assert.equal(await start.getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
        const ids = ["dipifr-lesson-start", "expanded-study", practice, "pitfalls", "dipifr-lesson-review", "dipifr-glossary"];
        assert.equal(await page.evaluate(ids => ids.every((id, index) => {
          const at = document.getElementById(id);
          return at && (!index || (document.getElementById(ids[index - 1])?.compareDocumentPosition(at) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0);
        }), ids), true, "Study, attempt, then review and glossary");
        assert.equal(await start.locator("#dipifr-decision-map + ol > li").count(), 4);
        await start.getByRole("navigation", { name: lang === "ar" ? "خطوات الدرس" : "Lesson steps", exact: true }).locator(`a[href="#${practice}"]`).click();
        await page.waitForURL(`**#${practice}`);
        const card = page.locator("#dipifr-lesson-review details").first();
        assert.equal(await card.locator("p").isVisible(), false);
        await card.locator("summary").focus();
        await page.keyboard.press("Enter");
        await card.locator("p").waitFor();
        await page.keyboard.press("Enter");
        assert.equal(await card.locator("p").isVisible(), false);
        await page.locator("#dipifr-lesson-review a[href='#dipifr-glossary']").click();
        await page.waitForURL("**#dipifr-glossary");
        const legacyTerms = page.locator("#dipifr-glossary [id^='dipifr-term-']");
        assert.equal(await legacyTerms.count() > 0, true);
        assert.equal(await page.locator("#dipifr-glossary dd").count(), 0, "Do not duplicate canonical definitions");
        const legacyId = await legacyTerms.first().getAttribute("id");
        assert.equal(await legacyTerms.first().locator("a").getAttribute("href"),
          `/library/glossary?standard=${slug}#glossary-${legacyId.replace("dipifr-term-", "")}`);
        assert.equal(await page.locator("#dipifr-lesson-review dl > div").count(), 3, "Three usable quick-sheet rules");
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
      }
      await page.close();
    }
  }
} finally {
  await browser.close();
}
