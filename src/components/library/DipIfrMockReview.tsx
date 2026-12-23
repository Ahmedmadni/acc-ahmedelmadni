import { ArrowUpRight, CheckCircle2, ClipboardCheck, Download, Lightbulb, Printer, RotateCcw } from "lucide-react";
import type { Attempt } from "@/lib/dipifr-mock-engine";
import type { DipIfrMockPaper, MockQuestionSolution } from "@/lib/dipifr-mock-types";
import { criterionStandard, makeReviewReport } from "@/lib/dipifr-mock-review-score";
import { calculateSpreadsheet } from "@/lib/dipifr-mock-spreadsheet";
import { decodeWriting, escapeHtml, sanitizeWriting } from "./DipIfrMockAnswer";

export function getSelfScore(attempt: Attempt, solutions: MockQuestionSolution[]): number {
  return solutions.reduce((total, solution) => total + solution.parts.reduce((sum, part) =>
    sum + part.marking.reduce((earned, mark) => earned + (attempt.answers[solution.questionId]?.reviewed.includes(mark.id) ? mark.marks : 0), 0), 0), 0);
}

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
  const available = solutions.filter((item) => attempt.questionIds.includes(item.questionId));
  const current = available.find((item) => item.questionId === attempt.currentQuestionId) ?? available[0];
  const question = paper.questions.find((item) => item.id === current?.questionId);
  const report = makeReviewReport(paper, attempt, available);
  const {earned:score,possible:max}=report;
  if (!current || !question) return <p role="status" className="dm-panel">جاري تجهيز الحل النموذجي…</p>;
  const learner=attempt.answers[question.id];
  const writing = decodeWriting(learner?.writing ?? "");
  const workedResults=calculateSpreadsheet(learner?.cells ?? {});
  const workedCells=Object.entries(learner?.cells ?? {}).sort(([a],[b])=>a.localeCompare(b,"en",{numeric:true}));
  return <div className="dm-review" data-mock-solutions>
    <header className="dm-review-hero">
      <div><span className="dm-eyebrow"><ClipboardCheck size={16} aria-hidden="true" /> مرحلة المراجعة</span>
        <h1>أحسنت! انتهت المحاولة.</h1>
        <p>قارن إجابتك بنقاط التصحيح. لا يوجد تقدير آلي؛ الدرجة هنا من مراجعتك الذاتية فقط.</p>
      </div>
      <div className="dm-score-card"><span>التقييم الذاتي</span><strong dir="ltr" data-mock-score>{score} / {max}</strong>
        <progress aria-label="نسبة درجات التصحيح الذاتي" value={score} max={max || 1} />
        <span dir="ltr" data-mock-percentage>{report.percentage}%</span>
        <span data-mock-result={report.passed===null?"practice":report.passed?"pass":"fail"}>{report.passed===null?"تدريب سؤال منفرد":report.passed?"ناجح وفق تقييمك الذاتي":"راسب وفق التقييم الحالي"}</span>
        <small>حد النجاح في نموذج كامل 50/100 · قابل للتعديل أثناء التصحيح</small></div>
    </header>
    <div className="dm-review-actions">
      <button type="button" className="dm-secondary" onClick={onExport}><Download size={17} /> تنزيل الإجابات</button>
      <button type="button" className="dm-secondary" onClick={onPrint}><Printer size={17} /> طباعة الإجابات</button>
      <button type="button" className="dm-primary" onClick={onRetry}><RotateCcw size={17} /> إعادة المحاولة</button>
    </div>
    <nav className="dm-review-nav" aria-label="أسئلة التصحيح">
      {available.map((solution) => {
        const item = paper.questions.find((candidate) => candidate.id === solution.questionId);
        return <button type="button" key={solution.questionId} aria-current={current.questionId === solution.questionId ? "page" : undefined}
          className="dm-secondary" onClick={() => onSelect(solution.questionId)} data-mock-review-question={item?.number}>
          س{item?.number} <span dir="ltr">{getSelfScore(attempt, [solution])}/25</span>
        </button>;
      })}
    </nav>
    <section className="dm-missed-panel" data-mock-missed aria-labelledby="dm-missed-heading">
      <header><h2 id="dm-missed-heading">نقاط المراجعة حسب المعيار</h2><span dir="ltr" data-mock-missed-total>{max-score} / {max}</span></header>
      <p>النقاط التي لم تعلّمها بعد، مجمّعة دون احتساب أي درجة مرتين. افتح كل مجموعة لتعرف ما فاتك وتعود للدرس.</p>
      {report.missed.length ? <div className="dm-missed-grid">{report.missed.map(group=><details key={group.standard} className="dm-missed-group" data-mock-missed-standard={group.standard}>
        <summary><span dir="auto">{group.standard}</span><b dir="ltr">{group.missed}</b></summary>
        <ul>{group.points.map(point=><li key={point.markId}><button type="button" onClick={()=>onSelect(point.questionId)} className="dm-missed-point"><span>س{point.questionNumber} · {point.text.ar}</span><b>{point.marks}</b></button></li>)}</ul>
        <div className="dm-missed-links">{group.links.map(link=><a key={link.href} href={link.href}><ArrowUpRight size={14}/>{link.title.ar}</a>)}</div>
      </details>)}</div> : <p data-mock-no-missed>تم تعليم جميع نقاط التصحيح.</p>}
    </section>
    <article className="dm-review-sheet">
      <div className="dm-review-sheet-heading">
        <span className="dm-eyebrow">السؤال {question.number} · 25 درجة</span>
        <h2 dir="ltr" lang="en">{question.title}</h2>
        <div className="dm-tags">{question.standards.map((standard) => <span key={standard} dir="ltr">{standard}</span>)}</div>
      </div>
      {current.parts.map((part,partIndex) => {
        const requirement = question.parts.find((item) => item.id === part.partId);
        return <section className="dm-review-part" key={part.partId}>
          <header><h3>الجزء {requirement?.label}</h3><span>{requirement?.marks} درجة</span></header>
          <p className="dm-requirement-text" dir="ltr" lang="en">{requirement?.requirement}</p>
          <div className="dm-review-compare">
          <section className="dm-your-answer" data-mock-student-answer>
            <h4>إجابتك المحفوظة</h4>
            {writing[part.partId] ? <div className="dm-rich-answer" dir="auto" dangerouslySetInnerHTML={{ __html: sanitizeWriting(writing[part.partId]) }} /> : <p>لم تُكتب إجابة لهذا الجزء.</p>}
            {partIndex===0 && (workedCells.length>0 || learner?.notes) && <details className="dm-review-workings"><summary>حساباتي وملاحظاتي للسؤال</summary>
              {workedCells.length>0 && <div className="dm-exhibit-scroll" dir="ltr" tabIndex={0}><table className="dm-data-table"><thead><tr><th>Cell</th><th>Input</th><th>Result</th></tr></thead><tbody>{workedCells.map(([cell,input])=><tr key={cell}><th scope="row">{cell}</th><td>{input}</td><td>{String(workedResults[cell]?.value??"")}</td></tr>)}</tbody></table></div>}
              {learner?.notes && <p dir="auto" className="dm-review-notes">{learner.notes}</p>}
            </details>}
          </section>
          <section className="dm-model-answer" data-mock-model-answer>
          <h4 className="dm-model-answer-label">الإجابة النموذجية</h4>
          <div className="dm-solution-grid">
            <div className="dm-solution-block">
              <h4><span dir="ltr">SHOW</span> | خطوات الحل</h4>
              <ol>{part.show.map((line, index) => <li key={index}><p>{line.ar}</p><details><summary>English</summary><p lang="en" dir="ltr">{line.en}</p></details></li>)}</ol>
            </div>
            <div className="dm-solution-block">
              <h4><span dir="ltr">EXPLAIN</span> | التفسير المهني</h4>
              <ol>{part.explain.map((line, index) => <li key={index}><p>{line.ar}</p><details><summary>English</summary><p lang="en" dir="ltr">{line.en}</p></details></li>)}</ol>
            </div>
          </div>
          {part.tables?.map((table, index) => <section className="dm-solution-table" key={index}>
            <h4>{table.title.ar}</h4>
            <div className="dm-exhibit-scroll" tabIndex={0} aria-label={table.title.ar}>
              <table className="dm-data-table">
                <thead><tr>{table.headers.map((header, k) => <th scope="col" key={k}>{header.ar}</th>)}</tr></thead>
                <tbody>{table.rows.map((row, n) => <tr key={n}>{row.map((cell, k) => k === 0 ? <th scope="row" key={k}>{cell.ar}</th> : <td key={k}>{cell.ar}</td>)}</tr>)}</tbody>
              </table>
            </div>
            <details><summary>English table</summary><div className="dm-exhibit-scroll" dir="ltr" lang="en" tabIndex={0} aria-label={table.title.en}>
              <table className="dm-data-table">
                <thead><tr>{table.headers.map((header, k) => <th scope="col" key={k}>{header.en}</th>)}</tr></thead>
                <tbody>{table.rows.map((row, n) => <tr key={n}>{row.map((cell, k) => k === 0 ? <th scope="row" key={k}>{cell.en}</th> : <td key={k}>{cell.en}</td>)}</tr>)}</tbody>
              </table>
            </div></details>
          </section>)}
          </section>
          </div>
          <div className="dm-marking">
            <h4><CheckCircle2 size={19} /> مخطط التصحيح الذاتي</h4>
            <p>علّم كل نقطة حققتها في إجابتك. احتسب فقط الدرجة المستحقة.</p>
            {part.marking.map((mark,index) => (
              <label key={mark.id} className="dm-mark-row">
                <input type="checkbox" checked={attempt.answers[question.id]?.reviewed.includes(mark.id) ?? false}
                  onChange={() => onToggle(question.id, mark.id)} data-mock-mark={mark.id} />
                <span>{mark.text.ar}<small dir="ltr" lang="en">{mark.text.en}</small><small dir="auto" className="dm-mark-standard">{criterionStandard(paper,question.id,part.partId,index)}</small></span>
                <b dir="ltr">{mark.marks}</b>
              </label>
            ))}
          </div>
          {part.traps.length > 0 && <aside className="dm-traps"><h4><Lightbulb size={18} /> فخاخ الامتحان</h4>
            <ul>{part.traps.map((trap, index) => <li key={index}>{trap.ar}<details><summary>English</summary><p lang="en" dir="ltr">{trap.en}</p></details></li>)}</ul>
          </aside>}
        </section>;
      })}
      <aside className="dm-reading-links"><h3>راجع المعايير والمصطلحات</h3>
        {current.links.map((link) => <a key={link.href} href={link.href}><ArrowUpRight size={15} /> {link.title.ar} <span dir="ltr">({link.standard})</span></a>)}
        <a href="/library/glossary"><ArrowUpRight size={15} /> فهرس المصطلحات</a>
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
  const assessment=report ? `<section><h2>نتيجة التصحيح الذاتي / Self-assessment</h2><p dir="ltr">${report.earned}/${report.possible} · ${report.percentage}%${report.passed===null?"":report.passed?" · Pass (self-assessed)":" · Fail (self-assessed)"}</p><p>التقييم الذاتي فقط، وليس نتيجة امتحان رسمي.</p><ul>${report.questions.map(q=>`<li>Q${q.number}: ${q.earned}/${q.possible}</li>`).join("")}</ul><h3>نقاط المراجعة الفائتة بحسب المعيار</h3>${report.missed.map(g=>`<h4 dir="auto">${escapeHtml(g.standard)} (${g.missed})</h4><ul>${g.points.map(v=>`<li>Q${v.questionNumber}: ${escapeHtml(v.text.ar)} (${v.marks})</li>`).join("")}</ul><ul>${g.links.map(l=>`<li><a href="${escapeHtml(l.href.startsWith("/")?"https://ahmedelmadni.com"+l.href:l.href)}">${escapeHtml(l.title.ar)}</a></li>`).join("")}</ul>`).join("")}</section>` : "";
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
