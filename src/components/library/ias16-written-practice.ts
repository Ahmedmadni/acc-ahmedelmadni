import type { DipIfrWrittenPracticeContent } from "./DipIfrWrittenPractice";

const marks = 8;
const minutes = 15;
const amounts = {
  purchase: 250_000, discount: 10_000, duty: 12_000, delivery: 6_000,
  installation: 14_000, testing: 8_000, training: 7_000,
  proceeds: 5_000, output: 3_000, residual: 20_000,
};
const money = (n: number) => new Intl.NumberFormat("en-GB").format(n);
const netPrice = amounts.purchase - amounts.discount;
const cost = netPrice + amounts.duty + amounts.delivery + amounts.installation + amounts.testing;
const annual = (cost - amounts.residual) / 5;
const quarter = annual * 3 / 12;
const carryingAmount = cost - quarter;
const totalCashPaid = cost + amounts.training;
const references = {
  ias16: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
  ias2: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
  acca: "https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf#page=4",
};
const formulaPrice = `${money(amounts.purchase)} − ${money(amounts.discount)} = ${money(netPrice)}`;
const formulaCost = `${money(netPrice)} + ${money(amounts.duty)} + ${money(amounts.delivery)} + ${money(amounts.installation)} + ${money(amounts.testing)} = ${money(cost)}`;
const formulaDepreciation = `(${money(cost)} − ${money(amounts.residual)}) ÷ 5 = ${money(annual)}`;
const formulaQuarter = `${money(annual)} × 3/12 = ${money(quarter)}`;
const formulaCarrying = `${money(cost)} − ${money(quarter)} = ${money(carryingAmount)}`;
const phrases = [
  { ar: "يُعترف بالأصل لأن تدفّق المنافع الاقتصادية المستقبلية مرجّح وتكلفته قابلة للقياس بموثوقية.", en: "Recognise the asset because future economic benefits are probable and its cost can be measured reliably." },
  { ar: "ترسمل التكاليف التي تُنسب مباشرةً إلى تجهيز الأصل للاستخدام المقصود.", en: "Capitalise costs directly attributable to preparing the asset for its intended use." },
  { ar: "تُعترف المتحصلات والتكلفة المرتبطة بها في الربح أو الخسارة ولا تُخصم المتحصلات من تكلفة الأصل.", en: "Recognise the proceeds and related cost in profit or loss without deducting the proceeds from the asset cost." },
  { ar: "يبدأ الإهلاك عند إتاحة الأصل للاستخدام، لا عند استخدامه لأول مرة.", en: "Depreciation starts when the asset is available for use, not when it is first used." },
];
function journals(accounts: readonly string[]) {
  return [
    { account: accounts[0], debit: money(cost) },
    { account: accounts[1], debit: money(amounts.training) },
    { account: accounts[2], credit: money(totalCashPaid) },
    { account: accounts[3], debit: money(amounts.output) },
    { account: accounts[4], credit: money(amounts.output) },
    { account: accounts[5], debit: money(amounts.proceeds) },
    { account: accounts[6], credit: money(amounts.proceeds) },
    { account: accounts[7], debit: money(amounts.output) },
    { account: accounts[8], credit: money(amounts.output) },
    { account: accounts[9], debit: money(quarter) },
    { account: accounts[10], credit: money(quarter) },
  ];
}

export const ias16WrittenPractice = {
  ar: {
    title: "كيف تجاوب في الامتحان؟ اعتراف وتكلفة وإهلاك وفق IAS 16",
    intro: "سؤال كتابي أصلي للتدريب على ربط القاعدة بالواقعة ثم الحساب والقيد والعرض. الدرجات والوقت مقترحان للتدريب وليسا نظام تصحيح رسميًا من ACCA.",
    marks, minutes,
    prompt: [
      "اشترت شركة للمنتجات الزجاجية آلة إنتاج لمصنعها. تتوقع الشركة منافع اقتصادية مستقبلية مرجّحة من الآلة، وتستطيع قياس تكلفتها بموثوقية. سعر القائمة 250,000 ريال، والخصم التجاري المؤكد 10,000 ريال. دفعت الشركة رسوم استيراد غير قابلة للاسترداد 12,000 ريال، ونقلًا 6,000 ريال، وتركيبًا 14,000 ريال، واختبارًا فنيًا لازمًا لإثبات جاهزية الآلة 8,000 ريال، وتدريب العاملين 7,000 ريال.",
      "قبل أن تصبح الآلة جاهزة، باعت الشركة نقدًا عينات مطابقة من منتجاتها المعتادة بمبلغ 5,000 ريال. بلغت تكلفة إنتاج هذه العينات 3,000 ريال وفق IAS 2، وهي منفصلة عن تكلفة الاختبار الفني المذكورة. جميع التكاليف المذكورة مدفوعة نقدًا.",
      "أصبحت الآلة في الموقع والحالة اللازمين لتشغيلها على النحو المقصود في 1 أكتوبر. بدأ تشغيلها الفعلي في 1 ديسمبر. تطبّق الشركة نموذج التكلفة وطريقة القسط الثابت على خمس سنوات، بقيمة متبقية 20,000 ريال، وتنتهي السنة في 31 ديسمبر. احسب الإهلاك بالأشهر الكاملة، وافترض أن إهلاك الفترة يُحمّل على الربح أو الخسارة. تجاهل الضرائب وانخفاض القيمة.",
    ],
    tasks: [
      "اشرح الاعتراف بالآلة، واحسب تكلفتها الأولية، وبيّن معالجة التدريب ومتحصلات العينات وتكلفتها. (5 درجات)",
      "حدّد تاريخ بدء الإهلاك، واحسب مصروف السنة والقيمة الدفترية في 31 ديسمبر. (درجتان)",
      "أثبت القيود، وبيّن أين تظهر الآلة وإهلاكها والتدريب ومتحصلات العينات وتكلفتها في القوائم. (درجة واحدة)",
    ],
    timing: [{ label: "اقرأ المطلوب وحدّد التواريخ وضع خطتك", minutes: 2 }, { label: "اكتب القاعدة والحساب والقيود", minutes: 10 }, { label: "راجع الأرقام والعرض ومجموع القيود", minutes: 3 }],
    facts: [
      { fact: "المنافع مرجّحة والتكلفة قابلة للقياس بموثوقية", implication: "استوفِ شرطي الاعتراف بـ IAS 16:7 صراحةً." },
      { fact: "الخصم مؤكد والرسوم غير قابلة للاسترداد", implication: "ابدأ من السعر الصافي وأضف رسوم الاستيراد." },
      { fact: "تكلفة الاختبار الفني منفصلة عن تكلفة إنتاج العينات", implication: "صنّف اختبار الجاهزية ضمن تكلفة الأصل وعالج تكلفة العينات ومتحصلاتها في الربح أو الخسارة." },
      { fact: "الجاهزية في أكتوبر والتشغيل الفعلي في ديسمبر", implication: "افصل بين تاريخ بدء الإهلاك وتاريخ أول تشغيل." },
    ],
    steps: [
      "اكتب عناوين تغطي كل مطلوب بالترتيب: الاعتراف والتكلفة، الإهلاك، القيود والعرض.",
      "لكل بند مختلف، اذكر القاعدة ثم طبّقها على الواقعة المحددة. لا تكتفِ بكتابة «يرسمل» أو «لا يرسمل».",
      "اعرض حساب تكلفة الأصل ثم الإهلاك السنوي، فجزء السنة، فالقيمة الدفترية. أظهر التواريخ ووحدة المبلغ.",
      "افصل قيود الأصل والتدريب عن قيود بيع العينات والإهلاك، ثم اختم بأثر كل بند في القوائم.",
    ],
    traps: [
      { mistake: "إدخال تكلفة تدريب العاملين في تكلفة الآلة.", correction: "افصل تجهيز العامل عن تجهيز الآلة؛ التدريب يُحمّل على الفترة." },
      { mistake: "خصم المتحصلات من تكلفة الآلة أو رسملة تكلفة العينات.", correction: "أثبت المتحصلات والتكلفة المرتبطة بها في الربح أو الخسارة؛ لا تخلطها مع تكلفة الاختبار الفني." },
      { mistake: "بدء الإهلاك في ديسمبر أو حساب إهلاك سنة كاملة.", correction: "ابدأ من 1 أكتوبر؛ المدة إلى 31 ديسمبر ثلاثة أشهر." },
      { mistake: "نسيان الخصم التجاري أو القيمة المتبقية.", correction: "اطرح الخصم عند القياس الأولي والقيمة المتبقية عند حساب المبلغ القابل للإهلاك؛ لا تخصمها مباشرةً من القيمة الدفترية." },
    ],
    phrases,
    model: [
      { title: "١. الاعتراف والتكلفة الأولية", body: [
        "يُعترف بالآلة ضمن العقارات والآلات والمعدات لأن المنافع الاقتصادية المستقبلية مرجّحة وتكلفتها قابلة للقياس بموثوقية (IAS 16:7).",
        "يُخفض سعر القائمة بالخصم التجاري، وتُضاف الرسوم غير القابلة للاسترداد وتكاليف النقل والتركيب والاختبار الفني الضرورية لتجهيز الآلة. لا يدخل تدريب العاملين في التكلفة، ويُعترف بمبلغ 7,000 ريال مصروفًا (IAS 16:16–17، 19).",
      ], formula: [formulaPrice, formulaCost] },
      { title: "٢. عينات ما قبل الجاهزية", body: [
        "يُعترف بمتحصلات البيع البالغة 5,000 ريال وتكلفة العينات البالغة 3,000 ريال في الربح أو الخسارة، دون تعديل تكلفة الآلة؛ فقد قيسَت تكلفة العينات وفق IAS 2 وهي منفصلة عن الاختبار الفني (IAS 16:20A؛ IAS 2:34).",
      ] },
      { title: "٣. إهلاك السنة والقيمة الدفترية", body: [
        "تتوقف إضافة تكاليف التجهيز إلى الأصل عند الجاهزية. يبدأ الإهلاك في 1 أكتوبر، وهو تاريخ وجود الآلة في المكان والحالة اللازمين للتشغيل المقصود، حتى لو لم يبدأ تشغيلها الفعلي قبل ديسمبر (IAS 16:20، 50، 53، 55).",
      ], formula: [formulaDepreciation, formulaQuarter, formulaCarrying] },
      { title: "٤. العرض في القوائم", body: [
        "تُعرض الآلة ضمن العقارات والآلات والمعدات بقيمة دفترية 267,000 ريال (تكلفة 280,000 ريال ناقص مجمع إهلاك 13,000 ريال). في الربح أو الخسارة تظهر متحصلات بيع العينات 5,000 ريال وتكلفة مبيعاتها 3,000 ريال، ومصروف التدريب 7,000 ريال والإهلاك 13,000 ريال وفق افتراض المسألة (IAS 16:20A، 30، 48، 73).",
      ] },
    ],
    rubric: [
      { criterion: "الاعتراف: تطبيق شرطي المنافع المرجّحة والقياس الموثوق على الآلة.", marks: 1 },
      { criterion: "التكلفة: مراجعة السعر الصافي والرسوم أولًا، ثم النقل والتركيب والاختبار وحساب 280,000 ريال.", marks: 2 },
      { criterion: "التدريب: استبعاده من تكلفة الآلة وإثباته مصروفًا.", marks: 1 },
      { criterion: "العينات: إثبات المتحصلات وتكلفتها في الربح أو الخسارة دون إجراء مقاصة مع الأصل.", marks: 1 },
      { criterion: "الإهلاك: الجاهزية في أكتوبر وحساب 13,000 ريال، ثم القيمة الدفترية 267,000 ريال.", marks: 2 },
      { criterion: "القيود والعرض: حسابات صحيحة، قيود متوازنة، وعرض متسق مع الحساب.", marks: 1 },
    ],
    journals: journals(["العقارات والآلات والمعدات", "مصروف التدريب", "النقدية: تكاليف الشراء والتدريب",
      "مخزون العينات", "النقدية: تكلفة العينات", "النقدية: بيع العينات", "مبيعات العينات",
      "تكلفة مبيعات العينات", "مخزون العينات", "مصروف الإهلاك", "مجمع الإهلاك"]),
    sources: [{ title: "IAS 16: الاعتراف والتكلفة والإهلاك والإفصاح", href: references.ias16 },
      { title: "IAS 2: تكلفة المخزون عند البيع", href: references.ias2 }, { title: "ACCA: دليل الدراسة وشكل امتحان DipIFR", href: references.acca }],
  },
  en: {
    title: "How to answer in the exam: recognition, cost and depreciation under IAS 16",
    intro: "An original written exercise. Link the rule to the scenario, then show workings, entries and presentation. Marks and timing are practice guidance, not an official ACCA marking scheme.",
    marks, minutes,
    prompt: [
      "A glass-products company purchased a production machine for its factory. Future economic benefits from the machine are probable, and its cost can be measured reliably. Its list price was SAR 250,000, with a confirmed trade discount of SAR 10,000. The company paid non-recoverable import duties of SAR 12,000, delivery of SAR 6,000, installation of SAR 14,000, necessary technical testing to demonstrate readiness of SAR 8,000, and staff training of SAR 7,000.",
      "Before the machine was ready, the company sold conforming samples of its usual products for SAR 5,000 cash. The samples cost SAR 3,000 to produce under IAS 2, separate from the technical testing cost above. All specified costs were paid in cash.",
      "The machine was in the location and condition required for intended operation on 1 October. It was first operated on 1 December. The company uses the cost model and straight-line depreciation over five years with a residual value of SAR 20,000. Its year ends on 31 December. Apportion depreciation by whole months, assume the depreciation charge is recognised in profit or loss, and ignore tax and impairment.",
    ],
    tasks: [
      "Explain recognition, calculate initial cost and explain the treatment of training, sample sale proceeds and sample costs. (5 marks)",
      "Identify when depreciation begins and calculate the year's charge and the carrying amount at 31 December. (2 marks)",
      "Prepare the journal entries and show where the machine, its depreciation, training, and sample proceeds and costs appear in the financial statements. (1 mark)",
    ],
    timing: [{ label: "Read the requirements, identify dates and plan", minutes: 2 }, { label: "Write the rules, workings and entries", minutes: 10 }, { label: "Check figures, presentation and journal balance", minutes: 3 }],
    facts: [
      { fact: "Future benefits are probable and cost can be measured reliably", implication: "Explicitly apply both IAS 16:7 recognition criteria." },
      { fact: "The discount is confirmed and duty is non-recoverable", implication: "Start with the net price and add import duty." },
      { fact: "Technical testing and sample production costs are separate", implication: "Include necessary technical testing in the asset; account for the sample cost and proceeds in profit or loss." },
      { fact: "Ready in October, first operated in December", implication: "Separate the start of depreciation from first operation." },
    ],
    steps: [
      "Use headings that follow the requirements: recognition and cost, depreciation, then entries and presentation.",
      "For each distinct item, state the rule and apply it to the stated fact. Do not stop at ‘capitalise’ or ‘expense’.",
      "Show the cost build-up, annual depreciation, the part-year charge and carrying amount. Write dates and units.",
      "Separate asset and training entries from sample sales and depreciation; conclude with the effect on the financial statements.",
    ],
    traps: [
      { mistake: "Including staff training in the machine cost.", correction: "Preparing staff is not preparing the machine; charge training to the period." },
      { mistake: "Netting the sample proceeds against the machine, or capitalising the sample cost.", correction: "Recognise the proceeds and the cost in profit or loss; keep both separate from technical testing." },
      { mistake: "Starting depreciation in December or calculating a full year.", correction: "Start on 1 October: the period to 31 December is three months." },
      { mistake: "Ignoring the discount or residual value.", correction: "Deduct the trade discount at initial measurement and residual value when computing the depreciable amount, not directly from the carrying amount." },
    ],
    phrases,
    model: [
      { title: "1. Recognition and initial measurement", body: [
        "Recognise the machine as property, plant and equipment because future economic benefits are probable and its cost can be measured reliably (IAS 16:7).",
        "Deduct the trade discount from list price. Add non-recoverable duty and the delivery, installation and technical testing needed to prepare the machine. Exclude training and recognise it as a SAR 7,000 expense (IAS 16:16–17, 19).",
      ], formula: [formulaPrice, formulaCost] },
      { title: "2. Output produced before readiness", body: [
        "Recognise the SAR 5,000 proceeds and SAR 3,000 cost in profit or loss without adjusting the machine's cost. The sample cost was measured under IAS 2 and is separate from technical testing (IAS 16:20A; IAS 2:34).",
      ] },
      { title: "3. Depreciation charge and carrying amount", body: [
        "Stop adding readiness costs when the asset is ready. Start depreciation on 1 October, when the machine was in the location and condition for intended operation, although it was not first used until December (IAS 16:20, 50, 53, 55).",
      ], formula: [formulaDepreciation, formulaQuarter, formulaCarrying] },
      { title: "4. Financial statement presentation", body: [
        "Present the machine in property, plant and equipment at SAR 267,000, comprising cost of SAR 280,000 less accumulated depreciation of SAR 13,000. Show sample sales of SAR 5,000 and related cost of sales of SAR 3,000, training expense of SAR 7,000 and depreciation of SAR 13,000 in profit or loss as specified (IAS 16:20A, 30, 48, 73).",
      ] },
    ],
    rubric: [
      { criterion: "Recognition: apply probability of future benefits and reliable measurement to the machine.", marks: 1 },
      { criterion: "Cost: net price plus duty, then delivery, installation and testing, reaching SAR 280,000.", marks: 2 },
      { criterion: "Training: exclude from machine cost and recognise as expense.", marks: 1 },
      { criterion: "Samples: recognise proceeds and cost in profit or loss without netting against the asset.", marks: 1 },
      { criterion: "Depreciation: October readiness and SAR 13,000 charge, then SAR 267,000 carrying amount.", marks: 2 },
      { criterion: "Entries and presentation: correct accounts, balanced entries, consistent presentation.", marks: 1 },
    ],
    journals: journals(["Property, plant and equipment", "Training expense", "Cash: purchase and training",
      "Sample inventory", "Cash: sample production", "Cash: sale of samples", "Sample sales",
      "Sample cost of sales", "Sample inventory", "Depreciation expense", "Accumulated depreciation"]),
    sources: [{ title: "IAS 16: recognition, cost, depreciation and disclosure", href: references.ias16 },
      { title: "IAS 2: inventory cost on sale", href: references.ias2 }, { title: "ACCA: DipIFR study guide and examination format", href: references.acca }],
  },
} satisfies Record<"ar" | "en", DipIfrWrittenPracticeContent>;

