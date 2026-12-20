import { useEffect, useRef } from "react";
import { ArrowRight, BookOpen, ClipboardList, GitBranch, Network, PencilLine } from "lucide-react";
import type { Ias16StudySheet } from "./dipifr-ias16-sheet-schema";

type Lang = "ar" | "en";
const b = (ar: string, en: string) => ({ ar, en });
const sections = [
  { name: b("النطاق والاعتراف", "Scope and recognition"), ids: ["ias16-recognition-sheet"] },
  { name: b("ما بعد الاقتناء", "Subsequent expenditure"), ids: ["ias16-subsequent-costs-sheet"] },
  { name: b("بناء التكلفة", "Building cost"), ids: ["ias16-initial-measurement-sheet"] },
  {
    name: b("نماذج القياس", "Measurement models"),
    ids: ["ias16-cost-model", "ias16-revaluation-sheet"],
  },
  {
    name: b("الإهلاك والاضمحلال", "Depreciation and impairment"),
    ids: ["ias16-depreciation", "ias16-impairment-compensation"],
  },
  { name: b("الاستبعاد", "Disposal"), ids: ["ias16-derecognition"] },
  {
    name: b("العرض والإفصاح", "Presentation and disclosure"),
    ids: ["ias16-presentation-disclosure"],
  },
] as const;
const panel =
  "min-w-0 rounded-2xl border border-[#A88765]/45 bg-[#FCFBF9] p-4 text-[#1C1B19] sm:p-5";
const jump =
  "rounded px-1 py-2 font-bold text-[#634932] no-underline hover:bg-[#EADAC9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

export function Ias16StudyCover({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  const items = [
    {
      href: "#ias16-mind-map",
      Icon: Network,
      title: b("افهم المسار", "Understand the route"),
      detail: b(
        "سبعة فروع تربطك بأوراق المعيار التسع.",
        "Seven branches connect the nine worksheets.",
      ),
    },
    {
      href: "#ias16-exam-guide",
      Icon: PencilLine,
      title: b("اكتب الإجابة", "Write an answer"),
      detail: b(
        "طبّق القاعدة ووضّح أثرها قبل كشف النموذج.",
        "Apply the rule and explain its impact before revealing the model.",
      ),
    },
    {
      href: "#ias16-quick-review",
      Icon: ClipboardList,
      title: b("راجع واختبر نفسك", "Review and test yourself"),
      detail: b(
        "مراجعة قصيرة وورقة مرجعية قابلة للطباعة.",
        "A quick review and printable reference sheet.",
      ),
    },
  ];
  return (
    <nav
      id="ias16-study-cover"
      aria-label={ar ? "مسارات مذاكرة المعيار" : "Study routes for IAS 16"}
      className="grid min-w-0 gap-2 scroll-mt-28 sm:grid-cols-3"
    >
      {items.map(({ href, Icon, title, detail }) => (
        <a
          key={href}
          href={href}
          className={
            panel +
            " block no-underline hover:bg-[#F5F1EB] focus-visible:outline focus-visible:outline-2"
          }
        >
          <Icon aria-hidden="true" className="mb-2 size-5 text-[#634932]" />
          <strong className="block">{title[lang]}</strong>
          <span className="mt-1 block text-sm leading-6 text-[#463222]">{detail[lang]}</span>
        </a>
      ))}
    </nav>
  );
}

export function Ias16MindMap({ lang, sheets }: { lang: Lang; sheets: readonly Ias16StudySheet[] }) {
  const ar = lang === "ar";
  const details = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const change = () => {
      if (details.current) details.current.open = query.matches;
    };
    change();
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);
  return (
    <section
      id="ias16-mind-map"
      tabIndex={-1}
      aria-labelledby="ias16-mind-map-title"
      className={panel + " scroll-mt-28"}
    >
      <h2 id="ias16-mind-map-title" className="flex items-center gap-2 text-xl font-bold">
        <Network aria-hidden="true" className="size-5 text-[#634932]" />{" "}
        {ar ? "خريطة IAS 16 الذهنية" : "IAS 16 mind map"}
      </h2>
      <p className="mt-1 text-sm leading-6">
        {ar
          ? "اختر فرعًا للانتقال إلى ورقته، أو ابدأ من المركز واتبع الترتيب."
          : "Choose a branch to jump to its worksheet, or start at the centre and follow the sequence."}
      </p>
      <details
        ref={details}
        data-ias16-workbook-contents
        className="mt-3 rounded-xl border border-[#A88765]/45 bg-[#F5F1EB] p-2 sm:p-3"
      >
        <summary className={jump + " min-h-11 cursor-pointer"}>
          {ar ? "فهرس الموضوعات التسعة — سبعة فروع" : "Nine worksheet topics — seven branches"}
        </summary>
        <nav
          data-ias16-workbook-nav
          aria-label={ar ? "فهرس أوراق IAS 16" : "IAS 16 worksheet contents"}
          className="pt-2"
        >
          <div className="mx-auto flex w-fit max-w-full items-center gap-2 rounded-full bg-[#1C1B19] px-4 py-2 text-center font-bold text-[#F5F1EB]">
            <BookOpen aria-hidden="true" className="size-4 shrink-0 text-[#d6b38f]" />
            <bdi>IAS 16</bdi>
            <span>{ar ? "حياة الأصل" : "Asset life cycle"}</span>
          </div>
          <div aria-hidden="true" className="mx-auto hidden h-4 w-px bg-[#A88765] lg:block" />
          <ol
            data-ias16-map-branches
            className="grid gap-2 lg:grid-cols-7 lg:gap-1 lg:border-t lg:border-[#A88765] lg:pt-3"
          >
            {sections.map(({ name, ids }, index) => (
              <li
                data-ias16-map-branch
                key={name.en}
                className="relative min-w-0 rounded-lg border border-[#A88765]/45 bg-white p-2 [overflow-wrap:anywhere] lg:before:absolute lg:before:-top-4 lg:before:start-1/2 lg:before:h-4 lg:before:w-px lg:before:bg-[#A88765]"
              >
                <h3 className="flex items-center gap-1 text-sm font-bold">
                  <bdi className="rounded bg-[#EADAC9] px-1">{index + 1}</bdi>
                  {name[lang]}
                </h3>
                <ul className="mt-1 space-y-1">
                  {ids.map((id) => {
                    const sheet = sheets.find((item) => item.id === id);
                    return (
                      <li key={id}>
                        <a href={"#" + id} className={jump + " flex min-h-11 items-center text-xs"}>
                          {sheet?.title[lang] ?? id}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ol>
        </nav>
      </details>
    </section>
  );
}

const steps = [
  {
    id: "scope",
    q: b(
      "هل البند أصل ملموس يُستخدم لأكثر من فترة ويقع ضمن نطاق IAS 16؟",
      "Is it a tangible asset used for more than one period and within IAS 16’s scope?",
    ),
    yes: b("اختبر الاعتراف.", "Test recognition."),
    yesTo: "recognise",
    no: b(
      "حدّد المعيار المناسب قبل احتساب أي تكلفة.",
      "Identify the applicable standard before calculating any cost.",
    ),
    noHref: "#ias16-quick-review",
    ref: "IAS 16:2–6",
  },
  {
    id: "recognise",
    q: b(
      "هل المنافع المستقبلية مرجّحة، ويمكن قياس التكلفة بموثوقية؟",
      "Are future benefits probable and can cost be measured reliably?",
    ),
    yes: b("اثبت الأصل بالتكلفة ثم افحص جاهزيته.", "Recognise at cost, then test readiness."),
    yesTo: "ready",
    no: b("لا تثبت البند كأصل بموجب IAS 16.", "Do not recognise the item as IAS 16 PPE."),
    noHref: "#ias16-recognition-sheet",
    ref: "IAS 16:7, 15–22",
  },
  {
    id: "ready",
    q: b(
      "هل وصل الأصل إلى الموقع والحالة اللازمين لتشغيله كما تقصد الإدارة؟",
      "Is the asset in the location and condition required for its intended operation?",
    ),
    yes: b(
      "أوقف تكاليف التجهيز وابدأ الإهلاك؛ حدّد السياسة للفئة.",
      "Stop adding readiness costs, begin depreciation and identify the class policy.",
    ),
    yesTo: "later",
    no: b(
      "استمر فقط في تحميل تكاليف التجهيز المؤهلة، ثم أعد اختبار الجاهزية.",
      "Include only eligible readiness costs, then reassess availability.",
    ),
    noHref: "#ias16-initial-measurement-sheet",
    ref: "IAS 16:20, 29, 55",
  },
  {
    id: "later",
    q: b(
      "هل وقع إحلال أو فحص رئيسي يستوفي الاعتراف؟",
      "Is there a replacement or major inspection that meets recognition criteria?",
    ),
    yes: b(
      "أثبت المؤهل وأزل الرصيد الدفتري للجزء أو الفحص السابق.",
      "Capitalise the eligible cost and derecognise the replaced part or prior inspection.",
    ),
    no: b(
      "لا ترسمل الصيانة اليومية؛ تابع القياس والإهلاك.",
      "Expense day-to-day servicing and continue measurement and depreciation.",
    ),
    yesTo: "impair",
    noTo: "impair",
    ref: "IAS 16:12–14, 70",
  },
  {
    id: "impair",
    q: b("هل يوجد مؤشر اضمحلال؟", "Is there an indicator of impairment?"),
    yes: b(
      "اختبر المبلغ القابل للاسترداد قبل تحديد قيمة الاستبعاد.",
      "Test recoverable amount before determining carrying amount for disposal.",
    ),
    no: b("تابع التقييم الدوري للمؤشرات.", "Continue periodic assessment for indicators."),
    yesTo: "dispose",
    noTo: "dispose",
    ref: "IAS 16:63; IAS 36:9, 18",
  },
  {
    id: "dispose",
    q: b(
      "هل استُبعد الأصل أو لم تعد تُتوقع منه منافع من الاستخدام أو الاستبعاد؟",
      "Has the asset been disposed of, or are no benefits expected from use or disposal?",
    ),
    yes: b(
      "ألغِ الاعتراف، وقارن صافي المتحصلات بالقيمة الدفترية.",
      "Derecognise and compare net proceeds with carrying amount.",
    ),
    no: b(
      "أبقِ الاعتراف واتبع السياسة، مع فحص أي تصنيف ينطبق.",
      "Continue recognition and apply the policy, checking any applicable classification.",
    ),
    yesTo: "report",
    noTo: "report",
    ref: "IAS 16:67–72; IFRS 5",
  },
] as const;

export function Ias16LifecycleBlueprint({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  const target = (step: string) => "#ias16-blueprint-" + step;
  return (
    <section
      id="ias16-lifecycle-blueprint"
      aria-labelledby="ias16-blueprint-title"
      tabIndex={-1}
      className={panel + " scroll-mt-28"}
    >
      <h2 id="ias16-blueprint-title" className="flex items-center gap-2 text-xl font-bold">
        <GitBranch aria-hidden="true" className="size-5 text-[#634932]" />{" "}
        {ar ? "مخطط القرار: حياة الأصل" : "Decision blueprint: the asset life cycle"}
      </h2>
      <p className="mt-1 text-sm">
        {ar
          ? "اقرأ السؤال واتبع فرع نعم أو لا. كل اختيار ينقلك إلى الخطوة أو المرجع المناسب."
          : "Read each question and follow Yes or No to the next decision or the relevant worksheet."}
      </p>
      <ol className="mt-3 grid min-w-0 items-start gap-3 lg:grid-cols-2">
        {steps.map((step, index) => (
          <li
            id={target(step.id).slice(1)}
            key={step.id}
            tabIndex={-1}
            className="min-w-0 scroll-mt-28 rounded-xl border border-[#A88765]/45 bg-[#F5F1EB] p-3"
          >
            <h3 className="font-bold">
              <bdi className="me-1">{index + 1}.</bdi>
              {step.q[lang]}
            </h3>
            <p className="mt-1 text-xs font-semibold text-[#634932]">
              <bdi>{step.ref}</bdi>
            </p>
            <div className="mt-2 space-y-1">
              <a
                href={target(step.yesTo)}
                className={
                  jump +
                  " flex min-h-11 items-start gap-2 border border-[#A88765]/50 bg-white px-2 text-sm"
                }
              >
                <span className="shrink-0 rounded bg-[#EADAC9] px-1.5">{ar ? "نعم" : "Yes"}</span>
                {step.yes[lang]}
                <ArrowRight
                  aria-hidden="true"
                  className="ms-auto mt-1 size-4 shrink-0 rtl:rotate-180"
                />
              </a>
              <a
                href={"noTo" in step ? target(step.noTo) : step.noHref}
                className={
                  jump +
                  " flex min-h-11 items-start gap-2 border border-[#A88765]/50 bg-white px-2 text-sm"
                }
              >
                <span className="shrink-0 rounded border border-[#A88765]/50 px-1.5">
                  {ar ? "لا" : "No"}
                </span>
                {step.no[lang]}
                <ArrowRight
                  aria-hidden="true"
                  className="ms-auto mt-1 size-4 shrink-0 rtl:rotate-180"
                />
              </a>
            </div>
          </li>
        ))}
      </ol>
      <div
        id="ias16-blueprint-report"
        tabIndex={-1}
        className="mt-3 scroll-mt-28 rounded-xl bg-[#1C1B19] p-3 text-[#F5F1EB]"
      >
        <h3 className="font-bold">
          {ar ? "النتيجة: اعرض وأفصح" : "Outcome: present and disclose"}
        </h3>
        <a
          href="#ias16-presentation-disclosure"
          className="inline-flex min-h-11 items-center font-semibold text-[#f3cfa6] no-underline hover:text-white focus-visible:outline focus-visible:outline-2"
        >
          {ar
            ? "وفّق حركة الفئة واكتب الإفصاحات ←"
            : "Reconcile class movements and write the disclosures →"}
        </a>
      </div>
    </section>
  );
}
