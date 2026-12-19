import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use a local preview");
const browser = await chromium.launch({ headless: true });
async function verifyLayout(page, section, lang) {
  await section.waitFor();
  assert.equal(await section.getAttribute("lang"), lang);
  assert.equal(await section.getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
  assert.ok(await section.evaluate(el => el.scrollWidth <= el.clientWidth + 1), "Section does not overflow");
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Page does not overflow");
}
try {
  for (const width of [360, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    for (const lang of ["en", "ar"]) {
      await page.goto(new URL("/library/standards", origin).href, { waitUntil: "networkidle" });
      const intro = page.locator("#dipifr-start");
      await intro.waitFor();
      if (await intro.getAttribute("lang") !== lang) {
        await page.getByRole("button", { name: lang === "ar" ? "التبديل إلى العربية" : "Switch to English", exact: true }).click();
      }
      await page.locator(`#dipifr-start[lang="${lang}"]`).waitFor();
      await verifyLayout(page, intro, lang);
      assert.equal(await intro.locator('a[href*="accaglobal.com"]').count(), 3);
      assert.equal(await intro.locator("ol").nth(1).locator("li").count(), 4);
      for (const [code, expected] of [["16", "carrying-amount"], ["23", "qualifying-asset"]]) {
        if (code === "23") await page.goto(new URL("/library/standards", origin).href, { waitUntil: "networkidle" });
        const next = intro.getByRole("link", { name: "IAS " + code, exact: true });
        await next.focus();
        await page.keyboard.press("Enter");
        await page.waitForURL("**/library/standards/ias-" + code);
        const glossary = page.locator("#dipifr-glossary");
        await page.locator(`#dipifr-glossary[lang="${lang}"]`).waitFor();
        await verifyLayout(page, glossary, lang);
        assert.equal(await glossary.getByText(/draft pending independent review|مسودة بانتظار المراجعة المستقلة/i).count(), 0);
        assert.equal(await glossary.locator("dt").count(), code === "16" ? 22 : 19);
        assert.equal(await glossary.locator("dt bdi[lang=ar]").count(), code === "16" ? 22 : 19);
        assert.equal(await glossary.locator("dt bdi[lang=en]").count(), code === "16" ? 22 : 19);
        assert.equal(await glossary.locator('a[href^="https://www.ifrs.org/"]').count(), code === "16" ? 25 : 22);
        await glossary.locator("#dipifr-term-" + expected).waitFor();
        await glossary.locator(code === "16" ? "#dipifr-term-major-inspection" : "#dipifr-term-effective-interest").waitFor();
        const recall = glossary.locator("details");
        assert.equal(await recall.getAttribute("open"), null);
        await recall.locator("summary").focus();
        await page.keyboard.press("Enter");
        await glossary.locator("details[open] p").waitFor();
      }
      await page.goto(new URL("/library/standards/ias-2", origin).href);
      await page.locator("#standard-guide").waitFor();
      assert.equal(await page.locator("#dipifr-glossary").count(), 0);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
