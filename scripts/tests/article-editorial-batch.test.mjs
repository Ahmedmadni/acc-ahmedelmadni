import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";

const migration = new URL("../../supabase/migrations/20261223083000_editorial_accounting_practice_articles.sql",import.meta.url);
const sql = readFileSync(migration,"utf8");
const payload = sql.match(/\$editorial_batch\$([\s\S]*?)\$editorial_batch\$/);
assert.ok(payload,"Single canonical JSON seed");
export const batch = JSON.parse(payload[1]);
const ar = /\p{Script=Arabic}/u;
const labels = ["ifrs18-ias7-cash-flow-transition-bridge","zatca-electronic-credit-note-vat-reconciliation","ifrs15-construction-change-orders-claims","ias16-equipment-major-inspection-component-replacement"];
test("Four unique published-intent articles are staged for separate reviewer publication",()=>{
 assert.deepEqual(batch.map(x=>x.slug).sort(), [...labels].sort());
 assert.match(sql,/'pending_review'::public\.article_status/);
 assert.match(sql,/ON CONFLICT \(slug\) DO NOTHING/i);
 assert.doesNotMatch(sql,/\bUPDATE\s+public\.kb_articles|\bDELETE\s+FROM\s+public\.kb_articles/i);
 assert.equal(new Set(batch.map(x=>x.title_ar)).size,4);
});
test("Bilingual sections, SEO metadata, primary sources and official/internal URL types",()=>{
 for(const a of batch){
  assert.match(a.slug,/^[a-z0-9-]+$/); assert.ok(["ifrs","vat","financial-accounting"].includes(a.category_slug));
  assert.ok(ar.test(a.title_ar)); assert.ok(!ar.test(a.title_en)); assert.ok(ar.test(a.excerpt_ar)); assert.ok(!ar.test(a.excerpt_en));
  assert.ok(a.meta_title.length>10 && a.meta_title.length<=120); assert.ok(a.meta_description.length>30 && a.meta_description.length<=300);
  assert.ok(Number.isInteger(a.reading_minutes)&&a.reading_minutes>=3&&a.reading_minutes<=20);
  assert.ok(a.keywords.length>=3);
  assert.equal(a.content_ar.length,a.content_en.length);
  assert.ok(a.content_ar.length>=5);
  for(const lang of ["ar","en"]){
   assert.ok(a[`faq${lang==="en"?"_en":""}`].length>=2);
   for(const s of a["content_"+lang]){
    assert.ok(s.heading.length>2 && s.paragraphs.length>=1);
    assert.ok(s.paragraphs.every(p=>typeof p==="string"&&p.trim().length>10));
    assert.equal(ar.test(s.heading),lang==="ar");
   }
  }
  assert.ok(a.references.length>=2);
  for(const ref of a.references){
   assert.equal(new URL(ref.url).protocol,"https:");
   assert.ok(/(^|\.)(ifrs\.org|socpa\.org\.sa|zatca\.gov\.sa|uqn\.gov\.sa)$/.test(new URL(ref.url).hostname),ref.url);
   assert.ok(ref.label.length>3);
  }
  assert.ok(a.related_links.length>=1);
  for(const l of a.related_links){
   assert.match(l.url,/^https:\/\/ahmedelmadni\.com\/knowledge\/[a-z0-9-]+\/[a-z0-9-]+$/);
   assert.ok(!l.url.endsWith("/"+a.slug));
  }
 }
});

const expectFigures = (slug, figures) => {
 const a=batch.find(x=>x.slug===slug); assert.ok(a);
 for(const lang of ["ar","en"]){
  const body=a["content_"+lang].flatMap(s=>s.paragraphs).join(" ").replaceAll(",","");
  for(const value of figures)assert.ok(body.includes(String(value)),`${slug} ${lang}: missing independently checked ${value}`);
 }
};
test("IFRS18 / IAS7 restatement reconciles all three classifications and unchanged cash",()=>{
 const op=2800-1900-290+30;
 const pbt=op+40+24-75, net=pbt-110;
 const newOperating=op+120-30-90-50+70-100;
 const newInvesting=130-290+36+24;
 const newFinancing=240-180-70-60;
 const oldOperating=net+110+75-40-24+120-30-90-50+70-100-70+36+24;
 const oldInvesting=130-290,oldFinancing=240-180-60;
 assert.deepEqual([op,pbt,net,newOperating,newInvesting,newFinancing,oldOperating,oldInvesting,oldFinancing],[640,629,519,560,-100,-70,550,-160,0]);
 assert.equal(newOperating+newInvesting+newFinancing,390);
 assert.equal(oldOperating+oldInvesting+oldFinancing,390);
 assert.equal(210+390,600);
 expectFigures("ifrs18-ias7-cash-flow-transition-bridge",[640,704,629,519,560,550,100,70,390,600]);
});
test("Saudi electronic credit note: VAT, ledger and period reconciliation",()=>{
 const net=12500,tax=net*.15,gross=net+tax,discount=2500,vatCredit=discount*.15,credit=discount+vatCredit;
 assert.deepEqual([tax,gross,vatCredit,credit,gross-credit,9000-vatCredit-2400],[1875,14375,375,2875,11500,6225]);
 expectFigures("zatca-electronic-credit-note-vat-reconciliation",[12500,1875,14375,2500,375,2875,11500,6225]);
});
test("IFRS15 modification catch-up and constrained claim release",()=>{
 const old=3000000*960000/2400000,revised=3750000*960000/3200000,closing=3900000*1600000/3200000;
 assert.deepEqual([old,revised,revised-old,closing,closing-revised,closing-1600000],[1200000,1125000,-75000,1950000,825000,350000]);
 assert.equal(150000*.5,75000);assert.equal(900000+225000+825000,closing);
 expectFigures("ifrs15-construction-change-orders-claims",[1200000,1125000,75000,1950000,825000,350000,1050000]);
});
test("IAS16 replacement and major inspection derecognition: gross and net check",()=>{
 const cost=780000+300000+120000;const annual=780000/10+300000/5+120000/4;
 const accumulated=annual*3,opening=cost-accumulated;
 const derecognised=300000-60000*3+120000-30000*3;
 const additions=330000+132000;const dep=78000+66000+33000;
 const closing=opening-derecognised+additions-dep;
 assert.deepEqual([cost,annual,accumulated,opening,derecognised,additions,dep,closing],[1200000,168000,504000,696000,150000,462000,177000,831000]);
 assert.equal(cost-420000+additions-(accumulated-270000+dep),closing);assert.equal(derecognised+18000+dep,345000);
 expectFigures("ias16-equipment-major-inspection-component-replacement",[1200000,696000,150000,462000,177000,831000,1242000,411000,345000]);
});

test("No exact slug collision against the audited live catalogue or prior article migrations",()=>{
 const report=readFileSync(new URL("../../docs/EDITORIAL_BATCH_20261223.md",import.meta.url),"utf8");
 const live=report.match(/## Published catalogue[^\n]*\n([\s\S]*?)\n## Saved article seed inventory/)[1]
   .split("\n").filter(l=>l.startsWith("- https://ahmedelmadni.com/knowledge/")).map(l=>l.split("/").at(-1));
 const saved=report.split("## Saved article seed inventory")[1].split("\n").filter(l=>/^- [a-z0-9-]+$/.test(l)).map(l=>l.slice(2));
 assert.equal(new Set(live).size,62);assert.equal(new Set(saved).size,48);
 for(const a of batch){
  assert.ok(!live.includes(a.slug)&&!saved.includes(a.slug));
  for(const link of a.related_links)assert.ok(live.includes(link.slug));
 }
 assert.match(report,/Rejected entirely before insertion/);
});
