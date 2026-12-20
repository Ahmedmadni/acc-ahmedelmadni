import type { DipIfrWrittenPracticeContent } from "./DipIfrWrittenPractice";

const sources = [
  { ar: "نص IAS 23 وموارده الرسمية", en: "Official IAS 23 and supporting material", href: "https://www.ifrs.org/issued-standards/list-of-standards/ias-23-borrowing-costs/" },
  { ar: "دليل DipIFR لدورة ديسمبر 2026 ويونيو 2027", en: "DipIFR guide for December 2026 and June 2027", href: "https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf#page=4" },
];
const phrases = [
  { ar: "الأصل مؤهل لأن تجهيزه للاستخدام المقصود يتطلب بالضرورة فترة زمنية طويلة.", en: "This is a qualifying asset because preparing it for its intended use necessarily takes a substantial period of time." },
  { ar: "بدأت الرسملة في التاريخ الذي اجتمعت فيه الشروط الثلاثة.", en: "Capitalisation began on the date the three conditions were first met together." },
  { ar: "تُعلّق الرسملة أثناء التوقف الممتد عن التطوير الفعلي، وتُستأنف عند استئنافه.", en: "Capitalisation is suspended during an extended interruption of active development and resumes when active development restarts." },
  { ar: "يُخصم دخل الاستثمار المؤقت من تكاليف الاقتراض المخصص المؤهلة للرسملة.", en: "Temporary investment income is deducted from eligible specific borrowing costs." },
];
const en: DipIfrWrittenPracticeContent = {
  title: "How to answer in the exam: specific borrowing",
  intro: "Set a 15-minute timer and write your answer before opening the model. This is an original written exercise, not a past ACCA question.",
  minutes: 15,
  marks: 8,
  prompt: [
    "On 1 January, an entity draws SAR 600,000 solely to construct a facility that necessarily takes a substantial time to prepare for use. The annual simple interest rate is 8%. The principal remains outstanding and all interest accrues unpaid through 31 December. Apportion interest by whole months.",
    "First qualifying expenditure and necessary preparation start on 1 February. Active development stops throughout May and June after a budget dispute. The interruption is extended and unnecessary for preparation, and no substantial technical or administrative work takes place. Work resumes on 1 July. Substantially all necessary work is complete and the facility is available for use at the end of 31 October. Actual operations start on 1 December.",
    "Temporary investment of part of the specific borrowing earns SAR 2,000 in cash during February only. There is no other borrowing. The reporting date is 31 December.",
  ],
  tasks: [
    "Explain why the facility qualifies and identify when capitalisation begins, is suspended, resumes and ceases. (4 marks)",
    "Using separate workings, calculate the amount capitalised and the interest expense for the year. (2 marks)",
    "Show the aggregated borrowing-cost entries, explain the presentation and give the IAS 23 disclosure. (2 marks)",
  ],
  timing: [
    { label: "Read the requirements and identify the dates and type of borrowing.", minutes: 2 },
    { label: "Explain the dates first, then write the workings, entries and disclosure.", minutes: 10 },
    { label: "Reconcile all 12 months and check that the entries balance.", minutes: 3 },
  ],
  steps: [
    "State the rule, point to the relevant fact, then give a consequence or date.",
    "Draw a timeline. Count months only after explaining which periods qualify.",
    "Separate gross interest, temporary investment income and net capitalisation.",
    "Translate your workings into journals; finish by distinguishing recognition from disclosure.",
  ],
  facts: [
    { fact: "600,000 drawn solely for the facility; 8% simple interest", implication: "Specific borrowing: compute actual interest. There is no weighted rate on a general pool." },
    { fact: "Expenditure and necessary work begin on 1 February", implication: "The three commencement tests first coincide then, not on 1 January." },
    { fact: "Unnecessary full stoppage in May and June", implication: "Suspend capitalisation; restart on 1 July." },
    { fact: "Available for use at the end of 31 October; opens on 1 December", implication: "Last eligible day is 31 October; neither November nor December is eligible." },
    { fact: "Temporary investment income of 2,000 during February", implication: "Deduct from eligible specific borrowing costs, not from interest payable." },
  ],
  traps: [
    { mistake: "Starting at drawdown or stopping at first actual use.", correction: "Start when all three conditions coexist; cease when substantially all necessary preparation is complete." },
    { mistake: "Capitalising throughout the May–June interruption.", correction: "It is an extended, unnecessary pause with no substantial work; expense those months." },
    { mistake: "Subtracting 2,000 from interest payable or applying a general-pool rate.", correction: "Recognise the full accrued liability and deduct the investment income from the specific amount eligible for capitalisation." },
  ],
  phrases,
  model: [
    { title: "Qualification and dates (IAS 23:5, 17, 20–22)", body: ["The facility qualifies because making it ready necessarily takes a substantial period. Interest starts in January, but qualifying expenditure and necessary activities begin on 1 February, so capitalisation starts then. Suspend for May and June: this is an extended interruption of active development, with no substantial technical or administrative work or necessary temporary delay. Resume on 1 July. Cease at the end of 31 October when the preparation is substantially complete, not when operations begin."] },
    { title: "Measure the eligible amount (IAS 23:8, 12–13)", body: ["The eligible months are February–April and July–October (seven months). The five other months — January, May, June, November and December — are expensed. Deduct the temporary investment income from the eligible gross interest on the specific borrowing."], formula: ["600,000 × 8% = 48,000", "48,000 ÷ 12 = 4,000", "7 × 4,000 = 28,000", "28,000 − 2,000 = 26,000", "5 × 4,000 = 20,000"] },
    { title: "Entries, presentation and disclosure (IAS 23:8, 12, 26)", body: ["The entries below recognise interest of SAR 48,000 accrued and unpaid, and record the separate cash receipt that reduces capitalised cost. The facility’s cost includes SAR 26,000 and profit or loss includes SAR 20,000 of interest expense. At the reporting date, the SAR 600,000 principal and SAR 48,000 accrued interest remain liabilities. Disclose SAR 26,000 capitalised and identify the 8% contractual rate used for this specific borrowing; no weighted general-borrowing capitalisation rate was applied. IAS 23:26 requires disclosure of the capitalisation rate used to determine eligible borrowing costs."] },
  ],
  rubric: [
    { criterion: "Present the qualification rule and apply it to the facility.", marks: 1 },
    { criterion: "Justify the 1 February commencement with all three conditions.", marks: 1 },
    { criterion: "Identify the May–June suspension and 1 July resumption, with the reason.", marks: 1 },
    { criterion: "Identify cessation at the end of 31 October and distinguish actual use.", marks: 1 },
    { criterion: "Reconcile the monthly interest, eligible period and SAR 20,000 expense.", marks: 1 },
    { criterion: "Deduct SAR 2,000 investment income from SAR 28,000 to reach SAR 26,000.", marks: 1 },
    { criterion: "Show balanced journals and distinguish the asset cost from the expense.", marks: 1 },
    { criterion: "Give the disclosure amount and identify the rate basis.", marks: 1 },
  ],
  journals: [
    { account: "Facility cost (1: gross eligible interest)", debit: "28,000" },
    { account: "Interest expense (1)", debit: "20,000" },
    { account: "Interest payable (1)", credit: "48,000" },
    { account: "Cash (2: receipt of investment income)", debit: "2,000" },
    { account: "Facility cost (2: reduction in capitalised interest)", credit: "2,000" },
  ],
  sources: sources.map(source => ({ title: source.en, href: source.href })),
};

const ar: DipIfrWrittenPracticeContent = {
  title: "كيف تجاوب في الامتحان: الاقتراض المخصص",
  intro: "اضبط مؤقتًا على 15 دقيقة واكتب إجابتك قبل كشف النموذج. هذا تدريب كتابي أصلي، وليس سؤالًا سابقًا من ACCA.",
  minutes: 15,
  marks: 8,
  prompt: [
    "في 1 يناير، سحبت منشأة 600,000 ريال خصيصًا لإنشاء مرفق يتطلب تجهيزه للاستخدام بالضرورة فترة زمنية طويلة. معدل الفائدة السنوي البسيط 8%. بقي أصل الدين قائمًا واستُحقت الفائدة دون سداد حتى 31 ديسمبر. وزّع الفائدة على أساس الأشهر الكاملة.",
    "بدأ الإنفاق المؤهل وأنشطة التجهيز اللازمة في 1 فبراير. توقف العمل الفعلي طوال مايو ويونيو بسبب خلاف في الميزانية. كان التوقف ممتدًا وغير لازم للتجهيز، ولم تُجرَ أعمال فنية أو إدارية جوهرية. استؤنف العمل في 1 يوليو. اكتملت الأنشطة اللازمة جوهريًا وأصبح المرفق متاحًا للاستخدام بنهاية 31 أكتوبر. بدأ التشغيل الفعلي في 1 ديسمبر.",
    "حقق الاستثمار المؤقت لجزء من متحصلات الاقتراض المخصص دخلًا نقديًا قدره 2,000 ريال في فبراير فقط. لا يوجد اقتراض آخر، وتاريخ التقرير 31 ديسمبر.",
  ],
  tasks: [
    "فسّر لماذا يُعد المرفق أصلًا مؤهلًا، وحدد بداية الرسملة وتعليقها واستئنافها وتوقفها. (4 درجات)",
    "احسب في خطوات مستقلة المبلغ المُرسمل ومصروف الفائدة للسنة. (درجتان)",
    "اعرض القيود المجمّعة لتكاليف الاقتراض، ووضّح العرض وما يُفصح عنه وفق IAS 23. (درجتان)",
  ],
  timing: [
    { label: "اقرأ المطلوب واستخرج التواريخ ونوع الاقتراض.", minutes: 2 },
    { label: "فسّر التواريخ أولًا، ثم اكتب خطوات الحساب والقيود والإفصاح.", minutes: 10 },
    { label: "راجع مجموع الأشهر الاثني عشر وتوازن القيود.", minutes: 3 },
  ],
  steps: [
    "اذكر القاعدة، اربطها بالواقعة، ثم حدّد النتيجة أو التاريخ.",
    "ارسم خطًا زمنيًا، ولا تعدّ الأشهر قبل تحديد الفترات المؤهلة وشرحها.",
    "افصل إجمالي الفائدة عن دخل الاستثمار المؤقت وصافي المبلغ المُرسمل.",
    "حوّل ناتج الحساب إلى قيود، واختم بالتمييز بين الاعتراف والإفصاح.",
  ],
  facts: [
    { fact: "سحب 600,000 للمرفق وحده، بفائدة بسيطة 8%", implication: "اقتراض مخصص: استخدم الفائدة المتكبدة فعليًا على هذا الاقتراض، دون معدل مرجح لمجمّع عام." },
    { fact: "بدء الإنفاق والتجهيز اللازم في 1 فبراير", implication: "تجتمع شروط البداية الثلاثة أول مرة في هذا التاريخ، لا في 1 يناير." },
    { fact: "توقف كامل غير لازم في مايو ويونيو", implication: "علّق الرسملة ثم استأنفها في 1 يوليو." },
    { fact: "جاهز بنهاية 31 أكتوبر، والتشغيل الفعلي في 1 ديسمبر", implication: "آخر يوم مؤهل هو 31 أكتوبر؛ نوفمبر وديسمبر غير مؤهلين." },
    { fact: "دخل استثمار مؤقت قدره 2,000 في فبراير", implication: "اخصمه من تكلفة الاقتراض المخصص المؤهلة، لا من الفائدة المستحقة." },
  ],
  traps: [
    { mistake: "البدء في تاريخ السحب أو التوقف عند أول استخدام فعلي.", correction: "ابدأ عند اجتماع الشروط الثلاثة، وتوقف عند اكتمال أنشطة التجهيز اللازمة جوهريًا." },
    { mistake: "استمرار الرسملة طوال توقف مايو ويونيو.", correction: "التوقف ممتد وغير لازم ولا توجد أعمال جوهرية؛ حمّل فائدة هذين الشهرين كمصروف." },
    { mistake: "خصم 2,000 من الفائدة المستحقة أو تطبيق معدل مجمّع عام.", correction: "أثبت الاستحقاق كاملًا واخصم دخل الاستثمار من المبلغ المؤهل للرسملة على الاقتراض المخصص." },
  ],
  phrases,
  model: [
    { title: "التأهل والتواريخ (IAS 23:5, 17, 20–22)", body: ["المرفق أصل مؤهل لأن تجهيزه يستغرق فترة زمنية طويلة بالضرورة. بدأت الفائدة في يناير، لكن الإنفاق المؤهل وأنشطة التجهيز اللازمة بدآ في 1 فبراير، فتبدأ الرسملة حينها. تُعلّق طوال مايو ويونيو بسبب التوقف الممتد عن التطوير الفعلي، دون أعمال فنية أو إدارية جوهرية، ودون تأخير مؤقت لازم للتجهيز. تستأنف في 1 يوليو، وتتوقف بنهاية 31 أكتوبر عند اكتمال العمل اللازم جوهريًا، لا عند بدء التشغيل."] },
    { title: "قياس المبلغ المؤهل (IAS 23:8, 12–13)", body: ["الأشهر المؤهلة هي فبراير إلى أبريل ويوليو إلى أكتوبر، أي سبعة أشهر. تُحمّل الأشهر الخمسة الأخرى كمصروف: يناير ومايو ويونيو ونوفمبر وديسمبر. يُخصم دخل الاستثمار المؤقت من إجمالي الفائدة المؤهلة على الاقتراض المخصص."], formula: ["600,000 × 8% = 48,000", "48,000 ÷ 12 = 4,000", "7 × 4,000 = 28,000", "28,000 − 2,000 = 26,000", "5 × 4,000 = 20,000"] },
    { title: "القيود والعرض والإفصاح (IAS 23:8, 12, 26)", body: ["تثبت القيود أدناه 48,000 ريال فائدة مستحقة غير مسددة، وتثبت التحصيل النقدي المنفصل الذي يخفض المبلغ المرسمل. تتضمن تكلفة المرفق 26,000 ريال، ويتضمن الربح أو الخسارة مصروف فائدة 20,000 ريال. في تاريخ التقرير، يظل أصل الدين 600,000 ريال والفائدة المستحقة 48,000 ريال ضمن الالتزامات. أفصح عن رسملة 26,000 ريال وعن أساس المعدل: المعدل التعاقدي المستخدم لهذا الاقتراض المخصص 8%، ولم يطبق معدل رسملة مرجح لاقتراض عام. تتطلب الفقرة 26 الإفصاح عن معدل الرسملة المستخدم لتحديد التكلفة المؤهلة."] },
  ],
  rubric: [
    { criterion: "اذكر قاعدة التأهل وطبّقها على المرفق.", marks: 1 },
    { criterion: "برّر البدء في 1 فبراير باجتماع الشروط الثلاثة.", marks: 1 },
    { criterion: "حدّد تعليق مايو ويونيو والاستئناف في 1 يوليو مع السبب.", marks: 1 },
    { criterion: "حدّد التوقف بنهاية 31 أكتوبر وميّزه عن التشغيل الفعلي.", marks: 1 },
    { criterion: "طابق الفائدة الشهرية والفترة المؤهلة ومصروف الفائدة البالغ 20,000 ريال.", marks: 1 },
    { criterion: "اخصم دخل الاستثمار 2,000 من 28,000 لتصل إلى 26,000.", marks: 1 },
    { criterion: "اعرض القيود متوازنة وميّز تكلفة الأصل عن المصروف.", marks: 1 },
    { criterion: "اذكر مبلغ الإفصاح وحدّد أساس المعدل المستخدم.", marks: 1 },
  ],
  journals: [
    { account: "تكلفة المرفق (1: إجمالي الفائدة المؤهلة)", debit: "28,000" },
    { account: "مصروف الفائدة (1)", debit: "20,000" },
    { account: "الفائدة المستحقة (1)", credit: "48,000" },
    { account: "النقدية (2: تحصيل دخل الاستثمار)", debit: "2,000" },
    { account: "تكلفة المرفق (2: خفض الفائدة المرسملة)", credit: "2,000" },
  ],
  sources: sources.map(source => ({ title: source.ar, href: source.href })),
};

export const ias23WrittenPractice = { ar, en };
