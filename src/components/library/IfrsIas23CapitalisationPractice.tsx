const reference = "https://www.ifrs.org/issued-standards/list-of-standards/ias-23-borrowing-costs/";
const specific = 1_200_000 * 0.08 * 7 / 12 - 4_000;
const rate = (2_000_000 * 0.06 + 1_000_000 * 0.09) / 3_000_000;
const general = 600_000 * rate * 5 / 12;
const amount = specific + general;

export function IfrsIas23CapitalisationPractice({ lang }: { lang: "ar" | "en" }) {
  const ar = lang === "ar";
  const t = (a: string, e: string) => ar ? a : e;
  const money = (n: number) => new Intl.NumberFormat(ar ? "ar-SA" : "en", { maximumFractionDigits: 0 }).format(n);
  return (
    <section id="ias23-capitalisation-practice" lang={lang} dir={ar ? "rtl" : "ltr"} aria-labelledby="ias23-practice-title" className="min-w-0 scroll-mt-32 space-y-5 rounded-2xl border border-stone-200 bg-[#fffdf9] p-4 text-stone-900 sm:p-6">
      <header>
        <p className="text-sm font-semibold text-[#674d36]">IAS 23</p>
        <h2 id="ias23-practice-title" className="text-xl font-bold">{t("تمرين: متى نرسمل تكاليف الاقتراض؟", "Practice: when do we capitalise borrowing costs?")}</h2>
        <p className="mt-2 text-sm">{t("بعد التمرين، حدّد أشهر الرسملة واحسبها لكل نوع اقتراض، ثم اذكر بندَي الإفصاح.", "After this exercise, identify the eligible months, calculate capitalisation for each borrowing type, and state the two disclosures.")}</p>
      </header>
      <div className="space-y-2">
        <h3 className="font-bold">{t("الوقائع", "Facts")}</h3>
        <ul className="list-disc space-y-2 ps-5">
          <li>{t("منشأة تنشئ مصنعًا يحتاج فترة جوهرية للإعداد. بدأ الإنفاق وتحمّل تكاليف الاقتراض والعمل في 1 يناير. توقف التطوير كليًا في مايو ويونيو بسبب قرار إداري، بلا أعمال فنية أو إدارية جوهرية، واستؤنف في 1 يوليو. اكتملت أنشطة الإعداد جوهريًا في 30 سبتمبر. لا أجزاء قابلة للاستخدام على حدة.", "An entity builds a factory that takes a substantial time to prepare. Expenditure, borrowing costs and work began on 1 January. Development stopped entirely in May and June by management decision, with no substantial technical or administrative work, and resumed on 1 July. Preparation activities were substantially complete on 30 September. No parts can be used separately.")}</li>
          <li>{t("اقتراض مخصص 1,200,000 ريال بتكلفة سنوية 8% طوال العام. حقّق الاستثمار المؤقت للأموال 4,000 ريال خلال فترة رسملة نشطة. افترض أن كامل الدخل يخص استثمار هذا الاقتراض المخصص مؤقتًا، ولا دخل آخر مرتبط به.", "Specific borrowing: SAR 1,200,000 at an annual cost of 8%, outstanding all year. Temporary investment of the funds earned SAR 4,000 during an active capitalisation period. Assume all of this income relates to temporarily investing these specific borrowings, with no other related income.")}</li>
          <li>{t("اقتراض عام قائم طوال العام: 2,000,000 ريال بتكلفة 6% و1,000,000 ريال بتكلفة 9%. منذ 1 مارس هناك 600,000 ريال من النفقات النقدية على الأصل ممولة من الاقتراض العام، منفصلة تمامًا عن التمويل المخصص. لا منح أو دفعات تقدم، ولا تكاليف اقتراض أخرى. استخدم أشهرًا كاملة.", "General borrowings outstanding all year: SAR 2,000,000 at 6% and SAR 1,000,000 at 9%. From 1 March, SAR 600,000 of cash expenditure on the asset is funded from general borrowings and is wholly separate from the specific funding. There are no grants, progress payments or other borrowing costs. Use whole months.")}</li>
        </ul>
      </div>
      <p className="rounded-lg bg-stone-100 p-3 font-medium">{t("قبل كشف الحل: احسب الأشهر لكل تمويل، والمبلغ الكلي المرسمل، ومعدل الرسملة الواجب الإفصاح عنه.", "Before revealing the answer: calculate eligible months for each borrowing type, total capitalised costs and the capitalisation rate to disclose.")}</p>
      <details className="rounded-xl border border-stone-300">
        <summary className="min-h-11 cursor-pointer rounded-xl p-3 font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#674d36]">{t("اكشف الحل والمراجع", "Reveal answer and references")}</summary>
        <ol className="list-decimal space-y-3 px-4 pb-4 ps-9">
          <li>{t("تجتمع شروط البدء في 1 يناير: نفقات على الأصل، وتكاليف اقتراض، وأنشطة إعداد. التعليق في مايو ويونيو بسبب توقف ممتد غير ملازم للإعداد؛ يُستأنف في يوليو وينتهي في 30 سبتمبر عند اكتمال الأنشطة اللازمة جوهريًا. لا تُعلّق الرسملة لمجرد تأخر مؤقت لازم لعملية الإعداد، ولا أثناء أعمال فنية أو إدارية جوهرية.", "All commencement conditions are met on 1 January: asset expenditure, borrowing costs and preparation activities. Suspend in May and June for an extended interruption not inherent in preparation; resume in July and cease on 30 September when the necessary activities are substantially complete. Do not suspend merely for a temporary delay necessary to preparation, or while substantial technical or administrative work continues.")} <bdi>IAS 23:17–22</bdi></li>
          <li>{t("المخصص: سبعة أشهر نشطة (يناير–أبريل ويوليو–سبتمبر). 1,200,000 × 8% × 7/12 − 4,000 دخل الاستثمار المؤقت = ", "Specific: seven active months (January–April and July–September). 1,200,000 × 8% × 7/12 less 4,000 temporary investment income = ")}<bdi>{money(specific)}</bdi> {t("ريال.", "SAR.")} <bdi>IAS 23:12–13</bdi></li>
          <li>{t("العام: معدل مرجح = (120,000 + 90,000) ÷ 3,000,000 = 7%. خمسة أشهر مؤهلة من تاريخ النفقات (مارس–أبريل ويوليو–سبتمبر). 600,000 × 7% × 5/12 = ", "General: weighted rate = (120,000 + 90,000) ÷ 3,000,000 = 7%. Five eligible months from the expenditure date (March–April and July–September). 600,000 × 7% × 5/12 = ")}<bdi>{money(general)}</bdi> {t("ريال. يُخفَّض أساس النفقات بدفعات التقدم والمنح المتصلة بالأصل، إن وجدت؛ ولا تتجاوز الرسملة تكاليف الاقتراض المتكبدة للفترة.", "SAR. Reduce the expenditure base for related progress payments and grants, if any; capitalised borrowing costs cannot exceed borrowing costs incurred during the period.")} <bdi>IAS 23:14, 18–19</bdi></li>
          <li><strong><bdi>{money(amount)}</bdi> {t("ريال تُضاف إلى تكلفة المصنع.", "SAR is added to factory cost.")}</strong> {t("الإفصاح: هذا المبلغ المرسمل خلال الفترة ومعدل الرسملة المستخدم 7% للاقتراض العام. إذا أمكن استخدام أجزاء مستقلة، يقيَّم توقف الرسملة لكل جزء على حدة؛ الأجزاء المترابطة تُقيَّم معًا.", "Disclose this period’s capitalised amount and the 7% rate used for general borrowings. If individual parts can be used separately, assess cessation for each part; interdependent parts are assessed together.")} <bdi>IAS 23:24–26</bdi></li>
        </ol>
      </details>
      <p className="text-sm text-stone-700">{t("لا تخلط الاختبارين: يتوقف إدراج فوائد الاقتراض في التكلفة عند اكتمال أنشطة الإعداد اللازمة جوهريًا. ويبدأ إهلاك المصنع عندما يصبح في الموقع والحالة اللازمين للتشغيل بالطريقة المقصودة. افحص الشرطين على حدة ولو اتفق التاريخ.", "Keep the two tests separate: cease capitalising borrowing costs when the necessary preparation activities are substantially complete. Start depreciating the factory when it is in the location and condition necessary for intended operation. Assess both tests even if the dates coincide.")} <bdi>IAS 23:22; IAS 16:55</bdi></p>
      <a href={reference} className="inline-flex min-h-11 items-center font-semibold underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{t("المرجع الرسمي: مؤسسة IFRS", "Official source: IFRS Foundation")}</a>
    </section>
  );
}
