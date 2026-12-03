import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import ts from "typescript";

async function loadTypeScript(path, dependencies = {}) {
  const text = await readFile(path, "utf8");
  const compiled = ts.transpileModule(text, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const module = { exports: {} };
  vm.runInNewContext(compiled, {
    module, exports: module.exports,
    require: (id) => { if (Object.prototype.hasOwnProperty.call(dependencies, id)) return dependencies[id]; throw Error("Unexpected runtime dependency " + id); },
  }, { filename: path });
  return module.exports;
}

const notebook = await loadTypeScript("src/lib/study-notebook.ts");
const recognizer = await loadTypeScript("src/lib/study-notebook-recognition.ts");
const notebookWidgets = await loadTypeScript("src/lib/study-notebook-widgets.ts");

test("CMA and IFRS notebooks start with separate blank pages and a local-only storage key", () => {
  const state = notebook.emptyNotebook();
  assert.equal(state.version, 1);
  assert.equal(state.pages.cma.length, 1);
  assert.equal(state.pages.standards.length, 1);
  assert.notEqual(state.pages.cma[0].id, state.pages.standards[0].id);
  assert.notEqual(state.activePage.cma, state.activePage.standards);
  assert.match(notebook.NOTEBOOK_STORAGE_KEY, /notebook/);
  assert.deepEqual(JSON.parse(JSON.stringify(notebook.normalizeNotebook(state))), JSON.parse(JSON.stringify(state)));
});

test("Local pages round-trip text, two writing directions, paper types and strokes without altering ink", () => {
  const store = notebook.emptyNotebook();
  const cma = store.pages.cma[0];
  Object.assign(cma, {
    text: "FV = 100 / 1.05\nصافي القيمة الحالية",
    title: "NPV  — الفصل الثالث",
    size: "A5", pattern: "dots", shade: "blue", spacing: 54,
    typeface: "handwritten", direction: "rtl",
    strokes: [{
      id: "ink-test", color: "#24334a", width: 2.9,
      points: [{ x: 10, y: 20, pressure: .75, t: 1 },
        { x: 21, y: 33, pressure: .4, t: 15 }],
    }],
  });
  const parsed = notebook.normalizeNotebook(JSON.parse(JSON.stringify(store)));
  assert.equal(parsed.pages.cma[0].text, cma.text);
  assert.equal(parsed.pages.cma[0].direction, "rtl");
  assert.equal(parsed.pages.cma[0].size, "A5");
  assert.equal(parsed.pages.cma[0].pattern, "dots");
  assert.equal(parsed.pages.cma[0].shade, "blue");
  assert.equal(parsed.pages.cma[0].spacing, 54);
  assert.equal(parsed.pages.cma[0].strokes[0].points[1].pressure, .4);
  assert.equal(parsed.pages.standards[0].text, "");
});

test("Bad/legacy notebook storage is safely ignored; oversized and malformed input is bounded", () => {
  assert.equal(notebook.normalizeNotebook(null).pages.cma.length, 1);
  assert.equal(notebook.normalizeNotebook({ version: 9 }).pages.standards.length, 1);
  const malformed = {
    version: 1,
    activePage: { cma: "missing" },
    pages: { cma: [{
      id: "good",
      title: "A".repeat(300),
      text: "x".repeat(20000),
      size: "invalid",
      shade: "invalid",
      spacing: -100,
      strokes: [{
        id: "drawing", color: "javascript:alert(1)", width: 500,
        points: [{ x: 999999, y: -100, pressure: 900, t: 0 }],
      }],
    }], standards: [] },
  };
  const safe = notebook.normalizeNotebook(malformed);
  assert.equal(safe.pages.cma[0].id, "good");
  assert.equal(safe.activePage.cma, "good");
  assert.equal(safe.pages.cma[0].title.length, 90);
  assert.equal(safe.pages.cma[0].text.length, notebook.MAX_NOTE_TEXT_LENGTH);
  assert.equal(safe.pages.cma[0].size, "A4");
  assert.equal(safe.pages.cma[0].shade, "ivory");
  assert.equal(safe.pages.cma[0].spacing, 30);
  assert.equal(safe.pages.cma[0].strokes[0].color, "#24334a");
  assert.equal(safe.pages.cma[0].strokes[0].width, 26);
  assert.equal(safe.pages.cma[0].strokes[0].points[0].x, notebook.NOTEBOOK_DESIGN_WIDTH);
});

test("Ruled, graph, dotted and blank paper have distinct patterns and customizable gap", () => {
  for (const size of ["A4", "A5", "Letter"]) {
    assert.ok(notebook.NOTEBOOK_SIZES[size].height > 900);
    assert.ok(notebook.NOTEBOOK_SIZES[size].maxWidth.endsWith("%"));
  }
  const ruled = notebook.notebookPaperBackground("ruled", "ivory", 21);
  const grid = notebook.notebookPaperBackground("grid", "cream", 25);
  const dots = notebook.notebookPaperBackground("dots", "blue", 36);
  const blank = notebook.notebookPaperBackground("blank", "white", 20);
  assert.match(ruled.backgroundSize, /21px/);
  assert.match(grid.backgroundSize, /25px/);
  assert.match(dots.backgroundSize, /36px/);
  assert.match(grid.backgroundImage, /linear-gradient/);
  assert.match(dots.backgroundImage, /radial-gradient/);
  assert.doesNotMatch(blank.backgroundImage, /linear-gradient/);
});

test("Smooth path retains original points and avoids jagged corner-to-corner-only rendering", () => {
  const points = [
    { x: 0, y: 0, pressure: .5, t: 0 },
    { x: 20, y: 25, pressure: .9, t: 50 },
    { x: 50, y: 30, pressure: .6, t: 90 },
    { x: 60, y: 45, pressure: .5, t: 120 },
  ];
  const snapshot = JSON.stringify(points);
  assert.match(notebook.pageStrokePath(points), /^M 0 0 Q/);
  assert.match(notebook.pageStrokePath(points), /L 60 45$/);
  assert.match(notebook.pageStrokePath([points[0]]), /^M/);
  assert.equal(notebook.pageStrokePath([]), "");
  assert.equal(JSON.stringify(points), snapshot);
});

test("Device-only recognition reports unsupported devices instead of silently inventing a transcription", async () => {
  assert.equal(recognizer.supportsLocalHandwritingRecognition({}, {}), false);
  await assert.rejects(
    recognizer.recognizeNotebookInk([{
      id: "a", color: "#000000", width: 2,
      points: [{ x: 12, y: 50, pressure: .5, t: 0 }],
    }], "ltr", {}, {}),
    /unavailable/,
  );
});

test("Supported browser receives the original ink points and only previews its prediction", async () => {
  const received = [];
  let finished = 0, cleared = 0, requested = null;
  class MockStroke { addPoint(point) { received.push(point); } }
  const nav = {
    async createHandwritingRecognizer(settings) {
      requested = settings.languages[0];
      return {
        startDrawing() {
          return {
            addStroke() {},
            async getPrediction() { return [{ text: "  Accrual income " }, { text: "Accrual incomes" }]; },
            clear() { cleared++; },
          };
        },
        finish() { finished++; },
      };
    },
  };
  const strokes = [{
    id: "a", color: "#000000", width: 2,
    points: [{ x: 12, y: 50, pressure: .5, t: 0 }, { x: 35, y: 52, pressure: .9, t: 12 }],
  }];
  const result = await recognizer.recognizeNotebookInk(strokes, "ltr", nav, { HandwritingStroke: MockStroke });
  assert.equal(requested, "en");
  assert.equal(result[0], "Accrual income");
  assert.equal(result[1], "Accrual incomes");
  assert.equal(received.length, 2);
  assert.equal(received[1].t, 12);
  assert.equal(finished, 1);
  assert.equal(cleared, 1);
  assert.equal(strokes[0].points.length, 2, "Recognition does not erase any original ink");
});

test("Sidebar exists only for CMA and IFRS, leaves mobile lessons unobstructed and offers backups", async () => {
  const [route, component] = await Promise.all([
    readFile("src/routes/library.tsx", "utf8"),
    readFile("src/components/library/StudyNotebook.tsx", "utf8"),
  ]);
  assert.match(route, /\{studySection && \(/);
  assert.match(route, /<StudyNotebook/);
  assert.match(route, /data-study-split/);
  assert.match(route, /min-\[900px\]:grid/);
  assert.match(route, /gridTemplateColumns:/);
  assert.match(route, /<Outlet \/>/);
  assert.doesNotMatch(route, /xl:pe-\[416px\]/, "Notebook must not be a fixed overlay with artificial article padding");
  assert.match(component, /NOTEBOOK_STORAGE_KEY/);
  assert.match(component, /localStorage\.setItem/);
  assert.match(component, /onPointerDown=\{pointerDown\}/);
  assert.match(component, /onPointerMove=\{pointerMove\}/);
  assert.match(component, /recognizeNotebookInk\(page\.strokes\.filter/);
  assert.match(component, /keepOriginalInk \? \{\} : \{ strokes: \[\] \}/,
    "Recognized text should not delete diagrams or writing by default");
  assert.match(component, /onSplit=\{splitCurrentPage\}/);
  assert.match(component, /min-\[900px\]:sticky/);
  assert.match(component, /overflow-y-auto/);
  assert.match(component, /application\/json/);
});

test("Eraser hits line segments between sampled stylus points and ignores distant ink", () => {
  const strokes = [
    { id:"horizontal", width:3, points:[{x:10,y:20},{x:110,y:20}] },
    { id:"vertical", width:3, points:[{x:300,y:300},{x:300,y:420}] },
  ];
  assert.equal(notebook.nearestInkStrokeIndex(strokes, 63, 22, 15), 0);
  assert.equal(notebook.nearestInkStrokeIndex(strokes, 303, 370, 15), 1);
  assert.equal(notebook.nearestInkStrokeIndex(strokes, 200, 200, 15), -1);
  assert.equal(notebook.nearestInkStrokeIndex([], 40, 20), -1);
});

test("Restoring backup rejects unrelated JSON and preserves section pages and active selection", () => {
  assert.throws(() => notebook.validateNotebookBackup(null), /Invalid study notebook backup/);
  assert.throws(() => notebook.validateNotebookBackup({ version:1, pages: { cma:[] } }), /Invalid study notebook backup/);
  const original=notebook.emptyNotebook();
  original.pages.cma.push(notebook.createNotebookPage("another", "rtl"));
  original.activePage.cma="another";
  original.pages.standards[0].text="IFRS 17 note";
  const restored=notebook.validateNotebookBackup(JSON.parse(JSON.stringify(original)));
  assert.equal(restored.pages.cma.length, 2);
  assert.equal(restored.activePage.cma, "another");
  assert.equal(restored.pages.standards[0].text, "IFRS 17 note");
});

test("Handwriting timestamps stay monotonic across multiple legacy strokes, without changing ink", async () => {
  const received = [];
  let cleared = 0, finished = 0;
  class Stroke {
    addPoint(point) { received.push(point); }
  }
  const nav = { async createHandwritingRecognizer() { return {
    startDrawing() { return {
      addStroke() {},
      getPrediction: async () => [{ text: "hello" }],
      clear() { cleared++; },
    }; },
    finish() { finished++; },
  }; } };
  const strokes = [
    { id: "old1", points: [{ x: 1, y: 2, t: 0 }, { x: 2, y: 2, t: 30 }] },
    { id: "old2", points: [{ x: 9, y: 2, t: 0 }, { x: 11, y: 2, t: 10 }] },
  ];
  const before=JSON.stringify(strokes);
  const predicted=await recognizer.recognizeNotebookInk(strokes, "ltr", nav, { HandwritingStroke: Stroke });
  assert.equal(predicted[0], "hello");
  assert.deepEqual(received.map(point => point.t), [0,30,50,60]);
  assert.equal(JSON.stringify(strokes), before);
  assert.equal(cleared,1);
  assert.equal(finished,1);
});

test("Regression against basic press-and-release eraser and desktop modal-open mismatch", async () => {
  const component=await readFile("src/components/library/StudyNotebook.tsx","utf8");
  assert.match(component,/activeEraser\.current = e\.pointerId/);
  assert.match(component,/nearestInkStrokeIndex\(strokeBuffer\.current/);
  assert.match(component,/if \(tool === "eraser" && activeEraser\.current === e\.pointerId\)/);
  assert.match(component,/startTime\.current = e\.timeStamp/);
  assert.match(component,/if \(!startTime\.current\) startTime\.current = e\.timeStamp;/);
  assert.match(component,/window\.matchMedia\("\(min-width: 900px\)"\)\.matches/);
  assert.match(component,/validateNotebookBackup\(JSON\.parse\(await file\.text\(\)\)\)/);
  assert.match(component,/if \(saved\) setStore\(validateNotebookBackup\(JSON\.parse\(saved\)\)\)/,
    "Unrecognized stored data must not be silently replaced with the empty template");
  assert.match(component,/if \(!hydrated \|\| !storageWritable\) return;/,
    "Storage writes must not destroy an unreadable prior notebook");
  assert.match(component,/setStorageWritable\(true\)/,
    "Users can restore a valid backup and resume saving");
  assert.match(component,/bottom-5 right-5/,
    "Open notebook control must not collide with bottom-left Focus Mode in RTL");
  assert.match(component,/window\.confirm/);
});

test("Overflow split retains every bilingual character, whitespace and original paper notes", () => {
  const original="IAS 2 — inventory measurement\nتُقاس بالتكلفة\nMore English notes after a paragraph.";
  for (const requested of [4, 20, 30, 45, 58, original.length - 1]) {
    const pages=notebook.splitNotebookText(original,requested);
    assert.ok(pages && pages.first.length >= 1 && pages.continuation.length >= 1);
    assert.equal(pages.first+pages.continuation,original,
      "Page continuation must not drop a single space, newline or Arabic character");
  }
  assert.equal(notebook.splitNotebookText("",12),null);
  assert.equal(notebook.splitNotebookText("a",1),null);
  assert.equal(notebook.splitNotebookText("hello",NaN),null);
  const continuous="X".repeat(120);
  const split=notebook.splitNotebookText(continuous,90);
  assert.equal(split.first.length,90);
  assert.equal(split.continuation.length,30);
});

test("Notebook continues excess text to a following page, preserving existing ink and all lesson content", async () => {
  const [layout,component] = await Promise.all([
    readFile("src/routes/library.tsx","utf8"),
    readFile("src/components/library/StudyNotebook.tsx","utf8"),
  ]);
  assert.match(layout,/data-study-main/);
  assert.match(layout,/data-study-split/);
  assert.match(layout,/dockWidth=\{notebookWidth\}/);
  assert.match(component,/lastFittingTextIndex\(editor, page\.text\)/);
  assert.match(component,/editor\.scrollHeight <= editor\.clientHeight \+ 2/);
  assert.match(component,/updated\[index\] = \{ \.\.\.updated\[index\], text: split\.first/);
  assert.match(component,/updated\.splice\(index \+ 1, 0, continuationPage\)/);
  assert.match(component,/text: split\.continuation/);
  assert.match(component,/canAddPage=\{sectionPages\.length < MAX_NOTEBOOK_PAGES\}/);
  assert.match(component,/min-\[900px\]:sticky/);
  assert.match(component,/min-\[900px\]:top-16/);
  assert.match(component,/dockWidth\}/);
});

test("Stylus shape tools are vector paths and eraser can hit drawn shape outlines", () => {
  const one={ x:10,y:10,pressure:.5,t:0 };
  const two={ x:110,y:90,pressure:.5,t:50 };
  const base={ id:"shape",color:"#24334a",width:2,points:[one,two] };
  assert.match(notebook.notebookStrokePath({ ...base, kind:"line" }), /L 110 90/);
  const box=notebook.notebookStrokePath({ ...base, kind:"rectangle" });
  assert.match(box, /L 110 10 L 110 90 L 10 90 Z/);
  assert.match(notebook.notebookStrokePath({ ...base, kind:"ellipse" }), / a /);
  const rectStroke={...base,kind:"rectangle"};
  const ellipseStroke={...base,kind:"ellipse"};
  assert.equal(notebook.nearestInkStrokeIndex([rectStroke], 55, 10, 8), 0,
    "Eraser hits middle of rectangle top edge rather than only stored endpoints");
  assert.equal(notebook.nearestInkStrokeIndex([ellipseStroke], 110, 50, 8), 0,
    "Eraser hits ellipse right-hand outline");
  const page=notebook.emptyNotebook();
  page.pages.cma[0].strokes=[{...base,kind:"highlighter",width:18,color:"#f6d94e"}];
  const normalized=notebook.normalizeNotebook(page);
  assert.equal(normalized.pages.cma[0].strokes[0].kind,"highlighter");
  assert.equal(normalized.pages.cma[0].strokes[0].width,18);
});

test("PDF exporter uses existing local dependencies and renders full page size with notes and ink", async () => {
  const lib=await loadTypeScript("src/lib/study-notebook-pdf.ts",
    { "@/lib/study-notebook": notebook, "@/lib/study-notebook-widgets": notebookWidgets, "@/lib/study-notebook-flow": flowTools });
  const dim=JSON.parse(JSON.stringify(lib.STUDY_NOTEBOOK_PDF_MM));
  assert.deepEqual(dim,{A4:[210,297],A5:[148,210],Letter:[215.9,279.4]});
  assert.equal(lib.printableInkStyle({kind:"highlighter",color:"#f6d94e",width:18}).opacity,"0.32");
  assert.equal(lib.printableInkStyle({kind:"pen",color:"#222222",width:2}).opacity,"0.95");
  const source=await readFile("src/lib/study-notebook-pdf.ts","utf8");
  assert.match(source,/import\("html2canvas-pro"\)/);
  assert.match(source,/import\("jspdf"\)/);
  assert.match(source,/text\.textContent = page\.text/);
  assert.match(source,/notebookStrokePath\(stroke\)/);
  assert.match(source,/pdf\.addImage\(/);
  assert.match(source,/pdf\.save\(filename\)/);
  assert.match(source,/for \(let index = 0; index < pages\.length; index\+\+\)/);
  assert.match(source,/node\.remove\(\)/);
  assert.match(source,/printRoot\.remove\(\)/);
});

test("Page management, in-panel search, PDF buttons, undo/redo and color tools have working handlers", async () => {
  const component=await readFile("src/components/library/StudyNotebook.tsx","utf8");
  assert.match(component,/function duplicatePage\(\)/);
  assert.match(component,/function movePage\(step: -1 \| 1\)/);
  assert.match(component,/function undoInk\(\)/);
  assert.match(component,/function redoInk\(\)/);
  assert.match(component,/function savePdf\(allPages: boolean\)/);
  assert.match(component,/exportStudyNotebookPdf\(allPages \? sectionPages : \[current\]/);
  assert.match(component,/onClick=\{duplicatePage\}/);
  assert.match(component,/onClick=\{\(\) => movePage\(-1\)\}/);
  assert.match(component,/onClick=\{\(\) => movePage\(1\)\}/);
  assert.match(component,/onClick=\{undoInk\}/);
  assert.match(component,/onClick=\{redoInk\}/);
  assert.match(component,/setPageSearch\(event\.target\.value\)/);
  assert.match(component,/page\.title \+ " " \+ page\.text/);
  assert.match(component,/\["type", "pen", "highlighter", "eraser", "line", "rectangle", "ellipse", "select"\]/);
  assert.match(component,/kind: tool,/);
  assert.match(component,/opacity=\{stroke\.kind === "highlighter"/);
});

test("Older handwritten notes hydrate with empty movable objects, preserving all original ink", () => {
  const store = notebook.emptyNotebook();
  const ink = {
    id: "legacy-pen", color: "#24334a", width: 3,
    points: [{x: 21, y: 33, pressure: .6, t: 0}],
  };
  store.pages.cma[0].strokes = [ink];
  delete store.pages.cma[0].objects;
  const hydrated = notebook.normalizeNotebook(store);
  assert.equal(hydrated.pages.cma[0].strokes.length, 1);
  assert.equal(hydrated.pages.cma[0].strokes[0].id, ink.id);
  assert.equal(hydrated.pages.cma[0].objects.length, 0);
});

test("Local image source validator rejects remote addresses, SVG, scripts and oversize data", () => {
  assert.equal(notebook.validNotebookImageSrc("https://example.com/x.png"), false);
  assert.equal(notebook.validNotebookImageSrc("data:image/svg+xml;base64,PHN2Zz4="), false);
  assert.equal(notebook.validNotebookImageSrc("data:text/html;base64,PHA+"), false);
  assert.equal(notebook.validNotebookImageSrc("data:image/webp;base64,AA=="), true);
  assert.equal(notebook.validNotebookImageSrc("data:image/png;base64,AAAA".repeat(100000)), false);
});

test("Notebook image/sticker persistence clamps geometry and rejects dangerous inputs", () => {
  const original=notebook.emptyNotebook();
  original.pages.cma[0].objects=[
    { id:"safe-sticker", kind:"sticker", label:"🧮", x:900, y:-20, width:200, height:120 },
    { id:"safe-image", kind:"image", src:"data:image/png;base64,AA==", x:60, y:90, width:200, height:150 },
    { id:"external", kind:"image", src:"https://example.com/image.png", x:0, y:0, width:50, height:50 },
    { id:"svg", kind:"image", src:"data:image/svg+xml;base64,AA==", x:0, y:0, width:50, height:50 },
    { id:"safe-sticker", kind:"sticker", label:"duplicate", x:0, y:0, width:50, height:50 },
  ];
  const normalized=notebook.normalizeNotebook(original).pages.cma[0].objects;
  assert.equal(normalized.length,2);
  assert.equal(normalized[0].x,560);
  assert.equal(normalized[0].y,0);
  assert.equal(normalized[1].src,"data:image/png;base64,AA==");
  assert.equal(normalized[1].kind,"image");
  const copy=notebook.validateNotebookBackup(JSON.parse(JSON.stringify(notebook.normalizeNotebook(original))));
  assert.equal(copy.pages.cma[0].objects.length,2);
});

test("Moving and resizing freehand ink maintains point shape and stays within sheet coordinates", () => {
  const stroke={id:"draw1",kind:"pen",color:"#24334a",width:3,points:[
    {x:100,y:200,pressure:.6,t:0},
    {x:140,y:220,pressure:.8,t:20},
    {x:180,y:260,pressure:.5,t:40},
  ]};
  const original=JSON.stringify(stroke);
  const moved=notebook.transformNotebookStroke(stroke,{x:130,y:240,width:80,height:60},1075);
  assert.equal(moved.points[0].x,130);
  assert.equal(moved.points[0].y,240);
  assert.equal(moved.points[2].x,210);
  assert.equal(moved.points[2].y,300);
  const resized=notebook.transformNotebookStroke(stroke,{x:100,y:200,width:160,height:120},1075);
  assert.equal(resized.points[2].x,260);
  assert.equal(resized.points[2].y,320);
  const bounded=notebook.transformNotebookStroke(stroke,{x:750,y:1000,width:160,height:120},1075);
  assert.ok(bounded.points.every(p=>p.x>=0&&p.x<=760&&p.y>=0&&p.y<=1075));
  assert.equal(JSON.stringify(stroke),original,"Editing a selection does not mutate the source stroke");
});

test("Sticker collections and image import run locally with a restricted raster pipeline", async () => {
  const content=await readFile("src/lib/study-notebook-stickers.ts","utf8");
  assert.match(content,/NOTEBOOK_STICKER_GROUPS/);
  for(const category of ["accounting","study","medical","markers"]) assert.match(content,new RegExp('id: "'+category+'"'));
  assert.match(content,/image\/png/);
  assert.match(content,/image\/jpeg/);
  assert.match(content,/image\/webp/);
  assert.match(content,/file\.size > 8_000_000/);
  assert.match(content,/canvas\.toDataURL\("image\/webp"/);
  assert.match(content,/URL\.revokeObjectURL\(url\)/);
});

test("Paper controls expose select, image upload and stickers without a standalone notebook page", async () => {
  const [component,layout,pdf] = await Promise.all([
    readFile("src/components/library/StudyNotebook.tsx","utf8"),
    readFile("src/routes/library.tsx","utf8"),
    readFile("src/lib/study-notebook-pdf.ts","utf8"),
  ]);
  assert.match(layout,/data-study-split/);
  assert.match(layout,/data-study-main/);
  assert.match(component,/\["type", "pen", "highlighter", "eraser", "line", "rectangle", "ellipse", "select"\]/);
  assert.match(component,/function addSticker\(label: string\)/);
  assert.match(component,/function importImage\(file: File\)/);
  assert.match(component,/onPointerDown=\{\(event\) => startObjectSelection\(event, object\)\}/);
  assert.match(component,/selectionDrag\.current/);
  assert.match(component,/transformNotebookStroke/);
  assert.match(component,/selectedStrokeId/);
  assert.match(component,/onChange\(\{ objects: page\.objects\.map/);
  assert.match(component,/setTool\("select"\)/);
  assert.match(pdf,/for \(const object of page\.objects \?\? \[\]\)/);
  assert.match(pdf,/img\.src = object\.src/);
  assert.match(pdf,/sticker\.textContent = object\.label/);
  assert.match(pdf,/node\.querySelectorAll\("img"\)/);
});

test("Six accounting study-widget templates are truly editable bilingual paper objects", async () => {
  const widgets = await loadTypeScript("src/lib/study-notebook-widgets.ts");
  const ids = widgets.STUDY_WIDGET_TEMPLATES.map(t => t.id);
  assert.deepEqual(Array.from(ids), ["sticky","formula","checklist","journal","taccount","comparison"]);
  assert.equal(new Set(ids).size, 6);
  for (const template of widgets.STUDY_WIDGET_TEMPLATES) {
    const widget = widgets.createStudyWidget(template.id, "widget-"+template.id, "en");
    assert.ok(["sticky","formula","checklist","table"].includes(widget.kind));
    assert.ok(widget.width >= 250 && widget.height >= 150);
    assert.ok(widget.label.length >= 1);
    const result = notebook.validateNotebookBackup({
      version: 1,
      pages: { cma: [{...notebook.createNotebookPage("test"),objects:[widget]}],
        standards: [notebook.createNotebookPage("ifrs")] },
      activePage: {cma:"test",standards:"ifrs"},
    });
    assert.equal(result.pages.cma[0].objects.length, 1, "Persist " + template.id);
    assert.equal(result.pages.cma[0].objects[0].kind, widget.kind);
  }
  const journal = widgets.createStudyWidget("journal", "j", "en");
  assert.deepEqual(Array.from(journal.cells[0]), ["Account", "Debit", "Credit"]);
  const account = widgets.createStudyWidget("taccount","t","ar");
  assert.deepEqual(Array.from(account.cells[0]), ["مدين","دائن"]);
  const checklist = widgets.createStudyWidget("checklist", "cl", "en");
  assert.equal(checklist.items.length, 3);
  assert.equal(checklist.items.every(i=>i.checked===false), true);
  assert.match(widgets.studyWidgetSearchText(journal), /Debit/);
  assert.match(widgets.studyWidgetSearchText(checklist), /questions/);
  const formula = widgets.createStudyWidget("formula", "f", "en");
  assert.match(formula.label, /^PV = FV/);
});

test("Persisted widget content limits text, rows, columns and checkbox count", () => {
  const stored=notebook.emptyNotebook();
  const long="A".repeat(700);
  stored.pages.cma[0].objects=[
    {id:"sticky",kind:"sticky",x:10,y:15,width:280,height:220,tone:"nonsense",label:long},
    {id:"formula",kind:"formula",x:10,y:15,width:280,height:220,label:long},
    {id:"checklist",kind:"checklist",x:10,y:15,width:290,height:280,label:long,
     items:Array.from({length:25},(_,i)=>({text:long,checked:i%2===0}))},
    {id:"table",kind:"table",x:10,y:15,width:300,height:280,label:long,
     cells:Array.from({length:16},()=>Array.from({length:8},()=>long))},
    {id:"unknown",kind:"script",x:10,y:15,width:300,height:200,label:"unsafe"},
  ];
  const safe=notebook.normalizeNotebook(stored).pages.cma[0].objects;
  assert.equal(safe.length, 4);
  assert.equal(safe[0].tone,"yellow");
  assert.equal(safe[0].label.length,notebook.MAX_WIDGET_TEXT_LENGTH);
  assert.equal(safe[1].label.length,notebook.MAX_WIDGET_TEXT_LENGTH);
  assert.equal(safe[2].items.length,notebook.MAX_WIDGET_ITEMS);
  assert.equal(safe[2].items[0].text.length,notebook.MAX_WIDGET_CELL_LENGTH);
  assert.equal(safe[2].items[0].checked,true);
  assert.equal(safe[3].cells.length,notebook.MAX_WIDGET_ROWS);
  assert.equal(safe[3].cells[0].length,notebook.MAX_WIDGET_COLS);
  assert.equal(safe[3].cells[0][0].length,notebook.MAX_WIDGET_CELL_LENGTH);
  const json=JSON.stringify(safe);
  assert.ok(json.length < 14000,"Large or malicious text is bounded");
});

test("Study cards are editable in the side panel and reproduced as text in PDF", async () => {
  const [component,pdf] = await Promise.all([
    readFile("src/components/library/StudyNotebook.tsx","utf8"),
    readFile("src/lib/study-notebook-pdf.ts","utf8"),
  ]);
  for(const phrase of [
    "function addStudyElement(template: StudyWidgetTemplate)",
    "STUDY_WIDGET_TEMPLATES.map(template",
    "function editSelectedObject(patch: Partial<NotebookObject>)",
    "selectedObject.kind === \"checklist\"",
    "selectedObject.kind === \"table\"",
    "selectedObject.items ?? []",
    "selectedObject.cells ?? []",
    "MAX_WIDGET_ROWS",
    "MAX_WIDGET_ITEMS",
    "setShowStudyWidgets(false)",
    "studyWidgetSearchText",
    "StudyNotebookEditableWidget",
  ]) assert.ok(component.includes(phrase),"Missing functional widget UI: "+phrase);
  for(const phrase of [
    '["sticky", "formula", "checklist", "table"].includes(object.kind)',
    'entry.textContent = cell',
    'title.textContent = object.label',
    'item.checked ? "☑" : "☐"',
  ]) assert.ok(pdf.includes(phrase),"Missing printable editable widget: "+phrase);
  assert.ok(!pdf.includes("innerHTML"), "Study content must not be interpreted as HTML");
  const layout=await readFile("src/routes/library.tsx","utf8");
  assert.match(layout,/data-study-split/,"Study notes remain adjacent to CMA/IFRS lesson route");
});

test("Study elements render actual editable textareas, checkboxes and table-cell inputs on the paper", async () => {
  const source = await readFile("src/components/library/StudyNotebookEditableWidget.tsx","utf8");
  const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const jsx = (type,props,key) => ({type,props,key});
  const widgetModule = await loadTypeScript("src/lib/study-notebook-widgets.ts");
  const module = {exports:{}};
  vm.runInNewContext(js, {
    module, exports:module.exports,
    require: id => {
      if (id === "react/jsx-runtime") return {jsx,jsxs:jsx};
      if (id === "@/lib/study-notebook") return notebook;
      if (id === "@/lib/study-notebook-widgets") return widgetModule;
      throw Error("Unexpected JSX dependency "+id);
    },
  });
  const {StudyNotebookEditableWidget, isEditableStudyWidget} = module.exports;
  assert.equal(isEditableStudyWidget({kind:"sticker"}),false);
  assert.equal(isEditableStudyWidget({kind:"formula"}),true);
  const nodes=(root) => {
    const result=[];
    function visit(node) {
      if (Array.isArray(node)) { node.forEach(visit); return; }
      if (node && typeof node==="object" && "type" in node) {
        result.push(node);
        visit(node.props?.children);
      }
    }
    visit(root);
    return result;
  };
  let change;
  const patch=(partial)=>{change=partial;};
  const settings={lang:"en",direction:"ltr",scale:0.5,editable:true,onChange:patch};
  const note=widgetModule.createStudyWidget("sticky","n1","en");
  const noteUI=nodes(StudyNotebookEditableWidget({...settings,object:note}));
  const noteArea=noteUI.find(node=>node.type==="textarea");
  assert.ok(noteArea,"Sticky note must have an editable textarea INSIDE the paper");
  assert.equal(noteArea.props.readOnly,false);
  assert.equal(noteArea.props.maxLength,notebook.MAX_WIDGET_TEXT_LENGTH);
  noteArea.props.onChange({target:{value:"Update NPV assumptions"}});
  assert.equal(change.label,"Update NPV assumptions");

  const formula=widgetModule.createStudyWidget("formula","f1","en");
  const formulaUI=nodes(StudyNotebookEditableWidget({...settings,object:formula}));
  const formulaArea=formulaUI.find(node=>node.type==="textarea");
  assert.ok(formulaArea,"Formula must not be a sticker or image");
  formulaArea.props.onChange({target:{value:"NPV = Σ CFt/(1+r)^t"}});
  assert.match(change.label,/NPV/);

  const checklist=widgetModule.createStudyWidget("checklist","c1","en");
  const listNodes=nodes(StudyNotebookEditableWidget({...settings,object:checklist}));
  const checkbox=listNodes.find(node=>node.type==="input" && node.props.type==="checkbox");
  assert.ok(checkbox);
  assert.equal(checkbox.props.disabled,false);
  checkbox.props.onChange({target:{checked:true}});
  assert.equal(change.items[0].checked,true);
  const listText=listNodes.find(node=>node.type==="input" && node.props["aria-label"]==="Edit item 1");
  assert.ok(listText);
  listText.props.onChange({target:{value:"Complete unit 3"}});
  assert.equal(change.items[0].text,"Complete unit 3");

  const journal=widgetModule.createStudyWidget("journal","j1","en");
  const tableNodes=nodes(StudyNotebookEditableWidget({...settings,object:journal}));
  const debitCell=tableNodes.find(node=>node.type==="input" && node.props["aria-label"]==="Row 2 column 2");
  assert.ok(debitCell);
  debitCell.props.onChange({target:{value:"125.50"}});
  assert.equal(change.cells[1][1],"125.50");
  assert.equal(change.cells[0][1],"Debit");
  const colors=tableNodes.filter(node=>node.type==="button" && node.props["aria-label"]==="Set mint card color");
  assert.equal(colors.length,1);
  colors[0].props.onClick();
  assert.equal(change.tone,"mint");

  const readonlyNodes=nodes(StudyNotebookEditableWidget({...settings,object:journal,editable:false}));
  const readOnlyCell=readonlyNodes.find(node=>node.type==="input" && node.props["aria-label"]==="Row 2 column 2");
  assert.equal(readOnlyCell.props.readOnly,true);
  const handle=tableNodes.find(node=>node.props?.["data-widget-drag"]==="true");
  assert.ok(handle,"Drag must have its own dedicated non-input handle");
});

test("Touch typing cannot accidentally trigger a card drag and new cards fill the side paper", async () => {
  const [paper,templates] = await Promise.all([
    readFile("src/components/library/StudyNotebook.tsx","utf8"),
    readFile("src/lib/study-notebook-widgets.ts","utf8"),
  ]);
  assert.match(paper,/closest\('\[data-widget-drag\], \[data-handle="resize"\]'\)/);
  assert.match(paper,/if \(tool !== "select" \|\| !hitHandle\) return;/);
  assert.match(paper,/pointerEvents: tool === "select" \|\| \(tool === "type" && isEditableStudyWidget\(object\)\)/);
  assert.match(paper,/onChange=\{patch => editObjectOnPage\(object.id, patch\)\}/);
  assert.match(paper,/setTool\("select"\);/);
  assert.match(templates,/width: 650/);
  const layout=await readFile("src/routes/library.tsx","utf8");
  assert.match(layout,/data-study-split/);
});

const flowTools = await loadTypeScript("src/lib/study-notebook-flow.ts");

test("CMA journal entries become structured tables between paragraphs, not movable stickers", () => {
  const intro = "The inventory policy requires this adjustment.\nKeep reviewing.";
  const id="para-original";
  const first={id,kind:"paragraph",text:intro};
  const table=flowTools.notebookTableTemplate("journal","ltr","table-1");
  assert.equal(table.kind,"table");
  assert.deepEqual(JSON.parse(JSON.stringify(table.cells[0])),["Account","Debit","Credit"]);
  const inserted=flowTools.insertFlowTable([first],{blockId:id,start:20,end:20},table,()=> "after-para");
  assert.deepEqual(Array.from(inserted.blocks.map(b=>b.kind)),["paragraph","table","paragraph"]);
  assert.equal(inserted.blocks[0].text + inserted.blocks[2].text,intro);
  assert.equal(inserted.blocks[1].title,"Journal Entry");
  assert.equal(inserted.cursor.blockId,"after-para");
  assert.equal(inserted.cursor.start,0);
  const text=notebook.notebookFlowPlainText(inserted.blocks);
  assert.match(text,/Debit\tCredit/);
  const store=notebook.emptyNotebook();
  store.pages.cma[0].flow=inserted.blocks;
  store.pages.cma[0].text=text;
  const normalized=notebook.normalizeNotebook(store);
  assert.equal(normalized.pages.cma[0].flow[1].kind,"table");
  assert.equal(normalized.pages.cma[0].flow[2].text,intro.slice(20));
  assert.equal(normalized.pages.cma[0].text,text);
  assert.equal(normalized.pages.standards[0].flow,undefined);
});

test("In-line formulas insert precisely at the remembered caret and remain editable text", () => {
  const p={id:"paragraph",kind:"paragraph",text:"For the result, use this calculation."};
  const formula="PV = FV / (1 + r)ⁿ";
  const at=flowTools.insertFlowFormula([p],{blockId:"paragraph",start:20,end:20},formula);
  assert.equal(at.blocks.length,1);
  assert.equal(at.blocks[0].kind,"paragraph");
  assert.equal(at.blocks[0].text,p.text.slice(0,20)+formula+p.text.slice(20));
  assert.equal(at.cursor.start,20+formula.length);
  const updated=flowTools.insertFlowFormula(at.blocks,at.cursor," and more");
  assert.match(updated.blocks[0].text,/PV = FV \/ \(1 \+ r\)ⁿ and more/);
  const ar="نحسب هنا ثم نكمل الشرح";
  const arabic=flowTools.insertFlowFormula([{id:"ar",kind:"paragraph",text:ar}],
    {blockId:"ar",start:8,end:8},"صافي الربح = الإيراد - المصروف");
  assert.equal(arabic.blocks[0].text,ar.slice(0,8)+"صافي الربح = الإيراد - المصروف"+ar.slice(8));
  assert.equal(arabic.blocks[0].id,"ar");
  // A formula is NOT an image, HTML fragment or read-only card.
  assert.equal(arabic.blocks[0].kind,"paragraph");
});

test("Accounting templates support Arabic debit-credit and custom in-flow tables", () => {
  for (const kind of ["journal","taccount","comparison","custom"]) {
    const table=flowTools.notebookTableTemplate(kind,"rtl","table-"+kind);
    assert.equal(table.kind,"table");
    assert.ok(table.cells.length>=3);
    assert.ok(table.cells[0].length>=2);
    assert.equal(table.template,kind);
  }
  assert.deepEqual(JSON.parse(JSON.stringify(flowTools.notebookTableTemplate("journal","rtl","ar").cells[0])),
    ["الحساب","مدين","دائن"]);
  assert.deepEqual(JSON.parse(JSON.stringify(flowTools.notebookTableTemplate("taccount","rtl","ar").cells[0])),
    ["مدين","دائن"]);
  const table=flowTools.notebookTableTemplate("comparison","ltr","t");
  const p=flowTools.notebookFlowParagraph("p","Hello");
  const between=flowTools.insertFlowTable([p],{blockId:"p",start:0,end:0},table,()=> "tail");
  assert.equal(between.blocks[0].text,"");
  assert.equal(between.blocks[2].text,"Hello");
  assert.equal(between.blocks[1].kind,"table");
});

test("Notebook structured backup clamps rich text, unknown types, rows and cells safely", () => {
  const store=notebook.emptyNotebook();
  store.pages.cma[0].flow=[
    {id:"a",kind:"paragraph",text:"مقدمة فيها معادلة"},
    {id:"t",kind:"table",title:"A".repeat(200),template:"invalid",cells:Array.from({length:22},
      ()=>Array.from({length:10},()=> "B".repeat(210)))},
    {id:"bad",kind:"script",html:"<img src=x onerror=alert(1)>"},
  ];
  const clean=notebook.normalizeNotebook(store).pages.cma[0];
  assert.equal(clean.flow.length,2);
  assert.equal(clean.flow[1].kind,"table");
  assert.equal(clean.flow[1].title.length,80);
  assert.equal(clean.flow[1].template,"custom");
  assert.equal(clean.flow[1].cells.length,notebook.MAX_NOTEBOOK_FLOW_ROWS);
  assert.equal(clean.flow[1].cells[0].length,notebook.MAX_NOTEBOOK_FLOW_COLS);
  assert.equal(clean.flow[1].cells[0][0].length,notebook.MAX_NOTEBOOK_FLOW_CELL_LENGTH);
  assert.equal(clean.text,notebook.notebookFlowPlainText(clean.flow));
  assert.equal(JSON.stringify(clean).includes("onerror="),false);
  const json=JSON.stringify(store);
  assert.ok(json.length>1000);
  const recovered=notebook.validateNotebookBackup(JSON.parse(JSON.stringify(clean
    ? {...store,pages:{...store.pages,cma:[clean]}}:store)));
  assert.equal(recovered.pages.cma[0].flow[1].template,"custom");
});

test("Real flowing notebook editor provides editable paragraphs and table cells in the paper", async () => {
  const code=await readFile("src/components/library/NotebookFlowEditor.tsx","utf8");
  const compiled=ts.transpileModule(code,{compilerOptions:{
    module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX
  }}).outputText;
  const jsx=(type,props,key)=>({type,props,key});
  const mod={exports:{}};
  vm.runInNewContext(compiled,{module:mod,exports:mod.exports,require:id=>{
    if(id==="react/jsx-runtime")return {jsx,jsxs:jsx};
    if(id==="react")return {useRef:()=>({current:{}}),useLayoutEffect:()=>{}};
    if(id==="@/lib/study-notebook")return notebook;
    if(id==="@/lib/study-notebook-flow")return flowTools;
    throw Error("Unexpected module "+id);
  }});
  const nodes=[];
  const visit=v=>{if(Array.isArray(v)){v.forEach(visit);return;}
    if(v&&typeof v==="object"&&"type"in v){nodes.push(v);visit(v.props?.children);}};
  const table=flowTools.notebookTableTemplate("journal","ltr","t");
  const paragraph=flowTools.notebookFlowParagraph("p","Cost of inventory: ");
  const writes=[];
  const tree=mod.exports.NotebookFlowEditor({blocks:[paragraph,table],direction:"ltr",
    typeface:"regular",lineGap:22,margin:20,tool:"type",
    onChange:blocks=>writes.push(blocks),onCursor:()=>{}});
  visit(tree);
  const text=nodes.find(v=>v.type==="textarea");
  assert.ok(text);
  assert.equal(text.props.value,"Cost of inventory: ");
  text.props.onChange({currentTarget:{selectionStart:2,selectionEnd:2},target:{value:"Cost of inventory: 100"}});
  assert.equal(writes.at(-1)[0].text,"Cost of inventory: 100");
  const journalInputs=nodes.filter(v=>v.type==="input"&&v.props.type==="text");
  assert.ok(journalInputs.some(v=>v.props.value==="Debit"));
  const debit=journalInputs.find(v=>v.props["aria-label"]==="Row 2 column 2");
  assert.ok(debit);
  debit.props.onChange({target:{value:"125.00"}});
  assert.equal(writes.at(-1)[1].cells[1][1],"125.00");
  assert.equal(writes.at(-1)[1].cells[0][1],"Debit");
  const source=await readFile("src/components/library/StudyNotebook.tsx","utf8");
  assert.match(source,/NotebookFlowEditor/);
  assert.match(source,/insertFlowFormula\(initial, selection, insertRequest\.formula\)/);
  assert.match(source,/insertFlowTable\(initial, selection, table, newId\)/);
  assert.match(await readFile("src/lib/study-notebook-flow.ts","utf8"),/kind: "table", title: titles\[template\], template/);
  assert.match(source,/insertRequest=\{insertRequest\}/);
  assert.match(source,/function addStudyElement\(template: StudyWidgetTemplate\)/);
  assert.match(source,/template === "journal" \|\| template === "taccount" \|\| template === "comparison"/);
  const pdf=await readFile("src/lib/study-notebook-pdf.ts","utf8");
  assert.match(pdf,/page\.flow\?\.length/);
  assert.match(pdf,/data-pdf-inline-table/);
  assert.match(pdf,/cell\.textContent = value/);
  assert.match(pdf,/text\.textContent = ""/);
  assert.doesNotMatch(pdf,/innerHTML/);
  const layout=await readFile("src/routes/library.tsx","utf8");
  assert.match(layout,/data-study-split/);
});

test("Flowing note editor warns before edits exceed durable storage limits", async () => {
  const source=await readFile("src/components/library/StudyNotebook.tsx","utf8");
  assert.match(source,/combinedText\.length > MAX_NOTE_TEXT_LENGTH/);
  assert.match(source,/blocks\.length > MAX_NOTEBOOK_FLOW_BLOCKS/);
  assert.match(source,/setFlowLimitWarning\(true\)/);
  assert.match(source,/current\.text\.length > MAX_NOTE_TEXT_LENGTH - 300/);
  assert.match(source,/flowLimitWarning && \(/);
});

test("Notebook top-level sections organize all tools and have clickable bilingual navigation", async () => {
  const source = await readFile("src/components/library/NotebookSectionTabs.tsx","utf8");
  const compiled = ts.transpileModule(source,{compilerOptions:{
    module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX
  }}).outputText;
  const jsx=(type,props,key)=>({type,props,key});
  const icons = Object.fromEntries(["BookOpenText","PenLine","Shapes","FileText","Files","FileDown"]
    .map(name=>[name,name]));
  const mod={exports:{}};
  vm.runInNewContext(compiled,{module:mod,exports:mod.exports,require:id=>{
    if(id==="react/jsx-runtime")return {jsx,jsxs:jsx};
    if(id==="lucide-react")return icons;
    throw Error("Unexpected tool-navigation dependency "+id);
  }});
  const sections=mod.exports.NOTEBOOK_SECTIONS;
  assert.deepEqual(Array.from(sections.map(x=>x.id)),["write","draw","insert","paper","pages","export"]);
  assert.equal(new Set(sections.map(x=>x.id)).size,6);
  const changed=[];
  const arabic=mod.exports.NotebookSectionTabs({section:"draw",lang:"ar",onChange:x=>changed.push(x)});
  const entries=arabic.props.children.map(item=>item);
  assert.equal(entries.length,6);
  const write=entries.find(x=>x.props["aria-controls"]==="notebook-section-write");
  const draw=entries.find(x=>x.props["aria-controls"]==="notebook-section-draw");
  const paper=entries.find(x=>x.props["aria-controls"]==="notebook-section-paper");
  assert.equal(draw.props["aria-pressed"],true);
  assert.equal(write.props["aria-pressed"],false);
  assert.equal(draw.props.children[1].props.children,"رسم");
  assert.equal(paper.props.children[1].props.children,"الورق");
  paper.props.onClick();
  assert.deepEqual(changed,["paper"]);
  const english=mod.exports.NotebookSectionTabs({section:"write",lang:"en",onChange:()=>{}});
  assert.equal(english.props.children[0].props.children[1].props.children,"Write");
});

test("Notebook keeps visible page navigation but isolates drawing, paper, insertion, management and export controls", async () => {
  const content=await readFile("src/components/library/StudyNotebook.tsx","utf8");
  const layout=await readFile("src/routes/library.tsx","utf8");
  assert.match(layout,/data-study-split/);
  assert.match(layout,/data-study-main/);
  assert.match(content,/const \[activeSection, setActiveSection\] = useState<NotebookSection>\("write"\)/);
  assert.match(content,/<NotebookSectionTabs section=\{activeSection\}/);
  assert.match(content,/activeSection === "pages" && \(/);
  assert.match(content,/activeSection === "insert" && \(/);
  assert.match(content,/activeSection === "paper" && \(/);
  assert.match(content,/activeSection === "export" && \(/);
  assert.match(content,/activeSection === "draw" && \["pen", "line"/);
  assert.match(content,/activeSection === "write" \|\| activeSection === "draw"/);
  assert.match(content,/onClick=\{undoInk\}/);
  assert.match(content,/onClick=\{redoInk\}/);
  assert.match(content,/function insertInlineFormula\(formula: string\)/);
  assert.match(content,/function insertInlineTable\(template: NotebookFlowTableTemplate\)/);
  assert.match(content,/function importImage\(file: File\)/);
  assert.match(content,/function backup\(\)/);
  assert.match(content,/function restoreBackup\(file: File\)/);
  assert.match(content,/function savePdf\(allPages: boolean\)/);
  assert.match(content,/onClick=\{removePage\}/);
  assert.doesNotMatch(content,/setSettingsOpen\(/);
  assert.match(content,/setShowInlineTools\(false\); setShowStudyWidgets\(false\)/);
  assert.match(content,/setShowStudyWidgets\(open => !open\); setShowInlineTools\(false\)/);
  assert.match(content,/setShowStickerPalette\(open => !open\); setShowInlineTools\(false\)/);
  assert.match(content,/setActiveSection\("write"\)/);
  // A section switch must not change the notebook route or storage schema.
  assert.match(content,/NOTEBOOK_STORAGE_KEY/);
  assert.match(content,/NotebookPaper key=\{current.id\}/);
});


test("Journal amounts accept Arabic and English notation without floating-point rounding", () => {
  assert.equal(flowTools.parseNotebookJournalAmount("1,250.50"), 125050);
  assert.equal(flowTools.parseNotebookJournalAmount("١٬٢٥٠٫٥٠"), 125050);
  assert.equal(flowTools.parseNotebookJournalAmount("۱۲۵۰٫۵"), 125050);
  assert.equal(flowTools.parseNotebookJournalAmount("1250,50"), 125050);
  assert.equal(flowTools.parseNotebookJournalAmount("0.10"), 10);
  assert.equal(flowTools.parseNotebookJournalAmount("0.20"), 20);
  for (const value of ["", "-10", "12.345", "1,23,4", "SAR 100", "NaN", "9e4"]) {
    assert.equal(flowTools.parseNotebookJournalAmount(value), null, "Reject invalid amount: " + value);
  }
});

test("Inline journal validation checks balance, account names and impossible debit-credit rows", () => {
  const template = flowTools.notebookTableTemplate("journal", "rtl", "journal-1");
  const rows = [
    template.cells[0],
    ["النقدية", "١٬٢٥٠٫٥٠", ""],
    ["المبيعات", "", "1250.50"],
    ["", "", ""],
  ];
  const good = flowTools.reviewNotebookJournal(rows);
  assert.equal(good.status, "balanced");
  assert.equal(good.debitMinor, 125050);
  assert.equal(good.creditMinor, 125050);
  assert.equal(good.differenceMinor, 0);
  assert.equal(good.invalidRows.length, 0);
  assert.equal(flowTools.reviewNotebookJournal([template.cells[0], ["", "", ""]]).status, "empty");
  assert.equal(flowTools.reviewNotebookJournal([template.cells[0],
    ["Cash", "250", ""], ["Sales", "", "249"]]).status, "unbalanced");
  const invalid = flowTools.reviewNotebookJournal([template.cells[0],
    ["Cash", "100", "100"], ["", "20", ""], ["Revenue", "", "abc"]]);
  assert.equal(invalid.status, "invalid");
  assert.deepEqual(Array.from(invalid.invalidRows), [1, 2, 3]);
  // Journal checks must never mutate the user's editable cells.
  assert.equal(rows[1][1], "١٬٢٥٠٫٥٠");
});

test("Journal tablet editor exposes balance feedback, numeric keyboard and touch-sized cells", async () => {
  const source = await readFile("src/components/library/NotebookFlowEditor.tsx", "utf8");
  assert.match(source, /reviewNotebookJournal\(cells\)/);
  assert.match(source, /data-notebook-journal-balance/);
  assert.match(source, /aria-live="polite"/);
  assert.match(source, /inputMode=\{block\.template === "journal" && ci > 0 \? "decimal"/);
  assert.match(source, /fontSize: Math\.max\(16, lineGap \* \.4\)/);
  assert.match(source, /height: Math\.max\(40, lineGap\)/);
  assert.match(source, /JournalBalanceStatus cells=\{block\.cells\}/);
});


test("Notebook PDF journal review renders computed totals and warnings without mutating entries", async () => {
  class MockElement {
    constructor(name) { this.name=name; this.children=[]; this.attributes={}; this.style={}; this.textContent=""; }
    setAttribute(name,value) { this.attributes[name]=value; }
    appendChild(child) { this.children.push(child); return child; }
  }
  const doc={ createElement:name=>new MockElement(name),
    createElementNS:(_namespace,name)=>new MockElement(name) };
  const source=await readFile("src/lib/study-notebook-pdf.ts","utf8");
  const compiled=ts.transpileModule(source,{compilerOptions:{
    module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,
  }}).outputText;
  const mod={exports:{}};
  vm.runInNewContext(compiled,{module:mod,exports:mod.exports,document:doc,require:id=>{
    if(id==="@/lib/study-notebook")return notebook;
    if(id==="@/lib/study-notebook-widgets")return notebookWidgets;
    if(id==="@/lib/study-notebook-flow")return flowTools;
    throw Error("Unexpected PDF dependency "+id);
  }});
  const nodes=root=>{const out=[root];for(let i=0;i<out.length;i++)out.push(...out[i].children);return out;};
  const journal=flowTools.notebookTableTemplate("journal","ltr","j");
  journal.cells[1]=["Cash","125.50",""];
  journal.cells[2]=["Revenue","","125.50"];
  const page=notebook.emptyNotebook().pages.cma[0];
  page.flow=[flowTools.notebookFlowParagraph("p","Example"),journal];
  const original=JSON.stringify(page.flow);
  const printed=mod.exports.buildNotebookPrintablePageDom(page);
  assert.equal(JSON.stringify(page.flow),original);
  let review=nodes(printed).find(n=>n.attributes["data-pdf-journal-review"]==="balanced");
  assert.ok(review,"PDF must contain a balanced status");
  assert.ok(nodes(review).some(n=>n.textContent.includes("Total debit: 125.50")));
  assert.ok(nodes(review).some(n=>n.textContent.includes("Total credit: 125.50")));
  assert.ok(nodes(review).some(n=>n.textContent.includes("The entry is balanced.")));
  page.direction="rtl";
  journal.cells[1]=["النقدية","١٢٥٫٥٠",""];
  journal.cells[2]=["المبيعات","","١٢٠٫٥٠"];
  review=nodes(mod.exports.buildNotebookPrintablePageDom(page))
    .find(n=>n.attributes["data-pdf-journal-review"]==="unbalanced");
  assert.ok(review);
  assert.ok(nodes(review).some(n=>n.textContent.includes("القيد غير متوازن")));
  journal.cells[2]=["","100","100"];
  review=nodes(mod.exports.buildNotebookPrintablePageDom(page))
    .find(n=>n.attributes["data-pdf-journal-review"]==="invalid");
  assert.ok(review);
  assert.ok(nodes(review).some(n=>n.textContent.includes("راجع الصفوف")));
});

test("Journal summaries share bilingual labels across editor and PDF", () => {
  const rows=[["Account","Debit","Credit"],["Cash","100.20",""],["Revenue","","100.20"]];
  const review=flowTools.reviewNotebookJournal(rows);
  const english=flowTools.formatNotebookJournalReview(review,"ltr");
  const arabic=flowTools.formatNotebookJournalReview(review,"rtl");
  assert.equal(english.message,"The entry is balanced.");
  assert.equal(english.debit,"100.20");
  assert.equal(english.creditLabel,"Total credit");
  assert.equal(arabic.debitLabel,"إجمالي المدين");
  assert.equal(arabic.message,"القيد متوازن.");
});

test("Inline table Enter and arrow keys navigate rows while Tab and IME keep native behavior", async () => {
  const code=await readFile("src/components/library/NotebookFlowEditor.tsx","utf8");
  const compiled=ts.transpileModule(code,{compilerOptions:{
    module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,
  }}).outputText;
  const jsx=(type,props,key)=>({type,props,key});
  const mod={exports:{}};
  vm.runInNewContext(compiled,{module:mod,exports:mod.exports,require:id=>{
    if(id==="react/jsx-runtime")return {jsx,jsxs:jsx};
    if(id==="react")return {useRef:()=>({current:{}}),useLayoutEffect:()=>{}};
    if(id==="@/lib/study-notebook-flow")return flowTools;
    if(id==="@/lib/study-notebook")return notebook;
    throw Error("Unexpected editor dependency "+id);
  }});
  const table=flowTools.notebookTableTemplate("journal","ltr","j");
  const tree=mod.exports.NotebookFlowEditor({blocks:[table],direction:"ltr",
    typeface:"regular",lineGap:22,margin:20,tool:"type",
    onChange:()=>{},onCursor:()=>{},onOverflow:()=>{}});
  const flat=[tree];
  for(let i=0;i<flat.length;i++){
    const children=flat[i]?.props?.children;
    if(Array.isArray(children))flat.push(...children.filter(Boolean));
    else if(children)flat.push(children);
  }
  const inputs=flat.filter(n=>n?.type==="input"&&n.props?.type==="text");
  const current=inputs.find(n=>n.props["aria-label"]==="Row 2 column 2");
  const below=inputs.find(n=>n.props["aria-label"]==="Row 3 column 2");
  const above=inputs.find(n=>n.props["aria-label"]==="Row 1 column 2");
  assert.ok(current&&below&&above);
  let focused="",selected="",prevented=0;
  above.props.ref({focus(){focused="above";},select(){selected="above";}});
  below.props.ref({focus(){focused="below";},select(){selected="below";}});
  const key=(name,shiftKey=false,isComposing=false)=>({
    key:name,shiftKey,nativeEvent:{isComposing},ctrlKey:false,altKey:false,metaKey:false,
    preventDefault(){prevented++;},
  });
  current.props.onKeyDown(key("Enter"));
  assert.equal(focused,"below");
  assert.equal(selected,"below");
  assert.equal(prevented,1);
  current.props.onKeyDown(key("ArrowUp"));
  assert.equal(focused,"above");
  current.props.onKeyDown(key("Tab"));
  assert.equal(prevented,2);
  current.props.onKeyDown(key("Enter",false,true));
  assert.equal(prevented,2);
  current.props.onKeyDown(key("Enter",true));
  assert.equal(focused,"above");
});


test("Formatted notebook continuation keeps journals intact and every note character", () => {
  const journal=flowTools.notebookTableTemplate("journal","rtl","journal-original");
  journal.cells[1]=["النقدية","١٠٠٫٥٠",""];
  journal.cells[2]=["المبيعات","","100.50"];
  const paragraph={kind:"paragraph",id:"intro",text:"First paragraph\nفقرة قبل الجدول"};
  const last={kind:"paragraph",id:"end",text:"Next paragraph after the journal."};
  const blocks=[paragraph,journal,last];
  const before=JSON.stringify(blocks);
  const result=flowTools.splitNotebookFlowForNextPage(blocks,1,"unused");
  assert.ok(result);
  assert.deepEqual(Array.from(result.current.map(b=>b.id)),["intro"]);
  assert.deepEqual(Array.from(result.continuation.map(b=>b.id)),["journal-original","end"]);
  assert.deepEqual(JSON.parse(JSON.stringify(result.continuation[0])),JSON.parse(JSON.stringify(journal)));
  assert.equal(JSON.stringify(blocks),before,"The original editable page must not be mutated");
  assert.equal(flowTools.splitNotebookFlowForNextPage(blocks,0,"unused"),null,
    "Do not create empty pages or loop forever when the first table cannot fit");
  assert.equal(flowTools.splitNotebookFlowForNextPage(blocks,-1,"unused"),null);
});

test("Formatted paragraph splits precisely at measured character index without losing Arabic or whitespace", () => {
  const note="IFRS 15 summary and journal.\nالاعتراف بالإيرادات  مع مسافتين\nKeep these notes.";
  const blocks=[{kind:"paragraph",id:"long",text:note},
    flowTools.notebookTableTemplate("journal","ltr","table2")];
  const before=JSON.stringify(blocks);
  const result=flowTools.splitNotebookFlowForNextPage(blocks,0,"continuation",36);
  assert.ok(result);
  assert.equal(result.current[0].id,"long");
  assert.equal(result.continuation[0].id,"continuation");
  assert.equal(result.current[0].text + result.continuation[0].text,note);
  assert.equal(result.continuation[1].id,"table2");
  assert.equal(JSON.stringify(blocks),before);
  assert.equal(flowTools.splitNotebookFlowForNextPage(blocks,0,"continuation",0),null);
  assert.equal(flowTools.splitNotebookFlowForNextPage(blocks,0,"long",9),null,
    "Existing block IDs must never be reused across the two pages");
});

test("Rich-note overflow UI offers deliberate continuation without moving ink and PDF refuses silent clipping", async () => {
  const paper=await readFile("src/components/library/StudyNotebook.tsx","utf8");
  const editor=await readFile("src/components/library/NotebookFlowEditor.tsx","utf8");
  const pdf=await readFile("src/lib/study-notebook-pdf.ts","utf8");
  assert.match(editor,/data-notebook-flow-block=\{block\.id\}/);
  assert.match(paper,/function continueFlowOnNewPage\(\)/);
  assert.match(paper,/splitNotebookFlowForNextPage\(page\.flow, firstOverflow, newId\(\), fitting\)/);
  assert.match(paper,/onFlowSplit\(split\.current, split\.continuation\)/);
  assert.match(paper,/function splitCurrentFlowPage\(leading: NotebookFlowBlock\[\], trailing: NotebookFlowBlock\[\]\)/);
  assert.match(paper,/flow: trailing, text: notebookFlowPlainText\(trailing\)/);
  assert.match(paper,/flow: leading, text: notebookFlowPlainText\(leading\)/);
  assert.match(paper,/onFlowSplit=\{splitCurrentFlowPage\}/);
  assert.match(paper,/onClick=\{continueFlowOnNewPage\}/);
  assert.match(pdf,/data-notebook-print-text/);
  assert.match(pdf,/content\.scrollHeight > content\.clientHeight \+ 2/);
  assert.match(pdf,/throw new NotebookPdfOverflowError\(index \+ 1, page\.direction\)/);
  assert.match(paper,/pdfModule && error instanceof pdfModule\.NotebookPdfOverflowError/);
  assert.doesNotMatch(paper,/import\s*\{[^}]*exportStudyNotebookPdf[^}]*\}\s*from\s*"@\/lib\/study-notebook-pdf"/);
  assert.match(paper,/pdfModule = await import\("@\/lib\/study-notebook-pdf"\)/);
  assert.match(paper,/const \{ exportStudyNotebookPdf \} = pdfModule/);
  const exporter=await loadTypeScript("src/lib/study-notebook-pdf.ts", {
    "@/lib/study-notebook":notebook,
    "@/lib/study-notebook-widgets":notebookWidgets,
    "@/lib/study-notebook-flow":flowTools,
  });
  assert.match(new exporter.NotebookPdfOverflowError(3,"rtl").message,/الصفحة 3/);
  assert.match(new exporter.NotebookPdfOverflowError(2,"ltr").message,/page 2/);
});


test("Long comparison tables split by measured rows, keep headers and every data row", () => {
  const table=flowTools.notebookTableTemplate("comparison","ltr","comparisons");
  table.cells.push(["Inventory","20","19"],["Cash","50","30"],["Receivables","10","8"]);
  const after=flowTools.notebookFlowParagraph("after","This note follows the table.");
  const before=JSON.stringify([table,after]);
  const parts=flowTools.splitNotebookFlowTableRows([table,after],0,"comparisons-next",3,"ltr");
  assert.ok(parts);
  assert.deepEqual(Array.from(parts.current.map(b=>b.id)),["comparisons"]);
  assert.deepEqual(Array.from(parts.continuation.map(b=>b.id)),["comparisons-next","after"]);
  assert.equal(parts.current[0].cells.length,3);
  assert.equal(parts.continuation[0].cells.length,table.cells.length-3+1);
  assert.deepEqual(JSON.parse(JSON.stringify(parts.continuation[0].cells[0])),
    JSON.parse(JSON.stringify(table.cells[0])),"Only the header is repeated");
  const combined=[...parts.current[0].cells.slice(1),...parts.continuation[0].cells.slice(1)];
  assert.deepEqual(JSON.parse(JSON.stringify(combined)),
    JSON.parse(JSON.stringify(table.cells.slice(1))),"No journal or comparison data row may be lost/duplicated");
  assert.equal(parts.continuation[0].title,table.title+" (continued)");
  assert.equal(JSON.stringify([table,after]),before,"Original table must remain untouched");
  const store=notebook.emptyNotebook();
  store.pages.cma[0].flow=parts.current;
  store.pages.cma[0].text=notebook.notebookFlowPlainText(parts.current);
  const nextPage=notebook.createNotebookPage("continuation");
  nextPage.flow=parts.continuation;
  nextPage.text=notebook.notebookFlowPlainText(parts.continuation);
  store.pages.cma.push(nextPage);
  const roundTrip=notebook.validateNotebookBackup(JSON.parse(JSON.stringify(store)));
  assert.equal(roundTrip.pages.cma[0].flow[0].cells.length,3);
  assert.equal(roundTrip.pages.cma[1].flow[0].cells.length,parts.continuation[0].cells.length);
});

test("Arabic table continuation and accounting journal safeguards", () => {
  const custom=flowTools.notebookTableTemplate("custom","rtl","t");
  custom.cells.push(["مخزون", "١٢٥"],["نقدية", "٢٠٠"]);
  const result=flowTools.splitNotebookFlowTableRows([custom],0,"new",2,"rtl");
  assert.ok(result);
  assert.match(result.continuation[0].title,/تابع/);
  assert.equal(result.continuation[0].cells[0][0],custom.cells[0][0]);
  assert.equal(result.continuation[0].cells[1][0],custom.cells[2][0]);
  assert.equal(result.continuation[0].cells.length,custom.cells.length-1);
  const journal=flowTools.notebookTableTemplate("journal","rtl","journal");
  journal.cells[1]=["النقدية","100",""];
  journal.cells[2]=["الإيراد","","100"];
  assert.equal(flowTools.reviewNotebookJournal(journal.cells).status,"balanced");
  assert.equal(flowTools.splitNotebookFlowTableRows([journal],0,"part2",2,"rtl"),null,
    "Do not imply a single accounting journal is two individually balanced entries");
  assert.equal(flowTools.splitNotebookFlowTableRows([custom],0,"t",2,"rtl"),null,
    "A repeated ID would corrupt the editable notebook schema");
  assert.equal(flowTools.splitNotebookFlowTableRows([custom],0,"new",1,"rtl"),null,
    "At least one data row must remain on each physical sheet");
  assert.equal(flowTools.splitNotebookFlowTableRows([custom],0,"new",custom.cells.length,"rtl"),null);
});

test("Long-table UI measures rendered row geometry and retains PDF clipping safeguards", async () => {
  const paper=await readFile("src/components/library/StudyNotebook.tsx","utf8");
  const pdf=await readFile("src/lib/study-notebook-pdf.ts","utf8");
  assert.match(paper,/splitNotebookFlowTableRows\(page\.flow, firstOverflow, newId\(\), fittingRows, page\.direction\)/);
  assert.match(paper,/rowHeights = rows\.map\(row => row\.getBoundingClientRect\(\)\.height\)/);
  assert.match(paper,/splitNotebookJournalRows\(page\.flow, firstOverflow, newId\(\), fittingRows, page\.direction\)/);
  assert.match(paper,/used \+ rowHeight > available - 4/);
  assert.match(pdf,/throw new NotebookPdfOverflowError\(index \+ 1, page\.direction\)/);
});


test("Linked journal continuation preserves every row and balances one whole entry", () => {
  const entry=flowTools.notebookTableTemplate("journal","rtl","journal-a");
  entry.cells[1]=["النقدية","١٠٠٫٥٠",""];
  entry.cells[2]=["المبيعات","","100.50"];
  const before=JSON.stringify(entry);
  const split=flowTools.splitNotebookJournalRows([entry],0,"journal-b",2,"rtl");
  assert.ok(split);
  const start=split.current[0],end=split.continuation[0];
  assert.equal(start.journalGroupId,"journal-a");
  assert.equal(start.journalPart,"start");
  assert.equal(end.journalPart,"end");
  assert.equal(end.journalGroupId,"journal-a");
  assert.match(end.title,/تابع القيد/);
  assert.deepEqual(JSON.parse(JSON.stringify([...start.cells.slice(1),...end.cells.slice(1)])),
    JSON.parse(JSON.stringify(entry.cells.slice(1))));
  assert.equal(JSON.stringify(entry),before);
  const pageA=notebook.createNotebookPage("page-a");
  const pageB=notebook.createNotebookPage("page-b");
  pageA.flow=split.current; pageB.flow=split.continuation;
  pageA.text=notebook.notebookFlowPlainText(pageA.flow);
  pageB.text=notebook.notebookFlowPlainText(pageB.flow);
  const totals=flowTools.reviewNotebookJournalsAcrossPages([pageA,pageB]);
  assert.equal(totals["journal-a"].status,"balanced");
  assert.equal(totals["journal-b"].status,"balanced");
  assert.equal(totals["journal-a"].debitMinor,10050);
  assert.equal(totals["journal-b"].creditMinor,10050);
  const store=notebook.emptyNotebook();
  store.pages.cma=[pageA,pageB];
  store.activePage.cma="page-a";
  const hydrated=notebook.validateNotebookBackup(JSON.parse(JSON.stringify(store)));
  assert.equal(hydrated.pages.cma[0].flow[0].journalGroupId,"journal-a");
  assert.equal(hydrated.pages.cma[1].flow[0].journalPart,"end");
  assert.equal(flowTools.reviewNotebookJournalsAcrossPages(hydrated.pages.cma)["journal-b"].status,"balanced");
});

test("Journal page deletion, duplicate links and malformed metadata never certify a partial entry", () => {
  const entry=flowTools.notebookTableTemplate("journal","ltr","j1");
  entry.cells[1]=["Cash","25",""];
  entry.cells[2]=["Sales","","25"];
  const split=flowTools.splitNotebookJournalRows([entry],0,"j2",2,"ltr");
  const one=notebook.createNotebookPage("one"),two=notebook.createNotebookPage("two");
  one.flow=split.current; two.flow=split.continuation;
  assert.equal(flowTools.reviewNotebookJournalsAcrossPages([one])["j1"].status,"incomplete");
  const duplicate=notebook.createNotebookPage("duplicate");
  duplicate.flow=[{...split.continuation[0],id:"j3"}];
  const review=flowTools.reviewNotebookJournalsAcrossPages([one,two,duplicate]);
  assert.equal(review["j1"].status,"incomplete");
  assert.equal(review["j2"].status,"incomplete");
  assert.match(flowTools.formatNotebookJournalReview(review["j1"],"ltr").message,/Incomplete linked entry/);
  assert.equal(flowTools.splitNotebookJournalRows(split.current,0,"j4",2,"ltr"),null);
  assert.equal(flowTools.splitNotebookJournalRows([entry],0,"j1",2,"ltr"),null);
  assert.equal(flowTools.splitNotebookJournalRows([entry],0,"j2",1,"ltr"),null);
  const unsafe=notebook.normalizeNotebookFlow([{
    ...split.current[0],journalGroupId:"<script>",journalPart:"start",
  }]);
  assert.equal(unsafe[0].journalGroupId,undefined);
  assert.equal(unsafe[0].journalPart,undefined);
});

test("Linked journal PDF snapshots show whole-entry totals and fail safely without context", async () => {
  class Node {
    constructor(kind){this.kind=kind;this.children=[];this.attrs={};this.style={};this.textContent="";}
    setAttribute(key,value){this.attrs[key]=value;}
    appendChild(value){this.children.push(value);return value;}
  }
  const source=await readFile("src/lib/study-notebook-pdf.ts","utf8");
  const compiled=ts.transpileModule(source,{compilerOptions:{
    module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,
  }}).outputText;
  const module={exports:{}};
  const dom={createElement:name=>new Node(name),createElementNS:(_,name)=>new Node(name)};
  vm.runInNewContext(compiled,{module,exports:module.exports,document:dom,require:id=>{
    if(id==="@/lib/study-notebook")return notebook;
    if(id==="@/lib/study-notebook-widgets")return notebookWidgets;
    if(id==="@/lib/study-notebook-flow")return flowTools;
    throw Error("Unexpected PDF dependency "+id);
  }});
  const entry=flowTools.notebookTableTemplate("journal","ltr","a");
  entry.cells[1]=["Cash","75",""];
  entry.cells[2]=["Sales","","75"];
  const split=flowTools.splitNotebookJournalRows([entry],0,"b",2,"ltr");
  const one=notebook.createNotebookPage("one"),two=notebook.createNotebookPage("two");
  one.flow=split.current;two.flow=split.continuation;
  const map=flowTools.reviewNotebookJournalsAcrossPages([one,two]);
  const walk=root=>{const list=[root];for(let i=0;i<list.length;i++)list.push(...list[i].children);return list;};
  const rendered=module.exports.buildNotebookPrintablePageDom(one,map);
  const status=walk(rendered).find(n=>n.attrs["data-pdf-journal-review"]==="balanced");
  assert.ok(status);
  assert.ok(walk(status).some(n=>n.textContent.includes("Total debit: 75.00")));
  assert.ok(walk(status).some(n=>n.textContent.includes("Total credit: 75.00")));
  assert.ok(walk(status).some(n=>n.textContent.includes("spanning two pages")));
  const missing=module.exports.buildNotebookPrintablePageDom(one);
  assert.ok(walk(missing).find(n=>n.attrs["data-pdf-journal-review"]==="incomplete"));
  const app=await readFile("src/components/library/StudyNotebook.tsx","utf8");
  assert.match(app,/journalReviews=\{journalReviews\}/);
  assert.match(app,/journalGroupId: undefined, journalPart: undefined/);
  assert.match(source,/journalContextPages: readonly NotebookPage\[\] = pages/);
});

test("Notebook flushes latest committed edits on navigation and mobile backgrounding", async () => {
  const source = await readFile("src/components/library/StudyNotebook.tsx","utf8");
  const start = source.indexOf("// The delayed autosave");
  assert.ok(start > 0);
  const end = source.indexOf("}, [hydrated, storageWritable]);",start);
  assert.ok(end > start);
  const lifecycle = source.slice(start,end);
  assert.match(source.slice(start-100,start),/if \(!hydrated \|\| !storageWritable\) return;/);
  assert.match(lifecycle,/JSON\.stringify\(latest\.current\)/);
  assert.match(lifecycle,/document\.visibilityState === "hidden"/);
  assert.match(lifecycle,/window\.addEventListener\("pagehide", onPageHide\)/);
  assert.match(lifecycle,/window\.removeEventListener\("pagehide", onPageHide\)/);
  assert.match(lifecycle,/document\.addEventListener\("visibilitychange", onVisibilityChange\)/);
  assert.match(lifecycle,/document\.removeEventListener\("visibilitychange", onVisibilityChange\)/);
  assert.match(lifecycle,/setSaveError\(!flush\(\)\)/);
  const update = source.slice(source.indexOf("function updatePage("),source.indexOf("function undoInk("));
  assert.match(update,/page\.id === current\.id/);
  assert.doesNotMatch(update,/page\.id === \(prior\.activePage/);
});

test("PDF rasterization waits for mounted-page fonts and loaded images, then releases each canvas", async () => {
  const source = await readFile("src/lib/study-notebook-pdf.ts","utf8");
  const mount = source.indexOf("printRoot.appendChild(node)");
  const layout = source.indexOf("node.getBoundingClientRect()",mount);
  const fonts = source.indexOf("await document.fonts.ready",layout);
  const measure = source.indexOf("content.scrollHeight > content.clientHeight",fonts);
  const decode = source.indexOf("await img.decode()",measure);
  const raster = source.indexOf("await html2canvas(node",decode);
  const release = source.indexOf("canvas.width = 0",raster);
  assert.ok(mount >= 0 && mount < layout && layout < fonts && fonts < measure &&
    measure < decode && decode < raster && raster < release);
  assert.match(source,/else if \(!img\.complete\)/);
  assert.match(source,/img\.removeEventListener\("load", onLoad\)/);
  assert.match(source,/if \(!img\.naturalWidth\) throw/);
  assert.match(source,/canvas\.height = 0/);
  assert.match(source,/node\.remove\(\)/);
});

test("Tablet split view caps the notebook width to preserve room for the lesson", async () => {
  const source = await readFile("src/routes/library.tsx","utf8");
  assert.ok(source.includes('minmax(0, 1fr) min(${notebookWidth}px, 42vw)'));
  assert.match(source,/className="min-w-0" data-study-main/);
  assert.match(source,/min-w-0 items-center justify-between gap-2/);
});
