import { ArrowUpRight, BookOpen, CheckCircle2, ChevronDown, ClipboardCheck, Download, FileText, Globe2, Lightbulb, NotebookPen, Printer, RotateCcw, Table2 } from "lucide-react";
import { useEffect, useRef, useState, type ReactElement, type ReactNode } from "react";
import type { Attempt } from "@/lib/dipifr-mock-engine";
import type { Bilingual, DipIfrMockPaper, MockQuestionSolution } from "@/lib/dipifr-mock-types";
import { criterionStandard, makeReviewReport } from "@/lib/dipifr-mock-review-score";
import { questionReviewLinks } from "@/lib/dipifr-mock-links";
import { normalizeShowOrdinal } from "@/lib/dipifr-mock-review-display";
import { QuestionPaper, EnrichmentBadge } from "./DipIfrMockQuestion";
import { calculateSpreadsheet } from "@/lib/dipifr-mock-spreadsheet";
import { decodeWriting, escapeHtml, sanitizeWriting } from "./DipIfrMockAnswer";

export function getSelfScore(attempt: Attempt, solutions: MockQuestionSolution[]): number {
  return solutions.reduce((total, solution) => total + solution.parts.reduce((sum, part) =>
    sum + part.marking.reduce((earned, mark) => earned + (attempt.answers[solution.questionId]?.reviewed.includes(mark.id) ? mark.marks : 0), 0), 0), 0);
}

type ReviewLanguage = "ar" | "both" | "en";
type SolutionTable = NonNullable<MockQuestionSolution["parts"][number]["tables"]>[number];

function jumpToReview(id: string) {
  const target = document.getElementById(id);
  if (target) {
    if (target instanceof HTMLDetailsElement) target.open = true;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start", behavior: "instant" });
  }
}

/** Preserve the exact stored string, but isolate contiguous arithmetic runs so
 * digits/operators read in the intended order inside Arabic paragraphs. */
function ArabicReviewText({ value }: { value: string }) {
  const pattern = /[+(−-]?[0-9٠-٩][0-9٠-٩.,٬٫%() +−×÷*/=-]*[0-9٠-٩%)]/gu;
  const pieces: (string | ReactElement)[] = [];
  let end = 0;
  for (const match of value.matchAll(pattern)) {
    const expression = match[0], start = match.index;
    if (start === undefined || !/[+−×÷*/=-]/u.test(expression)) continue;
    pieces.push(value.slice(end, start));
    pieces.push(<bdi className="dm-inline-math" dir="ltr" key={start}>{expression}</bdi>);
    end = start + expression.length;
  }
  pieces.push(value.slice(end));
  return <>{pieces}</>;
}

function ReviewText({ text, language, className }: { text: Bilingual; language: ReviewLanguage; className?: string }) {
  return <div className={className ?? "dm-review-text"}>
    {language !== "en" && <p lang="ar" dir="rtl"><ArabicReviewText value={text.ar}/></p>}
    {language !== "ar" && <p className={language === "both" ? "dm-review-translation" : undefined} lang="en" dir="ltr">{text.en}</p>}
  </div>;
}

const hasWrittenNumber = (text: string) => /^\s*(?:[0-9٠-٩]+[.)،:–—-]|\([0-9٠-٩]+\))\s*/u.test(text);
const numericCell = (text: string) => /^\s*[+−–—-]?(?:\([+−-]?[0-9٠-٩]+[0-9٠-٩,٫٬.% /:]*\)|[0-9٠-٩]+[0-9٠-٩,٫٬.% /:]*)\s*$/u.test(text) || /^[–—-]$/u.test(text.trim());
const isTotalRow = (text: string) => /^(?:total(?:\b|$)|grand total|profit for the year|total comprehensive income|net profit|closing\b|net assets|carrying amount at year end)/i.test(text.trim());

function SolutionSteps({ lines, language, phase, paperNumber }: { lines: Bilingual[]; language: ReviewLanguage; phase: "show" | "explain"; paperNumber: number }) {
  return <ol className="dm-review-steps" role="list" aria-label={phase === "show" ? "خطوات الحل" : "خطوات التفسير"}>
    {lines.map((line, index) => {
      const displayed = phase === "show" ? {ar:normalizeShowOrdinal(line.ar,paperNumber),en:line.en} : line;
      const selected = language === "en" ? displayed.en : displayed.ar;
      return <li key={index} className="dm-review-step">
        <div className="dm-step-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</div>
        <div className="dm-step-body" data-written-number={hasWrittenNumber(selected) || undefined}>
          <ReviewText text={displayed} language={language} />
        </div>
      </li>;
    })}
  </ol>;
}

function ReviewTable({ table, language, id }: { table: SolutionTable; language: ReviewLanguage; id: string }) {
  const languages: ("ar" | "en")[] = language === "both" ? ["ar", "en"] : [language];
  return <section className="dm-solution-table" aria-labelledby={id + "-title"}>
    <h5 id={id + "-title"}><Table2 size={17} aria-hidden="true" /><span lang={language === "en" ? "en" : "ar"} dir={language === "en" ? "ltr" : "rtl"}>{table.title[language === "en" ? "en" : "ar"]}</span></h5>
    {language === "both" && <p className="dm-table-translation-title" lang="en" dir="ltr">{table.title.en}</p>}
    {table.headers.length > 2 && <p className="dm-table-scroll-hint">يمكن تمرير الجدول أفقيًا لقراءة جميع الأعمدة.</p>}
    {languages.map(lang => <div key={lang} className="dm-review-table-wrap">
      {language === "both" && <span className="dm-table-language" lang={lang}>{lang === "ar" ? "العربية" : "English"}</span>}
      <div className="dm-exhibit-scroll dm-solution-scroll" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang} tabIndex={0} role="region" aria-label={table.title[lang]}>
        <table className="dm-data-table dm-review-table" data-columns={table.headers.length} aria-label={table.title[lang]}>
          <thead><tr>{table.headers.map((header, k) => <th scope="col" key={k}>{header[lang]}</th>)}</tr></thead>
          <tbody>{table.rows.map((row, n) => <tr key={n} data-total-row={isTotalRow(row[0]?.en ?? "") || undefined}>
            {row.map((cell, k) => k === 0 ? <th scope="row" key={k}>{cell[lang]}</th> :
              <td key={k} className={numericCell(cell[lang]) ? "dm-numeric-cell" : undefined}>{numericCell(cell[lang]) ? <bdi dir="ltr">{cell[lang]}</bdi> : cell[lang]}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
    </div>)}
  </section>;
}

function StudentAnswer({id,children}: {id:string;children:ReactNode}) {
  const ref=useRef<HTMLDetailsElement>(null);
  useEffect(()=>{
    const wide=window.matchMedia("(min-width:900px)");
    const sync=()=>{if(ref.current)ref.current.open=wide.matches;};
    sync();wide.addEventListener("change",sync);
    return ()=>wide.removeEventListener("change",sync);
  },[]);
  return <details className="dm-your-answer dm-review-jump-target" data-mock-student-answer id={id} tabIndex={-1} ref={ref}>
    <summary><NotebookPen size={17} aria-hidden="true"/> إجابتك المحفوظة <ChevronDown size={17} aria-hidden="true" /></summary>
    <div className="dm-student-body">{children}</div>
  </details>;
}
const markTargetId=(questionId:string,markId:string)=>"review-mark-"+questionId+"-"+markId;
const unmarkedMessage="لسه ما علّمتش نقاط";

export function MockReview({
  paper, attempt, solutions, onToggle, onSelect, onRetry, onExport, onPrint,
}: {
  paper: DipIfrMockPaper;
  attempt: Attempt;
  solutions: MockQuestionSolution[];
  onToggle: (questionId: string, markId: string) => void;
  onSelect: (questionId: string) => void;
  onRetry: () => void;
  onExport: () => void;
  onPrint: () => void;
}) {
  const [language, setLanguage] = useState<ReviewLanguage>("ar");
  const [compare, setCompare] = useState(true);
  const [highlight, setHighlight] = useState<{questionId:string;markId:string}|null>(null);
  const available = solutions.filter((item) => attempt.questionIds.includes(item.questionId));
  const current = available.find((item) => item.questionId === attempt.currentQuestionId) ?? available[0];
  const question = paper.questions.find((item) => item.id === current?.questionId);
  const report = makeReviewReport(paper, attempt, available);
  const {earned:score,possible:max}=report;
  useEffect(()=>{
    if(!highlight || current?.questionId!==highlight.questionId)return;
    const frame=requestAnimationFrame(()=>jumpToReview(markTargetId(highlight.questionId,highlight.markId)));
    return ()=>cancelAnimationFrame(frame);
  },[highlight,current?.questionId]);
  if (!current || !question) return <p role="status" className="dm-panel">جاري تجهيز الحل النموذجي…</p>;
  const learner=attempt.answers[question.id];
  const writing = decodeWriting(learner?.writing ?? "");
  const workedResults=calculateSpreadsheet(learner?.cells ?? {});
  const workedCells=Object.entries(learner?.cells ?? {}).sort(([a],[b])=>a.localeCompare(b,"en",{numeric:true}));
  const currentScore = getSelfScore(attempt, [current]);
  const selectQuestion = (questionId: string) => { setHighlight(null); onSelect(questionId); };
  const jumpToMark = (questionId:string,markId:string) => { setHighlight({questionId,markId}); onSelect(questionId); };
  const links = questionReviewLinks(question,current);
  const currentMarked=report.questions.find(row=>row.questionId===question.id)?.markedCount??0;
  return <div className="dm-review" data-mock-solutions data-review-language={language}>
    <header className="dm-review-hero">
      <div><span className="dm-eyebrow"><ClipboardCheck size={16} aria-hidden="true" /> مرحلة المراجعة</span>
        <h1>راجع إجابتك خطوة بخطوة</h1>
        <p>ابدأ بالحل النموذجي، ثم افهم المعالجة، وقارن إجابتك وعلّم نقاط التصحيح التي حققتها.</p>
      </div>
      <div className="dm-score-card"><span>التقييم الذاتي</span><strong dir={report.markedCount?"ltr":"rtl"} data-mock-score data-assessed={report.markedCount>0}>{report.markedCount?`${score} / ${max}`:unmarkedMessage}</strong>
        {report.markedCount?<progress aria-label="نسبة درجات التصحيح الذاتي" value={score} max={max || 1} />:<div className="dm-unmarked-track" aria-hidden="true"/>}
        <span dir="ltr" data-mock-percentage>{report.markedCount?`${report.percentage}%`:"—"}</span>
        <span data-mock-result={!report.markedCount?"unmarked":report.passed===null?"practice":report.passed?"pass":"fail"}>{!report.markedCount?"التقييم لم يبدأ":report.passed===null?"تدريب سؤال منفرد":report.passed?"ناجح وفق تقييمك الذاتي":"راسب وفق التقييم الحالي"}</span>
        <small>حد النجاح في نموذج كامل 50/100 · لا يوجد تقدير آلي؛ الدرجة من مراجعتك الذاتية فقط.</small></div>
    </header>
    <div className="dm-review-actions">
      <button type="button" className="dm-secondary" onClick={onExport}><Download size={17} /> تنزيل الإجابات</button>
      <button type="button" className="dm-secondary" onClick={onPrint}><Printer size={17} /> طباعة الإجابات</button>
      <button type="button" className="dm-primary" onClick={onRetry}><RotateCcw size={17} /> إعادة المحاولة</button>
    </div>
    <div className="dm-review-controls">
      <nav className="dm-review-nav" aria-label="أسئلة التصحيح">
        {available.map((solution) => {
          const item = paper.questions.find((candidate) => candidate.id === solution.questionId);
          return <button type="button" key={solution.questionId} aria-current={current.questionId === solution.questionId ? "page" : undefined}
            className="dm-secondary" onClick={() => selectQuestion(solution.questionId)} data-mock-review-question={item?.number}>
            س{item?.number} <span dir="ltr">{report.questions.find(row=>row.questionId===solution.questionId)?.markedCount?getSelfScore(attempt,[solution]):"—"}/25</span>
          </button>;
        })}
      </nav>
      <div className="dm-reading-controls">
        <div className="dm-reading-setting">
          <span className="dm-reading-setting-label"><Globe2 size={15} aria-hidden="true" /> لغة الإجابة</span>
          <div role="group" aria-label="لغة عرض الحل النموذجي" className="dm-segment-control">
            {([["ar","العربية"],["both","عربي + English"],["en","English"]] as const).map(([value,label])=><button key={value}
              type="button" data-mock-review-lang={value} aria-pressed={language===value} onClick={()=>setLanguage(value)}>{label}</button>)}
          </div>
        </div>
        <div className="dm-reading-setting">
          <span className="dm-reading-setting-label"><BookOpen size={15} aria-hidden="true" /> طريقة المراجعة</span>
          <div role="group" aria-label="طريقة عرض الإجابة" className="dm-segment-control">
            <button type="button" data-mock-review-view="compare" aria-pressed={compare} onClick={()=>setCompare(true)}>مقارنة بإجابتي</button>
            <button type="button" data-mock-review-view="study" aria-pressed={!compare} onClick={()=>setCompare(false)}>الحل فقط</button>
          </div>
        </div>
      </div>
    </div>
    <details className="dm-missed-panel" data-mock-missed aria-labelledby="dm-missed-heading">
      <summary className="dm-missed-summary"><span id="dm-missed-heading">نقاط المراجعة حسب المعيار</span><span className="dm-missed-count" dir="ltr" data-mock-missed-total>{max-score} / {max}</span><ChevronDown size={18} aria-hidden="true"/></summary>
      <p>النقاط التي لم تعلّمها بعد، مجمّعة دون احتساب أي درجة مرتين. افتح كل مجموعة لتعرف ما فاتك وتعود للدرس.</p>
      {report.missed.length ? <div className="dm-missed-grid">{report.missed.map(group=><details key={group.standard} className="dm-missed-group" data-mock-missed-standard={group.standard}>
        <summary><span dir="auto">{group.standard}</span><b dir="ltr">{group.missed}</b></summary>
        <ul>{group.points.map(point=><li key={point.markId}><button type="button" onClick={()=>jumpToMark(point.questionId,point.markId)} className="dm-missed-point" data-mock-missed-point={point.markId} aria-label={`س${point.questionNumber} · ${point.text.ar}`}><span>س{point.questionNumber} · {point.text.ar}</span><b>{point.marks}</b></button></li>)}</ul>
        <div className="dm-missed-links">{group.links.map(link=><a key={link.href} href={link.href}><ArrowUpRight size={14}/>{link.title.ar}</a>)}</div>
      </details>)}</div> : <p data-mock-no-missed>تم تعليم جميع نقاط التصحيح.</p>}
    </details>
    <article className="dm-review-sheet">
      <div className="dm-review-sheet-heading">
        <div className="dm-question-summary"><span className="dm-eyebrow">السؤال {question.number} · 25 درجة</span><span className="dm-question-score" dir="ltr" data-mock-question-review-score>{currentMarked?currentScore:"—"} / 25</span></div>
        <h2 dir="ltr" lang="en">{question.title}</h2>
        <div className="dm-tags">{question.standards.map((standard) => <span key={standard} dir="ltr">{standard}</span>)}</div>
        {current.parts.length>1 && <nav className="dm-review-part-nav" aria-label="أجزاء السؤال">
          {current.parts.map(part=>{const req=question.parts.find(x=>x.id===part.partId);return <button type="button" key={part.partId} onClick={()=>jumpToReview("review-"+part.partId)} aria-controls={"review-"+part.partId}>الجزء <bdi>{req?.label}</bdi> <small>{req?.marks} درجة</small>{req?.enrichment&&<small className="dm-enrichment-mini">إثرائي</small>}</button>;})}
        </nav>}
      </div>
      <details className="dm-review-question-paper" data-mock-review-paper key={question.id}>
        <summary><FileText size={18} aria-hidden="true"/> نص السؤال <span lang="en" dir="ltr">Exhibits</span><ChevronDown size={18} aria-hidden="true"/></summary>
        <QuestionPaper question={question} />
      </details>
      {current.parts.map((part,partIndex) => {
        const requirement = question.parts.find((item) => item.id === part.partId);
        const id = "review-" + part.partId;
        const earned = part.marking.reduce((sum, mark) => sum + (learner?.reviewed.includes(mark.id) ? mark.marks : 0), 0);
        const possible = part.marking.reduce((sum, mark) => sum + mark.marks, 0);
        const partMarked = part.marking.some(mark=>learner?.reviewed.includes(mark.id));
        return <section className="dm-review-part dm-review-jump-target" key={part.partId} id={id} tabIndex={-1}>
          <header><div><span className="dm-part-kicker">المطلوب</span><h3>{requirement?.label === "Required" ? "المطلوب الكامل" : <>الجزء <bdi>{requirement?.label}</bdi></>}</h3></div><span className="dm-part-score" dir="ltr">{partMarked?earned:"—"} / {possible}</span></header>
          {requirement && <EnrichmentBadge part={requirement} language={language}/>}
          <p className="dm-requirement-text" dir="ltr" lang="en">{requirement?.requirement}</p>
          <nav className="dm-review-phase-nav" aria-label={"التنقل داخل " + (requirement?.label ?? "الجزء")}>
            <button type="button" onClick={()=>jumpToReview(id+"-show")} aria-controls={id+"-show"}><bdi>SHOW</bdi> الخطوات</button>
            {!!part.tables?.length && <button type="button" onClick={()=>jumpToReview(id+"-tables")} aria-controls={id+"-tables"}>الجداول</button>}
            <button type="button" onClick={()=>jumpToReview(id+"-explain")} aria-controls={id+"-explain"}><bdi>EXPLAIN</bdi> التفسير</button>
            {compare && <button type="button" onClick={()=>jumpToReview(id+"-student")} aria-controls={id+"-student"}>إجابتي</button>}
            <button type="button" onClick={()=>jumpToReview(id+"-marks")} aria-controls={id+"-marks"}>التصحيح</button>
          </nav>
          <div className="dm-review-compare" data-review-view={compare ? "compare" : "study"}>
            <section className="dm-model-answer" data-mock-model-answer>
              <h4 className="dm-model-answer-label"><BookOpen size={18} aria-hidden="true"/> الإجابة النموذجية</h4>
              <div className="dm-solution-grid">
                <section id={id+"-show"} tabIndex={-1} className="dm-solution-block dm-review-jump-target" data-review-phase="show">
                  <h4><span dir="ltr">SHOW</span><span className="dm-phase-title">خطوات الحل والحسابات</span></h4>
                  <SolutionSteps lines={part.show} language={language} phase="show" paperNumber={paper.number}/>
                </section>
                {!!part.tables?.length && <section id={id+"-tables"} tabIndex={-1} className="dm-solution-tables dm-review-jump-target" data-review-phase="tables">
                  <h4><Table2 size={18} aria-hidden="true"/> جداول الحل</h4>
                  {part.tables.map((table,index)=><ReviewTable key={index} table={table} language={language} id={id+"-table-"+index}/>)}
                </section>}
                <section id={id+"-explain"} tabIndex={-1} className="dm-solution-block dm-review-jump-target" data-review-phase="explain">
                  <h4><span dir="ltr">EXPLAIN</span><span className="dm-phase-title">التفسير المهني</span></h4>
                  <SolutionSteps lines={part.explain} language={language} phase="explain" paperNumber={paper.number}/>
                </section>
              </div>
            </section>
            {compare && <StudentAnswer id={id+"-student"} key={question.id+":"+part.partId}>
              {writing[part.partId] ? <div className="dm-rich-answer" dir="auto" dangerouslySetInnerHTML={{ __html: sanitizeWriting(writing[part.partId]) }} /> : <p className="dm-review-empty">لم تُكتب إجابة لهذا الجزء.</p>}
              {partIndex===0 && (workedCells.length>0 || learner?.notes) && <details className="dm-review-workings"><summary>حساباتي وملاحظاتي للسؤال</summary>
                {workedCells.length>0 && <div className="dm-exhibit-scroll" dir="ltr" tabIndex={0}><table className="dm-data-table"><thead><tr><th>Cell</th><th>Input</th><th>Result</th></tr></thead><tbody>{workedCells.map(([cell,input])=><tr key={cell}><th scope="row">{cell}</th><td>{input}</td><td>{String(workedResults[cell]?.value??"")}</td></tr>)}</tbody></table></div>}
                {learner?.notes && <p dir="auto" className="dm-review-notes">{learner.notes}</p>}
              </details>}
            </StudentAnswer>}
          </div>
          <div className="dm-marking dm-review-jump-target" id={id+"-marks"} tabIndex={-1}>
            <div className="dm-marking-head"><h4><CheckCircle2 size={19} aria-hidden="true"/> مخطط التصحيح الذاتي</h4><strong dir="ltr" aria-live="polite" data-mock-part-score>{partMarked?earned:"—"} / {possible}</strong></div>
            <progress aria-label={"درجات الجزء "+(requirement?.label ?? "")} value={earned} max={possible||1}/>
            <p>علّم كل نقطة حققتها في إجابتك. احتسب فقط الدرجة المستحقة.</p>
            {part.marking.map((mark,index) => {
              const checked = learner?.reviewed.includes(mark.id) ?? false;
              return <label key={mark.id} id={markTargetId(question.id,mark.id)} tabIndex={-1} className="dm-mark-row dm-review-jump-target" data-mark-checked={checked || undefined} data-mock-mark-highlighted={highlight?.questionId===question.id&&highlight.markId===mark.id||undefined}>
                <input type="checkbox" checked={checked} onChange={() => onToggle(question.id, mark.id)} data-mock-mark={mark.id} />
                <span className="dm-mark-copy">
                  {language !== "en" && <span lang="ar" dir="rtl"><ArabicReviewText value={mark.text.ar}/></span>}
                  {language !== "ar" && <span className={language==="both"?"dm-mark-translation":undefined} lang="en" dir="ltr">{mark.text.en}</span>}
                  <small dir="ltr" lang="en" className="dm-mark-standard">{criterionStandard(paper,question.id,part.partId,index)}</small>
                </span>
                <b dir="ltr">{mark.marks}</b>
              </label>;
            })}
          </div>
          {part.traps.length > 0 && <aside className="dm-traps"><h4><Lightbulb size={18} aria-hidden="true"/> فخاخ الامتحان</h4>
            <ul>{part.traps.map((trap, index) => <li key={index}><ReviewText text={trap} language={language}/></li>)}</ul>
          </aside>}
        </section>;
      })}
      <aside className="dm-reading-links"><h3>راجع المعايير والمصطلحات</h3>
        {links.map((link) => <a key={link.href} href={link.href} data-mock-review-link={link.standard}><ArrowUpRight size={15} /> {language==="en"?link.title.en:link.title.ar}{link.standard!=="Glossary" && <span dir="ltr">({link.standard})</span>}</a>)}
      </aside>
    </article>
  </div>;
}

function printableAnswerHtml(paper: DipIfrMockPaper, attempt: Attempt, solutions?: MockQuestionSolution[]): string {
  const sections = paper.questions.filter((question) => attempt.questionIds.includes(question.id)).map((question) => {
    const answer = attempt.answers[question.id];
    const writing = decodeWriting(answer.writing);
    const results = calculateSpreadsheet(answer.cells);
    return `<section><h2 dir="ltr">Question ${question.number}: ${escapeHtml(question.title)}</h2>
      ${question.parts.map((part) => `<h3 dir="ltr">${escapeHtml(part.label)} · ${part.marks} marks</h3><div dir="auto">${sanitizeWriting(writing[part.id] ?? "") || "<p>—</p>"}</div>`).join("")}
      <h3>الحسابات / Workings</h3>
      <table dir="ltr"><thead><tr><th>Cell</th><th>Input</th><th>Result</th></tr></thead><tbody>
      ${Object.entries(answer.cells).sort(([a], [b]) => a.localeCompare(b, "en", { numeric: true })).map(([cell, raw]) =>
        `<tr><td>${escapeHtml(cell)}</td><td>${escapeHtml(raw)}</td><td>${escapeHtml(String(results[cell]?.value ?? ""))}</td></tr>`).join("")}
      </tbody></table><h3>الملاحظات / Notes</h3><p style="white-space:pre-wrap" dir="auto">${escapeHtml(answer.notes) || "—"}</p></section>`;
  }).join("");
  const report=solutions && attempt.status==="submitted" ? makeReviewReport(paper,attempt,solutions) : null;
  const assessment=report ? `<section><h2>نتيجة التصحيح الذاتي / Self-assessment</h2>${report.markedCount?`<p dir="ltr">${report.earned}/${report.possible} · ${report.percentage}%${report.passed===null?"":report.passed?" · Pass (self-assessed)":" · Fail (self-assessed)"}</p>`:`<p>${unmarkedMessage} / No marks selected yet</p>`}<p>التقييم الذاتي فقط، وليس نتيجة امتحان رسمي.</p><ul>${report.questions.map(q=>`<li>Q${q.number}: ${q.markedCount?q.earned:"—"}/${q.possible}</li>`).join("")}</ul><h3>نقاط المراجعة الفائتة بحسب المعيار</h3>${report.missed.map(g=>`<h4 dir="auto">${escapeHtml(g.standard)} (${g.missed})</h4><ul>${g.points.map(v=>`<li>Q${v.questionNumber}: ${escapeHtml(v.text.ar)} (${v.marks})</li>`).join("")}</ul><ul>${g.links.map(l=>`<li><a href="${escapeHtml(l.href.startsWith("/")?"https://ahmedelmadni.com"+l.href:l.href)}">${escapeHtml(l.title.ar)}</a></li>`).join("")}</ul>`).join("")}</section>` : "";
  return `<h1>DipIFR · ${escapeHtml(paper.title.ar)} · إجابات الطالب</h1><p dir="ltr">${escapeHtml(paper.session)} | ${escapeHtml(attempt.mode)} | ${escapeHtml(attempt.status)} | ${new Date(attempt.startedAt).toISOString()}</p>${sections}${assessment}`;
}

export function exportMockAnswers(paper: DipIfrMockPaper, attempt: Attempt, solutions?: MockQuestionSolution[]) {
  const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><title>DipIFR - Student answer</title><style>body{font-family:system-ui;max-width:900px;margin:2rem auto;padding:1rem;color:#181716}section{margin:2rem 0;break-inside:auto}h2{border-bottom:1px solid #c8b49d;padding:12px 0}table{border-collapse:collapse;width:100%;table-layout:fixed}th,td{border:1px solid #aaa;padding:8px;overflow-wrap:anywhere}p,div{overflow-wrap:anywhere}@media print{body{margin:0;padding:0}h3{break-after:avoid}}</style></head><body>${printableAnswerHtml(paper, attempt, solutions)}</body></html>`;
  const file = new Blob([html], { type: "text/html;charset=utf-8" });
  const href = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = href;
  link.download = `dipifr-model-${String(paper.number).padStart(2, "0")}-student-answers.html`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(href), 1000);
}

export function MockPrintReport({ paper, attempt, solutions }: { paper: DipIfrMockPaper; attempt: Attempt; solutions?: MockQuestionSolution[] }) {
  return <div className="dipifr-print-report" aria-hidden="true" dangerouslySetInnerHTML={{ __html: printableAnswerHtml(paper, attempt, solutions) }} />;
}
