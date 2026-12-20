import type { Ias16StudySheet } from "./dipifr-ias16-sheet-schema";

export const ias16CostModelSheet = {
  id: "ias16-cost-model",
  title: { ar: "نموذج التكلفة", en: "Cost model" },
  summary: {
    ar: "قياس لاحق بالقيمة الدفترية: التكلفة ناقصًا مجمع الإهلاك ومجمع خسائر الاضمحلال. ليس تحديثًا دوريًا للقيمة العادلة.",
    en: "Subsequent measurement at carrying amount: cost less accumulated depreciation and accumulated impairment losses. It is not a periodic fair-value update.",
  },
  rules: [
    { title: { ar: "طبّق سياسة واحدة على الفئة", en: "Apply one policy to the class" }, detail: { ar: "اختر نموذج التكلفة أو إعادة التقييم للفئة بأكملها. لا تنتقِ أصولًا منفردة داخل الفئة لتطبيق نموذج آخر.", en: "Choose the cost or revaluation model for the entire class. Do not cherry-pick individual assets within a class." }, ref: "IAS 16:29–30" },
    { title: { ar: "افصل المكونات المهمة", en: "Separate significant components" }, detail: { ar: "أهلك كل جزء ذي تكلفة مهمة على حدة؛ ويمكن جمع المكونات المهمة التي لها نفس العمر النافع وطريقة الإهلاك.", en: "Depreciate significant components separately; significant parts with the same useful life and depreciation method may be grouped." }, ref: "IAS 16:43–45" },
    { title: { ar: "ابدأ عند الإتاحة للاستخدام", en: "Start when available for use" }, detail: { ar: "ابدأ الإهلاك عند وصول الأصل إلى الموقع والحالة اللازمين لتشغيله بالطريقة التي تقصدها الإدارة. الخمول وحده لا يوقف الإهلاك؛ وقد يكون المصروف صفرًا تحت طريقة أساسها الاستخدام إذا لم يحدث إنتاج.", en: "Start once the asset is in the location and condition needed for its intended operation. Idleness alone does not stop depreciation; a usage-based charge can be zero when there is no production." }, ref: "IAS 16:55" },
    { title: { ar: "راجع التقديرات والطريقة", en: "Review estimates and method" }, detail: { ar: "راجع العمر النافع والقيمة المتبقية وطريقة الإهلاك على الأقل عند نهاية كل سنة مالية. طبّق التغييرات في التقدير بأثر مستقبلي، واختر طريقة تعكس نمط استهلاك المنافع.", en: "Review useful life, residual value and the depreciation method at least at each financial year-end. Apply changes in estimates prospectively and use a method that reflects consumption of benefits." }, ref: "IAS 16:51، 60–62؛ IAS 8:36–38" },
    { title: { ar: "اختبر الاضمحلال عند وجود مؤشر", en: "Test impairment when indicated" }, detail: { ar: "طبّق IAS 36: المبلغ القابل للاسترداد هو الأعلى من القيمة في الاستخدام والقيمة العادلة مطروحًا منها تكاليف الاستبعاد. إذا قل عن القيمة الدفترية، تثبت الخسارة في الربح أو الخسارة للأصل المقاس بالتكلفة.", en: "Apply IAS 36: recoverable amount is the higher of value in use and fair value less costs of disposal. A shortfall against carrying amount is a profit-or-loss impairment for the cost-model asset." }, ref: "IAS 16:63؛ IAS 36:9، 18، 59–60" },
  ],
  flow: [
    { ar: "ثبّت تكلفة الأصل وسياسة الفئة بعد الاعتراف.", en: "Identify the recognised cost and the class policy." },
    { ar: "حدّد المكونات المهمة والعمر والقيمة المتبقية.", en: "Identify significant components, useful lives and residual values." },
    { ar: "احسب الإهلاك من تاريخ الإتاحة للاستخدام.", en: "Calculate depreciation from the date available for use." },
    { ar: "افحص مؤشرات الاضمحلال وسوِّ القيمة الدفترية.", en: "Check impairment indicators and reconcile carrying amount." },
  ],
  compare: [
    { item: { ar: "المبلغ القابل للإهلاك", en: "Depreciable amount" }, treatment: { ar: "التكلفة أو مبلغ بديل عنها مطروحًا منه القيمة المتبقية.", en: "Cost or its substitute less residual value." }, ref: "IAS 16:6، 53" },
    { item: { ar: "الإهلاك بالقسط الثابت", en: "Straight-line depreciation" }, treatment: { ar: "مصروف ثابت على العمر النافع إذا لم تتغير القيمة المتبقية؛ اختره فقط إذا عكس نمط الاستهلاك.", en: "A constant charge over useful life if residual value does not change; use it only when it reflects consumption." }, ref: "IAS 16:60–62" },
    { item: { ar: "بعد خسارة الاضمحلال", en: "After an impairment loss" }, treatment: { ar: "وزّع القيمة الدفترية المعدّلة ناقصًا القيمة المتبقية على العمر النافع المتبقي.", en: "Allocate the revised carrying amount less residual value over the remaining useful life." }, ref: "IAS 36:63" },
  ],
  cases: [
    {
      title: { ar: "معدات إدارية: إهلاك لسنتين ثم اختبار اضمحلال", en: "Administrative equipment: two years of depreciation, then impairment" },
      prompt: { ar: "التكلفة 120,000 ريال؛ القيمة المتبقية 12,000؛ العمر 6 سنوات؛ القسط الثابت؛ المعدات متاحة من أول السنة الأولى. بنهاية السنة الثانية وبعد إهلاكها، المبلغ القابل للاسترداد 74,000. احسب الإهلاك السنوي والخسارة والقيمة الدفترية الختامية، ثم سجّل قيدي السنة الثانية. افترض أن الإهلاك لا يدخل في تكلفة أصل آخر، ولا توجد مكونات مهمة منفصلة أو ضرائب.", en: "Cost SAR 120,000; residual value 12,000; useful life six years; straight-line. The equipment is available from the start of year one. At the end of year two, after depreciation, recoverable amount is 74,000. Calculate annual depreciation, impairment and closing carrying amount, then post year-two entries. Assume depreciation is not absorbed into the cost of another asset, and there are no separately significant components or taxes." },
      calculation: [
        { ar: "الإهلاك السنوي: ", en: "Annual depreciation: " },
        { math: "(120,000 − 12,000) ÷ 6 = 18,000" },
        { ar: ". الرصيد قبل الاضمحلال: ", en: ". Before impairment: " },
        { math: "120,000 − 2 × 18,000 = 84,000" },
        { ar: ". خسارة الاضمحلال: ", en: ". Impairment loss: " },
        { math: "84,000 − 74,000 = 10,000" },
        { ar: "؛ القيمة الدفترية الختامية: 74,000 ريال.", en: "; closing carrying amount: SAR 74,000." },
      ],
      journals: [
        { account: { ar: "مصروف إهلاك السنة الثانية", en: "Year-two depreciation expense" }, debit: 18000, credit: 0 },
        { account: { ar: "مجمع الإهلاك", en: "Accumulated depreciation" }, debit: 0, credit: 18000 },
        { account: { ar: "خسارة اضمحلال في الربح أو الخسارة", en: "Impairment loss in profit or loss" }, debit: 10000, credit: 0 },
        { account: { ar: "مجمع خسائر اضمحلال المعدات", en: "Accumulated impairment losses — equipment" }, debit: 0, credit: 10000 },
      ],
      ref: "IAS 16:30، 48، 50–55؛ IAS 36:59–63",
    },
  ],
  takeaways: [
    { ar: "نموذج التكلفة ليس مرادفًا للتكلفة التاريخية دون تعديلات؛ القيمة الدفترية تنخفض بالإهلاك والاضمحلال.", en: "The cost model is not unadjusted historical cost; depreciation and impairment reduce carrying amount." },
    { ar: "راجع القيمة المتبقية والعمر وطريقة الإهلاك؛ اختلاف التقدير ليس إعادة تقييم.", en: "Review residual value, useful life and method; changing an estimate is not a revaluation." },
  ],
} as const satisfies Ias16StudySheet;
