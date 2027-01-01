import type { Ias16StudySheet } from "./dipifr-ias16-sheet-schema";

const b = (ar: string, en: string) => ({ ar, en });
const m = (math: string) => ({ math });
const r = (title: ReturnType<typeof b>, detail: ReturnType<typeof b>, ref: string) => ({ title, detail, ref });
const c = (item: ReturnType<typeof b>, treatment: ReturnType<typeof b>, ref: string) => ({ item, treatment, ref });
const j = (ar: string, en: string, debit: number, credit: number) => ({ account: b(ar, en), debit, credit });

export const ias16DepreciationSheet = {
  id: "ias16-depreciation",
  title: b("الإهلاك والمكونات", "Depreciation and components"),
  summary: b("الإهلاك توزيع منهجي للمبلغ القابل للإهلاك على العمر النافع؛ ليس إعادة قياس للقيمة العادلة.", "Depreciation systematically allocates depreciable amount over useful life; it is not a fair-value remeasurement."),
  rules: [
    r(b("المكونات المهمة", "Significant components"), b("أهلك الجزء المهم منفصلًا. يجوز جمع أجزاء مهمة تتطابق في العمر وطريقة الإهلاك؛ وأهلك باقي الأصل أيضًا.", "Depreciate each significant part separately. Significant parts with the same useful life and method may be grouped; depreciate the remaining parts too."), "IAS 16:43–47"),
    r(b("بداية الإهلاك ونهايته", "When to start and stop"), b("ابدأ عند إتاحة الأصل للتشغيل المقصود. أوقف عند الأسبق من تصنيفه محتفظًا به للبيع وفق IFRS 5 أو إلغاء الاعتراف. الخمول وحده لا يوقفه؛ قد يكون القيد صفرًا عند عدم الإنتاج إذا كانت الطريقة على أساس الاستخدام.", "Start when the asset is available for intended use. Stop at the earlier of IFRS 5 held-for-sale classification or derecognition. Idleness alone does not stop depreciation; a usage-based charge may be zero without production."), "IAS 16:55"),
    r(b("الطريقة والمراجعة السنوية", "Method and annual review"), b("اختر طريقة تعكس استهلاك المنافع، لا الإيراد. راجع العمر والقيمة المتبقية والطريقة على الأقل في كل نهاية سنة مالية؛ عدّل التقديرات بأثر مستقبلي.", "Choose a method reflecting consumption of benefits, not revenue. Review life, residual value and method at least at every financial year-end; apply changes in estimates prospectively."), "IAS 16:51, 60–62A; IAS 8:36–38"),
  ],
  flow: [b("حدّد المكونات والقيم المتبقية.", "Identify components and residual values."), b("ثبّت تاريخ الإتاحة والطريقة.", "Establish availability date and method."), b("احسب الإهلاك لكل مكوّن وراجع التقديرات.", "Calculate each component’s charge and review estimates.")],
  compare: [
    c(b("قاعدة الحساب", "Amount to allocate"), b("المبلغ القابل للإهلاك = التكلفة أو ما يحل محلها ناقص القيمة المتبقية.", "Depreciable amount is cost or its substitute less residual value."), "IAS 16:6, 53"),
    c(b("وجهة القيد", "Where the charge goes"), b("الربح أو الخسارة إلا إذا دخل الإهلاك القيمة الدفترية لأصل آخر، كإهلاك معدات الإنتاج المخصص للمخزون عند انطباقه.", "Profit or loss unless the charge is included in another asset’s carrying amount, as with production equipment depreciation allocated to inventory where applicable."), "IAS 16:48–49; IAS 2:12–13"),
  ],
  cases: [{
    title: b("معدات إدارية بمكوّنين", "Administrative equipment with two components"),
    prompt: b("هيكل 90,000 ريال بعمر 9 سنوات، ووحدة 30,000 بعمر 3 سنوات. القيمة المتبقية صفر لكليهما. إتاحة في 1 أبريل؛ قسط ثابت وأشهر كاملة، سنة تنتهي في ديسمبر. الاستخدام إداري فقط، ولا تُستخدم المعدات لإنشاء أصل آخر. احسب إهلاك السنة الأولى والقيمة الختامية.", "Frame SAR 90,000 with a nine-year life and a module costing 30,000 with a three-year life. Both residual values are nil. Available on 1 April; straight line, whole months and December year-end. The equipment is solely administrative and is not used to create another asset. Calculate first-year depreciation and closing carrying amount."),
    calculation: [b("احسب تسعة أشهر لكل مكوّن على حدة.", "Calculate nine months separately for each component."), m("90,000 ÷ 9 × 9/12 = 7,500"), m("30,000 ÷ 3 × 9/12 = 7,500"), m("120,000 − 15,000 = 105,000")],
    journals: [j("مصروف الإهلاك الإداري", "Administrative depreciation expense", 15000, 0), j("مجمع إهلاك الهيكل", "Frame accumulated depreciation", 0, 7500), j("مجمع إهلاك الوحدة", "Module accumulated depreciation", 0, 7500)],
    ref: "IAS 16:43, 48–51, 55, 62",
  }],
  takeaways: [b("تاريخ أول تشغيل فعلي ليس بالضرورة تاريخ الإتاحة.", "First actual operation is not necessarily the availability date."), b("تغير التقدير لا يعيد كتابة الإهلاك السابق.", "An estimate change does not rewrite prior depreciation.")],
} as const satisfies Ias16StudySheet;

export const ias16ImpairmentCompensationSheet = {
  id: "ias16-impairment-compensation",
  title: b("الاضمحلال والتعويض", "Impairment and compensation"),
  summary: b("اختبر استرداد القيمة الدفترية وفق IAS 36، واحسب تعويض الغير كحدث منفصل عند نشوء حق استلامه.", "Test recovery of carrying amount under IAS 36; account for third-party compensation separately when it becomes receivable."),
  rules: [
    r(b("قياس الاضمحلال", "Measure impairment"), b("عند وجود مؤشر، قارن القيمة الدفترية بالمبلغ القابل للاسترداد: الأعلى من القيمة في الاستخدام والقيمة العادلة مطروحًا منها تكاليف الاستبعاد. استخدم وحدة مولدة للنقد إذا تعذّر تقدير الأصل منفردًا.", "When indicated, compare carrying amount with recoverable amount: the higher of value in use and fair value less costs of disposal. Use the cash-generating unit when recovery cannot be estimated for the asset on its own."), "IAS 16:63; IAS 36:9, 18, 22, 59–60"),
    r(b("العكس وحدّه", "Reversal and its cap"), b("عند تغيّر التقديرات المستخدمة في تحديد المبلغ القابل للاسترداد، لا يتجاوز العكس القيمة الدفترية التي كانت ستنتج دون اضمحلال سابق، بعد الإهلاك. عدّل الإهلاك اللاحق على الرصيد المعدّل.", "When estimates used to determine recoverable amount change, the reversal cannot raise carrying amount above its depreciated level had no impairment been recognised. Adjust future depreciation on the revised amount."), "IAS 36:110, 114, 117, 121"),
    r(b("التعويض مستقل", "Compensation is separate"), b("أثبت تعويض الغير في الربح أو الخسارة عندما يصبح مستحق التحصيل؛ عدم تحصيله بعد لا يؤخر الاعتراف بعد ثبوت الاستحقاق. لا تخصمه من خسارة الاضمحلال أو تكلفة البديل.", "Recognise third-party compensation in profit or loss when receivable; cash collection does not determine recognition once receivable. Do not net it against impairment or replacement cost."), "IAS 16:65–66"),
  ],
  flow: [b("افحص المؤشر وحدد الأصل أو الوحدة.", "Assess the indicator and identify the asset or unit."), b("قارن المبلغين وأثبت الخسارة أو العكس المؤهل.", "Compare the two amounts and recognise the loss or eligible reversal."), b("قيّم استحقاق التعويض منفصلًا.", "Assess whether compensation is receivable separately.")],
  compare: [
    c(b("نموذج التكلفة", "Cost model"), b("الخسارة أو عكسها المؤهل في الربح أو الخسارة؛ طبّق سقف العكس.", "Loss or eligible reversal goes to profit or loss; apply the reversal cap."), "IAS 36:60, 117, 119"),
    c(b("أصل معاد التقييم", "Revalued asset"), b("الاضمحلال يُعامل كانخفاض إعادة تقييم، والعكس كزيادة. لنفس الأصل: استنفد فائضه للخسارة قبل الربح أو الخسارة؛ وعند العكس اتبع قاعدة عكس الأثر السابق في الربح أو الخسارة، مع سقف IAS 36.", "Treat impairment as a revaluation decrease and reversal as a revaluation increase. For the same asset, use its existing surplus before profit or loss for a loss; apply the prior profit-or-loss reversal rule subject to the IAS 36 ceiling."), "IAS 16:39–40; IAS 36:60–61, 117, 119"),
  ],
  cases: [{
    title: b("خفض قيمة أصل إداري ثم عكس جزئي وتعويض مستقل", "Administrative asset: impairment, partial reversal and separate compensation"),
    prompt: b("أصل إداري بنموذج التكلفة، قيمته بداية السنة الأولى 90,000 ريال، العمر المتبقي 9 سنوات والقيمة المتبقية صفر. قسط ثابت. بعد إهلاك السنة الأولى أصبح القابل للاسترداد 65,000، واستحق تعويض غير مشروط من طرف ثالث قدره 6,000. بعد إهلاك السنة الثانية زال سبب الخسارة وتغيرت التقديرات، فأصبح القابل للاسترداد 76,000. احسب العكس وفق السقف. لا ضرائب.", "Cost-model administrative asset begins Year 1 with carrying amount SAR 90,000, nine years remaining and nil residual value; straight line. After Year 1 depreciation, recoverable amount is 65,000 and unconditional third-party compensation of 6,000 becomes receivable. After Year 2 depreciation, the cause of loss resolves and estimates change; recoverable amount is 76,000. Calculate the capped reversal. Ignore taxes."),
    calculation: [b("السنة الأولى: بعد الإهلاك، أثبت الاضمحلال والتعويض منفصلين.", "Year 1: after depreciation, recognise impairment and compensation separately."), m("90,000 ÷ 9 = 10,000"), m("80,000 − 65,000 = 15,000"), b("السنة الثانية: احسب القيمة الفعلية قبل العكس والسقف دون الخسارة السابقة.", "Year 2: calculate pre-reversal carrying amount and the no-impairment ceiling."), m("65,000 − (65,000 ÷ 8) = 56,875"), m("90,000 − (2 × 10,000) = 70,000"), m("min(76,000, 70,000) − 56,875 = 13,125")],
    journals: [
      j("س1: مصروف إهلاك", "Y1: depreciation expense", 10000, 0), j("س1: مجمع الإهلاك", "Y1: accumulated depreciation", 0, 10000),
      j("س1: خسارة اضمحلال", "Y1: impairment loss", 15000, 0), j("س1: مجمع الاضمحلال", "Y1: accumulated impairment", 0, 15000),
      j("س1: تعويض مستحق التحصيل", "Y1: compensation receivable", 6000, 0), j("س1: دخل تعويض", "Y1: compensation income", 0, 6000),
      j("س2: مصروف إهلاك", "Y2: depreciation expense", 8125, 0), j("س2: مجمع الإهلاك", "Y2: accumulated depreciation", 0, 8125),
      j("س2: مجمع الاضمحلال", "Y2: accumulated impairment", 13125, 0), j("س2: عكس اضمحلال في الربح أو الخسارة", "Y2: impairment reversal in profit or loss", 0, 13125),
    ],
    ref: "IAS 16:48, 65–66; IAS 36:59–63, 114, 117, 119, 121",
  }],
  takeaways: [b("القيمة العادلة وحدها ليست المبلغ القابل للاسترداد.", "Fair value alone is not recoverable amount."), b("العكس لا يخلق إعادة تقييم فوق القيمة الافتراضية دون الخسارة.", "Reversal does not permit revaluation above the no-loss carrying amount.")],
} as const satisfies Ias16StudySheet;

export const ias16DerecognitionSheet = {
  id: "ias16-derecognition",
  title: b("إلغاء الاعتراف والاستبعاد", "Derecognition and disposal"),
  summary: b("أزل الأصل عند الاستبعاد أو عدم توقع منافع مستقبلية من استخدامه أو استبعاده، واحسب النتيجة على صافي القيمة الدفترية.", "Remove the asset upon disposal or when no future benefits are expected from use or disposal; calculate the result from net carrying amount."),
  rules: [
    r(b("حدّد حدث الإزالة", "Identify the removal event"), b("البيع أو المبادلة أو التخريد يمكن أن يؤدي إلى الاستبعاد. للبيع، تاريخ الاستبعاد عندما تنتقل السيطرة إلى المتلقي وفق مبادئ IFRS 15؛ لعقد البيع وإعادة الاستئجار راجع IFRS 16.", "Sale, exchange or scrapping can result in disposal. In a sale, use the date the recipient obtains control under IFRS 15 principles; refer to IFRS 16 for sale and leaseback."), "IAS 16:67–69"),
    r(b("أزل الجزء المستبدل", "Remove a replaced part"), b("إذا رسملت تكلفة البديل، ألغِ الاعتراف بالقيمة الدفترية للجزء المستبدل. عند تعذر تحديدها عمليًا يمكن الاستدلال بتكلفة البديل على تكلفة الجزء القديم وقت اقتنائه أو إنشائه.", "If the replacement is capitalised, derecognise the replaced part’s carrying amount. Where impracticable to determine it, replacement cost may indicate the old part’s cost when acquired or constructed."), "IAS 16:70"),
    r(b("احسب النتيجة ولا تخلطها بالإيراد", "Calculate the result without conflating it with revenue"), b("صافي المتحصلات، إن وجدت، ناقص القيمة الدفترية = ربح أو خسارة في الربح أو الخسارة. الربح ليس إيرادًا في الاستبعاد العادي. قياس المقابل وتغيراته يتبع أحكام سعر المعاملة المنصوص عليها.", "Net proceeds, if any, less carrying amount is the gain or loss in profit or loss. A gain is not revenue in an ordinary disposal. Measure consideration and subsequent changes under the referenced transaction-price requirements."), "IAS 16:68, 71–72; IFRS 15:47–72"),
  ],
  flow: [b("حدّث القيمة الدفترية إلى تاريخ الاستبعاد.", "Update carrying amount to disposal date."), b("أزل الإجمالي ومجمع الإهلاك والاضمحلال.", "Remove gross cost and accumulated depreciation and impairment."), b("أثبت المتحصلات والفرق.", "Recognise proceeds and the resulting gain or loss.")],
  compare: [
    c(b("تخريد بلا عائد", "Scrap with no proceeds"), b("مع عدم توقع فوائد، ارفع الأصل من الدفاتر؛ القيمة المتبقية الدفترية خسارة إن وُجدت.", "With no benefits expected, remove the asset; any remaining carrying amount is a loss."), "IAS 16:67–71"),
    c(b("استثناء البيع الروتيني بعد التأجير", "Routine rental-sale exception"), b("لمن يبيع روتينيًا أصول التأجير ضمن نشاطه المعتاد: انقلها للمخزون بقيمتها الدفترية عند توقف التأجير واحتفاظ المنشأة بها للبيع؛ العائد إيراد وفق IFRS 15.", "For an entity that routinely sells former rental assets in ordinary activities, transfer to inventory at carrying amount when rental ceases and the asset is held for sale; recognise sales proceeds as IFRS 15 revenue."), "IAS 16:68A"),
  ],
  cases: [{
    title: b("بيع أصل إداري خارج النشاط المعتاد", "Ordinary disposal of an administrative asset"),
    prompt: b("عند انتقال السيطرة، تكلفة جهاز إداري 120,000 ريال، مجمع إهلاكه 78,000 ومجمع اضمحلاله 7,000. حصلت المنشأة نقدًا على 40,000 بلا رسوم بيع، ولا بيع وإعادة استئجار. احسب النتيجة والقيد.", "At transfer of control, an administrative device has cost SAR 120,000, accumulated depreciation 78,000 and accumulated impairment 7,000. Cash proceeds are 40,000 with no sale fees and no sale and leaseback. Calculate the result and entry."),
    calculation: [m("120,000 − 78,000 − 7,000 = 35,000"), m("40,000 − 35,000 = 5,000"), b("ربح استبعاد في الربح أو الخسارة، وليس إيراد بيع.", "Disposal gain in profit or loss, not sales revenue.")],
    journals: [j("النقدية", "Cash", 40000, 0), j("مجمع الإهلاك", "Accumulated depreciation", 78000, 0), j("مجمع الاضمحلال", "Accumulated impairment", 7000, 0), j("تكلفة الجهاز", "Gross asset cost", 0, 120000), j("ربح الاستبعاد", "Disposal gain", 0, 5000)],
    ref: "IAS 16:67–69, 71–72",
  }],
  takeaways: [b("لا تقارن المتحصلات بالتكلفة الأصلية.", "Do not compare proceeds to original cost."), b("لا ترحّل فائض إعادة التقييم إلى الربح أو الخسارة عند البيع؛ التحويل المباشر للأرباح المبقاة اختياري.", "Do not recycle revaluation surplus into profit or loss on disposal; a direct transfer to retained earnings is optional (IAS 16:41).")],
} as const satisfies Ias16StudySheet;

export const ias16PresentationDisclosureSheet = {
  id: "ias16-presentation-disclosure",
  title: b("العرض والإفصاح", "Presentation and disclosure"),
  summary: b("اعرض الرصيد الدفتري في القوائم، واشرح السياسة وحركة كل فئة ومتطلبات الإفصاح ذات الصلة في الإيضاحات.", "Present carrying amounts in the statements and explain policy, movements by class and relevant disclosures in the notes."),
  rules: [
    r(b("إفصاح كل فئة", "By-class disclosures"), b("أفصح عن أسس القياس، طرق الإهلاك، الأعمار أو المعدلات، والإجمالي ومجمع الإهلاك المضموم إليه مجمع الاضمحلال في أول وآخر الفترة. وفّق صافي الرصيد من بدايته إلى نهايته.", "Disclose measurement bases, methods, lives or rates, gross amounts and accumulated depreciation aggregated with impairment at both endpoints, plus a reconciliation of opening and closing carrying amount."), "IAS 16:73, 75"),
    r(b("تحقق من بنود الحركة والالتزامات", "Check movements and commitments"), b("ميّز الإضافات والاستبعادات وإعادة التقييم والاضمحلال وعكسه والإهلاك وغيرها عند انطباقها؛ وافصح عن قيود الملكية، الأصول المرهونة، الإنفاق المثبت لأصول قيد الإنشاء والتعهدات التعاقدية للاقتناء.", "Separate additions, disposals, revaluation, impairments and reversals, depreciation and other changes as applicable. Disclose title restrictions, assets pledged, expenditure included in assets under construction and contractual acquisition commitments."), "IAS 16:73(e), 74"),
    r(b("إضافات إعادة التقييم", "Additional revaluation disclosures"), b("مع إفصاحات IFRS 13، اذكر تاريخ السريان، وما إذا شارك مقيم مستقل، ورصيد كل فئة لو طُبّق نموذج التكلفة، وفائض إعادة التقييم وحركته وقيود توزيعه. تقييم مستقل ليس شرطًا عامًا لانتخاب النموذج.", "In addition to IFRS 13 disclosures, state the effective date, whether an independent valuer was involved, each class’s hypothetical cost-model carrying amount, and revaluation surplus, movements and distribution restrictions. An independent valuer is not a general condition for electing the model."), "IAS 16:77; IFRS 13:91–99"),
  ],
  flow: [b("حدّد الفئات وأساس القياس.", "Identify classes and measurement bases."), b("طابق أرصدة الدفتر مع صافي العرض.", "Reconcile ledger balances to net presentation."), b("أكمل الإفصاحات حسب الوقائع: القيود والتعهدات والتقييم.", "Complete facts-based notes for restrictions, commitments and valuations.")],
  compare: [
    c(b("القوائم الأساسية", "Primary statements"), b("القيمة الدفترية ضمن العقارات والآلات والمعدات؛ آثار القياس ضمن الربح أو الخسارة أو الدخل الشامل الآخر بحسب المعالجة المنطبقة.", "Carrying amount in PPE; measurement effects in profit or loss or OCI as required by the applicable treatment."), "IAS 16:30–31, 39–40, 48"),
    c(b("الإيضاحات", "Notes"), b("قدم تفاصيل وحركة الفئات، وتغيّر التقديرات حين يتطلب IAS 8 ذلك. بعض المعلومات الإضافية مثل مبلغ الأصول الخاملة مؤقتًا يُشجّع الإفصاح عنها، لا تُعامل كمتطلب عام.", "Provide class details and movements, and estimate changes when IAS 8 requires. Additional information such as temporarily idle PPE is encouraged, not a general mandatory disclosure."), "IAS 16:73–79; IAS 8:39–40"),
  ],
  cases: [{
    title: b("تسوية فئة أجهزة إدارية", "Reconcile an administrative-equipment class"),
    prompt: b("تكلفة افتتاحية 200,000 ريال، مجمع إهلاك 60,000. شراء نقدي 40,000 وإهلاك السنة 18,000. لا اضمحلال أو بيع أو تقييم. الأصول لا تُستخدم لإنتاج مخزون أو أصل آخر. احسب صافي العرض وبيّن حركة الإيضاح والقيود التي تفسّرها.", "Opening gross cost SAR 200,000 and accumulated depreciation 60,000. Cash addition 40,000; year depreciation 18,000. No impairment, disposal or revaluation. The assets are not used to produce inventory or another asset. Calculate statement carrying amount and the note roll-forward and its underlying entries."),
    calculation: [m("200,000 − 60,000 = 140,000"), m("140,000 + 40,000 − 18,000 = 162,000"), b("في الإيضاح: إجمالي 240,000 ومجمع 78,000 في الإقفال؛ صافي العرض 162,000. التسوية لا تولّد قيدًا مستقلًا.", "Closing note: gross 240,000 and accumulated depreciation 78,000; statement carrying amount 162,000. The note reconciliation itself does not create a journal entry.")],
    journals: [j("الأجهزة الإدارية", "Administrative equipment", 40000, 0), j("النقدية", "Cash", 0, 40000), j("مصروف الإهلاك الإداري", "Administrative depreciation expense", 18000, 0), j("مجمع الإهلاك", "Accumulated depreciation", 0, 18000)],
    ref: "IAS 16:30, 48, 73(a)–(e)",
  }],
  takeaways: [b("رصيد القوائم الصافي لا يغني عن تسوية الفئة في الإيضاح.", "Net statement presentation does not replace the class reconciliation in the notes."), b("حركة إعادة التقييم وإفصاح القيمة العادلة ليسا بديلين أحدهما للآخر.", "Revaluation movement disclosure and fair-value disclosure do not replace each other.")],
} as const satisfies Ias16StudySheet;

export const ias16FinalSheets = [ias16DepreciationSheet, ias16ImpairmentCompensationSheet, ias16DerecognitionSheet, ias16PresentationDisclosureSheet] as const;
