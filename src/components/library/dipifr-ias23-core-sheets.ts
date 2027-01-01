import type { Ias16StudySheet } from "./dipifr-ias16-sheet-schema";

const b = (ar: string, en: string) => ({ ar, en });
const m = (math: string) => ({ math });
const r = (title: ReturnType<typeof b>, detail: ReturnType<typeof b>, ref: string) => ({ title, detail, ref });
const c = (item: ReturnType<typeof b>, treatment: ReturnType<typeof b>, ref: string) => ({ item, treatment, ref });
const j = (ar: string, en: string, debit: number, credit: number) => ({ account: b(ar, en), debit, credit });

export const ias23ScopeSheet = {
  id: "ias23-scope-qualifying-asset",
  title: b("النطاق والأصل المؤهل", "Scope and qualifying assets"),
  summary: b("تدخل تكاليف الاقتراض المباشرة في تكلفة الأصل المؤهل؛ وتُحمّل التكاليف الأخرى مصروفًا.", "Directly attributable borrowing costs form part of the qualifying asset’s cost; other borrowing costs are expensed."),
  rules: [
    r(b("حدد الأصل قبل التمويل", "Identify the asset before the financing"), b("لابد من فترة زمنية جوهرية ليصبح الأصل جاهزًا لاستخدامه المقصود أو للبيع. لا مدة رقمية موحّدة. التمويل لا يؤهّل أصلًا جاهزًا عند الشراء أو مخزونًا سريع الإنتاج.", "An asset must necessarily take a substantial period to get ready for intended use or sale. There is no universal numerical cutoff. Borrowing does not make an asset already ready at acquisition or short-cycle inventory qualify."), "IAS 23:5, 7–8"),
    r(b("استبعاد إلزام التطبيق في حالتين", "Two cases where application is not required"), b("لا يلزم تطبيق المعيار على التكاليف المباشرة لأصل مؤهل مقاس بالقيمة العادلة، أو لمخزون يُنتج بكميات كبيرة وبصورة متكررة. لا يَعالج المعيار تكلفة حقوق الملكية، بما فيها رأس المال الممتاز غير المصنف التزامًا.", "Application is not required for directly attributable costs of a qualifying asset measured at fair value or inventories produced in large quantities on a repetitive basis. The Standard does not address the cost of equity, including preferred capital not classified as a liability."), "IAS 23:2–4"),
    r(b("تحقق من الإسناد والمنافع والقياس", "Check attribution, benefits and measurement"), b("الاختبار: هل كانت التكلفة ستُتجنب لولا الإنفاق على الأصل المؤهل؟ رسملها عند توقع منافع اقتصادية مستقبلية وإمكان قياسها بموثوقية. قد تتطلب الخزينة المركزية حكمًا مهنيًا.", "Ask whether the cost would have been avoided without the qualifying-asset expenditure. Capitalise eligible costs when future economic benefits are probable and the cost is reliably measurable. Centralised treasury may require judgement."), "IAS 23:8–11"),
  ],
  flow: [b("حدّد الأصل وفترة الإعداد اللازمة.", "Identify the asset and its necessary preparation period."), b("افحص استثناءات التطبيق وأنواع التمويل.", "Check application exceptions and financing type."), b("افصل التكاليف المباشرة المؤهلة عن المصروف.", "Separate eligible directly attributable costs from expense.")],
  compare: [
    c(b("تكاليف اقتراض محتملة", "Potential borrowing costs"), b("فائدة بطريقة الفائدة الفعلية، وفائدة التزامات الإيجار، وفروق صرف بقدر ما تُعد تعديلًا لتكلفة الفائدة فقط.", "Effective-interest expense, interest on lease liabilities, and exchange differences only to the extent regarded as an adjustment to interest costs."), "IAS 23:6; IFRS 9; IFRS 16"),
    c(b("ليس أصلًا مؤهلًا بمجرد التمويل", "Funding alone does not qualify an asset"), b("الأصل الجاهز عند اقتنائه والأصول المالية ليست أصولًا مؤهلة.", "Assets ready when acquired and financial assets are not qualifying assets."), "IAS 23:7"),
  ],
  cases: [{
    title: b("مصنع تحت الإنشاء وآلة مشتراة جاهزة", "Factory under construction and a ready-to-use machine"),
    prompt: b("أول ستة أشهر من إنشاء مصنع يلزمه 18 شهرًا. استوفت شروط الرسملة طوال الفترة، ولا توقف أو دخل استثمار. اقتراض مخصص للمصنع 1,200,000 ريال بتكلفة 5%، واقتراض منفصل 250,000 بتكلفة 8% لآلة جاهزة عند الشراء لا تُستخدم لإنشاء أصل آخر. كلا الرصيدين ثابتان للفترة. الفائدة غير مدفوعة، ولا تُبحث قيود أصل الاقتراض.", "First six months of an 18-month factory build. All commencement conditions are met throughout; no suspension or investment income. Specific factory borrowing is SAR 1,200,000 at 5%, with separate borrowing of 250,000 at 8% for a machine ready at purchase and not used to create another asset. Both balances are constant. Interest is unpaid; ignore principal entries."),
    calculation: [b("المصنع مؤهل وتُرسمل تكلفته المباشرة؛ تكلفة تمويل الآلة الجاهزة مصروف.", "The factory qualifies and its directly attributable cost is capitalised; financing the ready machine is expensed."), m("1,200,000 × 5% × 6/12 = 30,000"), m("250,000 × 8% × 6/12 = 10,000")],
    journals: [j("مصنع تحت الإنشاء", "Factory construction in progress", 30000, 0), j("مصروف اقتراض — الآلة الجاهزة", "Borrowing expense—ready machine", 10000, 0), j("فوائد مستحقة", "Interest payable", 0, 40000)],
    ref: "IAS 23:5, 7–8, 10, 12, 17",
  }],
  takeaways: [b("ابدأ من الأصل والنشاط، لا من اسم القرض.", "Start with the asset and activity, not the loan label."), b("التكلفة المؤهلة لا تشمل كل فائدة تتحملها المنشأة.", "Eligibility does not extend to all interest an entity incurs.")],
} as const satisfies Ias16StudySheet;

export const ias23SpecificBorrowingSheet = {
  id: "ias23-specific-borrowing",
  title: b("الاقتراض المخصص", "Specific borrowing"),
  summary: b("في الفترة المؤهلة، احسب التكلفة الفعلية للاقتراض المخصص واطرح دخل الاستثمار المؤقت الناتج من تلك الأموال.", "For the eligible period, take actual specific borrowing costs less temporary investment income earned on those funds."),
  rules: [
    r(b("طابق التمويل مع الأصل", "Match financing to the asset"), b("الاقتراض لإعداد أصل مؤهل بعينه يُحسب وفق تكلفته الفعلية خلال الفترة المؤهلة، لا بمعدل متوسط الاقتراض العام.", "Borrowing to prepare a particular qualifying asset uses its actual eligible borrowing costs, not the general weighted-average rate."), "IAS 23:10, 12"),
    r(b("اطرح الدخل المرتبط فقط", "Deduct related income only"), b("اطرح دخل استثمار الأموال المخصصة مؤقتًا بانتظار استخدامها. لا تخلط دخل ودائع أخرى في الحساب ولا تدخل فترات غير مؤهلة.", "Deduct temporary return on the specific funds pending use. Do not mix in unrelated deposit income or ineligible periods."), "IAS 23:12–13, 17, 20–22"),
    r(b("احتفظ بتسوية يمكن تدقيقها", "Keep an auditable reconciliation"), b("فرّق بين الفائدة المتكبدة، ودخل الاستثمار، والمبلغ الداخل في الأصل. توضيح الأثر الصافي لا يعني المقاصة في عرض القوائم.", "Distinguish interest incurred, investment income and the amount added to the asset. Explaining the net effect does not prescribe offsetting financial statement presentation."), "IAS 23:12–13"),
  ],
  flow: [b("حدد رصيد التمويل والفترة المؤهلة.", "Establish borrowing amount and eligible period."), b("احسب الفائدة الفعلية وتحقق من مصدر الدخل المؤقت.", "Calculate actual interest and verify the source of temporary income."), b("اطرح الدخل المرتبط من التكلفة المؤهلة.", "Deduct related income from eligible costs.")],
  compare: [
    c(b("دخل الأموال المخصصة نفسها", "Income on the same specific funds"), b("يخفض المبلغ المرسمل في المثال.", "Reduces the amount capitalised in the example."), "IAS 23:12–13"),
    c(b("دخل استثمار منفصل", "Unrelated investment income"), b("لا يُخصم من تكلفة هذا الاقتراض لمجرد حدوثه في الفترة نفسها.", "Is not deducted from these borrowing costs simply because it arose in the same period."), "IAS 23:12–13"),
  ],
  cases: [{
    title: b("عائد مؤقت أثناء إعداد أصل مؤهل", "Temporary return while preparing a qualifying asset"),
    prompt: b("اقتراض مخصص 900,000 ريال بتكلفة 8% سنويًا. منذ أول يوم حدث إنفاق من التمويل، وتُحمّلت تكلفته وبدأ الإعداد. مضت أربعة أشهر مؤهلة كاملة بلا توقف. تحقق دخل نقدي 2,000 من استثمار جزء غير مستخدم مؤقتًا من هذه الأموال خلال الفترة، وليس من مصدر آخر. الفائدة غير مدفوعة.", "Specific borrowing SAR 900,000 at 8% annually. Expenditure using the funds, borrowing costs and preparation all started on day one. Four complete eligible months elapsed without interruption. Cash income of 2,000 arose from temporarily investing unused proceeds of this borrowing during the period, not from another source. Interest is unpaid."),
    calculation: [m("900,000 × 8% × 4/12 = 24,000"), m("24,000 − 2,000 = 22,000"), b("القيود أدناه تعرض تكلفة الاقتراض والدخل المؤقت أولًا، ثم تسوية 22,000 إلى الأصل دون فرض مقاصة في عرض القوائم.", "Entries below show borrowing costs and temporary income first, then reclassify 22,000 to the asset without prescribing offset presentation.")],
    journals: [j("تكاليف اقتراض", "Borrowing costs", 24000, 0), j("فوائد مستحقة", "Interest payable", 0, 24000), j("نقدية", "Cash", 2000, 0), j("دخل استثمار مؤقت", "Temporary investment income", 0, 2000), j("أصل تحت الإنشاء", "Construction in progress", 22000, 0), j("تكاليف اقتراض — تسوية الرسملة", "Borrowing costs—capitalisation adjustment", 0, 22000)],
    ref: "IAS 23:12–13, 17",
  }],
  takeaways: [b("التخصيص يتبع العلاقة بالأصل لا توقيت الحصول على النقد وحده.", "Specific attribution follows the link to the asset, not the date cash was obtained alone."), b("لا تستخدم المتوسط المرجّح بدل تكلفة الاقتراض المخصص.", "Do not replace actual specific cost with a weighted-average rate.")],
} as const satisfies Ias16StudySheet;

export const ias23GeneralBorrowingSheet = {
  id: "ias23-general-borrowing",
  title: b("الاقتراض العام ومعدل الرسملة", "General borrowing and capitalisation rate"),
  summary: b("طبّق المعدل المرجّح للاقتراض العام المنطبق على النفقات المؤهلة بعد التخفيضات واختبر سقف التكاليف المتكبدة.", "Apply the applicable general borrowing weighted rate to adjusted eligible expenditure, then check the incurred-cost ceiling."),
  rules: [
    r(b("حدد التجميعة بالزمن", "Determine the pool over time"), b("احسب المعدل المرجّح على الاقتراض القائم في الفترة. استبعد الاقتراض المخصص لأصل مؤهل إلى اكتمال أنشطة إعداده اللازمة جوهريًا، ثم أدخل رصيده الباقي في التجميعة العامة المنطبقة. لا تحسب التكلفة نفسها مرتين؛ قد يلزم حكم بشأن التجميعة على مستوى المجموعة أو الشركة.", "Weight the borrowings outstanding during the period. Exclude specific borrowing for a qualifying asset until substantially all necessary preparation is complete; then include remaining balances in the applicable general pool. Avoid double counting; assess whether group or entity borrowing is appropriate."), "IAS 23:14–15"),
    r(b("حدد النفقات المؤهلة الصافية", "Establish net eligible expenditure"), b("احتسب المدفوعات النقدية، ونقل أصول أخرى، أو تحمّل التزامات بفائدة. اطرح دفعات التقدم والمنح المستلمة المتعلقة بالأصل؛ وقد تكون القيمة الدفترية المتوسطة تقريبًا معقولًا لأساس التطبيق.", "Include cash payments, transfers of other assets or assumption of interest-bearing liabilities. Deduct related progress receipts and grants; average carrying amount may reasonably approximate the expenditure base."), "IAS 23:14, 18; IAS 20"),
    r(b("اختبر السقف والمبلغ القابل للاسترداد", "Check the ceiling and recoverable amount"), b("إجمالي الرسملة للفترة لا يتجاوز تكاليف الاقتراض المتكبدة فيها. إذا تجاوزت تكلفة الأصل أو تكلفته النهائية المتوقعة المبلغ القابل للاسترداد أو صافي القيمة القابلة للتحقق، راجع التخفيض بالمعيار الآخر المنطبق؛ هذا فحص منفصل.", "Total capitalisation in the period cannot exceed borrowing costs incurred. If carrying amount or expected final cost exceeds recoverable amount or net realisable value, assess write-down under the other applicable standard; this is a separate test."), "IAS 23:14, 16; IAS 2; IAS 36"),
  ],
  flow: [b("زن التكاليف بالأرصدة والفترات المنطبقة.", "Weight borrowing costs by applicable balances and periods."), b("طبّق المعدل على النفقات المؤهلة الصافية.", "Apply the rate to net eligible expenditure."), b("اختر المبلغ المسموح بعد السقف.", "Apply the ceiling to determine the permitted amount.")],
  compare: [
    c(b("التجميعة", "The pool"), b("المعدل = تكاليف الاقتراض العام للفترة ÷ الأرصدة المرجّحة؛ وحّد الأساس الزمني بين البسط والمقام والنفقات.", "Rate = general borrowing costs for the period divided by weighted balances; use a consistent time basis for rate and expenditure."), "IAS 23:14"),
    c(b("الحد الأعلى", "Maximum amount"), b("المعدل × النفقات نتيجة أولية؛ المبلغ المرسمل لا يتجاوز تكلفة الاقتراض المتكبدة في الفترة.", "Rate × expenditure yields a preliminary amount; capitalisation cannot exceed costs incurred in the period."), "IAS 23:14"),
  ],
  cases: [{
    title: b("معدل مرجّح ومنحة تخفّض النفقات", "Weighted rate and a grant reducing expenditure"),
    prompt: b("خلال ستة أشهر مؤهلة، تموّل تجميعة عامة مشروع إنشاء. رصيد أول 2,000,000 ريال بتكلفة 6% سنويًا والثاني 1,000,000 بتكلفة 9%؛ ثابتان. يوجد تمويل مخصص لمشروع مؤهل آخر لا يزال قيد الإعداد، فلا يدخل هنا. نفقات المشروع 900,000 ومنحة مستلمة مرتبطة 150,000 في بداية الفترة، ولا دفعات تقدم مستلمة. المطلوب قيود فائدة التجميعة فقط؛ لا تعالج المنحة أو المشروع الآخر في القيد.", "A general pool funds construction during six eligible months. Balances throughout: SAR 2,000,000 at 6% annually and 1,000,000 at 9%. Specific borrowing for a separate qualifying asset still being prepared is excluded. Project expenditure of 900,000 and related grant receipts of 150,000 occur at the beginning of the period; no progress payments received. Record only general-pool interest; grant and other project entries are outside scope."),
    calculation: [m("(2,000,000 × 6% + 1,000,000 × 9%) ÷ 3,000,000 = 7%"), m("900,000 − 150,000 = 750,000"), m("750,000 × 7% × 6/12 = 26,250"), m("210,000 × 6/12 − 26,250 = 78,750"), b("التكلفة المتكبدة للتجميعة في الستة أشهر 105,000؛ السقف لا يخفض المبلغ المحسوب.", "Interest incurred by the general pool for six months is 105,000; the ceiling does not reduce the calculated amount.")],
    journals: [j("أصل تحت الإنشاء", "Construction in progress", 26250, 0), j("مصروف اقتراض — الجزء المتبقي", "Borrowing expense—remaining charge", 78750, 0), j("فوائد مستحقة", "Interest payable", 0, 105000)],
    ref: "IAS 23:14–15, 18",
  }, {
    title: b("اختبار سقف يغيّر النتيجة فعلًا", "A ceiling that changes the amount"),
    prompt: b("من أول السنة، نفقات صافية مؤهلة قائمة قدرها 1,500,000 ريال لأصل غير جاهز. موّلتها الخزينة المركزية من نقد متاح واقتراض عام قائم 1,000,000 بتكلفة 10%، وهو الاقتراض الوحيد والثابت طوال السنة. الشروط محققة طوال السنة، والتكلفة المباشرة المؤهلة قبل السقف قابلة للإسناد لهذا الأصل. لا تمويل مخصص أو تكاليف أو دخل آخر.", "At year opening, qualifying net expenditure of SAR 1,500,000 is outstanding on an asset not yet ready. Central treasury financed it from available cash and general borrowing of 1,000,000 costing 10%, the only borrowing and outstanding all year. Conditions are met throughout, and eligible directly attributable costs before the ceiling relate to this asset. No specific borrowing, other borrowing costs or income."),
    calculation: [m("1,500,000 × 10% = 150,000"), m("1,000,000 × 10% = 100,000"), m("min(150,000, 100,000) = 100,000"), b("الفرق 50,000 نتيجة نظرية غير متكبدة، وليس مصروفًا إضافيًا.", "The 50,000 difference is a theoretical amount never incurred, not an additional expense.")],
    journals: [j("أصل تحت الإنشاء", "Construction in progress", 100000, 0), j("فوائد مستحقة", "Interest payable", 0, 100000)],
    ref: "IAS 23:10, 14, 18",
  }],
  takeaways: [b("لا تُضف تمويلًا مخصصًا لأصل آخر ما زال قيد الإعداد إلى معدل العام.", "Do not add specific funds for another asset still being prepared to the general rate."), b("فرق السقف ليس تكلفة حقيقية إلا إذا كانت المنشأة قد تكبدتها.", "A theoretical excess above the ceiling is not a cost actually incurred.")],
} as const satisfies Ias16StudySheet;

export const ias23CoreSheets = [ias23ScopeSheet, ias23SpecificBorrowingSheet, ias23GeneralBorrowingSheet] as const;
