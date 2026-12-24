export type DipIfrWrittenPracticeContent = {
  title: string;
  intro: string;
  minutes: number;
  marks: number;
  prompt: string[];
  tasks: string[];
  timing: { label: string; minutes: number }[];
  facts: { fact: string; implication: string }[];
  steps: string[];
  traps: { mistake: string; correction: string }[];
  phrases: { ar: string; en: string }[];
  model: { title: string; body: string[]; formula?: string[] }[];
  rubric: { criterion: string; marks: number }[];
  journals: { account: string; debit?: string; credit?: string }[];
  sources: { title: string; href: string }[];
};

const card = "min-w-0 rounded-xl border border-[#A88765]/45 bg-white p-3 sm:p-4";
const heading = "mb-2 text-base font-bold";
const list = "list-decimal space-y-1.5 ps-5";
const summary = "min-h-11 cursor-pointer rounded-lg px-3 py-2.5 font-bold text-[#463222] hover:bg-[#EADAC9] focus-visible:outline focus-visible:outline-2";

export function DipIfrWrittenPractice({ id, lang, content, workingFirst = false }: {
  id: string;
  lang: "ar" | "en";
  content: DipIfrWrittenPracticeContent;
  workingFirst?: boolean;
}) {
  const ar = lang === "ar";
  const t = (arabic: string, english: string) => ar ? arabic : english;
  return <section id={id} data-dipifr-written-practice lang={lang} dir={ar ? "rtl" : "ltr"}
    tabIndex={-1} aria-labelledby={id + "-title"}
    className="min-w-0 scroll-mt-28 space-y-3 rounded-2xl border border-[#A88765]/45 bg-[#FCFBF9] p-3 text-sm leading-7 text-[#1C1B19] [overflow-wrap:anywhere] sm:p-4">
    <header className="rounded-xl bg-[#1C1B19] p-4 text-[#F5F1EB]">
      <p className="font-bold text-[#d6b38f]">{t("تدريب كتابي محاكى", "Timed written practice")}</p>
      <h3 id={id + "-title"} className="font-display text-xl font-bold">{content.title}</h3>
      <p>{content.intro}</p>
      <p className="mt-1 font-bold"><bdi>{content.marks}</bdi>{t(" درجات تدريبية · ", " practice marks · ")}<bdi>{content.minutes}</bdi>{t(" دقيقة", " minutes")}</p>
    </header>
    <div className={card}>
      <h4 className={heading}>{t("السؤال", "The question")}</h4>
      <div className="space-y-2">{content.prompt.map(item => <p key={item}>{item}</p>)}</div>
      <h4 className={heading + " mt-3"}>{t("المطلوب", "Requirements")}</h4>
      <ol className={list}>{content.tasks.map(item => <li key={item}>{item}</li>)}</ol>
    </div>
    <div className="grid min-w-0 items-start gap-3 md:grid-cols-2">
      <div className={card}>
        <h4 className={heading}>{t("قسّم وقتك", "Budget your time")}</h4>
        <ol className={list}>{content.timing.map(item => <li key={item.label}><bdi>{item.minutes}</bdi>{t(" دقيقة: ", " min: ")}{item.label}</li>)}</ol>
      </div>
      <div className={card}>
        <h4 className={heading}>{t("رتّب إجابتك", "Structure your answer")}</h4>
        <ol className={list}>{content.steps.map(item => <li key={item}>{item}</li>)}</ol>
      </div>
    </div>
    <details key={lang + "-model"} data-written-model className="min-w-0 rounded-xl border border-[#A88765]/55 bg-[#F5F1EB]">
      <summary className={summary}>{t("اكشف الإجابة النموذجية وتوزيع الدرجات", "Reveal model answer and marking guide")}</summary>
      <div className="space-y-3 p-2 pt-0 sm:p-3 sm:pt-0">
        {!workingFirst && <div className={card}>
          <h4 className={heading}>{t("استخرج الوقائع واربطها بالمعالجة", "Extract facts and link them to the accounting")}</h4>
          <dl className="space-y-2">{content.facts.map(({ fact, implication }) => <div key={fact} className="border-s-2 border-[#A88765] ps-2"><dt className="font-bold">{fact}</dt><dd>{implication}</dd></div>)}</dl>
        </div>}
        <div className={card}>
          <h4 className={heading}>{t("الإجابة النموذجية", "Model answer")}</h4>
          {workingFirst ? <div data-ias23-written-show><h5 className="font-bold text-[#634932]"><bdi>SHOW</bdi> · {t("الحساب والقيود", "Working and journals")}</h5><ol className={list}>{content.model.flatMap(item => item.formula ?? []).map(value => <li key={value}><bdi dir="ltr" className="font-mono font-semibold [overflow-wrap:anywhere]">{value}</bdi></li>)}</ol></div> : <ol className={list}>{content.model.map(item => <li key={item.title}>
            <p className="font-bold">{item.title}</p>
            {item.body.map(row => <p key={row}>{row}</p>)}
            {item.formula?.map(value => <p key={value} className="font-semibold tabular-nums"><bdi dir="ltr">{value}</bdi></p>)}
          </li>)}</ol>}
          <table className="mt-3 w-full table-fixed border-collapse">
            <caption className="text-start font-bold">{t("القيود (ريال سعودي)", "Journal entries (SAR)")}</caption>
            <thead className="border-b border-[#A88765]/50"><tr>
              <th scope="col" className="w-1/2 text-start">{t("الحساب", "Account")}</th>
              <th scope="col" className="text-end">{t("مدين", "Debit")}</th>
              <th scope="col" className="text-end">{t("دائن", "Credit")}</th>
            </tr></thead>
            <tbody>{content.journals.map((row, i) => <tr key={i} className="border-b border-[#A88765]/30 align-top">
              <th scope="row" className="py-1 text-start font-medium">{row.account}</th>
              <td className="py-1 text-end"><bdi>{row.debit ?? "–"}</bdi></td>
              <td className="py-1 text-end"><bdi>{row.credit ?? "–"}</bdi></td>
            </tr>)}</tbody>
          </table>
          {workingFirst && <div data-ias23-written-explain className="mt-3 rounded-lg border-s-4 border-[#A88765] bg-[#F5F1EB] p-3">
            <h5 className="font-bold text-[#634932]"><bdi>EXPLAIN</bdi> · {t("القاعدة والتطبيق والنتيجة", "Rule, application and conclusion")}</h5>
            <ol className={list}>{content.model.map(item => <li key={item.title}><p className="font-bold">{item.title}</p>{item.body.map(row => <p key={row}>{row}</p>)}</li>)}</ol>
            <h5 className="mt-2 font-bold">{t("الوقائع الدالة", "Evidence from the facts")}</h5><dl className="space-y-2">{content.facts.map(({fact,implication}) => <div key={fact} className="border-s-2 border-[#A88765] ps-2"><dt className="font-bold">{fact}</dt><dd>{implication}</dd></div>)}</dl>
          </div>}
        </div>
        <div className={card} data-written-rubric>
          <h4 className={heading}>{t("التصحيح الذاتي", "Self-marking guide")}</h4>
          <p>{t("توزيع مقترح لهذا التدريب فقط، وليس نموذج درجات رسميًا من ACCA.", "The suggested marks apply to this practice only; this is not an official ACCA marking scheme.")}</p>
          <ol className={list}>{content.rubric.map(item => <li key={item.criterion}>{item.criterion} (<bdi>{item.marks}</bdi>{t(" درجة", " mark(s)")})</li>)}</ol>
        </div>
        <div className={card}>
          <h4 className={heading}>{t("فخاخ تصحّحها بعد المحاولة", "Traps to correct after your attempt")}</h4>
          <dl className="space-y-2">{content.traps.map(item => <div key={item.mistake}><dt className="font-bold">{item.mistake}</dt><dd>{item.correction}</dd></div>)}</dl>
        </div>
        <div className={card}>
          <h4 className={heading}>{t("جمل مفتاحية بالعربي والإنجليزي", "Key phrases in Arabic and English")}</h4>
          <ul className="space-y-2">{content.phrases.map(item => <li key={item.en} className="border-s-2 border-[#A88765] ps-2">
            <p lang="ar" dir="rtl">{item.ar}</p><p lang="en" dir="ltr">{item.en}</p>
          </li>)}</ul>
          <ul className="mt-2 flex flex-wrap gap-2">{content.sources.map(item => <li key={item.href}>
            <a href={item.href} className="inline-flex min-h-11 items-center rounded border border-[#A88765]/50 px-2 font-bold text-[#634932] hover:bg-[#F5F1EB]"><span aria-hidden="true" className="me-1">↗</span>{item.title}</a>
          </li>)}</ul>
        </div>
      </div>
    </details>
  </section>;
}
