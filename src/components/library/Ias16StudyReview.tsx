import { useRef, type ReactNode } from "react";
import {
  calculations, definitions, officialSources, practicalErrors, printRows, recall, reviewLabels,
  scope, specialCases, type ReviewLanguage,
} from "./ias16-study-review-content";

const panel = "min-w-0 rounded-xl border border-[#A88765]/45 bg-white p-3 sm:p-4 [overflow-wrap:anywhere]";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
const smallLabel = "mt-1 block text-xs font-semibold leading-5 text-[#635243]";

function printHtml(lang: ReviewLanguage) {
  const ar = lang === "ar";
  const safe = (value: string) => value.replace(/[&<>"']/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[s] ?? s);
  const title = ar ? "IAS 16 | العقارات والآلات والمعدات" : "IAS 16 | Property, Plant and Equipment";
  const subtitle = ar ? "ورقة مراجعة • دورة حياة الأصل في سبع خطوات" : "Review sheet • Asset life cycle in seven steps";
  return `<!doctype html><html lang="${lang}" dir="${ar ? "rtl" : "ltr"}"><head><meta charset="utf-8">
    <title>${safe(title)}</title><style>
    @page { size: A4 portrait; margin: 14mm; }
    * { box-sizing: border-box; }
    body { color:#211a15; background:white; margin:0; font: 11pt/1.48 system-ui, "Noto Sans Arabic", Arial, sans-serif; }
    h1 { font-size: 23pt; line-height: 1.35; margin: 0; }
    header { border-bottom: 2px solid #865f40; margin-bottom: 5mm; padding-bottom: 3mm; }
    header p { margin: 2mm 0 0; font-weight: 700; }
    table { width:100%; border-collapse:collapse; border-spacing:0; }
    th,td { text-align:start; padding:2.8mm 2mm; vertical-align:top; border-bottom:1px solid #c7afa0; }
    th { width:24%; font-weight:750; }
    tr { break-inside:avoid; }
    .ref { display:block; margin-top:1mm; font-size:9pt; font-weight:700; }
    footer { margin-top: 4mm; font-size: 9pt; }
    </style></head><body><header><h1>${safe(title)}</h1><p>${safe(subtitle)}</p></header>
    <table aria-label="${safe(subtitle)}"><tbody>
    ${printRows.map(([label, rule, ref]) => `<tr><th scope="row">${safe(label[lang])}</th><td>${safe(rule[lang])}<bdi class="ref" dir="ltr">${safe(ref)}</bdi></td></tr>`).join("")}
    </tbody></table><footer>${ar ? "صياغة تعليمية للمراجعة؛ راجع الفقرات المشار إليها من المعايير الرسمية." : "An original study aid; consult the referenced paragraphs in the official Standards."}</footer>
    </body></html>`;
}

function ReviewTable({ label, columns, rows }: { label: string; columns: string[]; rows: ReactNode[][] }) {
  return (
    <table aria-label={label} className="w-full table-fixed border-collapse text-xs sm:text-sm [overflow-wrap:anywhere]">
      <thead className="bg-[#F5F1EB]"><tr>
        {columns.map((value, i) => (
          <th key={value} scope="col" className={`p-1.5 text-start leading-5 sm:p-2 ${i === 0 ? "w-[27%]" : ""}`}>{value}</th>
        ))}
      </tr></thead>
      <tbody>
        {rows.map(([first, ...rest], i) => (
          <tr key={i} className="border-b border-[#A88765]/35 align-top last:border-0">
            <th scope="row" className="p-1.5 text-start font-bold sm:p-2">{first}</th>
            {rest.map((value, index) => <td key={index} className="p-1.5 sm:p-2">{value}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const Ref = ({ children }: { children: string }) => <bdi dir="ltr" className={smallLabel}>{children}</bdi>;

export function Ias16StudyReview({ lang }: { lang: ReviewLanguage }) {
  const ar = lang === "ar";
  const printFrame = useRef<HTMLIFrameElement>(null);
  const t = (key: keyof typeof reviewLabels) => reviewLabels[key][lang];
  return (
    <section id="ias16-quick-review" data-ias16-study-review tabIndex={-1} lang={lang} dir={ar ? "rtl" : "ltr"}
      aria-labelledby="ias16-review-title" className="min-w-0 scroll-mt-28 space-y-4 text-sm leading-6 text-[#1C1B19]">
      <header className="rounded-2xl border border-[#A88765]/45 bg-[#1C1B19] p-4 text-[#F5F1EB]">
        <p className="font-bold text-[#d6b38f]"><bdi>IAS 16</bdi></p>
        <h3 id="ias16-review-title" className="font-display text-xl font-bold">{t("title")}</h3>
        <p className="mt-2">{t("intro")}</p>
      </header>
      <section className={panel} aria-labelledby="ias16-defs-title">
        <h4 className="mb-2 text-base font-bold" id="ias16-defs-title">{t("definitions")}</h4>
        <ReviewTable label={t("definitions")} columns={[t("term"), t("meaning"), t("cue")]} rows={
          definitions.map(([term, meaning, cue, ref]) => [term[lang], meaning[lang], <span key={ref}>{cue[lang]}<Ref>{ref}</Ref></span>])
        } />
      </section>
      <section className={panel} aria-labelledby="ias16-scope-table-title">
        <h4 className="mb-2 text-base font-bold" id="ias16-scope-table-title">{t("applicable")}</h4>
        <ReviewTable label={t("applicable")} columns={[t("fact"), t("standard"), t("reason")]} rows={
          scope.map(([fact, standard, reason, ref]) => [fact[lang], <bdi key={standard} dir="ltr" className="font-bold">{standard}</bdi>,
            <span key={ref}>{reason[lang]}<Ref>{ref}</Ref></span>])
        } />
      </section>
      <div className="grid min-w-0 gap-3 lg:grid-cols-2">
        {([["exceptions", specialCases], ["errors", practicalErrors]] as const).map(([key, data]) => (
          <section key={key} className={panel} aria-labelledby={`ias16-review-${key}`}>
            <h4 id={`ias16-review-${key}`} className="mb-2 text-base font-bold">{t(key)}</h4>
            <dl className="space-y-3">{data.map(([title, explanation, ref]) => (
              <div key={title.en} className="border-s-2 border-[#A88765] ps-2">
                <dt className="font-bold">{title[lang]}</dt><dd>{explanation[lang]}<Ref>{ref}</Ref></dd>
              </div>
            ))}</dl>
          </section>
        ))}
      </div>
      <section className={panel} aria-labelledby="ias16-cheat-title">
        <h4 id="ias16-cheat-title" className="mb-2 text-base font-bold">{t("cheat")}</h4>
        <button data-ias16-print-button type="button" onClick={() => printFrame.current?.contentWindow?.print()}
          className={`mb-3 inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#A88765]/65 bg-[#F5F1EB] px-3 font-bold text-[#473322] hover:bg-[#EADAC9] ${focus}`}>
          <span aria-hidden="true">▤</span>{t("print")}
        </button>
        <dl className="grid min-w-0 gap-2 sm:grid-cols-2">{printRows.map(([title, rule, ref]) => (
          <div key={title.en} className="rounded-lg border border-[#A88765]/35 p-2">
            <dt className="font-bold">{title[lang]}</dt><dd>{rule[lang]}<Ref>{ref}</Ref></dd>
          </div>
        ))}</dl>
        <iframe data-ias16-print-frame ref={printFrame} title={t("cheat")} aria-hidden="true" tabIndex={-1}
          sandbox="allow-same-origin allow-modals" className="pointer-events-none absolute size-px overflow-hidden border-0 opacity-0" srcDoc={printHtml(lang)} />
      </section>
      <section className={panel} aria-labelledby="ias16-quick-title">
        <h4 id="ias16-quick-title" className="mb-2 text-base font-bold">{t("quick")}</h4>
        <div className="grid min-w-0 gap-2 lg:grid-cols-2">
          {recall.map(([question, answer, ref], index) => (
            <div key={question.en} data-ias16-recall-card className="min-w-0 rounded-lg border border-[#A88765]/40 p-2.5">
              <p className="font-bold">{t("question")} <bdi>{index + 1}</bdi>: {question[lang]}</p>
              <details key={lang} className="mt-1 rounded-lg bg-[#F5F1EB]">
                <summary className={`min-h-11 cursor-pointer rounded px-2 py-2 font-bold text-[#473322] ${focus}`}>{t("answer")}</summary>
                <p className="px-2 pb-2" data-ias16-recall-answer>{answer[lang]}<Ref>{ref}</Ref></p>
              </details>
            </div>
          ))}
          {calculations.map(({ prompt, answer, formula, ref }, index) => (
            <div key={formula} data-ias16-calculation-card className="min-w-0 rounded-lg border border-[#A88765]/55 p-2.5">
              <p className="font-bold">{t("calculation")} <bdi>{index + 1}</bdi>: {prompt[lang]}</p>
              <details key={lang} className="mt-1 rounded-lg bg-[#F5F1EB]">
                <summary className={`min-h-11 cursor-pointer rounded px-2 py-2 font-bold text-[#473322] ${focus}`}>{t("answer")}</summary>
                <div className="px-2 pb-2" data-ias16-calculation-answer>
                  <p><bdi dir="ltr" className="font-bold tabular-nums">{formula}</bdi></p><p>{answer[lang]}</p><Ref>{ref}</Ref>
                </div>
              </details>
            </div>
          ))}
        </div>
      </section>
      <nav className="rounded-xl border border-[#A88765]/45 bg-white p-3" aria-label={t("sources")}>
        <h4 className="mb-2 font-bold">{t("sources")}</h4>
        <ul className="flex flex-wrap gap-2">
          {officialSources.map(([name, href]) => <li key={name}>
            <a href={href} className={`inline-flex min-h-11 items-center gap-1 rounded-lg border border-[#A88765]/45 px-2 font-bold text-[#473322] no-underline hover:bg-[#F5F1EB] ${focus}`}>
              <span aria-hidden="true">↗</span><bdi>{name}</bdi>
            </a>
          </li>)}
        </ul>
      </nav>
    </section>
  );
}
