import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
test("General exam tool defers CMA and gates scoring and duplicate checks on the complete bank",()=>{
  const source=readFileSync(new URL("../../src/components/tools/ExamPrep.tsx",import.meta.url),"utf8");
  assert.doesNotMatch(source,/import\s*\{[^}]*CMA_LOCAL_QUESTIONS[^}]*\}\s*from/);
  assert.match(source,/await import\("@\/data\/cma-question-bank"\)/);
  assert.ok(source.includes('const cmaBankRequired=track==="CMA"||(mode==="upload"&&isAdmin)'));
  assert.ok(source.includes("enabled:cmaBankRequired"));
  assert.ok(source.includes('(track !== "CMA" || cmaReady)'));
  assert.ok(source.includes('mode === "quiz" && !cmaBlocked'));
  assert.ok(source.includes("if (!cmaReady)"));
  assert.ok(source.includes("!isAdmin || loading || !cmaReady || uploadText.trim().length < 20"));
  assert.ok(source.indexOf("for (const q of cmaBank.data??[])")<source.indexOf("for (const q of remote) if (!map.has(q.id))"));
  assert.ok(source.includes("cmaBank.refetch()"));
});
