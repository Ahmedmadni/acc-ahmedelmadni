import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const origin = new URL(process.env.VAT_SMOKE_URL || "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname));
const evidence = path.resolve("artifacts/vat-calculator");
await fs.mkdir(evidence, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE }
    : {}),
});
const results = [];

function sharedUrl(values) {
  const hash = Buffer.from(JSON.stringify(values), "utf8").toString("base64url");
  return new URL("/tools/vat#s=" + hash, origin).href;
}
const money = (n, lang) =>
  new Intl.NumberFormat(lang === "ar" ? "ar-SA" : "en-US", {
    style: "currency",
    currency: "SAR",
    maximumFractionDigits: 2,
    numberingSystem: "latn",
  }).format(n);
async function expectResult(page, nums, lang) {
  try {
    await page.waitForFunction(
    (expected) => {
      const box = document.querySelector("[data-vat-results]");
      return box && Array.from(box.children).length === 3 &&
        expected.every((value, i) => box.children[i].textContent.includes(value)) &&
        !document.querySelector("#vat-invalid");
    },
    nums.map(n => money(n, lang)),
    );
  } catch (err) {
    console.log("VAT_MISMATCH", { expected: nums.map(n => money(n, lang)),
      actual: await page.locator("[data-vat-calculator]").innerText(),
      amount: await page.locator("#vat-amount").inputValue(),
      rate: await page.locator("#vat-rate").inputValue() });
    throw err;
  }
}
async function expectInvalid(page, lang) {
  await page.locator("#vat-invalid").waitFor({ state: "visible" });
  assert.equal(await page.locator("[data-vat-results]").count(), 0);
  const text = await page.locator("#vat-invalid").innerText();
  assert.ok(lang === "ar" ? /أدخل|القيمة كبيرة/.test(text) : /Enter|too large/.test(text), text);
}
async function open(page, url) {
  // Force a fresh mount, as when a recipient opens a shared link.
  await page.goto("about:blank");
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.locator("[data-vat-calculator]").waitFor({ state: "visible", timeout: 60000 });
  // Wait for the share-state hook and client hydration, not SSR placeholder markup.
  await page.locator('[data-vat-ready="true"]').waitFor({ timeout: 60000 });
}
try {
  for (const width of [360, 390, 1440]) {
    for (const lang of ["ar", "en"]) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      await context.addInitScript(({ language, allowedOrigin }) => {
        if (location.origin === allowedOrigin) localStorage.setItem("global-lang", language);
      }, { language: lang, allowedOrigin: origin.origin });
      await context.route("**/*", route =>
        new URL(route.request().url()).origin === origin.origin ? route.continue() : route.abort()
      );
      const page = await context.newPage();
      page.setDefaultTimeout(30000);
      const badErrors = [];
      page.on("pageerror", e => badErrors.push(e.message));
      await open(page, new URL("/tools/vat", origin).href);
      await page.waitForFunction(l => document.documentElement.lang === l, lang);
      await expectResult(page, [1000, 150, 1150], lang);
      const amount = page.locator("#vat-amount");
      const rate = page.locator("#vat-rate");
      const box = page.locator("[data-vat-calculator]");
      const modes = box.getByRole("button");
      assert.equal(await modes.count(), 2);
      await amount.fill("100");
      await expectResult(page, [100, 15, 115], lang);
      await modes.nth(1).click();
      await amount.fill("115");
      await expectResult(page, [100, 15, 115], lang);
      await amount.fill("-115");
      await expectResult(page, [-100, -15, -115], lang);
      await modes.nth(0).click();
      await amount.fill("-100");
      await expectResult(page, [-100, -15, -115], lang);
      await amount.fill("0");
      await expectResult(page, [0, 0, 0], lang);
      await amount.fill("");
      await expectInvalid(page, lang);
      assert.equal(await amount.getAttribute("aria-invalid"), "true");
      await amount.fill("100");
      await rate.fill("0");
      await expectResult(page, [100, 0, 100], lang);
      for (const invalid of ["", "-100", "101"]) {
        await rate.fill(invalid);
        await expectInvalid(page, lang);
        assert.equal(await rate.getAttribute("aria-invalid"), "true");
      }
      await page.screenshot({ path: path.join(evidence, `invalid-${lang}-${width}.png`) });
      await rate.fill("15");
      await expectResult(page, [100, 15, 115], lang);
      const state = {
        VATCalculator_v0: 115,
        VATCalculator_v1: 15,
        VATCalculator_v2: "inclusive",
      };
      await open(page, sharedUrl(state));
      await expectResult(page, [100, 15, 115], lang);
      // Runtime untrusted hash types may not satisfy TS; do not coerce null, string or objects.
      for (const bad of [
        { VATCalculator_v0: null },
        { VATCalculator_v0: "100" },
        { VATCalculator_v1: {} },
        { VATCalculator_v1: "15" },
        { VATCalculator_v2: "unsupported" },
        { VATCalculator_v0: Number.MAX_VALUE, VATCalculator_v1: 100, VATCalculator_v2: "exclusive" },
      ]) {
        await open(page, sharedUrl({ ...state, ...bad }));
        await expectInvalid(page, lang);
      }
      // Recovery from the invalid hash and reload of a valid shared credit adjustment.
      await open(page, sharedUrl({ ...state, VATCalculator_v2: "unsupported" }));
      await expectInvalid(page, lang);
      await modes.nth(1).click();
      await expectResult(page, [100, 15, 115], lang);
      await amount.fill("-115");
      await expectResult(page, [-100, -15, -115], lang);
      await page.reload({ waitUntil: "domcontentloaded" });
      await expectResult(page, [-100, -15, -115], lang);
      const overflow = await box.evaluate(el => ({
        box: el.scrollWidth > el.clientWidth + 1,
        document: document.documentElement.scrollWidth > innerWidth + 1,
      }));
      assert.deepEqual(overflow, { box: false, document: false });
      assert.deepEqual(badErrors, []);
      await page.screenshot({ path: path.join(evidence, `credit-${lang}-${width}.png`) });
      results.push({ width, lang, default: true, inclusive: true, signedCredits: true,
        zero: true, invalidFields: true, malformedShare: true, overflow: true, recovery: true });
      await context.close();
    }
  }
  assert.equal(results.length, 6);
  console.log("VAT_BROWSER_ACCEPTANCE_PASS", JSON.stringify(results));
} finally {
  await fs.writeFile(path.join(evidence, "results.json"), JSON.stringify(results, null, 2));
  await browser.close();
}
