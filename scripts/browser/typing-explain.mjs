import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import { registerHooks } from "node:module";
import { typingMetrics } from "../../src/lib/typing-metrics.ts";
const src = new URL("../../src/", import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    return specifier.startsWith("@/")
      ? next(new URL(specifier.slice(2) + ".ts", src).href, context)
      : next(specifier, context);
  },
});
const { EXPLAIN_TOPICS } = await import("../../src/data/typing-explain-catalog.ts");
const origin = new URL(process.env.TYPING_SMOKE_URL || "http://127.0.0.1:4173");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname));
const out = path.resolve("artifacts/typing-explain");
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE }
    : {}),
});
const results = [];
const normal = (s) => s.replace(/\s+/gu, " ").trim();
async function target(page) {
  return await page.locator("[data-typing-target]").textContent();
}
async function overflow(page) {
  const result = await page.locator("[data-typing-test]").evaluate((el) => ({
    section: el.scrollWidth <= el.clientWidth + 1,
    document: document.documentElement.scrollWidth <= innerWidth + 1,
    controls: [...el.querySelectorAll("select,textarea,button")].every(
      (item) =>
        item.getBoundingClientRect().right <= innerWidth + 1 &&
        item.getBoundingClientRect().left >= -1,
    ),
  }));
  if (!result.document || !result.section || !result.controls)
    console.log(
      "OVERFLOW_DIAGNOSTIC",
      await page.evaluate(() => ({
        width: innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        nodes: [...document.querySelectorAll("body *")]
          .filter((el) => {
            const r = el.getBoundingClientRect();
            return (
              r.width > 0 &&
              (r.right > innerWidth + 2 || r.left < -2) &&
              getComputedStyle(el).position !== "fixed"
            );
          })
          .slice(0, 20)
          .map((el) => ({
            tag: el.tagName,
            classes: String(el.className).slice(0, 110),
            text: el.textContent?.slice(0, 60),
            w: el.getBoundingClientRect().width,
            left: el.getBoundingClientRect().left,
            right: el.getBoundingClientRect().right,
          })),
      })),
    );
  assert.deepEqual(result, { section: true, document: true, controls: true });
}
try {
  for (const width of [360, 390, 1440])
    for (const locale of ["ar", "en"]) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      await context.addInitScript(
        (language) => localStorage.setItem("global-lang", language),
        locale,
      );
      await context.route("**/*", (route) =>
        new URL(route.request().url()).origin === origin.origin ? route.continue() : route.abort(),
      );
      const page = await context.newPage();
      const errors = [],
        requests = [];
      page.on("pageerror", (err) => errors.push(err.message));
      page.on("request", (r) => requests.push(r.url()));
      try {
        await page.goto(new URL("/tools/typing-test", origin).href, { waitUntil: "networkidle" });
        await page.locator('[data-typing-ready="true"]').waitFor({ timeout: 60000 });
        await page.waitForFunction((l) => document.documentElement.lang === l, locale);
        const root = page.locator("[data-typing-test]");
        const input = page.locator("[data-typing-input]");
        const language = (k) => page.locator(`[data-typing-language="${k}"]`);
        assert.equal(await root.getAttribute("data-typing-mode"), "general");
        for (const k of ["ar", "en", "fr", "es"]) {
          await language(k).click();
          assert.equal(await input.getAttribute("dir"), k === "ar" ? "rtl" : "ltr");
          assert.equal(await page.locator("[data-typing-target]").getAttribute("lang"), k);
          assert.ok((await target(page)).length > 60, k);
          const previous = await target(page);
          await page.locator("[data-typing-new-text]").click();
          assert.notEqual(await target(page), previous);
          assert.equal(await input.inputValue(), "");
        }
        for (const duration of [120, 60, 30]) {
          await page.locator(`[data-typing-duration="${duration}"]`).click();
          assert.ok((await root.innerText()).includes(duration + "s"));
        }
        await language("en").click();
        await page.clock.install();
        await input.fill("X");
        await page.clock.runFor(2000);
        assert.ok((await root.innerText()).includes("28s"));
        assert.match(await root.innerText(), /0%/);
        // Completion must use the final typed value, not the previously typed X.
        const generalTarget = await target(page);
        await input.fill(generalTarget);
        const expected = typingMetrics(generalTarget, generalTarget, 2, true);
        await page.locator("[data-typing-result]").waitFor();
        assert.ok(
          normal(await page.locator("[data-typing-result]").innerText()).includes(
            expected.wpm + " WPM · 100%",
          ),
        );
        assert.deepEqual(
          await page.evaluate(() => JSON.parse(localStorage.getItem("typing-best"))),
          { wpm: expected.wpm, acc: 100 },
        );
        await page.locator("[data-typing-result] button").click();
        assert.equal(await input.inputValue(), "");
        assert.equal(await input.isEnabled(), true);
        assert.equal(await page.locator("[data-typing-result]").count(), 0);
        await overflow(page);
        assert.ok(!requests.some((r) => r.includes("typing-explain-catalog")));
        await page.locator('[data-typing-collection="explain"]').click();
        await page.locator("[data-typing-explain-ready]").waitFor({ timeout: 60000 });
        assert.equal(await root.getAttribute("data-typing-mode"), "explain");
        assert.equal(await page.locator("[data-typing-topic]").inputValue(), "ias-16");
        const ias23 = EXPLAIN_TOPICS.find((x) => x.code === "IAS 23");
        const example = ias23.paragraphs.find((x) => x.source === "working-explain");
        await page.locator("[data-typing-topic]").selectOption(ias23.id);
        await page.locator("[data-typing-paragraph]").selectOption(example.id);
        assert.equal(await target(page), example.text.en);
        assert.equal(
          await page.locator("[data-typing-source] a").getAttribute("href"),
          example.href,
        );
        await language("ar").click();
        assert.equal(await target(page), example.text.ar);
        assert.equal(await input.getAttribute("dir"), "rtl");
        await page.locator('[data-typing-duration="120"]').click();
        assert.equal(await target(page), example.text.ar);
        await overflow(page);
        await page.screenshot({
          path: path.join(out, `${locale}-${width}-arabic-explain.png`),
          fullPage: true,
        });
        await language("en").click();
        assert.equal(await target(page), example.text.en);
        await page.locator("[data-typing-new-text]").click();
        assert.notEqual(await target(page), example.text.en);
        await page.locator("[data-typing-paragraph]").selectOption(example.id);
        await page.locator('[data-typing-duration="30"]').click();
        await input.fill(example.text.en.slice(0, 20));
        await page.clock.runFor(31000);
        await page.locator("[data-typing-result]").waitFor();
        assert.equal(await input.isDisabled(), true);
        assert.ok(
          normal(await page.locator("[data-typing-result]").innerText()).includes("8 WPM · 100%"),
        );
        await page.locator("[data-typing-result] button").click();
        assert.equal(await target(page), example.text.en);
        assert.equal(await input.inputValue(), "");
        await page.locator("[data-typing-certification]").selectOption("ifrs");
        const ifrs = EXPLAIN_TOPICS.find((x) => x.code === "IFRS 15");
        await page.locator("[data-typing-topic]").selectOption(ifrs.id);
        assert.equal(await target(page), ifrs.paragraphs[0].text.en);
        for (const cert of ["cma-1", "cma-2"]) {
          await page.locator("[data-typing-certification]").selectOption(cert);
          const t = EXPLAIN_TOPICS.find((x) => x.collection === cert);
          assert.equal(await target(page), t.paragraphs[0].text.en);
          assert.equal(
            await page.locator("[data-typing-source] a").getAttribute("href"),
            "/library/cma",
          );
        }
        await overflow(page);
        await page.screenshot({
          path: path.join(out, `${locale}-${width}-english-explain.png`),
          fullPage: true,
        });
        await language("fr").click();
        assert.equal(await root.getAttribute("data-typing-mode"), "general");
        assert.equal(await page.locator("[data-typing-explain-ready]").count(), 0);
        assert.equal(await input.isEnabled(), true);
        await language("es").click();
        assert.equal(await page.locator("[data-typing-target]").getAttribute("lang"), "es");
        await page.locator('[data-typing-collection="explain"]').click();
        await page.locator("[data-typing-explain-ready]").waitFor();
        assert.equal(await page.locator("[data-typing-target]").getAttribute("lang"), "en");
        assert.ok(
          !requests.some((r) => /dipifr-mock-solution-|acca-past-exam/.test(r)),
          "locked exam content loaded",
        );
        assert.deepEqual(errors, []);
        results.push({
          width,
          locale,
          allFourLanguages: true,
          allDurations: true,
          completion: true,
          timerExpiry: true,
          personalBest: true,
          exactBilingual: true,
          sourceFilter: true,
          cmaOriginal: true,
          noOverflow: true,
          noExamAnswers: true,
        });
        console.log("TYPING_EXPLAIN_OK", width, locale);
      } finally {
        await context.close();
      }
    }
} finally {
  await fs.writeFile(path.join(out, "results.json"), JSON.stringify(results, null, 2));
  await browser.close();
}
