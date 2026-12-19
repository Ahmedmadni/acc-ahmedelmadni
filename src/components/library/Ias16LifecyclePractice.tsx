const followUp = {
  ar: [
    ["إعادة التقييم", "نموذج التكلفة يطرح الإهلاك والاضمحلال المتراكمين. لو أمكن قياس القيمة العادلة بموثوقية واخترت إعادة التقييم، طبّقها على الفئة كلها وبانتظام كافٍ، لا على أصل مختار. الزيادة في الدخل الشامل الآخر عادةً، إلا بقدر عكس انخفاض للأصل نفسه سبق تحميله على الربح أو الخسارة؛ والانخفاض في الربح أو الخسارة عادةً، إلا بقدر الرصيد الدائن لفائض الأصل نفسه.", "29–31, 36, 39–40"],
    ["الاضمحلال والتعويض", "اختبر انخفاض القيمة وفق IAS 36. التعويض من طرف ثالث عن أصل انخفضت قيمته أو فُقد أو تم التخلي عنه يدخل الربح أو الخسارة عندما يصبح مستحقًا؛ لا تخصمه من تكلفة البديل.", "63, 65–66"],
    ["الإفصاح حسب الفئة", "اذكر أساس القياس وطريقة الإهلاك والعمر أو المعدل، والإجمالي والمجمع عند أول وآخر الفترة، وتسوية القيمة الدفترية بما فيها الإضافات والاستبعادات والإهلاك والاضمحلال.", "73"],
  ],
  en: [
    ["Revaluation", "Under the cost model deduct accumulated depreciation and impairment. If fair value can be measured reliably and the revaluation model is chosen, apply it to the whole class and revalue sufficiently regularly. Increases usually go to other comprehensive income except to reverse a decrease for that asset previously recognised in profit or loss; decreases usually go to profit or loss except to the extent of a credit surplus for that asset.", "29–31, 36, 39–40"],
    ["Impairment and compensation", "Apply IAS 36 to impairment. Recognise third-party compensation for impaired, lost or surrendered assets in profit or loss when it becomes receivable; do not offset it against the replacement asset’s cost.", "63, 65–66"],
    ["Class disclosures", "Show the measurement basis, depreciation method, life or rate, opening and closing gross and accumulated amounts, and a carrying-amount reconciliation including additions, disposals, depreciation and impairment.", "73"],
  ],
} as const;

const copy = {
  ar: {
    title: "من الإهلاك إلى إلغاء الاعتراف",
    intro: "افترض أن معدة أصبحت متاحة للاستخدام في أول السنة بتكلفة 120,000 ريال. يشمل ذلك مكوّنًا مهمًا بتكلفة 30,000 ريال، يُهلك على ثلاث سنوات بلا قيمة متبقية. باقي المعدة عمره ست سنوات وقيمته المتبقية 6,000 ريال. استخدم القسط الثابت، وافترض عدم وجود اضمحلال أو إعادة تقييم. في نهاية السنة الثانية، بعد إهلاك السنة كاملة، بيعت المعدة بصافي متحصلات 78,000 ريال، دون إعادة استئجار.",
    question: "احسب إهلاك السنة لكل جزء، والقيمة الدفترية قبل البيع، ومكسب البيع أو خسارته.",
    reveal: "اكشف الحل بعد المحاولة",
    steps: [
      "إهلاك المكوّن: 30,000 ÷ 3 = 10,000 ريال. إهلاك الباقي: (90,000 − 6,000) ÷ 6 = 14,000 ريال. إجمالي الإهلاك السنوي: 24,000 ريال.",
      "القيمة الدفترية بعد سنتين: 120,000 − (24,000 × 2) = 72,000 ريال. المكسب: 78,000 − 72,000 = 6,000 ريال. يظهر في الربح أو الخسارة ولا يُصنّف إيرادًا في هذه الحالة.",
      "قيد البيع: مدين النقدية 78,000 ومجمع الإهلاك 48,000؛ دائن المعدات 120,000 ومكسب البيع 6,000. إجمالي كل طرف 126,000 ريال.",
    ],
    traps: "لا تجمع أجزاءً مختلفة العمر في قسط واحد، ولا توقف الإهلاك لمجرد الخمول. مع طريقة تعتمد على الاستخدام قد يكون القسط صفرًا عندما لا يوجد إنتاج. راجع العمر والقيمة المتبقية وطريقة الإهلاك مرة على الأقل في نهاية كل سنة مالية.",
    reference: "مرجع IAS 16",
  },
  en: {
    title: "From depreciation to derecognition",
    intro: "Assume equipment is available for use at the beginning of the year and costs SAR 120,000. This includes a significant component costing SAR 30,000, with a three-year useful life and no residual value. The remaining equipment has a six-year useful life and SAR 6,000 residual value. Use straight-line depreciation and assume no impairment or revaluation. At the end of year two, after a full year of depreciation, the equipment is sold for net proceeds of SAR 78,000 with no leaseback.",
    question: "Calculate annual depreciation by part, the carrying amount before sale, and the disposal gain or loss.",
    reveal: "Reveal the solution after trying",
    steps: [
      "Component depreciation: 30,000 ÷ 3 = SAR 10,000. Depreciation on the rest: (90,000 − 6,000) ÷ 6 = SAR 14,000. Total annual depreciation: SAR 24,000.",
      "Carrying amount after two years: 120,000 − (24,000 × 2) = SAR 72,000. Gain: 78,000 − 72,000 = SAR 6,000. Recognise it in profit or loss, not as revenue in this scenario.",
      "Sale entry: debit cash 78,000 and accumulated depreciation 48,000; credit equipment 120,000 and disposal gain 6,000. Debits and credits each total SAR 126,000.",
    ],
    traps: "Do not use one depreciation charge for parts with different useful lives or stop depreciating solely because equipment is idle. A usage-based method may yield a zero charge during periods with no production. Review useful life, residual value, and depreciation method at least at each financial year-end.",
    reference: "IAS 16 reference",
  },
} as const;

export function Ias16LifecyclePractice({ lang }: { lang: "ar" | "en" }) {
  const t = copy[lang];
  const references = ["43, 50–55", "67–71", "67–71"];
  return (
    <section id="ias16-lifecycle-practice" aria-labelledby="ias16-lifecycle-title" dir={lang === "ar" ? "rtl" : "ltr"} className="scroll-mt-28 rounded-2xl border border-[#e9e1d7] bg-white p-4 text-[#1c1b19] sm:p-6">
      <h2 id="ias16-lifecycle-title" className="text-xl font-black">{t.title}</h2>
      <p className="mt-3 leading-relaxed">{t.intro}</p>
      <p className="mt-3 font-semibold">{t.question}</p>
      <details className="mt-4 rounded-xl bg-[#f6f1eb] px-4">
        <summary className="min-h-11 cursor-pointer rounded py-3 font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c6045]">{t.reveal}</summary>
        <ol className="list-decimal space-y-3 pb-4 ps-5">
          {t.steps.map((step, index) => <li key={step}>{step} <bdi>(IAS 16: {references[index]})</bdi></li>)}
        </ol>
      </details>
      <p className="mt-4 text-sm leading-relaxed">{t.traps} <bdi>(IAS 16: 43, 51, 55, 61)</bdi></p>
      <ul className="mt-4 space-y-3">
        {followUp[lang].map(([heading, note, paragraphs]) => (
          <li key={heading} className="rounded-xl border border-[#e9e1d7] p-3">
            <h3 className="font-bold">{heading}</h3>
            <p className="mt-1 text-sm leading-relaxed">{note} <bdi>(IAS 16: {paragraphs})</bdi></p>
          </li>
        ))}
      </ul>
      <a className="mt-3 inline-block rounded text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c6045]" href="https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/">{t.reference}</a>
    </section>
  );
}
