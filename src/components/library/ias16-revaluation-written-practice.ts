import type { DipIfrWrittenPracticeContent } from "./DipIfrWrittenPractice";

const en: DipIfrWrittenPracticeContent = {
  title: "2. Revaluation, depreciation and disposal",
  intro: "This original question spans two periods. Keep the gain on disposal separate from the transfer within equity.",
  marks: 12,
  minutes: 21.6,
  timing: [], facts: [], steps: [], phrases: [],
  prompt: [
    "A public transport operator owns a workshop hoist in a class measured under the revaluation model. On 1 January 20X1 its gross amount was SAR 256,000 and accumulated depreciation was SAR 72,000. Its reliably measured fair value was SAR 228,000. The entire class was revalued at that date. There was no prior revaluation decrease or surplus on this hoist. The operator eliminates accumulated depreciation at revaluation.",
    "From that date the estimated remaining useful life was four years, the residual value SAR 16,000 and depreciation straight-line. Charge depreciation to profit or loss, using full months. No further revaluations or impairments are needed before disposal; there was no earlier held-for-sale classification.",
    "On 30 June 20X2 control passed to the buyer for SAR 154,300 cash; there were no selling costs. The entity elects to transfer the remaining related surplus on disposal and has made no earlier surplus transfers. Ignore tax and leases.",
  ],
  tasks: [
    "Compute and explain the revaluation and its journal entries. (4 marks)",
    "Compute depreciation in each period and carrying amount immediately before disposal. (3 marks)",
    "Calculate the disposal result and show the disposal and equity-transfer entries and presentation. (5 marks)",
  ],
  model: [
    { title: "1. Revaluation on 1 January 20X1", body: [], formula: ["256,000 − 72,000 = 184,000", "228,000 − 184,000 = 44,000"] },
    { title: "2. Depreciation up to disposal", body: [], formula: ["(228,000 − 16,000) ÷ 4 = 53,000", "53,000 × 6/12 = 26,500", "228,000 − 53,000 − 26,500 = 148,500"] },
    { title: "3. Disposal and surplus", body: ["Accumulated depreciation after the revaluation: SAR 79,500; remaining revaluation surplus before its transfer: SAR 44,000."], formula: ["154,300 − 148,500 = 5,800"] },
  ],
  traps: [
    { mistake: "Treating the revaluation increase as operating income.", correction: "With no prior decrease in profit or loss for this hoist, the whole increase goes to OCI." },
    { mistake: "Measuring the disposal result from the revalued gross amount.", correction: "Deduct all post-revaluation depreciation up to the date control passes." },
    { mistake: "Adding the surplus to the disposal gain.", correction: "The transfer to retained earnings is entirely within equity." },
  ],
  rubric: [
    { criterion: "Calculate pre-revaluation carrying amount and uplift.", marks: 2 },
    { criterion: "Explain class-wide revaluation and show elimination of accumulated depreciation and the OCI increase.", marks: 2 },
    { criterion: "Show 20X1 charge, six-month charge for 20X2, and carrying amount immediately before disposal.", marks: 3 },
    { criterion: "Calculate and classify the disposal gain.", marks: 2 },
    { criterion: "Post the balanced derecognition and surplus-transfer entries; distinguish profit or loss from an equity transfer.", marks: 3 },
  ],
  journals: [
    { account: "1 Jan 20X1: Accumulated depreciation — eliminate", debit: "72,000" },
    { account: "Hoist (PPE)", credit: "72,000" },
    { account: "1 Jan 20X1: Hoist (remeasurement uplift)", debit: "44,000" },
    { account: "Revaluation surplus (through OCI)", credit: "44,000" },
    { account: "31 Dec 20X1: Depreciation expense", debit: "53,000" },
    { account: "Accumulated depreciation", credit: "53,000" },
    { account: "30 Jun 20X2: Depreciation expense", debit: "26,500" },
    { account: "Accumulated depreciation", credit: "26,500" },
    { account: "30 Jun 20X2: Cash", debit: "154,300" },
    { account: "Accumulated depreciation", debit: "79,500" },
    { account: "Hoist (PPE)", credit: "228,000" },
    { account: "Gain on disposal (profit or loss)", credit: "5,800" },
    { account: "30 Jun 20X2: Revaluation surplus", debit: "44,000" },
    { account: "Retained earnings", credit: "44,000" },
  ],
  sources: [{ title: "IFRS Foundation: IAS 16", href: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/" }],
};

const ar: DipIfrWrittenPracticeContent = {
  title: "٢. إعادة التقييم والإهلاك والاستبعاد",
  intro: "مسألة أصلية تمتد على فترتين. افصل مكسب الاستبعاد عن التحويل داخل حقوق الملكية.",
  marks: 12,
  minutes: 21.6,
  timing: [], facts: [], steps: [], phrases: [],
  prompt: [
    "تمتلك منشأة للنقل العام رافعة ورش ضمن فئة تقاس بنموذج إعادة التقييم. في 1 يناير 20X1 بلغ إجمالي قيمة الرافعة 256,000 ريال ومجمع إهلاكها 72,000 ريال. بلغت قيمتها العادلة المقيسة بموثوقية 228,000 ريال، وأعيد تقييم الفئة بأكملها في ذلك التاريخ. لم يكن للرافعة انخفاض سابق من إعادة التقييم أو فائض سابق. تُلغي المنشأة مجمع الإهلاك عند إعادة التقييم.",
    "من ذلك التاريخ، قُدّر العمر النافع المتبقي بأربع سنوات والقيمة المتبقية بمبلغ 16,000 ريال، ويُستخدم القسط الثابت. حمّل الإهلاك على الربح أو الخسارة، واستخدم الأشهر الكاملة. لا يلزم إعادة تقييم أخرى أو إثبات اضمحلال قبل الاستبعاد، ولم تُصنّف الرافعة سابقًا كمحتفظ بها للبيع.",
    "في 30 يونيو 20X2 انتقلت السيطرة إلى المشتري مقابل 154,300 ريال نقدًا دون تكاليف بيع. اختارت المنشأة تحويل فائض هذه الرافعة المتبقي عند الاستبعاد ولم تحوّل منه شيئًا قبل ذلك. تجاهل الضرائب وعقود الإيجار.",
  ],
  tasks: [
    "احسب إعادة التقييم واشرحها وأثبت قيودها. (4 درجات)",
    "احسب إهلاك كل فترة والقيمة الدفترية قبيل الاستبعاد. (3 درجات)",
    "احسب نتيجة الاستبعاد وأثبت قيدي الاستبعاد والتحويل ووضّح العرض. (5 درجات)",
  ],
  model: [
    { title: "١. إعادة التقييم في 1 يناير 20X1", body: [], formula: ["256,000 − 72,000 = 184,000", "228,000 − 184,000 = 44,000"] },
    { title: "٢. الإهلاك حتى الاستبعاد", body: [], formula: ["(228,000 − 16,000) ÷ 4 = 53,000", "53,000 × 6/12 = 26,500", "228,000 − 53,000 − 26,500 = 148,500"] },
    { title: "٣. الاستبعاد والفائض", body: ["بلغ مجمع الإهلاك بعد إعادة التقييم 79,500 ريال، والفائض المتبقي قبل تحويله 44,000 ريال."], formula: ["154,300 − 148,500 = 5,800"] },
  ],
  traps: [
    { mistake: "إثبات زيادة إعادة التقييم ضمن دخل النشاط.", correction: "تذهب الزيادة كاملة إلى الدخل الشامل الآخر لعدم وجود انخفاض سابق للرافعة في الربح أو الخسارة." },
    { mistake: "قياس نتيجة الاستبعاد مقارنةً بإجمالي القيمة المعاد تقييمها.", correction: "اطرح الإهلاك المستجد حتى تاريخ انتقال السيطرة." },
    { mistake: "إضافة الفائض إلى مكسب الاستبعاد.", correction: "التحويل إلى الأرباح المبقاة حركة داخل حقوق الملكية فقط." },
  ],
  rubric: [
    { criterion: "حساب القيمة الدفترية قبل إعادة التقييم ومبلغ الزيادة.", marks: 2 },
    { criterion: "شرح إعادة تقييم الفئة وإثبات إلغاء مجمع الإهلاك وإثبات الزيادة في الدخل الشامل الآخر.", marks: 2 },
    { criterion: "حساب إهلاك 20X1، وإهلاك نصف سنة 20X2، والقيمة الدفترية قبل الاستبعاد.", marks: 3 },
    { criterion: "حساب مكسب الاستبعاد وتحديد موضع إثباته.", marks: 2 },
    { criterion: "إثبات قيدي إلغاء الاعتراف وتحويل الفائض متوازنين والتمييز بين الربح أو الخسارة والتحويل داخل حقوق الملكية.", marks: 3 },
  ],
  journals: [
    { account: "1 يناير 20X1: مجمع الإهلاك — إلغاء", debit: "72,000" },
    { account: "الرافعة (أصل ثابت)", credit: "72,000" },
    { account: "1 يناير 20X1: الرافعة — زيادة إعادة التقييم", debit: "44,000" },
    { account: "فائض إعادة التقييم (عبر الدخل الشامل الآخر)", credit: "44,000" },
    { account: "31 ديسمبر 20X1: مصروف الإهلاك", debit: "53,000" },
    { account: "مجمع الإهلاك", credit: "53,000" },
    { account: "30 يونيو 20X2: مصروف الإهلاك", debit: "26,500" },
    { account: "مجمع الإهلاك", credit: "26,500" },
    { account: "30 يونيو 20X2: النقدية", debit: "154,300" },
    { account: "مجمع الإهلاك", debit: "79,500" },
    { account: "الرافعة (أصل ثابت)", credit: "228,000" },
    { account: "مكسب الاستبعاد (الربح أو الخسارة)", credit: "5,800" },
    { account: "30 يونيو 20X2: فائض إعادة التقييم", debit: "44,000" },
    { account: "الأرباح المبقاة", credit: "44,000" },
  ],
  sources: [{ title: "مؤسسة IFRS: معيار IAS 16", href: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/" }],
};

export const ias16RevaluationWrittenPractice = { ar, en };
