import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname));
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [360, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    await page.goto(new URL("/library/standards/ias-16", origin).href, { waitUntil: "networkidle" });
    for (const [lang, title] of [["ar", "فهرس المصطلحات"], ["en", "Terminology Index"]]) {
      if ((await page.locator("#dipifr-lesson-start").getAttribute("lang")) !== lang) {
        await page.getByRole("button", { name: lang === "ar" ? "التبديل إلى العربية" : "Switch to English", exact: true }).click();
      }
      for (const [slug, expected] of [
        ["ias-16", ["scope", "accounting", "ias16-initial-cost-practice", "expanded-study", "ias16-lifecycle-practice", "accounting", "ias16-lifecycle-practice", "presentation", "dipifr-lesson-review"]],
        ["ias-23", ["scope", "expanded-study", "ias23-capitalisation-practice", "presentation", "ias16-ias23-capstone", "questions", "dipifr-glossary"]],
      ]) {
        await page.goto(new URL(`/library/standards/${slug}`, origin).href, { waitUntil: "networkidle" });
        await page.locator(`#dipifr-lesson-start[lang="${lang}"]`).waitFor();
        const path = page.getByRole("navigation", { name: lang === "ar" ? "تسلسل مذاكرة المعيار" : "Standard study sequence" });
        assert.deepEqual(await path.locator("a").evaluateAll(links => links.map(link => link.hash.slice(1))), expected);
        assert.equal(await page.evaluate(ids => ids.every(id => document.getElementById(id)), expected), true, "All course links have live anchors");
        const index = page.locator("#dipifr-glossary");
        await index.getByRole("heading", { name: title, exact: true }).waitFor();
        await index.locator(`a[href="/library/glossary?standard=${slug}"]`).click();
        await page.getByRole("heading", { level: 1, name: lang === "ar" ? title : "IFRS & IAS Terminology Index", exact: true }).waitFor();
        assert.equal(new URL(page.url()).searchParams.get("standard"), slug);
        assert.ok(await page.locator("[data-glossary-count]").getAttribute("data-glossary-count") > 0);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
      }
      await page.goto(new URL("/library/standards/ias-16", origin).href, { waitUntil: "networkidle" });
    }
    await page.close();
  }
} finally {
  await browser.close();
}
