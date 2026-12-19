import { Link } from "@tanstack/react-router";

type Lang = "ar" | "en";
const panel = "my-5 min-w-0 scroll-mt-24 rounded-3xl border border-[#A88765]/30 bg-[#FCFBF9] p-5 text-[#1C1B19] sm:p-7";
const link = "inline-flex min-h-11 items-center rounded underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";
const examDocs = "https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_examinable_docs.pdf";
const syllabus = "https://www.accaglobal.com/middle-east/en/student/exam-support-resources/dipifr-study-resources/dipifr-syllabus-study-guide.html";

export function DipIfrStart({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  return (
    <section id="dipifr-start" lang={lang} dir={ar ? "rtl" : "ltr"} aria-labelledby="dipifr-start-title" className={panel + " mx-auto max-w-6xl"}>
      <h2 id="dipifr-start-title" className="text-2xl font-bold">{ar ? "ابدأ هنا: دبلومة DipIFR" : "Start here: DipIFR"}</h2>
      <p className="mt-2">{ar ? "خريطة لدورة ديسمبر 2026 / يونيو 2027؛ لا تفترض تسجيلك في جلسة بعينها." : "A map for December 2026 / June 2027; it does not assume you are registered for a particular sitting."}</p>
      <ol className="mt-4 list-decimal space-y-2 ps-6">
        <li>{ar ? "ميّز بين دور مجلس المعايير، ومتطلبات المعايير، والإطار المفاهيمي." : "Distinguish the Board’s role, the requirements in the standards, and the Conceptual Framework."}</li>
        <li>{ar ? "راجع قائمة الوثائق المقررة ودليل الدراسة معًا. قابلية الاختبار لا تعني أن تاريخ النفاذ قد حلّ." : "Use the examinable documents and study guide together. Examinability does not mean the effective date has arrived."}</li>
        <li>{ar ? "ابدأ بالاعتراف والقياس في IAS 16، ثم طبّق شروط رسملة تكاليف الاقتراض في IAS 23." : "Start with recognition and measurement under IAS 16, then apply borrowing-cost capitalisation conditions in IAS 23."}</li>
      </ol>
      <ul className="mt-4 flex flex-wrap gap-x-5">
        <li><a href={examDocs} className={link}>{ar ? "قائمة ACCA للوثائق المقررة" : "ACCA examinable documents"}</a></li>
        <li><a href={syllabus} className={link}>{ar ? "منهج ACCA ودليل الدراسة" : "ACCA syllabus and study guide"}</a></li>
        <li><Link to="/library/standards/$standardSlug" params={{ standardSlug: "ias-16" }} className={link}>IAS 16</Link></li>
        <li><Link to="/library/standards/$standardSlug" params={{ standardSlug: "ias-23" }} className={link}>IAS 23</Link></li>
      </ul>
    </section>
  );
}

const glossaries = {
  "IAS 16": {
    href: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
    terms: [
      ["carrying-amount", "القيمة الدفترية", "Carrying amount", "6", "المبلغ المثبت للأصل بعد طرح مجمع الإهلاك ومجمع خسائر الاضمحلال.", "The recognised asset amount after accumulated depreciation and accumulated impairment losses."],
      ["available-for-use", "متاح للاستخدام", "Available for use", "55", "وجود الأصل في الموقع والحالة اللازمين ليعمل بالطريقة المقصودة من الإدارة.", "The asset is in the location and condition needed to operate as management intends."],
      ["derecognition", "إلغاء الاعتراف", "Derecognition", "67", "إخراج الأصل عند استبعاده أو عند عدم توقع منافع اقتصادية مستقبلية من استخدامه أو استبعاده.", "Removing the asset on disposal or when no future economic benefits are expected from its use or disposal."],
      ["revaluation-surplus", "فائض إعادة التقييم", "Revaluation surplus", "39–41", "رصيد في حقوق الملكية؛ تُعترف بزيادة إعادة التقييم في الربح أو الخسارة بقدر ما تعكس انخفاضًا سابقًا للأصل نفسه أُثبت هناك.", "An equity balance; an increase goes to profit or loss to the extent it reverses a previously recognised decrease there for the same asset."],
    ],
  },
  "IAS 23": {
    href: "https://www.ifrs.org/issued-standards/list-of-standards/ias-23-borrowing-costs/",
    terms: [
      ["qualifying-asset", "أصل مؤهل", "Qualifying asset", "5", "أصل يتطلب بالضرورة فترة زمنية جوهرية ليصبح جاهزًا للاستخدام المقصود أو البيع.", "An asset that necessarily takes a substantial period to become ready for its intended use or sale."],
      ["directly-attributable", "تكاليف يمكن إسنادها مباشرةً", "Directly attributable costs", "10", "في IAS 23، تكاليف اقتراض كان يمكن تجنبها لولا الإنفاق على الأصل المؤهل.", "Under IAS 23, borrowing costs that would have been avoided without expenditure on the qualifying asset."],
      ["specific-borrowing", "اقتراض مخصص", "Specific borrowing", "12–13", "اقتراض للحصول على أصل مؤهل بعينه؛ يُخصم دخل الاستثمار المؤقت لهذه الأموال عند تحديد تكلفة الاقتراض المؤهلة للرسملة.", "Borrowing to obtain a particular qualifying asset; temporary investment income on those funds is deducted in determining borrowing costs eligible for capitalisation."],
      ["capitalisation-rate", "معدل الرسملة", "Capitalisation rate", "14", "متوسط مرجح لتكاليف الاقتراض المؤهلة القائمة خلال الفترة، يُطبّق على النفقات على الأصل المؤهل المموّلة بالاقتراض العام.", "A weighted average of applicable borrowing costs on outstanding borrowings during the period, applied to qualifying asset expenditure financed from general borrowings."],
    ],
  },
} as const;

export function DipIfrGlossary({ lang, code }: { lang: Lang; code: string }) {
  if (code !== "IAS 16" && code !== "IAS 23") return null;
  const ar = lang === "ar";
  const { href, terms } = glossaries[code];
  return (
    <section id="dipifr-glossary" lang={lang} dir={ar ? "rtl" : "ltr"} aria-labelledby="dipifr-glossary-title" className={panel}>
      <h2 id="dipifr-glossary-title" className="text-xl font-bold">{ar ? "مسرد المعيار" : "Standard glossary"}</h2>
      <p className="mt-1">{ar ? "شرح دراسي؛ مسودة بانتظار المراجعة المستقلة." : "Study explanations; draft pending independent review."}</p>
      <dl className="mt-4 grid min-w-0 gap-3 sm:grid-cols-2">
        {terms.map(([id, arabic, english, paragraph, arText, enText]) => (
          <div key={id} id={`dipifr-term-${id}`} className="min-w-0 rounded-xl border border-[#A88765]/40 p-3 [overflow-wrap:anywhere]">
            <dt className="font-bold"><bdi lang={lang}>{ar ? arabic : english}</bdi>{" · "}<bdi lang={ar ? "en" : "ar"}>{ar ? english : arabic}</bdi></dt>
            <dd className="mt-2">{ar ? arText : enText}</dd>
            <dd><a href={href} className={link}><bdi>{code} ¶ {paragraph}</bdi></a></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
