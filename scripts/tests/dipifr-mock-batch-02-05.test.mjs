import assert from "node:assert/strict";
import test from "node:test";
import { paper02 } from "../../src/data/dipifr-mock-paper-02.ts";
import { paper03 } from "../../src/data/dipifr-mock-paper-03.ts";
import { paper04 } from "../../src/data/dipifr-mock-paper-04.ts";
import { paper05 } from "../../src/data/dipifr-mock-paper-05.ts";
import { paper02Solutions } from "../../src/data/dipifr-mock-solution-02.ts";
import { paper03Solutions } from "../../src/data/dipifr-mock-solution-03.ts";
import { paper04Solutions } from "../../src/data/dipifr-mock-solution-04.ts";
import { paper05Solutions } from "../../src/data/dipifr-mock-solution-05.ts";
import { paper01 } from "../../src/data/dipifr-mock-paper-01.ts";
import { getStandardBySlug } from "../../src/data/ifrs-standards.ts";
import { storageKey } from "../../src/lib/dipifr-mock-engine.ts";

const sum = xs => xs.reduce((a,b)=>a+b,0);
const ar = /\p{Script=Arabic}/u;
const kits = [[paper02,paper02Solutions],[paper03,paper03Solutions],[paper04,paper04Solutions],[paper05,paper05Solutions]];
const requireBilingual = entry => {
  assert.ok(typeof entry.ar==="string" && ar.test(entry.ar), JSON.stringify(entry));
  assert.ok(typeof entry.en==="string" && entry.en.trim().length>0 && !ar.test(entry.en), JSON.stringify(entry));
};
test("Five paper IDs are stable, disjoint local storage namespaces",()=>{
  const papers=[paper01,...kits.map(k=>k[0])];
  assert.equal(new Set(papers.map(p=>p.id)).size,5);
  assert.equal(new Set(papers.map(p=>storageKey(p.id))).size,5);
});
for(const [paper,solutions] of kits){
  test(`Paper ${paper.number}: original English paper, marks, Arabic/English answers and exact solution coverage`,()=>{
    assert.equal(paper.id,`dipifr-mock-0${paper.number}`);
    assert.equal(paper.durationMinutes,195);
    requireBilingual(paper.title);
    assert.equal(paper.questions.length,4);
    assert.equal(solutions.length,4);
    assert.equal(paper.questions[0].parts.length,1);
    assert.ok([4,5].includes(paper.questions[0].exhibits.length));
    assert.equal(paper.questions[1].parts.at(-1).marks,5);
    assert.equal(sum(paper.questions[1].parts.slice(0,-1).map(p=>p.marks)),20);
    assert.equal(paper.questions[3].parts.length,3);
    assert.ok(paper.questions[3].parts.every(p=>p.marks>=7&&p.marks<=11));
    const ids=new Set(),markIds=new Set();
    let total=0;
    for(const [i,q] of paper.questions.entries()){
      assert.equal(q.number,i+1);
      assert.ok(!ids.has(q.id)); ids.add(q.id);
      assert.equal(sum(q.parts.map(p=>p.marks)),25);
      total+=sum(q.parts.map(p=>p.marks));
      assert.ok(q.exhibits.length>=3);
      assert.ok(q.standards.length>0);
      for(const e of q.exhibits){
        assert.ok(e.title.trim());
        assert.ok(e.paragraphs?.length||e.table?.rows.length);
        assert.doesNotMatch([e.title,...(e.paragraphs??[]),...(e.table?.headers??[]),...(e.table?.rows??[]).flat()].join(" "),ar);
        for(const row of e.table?.rows??[])assert.equal(row.length,e.table.headers.length);
      }
      const model=solutions.find(s=>s.questionId===q.id);
      assert.ok(model); assert.equal(model.parts.length,q.parts.length);
      assert.ok(model.links.length);
      for(const link of model.links){assert.match(link.href,/^(\/library\/(standards|glossary)|https:\/\/www\.ethicsboard\.org\/)/); if(link.href.startsWith("/library/standards/")) assert.ok(getStandardBySlug(link.href.split("/").at(-1)), link.href);requireBilingual(link.title);}
      for(const p of q.parts){
        assert.ok(!ids.has(p.id)); ids.add(p.id);
        assert.doesNotMatch(p.requirement,ar);
        const a=model.parts.find(x=>x.partId===p.id); assert.ok(a);
        assert.ok(a.show.length && a.explain.length && a.traps.length && a.marking.length);
        assert.equal(sum(a.marking.map(x=>x.marks)),p.marks);
        for(const e of [...a.show,...a.explain,...a.traps,...a.marking.map(x=>x.text)])requireBilingual(e);
        for(const mark of a.marking){assert.ok(!markIds.has(mark.id)); markIds.add(mark.id); assert.ok(mark.marks>0);}
        for(const t of a.tables??[]){
          requireBilingual(t.title);
          for(const row of t.rows){assert.equal(row.length,t.headers.length); for(const cell of row){assert.ok(typeof cell.ar==="string"&&typeof cell.en==="string");}}
        }
      }
    }
    assert.equal(total,100);
  });
}
