import { Link } from "@tanstack/react-router";
import type { DipIfrWrittenPracticeContent } from "./DipIfrWrittenPractice";
import { ias16WrittenPractice } from "./ias16-written-practice";
import { ias16RevaluationWrittenPractice } from "./ias16-revaluation-written-practice";

type Lang = "ar" | "en";
type Wording = readonly [string, string, string, string];

const steps = {
  ar: ["حدّد المطلوب وفعل السؤال والدرجات قبل القراءة التفصيلية.", "استخرج الوقائع الحاسمة: الفئة والتواريخ والقيم والافتراضات.", "افتح مساحة SHOW، وضع وحدات القياس ورتّب الحسابات زمنيًا.", "أثبت القيود، وراجع أن مجموع المدين يساوي الدائن.", "اكتب EXPLAIN: قاعدة محددة ثم واقعة من السؤال ثم نتيجة.", "اختم بمكان العرض أو الإفصاح المطلوب وراجع ما لم تجب عنه."],
  en: ["Identify the requirement, instruction verb and marks before reading closely.", "Extract decisive facts: class, dates, values and assumptions.", "Open a SHOW section, label units and work chronologically.", "Post the entries and check total debits against credits.", "Write EXPLAIN: a precise rule, the relevant fact, then the outcome.", "Finish with the requested presentation or disclosure and check for unanswered requirements."],
};

const examinerTerms = [
  { slug: "directly-attributable-ppe", ar: "تكلفة مباشرة", en: "Directly attributable costs" },
  { slug: "available-for-use", ar: "متاح للاستخدام", en: "Available for use" },
  { slug: "carrying-amount", ar: "القيمة الدفترية", en: "Carrying amount" },
  { slug: "revaluation-surplus", ar: "فائض إعادة التقييم", en: "Revaluation surplus" },
  { slug: "oci", ar: "الدخل الشامل الآخر", en: "Other comprehensive income (OCI)" },
  { slug: "derecognition", ar: "إلغاء الاعتراف", en: "Derecognition" },
] as const;

const written = {
  ar: {
    initial: [
      ["الاعتراف والتكلفة (IAS 16:7، 16–17، 19)", "تُثبت الآلة عند ترجيح المنافع وإمكان قياس التكلفة بموثوقية. تُضم تكاليف التجهيز المباشرة إلى صافي سعر الشراء، ولا يُضم تدريب العاملين.", "تتحقق شروط الاعتراف، والرسوم والنقل والتركيب والاختبار تجهز الآلة، بينما التدريب يخص العاملين.", "تُثبت الآلة بالتكلفة 280,000 ريال، ويُحمّل مصروف تدريب 7,000 ريال."],
      ["عينات ما قبل الجاهزية (IAS 16:20A؛ IAS 2:34)", "تُثبت متحصلات بيع الناتج وتكلفته في الربح أو الخسارة منفصلين عن تكلفة الأصل.", "باعت المنشأة العينات بـ5,000 ريال، وتكلفتها المقيسة وفق IAS 2 هي 3,000 ريال؛ ليست هذه تكلفة الاختبار الفني.", "تدخل المتحصلات والتكلفة في الربح أو الخسارة، ولا تغيران تكلفة الآلة."],
      ["بدء الإهلاك والعرض (IAS 16:50، 53، 55)", "يبدأ الإهلاك عندما يصبح الأصل متاحًا للاستخدام، لا عند أول تشغيل.", "الآلة جاهزة من 1 أكتوبر رغم بدء تشغيلها في ديسمبر؛ أُهلكت ثلاثة أشهر بعد مراعاة القيمة المتبقية.", "الإهلاك 13,000 ريال مصروف وفق افتراض السؤال، والآلة تظهر بقيمة دفترية 267,000 ريال."],
    ],
    revaluation: [
      ["إعادة التقييم (IAS 16:31، 35–36، 39)", "يُعاد تقييم كامل الفئة. يُثبت ارتفاع قيمة أصل في الدخل الشامل الآخر، إلا بقدر ما يعكس انخفاضًا سابقًا لذلك الأصل في الربح أو الخسارة.", "أعيد تقييم الفئة كلها، وأُلغي المجمع كما تنص المسألة. ارتفعت الرافعة من 184,000 إلى 228,000 ريال دون انخفاض سابق.", "تُثبت الزيادة 44,000 ريال في الدخل الشامل الآخر ويُراكم المبلغ في فائض إعادة التقييم ضمن حقوق الملكية."],
      ["الإهلاك والاستبعاد (IAS 16:50–55، 67–71)", "يُهلك المبلغ القابل للإهلاك وفق العمر المتبقي، حتى تاريخ إلغاء الاعتراف هنا. نتيجة الاستبعاد هي صافي المتحصلات ناقص القيمة الدفترية.", "استُخدمت القيمة المعاد تقييمها 228,000 ريال بعد طرح القيمة المتبقية 16,000 ريال على أربع سنوات. عند انتقال السيطرة بلغ صافي المتحصلات 154,300 ريال والقيمة الدفترية 148,500 ريال.", "تُلغى الرافعة من القوائم ويُثبت مكسب 5,800 ريال في الربح أو الخسارة، لا كإيراد مبيعات."],
      ["عرض الفائض (IAS 16:41)", "يجوز تحويل فائض الأصل عند الاستبعاد مباشرة إلى الأرباح المبقاة، دون المرور بالربح أو الخسارة.", "اختارت المنشأة التحويل ولم تنقل من فائض الرافعة شيئًا من قبل.", "تُحوّل 44,000 ريال داخل حقوق الملكية، ولا تتغير نتيجة الاستبعاد أو إجمالي حقوق الملكية بسبب التحويل."],
    ],
  },
  en: {
    initial: [
      ["Recognition and cost (IAS 16:7, 16–17, 19)", "Recognise the machine when benefits are probable and cost is reliable. Include directly attributable readiness costs in addition to net purchase price, but exclude staff training.", "Recognition conditions are met, and duty, delivery, installation and testing prepare the machine; training prepares staff.", "Recognise the machine at SAR 280,000, and expense SAR 7,000 training."],
      ["Output before readiness (IAS 16:20A; IAS 2:34)", "Recognise the proceeds and cost of items sold in profit or loss, separately from asset cost.", "Sample proceeds were SAR 5,000 and their IAS 2 cost was SAR 3,000; this was not the technical-testing cost.", "Recognise both in profit or loss with no change to machine cost."],
      ["Depreciation and presentation (IAS 16:50, 53, 55)", "Start depreciation when the asset is available for use, not when it is first used.", "The machine was ready from 1 October although operation began in December. Depreciate for three months after allowing for residual value.", "Expense SAR 13,000 as specified; present the machine at a carrying amount of SAR 267,000."],
    ],
    revaluation: [
      ["Revaluation (IAS 16:31, 35–36, 39)", "Revalue the whole class. An asset uplift goes to other comprehensive income except to the extent of a prior decrease on the same asset in profit or loss.", "The whole class was revalued and accumulated depreciation eliminated as specified. The hoist increased from SAR 184,000 to SAR 228,000 with no prior decrease.", "Recognise SAR 44,000 in OCI and accumulate it in revaluation surplus within equity."],
      ["Depreciation and disposal (IAS 16:50–55, 67–71)", "Depreciate the depreciable amount over its remaining life, here up to derecognition. Disposal result is net proceeds less carrying amount.", "Depreciate SAR 228,000 less SAR 16,000 residual value over four years. At transfer of control net proceeds were SAR 154,300 and carrying amount SAR 148,500.", "Derecognise the hoist and recognise a SAR 5,800 gain in profit or loss, not sales revenue."],
      ["Presentation of the surplus (IAS 16:41)", "On disposal the surplus may be transferred directly to retained earnings without passing through profit or loss.", "The entity has elected to transfer the surplus on disposal and had not made any earlier transfers.", "Transfer SAR 44,000 within equity; the transfer does not change either the disposal result or total equity."],
    ],
  },
} satisfies Record<Lang, Record<"initial" | "revaluation", Wording[]>>;

const panel = "min-w-0 rounded-xl border border-[#A88765]/45 bg-white p-3 sm:p-4";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
const chip = "inline-flex min-h-11 min-w-0 items-center gap-1 rounded-full border border-[#A88765]/65 bg-[#F5F1EB] px-3 py-1 font-semibold text-[#523B28] no-underline hover:bg-[#EADAC9] " + focus;
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
const shares = [20, 70, 10] as const;

function timeBudget(marks: number) {
  const total = Math.round(marks * 1.8 * 60);
  const read = Math.round(total * shares[0] / 100);
  const write = Math.round(total * shares[1] / 100);
  return { total, split: [read, write, total - read - write] };
}

function Case({ id, content, lang, explanation }: { id: string; content: DipIfrWrittenPracticeContent; lang: Lang; explanation: Wording[] }) {
  const t = (ar: string, en: string) => lang === "ar" ? ar : en;
  const budget = timeBudget(content.marks);
  const timingLabels = [t("قراءة وتخطيط", "read/plan"), t("كتابة", "write"), t("مراجعة", "review")];
  return <section id={id} aria-labelledby={id + "-title"} data-dipifr-written-practice data-ias16-exam-case lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}
    tabIndex={-1} className="min-w-0 scroll-mt-28 space-y-3 rounded-2xl border border-[#A88765]/45 bg-[#FCFBF9] p-3 text-sm leading-7 text-[#1C1B19] [overflow-wrap:anywhere] sm:p-4">
    <header className="rounded-xl bg-[#1C1B19] p-4 text-[#F5F1EB]">
      <h3 id={id + "-title"} className="font-display text-xl font-bold">{content.title}</h3>
      <p>{content.intro}</p>
      <p className="mt-1 font-bold"><bdi>{content.marks}</bdi>{t(" درجات تدريبية · ", " practice marks · ")}<bdi dir="ltr">{clock(budget.total)}</bdi>{t(" دقيقة:ثانية", " min:sec")}</p>
      <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs" aria-label={t("الوقت المقترح لكل مرحلة", "Suggested time for each stage")}>
        {timingLabels.map((label, i) => <li key={label}>{label} <bdi dir="ltr">{clock(budget.split[i])}</bdi></li>)}
      </ul>
    </header>
    <div className={panel}>
      <h4 className="mb-2 font-bold">{t("السؤال", "The question")}</h4>
      {content.prompt.map(line => <p key={line} className="mb-2">{line}</p>)}
      <h4 className="mt-3 font-bold">{t("المطلوب", "Requirements")}</h4>
      <ol className="list-decimal ps-5">{content.tasks.map(line => <li key={line}>{line}</li>)}</ol>
    </div>
    <details key={lang} data-written-model data-ias16-exam-reveal className="min-w-0 rounded-xl border border-[#A88765]/55 bg-[#F5F1EB]">
      <summary className={"min-h-11 cursor-pointer rounded-lg px-3 py-2.5 font-bold text-[#463222] no-underline hover:bg-[#EADAC9] " + focus}>{t("اكشف الإجابة النموذجية وتوزيع الدرجات", "Reveal model answer and marking guide")}</summary>
      <div className="space-y-3 p-2 pt-0 sm:p-3 sm:pt-0">
        <section className={panel} data-ias16-show>
          <h4 className="mb-2 text-base font-bold"><bdi>SHOW</bdi><span>{t(" · اعرض الحساب والقيود", " · Show workings and journals")}</span></h4>
          <ol className="list-decimal space-y-1.5 ps-5">{content.model.filter(item => item.formula?.length).map(item => <li key={item.title}>
            <strong>{item.title}</strong>{item.formula?.map(line => <p key={line} className="font-semibold tabular-nums"><bdi dir="ltr">{line}</bdi></p>)}
          </li>)}</ol>
          <table className="mt-3 w-full table-fixed border-collapse">
            <caption className="text-start font-bold">{t("القيود (ريال سعودي)", "Journal entries (SAR)")}</caption>
            <thead className="border-b border-[#A88765]/50"><tr>
              <th scope="col" className="w-1/2 text-start">{t("الحساب", "Account")}</th>
              <th scope="col" className="text-end">{t("مدين", "Debit")}</th><th scope="col" className="text-end">{t("دائن", "Credit")}</th>
            </tr></thead>
            <tbody>{content.journals.map((row, index) => <tr key={index} className="border-b border-[#A88765]/30 align-top">
              <th scope="row" className="py-1 text-start font-medium">{row.account}</th>
              <td className="py-1 text-end"><bdi dir="ltr">{row.debit ?? "–"}</bdi></td><td className="py-1 text-end"><bdi dir="ltr">{row.credit ?? "–"}</bdi></td>
            </tr>)}</tbody>
          </table>
        </section>
        <section className={panel} data-ias16-explain>
          <h4 className="mb-2 text-base font-bold"><bdi>EXPLAIN</bdi><span>{t(" · اكتبها كده", " · Write it like this")}</span></h4>
          <div className="space-y-3">{explanation.map(([title, rule, apply, conclude]) => <article key={title} className="rounded-lg border border-[#A88765]/30 p-2">
            <h5 className="font-bold">{title}</h5>
            <dl className="mt-1 space-y-1">
              {[[t("القاعدة (Rule)", "Rule"), rule], [t("التطبيق (Apply)", "Apply"), apply], [t("النتيجة (Conclude)", "Conclude"), conclude]].map(([label, value]) => <div key={label}>
                <dt className="inline font-bold">{label}: </dt><dd className="inline">{value}</dd>
              </div>)}
            </dl>
          </article>)}</div>
          {!!content.phrases.length && <div className="mt-3 rounded-lg border border-[#A88765]/35 px-2">
            <h5 className="py-2 font-semibold">{t("جمل مفتاحية بالعربي والإنجليزي", "Key phrases in Arabic and English")}</h5>
            <ul className="space-y-2 pb-2">{content.phrases.map(phrase => <li key={phrase.en} className="border-s-2 border-[#A88765] ps-2">
              <p lang="ar" dir="rtl">{phrase.ar}</p><p lang="en" dir="ltr">{phrase.en}</p>
            </li>)}</ul>
          </div>}
        </section>
        <section className={panel} data-written-rubric>
          <h4 className="font-bold">{t("التصحيح الذاتي", "Self-marking guide")}</h4>
          <p>{t("توزيع مقترح للتدريب فقط، وليس تصحيحًا رسميًا من ACCA.", "Practice allocation only; not an official ACCA mark scheme.")}</p>
          <ol className="list-decimal ps-5">{content.rubric.map(row => <li key={row.criterion}>{row.criterion} (<bdi>{row.marks}</bdi>{t(" درجة", " mark(s)")})</li>)}</ol>
        </section>
        <section className={panel}>
          <h4 className="font-bold">{t("فخاخ الإجابة", "Answer traps")}</h4>
          <dl>{content.traps.map(row => <div key={row.mistake} className="mt-2"><dt className="font-bold">{row.mistake}</dt><dd>{row.correction}</dd></div>)}</dl>
          <ul className="mt-2 flex flex-wrap gap-2">{content.sources.map(source => <li key={source.href}><a className={chip} href={source.href}>
            <span aria-hidden="true">↗</span>{source.title}
          </a></li>)}</ul>
        </section>
      </div>
    </details>
  </section>;
}

export function Ias16ExamPractice({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  const t = (arabic: string, english: string) => ar ? arabic : english;
  return <section id="ias16-exam-guide" lang={lang} dir={ar ? "rtl" : "ltr"} aria-labelledby="ias16-exam-guide-title"
    tabIndex={-1} className="min-w-0 scroll-mt-28 space-y-4 rounded-2xl border border-[#A88765]/45 bg-[#F5F1EB] p-3 text-[#1C1B19] [overflow-wrap:anywhere] sm:p-5">
    <header className="rounded-xl bg-[#1C1B19] p-4 text-[#F5F1EB]">
      <p className="text-sm font-bold text-[#E5C39C]">IAS 16</p>
      <h2 id="ias16-exam-guide-title" className="font-display text-2xl font-bold">{t("كيف تجاوب في الامتحان؟", "How to answer in the exam")}</h2>
      <p className="mt-2 text-sm">{t("اعرض ما حسبته أولًا، ثم اشرح لماذا يوصلك النص والوقائع إلى تلك النتيجة.", "Show what you calculated first, then explain how the rule and facts lead to that result.")}</p>
    </header>
    <div className="grid gap-3 lg:grid-cols-2">
      <section className={panel}>
        <h3 className="font-bold">{t("هيكل الإجابة في ستة أجزاء", "Six-part answer structure")}</h3>
        <ol className="mt-2 list-decimal space-y-2 ps-5 text-sm">{steps[lang].map(step => <li key={step}>{step}</li>)}</ol>
      </section>
      <section className={panel} data-ias16-exam-time>
        <h3 className="font-bold">{t("خطة وقت قابلة للتعديل", "Adjustable time plan")}</h3>
        <p className="mt-2 text-sm"><bdi>1.8</bdi>{t(" دقيقة لكل درجة. تقسيم تدريبي مقترح وليس قاعدة من ACCA.", " minutes per mark, as a practice target, not an ACCA rule.")}</p>
        <dl className="mt-2 space-y-2 text-sm">
          {[[20, t("قراءة وتخطيط", "Read and plan"), 9], [70, t("كتابة الإجابة", "Write the answer"), 31.5], [10, t("مراجعة", "Review"), 4.5]].map(([share, label, time]) =>
            <div key={share} className="flex flex-wrap items-baseline justify-between gap-x-2"><dt>{label} (<bdi>{share}%</bdi>)</dt>
              <dd><bdi>{time}</bdi>{t(" دقيقة", " min")}</dd></div>)}
        </dl>
        <p className="mt-2 text-xs">{t("التوزيع أعلاه لمثال من 25 درجة، بإجمالي 45 دقيقة.", "The split above illustrates 45 minutes for 25 marks.")}</p>
        <a href="https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf#page=4" className={chip + " mt-2"}>
          <span aria-hidden="true">↗</span>{t("الشكل الرسمي للامتحان: دليل ACCA", "Official format: ACCA syllabus")}
        </a>
      </section>
    </div>
    <nav className={panel} data-ias16-exam-keywords aria-label={t("كلمات يبحث عنها المصحح", "Examiner keywords")}>
      <p className="font-bold">{t("كلمات يبحث عنها المصحح", "Examiner keywords")}</p>
      <ul className="mt-2 flex min-w-0 flex-wrap gap-2">{examinerTerms.map(term => <li key={term.slug} className="min-w-0">
        <Link to="/library/glossary" search={{ standard: "ias-16", q: term.en }} hash={"glossary-" + term.slug} className={chip}>
          <span aria-hidden="true">↗</span>{term[lang]}
        </Link>
      </li>)}</ul>
    </nav>
    <Case id="ias16-written-exam" content={ias16WrittenPractice[lang]} explanation={written[lang].initial} lang={lang} />
    <Case id="ias16-written-exam-revaluation" content={ias16RevaluationWrittenPractice[lang]} explanation={written[lang].revaluation} lang={lang} />
  </section>;
}
