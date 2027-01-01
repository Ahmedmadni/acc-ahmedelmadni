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
    if (width >= 1024 && reducedMotion === "no-preference") {
      const track = section.locator("[data-software-scroll-track]");
      await track.waitFor({ timeout: 60000 });
      const sticky = track.locator("[data-software-sticky]");
      assert.equal(await sticky.evaluate(el => getComputedStyle(el).position), "sticky");
      const ratio = await track.evaluate(el => el.firstElementChild.offsetHeight / innerHeight);
      assert.ok(ratio >= 2.5 && ratio <= 3, "Pinned highlights use roughly 2.5 to 3 viewports");
      const active = track.locator("[data-software-active-id]");
      const cards = track.locator("[data-software-id]");
      assert.equal(await cards.count(), 4);
      for (const [progress, expected, index] of [
        [0, "oracle", 1], [0.32, "odoo", 2], [0.64, "al-shamel", 3], [1, "power-bi", 4],
        [0.32, "odoo", 2], [0, "oracle", 1],
      ]) {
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
            const front = document.querySelector("[data-software-front]");
            return current?.dataset.softwareActiveId === expected && front?.dataset.softwareId === expected;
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
        if (progress > 0 && progress < 1) {
          assert.ok(Math.abs(await sticky.evaluate(el => el.getBoundingClientRect().top)) < 5, "Showcase stays pinned during page scroll");
        }
        const front = cards.filter({ has: page.locator("h3") });
        assert.equal(await front.count(), 1, "Only the front card exposes its name");
        assert.equal(await front.evaluate(el => getComputedStyle(el).opacity), "1");
        assert.equal(await active.locator('bdi[dir="ltr"]').innerText(), `0${index} / 04`);
      }
      const catalog = section.locator("[data-software-catalog]");
      const allSystems = active.getByRole("button", { name: "عرض كل الأنظمة" });
      assert.equal(await catalog.evaluate(el => el.open), false);
      await allSystems.focus();
      await page.keyboard.press("Enter");
      await catalog.locator("[data-software-id]").first().waitFor();
      assert.equal(await catalog.locator("[data-software-id]").count(), 14);
      assert.equal(await catalog.locator("summary").evaluate(el => el === document.activeElement), true);
      await page.keyboard.press("Space");
      assert.equal(await catalog.evaluate(el => el.open), false);
    } else {
      const list = section.locator("[data-software-static]");
      await list.waitFor();
      assert.equal(await list.locator("[data-software-id]").count(), 14);
      assert.equal(await section.locator("[data-software-scroll-track]").isVisible(), false);
      assert.equal(await section.locator("[data-software-catalog]").isVisible(), false);
      assert.ok(await list.evaluate(el => el.scrollWidth <= el.clientWidth + 1), "Static fallback has no horizontal overflow");
    }
    console.log("Software scroll passed", width, reducedMotion);
    await context.close();
  }
} finally { await browser.close(); }
