import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
const origin="http://127.0.0.1:4173", apiOrigin="http://127.0.0.1:54321";
const sql=await fs.readFile("supabase/migrations/20261223083000_editorial_accounting_practice_articles.sql","utf8");
const articles=JSON.parse(sql.match(/\$editorial_batch\$([\s\S]*?)\$editorial_batch\$/)[1]);
const dest=path.resolve("artifacts/editorial-articles");
await fs.mkdir(dest,{recursive:true});
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}:{})});
const evidence=[];
try{
 for(const width of [360,390,1440]){
  for(const lang of ["ar","en"]){
   const context=await browser.newContext({viewport:{width,height:900}});
   await context.route("**/*",route=>[origin,apiOrigin].includes(new URL(route.request().url()).origin)?route.continue():route.abort());
   await context.addInitScript(lang=>localStorage.setItem("global-lang",lang),lang);
   const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
   try{
    await page.goto(origin+"/library/articles",{waitUntil:"networkidle",timeout:90000});
    const search=page.getByPlaceholder(lang==="ar"?"ابحث في المقالات...":"Search articles...");
    await search.waitFor({timeout:30000});
    assert.equal(await page.locator('a[href^="/knowledge/"]').count(),8,"Existing and new published fixture cards");
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    assert.equal(await page.locator("html").getAttribute("dir"),lang==="ar"?"rtl":"ltr");
    await page.screenshot({path:path.join(dest,`catalog-${lang}-${width}.png`)});
    for(const a of articles){
     await search.fill(a["title_"+lang]);
     const route=`/knowledge/${a.category_slug}/${a.slug}`;
     const card=page.locator(`a[href="${route}"]`);
     await card.waitFor();
     assert.equal(await page.locator('a[href^="/knowledge/"]').count(),1,"Search finds exact new article");
     await card.click();
     await page.waitForURL("**"+route);
     await page.getByRole("heading",{level:1,name:a["title_"+lang],exact:true}).waitFor({timeout:30000});
     assert.equal(await page.locator("html").getAttribute("dir"),lang==="ar"?"rtl":"ltr");
     assert.equal(await page.locator(".article-body > section[id^='h-']").count(),a["content_"+lang].length);
     for(const s of a["content_"+lang]){
      assert.equal(await page.locator(".article-body").getByRole("heading",{level:2,name:s.heading,exact:true}).count(),1);
     }
     const faq=a[lang==="ar"?"faq":"faq_en"][0];
     await page.getByRole("button",{name:faq.q,exact:true}).click();
     await page.getByText(faq.a,{exact:true}).waitFor();
     const actualRefs=await page.locator("#refs a").evaluateAll(els=>els.map(el=>el.getAttribute("href")));
     assert.deepEqual(actualRefs,[...a.references,...a.related_links].map(x=>x.url));
     assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),"https://ahmedelmadni.com"+route);
     assert.match(await page.title(),new RegExp(a.title_ar.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"))); // Existing Arabic canonical SEO metadata.
     assert.ok(await page.locator('script[type="application/ld+json"]').count()>0);
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`overflow: ${a.slug} ${lang} ${width}`);
     await page.evaluate(()=>window.scrollTo({top:0,left:0,behavior:"instant"}));
     await page.waitForFunction(()=>scrollY<=2);
     await page.screenshot({path:path.join(dest,`${a.slug}-${lang}-${width}.png`)});
     evidence.push({slug:a.slug,lang,width,headings:a["content_"+lang].length,configuredSourceLinks:actualRefs.length,search:true,faq:true,seo:true,noOverflow:true});
     await page.goto(origin+"/library/articles",{waitUntil:"networkidle"});
     await search.waitFor();
    }
    assert.deepEqual(errors,[]);
   }finally{await context.close()}
  }
 }
}finally{await browser.close()}
await fs.writeFile(path.join(dest,"results.json"),JSON.stringify(evidence,null,2));
console.log("EDITORIAL_ARTICLES_OK="+JSON.stringify(evidence));
