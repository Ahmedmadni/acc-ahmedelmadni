import {
  ifrs15Case,
  totalSsp,
  bundleDiscount,
  allocated,
  supportRevenueYear1,
  year1Revenue,
  contractLiabilityAtStart,
  contractLiabilityAtYearEnd,
} from "@/components/library/ifrs15-five-step-model";

const reference =
  "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/";

// Latin digits always, in both languages, per the site's numbering preference.
const money = (n: number) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(n));

export function Ifrs15FiveStepPractice({ lang }: { lang: "ar" | "en" }) {
  const ar = lang === "ar";
  const t = (a: string, e: string) => (ar ? a : e);

  const steps: Array<{ tag: string; title: string; body: string; ref: string }> = [
    {
      tag: t("الخطوة 1", "Step 1"),
      title: t("تحديد العقد", "Identify the contract"),
      body: t(
        "العقد معتمد من الطرفين، والحقوق والالتزامات وشروط الدفع محددة، وله جوهر تجاري، ومن المرجح تحصيل المقابل. تتحقق الشروط، فهناك عقد واحد ضمن نطاق المعيار.",
        "The contract is approved by both parties, the rights, obligations and payment terms are identified, it has commercial substance, and collection is probable. The criteria are met, so there is a single contract in scope.",
      ),
      ref: "IFRS 15:9",
    },
    {
      tag: t("الخطوة 2", "Step 2"),
      title: t("تحديد التزامات الأداء المتمايزة", "Identify distinct performance obligations"),
      body: t(
        "الترخيص (حق استخدام ملكية فكرية عاملة)، وخدمة التركيب الروتينية التي لا تعدّل البرنامج جوهريًا، والدعم لمدة 24 شهرًا، كلٌّ منها متمايز: العميل ينتفع به وحده أو مع موارد متاحة، وهو قابل للتمييز ضمن سياق العقد. فهي ثلاثة التزامات أداء منفصلة.",
        "The license (a right to use functional intellectual property), the routine installation that does not significantly modify the software, and the 24-month support are each distinct: the customer can benefit from each on its own or with readily available resources, and each is separately identifiable within the contract. They are three separate performance obligations.",
      ),
      ref: "IFRS 15:22, 27",
    },
    {
      tag: t("الخطوة 3", "Step 3"),
      title: t("تحديد سعر المعاملة", "Determine the transaction price"),
      body: t(
        `المقابل الثابت ${money(ifrs15Case.transactionPrice)} ريال، دون مقابل متغير. يُفترض في هذا المثال أن أي مكوّن تمويل جوهري غير مؤثر؛ ويُقيَّم في الواقع عند الدفع المقدّم عن خدمة تمتد أكثر من سنة.`,
        `The fixed consideration is SAR ${money(ifrs15Case.transactionPrice)}, with no variable consideration. This illustration assumes any significant financing component is immaterial; in practice it would be assessed when a service spanning more than a year is paid for in advance.`,
      ),
      ref: "IFRS 15:47, 60",
    },
    {
      tag: t("الخطوة 4", "Step 4"),
      title: t("تخصيص سعر المعاملة", "Allocate the transaction price"),
      body: t(
        `مجموع الأسعار المستقلة ${money(totalSsp)} ريال، أي أن العقد يتضمن خصمًا قدره ${money(bundleDiscount)} ريال. لا دليل على أن الخصم يخص التزامًا بعينه، فيُخصَّص نسبيًا على الثلاثة حسب السعر المستقل.`,
        `The standalone selling prices total SAR ${money(totalSsp)}, so the contract contains a SAR ${money(bundleDiscount)} discount. There is no evidence the discount relates to a specific obligation, so it is allocated proportionately across all three on a relative standalone-selling-price basis.`,
      ),
      ref: "IFRS 15:74, 76, 81",
    },
    {
      tag: t("الخطوة 5", "Step 5"),
      title: t("الاعتراف بالإيراد", "Recognise revenue"),
      body: t(
        "الترخيص: حق استخدام يُعترف به في لحظة نقل السيطرة. التركيب: يُعترف به عند إتمامه في لحظة. الدعم: التزام جاهزية يُؤدى عبر الزمن ويُعترف به بالقسط الثابت على 24 شهرًا.",
        "License: a right to use recognised at the point control transfers. Installation: recognised at completion, a point in time. Support: a stand-ready obligation satisfied over time and recognised straight-line over 24 months.",
      ),
      ref: "IFRS 15:31–35, 38",
    },
  ];

  const allocation: Array<[string, string]> = [
    [
      t("الترخيص", "License"),
      `${money(ifrs15Case.transactionPrice)} × 4,000,000 / ${money(totalSsp)} = ${money(allocated.license)}`,
    ],
    [
      t("التركيب", "Installation"),
      `${money(ifrs15Case.transactionPrice)} × 1,000,000 / ${money(totalSsp)} = ${money(allocated.installation)}`,
    ],
    [
      t("الدعم", "Support"),
      `${money(ifrs15Case.transactionPrice)} × 2,000,000 / ${money(totalSsp)} = ${money(allocated.support)}`,
    ],
    [
      t("الإجمالي", "Total"),
      `${money(allocated.license)} + ${money(allocated.installation)} + ${money(allocated.support)} = ${money(ifrs15Case.transactionPrice)}`,
    ],
  ];

  return (
    <section
      id="ifrs15-five-step-practice"
      lang={lang}
      dir={ar ? "rtl" : "ltr"}
      aria-labelledby="ifrs15-practice-title"
      className="min-w-0 scroll-mt-32 space-y-5 rounded-2xl border border-stone-200 bg-[#fffdf9] p-4 text-stone-900 sm:p-6"
    >
      <header>
        <p className="text-sm font-semibold text-[#674d36]">IFRS 15</p>
        <h2 id="ifrs15-practice-title" className="text-xl font-bold">
          {t(
            "تمرين: نموذج الخطوات الخمس في عقد متعدد العناصر",
            "Practice: the five-step model in a multi-element contract",
          )}
        </h2>
        <p className="mt-2 text-sm">
          {t(
            "طبّق الخطوات الخمس على عقد واحد، وخصّص سعر المعاملة حسب الأسعار المستقلة، ثم حدّد إيراد السنة الأولى والتزام العقد في نهايتها.",
            "Apply the five steps to one contract, allocate the transaction price by standalone selling prices, then determine first-year revenue and the contract liability at year-end.",
          )}
        </p>
      </header>

      <div className="space-y-2">
        <h3 className="font-bold">{t("الوقائع", "Facts")}</h3>
        <ul className="list-disc space-y-2 ps-5">
          <li>
            {t(
              "في 1 أبريل 20X1 أبرمت منشأة عقدًا واحدًا لتوريد ترخيص برنامج محاسبي، وتركيبه تركيبًا روتينيًا لا يعدّله جوهريًا، ودعم فني لمدة 24 شهرًا، مقابل مبلغ ثابت 5,500,000 ريال. نُقلت السيطرة على الترخيص واكتمل التركيب في 1 أبريل 20X1.",
              "On 1 April 20X1 an entity entered into a single contract to supply an accounting-software license, its routine installation that does not significantly modify it, and 24 months of support, for a fixed SAR 5,500,000. Control of the license transferred and installation was completed on 1 April 20X1.",
            )}
          </li>
          <li>
            {t(
              "الأسعار المستقلة للبيع: الترخيص 4,000,000 ريال، والتركيب 1,000,000 ريال، والدعم 2,000,000 ريال. نهاية السنة المالية في 31 ديسمبر 20X1. استخدم أشهرًا كاملة.",
              "Standalone selling prices: license SAR 4,000,000, installation SAR 1,000,000, and support SAR 2,000,000. The financial year ends on 31 December 20X1. Use whole months.",
            )}
          </li>
        </ul>
      </div>

      <p className="rounded-lg bg-stone-100 p-3 font-medium">
        {t(
          "قبل كشف الحل: حدّد التزامات الأداء، وخصّص المبلغ الثابت حسب السعر المستقل، واحسب إيراد كل التزام في السنة الأولى والتزام العقد في 31 ديسمبر.",
          "Before revealing the answer: identify the performance obligations, allocate the fixed price by standalone selling price, and calculate each obligation's first-year revenue and the contract liability at 31 December.",
        )}
      </p>

      <details className="rounded-xl border border-stone-300">
        <summary className="min-h-11 cursor-pointer rounded-xl p-3 font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#674d36]">
          {t("اكشف الحل والمراجع", "Reveal answer and references")}
        </summary>

        <div
          data-ifrs15-practice-show
          className="mx-3 my-2 rounded-lg border border-[#A88765]/45 bg-[#F5F1EB] p-3"
        >
          <h3 className="font-bold text-[#634932]">
            <bdi>SHOW</bdi> · {t("التخصيص النسبي", "Relative allocation")}
          </h3>
          <ol className="mt-2 list-decimal space-y-2 ps-5">
            {allocation.map(([label, value]) => (
              <li key={label}>
                <strong>{label}</strong>
                <bdi dir="ltr" className="block font-mono font-semibold [overflow-wrap:anywhere]">
                  {value}
                </bdi>
              </li>
            ))}
          </ol>
          <h3 className="mt-3 font-bold text-[#634932]">
            <bdi>SHOW</bdi> · {t("إيراد السنة الأولى", "First-year revenue")}
          </h3>
          <ol className="mt-2 list-decimal space-y-2 ps-5">
            {[
              [
                t("الدعم: 9 أشهر من 24", "Support: 9 of 24 months"),
                `${money(allocated.support)} × 9 / 24 = ${money(supportRevenueYear1)}`,
              ],
              [
                t("إجمالي إيراد 20X1", "Total 20X1 revenue"),
                `${money(allocated.license)} + ${money(allocated.installation)} + ${money(supportRevenueYear1)} = ${money(year1Revenue)}`,
              ],
              [
                t("التزام العقد في 31 ديسمبر", "Contract liability at 31 December"),
                `${money(ifrs15Case.transactionPrice)} − ${money(year1Revenue)} = ${money(contractLiabilityAtYearEnd)}`,
              ],
            ].map(([label, value]) => (
              <li key={label}>
                <strong>{label}</strong>
                <bdi dir="ltr" className="block font-mono font-semibold [overflow-wrap:anywhere]">
                  {value}
                </bdi>
              </li>
            ))}
          </ol>
        </div>

        <h3 className="px-4 pt-2 font-bold text-[#634932]">
          <bdi>EXPLAIN</bdi> · {t("القاعدة والتطبيق", "Rule and application")}
        </h3>
        <ol data-ifrs15-practice-explain className="list-decimal space-y-3 px-4 pb-4 ps-9">
          {steps.map((step) => (
            <li key={step.ref}>
              <strong>
                {step.tag} — {step.title}.
              </strong>{" "}
              {step.body} <bdi>{step.ref}</bdi>
            </li>
          ))}
        </ol>

        <div className="space-y-2 px-4 pb-4">
          <h3 className="font-bold">{t("قيود توضيحية متوازنة", "Balanced illustrative entries")}</h3>
          <p>
            {t(
              `عند البدء (1 أبريل): مدين نقدية ${money(ifrs15Case.transactionPrice)} / دائن إيراد ترخيص ${money(allocated.license)} / دائن إيراد تركيب ${money(allocated.installation)} / دائن التزام عقد ${money(contractLiabilityAtStart)}.`,
              `At inception (1 April): Dr cash ${money(ifrs15Case.transactionPrice)} / Cr license revenue ${money(allocated.license)} / Cr installation revenue ${money(allocated.installation)} / Cr contract liability ${money(contractLiabilityAtStart)}.`,
            )}
          </p>
          <p>
            {t(
              `خلال 9 أشهر حتى نهاية السنة: مدين التزام عقد ${money(supportRevenueYear1)} / دائن إيراد دعم ${money(supportRevenueYear1)}. يتبقى التزام عقد ${money(contractLiabilityAtYearEnd)} للدعم غير المنفّذ.`,
              `Over the 9 months to year-end: Dr contract liability ${money(supportRevenueYear1)} / Cr support revenue ${money(supportRevenueYear1)}. A contract liability of ${money(contractLiabilityAtYearEnd)} remains for the unperformed support.`,
            )}
          </p>
        </div>
      </details>

      <aside
        className="space-y-2 rounded-xl bg-stone-100 p-3"
        aria-label={t("ورقة ملخص IFRS 15", "IFRS 15 recap sheet")}
      >
        <h3 className="font-bold">{t("ورقة ملخص ومصطلحات الإيراد", "Revenue recap and glossary")}</h3>
        <p>
          {t(
            "الالتزام المتمايز: وعد يمكن للعميل الانتفاع به وحده أو مع موارد متاحة، وهو قابل للتمييز في سياق العقد. السعر المستقل للبيع: السعر الذي تبيع به المنشأة السلعة أو الخدمة على حدة. التزام العقد: مقابل مستلم أو مستحق عن التزام لم يُؤدَّ بعد.",
            "Distinct obligation: a promise the customer can benefit from on its own or with available resources and that is separately identifiable in the contract. Standalone selling price: the price at which the entity would sell the good or service separately. Contract liability: consideration received or due for an obligation not yet satisfied.",
          )}
        </p>
        <p>
          {t(
            "الترتيب: حدّد العقد ← افصل الالتزامات المتمايزة ← قِس سعر المعاملة ← خصّصه بالسعر المستقل النسبي ← اعترف بكل التزام في لحظة أدائه أو عبر الزمن. لا تعترف بكامل المبلغ عند التوقيع، ولا تخصّص الخصم لالتزام بعينه دون دليل.",
            "Sequence: identify the contract, separate distinct obligations, measure the transaction price, allocate it on a relative standalone-selling-price basis, then recognise each obligation at a point in time or over time. Do not recognise the whole amount on signing, and do not allocate the discount to one obligation without evidence.",
          )}
        </p>
        <details>
          <summary className="min-h-11 cursor-pointer font-semibold">
            {t("بطاقة: متى يكون الوعد التزام أداء منفصلًا؟", "Recall: when is a promise a separate performance obligation?")}
          </summary>
          <p>
            {t(
              "عندما يكون متمايزًا: ينتفع به العميل وحده أو مع موارد متاحة، وهو قابل للتمييز ضمن سياق العقد.",
              "When it is distinct: the customer benefits from it alone or with available resources, and it is separately identifiable within the contract.",
            )}{" "}
            <bdi>IFRS 15:27</bdi>
          </p>
        </details>
        <details>
          <summary className="min-h-11 cursor-pointer font-semibold">
            {t("بطاقة: كيف يُخصَّص خصم الحزمة؟", "Recall: how is a bundle discount allocated?")}
          </summary>
          <p>
            {t(
              "نسبيًا على جميع الالتزامات حسب السعر المستقل، إلا إذا وُجد دليل على أنه يخص التزامًا أو أكثر بعينه.",
              "Proportionately across all obligations by standalone selling price, unless there is evidence it relates to one or more specific obligations.",
            )}{" "}
            <bdi>IFRS 15:81–82</bdi>
          </p>
        </details>
      </aside>

      <p className="text-sm text-stone-700">
        {t(
          "افصل بين نوعي الاعتراف: الترخيص والتركيب يُعترف بهما في لحظة نقل السيطرة أو الإتمام، بينما الدعم يُعترف به عبر الزمن. قد تتفق التواريخ، لكن لكل التزام معيار وفاء مستقل.",
          "Keep the two recognition patterns separate: the license and installation are recognised at the point control transfers or work is completed, while support is recognised over time. The dates may coincide, but each obligation has its own satisfaction criterion.",
        )}{" "}
        <bdi>IFRS 15:38, 35</bdi>
      </p>
      <a
        href={reference}
        className="inline-flex min-h-11 items-center font-semibold no-underline hover:text-[#634932] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {t("المرجع الرسمي: مؤسسة IFRS", "Official source: IFRS Foundation")}
      </a>
    </section>
  );
}
