import type { CmaDomain } from "@/data/cma-topics";

export type Bilingual = { en: string; ar: string };
export type CaseTask = { id: string; prompt: Bilingual; explanation: Bilingual } & (
  { kind: "choice"; choices: Bilingual[]; correct: number } |
  { kind: "number"; correct: number; unit: Bilingual; tolerance: number } |
  { kind: "multiple"; choices: Bilingual[]; correct: number[] } |
  { kind: "match"; rows: Bilingual[]; choices: Bilingual[]; correct: number[] } |
  { kind: "table"; rows: { label: Bilingual; unit: Bilingual; correct: number; tolerance: number }[] }
);
export type PracticeCase = { id: string; domain: CmaDomain; part: "part-1" | "part-2"; title: Bilingual; scenario: Bilingual; tasks: CaseTask[] };
const bi = (en: string, ar: string): Bilingual => ({ en, ar });
const num = (id: string, prompt: Bilingual, correct: number, unit: Bilingual, explanation: Bilingual, tolerance = 0): CaseTask => ({ id, kind: "number", prompt, correct, unit, explanation, tolerance });
const mc = (id: string, prompt: Bilingual, choices: Bilingual[], correct: number, explanation: Bilingual): CaseTask => ({ id, kind: "choice", prompt, choices, correct, explanation });
const sar = bi("SAR", "ريال");
const pct = bi("%", "%");
const ratio = bi("times", "مرة");

export const CMA_PRACTICE_CASES: PracticeCase[] = [
  {
    id: "p1-budget-01", domain: "planning-budgeting", part: "part-1",
    title: { en: "Production and materials planning", ar: "تخطيط الإنتاج والمواد" },
    scenario: { en: "A manufacturer expects to sell 8,000 units in June. Beginning finished goods are 700 units and desired ending finished goods are 1,100 units. Each finished unit requires 3 kg of material. Beginning material inventory is 2,000 kg; desired ending material inventory is 2,600 kg. The purchase price is SAR 4/kg. Actual material used for the planned output was 25,600 kg at the standard price.", ar: "تتوقع شركة صناعية بيع 8,000 وحدة في يونيو. مخزون الإنتاج التام أول المدة 700 وحدة والمخزون المستهدف آخر المدة 1,100 وحدة. تحتاج كل وحدة إلى 3 كجم من المواد. مخزون المواد أول المدة 2,000 كجم والمستهدف آخر المدة 2,600 كجم. سعر الشراء 4 ريالات/كجم. بلغ الاستخدام الفعلي للمواد للإنتاج المخطط 25,600 كجم بالسعر المعياري." },
    tasks: [
      { id: "production", kind: "number", prompt: { en: "Calculate planned production.", ar: "احسب الإنتاج المخطط." }, correct: 8400, tolerance: 0, unit: { en: "units", ar: "وحدة" }, explanation: { en: "8,000 + 1,100 − 700 = 8,400 units.", ar: "8,000 + 1,100 − 700 = 8,400 وحدة." } },
      { id: "purchase", kind: "number", prompt: { en: "Calculate the material purchase budget in SAR.", ar: "احسب موازنة مشتريات المواد بالريال." }, correct: 103200, tolerance: 0, unit: { en: "SAR", ar: "ريال" }, explanation: { en: "(8,400 × 3 + 2,600 − 2,000) × 4 = SAR 103,200.", ar: "(8,400 × 3 + 2,600 − 2,000) × 4 = 103,200 ريال." } },
      { id: "variance", kind: "choice", prompt: { en: "What is the material quantity variance?", ar: "ما انحراف كمية المواد؟" }, choices: [{en:"SAR 1,600 unfavorable",ar:"1,600 ريال غير ملائم"},{en:"SAR 1,600 favorable",ar:"1,600 ريال ملائم"},{en:"SAR 400 unfavorable",ar:"400 ريال غير ملائم"},{en:"Zero",ar:"صفر"}], correct: 0, explanation: { en: "(25,600 − 25,200) × 4 = SAR 1,600 unfavorable.", ar: "(25,600 − 25,200) × 4 = 1,600 ريال غير ملائم." } },
      { id: "control", kind: "choice", prompt: { en: "Which follow-up best investigates the variance?", ar: "ما الإجراء الأنسب للتحقق من الانحراف؟" }, choices: [{en:"Raise all standard prices",ar:"رفع جميع الأسعار المعيارية"},{en:"Investigate scrap, rework and usage records",ar:"فحص الهالك وإعادة التشغيل وسجلات الاستخدام"},{en:"Ignore usage because price equals standard",ar:"تجاهل الاستخدام لأن السعر معياري"},{en:"Reduce the sales forecast automatically",ar:"خفض توقعات المبيعات تلقائيًا"}], correct: 1, explanation: { en: "Quantity variance concerns material consumption, not price.", ar: "انحراف الكمية يتعلق باستهلاك المواد لا سعرها." } },
    ],
  },
  {
    id: "p1-controls-01", domain: "external-reporting", part: "part-1",
    title: { en: "Receivables and financial controls", ar: "الذمم والرقابة المالية" },
    scenario: { en: "Receivables total SAR 500,000: SAR 400,000 current with expected credit losses of 1%, and SAR 100,000 overdue with expected losses of 12%. The existing allowance has a SAR 6,000 credit balance. The same clerk creates customers, posts collections, and approves write-offs.", ar: "إجمالي الذمم 500,000 ريال: 400,000 ريال غير متأخرة بخسائر ائتمانية متوقعة 1%، و100,000 ريال متأخرة بخسائر متوقعة 12%. المخصص الحالي دائن بمبلغ 6,000 ريال. يقوم الموظف نفسه بإنشاء العملاء وتسجيل التحصيل واعتماد الشطب." },
    tasks: [
      {id:"allowance",kind:"number",prompt:{en:"Calculate the required ending allowance.",ar:"احسب المخصص المطلوب آخر الفترة."},correct:16000,tolerance:0,unit:{en:"SAR",ar:"ريال"},explanation:{en:"400,000 × 1% + 100,000 × 12% = 16,000.",ar:"400,000 × 1% + 100,000 × 12% = 16,000."}},
      {id:"expense",kind:"number",prompt:{en:"Calculate the adjusting credit-loss expense.",ar:"احسب مصروف خسائر الائتمان الناتج عن التسوية."},correct:10000,tolerance:0,unit:{en:"SAR",ar:"ريال"},explanation:{en:"16,000 − 6,000 = 10,000.",ar:"16,000 − 6,000 = 10,000."}},
      {id:"net",kind:"number",prompt:{en:"Calculate net receivables after adjustment.",ar:"احسب صافي الذمم بعد التسوية."},correct:484000,tolerance:0,unit:{en:"SAR",ar:"ريال"},explanation:{en:"500,000 − 16,000 = 484,000.",ar:"500,000 − 16,000 = 484,000."}},
      {id:"control",kind:"choice",prompt:{en:"Which control most directly addresses unauthorized write-offs?",ar:"أي رقابة تعالج مباشرة خطر الشطب غير المصرح به؟"},choices:[{en:"Increase customer credit limits",ar:"رفع حدود الائتمان"},{en:"Let the clerk approve small write-offs alone",ar:"السماح للموظف باعتماد الشطب الصغير منفردًا"},{en:"Require independent approval and review of write-offs",ar:"اشتراط اعتماد ومراجعة مستقلين للشطب"},{en:"Disable receivable aging reports",ar:"إيقاف تقارير أعمار الذمم"}],correct:2,explanation:{en:"Independent approval separates authorization from recordkeeping.",ar:"يفصل الاعتماد المستقل سلطة التصريح عن التسجيل."}},
    ],
  },
  {
    id:"p2-investment-01",domain:"investment-decisions",part:"part-2",
    title:{en:"Capital investment decision",ar:"قرار استثمار رأسمالي"},
    scenario:{en:"A project requires an immediate investment of SAR 100,000 and produces after-tax cash inflows of SAR 60,000 at each of the next two year-ends. The discount rate is 10%. Use present value factors 0.9091 and 0.8264. There is no salvage value or working capital investment.",ar:"يتطلب مشروع استثمارًا فوريًا قدره 100,000 ريال ويولد تدفقات نقدية بعد الضريبة قدرها 60,000 ريال بنهاية كل من السنتين المقبلتين. معدل الخصم 10%. استخدم معاملي القيمة الحالية 0.9091 و0.8264. لا توجد قيمة تخريدية أو استثمارات في رأس المال العامل."},
    tasks:[
      {id:"pv",kind:"number",prompt:{en:"Calculate the present value of inflows using the supplied factors.",ar:"احسب القيمة الحالية للتدفقات باستخدام المعاملات المعطاة."},correct:104130,tolerance:0.5,unit:{en:"SAR",ar:"ريال"},explanation:{en:"60,000 × (0.9091 + 0.8264) = 104,130.",ar:"60,000 × (0.9091 + 0.8264) = 104,130."}},
      {id:"npv",kind:"number",prompt:{en:"Calculate NPV using the supplied factors.",ar:"احسب صافي القيمة الحالية باستخدام المعاملات المعطاة."},correct:4130,tolerance:0.5,unit:{en:"SAR",ar:"ريال"},explanation:{en:"104,130 − 100,000 = 4,130.",ar:"104,130 − 100,000 = 4,130."}},
      {id:"payback",kind:"number",prompt:{en:"Calculate simple payback, assuming inflows accrue evenly within each year; round to two decimals.",ar:"احسب فترة الاسترداد البسيطة بافتراض تحقق التدفقات بالتساوي خلال السنة، وقرب إلى منزلتين."},correct:1.67,tolerance:0.005,unit:{en:"years",ar:"سنة"},explanation:{en:"1 + 40,000 / 60,000 = 1.67 years.",ar:"1 + 40,000 / 60,000 = 1.67 سنة."}},
      {id:"decision",kind:"choice",prompt:{en:"What does the NPV rule recommend if assumptions hold and there are no constraints?",ar:"ما توصية قاعدة صافي القيمة الحالية إذا تحققت الافتراضات ولم توجد قيود؟"},choices:[{en:"Reject because payback exceeds one year",ar:"الرفض لأن الاسترداد يتجاوز سنة"},{en:"Accept because NPV is positive",ar:"القبول لأن صافي القيمة الحالية موجب"},{en:"Accept only if initial cost is zero",ar:"القبول فقط إذا كانت التكلفة الأولية صفرًا"},{en:"Reject because discounted inflows are lower than nominal inflows",ar:"الرفض لأن التدفقات المخصومة أقل من الاسمية"}],correct:1,explanation:{en:"Positive NPV indicates value creation relative to the required return under the assumptions.",ar:"تشير القيمة الحالية الصافية الموجبة إلى خلق قيمة مقارنة بالعائد المطلوب وفق الافتراضات."}}
    ]
  },
  {
    id:"p2-decision-01",domain:"decision-analysis",part:"part-2",
    title:{en:"Product mix under a bottleneck",ar:"مزيج المنتجات في ظل مورد مقيد"},
    scenario:{en:"Product A sells for SAR 80, variable cost SAR 50, and requires 2 machine hours. Product B sells for SAR 65, variable cost SAR 45, and requires 1 machine hour. Available machine hours are 1,000. Demand is limited to 300 units of B and 500 units of A. Fixed costs of SAR 9,000 will not change.",ar:"يباع المنتج أ بسعر 80 ريالًا وتكلفته المتغيرة 50 ريالًا ويحتاج ساعتين آليتين. يباع المنتج ب بسعر 65 ريالًا وتكلفته المتغيرة 45 ريالًا ويحتاج ساعة آلية واحدة. المتاح 1,000 ساعة آلية. الطلب الأقصى 300 وحدة من ب و500 وحدة من أ. التكاليف الثابتة 9,000 ريال لن تتغير."},
    tasks:[
      {id:"rank",kind:"choice",prompt:{en:"Which product should receive scarce machine time first?",ar:"أي منتج يُعطى الأولوية في استخدام الساعات الآلية؟"},choices:[{en:"A, because its unit contribution is higher",ar:"أ لأن مساهمة الوحدة أعلى"},{en:"A, because its selling price is higher",ar:"أ لأن سعره أعلى"},{en:"Both have equal contribution per hour",ar:"كلاهما له هامش مساهمة متساوٍ لكل ساعة"},{en:"B, because its contribution per machine hour is higher",ar:"ب لأن هامش المساهمة لكل ساعة آلية أعلى"}],correct:3,explanation:{en:"A earns 30/2 = 15 per hour; B earns 20/1 = 20 per hour.",ar:"أ يحقق 30÷2=15 للساعة؛ ب يحقق 20÷1=20 للساعة."}},
      {id:"units",kind:"number",prompt:{en:"How many units of A should be produced after satisfying demand for B?",ar:"كم وحدة من أ يجب إنتاجها بعد تلبية الطلب على ب؟"},correct:350,tolerance:0,unit:{en:"units",ar:"وحدة"},explanation:{en:"(1,000 − 300) / 2 = 350 units.",ar:"(1,000 − 300) ÷ 2 = 350 وحدة."}},
      {id:"contribution",kind:"number",prompt:{en:"Calculate total contribution margin at the optimal mix.",ar:"احسب إجمالي هامش المساهمة عند المزيج الأمثل."},correct:16500,tolerance:0,unit:{en:"SAR",ar:"ريال"},explanation:{en:"350 × 30 + 300 × 20 = 16,500.",ar:"350 × 30 + 300 × 20 = 16,500."}},
      {id:"profit",kind:"number",prompt:{en:"Calculate operating profit at that mix.",ar:"احسب الربح التشغيلي عند هذا المزيج."},correct:7500,tolerance:0,unit:{en:"SAR",ar:"ريال"},explanation:{en:"16,500 − 9,000 = 7,500.",ar:"16,500 − 9,000 = 7,500."}}
    ]
  },
  {
    id: "p1-performance-01", part: "part-1", domain: "performance-mgmt",
    title: bi("Flexible budget and responsibility", "الموازنة المرنة ومراكز المسؤولية"),
    scenario: bi("A division planned 10,000 units. Standard selling price is SAR 50 and variable cost SAR 30 per unit. Budgeted fixed costs are SAR 120,000. Actual volume was 9,000 units, revenue SAR 468,000, variable costs SAR 279,000, and fixed costs SAR 125,000.", "خطط قسم لإنتاج وبيع 10,000 وحدة. سعر البيع المعياري 50 ريالًا والتكلفة المتغيرة 30 ريالًا للوحدة. التكاليف الثابتة المخططة 120,000 ريال. بلغ حجم المبيعات الفعلي 9,000 وحدة، والإيراد 468,000 ريال، والتكاليف المتغيرة 279,000 ريال، والثابتة 125,000 ريال."),
    tasks: [
      num("flex-profit", bi("Calculate flexible-budget operating profit.", "احسب الربح التشغيلي وفق الموازنة المرنة."), 60000, sar, bi("9,000 × (50 − 30) − 120,000 = 60,000.", "9,000 × (50 − 30) − 120,000 = 60,000.")),
      num("actual-profit", bi("Calculate actual operating profit.", "احسب الربح التشغيلي الفعلي."), 64000, sar, bi("468,000 − 279,000 − 125,000 = 64,000.", "468,000 − 279,000 − 125,000 = 64,000.")),
      num("flex-variance", bi("Calculate actual profit minus flexible-budget profit (positive = favorable).", "احسب الربح الفعلي ناقص ربح الموازنة المرنة (الموجب ملائم)."), 4000, sar, bi("64,000 − 60,000 = 4,000 favorable.", "64,000 − 60,000 = 4,000 ملائم.")),
      mc("evaluation", bi("Which comparison separates volume effects from operating performance?", "أي مقارنة تفصل أثر الحجم عن الأداء التشغيلي؟"), [bi("Actual versus static budget only", "الفعلي مقابل الموازنة الثابتة فقط"), bi("Actual versus flexible budget at actual volume", "الفعلي مقابل الموازنة المرنة عند الحجم الفعلي"), bi("Revenue versus total assets", "الإيراد مقابل إجمالي الأصول"), bi("Actual costs versus last year's revenue", "التكاليف الفعلية مقابل إيراد السنة الماضية")], 1, bi("The flexible budget adjusts planned variable amounts to actual activity.", "تعدل الموازنة المرنة المبالغ المتغيرة المخططة وفق النشاط الفعلي."))
    ]
  },
  {
    id: "p1-cost-01", part: "part-1", domain: "cost-mgmt",
    title: bi("Activity-based costing", "التكاليف على أساس الأنشطة"),
    scenario: bi("Two products share setup costs of SAR 90,000 for 150 setups and inspection costs of SAR 48,000 for 240 inspections. Product X uses 60 setups and 80 inspections, with 2,000 units produced. Direct cost is SAR 45 per X unit.", "يشترك منتجان في تكاليف إعداد قدرها 90,000 ريال مقابل 150 عملية إعداد، وتكاليف فحص 48,000 ريال مقابل 240 عملية فحص. يستخدم المنتج س 60 عملية إعداد و80 عملية فحص ويُنتج منه 2,000 وحدة. التكلفة المباشرة للوحدة 45 ريالًا."),
    tasks: [
      num("setup", bi("Calculate setup cost per setup.", "احسب تكلفة عملية الإعداد الواحدة."), 600, sar, bi("90,000 / 150 = 600.", "90,000 ÷ 150 = 600.")),
      num("inspection", bi("Calculate inspection cost per inspection.", "احسب تكلفة عملية الفحص الواحدة."), 200, sar, bi("48,000 / 240 = 200.", "48,000 ÷ 240 = 200.")),
      num("overhead", bi("Calculate overhead assigned to product X.", "احسب التكاليف غير المباشرة المحملة على المنتج س."), 52000, sar, bi("60 × 600 + 80 × 200 = 52,000.", "60 × 600 + 80 × 200 = 52,000.")),
      num("unit", bi("Calculate total cost per X unit.", "احسب إجمالي تكلفة الوحدة من س."), 71, sar, bi("45 + 52,000 / 2,000 = 71.", "45 + 52,000 ÷ 2,000 = 71."))
    ]
  },
  {
    id: "p1-internal-01", part: "part-1", domain: "internal-controls",
    title: bi("Purchasing controls and audit exceptions", "رقابة المشتريات واستثناءات المراجعة"),
    scenario: bi("An internal auditor tests 200 randomly selected invoices. Twelve lack independent approval and eight lack a receiving report; three have both exceptions. Company policy requires both documents before payment. The same buyer currently creates suppliers and approves invoices.", "اختبر مراجع داخلي 200 فاتورة مختارة عشوائيًا. تفتقد 12 فاتورة اعتمادًا مستقلًا وتفتقد 8 فواتير محضر استلام، منها 3 تفتقد المستندين معًا. تشترط السياسة المستندين قبل السداد. ينشئ مسؤول المشتريات نفسه الموردين ويعتمد الفواتير."),
    tasks: [
      num("exceptions", bi("Count invoices with at least one exception.", "احسب عدد الفواتير التي بها استثناء واحد على الأقل."), 17, bi("invoices","فاتورة"), bi("12 + 8 − 3 = 17 distinct invoices.", "12 + 8 − 3 = 17 فاتورة مختلفة.")),
      num("rate", bi("Calculate the observed exception rate as a percentage (enter 8.5, not 0.085, for 8.5%).", "احسب معدل الاستثناءات الملحوظ كنسبة مئوية (أدخل 8.5 بدلًا من 0.085 لنسبة 8.5%)."), 8.5, pct, bi("17 / 200 × 100 = 8.5%.", "17 ÷ 200 × 100 = 8.5%.")),
      mc("control", bi("Which preventive control addresses the supplier/invoice conflict?", "أي رقابة وقائية تعالج تعارض إنشاء المورد واعتماد الفاتورة؟"), [bi("Increase invoice sampling","زيادة عينة الفواتير"),bi("Review annual profit","مراجعة الربح السنوي"),bi("Separate supplier maintenance from invoice approval","فصل إدارة بيانات الموردين عن اعتماد الفواتير"),bi("Remove receiving reports","إلغاء محاضر الاستلام")], 2, bi("Segregation reduces the opportunity to create and pay fictitious suppliers.", "يخفض الفصل بين المهام فرصة إنشاء موردين وهميين والسداد لهم.")),
      mc("conclusion", bi("What can the observed rate establish by itself?", "ماذا يمكن أن يثبت المعدل الملحوظ بمفرده؟"), [bi("The sample's exception rate, not proof of fraud","معدل الاستثناءات في العينة، لا إثبات الاحتيال"),bi("Exactly 8.5% fraud in the population","احتيال مؤكد بنسبة 8.5% في المجتمع"),bi("Every payment is invalid","كل المدفوعات غير صحيحة"),bi("Controls are fully effective","الرقابة فعالة بالكامل")], 0, bi("Exceptions require follow-up; neither fraud nor exact population rate follows automatically.", "تتطلب الاستثناءات متابعة؛ ولا تثبت تلقائيًا الاحتيال أو المعدل الدقيق للمجتمع."))
    ]
  },
  {
    id: "p1-tech-01", part: "part-1", domain: "technology-analytics",
    title: bi("Data quality and exception analytics", "جودة البيانات وتحليل الاستثناءات"),
    scenario: bi("An ERP export contains 10,000 payment records. Reconciliation finds 120 exact duplicate extra records and 80 records with missing supplier IDs, with no overlap. After excluding both groups for investigation, a rule flags 300 remaining records; review confirms 75 actual exceptions among those flagged.", "يتضمن مستخرج نظام ERP عدد 10,000 سجل دفع. كشف التحقق عن 120 سجلًا إضافيًا مكررًا بالكامل و80 سجلًا دون معرف المورد، دون تداخل. بعد عزل المجموعتين للتحقيق، أشارت قاعدة تحليل إلى 300 سجل من المتبقي؛ وأكدت المراجعة وجود 75 استثناءً فعليًا بين السجلات المشار إليها."),
    tasks: [
      num("usable", bi("How many records remain after exclusion?", "كم سجلًا يتبقى بعد الاستبعاد؟"), 9800, bi("records","سجل"), bi("10,000 − 120 − 80 = 9,800.", "10,000 − 120 − 80 = 9,800.")),
      num("precision", bi("Calculate precision of the rule in percent.", "احسب دقة التنبيهات (Precision) كنسبة مئوية."), 25, pct, bi("75 confirmed / 300 flagged × 100 = 25%.", "75 مؤكدة ÷ 300 تنبيه × 100 = 25%.")),
      num("false-positives", bi("Count flagged records not confirmed as exceptions.", "احسب التنبيهات التي لم تثبت كاستثناءات."), 225, bi("records","سجل"), bi("300 − 75 = 225.", "300 − 75 = 225.")),
      mc("recall", bi("What additional evidence is needed to measure recall?", "ما الدليل الإضافي اللازم لقياس الاستدعاء (Recall)؟"), [bi("Total ERP license cost","إجمالي تكلفة ترخيص النظام"),bi("Average invoice amount","متوسط قيمة الفاتورة"),bi("Number of users","عدد المستخدمين"),bi("Actual exceptions among unflagged records","الاستثناءات الفعلية بين السجلات غير المشار إليها")], 3, bi("Recall needs true positives and false negatives.", "يتطلب الاستدعاء عدد الحالات الإيجابية الصحيحة والحالات الإيجابية التي لم يكتشفها النظام."))
    ]
  },
  {
    id: "p2-analysis-01", part: "part-2", domain: "financial-statement-analysis",
    title: bi("Liquidity and profitability analysis", "تحليل السيولة والربحية"),
    scenario: bi("A company reports cash SAR 40,000, receivables SAR 90,000, inventory SAR 120,000, current liabilities SAR 125,000, revenue SAR 800,000 and net income SAR 64,000. Average assets are SAR 500,000.", "تبلغ النقدية 40,000 ريال والذمم 90,000 ريال والمخزون 120,000 ريال والالتزامات المتداولة 125,000 ريال والإيراد 800,000 ريال وصافي الربح 64,000 ريال. متوسط الأصول 500,000 ريال."),
    tasks: [
      num("current", bi("Calculate the current ratio.", "احسب نسبة التداول."), 2, ratio, bi("(40,000 + 90,000 + 120,000) / 125,000 = 2.", "(40,000 + 90,000 + 120,000) ÷ 125,000 = 2.")),
      num("quick", bi("Calculate the quick ratio.", "احسب نسبة السيولة السريعة."), 1.04, ratio, bi("(40,000 + 90,000) / 125,000 = 1.04.", "(40,000 + 90,000) ÷ 125,000 = 1.04."), .0001),
      num("margin", bi("Calculate net profit margin in percent.", "احسب هامش صافي الربح كنسبة مئوية."), 8, pct, bi("64,000 / 800,000 × 100 = 8%.", "64,000 ÷ 800,000 × 100 = 8%.")),
      num("roa", bi("Calculate return on average assets using net income, in percent.", "احسب العائد على متوسط الأصول باستخدام صافي الربح كنسبة مئوية."), 12.8, pct, bi("64,000 / 500,000 × 100 = 12.8%.", "64,000 ÷ 500,000 × 100 = 12.8%."))
    ]
  },
  {
    id: "p2-finance-01", part: "part-2", domain: "corporate-finance",
    title: bi("Capital structure and financing", "هيكل رأس المال والتمويل"),
    scenario: bi("A firm targets 40% debt and 60% common equity by market value. Pretax debt cost is 8%, equity cost is 12%, and the marginal tax rate is 25%. Assume debt interest is fully deductible and no preferred stock.", "تستهدف منشأة تمويلًا بنسبة 40% ديون و60% حقوق ملكية عادية بالقيم السوقية. تكلفة الدين قبل الضريبة 8% وتكلفة حقوق الملكية 12% ومعدل الضريبة الهامشي 25%. افترض قابلية خصم الفوائد بالكامل وعدم وجود أسهم ممتازة."),
    tasks: [
      num("after-tax", bi("Calculate after-tax debt cost in percent.", "احسب تكلفة الدين بعد الضريبة كنسبة مئوية."), 6, pct, bi("8% × (1 − 25%) = 6%.", "8% × (1 − 25%) = 6%.")),
      num("wacc", bi("Calculate WACC in percent.", "احسب المتوسط المرجح لتكلفة رأس المال كنسبة مئوية."), 9.6, pct, bi("0.40 × 6% + 0.60 × 12% = 9.6%.", "0.40 × 6% + 0.60 × 12% = 9.6%.")),
      num("de", bi("Calculate debt-to-equity ratio in percent; round to two decimals.", "احسب نسبة الدين إلى حقوق الملكية كنسبة مئوية وقرب لمنزلتين."), 66.67, pct, bi("40 / 60 × 100 = 66.67%.", "40 ÷ 60 × 100 = 66.67%."), .0001),
      mc("risk", bi("When is this WACC appropriate as a project discount rate?", "متى يصلح هذا المتوسط معدلًا لخصم تدفقات مشروع؟"), [bi("For any project regardless of risk","لأي مشروع بغض النظر عن المخاطر"),bi("For projects with comparable operating risk and financing assumptions","لمشروعات ذات مخاطر تشغيلية وافتراضات تمويل مماثلة"),bi("Only when debt has no interest","فقط عندما لا يحمل الدين فائدة"),bi("Only for projects with negative cash inflows","فقط للمشروعات ذات التدفقات الداخلة السالبة")], 1, bi("Risk and financing assumptions must align with the discount rate.", "ينبغي اتساق المخاطر وافتراضات التمويل مع معدل الخصم."))
    ]
  },
  {
    id: "p2-risk-01", part: "part-2", domain: "risk-mgmt",
    title: bi("Expected loss and risk response", "الخسارة المتوقعة والاستجابة للمخاطر"),
    scenario: bi("A facility faces a 10% annual probability of a SAR 400,000 disruption loss. A control costs SAR 18,000 annually and reduces probability to 3%, without changing loss severity. Ignore other effects and consider expected monetary loss.", "يواجه مرفق احتمالًا سنويًا 10% لخسارة توقف قدرها 400,000 ريال. تكلف الرقابة 18,000 ريال سنويًا وتخفض الاحتمال إلى 3% دون تغيير شدة الخسارة. تجاهل الآثار الأخرى واعتمد الخسارة النقدية المتوقعة."),
    tasks: [
      num("inherent", bi("Calculate expected annual loss before control.", "احسب الخسارة السنوية المتوقعة قبل الرقابة."), 40000, sar, bi("0.10 × 400,000 = 40,000.", "0.10 × 400,000 = 40,000.")),
      num("residual", bi("Calculate residual expected loss, excluding control cost.", "احسب الخسارة المتوقعة المتبقية دون تكلفة الرقابة."), 12000, sar, bi("0.03 × 400,000 = 12,000.", "0.03 × 400,000 = 12,000.")),
      num("benefit", bi("Calculate net expected annual monetary benefit of the control.", "احسب صافي المنفعة النقدية السنوية المتوقعة للرقابة."), 10000, sar, bi("40,000 − 12,000 − 18,000 = 10,000.", "40,000 − 12,000 − 18,000 = 10,000.")),
      mc("response", bi("What type of risk response is the control?", "ما نوع الاستجابة للمخاطر الذي تمثله الرقابة؟"), [bi("Avoidance","التجنب"),bi("Transfer","النقل"),bi("Mitigation","التخفيف"),bi("Acceptance without treatment","القبول دون معالجة")], 2, bi("It reduces probability rather than avoiding or transferring the exposure.", "تخفض الرقابة الاحتمال بدلًا من تجنب التعرض أو نقله."))
    ]
  },
  {
    id: "p2-ethics-01", part: "part-2", domain: "professional-ethics",
    title: bi("Ethical reporting under pressure", "التقارير الأخلاقية تحت الضغط"),
    scenario: bi("A controller is asked to defer a material expense already incurred to meet a bonus target. The manager making the request is the controller's direct supervisor. A company ethics policy provides an independent reporting channel. No legal disclosure requirement to outsiders has been established.", "طُلب من مراقب مالي تأجيل مصروف جوهري تم تحمله بالفعل لتحقيق مستهدف المكافأة. المدير الذي طلب ذلك هو المشرف المباشر عليه. توفر سياسة الأخلاقيات قناة إبلاغ مستقلة. لم يثبت وجود التزام قانوني بالإفصاح لأطراف خارجية."),
    tasks: [
      mc("recognition", bi("What should the controller do with the incurred expense?", "ماذا ينبغي أن يفعل المراقب بالمصروف المتحمل؟"), [bi("Recognize it in the appropriate period","إثباته في الفترة المناسبة"),bi("Defer it to meet bonus targets","تأجيله لتحقيق مستهدف المكافأة"),bi("Record it only if paid","إثباته فقط عند السداد"),bi("Remove it from the ledger","حذفه من دفتر الأستاذ")], 0, bi("Accrual recognition is not overridden by incentive targets.", "لا تتغلب مستهدفات الحوافز على أساس الاستحقاق.")),
      mc("credibility", bi("Which ethical standard is directly threatened by deliberately misleading reports?", "أي معيار أخلاقي يتعرض مباشرة للتهديد عند إعداد تقارير مضللة عمدًا؟"), [bi("Confidentiality only","السرية فقط"),bi("Credibility","المصداقية"),bi("No ethical standard","لا يوجد معيار أخلاقي"),bi("Confidentiality of customer addresses only","سرية عناوين العملاء فقط")], 1, bi("Credibility requires fair and objective communication of relevant information.", "تتطلب المصداقية توصيل المعلومات ذات الصلة بعدل وموضوعية.")),
      mc("escalation", bi("Which escalation is most appropriate given the supervisor's involvement?", "ما التصعيد الأنسب في ظل تورط المشرف المباشر؟"), [bi("Approve the adjustment silently","اعتماد التسوية بصمت"),bi("Delete supporting documents","حذف المستندات المؤيدة"),bi("Follow the independent ethics channel under company policy","اتباع قناة الأخلاقيات المستقلة وفق سياسة الشركة"),bi("Post confidential records online","نشر المستندات السرية على الإنترنت")], 2, bi("Use established internal escalation when the immediate supervisor is involved.", "اتبع إجراءات التصعيد الداخلي المعتمدة عند تورط المشرف المباشر.")),
      mc("external", bi("Before disclosing confidential information outside the company, what should be established?", "قبل الإفصاح عن معلومات سرية خارج المنشأة، ما الذي ينبغي التحقق منه؟"), [bi("Whether the bonus is large","ما إذا كانت المكافأة كبيرة"),bi("Whether coworkers agree","ما إذا وافق الزملاء"),bi("Whether the reporting period has ended","ما إذا انتهت فترة التقرير"),bi("Applicable legal duties and authorized disclosure channels","الواجبات القانونية السارية وقنوات الإفصاح المصرح بها")], 3, bi("Confidentiality and applicable law must be considered; seek qualified guidance where necessary.", "ينبغي مراعاة السرية والقانون الساري وطلب المشورة المختصة عند الحاجة."))
    ]
  }
];

/** Additional structured tasks are original and use the existing scenario facts. */
const extraTasks: Record<string, CaseTask> = {
  "p1-budget-01": {
    id: "budget-table", kind: "table",
    prompt: bi("Complete the materials budget worksheet. Enter each amount in kg.", "أكمل جدول موازنة المواد. أدخل كل كمية بالكيلوجرام."),
    rows: [
      { label: bi("Materials for planned production", "مواد الإنتاج المخطط"), unit: bi("kg","كجم"), correct: 25200, tolerance: 0 },
      { label: bi("Desired ending materials", "مخزون المواد المستهدف آخر المدة"), unit: bi("kg","كجم"), correct: 2600, tolerance: 0 },
      { label: bi("Beginning materials (positive quantity)", "مخزون المواد أول المدة (كمية موجبة)"), unit: bi("kg","كجم"), correct: 2000, tolerance: 0 },
      { label: bi("Required material purchases", "مشتريات المواد المطلوبة"), unit: bi("kg","كجم"), correct: 25800, tolerance: 0 },
    ],
    explanation: bi("Production uses 8,400 × 3 = 25,200 kg. Purchases = 25,200 + 2,600 − 2,000 = 25,800 kg.", "مواد الإنتاج = 8,400 × 3 = 25,200 كجم. المشتريات = 25,200 + 2,600 − 2,000 = 25,800 كجم.")
  },
  "p1-internal-01": {
    id: "control-match", kind: "match",
    prompt: bi("Match each risk to its most direct control. Use each control once.", "طابق كل خطر مع الرقابة الأكثر مباشرة لمعالجته. استخدم كل رقابة مرة واحدة."),
    rows: [bi("Unauthorized invoice approval","اعتماد فاتورة دون تصريح"),bi("Payment for goods not received","سداد مقابل بضاعة لم تُستلم"),bi("Fictitious supplier creation","إنشاء مورد وهمي")],
    choices: [bi("Independently authorize supplier master changes","اعتماد مستقل لتعديلات بيانات الموردين"),bi("Require a matched receiving report","اشتراط مطابقة محضر الاستلام"),bi("Enforce independent invoice authorization","فرض اعتماد مستقل للفواتير")],
    correct: [2,1,0],
    explanation: bi("Invoice approval addresses authorization; receiving evidence addresses receipt; supplier master approval addresses fictitious vendors.", "اعتماد الفاتورة يعالج التصريح، ومحضر الاستلام يعالج إثبات الاستلام، واعتماد بيانات المورد يعالج المورد الوهمي.")
  },
  "p2-finance-01": {
    id: "wacc-factors", kind: "multiple",
    prompt: bi("Select ALL assumptions needed to use the stated WACC for a project.", "حدد جميع الافتراضات اللازمة لاستخدام المتوسط المرجح المذكور لخصم تدفقات مشروع."),
    choices: [bi("Comparable operating risk","مخاطر تشغيلية مماثلة"),bi("Project must have zero debt","يجب ألا يكون للمشروع أي دين"),bi("Financing assumptions consistent with target weights","افتراضات تمويل متسقة مع الأوزان المستهدفة"),bi("After-tax cash flows consistent with discount rate","تدفقات نقدية بعد الضريبة متسقة مع معدل الخصم"),bi("Guaranteed positive accounting profit every year","ربح محاسبي موجب مضمون سنويًا")],
    correct: [0,2,3],
    explanation: bi("The discount rate must match cash-flow tax treatment, risk and financing assumptions. Zero debt and guaranteed accounting profits are not required.", "ينبغي اتساق معدل الخصم مع المعالجة الضريبية للتدفقات والمخاطر وافتراضات التمويل. لا يُشترط انعدام الدين أو ضمان الربح المحاسبي.")
  }
};
for (const item of CMA_PRACTICE_CASES) {
  if (extraTasks[item.id]) item.tasks.push(extraTasks[item.id]);
}
