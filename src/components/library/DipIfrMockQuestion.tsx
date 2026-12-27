import { useEffect, useState } from "react";
import { ChevronRight, Info } from "lucide-react";
import { DipIfrSourceFacsimile } from "./DipIfrSourceFacsimile";
import type { MockQuestion } from "@/lib/dipifr-mock-types";

export function EnrichmentBadge({ part, language = "ar" }: { part: MockQuestion["parts"][number]; language?: "ar" | "en" | "both" }) {
  if (!part.enrichment) return null;
  return <span className="dm-enrichment-badge" data-mock-enrichment={part.id} dir={language === "en" ? "ltr" : "rtl"}>
    <Info size={14} aria-hidden="true" /><span>{language === "en" ? "Enrichment · " + part.enrichment.en : "إثرائي خارج المقرر · " + part.enrichment.ar}{language === "both" && <small lang="en" dir="ltr">{part.enrichment.en}</small>}</span>
  </span>;
}

export function QuestionPaper({
  question, partId, onPart, standalone = false,
}: { question: MockQuestion; partId?: string; onPart?: (id: string) => void; standalone?: boolean }) {
  if (question.sourceScan) return <section className="dm-question-document" dir="ltr" lang="en"><header className="dm-document-head"><div><span>{question.sourceScan.label} · {question.sourceScan.reference}</span><h2>{question.title}</h2></div><span className="dm-document-marks">{question.parts.reduce((n,p)=>n+p.marks,0)} marks</span></header><SourceTranscript source={question.sourceScan} kind="question" /></section>;
  return <section className="dm-question-document" dir="ltr" lang="en" aria-label={`Question ${question.number} paper`}>
    <header className="dm-document-head">
      <div><span>QUESTION {question.number}{standalone ? "" : " / 4"}</span><h2>{question.title}</h2></div>
      <span className="dm-document-marks">25 marks</span>
    </header>
    {question.exhibits.map((exhibit, index) => <section className="dm-exhibit" key={index}>
      <h3><span className="dm-exhibit-index">{String(index + 1).padStart(2, "0")}</span>{exhibit.title}</h3>
      {exhibit.paragraphs?.map((paragraph, n) => <p key={n}>{paragraph}</p>)}
      {exhibit.table && <div className="dm-exhibit-scroll" tabIndex={0} aria-label={exhibit.title + " table"}><table className="dm-data-table">
        <thead><tr>{exhibit.table.headers.map((header, n) => <th scope="col" key={n}>{header}</th>)}</tr></thead>
        <tbody>{exhibit.table.rows.map((row, n) => <tr key={n}>{row.map((cell, k) => k === 0 ? <th scope="row" key={k}>{cell}</th> : <td key={k}>{cell}</td>)}</tr>)}</tbody>
      </table></div>}
    </section>)}
    <section className="dm-requirements">
      <h3>Requirements</h3>
      {question.parts.map((part) => <div className="dm-requirement" key={part.id} data-current={partId === part.id || undefined}>
        <div><strong>{part.label}</strong><span>{part.marks} marks</span></div>{part.enrichment && <EnrichmentBadge part={part} language="en" />}<p>{part.requirement}</p>
        {onPart && <button className="dm-inline" type="button" onClick={() => onPart(part.id)}>Answer {part.label} <ChevronRight size={14}/></button>}
      </div>)}
    </section>
  </section>;
}

type TranscriptSource = NonNullable<MockQuestion["sourceScan"]>;
type TranscriptPage = { page: number; start: number; end: number; unit: string; text: string; method: "ocr" | "pdf-text"; lowConfidence?: number; wordCount?: number };
type TranscriptRecord = { id: string; edition: string; kind: "question" | "answer"; method: "ocr" | "pdf-text"; reviewStatus?: "body-checked"; sourceHeadingMismatch?: {question: string; answer: string}; sourceGap?: "old-theta-ethics"; pages: TranscriptPage[] };
const transcriptCache = new Map<string, Promise<Record<string, TranscriptRecord>>>();
function getTranscriptCollection(edition: TranscriptSource["edition"], kind: TranscriptRecord["kind"]) {
  const path = `/dipifr-transcripts/${edition}/${kind === "question" ? "questions" : "answers"}.json`;
  let request = transcriptCache.get(path);
  if (!request) {
    request = fetch(path).then(response => {
      if (!response.ok) throw new Error("Transcript not available");
      return response.json() as Promise<Record<string, TranscriptRecord>>;
    }).catch(error => { transcriptCache.delete(path); throw error; });
    transcriptCache.set(path, request);
  }
  return request;
}
export function SourceTranscript({source, kind}: { source: TranscriptSource; kind: TranscriptRecord["kind"] }) {
  const [retry, setRetry] = useState(0);
  const [mode,setMode] = useState<"text"|"source">("text");
  const [showRelated,setShowRelated] = useState(false);
  const key = `${source.edition}/${source.entryId}/${kind}`;
  const [state, setState] = useState<{key: string; record?: TranscriptRecord; error?: boolean}>({key});
  useEffect(() => {
    let active = true;
    setState({key});
    setMode("text");
    setShowRelated(false);
    getTranscriptCollection(source.edition, kind).then(collection => {
      const record = collection[source.entryId];
      if (!record || record.id !== source.entryId || record.edition !== source.edition || record.kind !== kind || !record.pages?.length) throw new Error("Transcript identity mismatch");
      if (active) setState({key, record});
    }).catch(() => { if (active) setState({key, error: true}); });
    return () => { active = false; };
  }, [key, source.edition, source.entryId, kind, retry]);
  if (state.key !== key || (!state.record && !state.error)) return <p role="status" dir="rtl">جارٍ تحميل {kind === "question" ? "نص السؤال" : "نص الإجابة"}…</p>;
  if (state.error || !state.record) return <div role="alert" dir="rtl"><p>تعذّر تحميل النص المطابق لهذا السؤال.</p><button type="button" className="dm-secondary" onClick={() => setRetry(value=>value+1)}>إعادة المحاولة</button></div>;
  const record = state.record;
  return <section data-source-transcript={kind} data-source-entry={record.id} className="dm-source-transcript">
    <p className="dm-transcript-note" dir="rtl">{record.reviewStatus === "body-checked" ? "تمت مراجعة متن النص والأرقام والجداول بصريًا مقابل صورة المصدر. تبقى الصورة المرجع للتنسيق الأصلي." : record.method === "ocr" ? "النص المستخرج آليًا لم يُراجع حرفيًا. اعتمد صورة المصدر المطابقة للأرقام والرموز والجداول قبل إجراء الحسابات." : "نص مستخرج من طبقة PDF النصية؛ افتح صورة المصدر لرؤية تنسيق الجداول الأصلي."}</p>
    {kind==="answer"&&record.sourceHeadingMismatch&&<p className="dm-transcript-note" dir="rtl" data-source-heading-mismatch>تنبيه: اسم الشركة في عنوان الحل الأصلي ({record.sourceHeadingMismatch.answer}) يختلف عن عنوان السؤال ({record.sourceHeadingMismatch.question}). تم التأكد من تطابق المسألة ومحتوى الحل؛ أُبقي العنوان كما طبعه المصدر.</p>}
    {kind==="answer"&&record.sourceGap==="old-theta-ethics"&&<div className="dm-transcript-note" dir="rtl" data-source-gap>
      <p>النسخة القديمة ناقصة في جزء الأخلاقيات: بعد عنوان هذا الجزء يطبع الملف جدولًا توضيحيًا غير متعلق بالمسألة. الحل الأصلي أدناه محفوظ كما ورد. يمكنك مراجعة حل المسألة المناظرة Q07 من أحدث Kit، الذي يحتوي على شرح الأخلاقيات.</p>
      <button className="dm-secondary" type="button" aria-expanded={showRelated} onClick={()=>setShowRelated(v=>!v)}>{showRelated?"إخفاء الحل من أحدث Kit":"عرض الحل المناظر من أحدث Kit (Q07)"}</button>
      {showRelated&&<section className="dm-source-transcript" dir="ltr"><h3>Related answer · BPP Dec 2026–Jun 2027 · Q07</h3><SourceTranscript source={{edition:"bpp-2026-27",entryId:"Q07",label:"BPP Dec 2026–Jun 2027",reference:"Q07"}} kind="answer"/></section>}
    </div>}
    <div className="dm-source-mode" dir="rtl" role="group" aria-label="طريقة عرض المصدر"><button type="button" aria-pressed={mode==="text"} data-source-view="text" onClick={()=>setMode("text")}>النص القابل للنسخ</button><button type="button" aria-pressed={mode==="source"} data-source-view="source" onClick={()=>setMode("source")}>صورة المصدر</button></div>
    {mode==="source" ? <DipIfrSourceFacsimile source={source} kind={kind} pages={record.pages}/> : record.pages.map((page, index) => <section key={index} className="dm-transcript-page">
      <small dir="rtl">صفحة PDF الأصلية {page.page}</small>
      <pre dir="ltr" lang="en">{page.text}</pre>
    </section>)}
  </section>;
}
