import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { chromium } from "playwright";

const base = new URL(process.env.CMA_SMOKE_URL ?? "http://127.0.0.1:4174");
const browser = await chromium.launch({ headless: true });
try {
  for (const [width, reducedMotion] of [[1440, "no-preference"], [390, "no-preference"], [1440, "reduce"]]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion });
    await context.route("**/*", route => {
      try { if (new URL(route.request().url()).origin === base.origin) return route.continue(); } catch {}
      return route.abort();
    });
    const page = await context.newPage();
    await page.goto(base.href, { waitUntil: "domcontentloaded" });
    const section = page.locator("#software");
    await section.waitFor({ timeout: 60000 });
    assert.equal(await section.locator("button").count(), 0, "No horizontal carousel buttons");
    if (width >= 1024 && reducedMotion === "no-preference") {
      const track = section.locator("[data-software-scroll-track]");
      await track.waitFor({ timeout: 60000 });
      const sticky = track.locator("[data-software-sticky]");
      assert.equal(await sticky.evaluate(el => getComputedStyle(el).position), "sticky");
      const active = track.locator("[data-software-active-id]");
      for (const [progress, expected] of [[0, "oracle"], [0.5, null], [1, "smacc"], [0, "oracle"]]) {
        // SSR markup can precede hydration and late image layout shifts. Recalculate
        // the real track geometry while polling, without relaxing card assertions.
        try {
          await page.waitForFunction(({ expected, progress }) => {
            const track = document.querySelector("[data-software-scroll-track]")?.firstElementChild;
            if (!track) return false;
            const y = track.getBoundingClientRect().top + window.scrollY;
            const target = y + progress * (track.offsetHeight - innerHeight);
            if (Math.abs(window.scrollY - target) > 1) {
              window.scrollTo({ top: target, behavior: "instant" });
              return false;
            }
            const current = document.querySelector("[data-software-active-id]");
            const index = Number(current?.dataset.softwareActive);
            return expected ? current?.dataset.softwareActiveId === expected : index >= 5 && index <= 8;
          }, { expected, progress }, { timeout: 30000, polling: 100 });
        } catch (error) {
          const details = await page.evaluate(() => {
            const track = document.querySelector("[data-software-scroll-track]")?.firstElementChild;
            const active = document.querySelector("[data-software-active-id]");
            return { scrollY: window.scrollY, viewport: innerHeight, trackTop: track?.getBoundingClientRect().top, trackHeight: track?.offsetHeight, active: active?.dataset.softwareActiveId, index: active?.dataset.softwareActive };
          });
          const out = "artifacts/cma-production-transfer";
          await fs.mkdir(out, { recursive: true });
          await fs.writeFile(out + "/software-scroll-failure.json", JSON.stringify({ width, progress, expected, ...details }, null, 2));
          await page.screenshot({ path: out + "/software-scroll-failure.png" }).catch(() => {});
          console.error("SOFTWARE_SCROLL_FAILURE=" + JSON.stringify({ width, progress, expected, ...details }));
          throw error;
        }
        if (progress === 0.5) assert.ok(Math.abs(await sticky.evaluate(el => el.getBoundingClientRect().top)) < 5, "Showcase remains pinned during page scroll");
      }
    } else {
      const list = section.locator("[data-software-static]");
      await list.waitFor();
      assert.equal(await list.locator("[data-software-id]").count(), 14);
      assert.equal(await section.locator("[data-software-scroll-track]").isVisible(), false);
      assert.ok(await list.evaluate(el => el.scrollWidth <= el.clientWidth + 1), "Static fallback has no horizontal overflow");
    }
    console.log("Software scroll passed", width, reducedMotion);
    await context.close();
  }
} finally { await browser.close(); }
