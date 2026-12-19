import { useState, type FormEvent } from "react";

const answerKeys = [10000, 14000, 72000, 6000] as const;
function parseRiyals(raw: string) {
  const text = raw.trim().replace(/[٠-٩۰-۹]/g, digit =>
    String("٠١٢٣٤٥٦٧٨٩".includes(digit) ? "٠١٢٣٤٥٦٧٨٩".indexOf(digit) : "۰۱۲۳۴۵۶۷۸۹".indexOf(digit)),
  ).replace(/[٬،]/g, ",");
  return /^[-+]?(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(text) ? Number(text.replaceAll(",", "")) : null;
}
const study = {
  ar: {
    flow: "خريطة الحل: المكونات والأعمار ← إهلاك الفترة ← القيمة الدفترية ← المقارنة بصافي المتحصلات.",
    goal: "هدف الدرس: احسب إهلاك كل جزء والقيمة الدفترية، وحدد نتيجة البيع وأثبتها في قيد متوازن.",
    fields: ["إهلاك المكوّن السنوي", "إهلاك الباقي السنوي", "القيمة الدفترية", "مكسب البيع (الخسارة بإشارة سالبة)"],
    check: "تحقق من الأرقام", incomplete: "أدخل أربعة مبالغ صحيحة بالريال، دون رمز العملة.",
    ok: "الأرقام الأربعة متطابقة. قارن طريقتك بالحل أدناه.",
    retry: "راجع البنود المبيّنة قبل كشف الحل. لو اختلفت صياغة طريقتك، قارن الأرقام والافتراضات لا الألفاظ.",
    pass: "مطابق", revise: "أعد الحساب", sheet: "ورقة ملخص وأخطاء شائعة",
    formula: "القسط الثابت = (التكلفة − القيمة المتبقية) ÷ العمر النافع؛ نتيجة البيع = صافي المتحصلات − القيمة الدفترية. لا تستخدم التكلفة الأصلية بدل القيمة الدفترية.",
    recall: "بطاقة استذكار: هل يمر تحويل فائض إعادة التقييم على الربح أو الخسارة؟",
    recallAnswer: "لا. عند اختيار التحويل، يكون مباشرةً إلى الأرباح المبقاة.",
  },
  en: {
    flow: "Solution map: components and lives → period depreciation → carrying amount → compare with net proceeds.",
    goal: "Learning goal: calculate each part’s depreciation and carrying amount, and determine and record the disposal result in a balanced entry.",
    fields: ["Annual component depreciation", "Annual depreciation on the rest", "Carrying amount", "Disposal gain (enter a loss as negative)"],
    check: "Check the figures", incomplete: "Enter all four whole-riyal amounts, without a currency symbol.",
    ok: "All four figures match. Compare your approach with the solution below.",
    retry: "Recheck the marked figures before revealing the solution. If you used a different approach, compare the figures and assumptions rather than the wording.",
    pass: "Matches", revise: "Recalculate", sheet: "Cheat sheet and common mistakes",
    formula: "Straight-line charge = (cost − residual value) ÷ useful life; disposal result = net proceeds − carrying amount. Do not substitute original cost for carrying amount.",
    recall: "Recall card: Does a revaluation surplus transfer run through profit or loss?",
    recallAnswer: "No. If elected, the transfer goes directly to retained earnings.",
  },
} as const;

const followUp = {
  ar: [
    ["إعادة التقييم", "نموذج التكلفة يطرح الإهلاك والاضمحلال المتراكمين. لو أمكن قياس القيمة العادلة بموثوقية واخترت إعادة التقييم، طبّقها على الفئة كلها وبانتظام كافٍ، لا على أصل مختار. الزيادة في الدخل الشامل الآخر عادةً، إلا بقدر عكس انخفاض للأصل نفسه سبق تحميله على الربح أو الخسارة؛ والانخفاض في الربح أو الخسارة عادةً، إلا بقدر الرصيد الدائن لفائض الأصل نفسه.", "29–31, 36, 39–40"],
    ["تحويل الفائض والضريبة", "يجوز تحويل فائض إعادة التقييم مباشرة إلى الأرباح المبقاة عند إلغاء الاعتراف أو تدريجيًا أثناء الاستخدام؛ لا يمر التحويل بالربح أو الخسارة. افحص الفرق المؤقت بين القيمة الدفترية والأساس الضريبي؛ إذا نشأت ضريبة مؤجلة، يتبع عرضها موضع إثبات البند المرتبط بها.", "41–42; IAS 12: 20, 61A"],
    ["الاضمحلال والتعويض", "وفق IAS 36، المبلغ القابل للاسترداد هو الأعلى بين القيمة من الاستخدام والقيمة العادلة مطروحًا منها تكاليف الاستبعاد؛ إذا كانت القيمة الدفترية أعلى يُثبت الاضمحلال. التعويض من طرف ثالث عن أصل انخفضت قيمته أو فُقد أو تم التخلي عنه يدخل الربح أو الخسارة عندما يصبح مستحقًا؛ لا تخصمه من تكلفة البديل.", "63, 65–66; IAS 36: 18, 59"],
    ["الإفصاح حسب الفئة", "اذكر أساس القياس وطريقة الإهلاك والعمر أو المعدل، والإجمالي والمجمع عند أول وآخر الفترة، وتسوية القيمة الدفترية بما فيها الإضافات والاستبعادات والإهلاك والاضمحلال.", "73"],
  ],
  en: [
    ["Revaluation", "Under the cost model deduct accumulated depreciation and impairment. If fair value can be measured reliably and the revaluation model is chosen, apply it to the whole class and revalue sufficiently regularly. Increases usually go to other comprehensive income except to reverse a decrease for that asset previously recognised in profit or loss; decreases usually go to profit or loss except to the extent of a credit surplus for that asset.", "29–31, 36, 39–40"],
    ["Surplus transfer and tax", "A revaluation surplus may be transferred directly to retained earnings on derecognition or progressively as the asset is used; the transfer never goes through profit or loss. Assess the temporary difference between carrying amount and tax base; where deferred tax arises, its presentation follows the recognition of the related item.", "41–42; IAS 12: 20, 61A"],
    ["Impairment and compensation", "Under IAS 36, recoverable amount is the higher of value in use and fair value less costs of disposal; if carrying amount exceeds it, recognise impairment. Recognise third-party compensation for impaired, lost or surrendered assets in profit or loss when it becomes receivable; do not offset it against the replacement asset’s cost.", "63, 65–66; IAS 36: 18, 59"],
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
  const s = study[lang];
  const [entries, setEntries] = useState<string[]>(() => answerKeys.map(() => ""));
  const [checked, setChecked] = useState(false);
  const parsed = entries.map(parseRiyals);
  const complete = parsed.every(value => value !== null);
  const matches = parsed.map((value, index) => value === answerKeys[index]);
  const check = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setChecked(true);
  };
  const references = ["43, 50–55", "67–71", "67–71"];
  return (
    <section id="ias16-lifecycle-practice" aria-labelledby="ias16-lifecycle-title" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="scroll-mt-28 rounded-2xl border border-[#e9e1d7] bg-white p-4 text-[#1c1b19] sm:p-6">
      <h2 id="ias16-lifecycle-title" className="text-xl font-black">{t.title}</h2>
      <p className="mt-3 font-semibold">{s.goal}</p>
      <p className="mt-2 rounded-lg bg-[#f6f1eb] p-3 text-sm">{s.flow}</p>
      <p className="mt-3 leading-relaxed">{t.intro}</p>
      <p className="mt-3 font-semibold">{t.question}</p>
      <form onSubmit={check} className="mt-4 grid gap-3 sm:grid-cols-2" noValidate>
        {s.fields.map((field, index) => (
          <div key={index}>
            <label htmlFor={`ias16-lifecycle-amount-${index}`} className="block text-sm font-semibold">{field}</label>
            <input id={`ias16-lifecycle-amount-${index}`} type="text" inputMode="decimal" dir="ltr"
              className="mt-1 min-h-11 w-full rounded-lg border border-[#7c6045] px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c6045]"
              value={entries[index]} onChange={event => {
                const value = event.currentTarget.value;
                setEntries(prev => prev.map((item, i) => i === index ? value : item));
                setChecked(false);
              }} aria-describedby={checked && complete ? `ias16-lifecycle-feedback-${index}` : undefined} />
            {checked && complete && <p id={`ias16-lifecycle-feedback-${index}`} className="mt-1 text-sm font-semibold">{matches[index] ? s.pass : s.revise}</p>}
          </div>
        ))}
        <button type="submit" className="min-h-11 rounded-lg bg-[#7c6045] px-4 font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c6045]">{s.check}</button>
        <p role="status" className="sm:col-span-2">{checked && (!complete ? s.incomplete : matches.every(Boolean) ? s.ok : s.retry)}</p>
      </form>
      <details className="mt-4 rounded-xl bg-[#f6f1eb] px-4">
        <summary className="min-h-11 cursor-pointer rounded py-3 font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c6045]">{t.reveal}</summary>
        <ol className="list-decimal space-y-3 pb-4 ps-5">
          {t.steps.map((step, index) => <li key={step}>{step} <bdi>(IAS 16: {references[index]})</bdi></li>)}
        </ol>
      </details>
      <h3 className="mt-4 font-bold">{s.sheet}</h3>
      <p className="mt-2 text-sm">{s.formula} <bdi>(IAS 16: 50–53, 62, 71)</bdi></p>
      <p className="mt-2 text-sm leading-relaxed">{t.traps} <bdi>(IAS 16: 43, 51, 55, 61)</bdi></p>
      <ul className="mt-4 space-y-3">
        {followUp[lang].map(([heading, note, paragraphs]) => (
          <li key={heading} className="rounded-xl border border-[#e9e1d7] p-3">
            <h3 className="font-bold">{heading}</h3>
            <p className="mt-1 text-sm leading-relaxed">{note} <bdi>(IAS 16: {paragraphs})</bdi></p>
          </li>
        ))}
      </ul>
      <details className="mt-4 rounded-lg bg-[#f6f1eb] px-3">
        <summary className="min-h-11 cursor-pointer rounded py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c6045]">{s.recall}</summary>
        <p className="pb-3">{s.recallAnswer} <bdi>(IAS 16: 41)</bdi></p>
      </details>
      <a className="mt-3 inline-block rounded text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c6045]" href="https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/">{t.reference}</a>
    </section>
  );
}
