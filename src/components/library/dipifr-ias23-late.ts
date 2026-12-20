import type { Ias16StudySheet } from "./dipifr-ias16-sheet-schema";

const b = (ar: string, en: string) => ({ ar, en });
const m = (math: string) => ({ math });
const rule = (title: ReturnType<typeof b>, detail: ReturnType<typeof b>, ref: string) => ({ title, detail, ref });
const compare = (item: ReturnType<typeof b>, treatment: ReturnType<typeof b>, ref: string) => ({ item, treatment, ref });
const j = (ar: string, en: string, debit = 0, credit = 0) => ({ account: b(ar, en), debit, credit });
const agenda = "IAS 23:14, 17–19, 22–25; IFRIC agenda decisions, September 2018: Borrowing Costs on Land; Expenditures on a Qualifying Asset";

export const ias23TimingSheet = {
  id: "ias23-timing-sheet",
  title: b("متى تبدأ الرسملة ومتى تُعلّق أو تتوقف؟", "When does capitalisation start, pause or end?"),
  summary: b("ارسم خطًا زمنيًا قبل أي عملية ضرب: الإنفاق والاقتراض وأنشطة الإعداد، ثم فترات التوقف ولحظة الإتمام.", "Build a timeline before calculating: expenditure, financing and preparation activity, then interruptions and completion."),
  rules: [
    rule(b("١. بدء الرسملة: ثلاثة شروط معًا", "1. Start: three conditions coincide"), b("لا تبدأ الرسملة إلا عندما تتحمل المنشأة نفقات على الأصل، وتتحمل تكاليف اقتراض، وتباشر الأنشطة اللازمة لإعداده. قد تشمل الأنشطة أعمالًا فنية وإدارية جوهرية قبل الإنشاء مثل استصدار التصاريح؛ مجرد الاحتفاظ بأرض دون نشاط تحضيري لا يكفي.", "Start only when the entity incurs expenditure on the asset, incurs borrowing costs, and undertakes necessary preparation activities. Substantial technical and administrative work before construction, such as obtaining permits, can qualify; merely holding land without preparation does not."), "IAS 23:17–19"),
    rule(b("٢. تعليق الرسملة: توقف ممتد", "2. Suspend: extended interruption"), b("تُعلّق الرسملة في فترات التوقف الممتدة للتطوير النشط. لا تُعلق عادة أثناء عمل فني أو إداري جوهري، ولا عند تأخير مؤقت لازم لعملية الإعداد. تحقّق من الوقائع، لا من مدة اعتباطية.", "Suspend during extended periods when active development is interrupted. Do not normally suspend during substantial technical or administrative work, or during a temporary delay that is necessary to preparation. Assess facts rather than imposing an arbitrary time threshold."), "IAS 23:20–21"),
    rule(b("٣. التوقف النهائي: الاكتمال الجوهري", "3. Cease: substantial completion"), b("تتوقف الرسملة عند اكتمال معظم الأنشطة اللازمة جوهريًا؛ الأعمال الإدارية الروتينية أو تعديلات طفيفة لا تؤخر عادة التوقف. إذا أمكن استعمال جزء أثناء استمرار العمل على الأجزاء الأخرى، قيّم توقف الرسملة لذلك الجزء وحده.", "Cease when substantially all preparation activities are complete. Routine administration and minor modifications do not normally defer cessation. If a part can be used while other parts are built, evaluate cessation for that part separately."), "IAS 23:22–25"),
  ],
  flow: [
    b("حدد أول تاريخ تجتمع فيه الشروط الثلاثة.", "Find the first date on which the three conditions coincide."),
    b("ميّز توقف التطوير من التأخير اللازم للإعداد.", "Distinguish an interruption of development from a necessary preparation delay."),
    b("اختبر اكتمال الأصل أو الأجزاء القابلة للاستعمال استقلالًا.", "Assess completion of the asset or independently usable parts."),
  ],
  compare: [
    compare(b("مبانٍ يمكن إشغال كل منها منفردًا", "Buildings each usable independently"), b("تتوقف الرسملة لكل مبنى عند اكتمال أنشطته اللازمة جوهريًا.", "Cease for each building when its necessary preparation is substantially complete."), "IAS 23:24–25"),
    compare(b("منشأة متكاملة تتطلب جميع العمليات", "Integrated facility that needs all processes"), b("لا تفترض توقف الرسملة لكل قطاع مادي؛ انظر هل يمكن استعماله للغرض المقصود استقلالًا.", "Do not assume cessation for each physical section; assess whether it can serve its intended purpose independently."), "IAS 23:24–25"),
  ],
  cases: [{
    title: b("توقف غير لازم مقابل انتظار فني لازم", "Avoidable interruption versus necessary technical wait"),
    prompt: b("قرض مخصص 120,000 ريال بفائدة 12% سنويًا من 1 يناير، دون دخل استثمار مؤقت. الإنفاق وأعمال الإعداد يتحققان أول فبراير؛ التطوير نشط فبراير–أبريل. يتوقف كامل التطوير مايو–يونيو بسبب نزاع ممتد؛ لا عمل فني أو إداري خلاله. يوليو فترة انتظار فني لازم ضمن الإنشاء، وأغسطس استكمال حتى الجاهزية يوم 31 أغسطس. احسب الرسملة والمصروف حتى نهاية أغسطس قبل كشف الحل.", "A SAR 120,000 specific loan at 12% a year starts on 1 January; no temporary investment income. Expenditure and preparation both begin 1 February; active work runs February–April. All development stops in May–June because of an extended dispute; no technical or administrative work is performed. July is a necessary technical waiting period in construction, and August finishes the work by 31 August. Calculate capitalisation and expense through August before revealing the solution."),
    calculation: [
      b("الجدول: يناير مصروف؛ فبراير–أبريل رسملة؛ مايو–يونيو تعليق ومصروف؛ يوليو–أغسطس رسملة. بعد إتمام أغسطس تتوقف الرسملة.", "Timeline: January expense; February–April capitalisation; May–June suspension and expense; July–August capitalisation. Capitalisation ceases at completion in August."),
      m("120,000 × 12% ÷ 12 = 1,200; 5 × 1,200 = 6,000; 3 × 1,200 = 3,600"),
    ],
    journals: [
      j("31 أغسطس — أصل تحت الإنشاء", "31 Aug — construction in progress", 6000),
      j("31 أغسطس — مصروف فوائد", "31 Aug — finance expense", 3600),
      j("31 أغسطس — فوائد مستحقة (قيد ملخص)", "31 Aug — interest payable (summary entry)", 0, 9600),
    ],
    ref: "IAS 23:8, 12, 17–25",
  }],
  takeaways: [
    b("القرض وحده لا يبدأ الرسملة، والهدوء في موقع العمل لا يعلقها تلقائيًا.", "Debt alone does not start capitalisation, and inactivity on site does not automatically suspend it."),
    b("توقف الرسملة حسب IAS 23 ليس نصًا لبدء الإهلاك؛ طبّق اختبار إتاحة الأصل للاستخدام وفق IAS 16:55.", "IAS 23 cessation is not the depreciation rule; apply the IAS 16:55 available-for-use test separately."),
  ],
} satisfies Ias16StudySheet;

export const ias23SpecialCasesSheet = {
  id: "ias23-special-cases-sheet",
  title: b("الأرض والمخزون والاقتراض العام اللاحق", "Land, inventories and later general borrowings"),
  summary: b("افصل ما لا يستوفي تعريف الأصل المؤهل عما يستوفيه لكن IAS 23 لا يفرض تطبيق متطلباته عليه.", "Separate items that fail the qualifying-asset definition from eligible items for which IAS 23 does not require application."),
  rules: [
    rule(b("١. النطاق الاختياري ليس استبعادًا مطلقًا", "1. Optional application is not absolute exclusion"), b("لا يلزم تطبيق IAS 23 على تكاليف اقتراض مرتبطة بأصول مؤهلة مقيسة بالقيمة العادلة، أو بمخزون ينتج بكميات كبيرة وعلى أساس متكرر. أما المخزون المنتج خلال مدة قصيرة، أو الأصل الجاهز عند الاقتناء، فلا يستوفي عادة تعريف الأصل المؤهل أصلًا.", "IAS 23 need not be applied to borrowing costs directly attributable to qualifying assets measured at fair value or inventories manufactured in large quantities on a repetitive basis. Inventory produced in a short period, or an asset ready on acquisition, does not qualify in the first place."), "IAS 23:4–5, 7"),
    rule(b("٢. تقييم الأرض بحسب الغرض المقصود", "2. Assess land against its intended purpose"), b("إذا لم تكن الأرض قابلة للاستخدام المقصود أو البيع المقصود بشكل مستقل عن اكتمال مبنى قيد الإنشاء، يُنظر إلى الأرض والمبنى معًا عند تحديد التوقف النهائي. لا تعمّم ذلك على أرض يمكن استخدامها للغرض المقصود بشكل مستقل. مجرد الاحتفاظ بالأرض دون أنشطة تغيّر حالتها لا يبرر الرسملة.", "If land cannot serve its intended use or sale independently of the building under construction, consider land and building together when assessing cessation. Do not generalise this to land independently usable for its intended purpose. Merely holding land without development activities does not justify capitalisation."), agenda),
    rule(b("٣. نفقات سبقت الاقتراض العام", "3. Expenditure before general borrowings"), b("لا رسملة قبل تحقق جميع شروط بدء الرسملة، بما فيها تكبد تكلفة الاقتراض. بعد ذلك لا تُستبعد النفقات على الأصل تلقائيًا لمجرد تكبدها قبل الاقتراض العام؛ حدّد النفقات التي ينطبق عليها معدل الرسملة وفق الفقرة 14 ووقائع التمويل.", "No capitalisation before all commencement conditions are met, including incurring borrowing costs. After that date, do not automatically exclude expenditure solely because it preceded general borrowing; determine expenditures to which the rate applies under paragraph 14 and the funding facts."), agenda),
  ],
  flow: [
    b("اختبر أولًا هل يتطلب الأصل فترة جوهرية.", "First test whether the asset necessarily takes a substantial period."),
    b("افحص الاستثناء الاختياري والسياسة المطبقة.", "Check any optional exemption and the policy applied."),
    b("للأرض، وثّق الغرض وإمكان الاستخدام المستقل.", "For land, document purpose and independent readiness."),
  ],
  compare: [
    compare(b("مخزون مؤهل يُنتج بكميات كبيرة وبشكل متكرر", "Qualifying inventories made repetitively in large quantities"), b("الفقرة 4(b) لا تُلزم بتطبيق المعيار؛ قرّر السياسة وفق الوقائع ولا تعامل الباب كحظر للرسملة.", "Paragraph 4(b) does not require application; assess the policy and do not treat it as a prohibition on capitalisation."), "IAS 23:4(b)"),
    compare(b("أصل مؤهل مقاس بالقيمة العادلة", "Qualifying asset measured at fair value"), b("قد ينطبق إعفاء الفقرة 4(a)، حتى لو كان الأصل يتطلب فترة جوهرية.", "The paragraph 4(a) exemption may apply even where the asset takes a substantial period."), "IAS 23:4(a), 5"),
  ],
  cases: [{
    title: b("مخزون طويل الإعداد يُنتج تكراريًا", "Long-maturing inventory produced repetitively"),
    prompt: b("دفعة من مخزون يتطلب بالضرورة فترة جوهرية ضمن إنتاج منتظم ومتكرر بكميات كبيرة. سياسة المنشأة هي استخدام إعفاء الفقرة 4(b) لهذه الفئة. في مارس تكبدت فوائد 2,400 ريال مرتبطة بهذه الدفعة. هل تُضاف إلى المخزون وفق هذه السياسة؟", "A batch of inventory necessarily takes a substantial period and is produced on a repetitive basis in large quantities. The entity’s policy applies the paragraph 4(b) exemption to this category. In March it incurs SAR 2,400 of interest relating to the batch. Is it added to inventory under this policy?"),
    calculation: [b("المخزون قد يكون مؤهلًا، لكن السياسة تستخدم الإعفاء؛ تُحمَّل الفوائد على المصروف في هذا المثال.", "The inventory can qualify, but the policy uses the exemption; expense the interest in this example."), m("PPE/inventory addition = 0; finance expense = SAR 2,400")],
    journals: [j("31 مارس — مصروف فوائد", "31 Mar — finance expense", 2400), j("31 مارس — فوائد مستحقة", "31 Mar — interest payable", 0, 2400)],
    ref: "IAS 23:4(b), 5",
  }],
  takeaways: [
    b("قائمة IAS 23 للأصول المحتملة تعتمد على الوقائع، ولا تجعل كل أرض أو كل مخزون مؤهلًا.", "IAS 23’s examples depend on facts; not every plot or inventory item qualifies."),
    b("مرجع قرارات 2018 هو تحديث لجنة التفسيرات لشهر سبتمبر، لا ورقة مداولات أولية.", "Use the Committee’s September 2018 IFRIC Update for the final agenda decisions, not a staff discussion paper."),
  ],
} satisfies Ias16StudySheet;

export const ias23DisclosureSheet = {
  id: "ias23-disclosure-sheet",
  title: b("العرض والإفصاح عن تكاليف الاقتراض", "Presentation and borrowing-cost disclosures"),
  summary: b("صِل بين المبلغ المضاف إلى الأصل، والمصروف في الفترة، والمعدل الذي استُخدم في الرسملة.", "Reconcile the amount included in the asset, the period expense and the rate applied to capitalisation."),
  rules: [
    rule(b("١. افصل الأصل عن مصروف الفترة", "1. Separate asset cost and period expense"), b("ما يُنسب مباشرة إلى أصل مؤهل يُضاف إلى تكلفته، وباقي تكاليف الاقتراض مصروف عند تحملها. لا تترك المبلغ المرسمل ضمن مصروف الفوائد أيضًا.", "Directly attributable qualifying borrowing costs form part of the asset’s cost; other borrowing costs are expensed as incurred. Do not also leave the capitalised amount in finance expense."), "IAS 23:8"),
    rule(b("٢. أفصح عن مبلغ ومعدل", "2. Disclose amount and rate"), b("أفصح عن مبلغ تكاليف الاقتراض المرسملة في الفترة، ومعدل الرسملة المستخدم لتحديد المبلغ المؤهل. فرّق بين المعدل المطبق على النفقات الممولة عمومًا وبين فائدة قرض مخصص دُرست تكلفته الفعلية.", "Disclose the amount capitalised during the period and the capitalisation rate used to determine the eligible amount. Distinguish the rate applied to generally funded expenditure from a specific loan whose actual borrowing costs are assessed."), "IAS 23:12, 14, 26"),
  ],
  flow: [b("طابق سجل الفوائد مع تكلفة الأصل والمصروف.", "Reconcile interest to the asset cost and the expense."), b("استخرج المبلغ المرسمل والمعدل المطبق من ورقة العمل.", "Extract the amount capitalised and the rate used from the working."), b("انقل الرقمين إلى الإفصاح.", "Carry both figures to the disclosure.")],
  compare: [
    compare(b("المبلغ المرسمل", "Amount capitalised"), b("رقم الفترة المحاسبية، لا الرصيد التراكمي في الأصل.", "The reporting-period amount, not the lifetime amount in the asset."), "IAS 23:26(a)"),
    compare(b("معدل الرسملة", "Capitalisation rate"), b("المعدل الذي استُخدم فعليًا في تحديد التكلفة المؤهلة، وليس متوسط فاتورة المصروف.", "The rate actually used to determine eligible cost, not an average of expense invoices."), "IAS 23:26(b)"),
  ],
  cases: [{
    title: b("إفصاح بسقف تكلفة الاقتراض", "Disclosure with an actual-cost cap"),
    prompt: b("بلغت النفقات الزمنية المرجحة المؤهلة 300,000 ريال ومعدل الرسملة الصحيح 8%. إجمالي تكاليف الاقتراض المتحملة المتاحة في الفترة 21,000، ولا توجد مبالغ مرسملة لأصول أخرى. احسب المبلغ والقيد والإفصاح.", "Eligible time-weighted expenditure is SAR 300,000 and the correct capitalisation rate is 8%. Total borrowing costs incurred and available for the period are SAR 21,000, with no capitalisation to other assets. Compute the amount, journal and disclosure."),
    calculation: [m("300,000 × 8% = 24,000; min(24,000, 21,000) = 21,000"), b("الإفصاح: رسملت المنشأة 21,000 ريال في الفترة باستخدام معدل 8%، مع تطبيق سقف تكاليف الاقتراض المتحملة.", "Disclosure: the entity capitalised SAR 21,000 during the period using a rate of 8%, subject to the actual-cost cap.")],
    journals: [j("نهاية الفترة — أصل تحت الإنشاء", "Period end — construction in progress", 21000), j("نهاية الفترة — فوائد مستحقة", "Period end — interest payable", 0, 21000)],
    ref: "IAS 23:8, 14, 26",
  }],
  takeaways: [b("لا تغيّر المعدل المطبق إلى معدل فعلي محسوب بقسمة التكلفة المقيدة على النفقات بعد تطبيق السقف.", "Do not replace the applied rate with a back-solved rate after applying the cap.")],
} satisfies Ias16StudySheet;

export const ias23CapstoneSheet = {
  id: "ias23-capstone-sheet",
  title: b("حالة شاملة: الاقتراض المخصص والعام", "Capstone: specific and general borrowings"),
  summary: b("اربط جدول النفقات بمصدري التمويل، واختبر السقف، وافصل الرسملة عن المصروف والإفصاح دون ازدواج.", "Tie expenditure dates to separate financing pools, test the cap, and reconcile the asset, expense and disclosures without double counting."),
  rules: [
    rule(b("١. احسب الجزء المخصص منفصلًا", "1. Compute specific borrowing separately"), b("ابدأ بتكاليف القرض المخصص الفعلية خلال الفترة المؤهلة، ثم اطرح دخل الاستثمار المؤقت لهذه الأموال.", "Start with actual specific borrowing costs for the eligible period, then deduct income from temporarily investing those funds."), "IAS 23:12–13"),
    rule(b("٢. احسب الجزء العام على نفقات منفصلة", "2. Apply the general rate to separate expenditure"), b("استخدم المتوسط المرجح لتكاليف الاقتراض العام القائم، بعد استبعاد الاقتراض المخصص بحسب الفقرة 14. طبّق المعدل على النفقات العامة المؤهلة فقط؛ اخفض النفقات بدفعات التقدم والمنح المرتبطة بها، ولا تكرر النفقات المغطاة بالتمويل المخصص.", "Use the weighted average on outstanding general borrowings, excluding specific borrowings as required by paragraph 14. Apply it only to eligible generally funded expenditure; reduce expenditure by relevant progress payments and grants, and do not count specifically funded spending again."), "IAS 23:14, 18"),
    rule(b("٣. أثبت القيد وراجع السقف", "3. Post and test the cap"), b("تحقق من عدم تجاوز تكاليف الاقتراض المتحملة خلال الفترة. طابق الفرق المتبقي مع مصروف التمويل، ولا تخصم دخل الاستثمار مرتين من المصروف عند المصالحة.", "Ensure capitalisation does not exceed borrowing costs incurred in the period. Reconcile the remainder to finance expense without deducting investment income twice."), "IAS 23:8, 12, 14, 26"),
  ],
  flow: [
    b("جدول النفقات وصافي الدفعات حسب التاريخ.", "Date each expenditure and reduction."),
    b("افصل بين التمويل العام والمخصص.", "Separate financing pools."),
    b("راجع السقف والقيد والإفصاح بعد جمع النتائج.", "Check the cap, journal and disclosures after combining results."),
  ],
  compare: [
    compare(b("مخصص", "Specific"), b("تكلفة فعلية ناقص دخل الاستثمار المؤقت لنفس الأموال.", "Actual cost less temporary investment income on those funds."), "IAS 23:12–13"),
    compare(b("عام", "General"), b("معدل مرجّح × نفقات مؤهلة مرجّحة بالوقت، ضمن السقف.", "Weighted rate × time-weighted eligible expenditure, within the cap."), "IAS 23:14, 18"),
  ],
  cases: [{
    title: b("مصنع قيد الإنشاء على مدار سنة", "A plant under construction throughout the year"),
    prompt: b("في 1 يناير اجتمعت الشروط الثلاثة؛ التطوير نشط طوال السنة ولم يكتمل بنهايتها. قرض مخصص 400,000 ريال بنسبة 8% طوال السنة، صرفنا منه 300,000 في 1 يناير و100,000 في 1 يوليو. استُثمرت الشريحة الثانية مؤقتًا وحققت 3,000 نقدًا فعليًا. القروض العامة: 300,000 بنسبة 6% و200,000 بنسبة 9% طوال السنة. من التمويل العام صُرف 200,000 في 1 يناير و120,000 في 1 يوليو، مع منحة مرتبطة بالأصل 20,000 مستلمة يوم 1 يوليو. لا أصول مؤهلة أخرى ولا دفعات تقدم. احسب الرسملة والمصروف، وأعد قيود الفوائد والدخل فقط والإفصاح.", "The three conditions are met on 1 January; active construction continues all year and is incomplete at year end. A specific SAR 400,000 loan carries 8% for the full year; 300,000 is spent on 1 January and 100,000 on 1 July. The second tranche was temporarily invested and yielded actual cash income of 3,000. General loans outstanding all year: 300,000 at 6% and 200,000 at 9%. General-funded spending: 200,000 on 1 January and 120,000 on 1 July, with a related 20,000 asset grant received 1 July. No other qualifying assets or progress payments. Compute capitalisation and expense, prepare interest and income entries only, and draft the disclosure."),
    calculation: [
      b("المخصص: اطرح دخل الاستثمار من الفوائد الفعلية. العام: اطرح المنحة من نفقات يوليو، ثم ارجح نصف سنة. لا تدرج الإنفاق المخصص في قاعدة التمويل العام.", "Specific: deduct temporary investment income from actual interest. General: subtract the grant from July expenditure, then weight half a year. Exclude specifically funded expenditure from the general pool."),
      m("400,000 × 8% − 3,000 = 29,000"),
      m("(300,000 × 6% + 200,000 × 9%) ÷ 500,000 = 7.2%"),
      m("200,000 + (120,000 − 20,000) × 6/12 = 250,000"),
      m("250,000 × 7.2% = 18,000; 29,000 + 18,000 = 47,000"),
      b("إجمالي تكاليف الاقتراض الفعلية 68,000 ريال ولا يتجاوزها المبلغ المرسمل. في عرض هذه القيود يبقى مصروف فوائد إجمالي 21,000، يقابله دخل استثمار 3,000؛ الأثر الصافي مصروف 18,000. الإفصاح: 47,000 مرسملة، ومعدل 7.2% على نفقات التمويل العام؛ والمخصص على أساس التكلفة الفعلية بعد الدخل المؤقت.", "Total actual borrowing costs are SAR 68,000; capitalisation stays below the cap. Under these entries, gross finance expense remaining is 21,000 and separate investment income is 3,000: net expense 18,000. Disclose 47,000 capitalised and the rate of 7.2% applied to generally funded expenditure; specific borrowing used actual cost less temporary income."),
      m("32,000 + 36,000 = 68,000; 68,000 − 47,000 − 3,000 = 18,000"),
    ],
    journals: [
      j("31 ديسمبر — 1. مصروف الفوائد الإجمالي", "31 Dec — 1. Gross interest expense", 68000),
      j("31 ديسمبر — 1. فوائد مستحقة", "31 Dec — 1. Interest payable", 0, 68000),
      j("1 يوليو — 2. النقدية", "1 Jul — 2. Cash", 3000),
      j("1 يوليو — 2. دخل الاستثمار المؤقت", "1 Jul — 2. Temporary investment income", 0, 3000),
      j("31 ديسمبر — 3. أصل تحت الإنشاء", "31 Dec — 3. Construction in progress", 47000),
      j("31 ديسمبر — 3. إعادة تصنيف من مصروف الفوائد", "31 Dec — 3. Reclassify from interest expense", 0, 47000),
    ],
    ref: "IAS 23:8, 12–14, 17–19, 26",
  }],
  takeaways: [
    b("لا تخلط قاعدة النفقات العامة مع الجزء الممول من الاقتراض المخصص.", "Do not mix the generally funded expenditure base with specifically funded expenditure."),
    b("أظهر مصالحة صافي مصروف الفترة حتى لا تخصم دخل الاستثمار مرتين.", "Reconcile net period expense to avoid counting investment income twice."),
  ],
} satisfies Ias16StudySheet;
