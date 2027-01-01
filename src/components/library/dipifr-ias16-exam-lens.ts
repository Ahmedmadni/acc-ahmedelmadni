const b = (ar: string, en: string) => ({ ar, en });

export const ias16ExamLens: Readonly<
  Record<string, { why: ReturnType<typeof b>; trap: ReturnType<typeof b> }>
> = {
  "ias16-recognition-sheet": {
    why: b(
      "الاعتراف قرار يسبق القياس: وضع البند تحت معيار غير مناسب يعطيك رقمًا صحيح الحساب في مكان خاطئ.",
      "Recognition comes before measurement: applying the wrong standard can give a mathematically correct number in the wrong place.",
    ),
    trap: b(
      "وجود فاتورة شراء لا يكفي. اربط طبيعة الاستخدام والفترة بشرطي المنافع والقياس.",
      "A purchase invoice alone is insufficient. Link the use and expected periods to the benefits and measurement tests.",
    ),
  },
  "ias16-subsequent-costs-sheet": {
    why: b(
      "إبقاء الجزء القديم والسعر الجديد معًا يوحي بأن الأصل يملك خدمتين بينما لا يملك إلا واحدة.",
      "Keeping both the old part and its replacement would leave two service components on the books when only one remains.",
    ),
    trap: b(
      "لا تجعل حجم الفاتورة مقياسًا للرسملة؛ تحقّق من طبيعة العمل ورصيد الجزء أو الفحص المستبدل.",
      "Invoice size is not the test: identify the nature of the work and the carrying amount of the replaced part or inspection.",
    ),
  },
  "ias16-initial-measurement-sheet": {
    why: b(
      "خط الجاهزية يحدد نهاية تكلفة الأصل، لكنه لا يلغي الحاجة إلى عرض ما تم بيعه وتكلفته منفصلين.",
      "The readiness point ends initial cost accumulation, but it does not remove the need to recognise proceeds and costs of output separately.",
    ),
    trap: b(
      "لا تعوّض تكلفة الاختبار المؤهلة بمتحصلات بيع المخرجات، ولا تدرج تكلفة تلك المخرجات مرتين.",
      "Do not offset eligible testing costs with sale proceeds or count the cost of test output twice.",
    ),
  },
  "ias16-cost-model": {
    why: b(
      "التكلفة التاريخية أساس القياس، أما الاستهلاك والاضمحلال فيشرحان لماذا لا يساويها الرصيد الصافي.",
      "Historical cost anchors measurement; consumption and impairment explain why the net amount differs.",
    ),
    trap: b(
      "لا توقف الإهلاك لمجرد الخمول، ولا تكتب مبلغ الاضمحلال قبل تحديث الرصيد بالإهلاك.",
      "Do not stop depreciation solely because of idleness, or compute impairment before updating the carrying amount for depreciation.",
    ),
  },
  "ias16-revaluation-sheet": {
    why: b(
      "تاريخ القياس وسجل نفس الأصل يحددان الرصيد الجديد وأين يُعرض الأثر.",
      "The measurement date and history of that same asset drive both the new carrying amount and where the change is presented.",
    ),
    trap: b(
      "لا تستخدم فائض أصل آخر لامتصاص الانخفاض، ولا تفترض أن كل زيادة تُعرض في الدخل الشامل الآخر.",
      "Do not use another asset’s surplus to absorb a decrease or assume every increase belongs in OCI.",
    ),
  },
  "ias16-depreciation": {
    why: b(
      "نمط الاستهلاك قد يختلف بين أجزاء الأصل وبين فترات استخدامه؛ لذلك لا يكفي معدل موحد آلي.",
      "The asset’s components and usage periods can consume benefits differently, so a single mechanical rate is insufficient.",
    ),
    trap: b(
      "فرّق بين تاريخ الشراء وتاريخ الجاهزية، وبين العمر النافع للمنشأة والعمر الفيزيائي.",
      "Distinguish purchase from readiness and the entity’s useful life from physical life.",
    ),
  },
  "ias16-impairment-compensation": {
    why: b(
      "القدرة على استرداد القيمة، وحق المطالبة بالتعويض، مسألتان مختلفتان حتى لو نشأتا من الحدث نفسه.",
      "Recoverability and a right to compensation are distinct even when they arise from the same event.",
    ),
    trap: b(
      "لا تخصم التعويض من الاضمحلال، ولا تجعل عكس الخسارة يتخطى الرصيد الذي كان سينشأ دونها.",
      "Do not net compensation against impairment or reverse above the no-impairment carrying amount.",
    ),
  },
  "ias16-derecognition": {
    why: b(
      "النتيجة تقيس فرق صافي المتحصلات عن قيمة حديثة للأصل، لا عن رقم الشراء.",
      "The result compares net proceeds with an up-to-date carrying amount, not with the purchase price.",
    ),
    trap: b(
      "لا تعرض ربح الاستبعاد العادي كإيراد بيع، ولا تعِد تدوير فائض إعادة التقييم إلى الربح أو الخسارة.",
      "Do not report an ordinary disposal gain as revenue or recycle revaluation surplus to profit or loss.",
    ),
  },
  "ias16-presentation-disclosure": {
    why: b(
      "الرصيد الختامي يعرض الحجم، أما جدول الحركة والإفصاحات فيفسّران التغيّر والسياسة والقيود.",
      "The closing balance shows size; the reconciliation and disclosures explain movement, policy and restrictions.",
    ),
    trap: b(
      "لا تخلط صافي القيمة الدفترية مع الإجمالي والمجمع في الإيضاح، ولا تجعل كل إفصاح موصى به إلزاميًا.",
      "Do not confuse net carrying amount with gross and accumulated amounts in the notes, or treat encouraged disclosures as mandatory.",
    ),
  },
};
