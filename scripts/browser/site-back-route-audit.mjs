import assert from "node:assert/strict";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";
import { chromium } from "playwright";

const base = process.env.SITE_BACK_SMOKE_URL || "http://127.0.0.1:4173";
const out = path.resolve(process.env.SITE_BACK_SMOKE_ARTIFACTS || "artifacts/site-back-navigation");
await mkdir(out, { recursive: true });
const tree = await readFile("src/routeTree.gen.ts", "utf8");
const registered = [...tree.split("export interface FileRoutesByTo {")[1].split("}")[0].matchAll(/^\s*'([^']+)': typeof/gm)].map(m => m[1]);
const nonPages = registered.filter(r => r.startsWith("/api/") || r === "/sitemap.xml");
const dynamic = registered.filter(r => r.includes("$") && !nonPages.includes(r));
assert.deepEqual(dynamic.sort(), ["/knowledge/$categorySlug", "/knowledge/$categorySlug/$articleSlug", "/library/standards/$standardSlug", "/tools/$toolId"].sort(), "New dynamic UI route must be explicitly inventoried");
const protectedRoutes = registered.filter(r=> r === "/crm" || r === "/declarations" || r === "/admin" || r.startsWith("/admin/"));
const knowledgePaths = JSON.parse(await readFile("scripts/browser/site-back-knowledge-paths.json", "utf8"));
const categories = knowledgePaths.filter(p => p.split("/").length === 3).map((p,i)=>({id:`category-${i}`,slug:p.split("/")[2],name_ar:`تصنيف تجريبي ${i}`,name_en:`Fixture category ${i}`,icon:"BookOpen",description_ar:"اختبار تنقل محلي",description_en:"Local navigation fixture"}));
const articles = knowledgePaths.filter(p => p.split("/").length === 4).map((p,i)=>{
  const [, , cat, slug] = p.split("/");
  const c = categories.find(row=>row.slug===cat);
  assert.ok(c, "Every known article has a real catalogue route: "+p);
  return {id:`article-${i}`,slug,category_id:c.id,kb_categories:{slug:cat},status:"published",title_ar:`مقال اختبار ${i}`,title_en:`Fixture article ${i}`,excerpt_ar:"اختبار التنقل",excerpt_en:"Navigation test",published_at:"2026-12-30T00:00:00Z",updated_at:"2026-12-30T00:00:00Z",reading_minutes:1,author_name:"Fixture",content_ar:[{heading:"مثال محلي",paragraphs:["اختبار فقط"]}],content_en:[{heading:"Local fixture",paragraphs:["Test only"]}],faq:[],references:[],keywords:[]};
});
const fixturePath = path.join(out,"local-knowledge-fixture.json");
await writeFile(fixturePath, JSON.stringify({categories,articles}));
const fixture = spawn(process.execPath, ["scripts/browser/editorial-fixture-api.mjs"], {env:{...process.env,EDITORIAL_FIXTURE_JSON:fixturePath},stdio:"inherit"});
const results=[];
const liveScreens = new Set(["/","/about","/services","/request-service","/contact","/library","/library/articles","/library/books","/library/courses","/library/templates","/library/certifications","/library/cma","/library/standards","/library/standards/ias-37","/library/glossary","/library/dipifr-exams","/tools","/tools/vat","/tools/study-companion","/auth",knowledgePaths.find(p=>p.split("/").length===4)]);
const clean = p=>p.replace(/\/+$/,"")||"/";
function fallback(p){
  if (p === "/") return "/";
  if(p.startsWith("/library/standards/")||p==="/library/glossary")return "/library/standards";
  if(p==="/library/cma"||p==="/library/dipifr-exams")return "/library/certifications";
  if(p.startsWith("/library/"))return "/library";
  if(p.startsWith("/knowledge/"))return "/library/articles";
  if(p.startsWith("/tools/"))return "/tools";
  return "/";
}
function canonical(p){
  const pathname=clean(new URL(p,base).pathname);
  if(protectedRoutes.includes(pathname))return "/auth";
  if(["/certifications","/experience","/skills"].includes(pathname))return "/about";
  if(pathname==="/knowledge")return "/library/articles";
  return pathname;
}
async function waitURL(page, expected){
  await page.waitForURL(url=>clean(url.pathname)===expected,{timeout:30000});
}
async function checkButton(page, expected){
  const selector=page.locator("[data-site-back]");
  await selector.waitFor({state:"visible",timeout:30000});
  await page.waitForFunction(()=>document.querySelectorAll("[data-site-back]").length===1&&!document.querySelector("[data-site-back]").disabled);
  await selector.scrollIntoViewIfNeeded();
  const result=await selector.evaluate(el=>{
    const r=el.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
    return {header:!!el.closest("header"),reachable:el.contains(hit),width:r.width,height:r.height,action:el.getAttribute("data-site-back-action"),lang:el.lang,dir:el.dir,label:el.getAttribute("aria-label")};
  });
  assert.ok(result.header&&result.reachable&&result.height>=44&&result.width>=44, JSON.stringify(result));
  assert.equal(result.lang,"ar");
  assert.equal(result.dir,"rtl");
  assert.equal(result.label,"رجوع");
  assert.equal(clean(new URL(page.url()).pathname),expected);
  return result;
}
try{
  for(let i=0;i<40;i++){
    try{if((await fetch("http://127.0.0.1:54321/rest/v1/kb_categories")).ok)break;}catch{}
    await new Promise(resolve=>setTimeout(resolve,250));
  }
  assert.ok((await fetch("http://127.0.0.1:54321/rest/v1/kb_categories")).ok,"Fixture ready");
  const sitemap=await (await fetch(base+"/sitemap.xml")).text();
  const fromSitemap=[...sitemap.matchAll(/<loc>https:\/\/ahmedelmadni\.com([^<]*)<\/loc>/g)].map(m=>clean(m[1]));
  const standards=fromSitemap.filter(p=>p.startsWith("/library/standards/"));
  const tools=fromSitemap.filter(p=>p.startsWith("/tools/"));
  assert.equal(standards.length,43,"Every standard");
  assert.ok(tools.length>=40,"Tools registry rendered");
  const urls=[...new Set([...registered.filter(r=>!r.includes("$")&&!nonPages.includes(r)),...fromSitemap,...knowledgePaths,"/library/dipifr-exams#past-exams","/library/dipifr-exams#question-bank","/__back-audit-not-found"])];
  for(const route of registered.filter(r=>!r.includes("$")&&!nonPages.includes(r)))assert.ok(urls.includes(route));
  assert.ok(knowledgePaths.every(p=>urls.includes(p)));
  const browser=await chromium.launch({headless:true});
  try {
    // A fresh page per URL supplies a direct-entry history (no prior site).
    for(const width of [390,1440]){
      const tasks=width===390?urls:urls.filter(p=>liveScreens.has(p)||protectedRoutes.includes(p));
      let cursor=0;
      await Promise.all(Array.from({length:4},async()=>{
        const context=await browser.newContext({viewport:{width,height:840},deviceScaleFactor:1});
        await context.addInitScript(()=>{localStorage.setItem("global-lang","ar");localStorage.setItem("accounting-library-ifrs-language-v1","ar");localStorage.setItem("accounting-library-cma-language-v1","ar");sessionStorage.setItem("vat_banner_dismissed","1");});
        // Isolated acceptance must never call remote production services.
        await context.route("**/*",r=>{const origin=new URL(r.request().url()).origin;return origin===new URL(base).origin||origin==="http://127.0.0.1:54321"?r.continue():r.abort();});
        try{
          while(cursor<tasks.length){
            const route=tasks[cursor++],expected=canonical(route);
            const page=await context.newPage();
            try{
              const response=await page.goto(base+route,{waitUntil:"domcontentloaded",timeout:60000});
              assert.ok(response && (response.ok()||route==="/__back-audit-not-found"&&response.status()===404),`HTTP ${response?.status()}`);
              await waitURL(page,expected);
              if(expected==="/"){
                // The homepage shows the full navigation bar and intentionally has no back control.
                await page.waitForTimeout(600);
                assert.equal(await page.locator("[data-site-back]").count(),0,"Homepage must not render a back button");
                if(liveScreens.has(route)) await page.screenshot({path:path.join(out,`route-${width}-home.png`)});
                results.push({route,width,canonical:expected,home:true,passed:true});
                console.log("PASS",width,route,"-> no back (home)");
              }else{
                const control=await checkButton(page,expected);
                if(knowledgePaths.includes(route))await page.getByRole("heading",{level:1}).filter({hasText:/مقال اختبار|تصنيف تجريبي/}).waitFor({timeout:30000});
                if(liveScreens.has(route)) await page.screenshot({path:path.join(out,`route-${width}-${route.replace(/[^a-z0-9]+/gi,"-")||"home"}.png`)});
                // Button click is mandatory for every concrete path, not only presence.
                await page.locator("[data-site-back]").click();
                await waitURL(page,fallback(expected));
                results.push({route,width,canonical:expected,backTo:fallback(expected),protectedSignedOut:protectedRoutes.includes(route),control,passed:true});
                console.log("PASS",width,route,"->",fallback(expected));
              }
            }catch(error){
              results.push({route,width,passed:false,error:String(error)});
              console.error("FAIL",width,route,String(error));
              await page.screenshot({path:path.join(out,`fail-${width}-${route.replace(/[^a-z0-9]+/gi,"-")}.png`)}).catch(()=>{});
            }finally{await page.close();}
          }
        }finally{await context.close();}
      }));
    }
  }finally{await browser.close();}
  await writeFile(path.join(out,"all-route-results.json"),JSON.stringify({registered,nonPages,protectedRoutes,standards,tools,knowledgePaths,urls,results},null,2));
  console.log("All route audit:",JSON.stringify({urls:urls.length,checks:results.length,passed:results.filter(r=>r.passed).length,failed:results.filter(r=>!r.passed).map(({route,width,error})=>({route,width,error}))}));
  assert.ok(results.every(r=>r.passed), "Every inventoried route must pass");
}finally{fixture.kill();}
