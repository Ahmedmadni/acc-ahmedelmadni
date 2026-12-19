import { BookOpenText, Lightbulb, ListChecks, Scale, Target } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { DipIfrLessonCode } from "./DipIfrStandardLesson";

type Language = "ar" | "en";
const pair = (ar: string, en: string) => ({ ar, en });
const entry = (title: ReturnType<typeof pair>, left: ReturnType<typeof pair>, right: ReturnType<typeof pair>, ref: string) => ({ title, left, right, ref });

const sheets = {
  "IAS 16": {
    intro: pair("العقارات والآلات والمعدات: من إثبات الأصل إلى إهلاكه واستبعاده.", "Property, plant and equipment: from recognition to depreciation and derecognition."),
    overview: [
      pair("الاعتراف: منافع اقتصادية مستقبلية محتملة وتكلفة قابلة للقياس بموثوقية. الفقرتان 6–7.", "Recognition: probable future economic benefits and reliably measurable cost. Paragraphs 6–7."),
      pair("القياس الأولي بالتكلفة؛ أضف فقط البنود المؤهلة حتى يصبح الأصل في الموقع والحالة المقصودين. الفقرات 15–20A.", "Measure initially at cost; include only eligible expenditure until the asset reaches its intended location and condition. Paragraphs 15–20A."),
    ],
    cols: [pair("نموذج التكلفة", "Cost model"), pair("نموذج إعادة التقييم", "Revaluation model")],
    rows: [
      entry(pair("القيمة الدفترية", "Carrying amount"), pair("التكلفة ناقص مجمع الإهلاك وخسائر الاضمحلال المتراكمة.", "Cost less accumulated depreciation and impairment losses."), pair("القيمة العادلة بتاريخ إعادة التقييم ناقص الإهلاك والاضمحلال المتراكمين بعد ذلك التاريخ.", "Fair value at revaluation less subsequent accumulated depreciation and impairment."), "30–31"),
      entry(pair("التطبيق", "Application"), pair("سياسة تُطبّق على فئة كاملة من الأصول.", "Apply the accounting policy to an entire class."), pair("أعد تقييم الفئة كلها، وكرّر بما يمنع فرقًا جوهريًا عن القيمة العادلة.", "Revalue the entire class and repeat often enough to avoid a material difference from fair value."), "29, 31, 34, 36"),
      entry(pair("أثر إعادة التقييم", "Revaluation effect"), pair("لا زيادة إعادة تقييم في نموذج التكلفة؛ يبقى اختبار الاضمحلال منفصلًا.", "No upward revaluation under cost; impairment remains a separate assessment."), pair("الزيادة غالبًا في الدخل الشامل الآخر، والانخفاض غالبًا في الربح أو الخسارة، مع قواعد عكس الأثر السابق للأصل نفسه.", "Increases generally go to OCI and decreases to profit or loss, subject to reversal rules for the same asset."), "39–40, 63"),
    ],
    ask: pair("تكلفة آلة 120,000 ريال، قيمتها المتبقية 20,000، وعمرها النافع 5 سنوات. أصبحت متاحة في 1 يناير. ما القيمة الدفترية بعد سنة بنموذج التكلفة والقسط الثابت، دون اضمحلال؟", "A machine costs SAR 120,000, has a SAR 20,000 residual value and a five-year useful life. It is available on 1 January. Under straight-line depreciation and the cost model, what is its carrying amount after one year, with no impairment?"),
    answer: pair("الإهلاك = (120,000 − 20,000) ÷ 5 = 20,000. القيمة الدفترية = 100,000 ريال. الفقرات 30 و50–51 و55 و62.", "Depreciation = (120,000 − 20,000) ÷ 5 = 20,000. Carrying amount = SAR 100,000. Paragraphs 30, 50–51, 55 and 62."),
    takeaways: [
      pair("الإهلاك يبدأ من الإتاحة للاستخدام لا من أول إنتاج. الفقرة 55.", "Start depreciation when available for use, not at first production. Paragraph 55."),
      pair("حلّل إعادة التقييم والاضمحلال كلًا وفق قاعدته؛ لا تفترض أن كل زيادة أو نقص يذهب للمكان نفسه. الفقرات 39–40 و63.", "Analyse revaluation and impairment under their own rules; not every increase or decrease goes to the same place. Paragraphs 39–40 and 63."),
    ],
    practice: "#ias16-initial-cost-practice",
  },
  "IAS 23": {
    intro: pair("تكاليف الاقتراض: حدّد ما يدخل تكلفة الأصل المؤهل، والفترة التي يخصها.", "Borrowing costs: identify what belongs in qualifying-asset cost and for which period."),
    overview: [
      pair("الأصل المؤهل يحتاج بطبيعته فترة جوهرية ليصبح جاهزًا للاستخدام أو البيع؛ التكاليف المباشرة المؤهلة تُرسمل وغيرها مصروف. الفقرتان 5 و8.", "A qualifying asset necessarily takes a substantial period to get ready for use or sale. Capitalise eligible directly attributable costs and expense the others. Paragraphs 5 and 8."),
      pair("ابدأ عندما تجتمع النفقات وتكاليف الاقتراض وأنشطة الإعداد. راجع التوقف الممتد والإتمام الجوهري. الفقرات 17 و20–22.", "Start when expenditure, borrowing costs and preparation activities all exist. Check extended suspension and substantial completion. Paragraphs 17 and 20–22."),
    ],
    cols: [pair("اقتراض مخصص", "Specific borrowing"), pair("اقتراض عام", "General borrowing")],
    rows: [
      entry(pair("طريقة الحساب", "Calculation"), pair("التكلفة الفعلية المؤهلة − دخل الاستثمار المؤقت المتعلق بالأموال المخصصة.", "Eligible actual cost less temporary investment income earned on the specific funds."), pair("معدل الرسملة المرجّح لتكاليف الاقتراض العام المنطبقة × النفقات المؤهلة على الأصل.", "Weighted-average rate of applicable general borrowing costs × eligible asset expenditure."), "12–14"),
      entry(pair("تجنّب الازدواج", "Prevent double counting"), pair("لا تطبّق معدل الاقتراض العام على نفقة موّلت بالفعل من الاقتراض المخصص.", "Do not apply the general rate to expenditure already funded by specific borrowing."), pair("استبعد الاقتراض المخصص من تجميعة المعدل إلى أن تكتمل أنشطة إعداد أصله جوهريًا.", "Exclude specific borrowings from the rate pool until substantially all preparation activities for their asset are complete."), "12–14"),
      entry(pair("فحص المبلغ", "Amount check"), pair("احسب التكاليف ضمن الفترات المؤهلة واطرح دخل الاستثمار المؤقت المرتبط.", "Use eligible periods and deduct the related temporary investment income."), pair("اخفض النفقات بدفعات التقدم والمنح ذات الصلة؛ إجمالي الرسملة لا يتجاوز تكاليف الاقتراض المتكبدة في الفترة.", "Reduce expenditure for related progress payments and grants; total capitalisation cannot exceed borrowing costs incurred in the period."), "12–14, 18"),
    ],
    ask: pair("اقتراض مخصص 600,000 ريال بفائدة سنوية 6%، استوفت المنشأة شروط الرسملة طوال ستة أشهر بلا توقف، وحقّقت 2,000 ريال من الاستثمار المؤقت للأموال المخصصة خلال الفترة. ما المبلغ المؤهل؟", "Specific borrowing is SAR 600,000 at 6% per year. Capitalisation conditions are met for six months without suspension. Temporary investment of these specific funds earned SAR 2,000 during the period. How much is eligible?"),
    answer: pair("الفائدة الفعلية = 600,000 × 6% × 6/12 = 18,000. المبلغ المؤهل بعد الدخل المؤقت = 16,000 ريال. الفقرتان 12–13.", "Actual interest = 600,000 × 6% × 6/12 = 18,000. Eligible after temporary income = SAR 16,000. Paragraphs 12–13."),
    takeaways: [
      pair("ليست كل فترة تأخّر توقفًا؛ الأعمال الفنية أو الإدارية الجوهرية والتأخّر اللازم لطبيعة الإعداد لهما حكم مختلف. الفقرتان 20–21.", "Not every delay suspends capitalisation; substantial technical or administrative work and delays inherent in preparation are treated differently. Paragraphs 20–21."),
      pair("أفصح عن المبلغ المرسمل ومعدل الرسملة المستخدم. الفقرة 26.", "Disclose the amount capitalised and the capitalisation rate used. Paragraph 26."),
    ],
    practice: "#ias23-capitalisation-practice",
  },
} as const;

function Card({ id, title, icon: Icon, children }: { id: string; title: string; icon: LucideIcon; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="min-w-0 overflow-hidden rounded-2xl border border-[#A88765]/35 bg-[#FCFBF9] shadow-sm">
      <h3 id={id} className="flex items-center gap-2 bg-[#29231E] px-4 py-3 text-base font-extrabold text-white">
        <Icon aria-hidden="true" className="size-5 shrink-0 text-[#D8B88D]" /><span>{title}</span>
      </h3>
      <div className="min-w-0 space-y-3 p-4 text-sm leading-7 text-[#3C3026]">{children}</div>
    </section>
  );
}

export function DipIfrStandardCheatSheet({ code, lang }: { code: DipIfrLessonCode; lang: Language }) {
  const s = sheets[code];
  const l = (ar: string, en: string) => lang === "ar" ? ar : en;
  const heading = l("ورقة مراجعة المعيار", "Standard cheat sheet");
  const body = "min-w-0 space-y-2 [overflow-wrap:anywhere]";
  return (
    <section id="dipifr-standard-cheat-sheet" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} aria-labelledby="dipifr-cheat-title" className="min-w-0 scroll-mt-28 space-y-4">
      <header className="rounded-2xl border border-[#A88765]/25 bg-[#F3ECE3] px-4 py-4 sm:px-6">
        <p className="font-bold text-[#62482e]"><bdi>{code}</bdi></p>
        <h2 id="dipifr-cheat-title" className="text-2xl font-black text-[#1C1B19] sm:text-3xl">{heading}</h2>
        <p className="mt-1 text-sm leading-6 text-[#3C3026]">{s.intro[lang]}</p>
      </header>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <div className="min-w-0 md:col-span-2">
        <Card id="dipifr-cheat-rules" title={l("نظرة سريعة والقواعد الحاكمة", "At a glance: core rules")} icon={BookOpenText}>
          <ul className="grid list-disc gap-2 ps-5 md:grid-cols-2">{s.overview.map(item => <li key={item.en}>{item[lang]}</li>)}</ul>
          <a className="inline-flex min-h-11 items-center font-bold text-[#62482e] underline focus-visible:outline focus-visible:outline-2" href="#dipifr-lesson-start">{l("شاهد خريطة القرار وأهداف الدرس", "See the decision map and objectives")}</a>
        </Card>
        </div>
        <div className="min-w-0 md:col-span-2">
          <Card id="dipifr-cheat-comparison" title={l("مقارنة في لمحة", "Side-by-side comparison")} icon={Scale}>
            <table aria-labelledby="dipifr-cheat-comparison" className="hidden w-full table-fixed border-collapse text-start md:table">
              <thead><tr className="bg-[#F3ECE3]"><th scope="col" className="w-1/5 p-2 text-start">{l("البند", "Criterion")}</th>{s.cols.map(item => <th key={item.en} scope="col" className="w-2/5 p-2 text-start">{item[lang]}</th>)}</tr></thead>
              <tbody>{s.rows.map(row => <tr key={row.title.en} className="align-top border-b border-[#A88765]/30"><th scope="row" className="p-2 text-start">{row.title[lang]} <bdi className="block">{code}:{row.ref}</bdi></th><td className="p-2">{row.left[lang]}</td><td className="p-2">{row.right[lang]}</td></tr>)}</tbody>
            </table>
            <div className="grid gap-3 md:hidden">{s.rows.map(row => (
              <div key={row.title.en} className="rounded-xl border border-[#A88765]/30 p-3">
                <h4 className="font-extrabold">{row.title[lang]} · <bdi>{code}:{row.ref}</bdi></h4>
                <dl className={body}><div><dt className="font-bold">{s.cols[0][lang]}</dt><dd>{row.left[lang]}</dd></div><div><dt className="font-bold">{s.cols[1][lang]}</dt><dd>{row.right[lang]}</dd></div></dl>
              </div>
            ))}</div>
          </Card>
        </div>
        <Card id="dipifr-cheat-example" title={l("مثال سريع: جرّب قبل الحل", "Quick example: try first")} icon={Lightbulb}>
          <p>{s.ask[lang]}</p>
          <details className="rounded-xl border border-[#A88765]/40 px-3">
            <summary className="min-h-11 cursor-pointer py-2 font-bold focus-visible:outline focus-visible:outline-2">{l("اكشف الحل", "Reveal the solution")}</summary>
            <p className="pb-3">{s.answer[lang]}</p>
          </details>
          <a className="inline-flex min-h-11 items-center font-bold text-[#62482e] underline focus-visible:outline focus-visible:outline-2" href={s.practice}>{l("انتقل للتمرين مع التغذية الراجعة", "Open the practice with feedback")}</a>
        </Card>
        <div className="min-w-0">
          <Card id="dipifr-cheat-takeaways" title={l("أهم ما تتذكره", "Key takeaways")} icon={Target}>
            <ul className="grid gap-3 sm:grid-cols-2">{s.takeaways.map(item => <li key={item.en} className="flex items-start gap-2"><ListChecks aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#7c6045]" /><span>{item[lang]}</span></li>)}</ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
