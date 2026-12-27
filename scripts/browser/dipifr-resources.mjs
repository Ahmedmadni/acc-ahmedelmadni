import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use a local preview");
const url = path => new URL(path, origin).href;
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
    await page.goto(url("/library"), { waitUntil: "networkidle" });
    const certifications = page.locator("[data-library-certifications-link]");
    await certifications.press("Enter");
    await page.waitForURL("**/library/certifications");
    const libraryEntry = page.locator("#dipifr-library-entry");
    await libraryEntry.waitFor();
    assert.ok(await libraryEntry.evaluate(el => el.scrollWidth <= el.clientWidth + 1), "The main library entry does not overflow");
    const expectedRoutes = {
      start: "/library/standards#dipifr-start",
      standards: "/library/standards",
      glossary: "/library/glossary",
      progress: "/library/standards#dipifr-progress",
    };
    for (const [id, href] of Object.entries(expectedRoutes)) {
      assert.equal(await libraryEntry.locator(`[data-dipifr-library-link="${id}"]`).getAttribute("href"), href);
    }
    await libraryEntry.locator('[data-dipifr-library-link="standards"]').press("Enter");
    await page.waitForURL("**/library/standards");
    for (const lang of ["ar", "en"]) {
      await page.goto(url("/library/standards"), { waitUntil: "networkidle" });
      const intro = page.locator("#dipifr-start");
      await intro.waitFor();
      if (lang === "ar") {
        assert.equal(await intro.getAttribute("lang"), "ar", "A fresh standards context defaults to Arabic");
      } else {
        await page.getByRole("button", { name: "Switch to English", exact: true }).click();
      }
      await page.locator(`#dipifr-start[lang="${lang}"]`).waitFor();
      await verifyLayout(page, intro, lang);
      const title = page.locator("h1#dipifr-library-title");
      const board = page.locator("[data-dipifr-entry-board]");
      await title.waitFor();
      assert.equal(await page.locator("h1").count(), 1, "The main library title is unambiguous");
      assert.equal(await board.locator("article > h2").count(), 3);
      const kickoff = page.getByRole("link", { name: lang === "ar" ? "ابدأ مسار DipIFR" : "Start the DipIFR path", exact: true });
      const kickoffBox = await kickoff.boundingBox();
      assert.ok(kickoffBox && kickoffBox.y < 800, "The first path action is in the initial mobile viewport");
      assert.ok(await board.evaluate(el => el.scrollWidth <= el.clientWidth + 1), "The entry cards do not overflow");
      assert.equal(await intro.locator('a[href*="accaglobal.com"]').count(), 3);
      assert.equal(await intro.locator("ol").nth(1).locator("li").count(), 4);
      for (const [code, total, expected] of [["16", 22, "carrying-amount"], ["23", 19, "qualifying-asset"]]) {
        if (code === "23") await page.goto(url("/library/standards"), { waitUntil: "networkidle" });
        const next = intro.getByRole("link", { name: "IAS " + code, exact: true });
        await next.press("Enter");
        await page.waitForURL("**/library/standards/ias-" + code);
        await page.locator("#dipifr-glossary").waitFor();
        await page.locator("#dipifr-term-" + expected).waitFor();
        await page.goto(url("/library/glossary?standard=ias-" + code), { waitUntil: "networkidle" });
        const glossary = page.locator('section[aria-labelledby="library-glossary-title"]');
        await verifyLayout(page, glossary, lang);
        assert.equal(await glossary.locator("[data-glossary-count]").getAttribute("data-glossary-count"), String(total));
        assert.equal(await glossary.locator("li > h2 bdi[lang=ar]").count(), total);
        assert.equal(await glossary.locator("li > h2 bdi[lang=en]").count(), total);
        assert.ok(await glossary.locator('a[href^="https://www.ifrs.org/"]').count() >= total);
        assert.equal(await glossary.getByText(/draft pending independent review|مسودة بانتظار المراجعة المستقلة/i).count(), 0);
        const term = glossary.locator("#glossary-" + expected);
        await term.waitFor();
        assert.equal(await term.locator("p[lang=ar][dir=rtl]").count(), 1);
        assert.equal(await term.locator("p[lang=en][dir=ltr]").count(), 1);
        const crossRef = code === "16" ? "ifrs-13-fair-value-measurement" : "ifrs-9-financial-instruments";
        assert.ok(await glossary.locator(`a[href*="${crossRef}"]`).count() >= 1);
        const backlink = term.locator(`a[href$="#dipifr-term-${expected}"]`);
        await backlink.press("Enter");
        await page.waitForURL(address => address.hash === "#dipifr-term-" + expected);
        await page.locator("#dipifr-term-" + expected).waitFor();
        const recall = page.locator("#dipifr-glossary details");
        if (await recall.count()) {
          assert.equal(await recall.getAttribute("open"), null);
          await recall.locator("summary").press("Enter");
          await recall.locator("p").waitFor();
        }
      }
      await page.goto(url("/library/glossary"), { waitUntil: "networkidle" });
      const query = page.locator("#dipifr-glossary-query");
      const filter = page.locator("#dipifr-glossary-standard");
      await page.locator('[data-glossary-count="317"]').waitFor();
      await query.fill("إِهْلَاك");
      await page.waitForURL(address => address.searchParams.get("q") === "إِهْلَاك");
      await page.locator("#glossary-depreciation").waitFor();
      const marked = await page.locator("[data-glossary-count]").getAttribute("data-glossary-count");
      await query.fill("اهلاك");
      await page.waitForURL(address => address.searchParams.get("q") === "اهلاك");
      assert.equal(await page.locator("[data-glossary-count]").getAttribute("data-glossary-count"), marked);
      await query.fill("depreciation");
      await page.waitForURL(address => address.searchParams.get("q") === "depreciation");
      await page.locator("#glossary-depreciation").waitFor();
      await filter.selectOption("ias-23");
      await page.waitForURL(address => address.searchParams.get("standard") === "ias-23");
      await page.locator('[data-glossary-count="0"]').waitFor();
      const reset = page.getByRole("button", { name: lang === "ar" ? "إعادة ضبط البحث والتصفية" : "Reset search and filter", exact: true });
      await reset.press("Enter");
      await page.locator('[data-glossary-count="317"]').waitFor();
      assert.equal(await filter.inputValue(), "");
      assert.equal(await query.inputValue(), "");
      assert.equal(await query.evaluate(el => document.activeElement === el), true);
      await page.goto(url("/library/standards/ias-2"));
      await page.locator("#standard-guide").waitFor();
      assert.equal(await page.locator("#dipifr-glossary").count(), 0, "Unconverted standards do not acquire empty glossary anchors");
    }
    await page.close();
  }
} finally {
  await browser.close();
}
