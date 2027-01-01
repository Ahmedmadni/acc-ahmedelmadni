import type { Ias16StudySheet } from "./dipifr-ias16-sheet-schema";

const b = (ar: string, en: string) => ({ ar, en });
const journal = (
  year: 1 | 2,
  step: ReturnType<typeof b>,
  account: ReturnType<typeof b>,
  debit = 0,
  credit = 0,
) => ({
  account: b(
    `31 ديسمبر، السنة ${year} · ${step.ar} · ${account.ar}`,
    `31 Dec, Year ${year} · ${step.en} · ${account.en}`,
  ),
  debit,
  credit,
});
const depreciation = b("١. الإهلاك", "1. Depreciation");
const elimination = b("٢. إلغاء المجمع", "2. Eliminate accumulated depreciation");
const revaluation = b("٣. إعادة التقييم", "3. Revaluation");
const ppe = b("الآلة", "Equipment");
const accumulated = b("مجمع الإهلاك", "Accumulated depreciation");
const expense = b("مصروف الإهلاك", "Depreciation expense");
const ociSurplus = b("فائض إعادة التقييم عبر الدخل الشامل الآخر", "Revaluation surplus through OCI");
const loss = b("خسارة إعادة تقييم — الربح أو الخسارة", "Revaluation loss — profit or loss");
const gain = b("عكس انخفاض سابق — الربح أو الخسارة", "Reversal of prior decrease — profit or loss");

const annual = (year: 1 | 2, amount: number) => [
  journal(year, depreciation, expense, amount),
  journal(year, depreciation, accumulated, 0, amount),
  journal(year, elimination, accumulated, amount),
  journal(year, elimination, ppe, 0, amount),
];

const assumptions = b(
  "مسألة مستقلة: آلة تكلفتها 100,000 ريال، متاحة للاستخدام في أول السنة الأولى. العمر النافع 10 سنوات، والقيمة المتبقية صفر، والإهلاك بالقسط الثابت. نعيد تقييم فئة الآلات في 31 ديسمبر من كل سنة بعد إثبات الإهلاك. لا انخفاضات سابقة أو فائض افتتاحي، ولا اضمحلال مستقل وفق IAS 36. لا تحويل للفائض أثناء الاستخدام في المثال؛ تُستبعد الضرائب من الأرقام للتبسيط.",
  "Independent case: equipment costs SAR 100,000 and is available for use at the start of Year 1. Useful life is 10 years, residual value nil and depreciation straight-line. Revalue the equipment class each 31 December after recording depreciation. There are no earlier decreases, opening surplus or separate IAS 36 impairment. Assume no surplus transfer during use; figures exclude tax for simplicity.",
);

export const ias16RevaluationSheet = {
  id: "ias16-revaluation-sheet",
  title: b("نموذج إعادة التقييم", "Revaluation model"),
  summary: b("كيف تحدّث القيمة الدفترية وتوزّع فرق إعادة التقييم بين الدخل الشامل الآخر والربح أو الخسارة.", "How to update carrying amount and allocate a revaluation movement between OCI and profit or loss."),
  rules: [
    {
      title: b("اختيار السياسة", "Choose the policy"),
      detail: b("يُطبق النموذج على فئة كاملة ذات طبيعة واستخدام متشابهين، لا على الأصول المنتقاة. لا تُعد تقييم الأصل وفق هذا النموذج إلا عند إمكان قياس قيمته العادلة بموثوقية. القيمة الدفترية بعد إعادة التقييم هي القيمة العادلة بتاريخها ناقصًا الإهلاك والاضمحلال المتراكمين بعد ذلك.", "Apply the model to a whole class with similar nature and use, not selected assets. Use it where fair value is reliably measurable. After revaluation, carrying amount is fair value at the revaluation date less subsequent accumulated depreciation and impairment."),
      ref: "IAS 16:29, 31, 36–37",
    },
    {
      title: b("انتظام القياس ومعالجة مجمع الإهلاك", "Frequency and accumulated depreciation"),
      detail: b("أعد التقييم بانتظام يكفي لمنع فرق جوهري عن القيمة العادلة في نهاية فترة التقرير. قيّم الفئة معًا؛ يجوز التدرّج خلال مدة قصيرة بشرط إبقاء النتائج محدّثة. عند إعادة التقييم، إما تعدّل الإجمالي بصورة متسقة مع القيمة الدفترية وتعدّل المجمع تبعًا له، أو تلغي مجمع الإهلاك مقابل الإجمالي. الأمثلة تستخدم الإلغاء (§35(b))، الذي لا يغيّر صافي الأصل بذاته.", "Revalue often enough to avoid a material difference from fair value at the reporting date. Revalue the class together; a short rolling programme is allowed if values remain current. On revaluation, either adjust gross carrying amount consistently with the revalued carrying amount and adjust accumulated depreciation accordingly, or eliminate accumulated depreciation against the gross amount. These examples use elimination (§35(b)), which does not itself change net carrying amount."),
      ref: "IAS 16:31, 34–38",
    },
    {
      title: b("الإهلاك اللاحق وتحويل الفائض", "Subsequent depreciation and surplus transfer"),
      detail: b("بعد إعادة التقييم يُحسب الإهلاك على المبلغ الجديد القابل للإهلاك، خلال العمر النافع المتبقي. يجوز تحويل فائض الأصل مباشرة إلى الأرباح المبقاة عند إلغاء الاعتراف، أو تحويل فرق الإهلاك بين أساس إعادة التقييم وأساس التكلفة أثناء الاستخدام. التحويل اختياري وداخل حقوق الملكية، ولا يمر بالربح أو الخسارة.", "After revaluation, depreciate the new depreciable amount over the remaining useful life. The surplus may be transferred directly to retained earnings on derecognition, or the difference between revalued-basis and cost-basis depreciation may be transferred as the asset is used. The transfer is optional and within equity, never through profit or loss."),
      ref: "IAS 16:41, 50–53, 61",
    },
    {
      title: b("الاضمحلال والضريبة: فحصان منفصلان", "Impairment and tax: separate checks"),
      detail: b("عكس انخفاض إعادة تقييم سابق ليس تلقائيًا عكس خسارة اضمحلال. لعكس اضمحلال IAS 36 شروطه وسقفه المستقل: لا تتجاوز القيمة الدفترية التي كانت ستنتج دون إثبات خسارة الاضمحلال السابقة، بعد الإهلاك. عند وجود فرق مؤقت بين القيمة الدفترية والأساس الضريبي، قيّم الضريبة المؤجلة وفق IAS 12 وأثبت أثرها حيث أُثبت البند المرتبط بها.", "Reversing a previous revaluation decrease is not automatically reversing an impairment loss. IAS 36 has separate reversal criteria and a ceiling: do not exceed the carrying amount, net of depreciation, that would have resulted without the previous impairment. If carrying amount and tax base differ, assess deferred tax under IAS 12 and recognise the tax effect where the related item was recognised."),
      ref: "IAS 16:42, 63; IAS 36:110, 114, 117, 119; IAS 12:20, 61A",
    },
  ],
  flow: [
    b("أثبت الإهلاك إلى تاريخ إعادة التقييم.", "Record depreciation up to the revaluation date."),
    b("قارن القيمة العادلة بالقيمة الدفترية بعد الإهلاك.", "Compare fair value with post-depreciation carrying amount."),
    b("حدّد رصيد فائض الأصل أو انخفاضه السابق المثبت في الربح أو الخسارة.", "Identify the asset’s own surplus or previously expensed decrease."),
    b("وزّع الفرق ثم حدّث الإهلاك للمدة المتبقية.", "Allocate the movement, then update depreciation over the remaining life."),
  ],
  compare: [
    {
      item: b("زيادة في القيمة", "Increase"),
      treatment: b("تدخل الربح أو الخسارة فقط بقدر عكس انخفاض سابق للأصل نفسه أُثبت هناك؛ والباقي في الدخل الشامل الآخر ويُراكم في فائض إعادة التقييم.", "Recognise in profit or loss only to the extent of reversing a prior decrease for the same asset recognised there; the remainder goes to OCI and is accumulated in revaluation surplus."),
      ref: "IAS 16:39",
    },
    {
      item: b("انخفاض في القيمة", "Decrease"),
      treatment: b("يُثبت في الدخل الشامل الآخر بقدر الرصيد الدائن القائم في فائض الأصل نفسه؛ وما زاد يُحمّل على الربح أو الخسارة.", "Recognise in OCI up to the existing credit balance in that asset’s revaluation surplus; charge the excess to profit or loss."),
      ref: "IAS 16:40",
    },
  ],
  cases: [
    {
      title: b("الحالة أ: زيادة ثم انخفاض يتجاوز الفائض", "Case A: increase followed by a decrease beyond the surplus"),
      prompt: b(`${assumptions.ar} القيمة العادلة 108,000 في نهاية السنة الأولى و68,000 في نهاية الثانية. احسب الإهلاك والفرق وتوزيعه ورصيد الفائض.`, `${assumptions.en} Fair values are 108,000 at end of Year 1 and 68,000 at end of Year 2. Calculate depreciation, the movement and its allocation, and closing surplus.`),
      calculation: [
        b("السنة الأولى، الإهلاك: ", "Year one, depreciation: "),
        { math: "100,000 ÷ 10 = 10,000" },
        b("؛ القيمة الدفترية 90,000؛ الزيادة 18,000 كلها في الدخل الشامل الآخر، ورصيد الفائض 18,000. السنة الثانية، الإهلاك: ", "; carrying amount 90,000; increase of 18,000 wholly in OCI, closing surplus 18,000. Year two, depreciation: "),
        { math: "108,000 ÷ 9 = 12,000" },
        b("؛ القيمة الدفترية 96,000؛ الانخفاض 28,000: 18,000 في الدخل الشامل الآخر تخفيضًا للفائض و10,000 في الربح أو الخسارة. الرصيد الختامي للفائض صفر، والقيمة بعد التقييم 68,000. إهلاك السنة الثالثة: ", "; carrying amount 96,000; decrease of 28,000: 18,000 in OCI against the surplus and 10,000 in profit or loss. Closing surplus nil, post-revaluation carrying amount 68,000. Year-three depreciation: "),
        { math: "68,000 ÷ 8 = 8,500" },
        b(".", "."),
      ],
      journals: [
        ...annual(1, 10000),
        journal(1, revaluation, ppe, 18000),
        journal(1, revaluation, ociSurplus, 0, 18000),
        ...annual(2, 12000),
        journal(2, revaluation, ociSurplus, 18000),
        journal(2, revaluation, loss, 10000),
        journal(2, revaluation, ppe, 0, 28000),
      ],
      ref: "IAS 16:31, 35(b), 39–40, 50–53",
    },
    {
      title: b("الحالة ب: انخفاض ثم زيادة تتجاوز الخسارة السابقة", "Case B: decrease followed by an increase beyond the prior loss"),
      prompt: b(`${assumptions.ar} القيمة العادلة 72,000 في نهاية السنة الأولى و90,000 في نهاية الثانية. احسب الإهلاك والفرق وتوزيعه ورصيد الفائض.`, `${assumptions.en} Fair values are 72,000 at end of Year 1 and 90,000 at end of Year 2. Calculate depreciation, the movement and its allocation, and closing surplus.`),
      calculation: [
        b("السنة الأولى: الإهلاك 10,000؛ القيمة الدفترية 90,000؛ الانخفاض 18,000 كله في الربح أو الخسارة لعدم وجود فائض. السنة الثانية، الإهلاك: ", "Year one: depreciation 10,000; carrying amount 90,000; decrease of 18,000 wholly in profit or loss because no surplus exists. Year two, depreciation: "),
        { math: "72,000 ÷ 9 = 8,000" },
        b("؛ القيمة الدفترية 64,000؛ الزيادة 26,000: 18,000 في الربح أو الخسارة عكسًا للانخفاض السابق و8,000 في الدخل الشامل الآخر. فائض نهاية السنة 8,000 والقيمة بعد التقييم 90,000. إهلاك السنة الثالثة: ", "; carrying amount 64,000; increase of 26,000: 18,000 reverses the prior decrease in profit or loss and 8,000 goes to OCI. Closing surplus 8,000 and post-revaluation amount 90,000. Year-three depreciation: "),
        { math: "90,000 ÷ 8 = 11,250" },
        b(".", "."),
      ],
      journals: [
        ...annual(1, 10000),
        journal(1, revaluation, loss, 18000),
        journal(1, revaluation, ppe, 0, 18000),
        ...annual(2, 8000),
        journal(2, revaluation, ppe, 26000),
        journal(2, revaluation, gain, 0, 18000),
        journal(2, revaluation, ociSurplus, 0, 8000),
      ],
      ref: "IAS 16:31, 35(b), 39–40, 50–53",
    },
  ],
  takeaways: [
    b("فائض أصل آخر في الفئة لا يغطي انخفاض هذا الأصل. اختبر الأثر لكل أصل (IAS 16:39–40).", "Another asset’s surplus in the same class cannot absorb this asset’s decrease. Apply the rules asset by asset (IAS 16:39–40)."),
    b("إلغاء مجمع الإهلاك ليس خسارة أو دخلًا. فرق القيمة يُحسب بعد إثبات الإهلاك إلى تاريخ التقييم (IAS 16:35(b), 39–40).", "Eliminating accumulated depreciation is neither a loss nor income. Measure the movement after recording depreciation to the revaluation date (IAS 16:35(b), 39–40)."),
  ],
} satisfies Ias16StudySheet;
