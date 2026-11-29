export type Bilingual = { en: string; ar: string };
export type CaseTask = { id: string; prompt: Bilingual; explanation: Bilingual } & (
  { kind: "choice"; choices: Bilingual[]; correct: number } |
  { kind: "number"; correct: number; unit: Bilingual; tolerance: number }
);
export type PracticeCase = { id: string; part: "part-1" | "part-2"; title: Bilingual; scenario: Bilingual; tasks: CaseTask[] };
export const CMA_PRACTICE_CASES: PracticeCase[] = [
  {
    id: "p1-budget-01", part: "part-1",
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
    id: "p1-controls-01", part: "part-1",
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
    id:"p2-investment-01",part:"part-2",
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
    id:"p2-decision-01",part:"part-2",
    title:{en:"Product mix under a bottleneck",ar:"مزيج المنتجات في ظل مورد مقيد"},
    scenario:{en:"Product A sells for SAR 80, variable cost SAR 50, and requires 2 machine hours. Product B sells for SAR 65, variable cost SAR 45, and requires 1 machine hour. Available machine hours are 1,000. Demand is limited to 300 units of B and 500 units of A. Fixed costs of SAR 9,000 will not change.",ar:"يباع المنتج أ بسعر 80 ريالًا وتكلفته المتغيرة 50 ريالًا ويحتاج ساعتين آليتين. يباع المنتج ب بسعر 65 ريالًا وتكلفته المتغيرة 45 ريالًا ويحتاج ساعة آلية واحدة. المتاح 1,000 ساعة آلية. الطلب الأقصى 300 وحدة من ب و500 وحدة من أ. التكاليف الثابتة 9,000 ريال لن تتغير."},
    tasks:[
      {id:"rank",kind:"choice",prompt:{en:"Which product should receive scarce machine time first?",ar:"أي منتج يُعطى الأولوية في استخدام الساعات الآلية؟"},choices:[{en:"A, because its unit contribution is higher",ar:"أ لأن مساهمة الوحدة أعلى"},{en:"A, because its selling price is higher",ar:"أ لأن سعره أعلى"},{en:"Both have equal contribution per hour",ar:"كلاهما له هامش مساهمة متساوٍ لكل ساعة"},{en:"B, because its contribution per machine hour is higher",ar:"ب لأن هامش المساهمة لكل ساعة آلية أعلى"}],correct:3,explanation:{en:"A earns 30/2 = 15 per hour; B earns 20/1 = 20 per hour.",ar:"أ يحقق 30÷2=15 للساعة؛ ب يحقق 20÷1=20 للساعة."}},
      {id:"units",kind:"number",prompt:{en:"How many units of A should be produced after satisfying demand for B?",ar:"كم وحدة من أ يجب إنتاجها بعد تلبية الطلب على ب؟"},correct:350,tolerance:0,unit:{en:"units",ar:"وحدة"},explanation:{en:"(1,000 − 300) / 2 = 350 units.",ar:"(1,000 − 300) ÷ 2 = 350 وحدة."}},
      {id:"contribution",kind:"number",prompt:{en:"Calculate total contribution margin at the optimal mix.",ar:"احسب إجمالي هامش المساهمة عند المزيج الأمثل."},correct:16500,tolerance:0,unit:{en:"SAR",ar:"ريال"},explanation:{en:"350 × 30 + 300 × 20 = 16,500.",ar:"350 × 30 + 300 × 20 = 16,500."}},
      {id:"profit",kind:"number",prompt:{en:"Calculate operating profit at that mix.",ar:"احسب الربح التشغيلي عند هذا المزيج."},correct:7500,tolerance:0,unit:{en:"SAR",ar:"ريال"},explanation:{en:"16,500 − 9,000 = 7,500.",ar:"16,500 − 9,000 = 7,500."}}
    ]
  }
];
