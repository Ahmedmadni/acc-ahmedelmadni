import { dipIfrGlossaries } from "@/components/library/DipIfrResources";

type Localised = { ar: string; en: string };
const text = (ar: string, en: string): Localised => ({ ar, en });
const rule = (paragraph: string, title: Localised, body: Localised) => ({ paragraph, title, body });

const lessons = {
  "IAS 16": {
    practice: "ias16-initial-cost-practice",
    objectives: [
      text("صنّف أربعة بنود على الأقل إلى تكلفة أصل أو مصروف، وفسّر حالة واحدة.", "Classify at least four items as asset cost or expense, and justify one decision."),
      text("احسب إهلاك مكوّن رئيسي وحدد القيمة الدفترية قبل الاستبعاد.", "Calculate depreciation of a significant component and determine carrying amount before derecognition."),
    ],
    map: [
      rule("6–7", text("حدّد الأصل والاعتراف", "Identify the asset and recognition"), text("أصل ملموس للاستخدام لأكثر من فترة: تحقّق من احتمال المنافع وإمكانية قياس التكلفة بموثوقية.", "For a tangible item held for use over more than one period, check probable benefits and reliable cost measurement.")),
      rule("15–20A", text("قِس التكلفة حتى الجاهزية", "Measure cost until ready"), text("أضف التكاليف المباشرة والتقدير الأولي للتفكيك عند انطباقه. افصل التدريب ومبيعات منتجات التجهيز.", "Include directly attributable costs and the initial dismantling estimate when applicable. Separate training and sales of items produced before intended use.")),
      rule("29–31, 43, 55", text("اختر النموذج وأهلك المكونات", "Choose a model and depreciate components"), text("طبّق نموذج القياس على الفئة. أهلك المكونات الجوهرية منفصلة من وقت إتاحة الأصل للتشغيل.", "Apply the measurement model to the class. Depreciate significant components separately once the asset is available for use.")),
      rule("67–71", text("احسب نتيجة الاستبعاد", "Determine the disposal result"), text("عند الاستبعاد قارن صافي المتحصلات بالقيمة الدفترية، لا بالتكلفة الأصلية.", "On derecognition, compare net proceeds against carrying amount, not original cost.")),
    ],
    sheet: [
      rule("15–20A", text("التكلفة الأولية للأصل المعترف به", "Initial cost of a recognised item"), text("صافي سعر الشراء بعد الخصم، بما فيه رسوم الاستيراد والضرائب غير القابلة للاسترداد، + التكاليف المباشرة حتى الجاهزية + التقدير الأولي لالتزام التفكيك وإعادة الموقع عند انطباقه. لا تخصم متحصلات بيع منتجات التجهيز.", "Net purchase price after discounts, including import duties and non-refundable taxes, plus directly attributable costs until ready, plus the initial dismantling and restoration obligation when applicable. Do not net sales of test items against asset cost.")),
      rule("43, 50–51, 55, 62", text("الإهلاك بالقسط الثابت", "Straight-line depreciation"), text("المبلغ القابل للإهلاك = التكلفة أو ما يحل محلها − القيمة المتبقية. يُوزّع على العمر النافع من الإتاحة للاستخدام. أهلك المكونات الجوهرية منفصلة وراجع العمر والقيمة المتبقية على الأقل في كل نهاية سنة مالية.", "Depreciable amount = cost or its substitute less residual value. Allocate over useful life from availability for use. Depreciate significant components separately and review useful life and residual value at least at each financial year-end.")),
      rule("67–71", text("نتيجة الاستبعاد", "Disposal result"), text("الربح أو الخسارة = صافي المتحصلات (إن وُجدت) − القيمة الدفترية. النتيجة في الربح أو الخسارة، ولا يُصنَّف الربح إيرادًا.", "Gain or loss = net proceeds (if any) less carrying amount. Recognise in profit or loss; a gain is not classified as revenue.")),
    ],
    recall: [
      rule("20A", text("هل نخصم متحصلات بيع منتجات التجهيز من تكلفة الأصل؟", "Do proceeds from products made during preparation reduce asset cost?"), text("لا؛ عالج متحصلات البيع وتكلفة المنتجات في الربح أو الخسارة وفق المعايير المنطبقة.", "No. Recognise those proceeds and the cost of the items in profit or loss under the applicable standards.")),
      rule("55", text("هل ننتظر أول إنتاج لبدء الإهلاك؟", "Must we wait for the first production run to begin depreciation?"), text("لا؛ يبدأ عند إتاحة الأصل للاستخدام المقصود.", "No. Depreciation starts when the asset is available for intended use.")),
    ],
  },
  "IAS 23": {
    practice: "ias23-capitalisation-practice",
    objectives: [
      text("حدّد أشهر الرسملة مع ذكر شروط البدء الثلاثة.", "Identify the eligible months and state the three commencement conditions."),
      text("احسب تكاليف الاقتراض المرسملة للمخصص والعام منفصلين، ثم حدّد بندَي الإفصاح.", "Calculate capitalised costs separately for specific and general borrowings, then identify the two disclosures."),
    ],
    map: [
      rule("5, 8", text("هل الأصل مؤهل؟", "Is the asset qualifying?"), text("أصل يحتاج فترة زمنية جوهرية للإعداد؛ رسمل التكاليف المباشرة المؤهلة وعالج غيرها مصروفًا.", "For an asset requiring a substantial period to prepare, capitalise eligible directly attributable costs and expense the others.")),
      rule("12–14", text("افصل الاقتراض المخصص والعام", "Separate specific and general borrowing"), text("المخصص: اطرح دخل الاستثمار المؤقت المرتبط به. العام: طبّق معدلًا مرجحًا على النفقات المؤهلة.", "For specific borrowing, deduct related temporary investment income. For general borrowing, apply a weighted rate to eligible expenditure.")),
      rule("17, 20–22", text("ارسم خطًا زمنيًا للرسملة", "Build the capitalisation timeline"), text("اجتماع الشروط الثلاثة يبدأ الرسملة؛ راجع التوقف الممتد ثم اكتمال أنشطة الإعداد اللازمة جوهريًا.", "Begin when all three conditions are met; assess extended suspension and substantial completion of the necessary preparation activities.")),
      rule("24–26", text("راجع الأجزاء والإفصاح", "Check usable parts and disclosure"), text("اختبر الإكمال للأجزاء القابلة للاستخدام منفصلة. أفصح عن المبلغ المرسمل ومعدل الرسملة المستخدم.", "Assess completion for separately usable parts. Disclose the amount capitalised and the capitalisation rate used.")),
    ],
    sheet: [
      rule("5, 8, 17", text("الأهلية والبدء", "Eligibility and start"), text("أصل يحتاج فترة جوهرية للإعداد. الرسملة للتكاليف المرتبطة به مباشرة، من اجتماع الإنفاق وتكبّد تكاليف الاقتراض واستمرار أنشطة الإعداد اللازمة.", "The asset takes a substantial time to prepare. Capitalise directly attributable borrowing costs when expenditure, borrowing costs and necessary preparation activities are all present.")),
      rule("12–14, 18", text("المخصص والعام", "Specific and general borrowing"), text("المخصص = تكلفة الاقتراض الفعلية في الفترة المؤهلة − دخل الاستثمار المؤقت لتلك الأموال. العام = المعدل المرجّح للاقتراض العام المنطبق × النفقات المؤهلة، بعد دفعات التقدم والمنح ذات الصلة. لا تحتسب تمويلًا واحدًا مرتين.", "Specific = actual borrowing costs in the eligible period less temporary investment income on those funds. General = applicable weighted-average general borrowing rate × eligible expenditure, net of related progress payments and grants. Do not count funding twice.")),
      rule("14, 20–22, 26", text("السقف والتعليق والإيقاف", "Ceiling, suspension and cessation"), text("الإجمالي لا يتجاوز تكاليف الاقتراض المتكبدة في الفترة. علّق في التوقف الممتد غير الملازم للإعداد، وأوقف عند اكتمال الأنشطة اللازمة جوهريًا. أفصح عن المبلغ المرسمل والمعدل المستخدم.", "The total cannot exceed borrowing costs incurred in the period. Suspend during extended interruptions not inherent in preparation and cease when substantially all necessary activities are complete. Disclose the capitalised amount and rate used.")),
    ],
    recall: [
      rule("17", text("هل توقيع الاقتراض وحده يبدأ الرسملة؟", "Does signing the borrowing alone start capitalisation?"), text("لا؛ يلزم الإنفاق، وتكبّد تكاليف الاقتراض، وأنشطة إعداد الأصل.", "No. Asset expenditure, incurred borrowing costs and preparation activities must all be present.")),
      rule("20–21", text("هل كل تأخر يعني تعليق الرسملة؟", "Does every delay suspend capitalisation?"), text("لا؛ فرّق بين التوقف الممتد وبين التأخر المؤقت اللازم للإعداد أو استمرار أعمال جوهرية.", "No. Distinguish extended interruption from a temporary necessary delay or continued substantial work.")),
    ],
  },
} as const;

const studySequence = {
  "IAS 16": [
    ["scope", "النطاق والتعريف", "Scope and definition", "2–6"],
    ["accounting", "شروط الاعتراف", "Recognition criteria", "7–10"],
    ["ias16-initial-cost-practice", "التكلفة والقياس الأولي", "Cost and initial measurement", "15–28"],
    ["expanded-study", "القياس اللاحق: التكلفة وإعادة التقييم", "Subsequent measurement: cost and revaluation", "29–42"],
    ["ias16-lifecycle-practice", "الإهلاك والمكونات", "Depreciation and components", "43–62"],
    ["accounting", "التكاليف اللاحقة وقطع الغيار", "Subsequent costs and spare parts", "8, 12–14"],
    ["ias16-lifecycle-practice", "الاضمحلال والتعويض والاستبعاد", "Impairment, compensation and derecognition", "63–72"],
    ["presentation", "العرض والإفصاح", "Presentation and disclosure", "73–79"],
    ["dipifr-lesson-review", "مراجعة واستذكار", "Review and recall", ""],
  ],
  "IAS 23": [
    ["scope", "النطاق وتحديد الأصل المؤهل", "Scope and qualifying assets", "1–8"],
    ["expanded-study", "القياس: الاقتراض المخصص والعام", "Calculation: specific and general borrowing", "10–16"],
    ["ias23-capitalisation-practice", "بدء الرسملة وتعليقها وإيقافها", "Commencement, suspension and cessation", "17–25"],
    ["presentation", "ما بعد الرسملة والإفصاح", "After capitalisation and disclosure", "16, 22–26"],
    ["ias16-ias23-capstone", "الحالة المشتركة مع IAS 16", "Integrated case with IAS 16", ""],
    ["questions", "تدريب واستعداد للامتحان", "Exam-style practice", ""],
    ["dipifr-glossary", "فهرس المصطلحات", "Terminology Index", ""],
  ],
} as const;

export type DipIfrLessonCode = keyof typeof lessons;

export function DipIfrStandardLesson({ code, lang, stage }: { code: DipIfrLessonCode; lang: "ar" | "en"; stage: "start" | "review" }) {
  const lesson = lessons[code];
  const t = (ar: string, en: string) => lang === "ar" ? ar : en;
  const action = "inline-flex min-h-11 items-center rounded-xl border border-brand/30 px-3 font-semibold text-brand-strong underline decoration-brand underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
  return stage === "start" ? (
    <section id="dipifr-lesson-start" aria-labelledby="dipifr-lesson-start-title" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="min-w-0 scroll-mt-28 rounded-3xl border border-brand/25 bg-surface-raised text-ink p-4 sm:p-7">
      <p className="text-sm font-bold text-brand-strong">{t("مسار مذاكرة المعيار", "Standard study path")} · <bdi>{code}</bdi></p>
      <h2 id="dipifr-lesson-start-title" className="mt-1 text-xl font-black">{t("ابدأ بالأهداف وخريطة القرار", "Start with objectives and the decision map")}</h2>
      <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-6">{lesson.objectives.map(item => <li key={item.en}>{item[lang]}</li>)}</ul>
      <nav aria-label={t("تسلسل مذاكرة المعيار", "Standard study sequence")} className="mt-4">
        <h3 className="font-black">{t("ذاكر بالترتيب", "Study in sequence")}</h3>
        <ol className="mt-2 grid list-decimal gap-2 ps-5 text-sm sm:grid-cols-2">
          {studySequence[code].map(([id, ar, en, reference]) => (
            <li key={en} className="min-w-0">
              <a className="inline-flex min-h-11 items-center gap-2 py-1 font-semibold underline focus-visible:outline focus-visible:outline-2" href={`#${id}`}>
                <span>{t(ar, en)}</span>{reference && <bdi className="shrink-0 text-xs text-brand-strong">{code}:{reference}</bdi>}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <h3 id="dipifr-decision-map" className="mt-6 scroll-mt-28 font-black">{t("خريطة القرار بحسب الفقرات", "Decision map by paragraph")}</h3>
      <ol className="mt-2 grid gap-2 md:grid-cols-2">
        {lesson.map.map((item, index) => (
          <li key={item.paragraph} className="min-w-0 rounded-xl border border-brand/20 bg-surface-raised p-3 text-sm leading-6">
            <p className="font-bold">{index + 1}. {item.title[lang]}</p>
            <p>{item.body[lang]}</p>
            <bdi className="font-semibold text-brand-strong">{code}:{item.paragraph}</bdi>
          </li>
        ))}
      </ol>
      <nav aria-label={t("خطوات الدرس", "Lesson steps")} className="mt-4 flex flex-wrap gap-2">
        <a className={action} href="#expanded-study">{t("افهم الفقرات", "Study the explanation")}</a>
        <a className={action} href={`#${lesson.practice}`}>{t("جرّب قبل الحل", "Try before the answer")}</a>
        <a className={action} href="#dipifr-lesson-review">{t("راجع واستذكر", "Review and recall")}</a>
        <a className={action} href="#dipifr-glossary">{t("فهرس المصطلحات", "Terminology Index")}</a>
      </nav>
    </section>
  ) : (
    <section id="dipifr-lesson-review" aria-labelledby="dipifr-lesson-review-title" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="min-w-0 scroll-mt-28 rounded-3xl border border-brand/25 bg-surface-raised text-ink p-4 sm:p-7">
      <h2 id="dipifr-lesson-review-title" className="text-xl font-black">{t("ورقة ملخص وبطاقات استذكار", "Quick sheet and recall cards")}</h2>
      <p className="mt-2 text-sm leading-6">{t("للمراجعة السريعة، أعد خريطة القرار من الذاكرة ثم جرّب البطاقات قبل كشف الحل.", "For a quick review, reconstruct the decision map from memory and try the flashcards before revealing each answer.")}</p>
      <dl className="my-4 grid gap-2">{lesson.sheet.map(item => (
        <div key={item.paragraph} className="min-w-0 rounded-xl bg-surface p-3 text-sm leading-6">
          <dt className="font-bold">{item.title[lang]} · <bdi>{code}:{item.paragraph}</bdi></dt>
          <dd className="mt-1">{item.body[lang]}</dd>
        </div>
      ))}</dl>
      <div className="grid gap-2 sm:grid-cols-2">{lesson.recall.map(card => (
        <details key={card.paragraph} className="min-w-0 rounded-xl border border-brand/25 bg-surface-raised px-3">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{card.title[lang]}</summary>
          <p className="pb-3 text-sm leading-6">{card.body[lang]} <bdi className="font-semibold text-brand-strong">{code}:{card.paragraph}</bdi></p>
        </details>
      ))}</div>
      <a href="#dipifr-glossary" className={`mt-4 ${action}`}>{t("راجع المصطلحات بالعربية والإنجليزية", "Review Arabic and English terminology")}</a>
    </section>
  );
}

export function DipIfrStandardGlossaryLink({ code, lang }: { code: DipIfrLessonCode; lang: "ar" | "en" }) {
  const ar = lang === "ar";
  const url = `/library/glossary?standard=${code === "IAS 16" ? "ias-16" : "ias-23"}`;
  const terms = dipIfrGlossaries[code].terms;
  return (
    <section id="dipifr-glossary" lang={lang} dir={ar ? "rtl" : "ltr"} aria-labelledby="dipifr-glossary-title" className="min-w-0 scroll-mt-28 rounded-3xl border border-brand/25 bg-surface-raised text-ink p-4 sm:p-7">
      <h2 id="dipifr-glossary-title" className="text-xl font-black">{ar ? "فهرس المصطلحات" : "Terminology Index"}</h2>
      <a href={url} className="mt-2 inline-flex min-h-11 items-center font-bold text-brand-strong underline focus-visible:outline focus-visible:outline-2">{ar ? "افتح فهرس المصطلحات وابحث في مصطلحات هذا المعيار" : "Open the terminology index filtered to this standard"}</a>
      <ul className="mt-3 grid gap-x-4 gap-y-1 sm:grid-cols-2">
        {terms.map(([id, titleAr, titleEn]) => (
          <li key={id} id={`dipifr-term-${id}`} className="min-w-0 scroll-mt-28 [overflow-wrap:anywhere]">
            <a href={`${url}#glossary-${id}`} className="inline-flex min-h-11 items-center text-sm text-brand-strong underline focus-visible:outline focus-visible:outline-2">{ar ? titleAr : titleEn}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
