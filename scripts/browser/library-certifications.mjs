import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.env.IFRS_SMOKE_URL ?? "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname), "Use local preview");
const url = path => new URL(path, origin).href;
const browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : {}) });
try {
  for (const width of [360, 390, 1280]) {
    for (const lang of ["ar", "en"]) {
      const page = await browser.newPage({ viewport: { width, height: 800 } });
      await page.addInitScript(lang => { localStorage.setItem("global-lang", lang); }, lang);
      await page.goto(url("/library"), { waitUntil: "networkidle" });
      const tiles = page.locator("[data-library-tabs]");
      const newTab = tiles.locator('a[href="/library/certifications"]');
      assert.equal(await newTab.count(), 1);
      assert.equal(await tiles.locator('a[href="/library/cma"],a[href="/library/glossary"],a[href="/library/standards"]').count(), 0);
      for (const section of ["articles", "courses", "books", "templates"]) {
        assert.equal(await tiles.locator(`a[href="/library/${section}"]`).count(), 1);
      }

      await page.locator("[data-library-certifications-link]").press("Enter");
      await page.waitForURL("**/library/certifications");
      const hub = page.locator(`#library-certifications[lang="${lang}"][dir="${lang === "ar" ? "rtl" : "ltr"}"]`);
      await hub.waitFor();
      assert.equal(await hub.locator("h1").count(), 1);
      assert.equal(await newTab.getAttribute("aria-current"), "page");
      assert.ok(await hub.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      assert.equal(await hub.locator("[data-dipifr-library-link]").count(), 6);
      assert.equal(await hub.getByRole("heading", { name: lang === "ar" ? "فهرس المصطلحات" : "Terminology Index", exact: true }).count(), 1);
      assert.equal(await hub.getByText("مسرد المصطلحات", { exact: true }).count(), 0);
      assert.equal(await hub.locator('[data-dipifr-library-link="start"]').getAttribute("href"), "/library/standards#dipifr-start");
      assert.equal(await hub.locator('[data-dipifr-library-link="progress"]').getAttribute("href"), "/library/standards#dipifr-progress");
      assert.equal(await hub.locator('[data-dipifr-library-link="mock-exams"]').getAttribute("href"), "/library/dipifr-exams");
      await hub.locator('[data-dipifr-library-link="mock-exams"]').click();
      await page.waitForURL("**/library/dipifr-exams");
      await page.locator('[data-dipifr-catalog]').waitFor();
      assert.equal(await page.locator('[data-dipifr-model-card]').count(), 30);
      await page.goBack();
      await hub.locator('[data-dipifr-library-link="bank"]').click();
      await page.locator('[data-mock-standard-catalog]').waitFor();
      assert.equal(new URL(page.url()).hash, "#question-bank");
      for (const href of ["/library/standards", "/library/glossary", "/library/cma"]) {
        await page.goto(url(href), { waitUntil: "networkidle" });
        assert.equal(await newTab.getAttribute("aria-current"), "location");
        assert.equal(new URL(page.url()).pathname, href);
      }
      await page.goto(url("/library"), {waitUntil:"networkidle"});
      await page.locator("[data-past-exams-link]").click();
      await page.waitForSelector('[data-mock-source-select]');
      assert.equal(await page.locator('[data-mock-source-select]').inputValue(),"dipifr-acca-");
      await page.close();
    }
  }
} finally { await browser.close(); }
