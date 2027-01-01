import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const root = (path) => new URL("../../" + path, import.meta.url);
const source = (path) => readFileSync(root(path), "utf8");

test("footer articles entry routes to the actual library page", () => {
  const home = source("src/components/home/SiteChrome.tsx") + "\n" + source("src/components/home/ProfileSections.tsx");
  const articles = source("src/routes/library.articles.tsx");
  assert.match(home, /to: "\/library\/articles",\s*\n\s*label: isAr \? "المقالات والموارد"/);
  assert.doesNotMatch(home, /to: "\/articles"/);
  assert.match(articles, /createFileRoute\("\/library\/articles"\)/);
});

test("critical public routes and original CV asset exist", () => {
  for (const path of [
    "src/routes/auth.tsx",
    "src/routes/contact.tsx",
    "src/routes/request-service.tsx",
    "src/routes/tools.$toolId.tsx",
    "public/mycv.pdf",
  ]) {
    assert.ok(existsSync(root(path)), "Missing public resource: " + path);
  }
});

test("PDF export and print failures provide visible localized messages", () => {
  const tool = source("src/routes/tools.$toolId.tsx");
  assert.match(tool, /await exportToolReportPdf\(/);
  assert.match(tool, /toast\.success\(/);
  assert.match(tool, /toast\.error\(/);
  assert.match(tool, /تعذر تصدير تقرير PDF/);
  assert.match(tool, /Print if the error continues/);
});

test("WhatsApp handoff never reports a request as sent before user presses Send", () => {
  const form = source("src/components/home/RequestService.tsx");
  assert.match(form, /setWhatsappUrl\(url\)/);
  assert.match(form, /setHandoffReady\(true\)/);
  assert.match(form, /href=\{whatsappUrl\}/);
  assert.match(form, /begin_whatsapp_request/);
  assert.doesNotMatch(form, /"generate_lead"/);
  assert.doesNotMatch(form, /"تم إرسال طلبك"/);
  assert.match(form, /راجع الرسالة في واتساب واضغط إرسال/);
  assert.match(form, /لن يتم إرسالها حتى تضغط إرسال هناك/);
});

test("OAuth handles callback errors, code redirects, session restoration and thrown failures", () => {
  const auth = source("src/routes/auth.tsx");
  assert.match(auth, /params\.has\("code"\)/);
  assert.match(auth, /params\.get\("error_description"\)/);
  assert.match(auth, /supabase\.auth/);
  assert.match(auth, /\.getSession\(\)/);
  assert.match(auth, /onAuthStateChange/);
  assert.match(auth, /if \(result\.error\) throw result\.error/);
  assert.match(auth, /console\.error\("Google sign-in failed"/);
  assert.match(auth, /finally \{\s*setLoading\(false\)/);
});

test("Tool details resolve their registry only when the tool route loads", () => {
  const tool = source("src/routes/tools.$toolId.tsx");
  assert.doesNotMatch(tool, /import\s*\{[^}]*toolById[^}]*\}\s*from\s*"@\/lib\/tools-registry"/);
  assert.match(tool, /loader: async \(\{ params \}\) => \{\s*const \{ labelByCategory, toolById, TOOLS \} = await import\("@\/lib\/tools-registry"\)/);
  assert.match(tool, /const tool = toolById\(params\.toolId\);\s*if \(!tool\) throw notFound\(\)/);
  assert.match(tool, /TOOLS\.filter\(\(t\) => t\.category === tool\.category && t\.id !== tool\.id\)\.slice\(0, 3\)/);
  assert.match(tool, /return \{ tool, related, categoryLabel \}/);
  assert.match(tool, /const \{ tool, related, categoryLabel \} = Route\.useLoaderData\(\)/);
  assert.match(tool, /categoryLabel\[lang\]/);
  assert.match(tool, /head: \(\{ loaderData, params \}\)/);
});

test("Deferred Supabase authentication preserves the generated middleware contract", () => {
  const start = source("src/start.ts");
  const generated = source("src/integrations/supabase/auth-attacher.ts");
  const deferred = source("src/lib/deferred-supabase-auth.ts");
  assert.match(start, /functionMiddleware: \[attachDeferredSupabaseAuth\]/);
  assert.doesNotMatch(deferred, /import \{ supabase \} from/);
  assert.match(deferred, /await import\("@\/integrations\/supabase\/client"\)/);
  const authContract = /const \{ data \} = await supabase\.auth\.getSession\(\);[\s\S]*?const token = data\.session\?\.access_token;[\s\S]*?return next\(\{\s*headers: token \? \{ Authorization: `Bearer \$\{token\}` \} : \{\},/;
  assert.match(generated, authContract);
  assert.match(deferred, authContract);
  const guard = source("src/routes/_authenticated/route.tsx");
  assert.match(guard, /beforeLoad: async \(\) => \{\s*const \{ supabase \} = await import\("@\/integrations\/supabase\/client"\)/);
  assert.match(guard, /if \(error \|\| !data\.user\) throw redirect\(\{ to: "\/auth" \}\)/);
  const article = source("src/routes/knowledge.$categorySlug.$articleSlug.tsx");
  assert.match(article, /loader: async \(\{ params \}\) => \{\s*const \{ supabase: loaderClient \} = await import\("@\/integrations\/supabase\/client"\)/);
  assert.match(article, /await loaderClient\s*\.from\("kb_articles"\)/);
});

test("Shared home components defer remote queries and safely dispose auth subscriptions", () => {
  const home = source("src/components/home/SiteChrome.tsx") + "\n" + source("src/components/home/ProfileSections.tsx");
  assert.doesNotMatch(home, /import\s*\{\s*supabase\s*\}\s*from\s*"@\/integrations\/supabase\/client"/);
  assert.equal((home.match(/const \{ supabase \} = await import\("@\/integrations\/supabase\/client"\)/g) ?? []).length, 3);
  assert.match(home, /void import\("@\/integrations\/supabase\/client"\)\s*\.then\(\(\{ supabase \}\) => \{\s*if \(!active\) return/);
  assert.match(home, /return \(\) => \{\s*active = false;\s*unsubscribe\?\.\(\);\s*\}/);
  assert.match(home, /supabase\.auth\.getUser\(\)/);
  assert.match(home, /supabase\.auth\.onAuthStateChange/);
});

test("Homepage route metadata stays critical while its animated UI is code-split",()=>{
  const critical=source("src/routes/index.tsx");
  const lazy=source("src/routes/index.lazy.tsx");
  assert.match(critical,/createFileRoute\("\/"\)/);
  assert.match(critical,/head: \(\) => \(\{/);
  assert.match(critical,/rel: "canonical", href: "https:\/\/ahmedelmadni\.com\/"/);
  assert.match(critical,/rel: "preload", as: "image", href: profileImg/);
  assert.doesNotMatch(critical,/motion\/react|function Index\(|ServiceModal|SiteSearch/);
  assert.match(lazy,/createLazyFileRoute\("\/"\)\(\{ component: Index \}\)/);
  assert.match(lazy,/function Index\(\)/);
  assert.match(source("src/components/home/SiteChrome.tsx"),/function useIsAdmin\(\)/);
  assert.match(lazy,/from "motion\/react"/);
  assert.match(lazy,/<main className="homepage-layout relative z-10">/);
});

test("Shared site components never import the home route module",()=>{
  for(const path of ["src/components/SubPageShell.tsx","src/routes/about.tsx","src/routes/contact.tsx","src/components/home/SiteChrome.tsx","src/components/home/ProfileSections.tsx"]){
    assert.doesNotMatch(source(path),/from\s+["']@\/routes\/index(?:\.lazy)?["']/);
  }
  const chrome=source("src/components/home/SiteChrome.tsx");
  for(const name of ["Navbar","Footer","FloatingSocial"]) assert.ok(chrome.includes("export function "+name+"("));
  const profile=source("src/components/home/ProfileSections.tsx");
  for(const name of ["Experience","Skills","Contact"]) assert.ok(profile.includes("export function "+name+"("));
});

test("Software showcase follows vertical document scroll, not a manual horizontal strip", () => {
  const software = source("src/components/home/SoftwareEcosystem.tsx");
  assert.match(software, /useScroll\(\{\s*target: sectionRef/);
  assert.match(software, /useTransform\(scrollYProgress, \[0, 1\], \[0, cardCount - 1\]\)/);
  assert.match(software, /data-software-sticky className="sticky top-0/);
  assert.match(software, /data-software-active-id=\{activeSoftware\.id\}/);
  assert.match(software, /data-software-static/);
  assert.doesNotMatch(software, /overflow-x-auto|scrollBy\(|snap-mandatory|software-track"/);
});


test("Request service route keeps metadata and search validation separate from the shared form", () => {
  const critical = source("src/routes/request-service.tsx");
  const lazy = source("src/routes/request-service.lazy.tsx");
  assert.match(critical, /validateSearch:/);
  assert.match(critical, /head:/);
  assert.doesNotMatch(critical, /motion\/react|SERVICES_CATALOG|RequestService|SubPageShell/);
  assert.ok(lazy.includes('createLazyFileRoute("/request-service")'));
  assert.ok(lazy.includes("Route.useSearch()"));
  for (const path of ["src/routes/contact.tsx", "src/routes/services.tsx", "src/routes/request-service.lazy.tsx"]) {
    assert.ok(source(path).includes('from "@/components/home/RequestService"'));
    assert.ok(!source(path).includes('from "@/routes/request-service"'));
  }
});


test("VAT campaign links resolve the catalog ID and preserve the legacy alias", () => {
  const catalog = source("src/lib/services-catalog.ts");
  assert.match(catalog, /id: "vat-filing"/);
  assert.match(source("src/lib/service-search.ts"), /value === "vat-declaration" \? "vat-filing" : value/);
  for (const path of ["src/routes/request-service.tsx", "src/routes/services.tsx"]) {
    assert.match(source(path), /service: normalizeServiceId\(search.service\)/);
  }
  assert.match(source("src/routes/index.lazy.tsx"), /request-service\?service=vat-filing/);
});

test("Homepage motion keeps the full software catalog and makes project browsing manual", () => {
  const software = source("src/components/home/SoftwareEcosystem.tsx");
  const gallery = source("src/components/home/FeaturedProjects.tsx");
  const styles = source("src/styles.css");
  assert.match(software, /new Set\(\["oracle", "odoo", "al-shamel", "power-bi"\]\)/);
  assert.match(software, /min-h-\[280svh\]/);
  assert.match(software, /opacity: isActive \? 1 : backingOpacity/);
  assert.match(software, /<details[\s\S]*?<summary[\s\S]*?<SoftwareList lang=\{lang\} \/>/);
  assert.match(software, /SOFTWARE_ECOSYSTEM\.map/);
  assert.match(styles, /\(prefers-reduced-motion: no-preference\)[^{]*\{\s*\.software-motion-only/);
  assert.match(gallery, /viewport=\{\{ once: true, amount: 0\.2 \}\}/);
  assert.match(gallery, /direction \* \(ar \? -1 : 1\)/);
  assert.match(gallery, /aria-controls=\{id\}/);
  assert.doesNotMatch(`${gallery}\n${styles}`, /works-marquee|works-dup/);
});
