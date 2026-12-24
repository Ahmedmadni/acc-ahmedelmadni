import { ChevronRight, Info } from "lucide-react";
import type { MockQuestion } from "@/lib/dipifr-mock-types";

export function EnrichmentBadge({ part, language = "ar" }: { part: MockQuestion["parts"][number]; language?: "ar" | "en" | "both" }) {
  if (!part.enrichment) return null;
  return <span className="dm-enrichment-badge" data-mock-enrichment={part.id} dir={language === "en" ? "ltr" : "rtl"}>
    <Info size={14} aria-hidden="true" /><span>{language === "en" ? "Enrichment · " + part.enrichment.en : "إثرائي خارج المقرر · " + part.enrichment.ar}{language === "both" && <small lang="en" dir="ltr">{part.enrichment.en}</small>}</span>
  </span>;
}

export function QuestionPaper({
  question, partId, onPart,
}: { question: MockQuestion; partId?: string; onPart?: (id: string) => void }) {
  return <section className="dm-question-document" dir="ltr" lang="en" aria-label={`Question ${question.number} paper`}>
    <header className="dm-document-head">
      <div><span>QUESTION {question.number} / 4</span><h2>{question.title}</h2></div>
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
