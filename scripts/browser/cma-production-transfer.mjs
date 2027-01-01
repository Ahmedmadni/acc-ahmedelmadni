import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright";

const ifrsMetadata = JSON.parse(fs.readFileSync(new URL("../../src/data/ifrs-question-metadata.json", import.meta.url), "utf8"));
const expectedIfrs16Questions = ifrsMetadata.counts["IFRS 16"];
assert.ok(Number.isInteger(expectedIfrs16Questions) && expectedIfrs16Questions > 0, "Missing IFRS 16 question count");

const expectedIas2Questions = ifrsMetadata.counts["IAS 2"];
assert.ok(Number.isInteger(expectedIas2Questions) && expectedIas2Questions > 0, "Missing IAS 2 question count");

const base = new URL(process.env.CMA_SMOKE_URL ?? "http://127.0.0.1:4174");
const browser = await chromium.launch({ headless: true });
const results = [];
const outDir = "artifacts/cma-production-transfer";
fs.mkdirSync(outDir, { recursive: true });
const profilePath = `${outDir}/client-bundle-profile.json`;
const profile = fs.existsSync(profilePath) ? JSON.parse(fs.readFileSync(profilePath, "utf8")) : null;
if (process.env.CI === "true") assert.ok(profile, "Production CI must provide the client module profile");
const ifrsStudyChunks = (profile?.chunks ?? []).filter(chunk => chunk.modules.some(module =>
  /src\/data\/ifrs-(?:book2-study-expansions|standard-study-expansions|standard-pages)\.ts$/.test(module.id)
  && module.renderedBytes > 0)).map(chunk => "/" + chunk.fileName);
if (profile) assert.ok(ifrsStudyChunks.length > 0, "The IFRS study content must remain in the production build");

const ifrsQuestionChunks = (profile?.chunks ?? []).filter(chunk => chunk.modules.some(module =>
  /src\/data\/ifrs-(?:quiz-(?:seed|phase\d+[^/]*|coverage|depth-[abc]|baseline-extra|reviewed-[^/]+)|original-practice-[^/]+|question-bank)\.ts$/.test(module.id)
  && module.renderedBytes > 0)).map(chunk => "/" + chunk.fileName);
if (profile) assert.ok(ifrsQuestionChunks.length > 0, "IFRS question data must remain in the production build");

const supabaseChunks = (profile?.chunks ?? []).filter(chunk => chunk.modules.some(module =>
  /node_modules\/@supabase\//.test(module.id) && module.renderedBytes > 0)).map(chunk => "/" + chunk.fileName);
if (profile) assert.ok(supabaseChunks.length > 0, "Supabase must remain available in the production build");
const homeChunks = (profile?.chunks ?? []).filter(chunk => chunk.modules.some(module =>
  /src\/routes\/index\.lazy\.tsx$/.test(module.id) && module.renderedBytes > 0)).map(chunk => "/" + chunk.fileName);
if (profile) assert.ok(homeChunks.length > 0, "Homepage component must remain in a separate production chunk");

const serviceFormChunks = (profile?.chunks ?? []).filter(chunk => chunk.modules.some(module =>
  /(?:^|\/)src\/components\/home\/RequestService\.tsx$/.test(module.id) && module.renderedBytes > 0)).map(chunk => "/" + chunk.fileName);
if (profile) assert.ok(serviceFormChunks.length > 0, "Service form must remain in the production build");

async function snapshot(page) {
  return page.evaluate(({ifrsStudyChunks,ifrsQuestionChunks,supabaseChunks,homeChunks,serviceFormChunks}) => {
    const entries = performance.getEntriesByType("resource").filter(entry => {
      try { return new URL(entry.name).origin === location.origin; } catch { return false; }
    });
    const sum = (items, key) => items.reduce((total, entry) => total + entry[key], 0);
    const sourceUnits = entries.flatMap(entry => {
      const match = new URL(entry.name).pathname.match(/cma-gleim-2025-vol[12]-unit-(\d+)[^/]*\.(?:json|m?js)$/);
      return match ? [Number(match[1])] : [];
    });
    const questionDataModules = [...new Set(entries.map(entry => new URL(entry.name).pathname).filter(path =>
      /cma-(?:question-bank-supplemental|questions-|part2-(?:questions|practice)-(?:1-7|8-15)|icma-2024)/.test(path)))].sort();
    const topResources = entries.map(entry => ({
      path: new URL(entry.name).pathname,
      transferBytes: entry.transferSize,
      encodedBodyBytes: entry.encodedBodySize,
      decodedBodyBytes: entry.decodedBodySize,
      initiatorType: entry.initiatorType,
      durationMs: Math.round(entry.duration),
    })).sort((a, b) => b.transferBytes - a.transferBytes).slice(0, 15);
    const navigation = performance.getEntriesByType("navigation")[0];
    return {
      elapsedMs: Math.round(performance.now()),
      topResources,
      resourceCount: entries.length,
      resourceTransferBytes: sum(entries, "transferSize"),
      resourceEncodedBodyBytes: sum(entries, "encodedBodySize"),
      resourceDecodedBodyBytes: sum(entries, "decodedBodySize"),
      jsTransferBytes: sum(entries.filter(entry => new URL(entry.name).pathname.endsWith(".js")), "transferSize"),
      documentTransferBytes: navigation?.transferSize ?? null,
      sourceUnits: [...new Set(sourceUnits)].sort((a, b) => a - b),
      questionDataModules,
      sourceReviewModules: [...new Set(entries.map(entry => new URL(entry.name).pathname).filter(path => /cma-unit(?:1[4-9]|20)-source-review/.test(path)))].sort(),
      supabaseChunks: [...new Set(entries.map(entry => new URL(entry.name).pathname).filter(path => supabaseChunks.includes(path)))].sort(),
      serviceFormChunks: [...new Set(entries.map(entry => new URL(entry.name).pathname).filter(path => serviceFormChunks.includes(path)))].sort(),
      homeComponentChunks: [...new Set(entries.map(entry => new URL(entry.name).pathname).filter(path => homeChunks.includes(path)))].sort(),
      ifrsQuestionDataChunks: [...new Set(entries.map(entry => new URL(entry.name).pathname).filter(path => ifrsQuestionChunks.includes(path)))].sort(),
      ifrsStudyContentChunks: [...new Set(entries.map(entry => new URL(entry.name).pathname).filter(path => ifrsStudyChunks.includes(path)))].sort(),
      practiceIndexModules: [...new Set(entries.map(entry=>new URL(entry.name).pathname).filter(path=>/cma-practice-validation-index(?:[.-]|$)/.test(path)))].sort(),
      lessonContentModules: [...new Set(entries.map(entry => new URL(entry.name).pathname).filter(path =>
        /\/cma-lesson-content(?:[.-]|$)/.test(path)))].sort(),
    };
  }, {ifrsStudyChunks,ifrsQuestionChunks,supabaseChunks,homeChunks,serviceFormChunks});
}

try {
  for (const width of [360, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, locale: "en-US" });
    await context.addInitScript(() => {
      performance.setResourceTimingBufferSize(10000);
      // This transfer test uses the explicitly saved English study view; the workbook test checks the Arabic default.
      try { localStorage.setItem("accounting-library-ifrs-language-v1", "en"); } catch { /* No storage on opaque frame origins. */ }
    });
    await context.route("**/*", route => {
      try {
        if (new URL(route.request().url()).origin === base.origin) return route.continue();
      } catch {}
      return route.abort();
    });
    const page = await context.newPage();
    try {
      await page.goto(new URL("/library/cma", base).href, { waitUntil: "domcontentloaded" });
      await page.getByText("Autosaved", { exact: true }).waitFor({ state: "attached", timeout: 60000 });

      const cold = await snapshot(page);
      assert.ok(cold.documentTransferBytes > 0, "Production document transfer must be measurable");
      assert.ok(cold.resourceTransferBytes > 0, "Production resource transfer must be measurable");
      assert.ok(cold.resourceTransferBytes < 300000, `Cold CMA exceeds the 300 KB resource budget: ${cold.resourceTransferBytes} bytes`);
      assert.ok(cold.topResources.length > 0, "Top resource breakdown must be available");
      assert.ok(cold.topResources.every((resource,index,all)=>index===0||all[index-1].transferBytes>=resource.transferBytes),"Top resources must be sorted by transfer size");
      assert.equal(cold.sourceUnits.length, 0, "Cold production route must not fetch publisher units");
      assert.equal(cold.questionDataModules.length, 0, "Cold production route must not fetch question groups");
      assert.deepEqual(cold.sourceReviewModules, [], "Cold curriculum must not fetch unit review ledgers");
      assert.equal(cold.lessonContentModules.length,0,"Cold curriculum must not fetch the lesson content entry");
      assert.deepEqual(cold.practiceIndexModules, [], "Cold curriculum must not fetch the practice validation index");
      assert.deepEqual(cold.ifrsStudyContentChunks, [], "Cold CMA must not fetch unrelated IFRS study content");
      console.log("CMA_COLD_AUTH_ISOLATION="+JSON.stringify({width,resourceTransferBytes:cold.resourceTransferBytes,supabaseChunks:cold.supabaseChunks,topResources:cold.topResources}));
      assert.deepEqual(cold.supabaseChunks, [], "Cold CMA must not fetch the Supabase SDK");
      assert.deepEqual(cold.homeComponentChunks, [], "Cold CMA must not fetch the animated homepage component");
      assert.deepEqual(cold.serviceFormChunks, [], "Cold CMA must not fetch the unrelated service form");

      await page.getByRole("button", { name: "Study Unit 1", exact: true }).click();
      await page.getByRole("button", { name: "Open guide and questions", exact: true }).first().click();
      await page.locator('[data-cma-unit-bank="1"][data-bank-status="ready"]').waitFor({ timeout: 60000 });
      await page.locator('#cma-study-guide[data-cma-lesson-status="ready"]').waitFor({timeout:60000});
      await page.getByRole("heading",{name:"Core concepts",exact:true}).waitFor();
      await page.locator('[data-cma-practice-progress-ready="true"]').waitFor({timeout:60000});
      const unit1 = await snapshot(page);
      assert.ok(unit1.practiceIndexModules.length>0,"Opening a lesson must load and validate the progress index");
      assert.ok(unit1.lessonContentModules.length>0,"Selecting a topic must fetch the deferred lesson content");
      assert.deepEqual(unit1.sourceUnits, [1], "Opening Unit 1 must fetch only publisher Unit 1");
      assert.ok(unit1.questionDataModules.some(path => path.includes("cma-questions-units-1-2")));
      assert.deepEqual(unit1.sourceReviewModules, [], "Unit 1 must not fetch review ledgers for Units 14–20");
      assert.ok(unit1.questionDataModules.some(path => path.includes("cma-questions-mcq-vol-1-1-6")));
      assert.ok(!unit1.questionDataModules.some(path => /cma-(?:part2-(?:questions|practice)-(?:1-7|8-15)|questions-units-15-20)/.test(path)));
      assert.ok(!unit1.questionDataModules.some(path => /cma-questions-mcq-vol-1-(?:7-8|9-10)/.test(path)));

      const examsGroup = page.locator('[data-cma-tool-group="exams"]');
      await examsGroup.locator(":scope > summary").click();
      const mock = page.locator("[data-cma-timed-mock]");
      await mock.locator(":scope > summary").click();
      assert.equal(await mock.getAttribute("data-bank-status"), "idle", "Opening mock history must not fetch a part bank");
      const beforePart2 = await snapshot(page);
      await mock.getByLabel("Exam part").selectOption("part-2");
      await mock.getByRole("button", { name: "Start mock practice", exact: true }).click();
      await page.locator('[data-cma-timed-mock][data-bank-part="part-2"][data-bank-status="ready"]').waitFor({ timeout: 60000 });
      await mock.locator("[data-mock-question]").waitFor({ timeout: 60000 });
      const part2 = await snapshot(page);
      assert.deepEqual(part2.sourceUnits, beforePart2.sourceUnits, "Part 2 mock must not request Part 1 publisher units");

      page.once("dialog", dialog => dialog.accept());
      await mock.getByRole("button", { name: "Submit mock", exact: true }).click();
      await mock.locator("[data-mock-result]").waitFor({ timeout: 60000 });
      await mock.getByRole("button", { name: "New mock practice", exact: true }).click();
      await mock.getByLabel("Exam part").selectOption("part-1");
      await mock.getByRole("button", { name: "Start mock practice", exact: true }).click();
      await page.locator('[data-cma-timed-mock][data-bank-part="part-1"][data-bank-status="ready"]').waitFor({ timeout: 60000 });
      await mock.locator("[data-mock-question]").waitFor({ timeout: 60000 });
      const part1 = await snapshot(page);
      assert.ok(part1.sourceUnits.length >= 20, "Part 1 mock must load all 20 publisher units");
      assert.ok(part1.resourceTransferBytes > part2.resourceTransferBytes, "Part 1 mock should transfer more source data than Part 2");

      // A direct SSR request can render from serialized loader data without fetching
      // the client loader's chunk. Verify that direct entry works independently.
      await page.goto(new URL("/library/standards/ifrs-16", base).href, {waitUntil:"domcontentloaded"});
      await page.getByRole("heading", {name:"Leases",exact:true,level:1}).waitFor({timeout:60000});
      await page.locator("#questions").waitFor({timeout:60000});
      assert.match(await page.title(), /IFRS 16.*Leases/);
      assert.equal(await page.locator("[data-ifrs-practice-mounted]").count(),0,"Reading IFRS must not mount the quiz");
      await page.locator("[data-ifrs-practice-idle]").waitFor();
      const practiceHeading = page.locator("[data-ifrs-practice-heading]");
      await practiceHeading.waitFor();
      const headingContrast = await practiceHeading.evaluate(el => {
        const luminance = color => {
          const rgb = color.match(/\d+(?:\.\d+)?/g).slice(0,3).map(value => {
            const s = Number(value)/255;
            return s <= .04045 ? s/12.92 : ((s+.055)/1.055)**2.4;
          });
          return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
        };
        const style = getComputedStyle(el);
        const a = luminance(style.color), b = luminance(style.backgroundColor);
        return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
      });
      assert.ok(headingContrast >= 4.5, "IFRS practice heading must have at least 4.5:1 text contrast");
      assert.equal((await practiceHeading.innerText()).trim(), `Test your understanding — ${expectedIfrs16Questions} questions in the built-in bank`);
      assert.equal(await practiceHeading.evaluate(el=>el.scrollWidth<=el.clientWidth+2),true,"Practice heading must fit the viewport");
      const ifrs16Direct=await snapshot(page);
      assert.deepEqual(ifrs16Direct.ifrsQuestionDataChunks, [], "Direct IFRS lesson must not fetch the question data");

      // A fresh CMA document followed by real client-side navigation must execute
      // the asynchronous loader and request the IFRS module in the browser.
      await page.goto(new URL("/library/cma", base).href, {waitUntil:"domcontentloaded"});
      await page.getByText("Autosaved", {exact:true}).waitFor({state:"attached",timeout:60000});
      await page.evaluate(()=>{window.__ifrsNavigationProbe = true;});
      await page.locator('[data-library-tabs] a[href="/library/certifications"]').click();
      await page.waitForURL("**/library/certifications");
      await page.locator('#library-certifications [data-dipifr-library-link="standards"]').click();
      await page.waitForURL("**/library/standards");
      await page.getByRole("heading",{name:"Leases",exact:true}).waitFor({timeout:60000});
      const ifrsCatalog=await snapshot(page);
      assert.deepEqual(ifrsCatalog.ifrsQuestionDataChunks, [], "IFRS catalog must not fetch the question data");
      const leaseCard = page.locator("article").filter({has: page.getByRole("heading",{name:"Leases",exact:true})});
      await leaseCard.getByRole("link",{name:"Read the learning guide",exact:true}).click();
      await page.waitForURL("**/library/standards/ifrs-16#standard-guide");
      await page.getByRole("heading",{name:"Leases",exact:true,level:1}).waitFor({timeout:60000});
      await page.locator("#questions").waitFor({timeout:60000});
      // Do not scroll the target from the test: verify navigation itself positions it.
      try {
        await page.waitForFunction(()=>{
          const guide = document.getElementById("standard-guide");
          if (!guide) return false;
          const top = guide.getBoundingClientRect().top;
          const headerBottom = document.querySelector("[data-library-header]")?.getBoundingClientRect().bottom ?? 0;
          return top >= headerBottom-2 && top < window.innerHeight/2;
        },undefined,{timeout:15000});
      } catch (error) {
        const position = await page.evaluate(() => ({
          hash: location.hash, scrollY: window.scrollY, viewport: window.innerHeight,
          guideTop: document.getElementById("standard-guide")?.getBoundingClientRect().top,
          headingTop: document.querySelector("#standard-guide h1")?.getBoundingClientRect().top,
          headerBottom: document.querySelector("[data-library-header]")?.getBoundingClientRect().bottom,
          activeElement: document.activeElement?.id,
          mainScrollTop: document.querySelector("main")?.scrollTop,
        }));
        console.error("IFRS_GUIDE_POSITION="+JSON.stringify(position));
        throw error;
      }
      assert.equal(await page.locator("#standard-guide").evaluate(el => document.activeElement === el), true, "Guide navigation must focus the reading header");
      assert.equal(await page.evaluate(()=>window.__ifrsNavigationProbe),true,"Navigation must stay within the hydrated client");
      assert.match(await page.title(), /IFRS 16.*Leases/);
      if(profile) await page.waitForFunction(paths=>performance.getEntriesByType("resource").some(entry=>paths.includes(new URL(entry.name).pathname)),ifrsStudyChunks,{timeout:60000});
      const ifrs16=await snapshot(page);
      assert.deepEqual(ifrs16.ifrsQuestionDataChunks, [], "Client-side IFRS lesson must not fetch the question data before practice");
      const lessonNav = page.locator("[data-study-navigation]");
      assert.equal(await lessonNav.count(),1,"Use a single lesson map");
      const sections=await lessonNav.locator("select option").evaluateAll(options=>options.map(o=>o.value).filter(Boolean));
      for(const id of sections) assert.equal(await page.locator('[id="'+id+'"]').count(),1,"Every navigation destination must exist: "+id);
      await lessonNav.locator("select").selectOption("scope");
      await page.waitForFunction(()=>document.activeElement?.id==="scope");
      await lessonNav.locator('[data-study-jump="questions"]').click();
      await page.locator('[data-ifrs-practice-mounted="IFRS 16"]').waitFor({timeout:60000});
      await page.getByRole("combobox",{name:"Choose standard"}).waitFor({timeout:60000});
      assert.equal(await page.getByRole("combobox",{name:"Choose standard"}).inputValue(),"IFRS 16");
      await page.locator(`[data-ifrs-standard-bank="IFRS 16"][data-bank-status="ready"][data-loaded-count="${expectedIfrs16Questions}"]`).waitFor({timeout:60000});
      await page.locator('[data-ifrs-practice-question][data-question-standard="IFRS 16"]').waitFor();
      const ifrsPractice=await snapshot(page);
      assert.deepEqual(ifrsPractice.ifrsQuestionDataChunks, [], "Standard practice must not fetch the full IFRS bank");
      await page.getByRole("combobox",{name:"Choose standard"}).selectOption("IAS 2");
      await page.locator(`[data-ifrs-standard-bank="IAS 2"][data-bank-status="ready"][data-loaded-count="${expectedIas2Questions}"]`).waitFor({timeout:60000});
      await page.locator('[data-ifrs-practice-question][data-question-standard="IAS 2"]').waitFor();
      assert.equal(await page.locator('[data-ifrs-practice-question][data-question-standard="IFRS 16"]').count(),0,"Old questions must not survive a standard change");
      await page.getByRole("combobox",{name:"Choose standard"}).selectOption("IFRS 16");
      await page.locator(`[data-ifrs-standard-bank="IFRS 16"][data-bank-status="ready"][data-loaded-count="${expectedIfrs16Questions}"]`).waitFor();
      assert.deepEqual((await snapshot(page)).ifrsQuestionDataChunks, [], "Switching standards must not fetch the full bank");
      // Adaptive answers update analytics, not the current session ordering.
      await page.getByRole("button",{name:/Adaptive Practice/}).click();
      const quiz = page.locator('[data-ifrs-standard-bank="IFRS 16"]');
      const q = quiz.locator("[data-ifrs-practice-question]");
      const firstId = await q.getAttribute("data-ifrs-practice-question");
      await q.locator('[data-ifrs-choice="0"]').click();
      assert.equal(await q.getAttribute("data-ifrs-practice-question"),firstId,"Answering must not reorder the adaptive session");
      assert.equal(await quiz.getAttribute("data-session-answered"),"1");
      assert.equal(await q.locator("[data-ifrs-choice]:disabled").count(),4,"Adaptive feedback locks the answered question");
      // The navigation sits directly after the choices, before potentially long explanations.
      const navigation = quiz.locator("[data-ifrs-question-navigation]");
      assert.equal(await navigation.evaluate(el => Boolean(el.previousElementSibling?.hasAttribute("data-ifrs-practice-question"))), true);
      const clickNavigation = async (name) => {
        const button = navigation.getByRole("button", { name, exact: true });
        await button.evaluate(el => {
          const rect = el.getBoundingClientRect();
          const header = document.querySelector("[data-library-header]")?.getBoundingClientRect().bottom ?? 0;
          window.scrollBy({top:rect.top - (Math.max(0,header)+window.innerHeight-rect.height)/2,behavior:"instant"});
        });
        // Real pointer interaction, no force or synthetic DOM click.
        await button.click();
      };
      await clickNavigation("Next");
      const secondId = await q.getAttribute("data-ifrs-practice-question");
      assert.notEqual(secondId,firstId);
      await clickNavigation("Previous");
      assert.equal(await q.getAttribute("data-ifrs-practice-question"),firstId);
      assert.equal(await q.locator("[data-ifrs-choice]:disabled").count(),4,"Revisiting a question retains its answer");
      assert.equal(await quiz.getAttribute("data-session-answered"),"1","Revisiting must not add an attempt");
      await quiz.getByRole("button",{name:"Reset",exact:true}).click();
      assert.equal(await quiz.getAttribute("data-session-answered"),"0","Explicit reset begins a new session");
      assert.equal(await q.locator("[data-ifrs-choice]:enabled").count(),4);
      console.log("IFRS_DEFERRED_TRANSFER="+JSON.stringify({width,catalogBytes:ifrsCatalog.resourceTransferBytes,lessonBytes:ifrs16.resourceTransferBytes,practiceBytes:ifrsPractice.resourceTransferBytes,questionChunks:ifrsPractice.ifrsQuestionDataChunks}));
      if(profile) assert.ok(ifrs16.ifrsStudyContentChunks.length>0,"Client-side IFRS navigation must load its own study content");
      // Anonymous visitors must still be redirected out of protected CRM.
      await page.goto(new URL("/crm", base).href, {waitUntil:"domcontentloaded"});
      await page.waitForURL("**/auth", {timeout:60000});
      await page.locator('input[type="email"]').waitFor({timeout:60000});
      if(profile) await page.waitForFunction(paths=>performance.getEntriesByType("resource").some(entry=>paths.includes(new URL(entry.name).pathname)),supabaseChunks,{timeout:60000});
      const auth=await snapshot(page);
      if(profile) assert.ok(auth.supabaseChunks.length>0,"The authentication route must retain access to the SDK");
      await page.goto(new URL("/", base).href, {waitUntil:"domcontentloaded"});
      await page.locator("main.homepage-layout").waitFor({timeout:60000});
      if(profile) await page.waitForFunction(paths=>performance.getEntriesByType("resource").some(entry=>paths.includes(new URL(entry.name).pathname)),homeChunks,{timeout:60000});
      // During a VAT filing month, the real homepage displays a seasonal reminder
      // after hydration. Dismiss it through its actual UI before testing services.
      const vatReminder = page.getByRole("button", {name:"ليس الآن — إغلاق",exact:true});
      const shouldShowVatReminder = await page.evaluate(() =>
        [0,3,6,9].includes(new Date().getMonth()) &&
        sessionStorage.getItem("vat_banner_dismissed") !== "1");
      if (shouldShowVatReminder) {
        await vatReminder.waitFor({state:"visible",timeout:60000});
        await vatReminder.click();
        await vatReminder.waitFor({state:"detached",timeout:60000});
        assert.equal(await page.evaluate(() => sessionStorage.getItem("vat_banner_dismissed")), "1",
          "Dismissing the seasonal reminder must persist for the session");
        console.log("VAT_SEASONAL_REMINDER_DISMISSED="+width);
      }
      const solutions=page.locator("#digital-services");
      await solutions.waitFor({state:"visible",timeout:60000});
      await page.locator("#services").waitFor({state:"visible",timeout:60000});
      // The lazy service sections may briefly render their shells during hydration.
      // Wait for all required cards and feature lists, then retain the exact assertions below.
      await page.waitForFunction(() =>
        document.querySelectorAll("#digital-services [data-digital-service]").length === 3 &&
        document.querySelectorAll("#services [data-financial-service]").length === 6 &&
        ["website-design","mobile-app-design","ecommerce-design"].every(id =>
          document.querySelectorAll('#digital-services [data-digital-service="'+id+'"] li').length === 6),
        undefined,{timeout:60000});
      assert.equal(await solutions.locator("[data-digital-service]").count(),3);
      assert.equal(await page.locator("#services [data-financial-service]").count(),6);
      assert.equal(await page.locator("#services [data-digital-service]").count(),0,"Digital services must be independent of financial services");
      assert.equal(await page.locator("#featured-projects").evaluate(el=>el.nextElementSibling?.id),"digital-services","Digital services must follow projects directly");
      for (const id of ["website-design","mobile-app-design","ecommerce-design"]) {
        const card=solutions.locator('[data-digital-service="'+id+'"]');
        assert.equal(await card.locator("li").count(),6);
        const href=await card.locator("a").getAttribute("href");
        assert.equal(new URL(href,base).searchParams.get("service"),id);
      }
      assert.equal(await solutions.evaluate(el=>el.scrollWidth<=el.clientWidth+2),true,"No horizontal overflow in digital services");
      await solutions.scrollIntoViewIfNeeded();
      const preview = solutions.locator('[data-service-preview]').first();
      await preview.scrollIntoViewIfNeeded();
      const previewBox = await preview.boundingBox();
      assert.ok(previewBox, "Preview must be rendered");
      const moveWithinPreview = async () => {
        const box = await preview.boundingBox();
        assert.ok(box);
        await page.mouse.move(box.x+box.width*.78,box.y+box.height*.25);
      };
      if (width >= 768) {
        await moveWithinPreview();
        await page.waitForFunction(()=>document.querySelector("[data-service-preview]")?.dataset.previewActive==="true");
        assert.notEqual(await preview.evaluate(el=>el.style.getPropertyValue("--preview-ry")),"0deg");
        await page.mouse.move(1,1);
        await page.waitForFunction(()=>!document.querySelector("[data-service-preview]")?.dataset.previewActive);
        await page.emulateMedia({reducedMotion:"reduce"});
        await moveWithinPreview();
        assert.equal(await preview.evaluate(el=>getComputedStyle(el.querySelector(".digital-service-device")).transform),"none");
        assert.equal(await preview.evaluate(el=>el.dataset.previewActive),undefined,"Reduced motion must disable pointer tilt");
        await page.mouse.move(1,1);
        await page.emulateMedia({reducedMotion:"no-preference"});
      } else {
        await moveWithinPreview();
        assert.equal(await preview.evaluate(el=>el.dataset.previewActive),undefined,"Mobile width must not activate pointer tilt");
      }
      // Check financial service remains functional and focus returns after Escape.
      const financial = page.locator('[data-financial-service="financial-reports"]');
      await financial.click();
      const serviceDialog = page.getByRole("dialog").filter({has:page.locator("#service-modal-title")});
      await serviceDialog.waitFor({state:"visible"});
      assert.equal(new URL(await serviceDialog.locator('a[href*="request-service"]').getAttribute("href"),base).searchParams.get("service"),"financial-reports");
      await page.keyboard.press("Escape");
      await serviceDialog.waitFor({state:"detached"});
      assert.equal(await financial.evaluate(el=>document.activeElement===el),true,"Closing financial details restores focus");
      await solutions.scrollIntoViewIfNeeded();
      await solutions.screenshot({path:`${outDir}/digital-services-${width}.png`});
      const home=await snapshot(page);
      if(profile) assert.ok(home.homeComponentChunks.length>0,"Opening the homepage must load its lazy component chunk");
      for (const path of ["/request-service?service=vat-filing", "/request-service?service=vat-declaration", "/services?service=vat-filing", "/services?service=vat-declaration", "/contact"]) {
        await page.goto(new URL(path, base).href, {waitUntil:"domcontentloaded"});
        const form = page.locator("form#service-form");
        await form.waitFor({timeout:60000});
        if (path.includes("?service=")) assert.equal(await form.locator("select").first().inputValue(), "vat-filing");
        if (profile) await page.waitForFunction(paths=>performance.getEntriesByType("resource").some(entry=>paths.includes(new URL(entry.name).pathname)),serviceFormChunks,{timeout:60000});
      }
      results.push({ width, cold, unit1, part2, part1, home, ifrsCatalog, ifrs16Direct, ifrs16, ifrsPractice, auth,
        part1IncrementalTransferBytes: part1.resourceTransferBytes - part2.resourceTransferBytes });
      await context.close();
    } catch (error) {
      await page.screenshot({ path: `${outDir}/failure-${width}.png`, fullPage: true }).catch(() => {});
      fs.writeFileSync(`${outDir}/failure-${width}.json`, JSON.stringify({ width, error: String(error) }, null, 2));
      throw error;
    }
  }
  fs.writeFileSync(`${outDir}/results.json`, JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
} finally {
  await browser.close();
}
