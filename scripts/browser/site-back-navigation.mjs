import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const base = process.env.SITE_BACK_SMOKE_URL || "http://127.0.0.1:4173";
const out = path.resolve(process.env.SITE_BACK_SMOKE_ARTIFACTS || "artifacts/site-back-navigation");
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ headless: true });
const results = [];
const pathname = (page) => new URL(page.url()).pathname.replace(/\/+$/, "") || "/";
const back = (page) => page.locator("[data-site-back]");
async function waitForPath(page, expected) {
  try {
    await page.waitForURL((url) => (url.pathname.replace(/\/+$/, "") || "/") === expected, { waitUntil: "domcontentloaded", timeout: 45000 });
  } catch (error) {
    console.error("Navigation mismatch", { expected, actual: page.url(), history: await page.evaluate(() => ({ index: history.state?.__TSR_index, sameOriginEntries: window.navigation?.entries().map((entry) => ({ index: entry.index, url: entry.url })), navigationCanGoBack: window.navigation?.canGoBack })) });
    await page.screenshot({ path: path.join(out, "navigation-failure.png") }).catch(() => {});
    throw error;
  }
  assert.equal(pathname(page), expected);
}
async function assertBack(page, lang, width) {
  const control = back(page);
  await control.waitFor({ state: "visible" });
  await page.waitForFunction((expected) => {
    const button = document.querySelector("[data-site-back]");
    return document.querySelectorAll("[data-site-back]").length === 1 && button && !button.disabled && button.getAttribute("lang") === expected && button.getAttribute("aria-label") === (expected === "ar" ? "رجوع" : "Back") && button.getAttribute("dir") === (expected === "ar" ? "rtl" : "ltr");
  }, lang);
  assert.equal(await control.count(), 1);
  assert.equal(await control.getAttribute("aria-label"), lang === "ar" ? "رجوع" : "Back");
  assert.equal(await control.getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
  assert.equal(await control.locator("[data-site-back-arrow]").getAttribute("data-site-back-arrow"), lang === "ar" ? "right" : "left");
  await control.scrollIntoViewIfNeeded();
  const placement = await control.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom, height: rect.height, position: style.position, hit: hit === el || el.contains(hit), occupiedBy: hit && { tag: hit.tagName, classes: hit.getAttribute("class"), label: hit.closest("button")?.getAttribute("aria-label") } };
  });
  assert.equal(await control.evaluate(el => !!el.closest("header")), true);
  assert.ok(placement.height >= 44 && placement.left >= -1 && placement.right <= width + 1 && placement.top >= -1 && placement.bottom <= 840 + 1, JSON.stringify({url:page.url(),width,lang,placement}));
  if (!placement.hit) {
    console.error("Back button overlap", { url: page.url(), width, lang, placement });
    await page.screenshot({ path: path.join(out, "overlap-failure.png") });
  }
  assert.equal(placement.hit, true, "Back button must not be covered by other fixed controls");
}
async function contextFor(width, lang, withoutNavigationApi = false) {
  const context = await browser.newContext({ viewport: { width, height: 840 }, deviceScaleFactor: 1 });
  await context.addInitScript(({ lang, withoutNavigationApi }) => {
    try {
      localStorage.setItem("global-lang", lang);
      localStorage.setItem("accounting-library-ifrs-language-v1", lang);
      localStorage.setItem("accounting-library-cma-language-v1", lang);
      // The seasonal VAT popup (Jan/Apr/Jul/Oct) is modal and would cover the home page.
      sessionStorage.setItem("vat_banner_dismissed", "1");
    } catch {}
    if (withoutNavigationApi) Object.defineProperty(window, "navigation", { value: undefined, configurable: true });
  }, { lang, withoutNavigationApi });
  return context;
}
async function checkDirect(width, lang, from, to) {
  console.log("Direct fallback case", { width, lang, from, to });
  const context = await contextFor(width, lang);
  try {
    const page = await context.newPage();
    await page.goto(base + from, { waitUntil: "domcontentloaded" });
    await assertBack(page, from === "/library/dipifr-exams" ? "ar" : lang, width);
    await back(page).click();
    await waitForPath(page, to);
    await assertBack(page, lang, width);
    results.push({ scenario: "direct fallback", width, lang, from, to, passed: true });
  } finally { await context.close(); }
}
try {
  for (const [width, lang] of [[360, "ar"], [390, "en"], [1440, "ar"], [1440, "en"]]) {
    const context = await contextFor(width, lang);
    try {
      const page = await context.newPage();
      const detail = "/library/standards/ias-16", index = "/library/standards";
      await page.goto(base + detail, { waitUntil: "domcontentloaded" });
      await assertBack(page, lang, width);
      await page.screenshot({ path: path.join(out, `standard-${width}-${lang}.png`) });
      // Direct entry without in-site history uses a replace, not another push.
      await back(page).click();
      await waitForPath(page, index);
      await assertBack(page, lang, width);
      // Scoped study-language toggles must change Back immediately without changing the global language.
      if (width === 360 && lang === "ar") {
        await page.getByRole("button", { name: "Switch to English", exact: true }).click();
        await assertBack(page, "en", width);
        assert.equal(await page.evaluate(() => localStorage.getItem("global-lang")), "ar");
        await page.getByRole("button", { name: "التبديل إلى العربية", exact: true }).click();
        await assertBack(page, "ar", width);
        results.push({ scenario: "scoped study language toggle", passed: true });
      }
      await page.evaluate(() => { window.__siteBackTestMarker = "same-document"; });
      const link = page.locator('[data-dipifr-standard-code="IAS 16"] a[aria-label]').first();
      await link.waitFor();
      await link.click();
      await waitForPath(page, detail);
      assert.equal(await page.evaluate(() => window.__siteBackTestMarker), "same-document", "must use legitimate client-side navigation");
      await assertBack(page, lang, width);
      await back(page).click();
      await waitForPath(page, index);
      // The browser forward stack remains valid after the in-site Back button.
      await page.goForward({ waitUntil: "domcontentloaded" });
      await waitForPath(page, detail);
      await page.reload({ waitUntil: "domcontentloaded" });
      await assertBack(page, lang, width);
      await back(page).click();
      await waitForPath(page, index);
      await assertBack(page, lang, width);
      // Continue through safe fallback, not bounce back to the same child.
      await back(page).click();
      await waitForPath(page, "/library");
      await assertBack(page, lang, width);
      await back(page).click();
      await waitForPath(page, "/");
      await assertBack(page, lang, width);
      results.push({ scenario: "direct visit, SPA back, browser forward, reload, fallback chain", width, lang, passed: true });
    } finally { await context.close(); }
  }
  for (const [width, lang] of [[390, "ar"], [1440, "en"]]) {
    const context = await contextFor(width, lang);
    try {
      const page = await context.newPage();
      await page.goto(base + "/", { waitUntil: "domcontentloaded" });
      await assertBack(page, lang, width);
      assert.equal(await back(page).getAttribute("data-site-back-action"), "home-top");
      // The site globally uses smooth scrolling; make the starting offset
      // immediate and measurable before exercising the home-top action.
      await page.evaluate(() => window.scrollTo({top:700, left:0, behavior:"instant"}));
      await page.waitForFunction(() => window.scrollY >= 100);
      // Use the real control without auto-scrolling the page during the test.
      await back(page).evaluate(button => button.click());
      await page.waitForFunction(() => window.scrollY <= 1);
      assert.equal(pathname(page), "/");
      await assertBack(page, lang, width);
      await page.goto(base + "/about", { waitUntil: "domcontentloaded" });
      await page.goto(base + "/", { waitUntil: "domcontentloaded" });
      await assertBack(page, lang, width);
      await back(page).click();
      await waitForPath(page, "/about");
      results.push({ scenario: "homepage direct top and real previous page", width, lang, passed: true });
    } finally { await context.close(); }
  }
  // A prior different origin must never be visited by the custom button.
  for (const withoutNavigationApi of [false, true]) {
    const context = await contextFor(390, "ar", withoutNavigationApi);
    try {
      const page = await context.newPage();
      const outside = "http://127.0.0.1:4199/foreign";
      await page.route(outside, (route) => route.fulfill({ contentType: "text/html", body: '<a href="' + base + '/library/standards/ias-16">Enter site</a>' }));
      await page.goto(outside);
      await page.getByRole("link", { name: "Enter site" }).click();
      await waitForPath(page, "/library/standards/ias-16");
      await assertBack(page, "ar", 390);
      if (withoutNavigationApi) assert.equal(await page.evaluate(() => typeof window.navigation), "undefined");
      await back(page).click();
      await waitForPath(page, "/library/standards");
      assert.equal(new URL(page.url()).origin, new URL(base).origin);
      // Verify the TanStack fallback still handles internal SPA history.
      if (withoutNavigationApi) {
        await page.locator('[data-dipifr-standard-code="IAS 16"] a[aria-label]').first().click();
        await waitForPath(page, "/library/standards/ias-16");
        await assertBack(page, "ar", 390);
        await back(page).click();
        await waitForPath(page, "/library/standards");
      }
      results.push({ scenario: "external entry does not navigate outside site", withoutNavigationApi, passed: true });
    } finally { await context.close(); }
  }
  for (const [from, to] of [["/library/books", "/library"], ["/library/dipifr-exams", "/library/certifications"], ["/tools/vat", "/tools"], ["/about", "/"], ["/knowledge/bookmarks", "/library/articles"]]) {
    await checkDirect(390, "ar", from, to);
    await checkDirect(1440, "en", from, to);
  }
  for (const width of [390, 1440]) {
    const context = await contextFor(width, "ar");
    try {
      const page = await context.newPage();
      await page.goto(base + "/library/dipifr-exams", { waitUntil: "domcontentloaded" });
      await assertBack(page, "ar", width);
      await page.locator('[data-mock-choose="1"]').click();
      await page.locator('[data-mock-start]').click();
      await page.locator('[data-mock-attempt]').waitFor();
      await assertBack(page, "ar", width);
      await page.locator('[data-mock-flag]').click();
      await back(page).click();
      await waitForPath(page, "/library/certifications");
      await page.goto(base + "/library/dipifr-exams", { waitUntil: "domcontentloaded" });
      await page.locator('[data-mock-resume]').click();
      await page.locator('[data-mock-attempt]').waitFor();
      assert.equal(await page.locator('[data-mock-flag]').getAttribute('aria-pressed'), 'true');
      await assertBack(page, "ar", width);
      results.push({ scenario: "active exam Back preserves resumable attempt", width, passed: true });
    } finally { await context.close(); }
  }
  // The site's previous page is honored when the preceding same-origin entry
  // was a full document navigation, not just a TanStack Link.
  const context = await contextFor(1440, "en");
  try {
    const page = await context.newPage();
    await page.goto(base + "/library", { waitUntil: "domcontentloaded" });
    await assertBack(page, "en", 1440);
    await page.goto(base + "/tools/vat", { waitUntil: "domcontentloaded" });
    await assertBack(page, "en", 1440);
    assert.equal(await page.evaluate(() => window.navigation.canGoBack), true);
    await back(page).click();
    await waitForPath(page, "/library");
    results.push({ scenario: "full document same-origin history", passed: true });
  } finally { await context.close(); }
  await writeFile(path.join(out, "results.json"), JSON.stringify(results, null, 2));
  console.log("Site Back checks passed:", results.length, JSON.stringify(results));
} finally {
  await browser.close();
}
