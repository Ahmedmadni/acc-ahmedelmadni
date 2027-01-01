import type { Bilingual, MockQuestionSolution } from "../lib/dipifr-mock-types";

const b = (ar: string, en: string): Bilingual => ({ ar, en });
const n = (value: string): Bilingual => b(value, value);
const m = (id: string, marks: number, ar: string, en: string) => ({ id, marks, text: b(ar, en) });
const lesson = (standard: string, slug: string, ar: string, en: string) => ({ standard, href: "/library/standards/" + slug, title: b(ar, en) });
const glossary = { standard: "Glossary", href: "/library/glossary", title: b("فهرس المصطلحات المحاسبية", "Terminology index") };

export const paper05Solutions: MockQuestionSolution[] = [
  {
    questionId: "q1",
    parts: [{
      partId: "q1a",
      show: [
        b("١. صافي الأصول عند الاستحواذ (بالألف يورو) = 1,000 + 1,400 + 300 = 2,700. بالعملة المعروضة = 2,700 × 1.10 = 2,970 ألف دولار.", "1. Acquisition net assets (EUR'000) = 1,000 + 1,400 + 300 = 2,700. In presentation currency: 2,700 × 1.10 = 2,970 USD'000."),
        b("٢. الحصص غير المسيطرة أول المدة = 20% × 2,970 = 594. الشهرة الجزئية = 3,300 − 80% × 2,970 = 924 دولاراً؛ بالعملة الوظيفية للتابعة = 924 ÷ 1.10 = 840 يورو.", "2. Initial NCI = 20% × 2,970 = 594. Partial goodwill = 3,300 − 80% × 2,970 = USD924; in subsidiary functional currency = 924 ÷ 1.10 = EUR840."),
        b("٣. الشهرة في نهاية السنة = 840 × 1.30 = 1,092 دولاراً؛ فرق الترجمة = 1,092 − 924 = 168، للأم فقط لقياس الشهرة الجزئية.", "3. Closing goodwill = 840 × 1.30 = USD1,092; translation difference = 1,092 − 924 = 168, attributable only to the parent under partial goodwill."),
        b("٤. إهلاك فرق القيمة العادلة = 300 ÷ 5 = 60 يورو؛ الفرق الباقي = 240 يورو × 1.30 = 312 دولاراً. ربح التابعة المعدل = 1,850 − 1,400 − 60 = 390 يورو × 1.20 = 468 دولاراً.", "4. Depreciation of fair-value uplift = 300 ÷ 5 = EUR60; remaining uplift = EUR240 × 1.30 = USD312. Adjusted subsidiary profit = 1,850 − 1,400 − 60 = EUR390 × 1.20 = USD468."),
        b("٥. حصة الأم من ربح التابعة = 468 × 80% = 374.4؛ حصة غير المسيطرين = 468 × 20% = 93.6. أرباح المجموعة المحتجزة = 5,000 + 374.4 = 5,374.4.", "5. Parent share of subsidiary profit = 468 × 80% = 374.4; NCI share = 468 × 20% = 93.6. Group retained earnings = 5,000 + 374.4 = 5,374.4."),
        b("٦. صافي الأصول المعدلة في نهاية السنة = (1,000 + 1,850 + 240) × 1.30 = 4,017 دولاراً. فرق ترجمتها = 4,017 − 2,970 − 468 = 579.", "6. Closing adjusted net assets = (1,000 + 1,850 + 240) × 1.30 = USD4,017. Their translation difference = 4,017 − 2,970 − 468 = 579."),
        b("٧. احتياطي ترجمة مالكي الأم = 579 × 80% + 168 = 631.2؛ نصيب غير المسيطرين من ترجمة صافي الأصول = 579 × 20% = 115.8. رصيد غير المسيطرين = 594 + 93.6 + 115.8 = 803.4 (أو 20% × 4,017).", "7. Parent owners' translation reserve = 579 × 80% + 168 = 631.2; NCI share of net asset translation = 579 × 20% = 115.8. Closing NCI = 594 + 93.6 + 115.8 = 803.4 (also 20% × 4,017)."),
        b("٨. يُلغى القرض المتبادل: 500 يورو × 1.30 = 650 دولاراً من الأصل والالتزام. يُبقى مكسب الصرف 500 × (1.30 − 1.10) = 100 المثبت أصلاً في ربح الأم؛ لا يُكرر ولا يُنقل إلى OCI.", "8. Eliminate intragroup loan: EUR500 × 1.30 = USD650 from asset and liability. The USD100 exchange gain, 500 × (1.30 − 1.10), already in the parent's profit is retained; neither duplicate it nor transfer it to OCI."),
        b("٩. الأصول غير المتداولة: PPE = 8,000 + 2,500 × 1.30 + 312 = 11,562؛ الشهرة 1,092؛ الإجمالي 12,654. يلغى الاستثمار 3,300.", "9. Non-current assets: PPE = 8,000 + 2,500 × 1.30 + 312 = 11,562; goodwill 1,092; subtotal 12,654. Eliminate the 3,300 investment."),
        b("١٠. المخزون = 1,900 + 900 × 1.30 = 3,070؛ المدينون = 1,300 + 700 × 1.30 = 2,210؛ النقدية = 850 + 400 × 1.30 = 1,370. مجموع المتداولة 6,650 وإجمالي الأصول 19,304.", "10. Inventories = 1,900 + 900 × 1.30 = 3,070; receivables = 1,300 + 700 × 1.30 = 2,210; cash = 850 + 400 × 1.30 = 1,370. Current assets 6,650 and total assets 19,304."),
        b("١١. حقوق الملكية = 6,000 + 5,374.4 + 631.2 + 803.4 = 12,809. القروض الخارجية = 3,000 + 700 × 1.30 = 3,910؛ الدائنون = 2,000 + 450 × 1.30 = 2,585؛ مجموع الالتزامات 6,495.", "11. Equity = 6,000 + 5,374.4 + 631.2 + 803.4 = 12,809. External borrowings = 3,000 + 700 × 1.30 = 3,910; trade payables = 2,000 + 450 × 1.30 = 2,585; total liabilities 6,495."),
        b("١٢. فحص التوازن = 19,304 − (12,809 + 6,495) = صفر. مجموع فروق الترجمة 747 = 631.2 للأم + 115.8 لغير المسيطرين.", "12. Balance check = 19,304 − (12,809 + 6,495) = nil. Total translation differences 747 = 631.2 parent + 115.8 NCI.")
      ],
      tables: [{
        title: b("المركز المالي المجمع في 31 ديسمبر 20X8 (ألف دولار)", "Consolidated statement of financial position at 31 December 20X8 (USD'000)"),
        headers: [b("البند", "Line item"), b("المبلغ", "Amount")],
        rows: [
          [b("الأصول غير المتداولة", "Non-current assets"), n("")],
          [b("العقارات والآلات والمعدات", "Property, plant and equipment"), n("11,562")],
          [b("الشهرة", "Goodwill"), n("1,092")],
          [b("إجمالي غير المتداولة", "Total non-current assets"), n("12,654")],
          [b("الأصول المتداولة", "Current assets"), n("")],
          [b("المخزون", "Inventories"), n("3,070")],
          [b("المدينون التجاريون", "Trade receivables"), n("2,210")],
          [b("النقدية وما في حكمها", "Cash and cash equivalents"), n("1,370")],
          [b("إجمالي المتداولة", "Total current assets"), n("6,650")],
          [b("إجمالي الأصول", "Total assets"), n("19,304")],
          [b("رأس مال الأم", "Parent's share capital"), n("6,000")],
          [b("الأرباح المحتجزة", "Group retained earnings"), n("5,374.4")],
          [b("احتياطي ترجمة العملات", "Foreign currency translation reserve"), n("631.2")],
          [b("حقوق مالكي الأم", "Equity attributable to owners of parent"), n("12,005.6")],
          [b("الحصص غير المسيطرة", "Non-controlling interests"), n("803.4")],
          [b("إجمالي حقوق الملكية", "Total equity"), n("12,809")],
          [b("القروض غير المتداولة", "Non-current borrowings"), n("3,910")],
          [b("الدائنون التجاريون المتداولون", "Current trade payables"), n("2,585")],
          [b("إجمالي الالتزامات", "Total liabilities"), n("6,495")],
          [b("إجمالي حقوق الملكية والالتزامات", "Total equity and liabilities"), n("19,304")]
        ]
      }],
      explain: [
        b("السيطرة منذ 1 يناير تعني تجميع الأصول والالتزامات بالكامل واحتساب صافي الأصول عند تاريخ السيطرة. قياس الحصص غير المسيطرة بنسبة صافي الأصول يؤدي إلى شهرة جزئية (IFRS 3: 18–19، 32؛ IFRS 10: B86).", "Control from 1 January requires full consolidation and acquisition-date net assets; proportionate NCI measurement leads to partial goodwill (IFRS 3: 18–19, 32; IFRS 10: B86)."),
        b("تترجم أصول والتزامات العملية الأجنبية بسعر الإقفال، ودخلها ومصروفاتها بأسعار المعاملات أو متوسط ملائم؛ ويثبت فرق الترجمة ضمن الدخل الشامل الآخر ويوزع على حقوق المساهمين (IAS 21: 39–41).", "Translate foreign operation assets and liabilities at closing rate, income and expenses at actual or reasonable average rates; recognise translation differences in OCI and attribute them to ownership interests (IAS 21: 39–41)."),
        b("تُعامل الشهرة وتعديلات القيمة العادلة الناتجة عن استحواذ عملية أجنبية كأصول والتزامات بتلك العملية، لذا تترجم بسعر الإقفال (IAS 21: 47). ويُعدَّل الإهلاك وفق IAS 16: 50–55.", "Goodwill and acquisition fair-value adjustments belong to the foreign operation for translation, so closing rates apply (IAS 21: 47). Adjust depreciation under IAS 16: 50–55."),
        b("رغم إلغاء رصيد القرض الداخلي، فإن فرق الصرف الناشئ عن البند النقدي العادي لا يختفي من نتائج المجموعة؛ القرض لا يشكل جزءاً من صافي الاستثمار (IAS 21: 15، 28، 32، 45).", "Although the intragroup loan balance is eliminated, its ordinary monetary exchange difference remains in group results; it is not part of the net investment (IAS 21: 15, 28, 32, 45)."),
        b("رأس مال الأم وحده يظهر في حقوق الملكية، والحصص غير المسيطرة منفصلة؛ صنف القروض الخارجية غير متداولة والتجارية متداولة (IFRS 10: 22؛ IFRS 18: 96، 99–103).", "Only parent share capital appears, with NCI shown separately; external borrowings are non-current and trade balances current (IFRS 10: 22; IFRS 18: 96, 99–103).")
      ],
      marking: [
        m("q1a-01",2,"صافي الأصول عند السيطرة 2,700 و2,970.", "Acquisition net assets 2,700 and 2,970."),
        m("q1a-02",2,"الحصص غير المسيطرة الأولية 594 والشهرة 924.", "Initial NCI 594 and goodwill 924."),
        m("q1a-03",2,"الشهرة باليورو 840، بالإقفال 1,092 وفرق 168.", "Goodwill EUR840, closing 1,092 and difference 168."),
        m("q1a-04",2,"الإهلاك 60 والفرق المتبقي 312 دولاراً.", "Depreciation 60 and closing uplift USD312."),
        m("q1a-05",2,"ربح التابعة المعدل 390 يورو ثم 468 دولاراً.", "Adjusted subsidiary profit EUR390 then USD468."),
        m("q1a-06",2,"حصة الأم 374.4 والأرباح المحتجزة 5,374.4.", "Parent profit share 374.4 and retained earnings 5,374.4."),
        m("q1a-07",2,"صافي الأصول المترجم 4,017 وفرق الترجمة 579.", "Translated net assets 4,017 and translation difference 579."),
        m("q1a-08",2,"احتياطي ترجمة الأم 631.2 ونصيب الآخرين 115.8.", "Parent translation reserve 631.2 and NCI share 115.8."),
        m("q1a-09",1,"الحصص غير المسيطرة النهائية 803.4.", "Closing non-controlling interest 803.4."),
        m("q1a-10",2,"إلغاء القرض 650 وإبقاء مكسب الصرف 100 دون تكرار.", "Eliminate loan 650 and retain exchange gain 100 without duplication."),
        m("q1a-11",1,"العقارات والآلات والمعدات 11,562 وإلغاء الاستثمار.", "PPE 11,562 and eliminate investment."),
        m("q1a-12",2,"المخزون 3,070 والمدينون 2,210 والنقدية 1,370.", "Inventory 3,070, receivables 2,210 and cash 1,370."),
        m("q1a-13",1,"القروض الخارجية 3,910 والدائنون 2,585.", "External borrowings 3,910 and trade payables 2,585."),
        m("q1a-14",2,"عرض متوازن بإجمالي أصول 19,304 وحقوق والتزامات بمثله.", "Balanced presentation with total assets 19,304 and equal equity and liabilities.")
      ],
      traps: [
        b("لا تترجم الشهرة بسعر الاستحواذ في نهاية السنة ولا تثبت شهرة لغير المسيطرين في طريقة الحصة النسبية.", "Do not leave goodwill translated at the acquisition rate or assign goodwill to proportionate-share NCI."),
        b("لا تستخدم متوسط السعر لترجمة أرصدة نهاية السنة، ولا تحسب أرباح المجموعة من ربح التابعة الكامل بلا توزيع.", "Do not use average rate for closing balances or give the parent the subsidiary's entire profit."),
        b("إلغاء القرض لا يعني إلغاء مكسب الصرف العادي المثبت في ربح الأم.", "Eliminating the loan does not eliminate the ordinary exchange gain in parent's profit.")
      ]
    }],
    links: [
      lesson("IFRS 3","ifrs-3","تجميع الأعمال","Business combinations"),
      lesson("IFRS 10","ifrs-10","القوائم المالية المجمعة","Consolidated financial statements"),
      lesson("IAS 21","ias-21","آثار التغيرات في أسعار صرف العملات الأجنبية","Effects of changes in foreign exchange rates"),
      lesson("IAS 16","ias-16","العقارات والآلات والمعدات","Property, plant and equipment"),
      lesson("IFRS 18","ifrs-18","عرض القوائم المالية والإفصاح فيها","Presentation and disclosure"), glossary
    ]
  },
  {
    questionId: "q2",
    parts: [
      {
        partId: "q2a",
        show: [
          b("١. نسبة الحق المحتفظ به = القيمة الحالية لدفعات الإيجار 480 ÷ القيمة العادلة 1,200 = 40%؛ الحق المنقول 60%.", "1. Retained proportion = present value 480 ÷ fair value 1,200 = 40%; rights transferred 60%."),
          b("٢. أصل حق الاستخدام = 800 × 40% = 320. ربح الحقوق المنقولة = (1,200 − 800) × 60% = 240. التزام الإيجار الأولي 480.", "2. Right-of-use asset = 800 × 40% = 320. Transferred-rights gain = (1,200 − 800) × 60% = 240. Initial lease liability 480."),
          b("٣. القيد في 1 يناير: من حـ/النقدية 1,200 ومن حـ/أصل حق الاستخدام 320؛ إلى حـ/المستودع 800 وإلى حـ/التزام الإيجار 480 وإلى حـ/ربح البيع 240. الطرفان 1,520.", "3. January entry: Dr cash 1,200, Dr right-of-use asset 320; Cr warehouse 800, Cr lease liability 480, Cr gain 240. Both sides 1,520."),
          b("٤. إهلاك حق الاستخدام = 320 ÷ 5 = 64؛ رصيده 256. الفائدة = 480 × 6% = 28.8؛ الالتزام الختامي = 480 + 28.8 − 113.950 = 394.850.", "4. Depreciation = 320 ÷ 5 = 64; closing ROU asset 256. Interest = 480 × 6% = 28.8; closing liability = 480 + 28.8 − 113.950 = 394.850."),
          b("٥. القيود اللاحقة: من مصروف الإهلاك 64 إلى الإهلاك المتراكم 64؛ من تكلفة التمويل 28.8 إلى التزام الإيجار 28.8؛ من الالتزام 113.950 إلى النقدية 113.950.", "5. Subsequent entries: Dr depreciation 64 Cr accumulated depreciation 64; Dr finance cost 28.8 Cr lease liability 28.8; Dr lease liability 113.950 Cr cash 113.950."),
          b("٦. صافي أثر العملية في الربح قبل الضريبة = 240 − 64 − 28.8 = 147.2. أثر المسودة = 400 − 113.950 = 286.050؛ التخفيض اللازم في الربح 138.850.", "6. Net effect on profit before tax = 240 − 64 − 28.8 = 147.2. Draft effect = 400 − 113.950 = 286.050; reduce profit by 138.850.")
        ],
        explain: [
          b("التصرف يستوفي شروط بيع IFRS 15؛ لذلك يطبق البائع المستأجر IFRS 16: 98–100. حق الاستخدام يعكس نسبة القيمة الدفترية السابقة المتعلقة بالحقوق التي يحتفظ بها، وليس القيمة الحالية وحدها.", "The transfer satisfies IFRS 15 sale criteria, so the seller-lessee applies IFRS 16: 98–100. The ROU asset reflects the proportion of the previous carrying amount relating to retained rights, not the rental PV alone."),
          b("لا يثبت ربح عن الحقوق المحتفظ بها. لا توجد تسوية لشروط خارج السوق لأن المقابل والدفعات سوقية (IFRS 16: 101). لو لم ينتقل التحكم لأثبت الأصل واستلم تمويلاً بدلاً من البيع (IFRS 16: 103).", "Recognise no gain on retained rights. No off-market adjustment is needed (IFRS 16: 101). Had control not transferred, retain the asset and recognise financing rather than a sale (IFRS 16: 103)."),
          b("بعد البدء يطبق الإهلاك والفائدة وسداد الالتزام، مع مراعاة ألا ينشأ ربح عن حق الاستخدام المحتفظ به (IFRS 16: 29–38، 102A). الإهلاك لخمس سنوات لأن الملكية لا تنتقل.", "After commencement apply depreciation, interest and liability settlement, without recognising a gain relating to retained rights (IFRS 16: 29–38, 102A). Depreciate over five years as ownership does not transfer.")
        ],
        marking: [
          m("q2a-1",1,"إثبات استيفاء البيع وذكر أساس المعالجة.", "Establish sale eligibility and accounting basis."),
          m("q2a-2",2,"احتساب نسبة 40% وأصل حق الاستخدام 320.", "Calculate 40% proportion and ROU asset 320."),
          m("q2a-3",2,"الربح 240 والتزام 480 مع القيد المتوازن.", "Gain 240 and liability 480 with balanced entry."),
          m("q2a-4",2,"الإهلاك 64 وأصل حق الاستخدام النهائي 256.", "Depreciation 64 and closing ROU asset 256."),
          m("q2a-5",2,"الفائدة 28.8 والالتزام النهائي 394.850.", "Interest 28.8 and closing liability 394.850."),
          m("q2a-6",1,"الأثر الصحيح 147.2 وعدم الاعتراف بالربح المحتفظ به.", "Correct net effect 147.2 and no gain for retained rights.")
        ],
        traps: [
          b("لا تسجل كامل الربح 400؛ الحق المحتفظ به لا يخلق ربحاً عند البيع.", "Do not recognise the entire 400 gain; retained rights create no sale gain."),
          b("لا تخصم الدفعة كلها كمصروف؛ فرّق بين خفض الالتزام والفائدة والإهلاك.", "Do not expense the full rental; distinguish liability settlement, interest and depreciation.")
        ]
      },
      {
        partId: "q2b",
        show: [
          b("١. فترة الرسملة: مارس–يونيو 4 أشهر ثم سبتمبر–نوفمبر 3 أشهر؛ المجموع 7 أشهر. يناير وفبراير قبل تحقق الشروط، يوليو وأغسطس توقف غير طبيعي، ديسمبر بعد الجاهزية.", "1. Capitalization period: March–June four months, then September–November three months; total seven. January–February precede conditions, July–August are abnormal suspension, December follows readiness."),
          b("٢. الفائدة السنوية على الاقتراض المخصص = 1,000 × 8% = 80. الفائدة المؤهلة = 80 × 7/12 = 46.667. اطرح دخل الاستثمار المؤقت المؤهل 5 لتصل إلى 41.667.", "2. Annual specific borrowing interest = 1,000 × 8% = 80. Eligible interest = 80 × 7/12 = 46.667. Deduct eligible temporary investment income 5 for 41.667."),
          b("٣. تكاليف الاقتراض العام السنوية = 600 × 6% + 1,400 × 9% = 36 + 126 = 162؛ معدل الرسملة المرجح = 162 ÷ 2,000 = 8.1%.", "3. Annual general borrowing costs = 600 × 6% + 1,400 × 9% = 36 + 126 = 162; weighted rate = 162 ÷ 2,000 = 8.1%."),
          b("٤. نفقات سبتمبر الممولة من العام 400 × 8.1% × 3/12 = 8.100، أقل من التكلفة الفعلية 162. مجموع الرسملة = 41.667 + 8.100 = 49.767.", "4. September expenditure funded generally 400 × 8.1% × 3/12 = 8.100, below actual cost 162. Total capitalized = 41.667 + 8.100 = 49.767."),
          b("٥. مجموع الفائدة 242؛ يعالج مبلغ 49.767 ضمن تكلفة الفرن. في الربح أو الخسارة، بعد مقاصة دخل الاستثمار المؤقت 5 مع الفائدة التي تخص الرسملة، صافي تكاليف الاقتراض غير المرسملة = 242 − 5 − 49.767 = 187.233، منها 33.333 للمخصص و153.900 للعام.", "5. Total interest 242; 49.767 increases kiln cost. After allocating temporary investment income 5 against eligible borrowing cost, net non-capitalized borrowing costs = 242 − 5 − 49.767 = 187.233, comprising 33.333 specific and 153.900 general."),
          b("٦. قيد تجميعي توضيحي: من أصل تحت الإنشاء 49.767 ومن مصروف التمويل 187.233 ومن النقدية (دخل الاستثمار) 5 إلى النقدية/الفوائد المستحقة 242. الإفصاح عن 49.767 ومعدل 8.1%.", "6. Illustrative combined entry: Dr qualifying asset 49.767, Dr finance cost 187.233 and Dr cash (investment income) 5; Cr cash/interest payable 242. Disclose 49.767 and rate 8.1%.")
        ],
        explain: [
          b("الفرن يستغرق فترة جوهرية ليتهيأ للاستخدام، فيعد أصلاً مؤهلاً. تبدأ الرسملة بعد اجتماع الإنفاق وتكبد تكاليف الاقتراض والأنشطة اللازمة (IAS 23: 5، 8، 17–19).", "The kiln takes substantial time to be ready and is a qualifying asset. Capitalization starts when expenditure, borrowing costs and necessary activities coexist (IAS 23: 5, 8, 17–19)."),
          b("يعلق IAS 23: 20–21 الرسملة خلال توقف طويل غير لازم؛ ويوقفها عند اكتمال الأنشطة اللازمة جوهرياً (22). لا تمدد حتى نهاية السنة أو بداية التشغيل التجاري.", "IAS 23: 20–21 suspends capitalization during an extended unnecessary interruption; cease when necessary activities are substantially complete (22), not year-end or commercial operation."),
          b("تكلفة المخصص الفعلية ناقص دخل الاستثمار المؤقت؛ وللاقتراض العام متوسط مرجح يستبعد المخصص، وسقف التكلفة الفعلية (IAS 23: 12–14). الإفصاح عن قيمة الرسملة والمعدل المستخدم (26).", "Specific actual cost less temporary investment income; for general loans use weighted rate excluding specific borrowing and cap at actual costs (IAS 23: 12–14). Disclose capitalized amount and rate (26).")
        ],
        marking: [
          m("q2b-1",2,"تحديد الأصل المؤهل وشروط البدء في مارس.", "Identify qualifying asset and March start conditions."),
          m("q2b-2",2,"تعليق يوليو–أغسطس والإيقاف نوفمبر، سبعة أشهر.", "Suspend July–August and cease November, seven months."),
          m("q2b-3",2,"الفائدة المخصصة 46.667 ناقص 5 = 41.667.", "Specific eligible interest 46.667 less 5 = 41.667."),
          m("q2b-4",2,"معدل 8.1% ورسملة عامة 8.100 مع مراعاة السقف.", "Rate 8.1% and general capitalization 8.100 subject to cap."),
          m("q2b-5",1,"إجمالي الرسملة 49.767.", "Total capitalized 49.767."),
          m("q2b-6",1,"الصافي غير المرسمل 187.233 والإفصاح المطلوب.", "Net non-capitalized 187.233 and required disclosure.")
        ],
        traps: [
          b("لا تحسب 12 شهراً لمجرد استمرار القرض ولا تدخل المخصص في معدل العام.", "Do not capitalize 12 months simply because debt remains outstanding or include specific debt in the general rate."),
          b("دخل الاستثمار المؤقت يخص المخصص المؤهل ولا يضاف إلى تكلفة الأصل.", "Temporary investment income offsets eligible specific cost; it does not increase asset cost.")
        ]
      },
      {
        partId: "q2c",
        show: [
          b("١. ربط المكافأة بالرقم المضلل تهديد مصلحة شخصية؛ والضغط من المدير لإخفاء الاعتراض تهديد ترهيب لاستقلال الحكم المهني.", "1. Linking a reward to a misleading figure creates a self-interest threat, and pressure to conceal the objection creates an intimidation threat."),
          b("٢. رفض تضليل البنك: اشرح احتساب الربح 240 ورسملة 49.767، وأثر التصحيح على القوائم والتعهدات المالية دون تحريف.", "2. Refuse to mislead the lender: explain gain 240 and capitalization 49.767 and the effect on statements and covenants without manipulation."),
          b("٣. ارفض المكافأة المشروطة، واحتفظ بسجل للحقائق والحسابات والاتصالات، واطلب تصحيح المسودة بالرغم من الضغط.", "3. Decline the conditional reward, retain a record of facts, calculations and communications, and request correction despite pressure."),
          b("٤. إذا رفض المدير، صعّد للمستوى المستقل (لجنة المراجعة) وفق السياسة، واطلب مشورة مهنية/قانونية بسرية مناسبة.", "4. If the director refuses, escalate to the independent audit committee under policy and seek professional/legal advice with appropriate confidentiality."),
          b("٥. إذا لم تُعالج المسألة، لا ترتبط بقوائم مضللة؛ قيّم واجبات الإبلاغ وأية متطلبات قانونية أو NOCLAR واحتمال الانسحاب وفق الظروف.", "5. If unresolved, do not associate with misleading statements; assess reporting obligations, legal or NOCLAR requirements and possible withdrawal according to circumstances.")
        ],
        explain: [
          b("مبدأ النزاهة يمنع الارتباط بمعلومات مضللة، والموضوعية تقتضي عدم السماح للحافز أو الضغط بتغيير الحكم، والكفاءة والعناية تقتضيان تطبيق المعايير. السرية لا تعني إخفاء الخطأ عن الحوكمة المخولة (IESBA Code: 110، 220، 270).", "Integrity prohibits association with misleading information, objectivity resists incentives and pressure, and competence and due care require correct standards. Confidentiality does not preclude escalation to authorized governance (IESBA Code: 110, 220, 270).")
        ],
        marking: [
          m("q2c-1",1,"تحديد تهديد المصلحة الشخصية والمكافأة.", "Identify self-interest threat and reward."),
          m("q2c-2",1,"تحديد الترهيب وربطهما بالمبادئ.", "Identify intimidation and connect threats to principles."),
          m("q2c-3",1,"رفض التضليل وتقديم المعالجة المصححة ورفض الحافز.", "Reject manipulation, advise correct treatment and decline incentive."),
          m("q2c-4",1,"توثيق الأمر والتصعيد للجنة المستقلة.", "Document and escalate to independent committee."),
          m("q2c-5",1,"خطوات إضافية إذا بقي التضليل وتقييم واجبات الإبلاغ.", "Further steps if unresolved and assess reporting obligations.")
        ],
        traps: [b("لا تفترض أن الإبلاغ الخارجي واجب تلقائي في كل حالة؛ قيّم القانون والسرية والطبيعة الفعلية للمخالفة.", "Do not assume external reporting is automatically required; consider law, confidentiality and the actual nature of non-compliance.")]
      }
    ],
    links: [
      lesson("IFRS 16","ifrs-16","عقود الإيجار","Leases"),
      lesson("IFRS 15","ifrs-15","الإيراد من العقود مع العملاء","Revenue from contracts with customers"),
      lesson("IAS 23","ias-23","تكاليف الاقتراض","Borrowing costs"), glossary
    ]
  },
  {
    questionId: "q3",
    parts: [
      {
        partId: "q3a",
        show: [
          b("١. الكوبون السنوي = 1,000 × 4% = 40؛ التدفقات التعاقدية للسنتين الأولى والثانية 40 لكل منهما، وفي الثالثة 1,040.", "1. Annual coupon = 1,000 × 4% = 40; contractual cash flows are 40 in each of years one and two, and 1,040 in year three."),
          b("٢. المكون الالتزامي = 40 × 0.925926 + 40 × 0.857339 + 1,040 × 0.793832 = 896.916. مكون حقوق الملكية = 1,000 − 896.916 = 103.084.", "2. Liability component = 40 × 0.925926 + 40 × 0.857339 + 1,040 × 0.793832 = 896.916. Equity component = 1,000 − 896.916 = 103.084."),
          b("٣. القيد الأولي: من النقدية 1,000 إلى الالتزام المالي 896.916 وإلى مكون حقوق الملكية 103.084.", "3. Initial entry: Dr cash 1,000, Cr financial liability 896.916 and Cr equity component 103.084."),
          b("٤. تكلفة التمويل الفعلية للسنة = 896.916 × 8% = 71.753. الكوبون النقدي 40. زيادة الالتزام 31.753 ورصيده في 31 ديسمبر 928.669.", "4. Effective finance cost = 896.916 × 8% = 71.753. Cash coupon 40. Liability accretion 31.753 and closing liability 928.669."),
          b("٥. القيد اللاحق: من تكلفة التمويل 71.753 إلى النقدية 40 وإلى الالتزام 31.753. مقارنة بالمسودة، تزيد مصروفات التمويل بمبلغ 31.753 وينخفض الالتزام الختامي من 1,000 إلى 928.669؛ مكون الملكية 103.084.", "5. Subsequent entry: Dr finance cost 71.753, Cr cash 40 and Cr liability 31.753. Against draft accounts, finance costs rise by 31.753 and closing liability falls from 1,000 to 928.669; equity component 103.084."),
          b("٦. عند التحويل وفق الشروط الأصلية، بعد إطفاء الالتزام إلى مبلغ الاسترداد، يعاد تصنيف المكون الالتزامي إلى حقوق الملكية؛ يبقى مكون التحويل ضمن الملكية ويمكن نقله إلى بند ملكية آخر، ولا يثبت ربح أو خسارة من التحويل.", "6. At conversion on original terms, after accreting the liability to redemption amount, transfer the liability component to equity; the conversion component remains in equity and may be moved to another equity line, with no profit or loss on conversion.")
        ],
        explain: [
          b("الأداة مركبة من التزام تعاقدي بدفع النقد، وحق تحويل مبلغ ثابت إلى عدد ثابت من أسهم المصدر (fixed-for-fixed)، وهو حقوق ملكية من منظور المصدر (IAS 32: 16، 28–32).", "The instrument combines a contractual cash obligation and an option to exchange a fixed amount for a fixed number of issuer shares (fixed-for-fixed), an equity element from the issuer's perspective (IAS 32: 16, 28–32)."),
          b("يقاس الالتزام أولاً بقيمة أداة مماثلة غير قابلة للتحويل، والباقي ملكية. لا يعاد قياس مكون الملكية بتغير سعر السهم، ويقاس الالتزام لاحقاً بالتكلفة المطفأة بطريقة الفائدة الفعلية (IAS 32: 31–32، AG32؛ IFRS 9: 4.2.1، 5.3.1).", "Measure the liability first using a comparable non-convertible instrument; residual proceeds are equity. Do not remeasure equity for share-price movements. Subsequently measure liability at amortized cost using the effective interest method (IAS 32: 31–32, AG32; IFRS 9: 4.2.1, 5.3.1).")
        ],
        marking: [
          m("q3a-1",2,"تحديد الالتزام ومكون الملكية وشرح شرط ثابت مقابل ثابت.", "Identify liability and equity and explain fixed-for-fixed condition."),
          m("q3a-2",2,"خصم الكوبونات والأصل للوصول إلى 896.916.", "Discount coupons and principal to 896.916."),
          m("q3a-3",2,"حقوق الملكية 103.084 وقيد الإصدار.", "Equity 103.084 and initial journal."),
          m("q3a-4",2,"تكلفة التمويل 71.753 والتزام 928.669 مع القيد.", "Finance cost 71.753 and liability 928.669 with entry."),
          m("q3a-5",2,"عدم إعادة قياس الملكية والمعالجة دون ربح عند التحويل.", "No equity remeasurement and no conversion gain.")
        ],
        traps: [
          b("لا تستخدم معدل الكوبون 4% لخصم الأداة أو لتحديد مصروف الفائدة الفعلية.", "Do not use the 4% coupon rate to discount the instrument or determine effective interest expense."),
          b("لا تعالج مكون التحويل كمشتق بالقيمة العادلة إذا استوفى تعريف الملكية في هذه الوقائع.", "Do not treat the conversion option as a fair-value derivative when it qualifies as equity under these facts.")
        ]
      },
      {
        partId: "q3b",
        show: [
          b("١. التغير في سعر النحاس يخلق تقلباً في تدفقات شراء متوقع عالي الاحتمال؛ المشتق مؤهل والتعيين موثق والعلاقة الاقتصادية قائمة ولا تهيمن مخاطر الائتمان ونسبة التحوط ملائمة.", "1. Copper prices cause variability in a highly probable forecast purchase's cash flows; derivative is eligible, designation documented, economic relationship exists, credit risk does not dominate and hedge ratio is appropriate."),
          b("٢. عند 31 ديسمبر: الجزء الفعال هو الأقل بالقيمة المطلقة بين 30 و28 = 28؛ عدم الفعالية = 2 مكسب. من أصل مشتق 30 إلى احتياطي تحوط التدفقات (OCI) 28 وإلى الربح أو الخسارة 2.", "2. At 31 December: effective portion is lower absolute amount of 30 and 28 = 28; ineffectiveness gain 2. Dr derivative asset 30, Cr cash flow hedge reserve (OCI) 28 and Cr profit or loss 2."),
          b("٣. في 28 فبراير قبل التسوية: الرصيد التراكمي للمشتق 48 والاحتياطي 44 ومكسب عدم الفعالية 4. الزيادة منذ ديسمبر: المشتق 18، الاحتياطي 16، الربح 2.", "3. On 28 February before settlement: cumulative derivative 48, reserve 44, ineffectiveness gain 4. Movements since December: derivative 18, reserve 16 and profit 2."),
          b("٤. قيد تحديث فبراير: من أصل المشتق 18 إلى احتياطي التحوط 16 وإلى الربح أو الخسارة 2. التسوية: من النقدية 48 إلى المشتق 48. الشراء: من المخزون 544 إلى النقدية 544.", "4. February update: Dr derivative 18, Cr hedge reserve 16 and Cr profit or loss 2. Settlement: Dr cash 48, Cr derivative 48. Purchase: Dr inventory 544, Cr cash 544."),
          b("٥. تعديل أساس القياس (basis adjustment): من احتياطي التحوط 44 إلى المخزون 44. رصيد المخزون الأولي = 544 − 44 = 500، والاحتياطي المرتبط بالعملية صفر، والمشتق صفر.", "5. Basis adjustment: Dr hedge reserve 44, Cr inventory 44. Initial inventory carrying amount = 544 − 44 = 500, transaction's hedge reserve nil, derivative nil."),
          b("٦. إجمالي المكسب غير الفعال في الربح أو الخسارة 4 (2 في كل فترة). صافي التدفق النقدي لشراء النحاس بعد التسوية = 544 − 48 = 496؛ يطابق تكلفة المخزون 500 ناقص المكسب 4.", "6. Total ineffectiveness gain in profit or loss 4 (2 in each period). Net cash spent = 544 − 48 = 496, matching inventory cost 500 less recognized gain 4.")
        ],
        explain: [
          b("التحوط يخص تدفقات أصل غير مالي متوقع؛ شروط التعيين والأهلية والفعالية تستوفي IFRS 9: 6.3.3، 6.4.1، 6.5.2(b).", "The hedge concerns cash flows of a forecast non-financial asset; eligibility, designation and effectiveness meet IFRS 9: 6.3.3, 6.4.1, 6.5.2(b)."),
          b("بموجب IFRS 9: 6.5.11(a–c)، يقاس الاحتياطي بالأقل بالقيمة المطلقة من مكسب/خسارة الأداة والتغير المقابل في التدفقات المحوطة؛ الزيادة غير الفعالة في الربح أو الخسارة. استخدم تراكمياً ثم أوجد فرق الفترتين.", "Under IFRS 9: 6.5.11(a–c), measure reserve at the lower absolute amount of the instrument's gain/loss and matching change in hedged cash flows; recognise excess ineffectiveness in profit or loss. Use cumulative figures then calculate period movement."),
          b("بمجرد نشوء مخزون، يخرج الاحتياطي الفعال مباشرة إلى تكلفة الأصل (IFRS 9: 6.5.11(d)(i)). هذا ليس إعادة تصنيف إلى الربح أو الخسارة؛ ينتقل الأثر لاحقاً عند بيع المخزون ضمن تكلفته طبقاً لـIAS 2.", "Once inventory is recognized, the effective reserve is removed directly into its cost (IFRS 9: 6.5.11(d)(i)). This is not reclassification to profit or loss; the effect enters cost of sales later under IAS 2.")
        ],
        marking: [
          m("q3b-1",2,"شرح شروط أهلية تحوط التدفقات والتوثيق والفعالية.", "Explain cash flow hedge eligibility, documentation and effectiveness."),
          m("q3b-2",2,"مكسب 30 واحتياطي 28 وعدم فعالية 2 مع القيد.", "Gain 30, reserve 28 and ineffectiveness 2 with entry."),
          m("q3b-3",2,"الأرصدة التراكمية 48 و44 و4 وفروق الفترة 18 و16 و2.", "Cumulative 48, 44 and 4; period movement 18, 16 and 2."),
          m("q3b-4",2,"قيود التحديث والتسوية والشراء.", "Update, settlement and purchase journals."),
          m("q3b-5",2,"تعديل أساس 44 ومخزون 500 دون إعادة تصنيف للربح.", "Basis adjustment 44 and inventory 500 without P&L reclassification."),
          m("q3b-6",1,"تفسير الأثر التراكمي 4 ومطابقة صافي النقدية.", "Explain cumulative 4 and reconcile net cash.")
        ],
        traps: [
          b("لا تضع كامل مكسب المشتق 48 في الاحتياطي؛ التغير في البند المحوط 44 هو السقف في هذه الحالة.", "Do not place the full 48 derivative gain in reserve; 44 change in hedged cash flows is the limit here."),
          b("لا تُعد تصنيف الاحتياطي إلى الربح فور شراء المخزون ولا تطرح الـ44 والـ48 معاً من تكلفة الأصل.", "Do not recycle the reserve directly to profit on purchase or deduct both 44 and 48 from inventory cost.")
        ]
      },
      {
        partId: "q3c",
        show: [
          b("١. إن توقف التحوط مع بقاء الشراء المتوقع، يبقى الاحتياطي 18 في حقوق الملكية حتى تحقق التدفق؛ لاحقاً يضاف أو يخصم من تكلفة الأصل غير المالي عند الاعتراف به.", "1. If the hedge ceases but the purchase remains expected, retain reserve 18 in equity until the cash flow occurs; later adjust the non-financial asset's cost on recognition."),
          b("٢. إذا لم يعد الشراء متوقعاً نهائياً، يُعاد تصنيف كامل المكسب 18 فوراً إلى الربح أو الخسارة: من الاحتياطي 18 إلى الربح 18.", "2. If the purchase is no longer expected, immediately reclassify the entire gain 18 to profit or loss: Dr reserve 18 Cr profit 18."),
          b("٣. إفصاحات مفيدة: أهداف التحوط وإدارة مخاطر أسعار النحاس، توقيت ومبالغ التدفقات غير المؤكدة، القيمة الدفترية للمشتق، حركة الاحتياطي وعدم الفعالية وموقعهما بالقوائم.", "3. Relevant disclosures: hedge objectives and copper price risk management, timing and amount of uncertain cash flows, derivative carrying amount, reserve movements and ineffectiveness and where reported.")
        ],
        explain: [
          b("التوقف مستقبلي عند انتفاء الأهلية؛ عدم بقاء التدفق عالي الاحتمال لا يعني بالضرورة أنه لم يعد متوقعاً. المعالجة تعتمد على بقاء التدفق متوقعاً (IFRS 9: 6.5.6، 6.5.12). وتتيح IFRS 7: 21A–24F فهم استراتيجية المخاطر وأثر التحوط على القوائم.", "Discontinue prospectively on loss of qualifying conditions; no longer highly probable does not necessarily mean no longer expected. Treatment hinges on the cash flow remaining expected (IFRS 9: 6.5.6, 6.5.12). IFRS 7: 21A–24F supports understanding of risk strategy and reporting effects.")
        ],
        marking: [
          m("q3c-1",1,"إبقاء الاحتياطي 18 إذا ظل الشراء متوقعاً.", "Retain reserve 18 if purchase is still expected."),
          m("q3c-2",1,"معالجة لاحقة لتكلفة الأصل عند تحقق التدفق.", "Subsequent basis adjustment when cash flow occurs."),
          m("q3c-3",1,"إعادة تصنيف 18 فوراً إذا لم يعد التدفق متوقعاً.", "Immediately reclassify 18 if cash flow no longer expected."),
          m("q3c-4",1,"ذكر إفصاحات مخاطر وتحوط ذات صلة.", "Identify relevant risk and hedge disclosures.")
        ],
        traps: [b("لا تعِد تصنيف كل احتياطي بمجرد انتهاء التعيين؛ الفارق هو هل التدفق ما زال متوقعاً.", "Do not recycle every reserve merely because designation ends; distinguish whether the cash flow remains expected.")]
      }
    ],
    links: [
      lesson("IAS 32","ias-32","الأدوات المالية: العرض","Financial instruments: presentation"),
      lesson("IFRS 9","ifrs-9","الأدوات المالية","Financial instruments"),
      lesson("IFRS 7","ifrs-7","الأدوات المالية: الإفصاحات","Financial instruments: disclosures"),
      lesson("IAS 2","ias-2","المخزون","Inventories"), glossary
    ]
  },
  {
    questionId: "q4",
    parts: [
      {
        partId: "q4a",
        show: [
          b("١. القيمة القابلة للاسترداد = الأعلى من قيمة الاستخدام 650 والقيمة العادلة ناقص تكاليف الاستبعاد 620، أي 650.", "1. Recoverable amount is higher of value in use 650 and fair value less disposal costs 620, hence 650."),
          b("٢. القيمة الدفترية للوحدة = 100 + 600 + 200 = 900؛ الاضمحلال 900 − 650 = 250. يخصص أولاً 100 بالكامل للشهرة؛ الباقي 150.", "2. CGU carrying amount = 100 + 600 + 200 = 900; impairment 900 − 650 = 250. Allocate first 100 entirely to goodwill; remaining 150."),
          b("٣. التوزيع النسبي المبدئي للباقي: الآلات 150 × 600/800 = 112.5؛ الحقوق 150 × 200/800 = 37.5. لكن حد الآلات الأدنى 520؛ أقصى خسارة 600 − 520 = 80.", "3. Initial pro rata allocation: machinery 150 × 600/800 = 112.5; rights 150 × 200/800 = 37.5. Machinery floor 520 limits loss to 600 − 520 = 80."),
          b("٤. يعاد توزيع 32.5 غير المخصص للآلات على الحقوق: خسارة الحقوق = 37.5 + 32.5 = 70. الرصيد النهائي: الشهرة صفر، الآلات 520، الحقوق 130؛ الإجمالي 650.", "4. Reallocate blocked 32.5 to rights: rights loss = 37.5 + 32.5 = 70. Closing amounts: goodwill nil, machinery 520, rights 130; total 650."),
          b("٥. القيد: من خسارة اضمحلال بالربح أو الخسارة 250 إلى الشهرة 100، وإلى مخصص اضمحلال الآلات 80 ومخصص اضمحلال الحقوق 70. راجع الإهلاك/الإطفاء مستقبلاً على الرصيد المعدل.", "5. Entry: Dr impairment loss in profit or loss 250; Cr goodwill 100, accumulated machinery impairment 80 and rights impairment 70. Revise future depreciation/amortization using revised carrying amounts.")
        ],
        explain: [
          b("تختبر الوحدة عندما لا يمكن تقدير القيمة القابلة للاسترداد لأصل مستقل. تتوزع الخسارة على الشهرة أولاً ثم الأصول الأخرى بنسب قيمها الدفترية، مع قيود الحد الأدنى لكل أصل وإعادة توزيع المبلغ المتبقي (IAS 36: 6، 66، 104–105).", "Test the CGU when an individual recoverable amount cannot be estimated. Allocate first to goodwill, then other assets pro rata subject to asset floors and reallocation (IAS 36: 6, 66, 104–105)."),
          b("بلا فائض إعادة تقييم تثبت الخسارة في الربح أو الخسارة (IAS 36: 60). يمكن عكس اضمحلال غير الشهرة عند تغير التقديرات، لكن لا يتجاوز الرصيد ما كان سيبلغه صافياً من الإهلاك/الإطفاء لو لم تقع الخسارة؛ ولا تعكس خسارة الشهرة مطلقاً (IAS 36: 110–117، 124).", "Without a revaluation surplus, recognize loss in profit or loss (IAS 36: 60). Reverse non-goodwill impairment on changed estimates but do not exceed depreciated/amortized carrying amount absent impairment; goodwill impairment is never reversed (IAS 36: 110–117, 124).")
        ],
        marking: [
          m("q4a-1",1,"اختيار 650 كقيمة قابلة للاسترداد.", "Select recoverable amount 650."),
          m("q4a-2",2,"الخسارة 250 وتخصيص أول 100 للشهرة.", "Loss 250 and first 100 to goodwill."),
          m("q4a-3",1,"التوزيع الأولي 112.5 و37.5.", "Initial allocation 112.5 and 37.5."),
          m("q4a-4",2,"حد الآلات 520 وإعادة توزيع 32.5، خسائر 80 و70.", "Machinery floor 520 and reallocation 32.5; losses 80 and 70."),
          m("q4a-5",2,"الأرصدة النهائية 0 و520 و130 والقيد الصحيح.", "Closing amounts 0, 520, 130 and correct journal."),
          m("q4a-6",1,"قيود العكس وعدم عكس الشهرة.", "Reversal limits and no goodwill reversal.")
        ],
        traps: [b("لا توزع الخسارة على الشهرة والأصول من البداية بالنسب نفسها، ولا تخفض أصلاً دون حد IAS 36:105.", "Do not allocate proportionately to goodwill from the outset or reduce an asset below the IAS 36:105 floor.")]
      },
      {
        partId: "q4b",
        show: [
          b("١. تكلفة الترخيص = 180 + 12 = 192؛ التدريب 8 والإعلان 10 مصروفان وليسَا جزءاً من تكلفة الترخيص.", "1. Licence cost = 180 + 12 = 192; training 8 and advertising 10 are expenses, not part of licence cost."),
          b("٢. الإطفاء السنوي = 192 ÷ 4 = 48؛ ستة أشهر من 1 يوليو = 24. القيمة الدفترية في نهاية السنة = 192 − 24 = 168.", "2. Annual amortization = 192 ÷ 4 = 48; six months from 1 July = 24. Closing carrying amount = 192 − 24 = 168."),
          b("٣. قيد الشراء والتجهيز: من أصل غير ملموس 192 ومن مصروف تدريب 8 ومصروف إعلان 10 إلى النقدية/الدائنين 210. قيد الإطفاء: من مصروف إطفاء 24 إلى إطفاء متراكم 24.", "3. Purchase/preparation entry: Dr intangible asset 192, Dr training expense 8 and Dr advertising expense 10, Cr cash/payables 210. Amortization: Dr expense 24, Cr accumulated amortization 24."),
          b("٤. قائمة العملاء المنشأة داخلياً: لا أصل معترف به وقيمتها الدفترية صفر؛ تُحمّل تكلفة 25 على الربح أو الخسارة. التقدير 140 ليس مبرراً للرسملة.", "4. Internally generated customer list: no asset recognized and carrying amount nil; expense cost 25. Estimated value 140 does not justify capitalization."),
          b("٥. مصروف الترخيص وما يتصل به = 8 + 10 + 24 = 42، ومع القائمة يصبح مجموع المصروفات 67. مجموع الأصول ذات الصلة 168.", "5. Licence-related expense = 8 + 10 + 24 = 42; including customer list, total expense 67. Related assets total 168.")
        ],
        explain: [
          b("الترخيص المشترى حق تعاقدي قابل للتحديد وتحت سيطرة المنشأة، وعادة تتحقق احتمالية المنافع وموثوقية القياس في المشتريات المنفصلة؛ لذا تقاس التكلفة بسعر الشراء والتكاليف المباشرة اللازمة. لا يشمل التدريب والإعلان (IAS 38: 12–13، 21، 25–30، 69).", "The purchased licence is an identifiable controlled contractual right. Probability and reliable cost usually satisfy recognition for separate acquisition; include purchase price and directly attributable costs, not training or advertising (IAS 38: 12–13, 21, 25–30, 69)."),
          b("أصل محدد العمر يطفأ من الجاهزية وبطريقة القسط الثابت عند عدم وجود نمط أكثر ملاءمة؛ بدون سوق نشطة لا يصلح نموذج إعادة التقييم (IAS 38: 75، 97–100).", "A finite-life asset is amortized from availability for use, using straight line where no better pattern exists; absent an active market, revaluation is unavailable (IAS 38: 75, 97–100)."),
          b("قوائم العملاء المنشأة داخلياً محظور الاعتراف بها (IAS 38: 63–64)، ولا يجوز إعادة رسملة نفقة سبق تحميلها كمصروف (71).", "Recognition of internally generated customer lists is prohibited (IAS 38: 63–64); do not reinstate previously expensed amounts (71).")
        ],
        marking: [
          m("q4b-1",2,"تعليل الاعتراف واحتساب التكلفة 192.", "Justify recognition and calculate cost 192."),
          m("q4b-2",1,"استبعاد التدريب والإعلان 18.", "Exclude training and advertising 18."),
          m("q4b-3",2,"بداية الإطفاء يوليو وحساب 24 والرصيد 168.", "July amortization start, 24 charge and 168 balance."),
          m("q4b-4",2,"القائمة المنشأة داخلياً مصروف 25 ولا أصل.", "Internally generated list expensed 25, no asset."),
          m("q4b-5",1,"إجمالي الأثر 67 وعدم جواز إعادة التقييم دون سوق نشطة.", "Total charge 67 and no revaluation absent active market.")
        ],
        traps: [b("لا تبدأ الإطفاء من تاريخ الشراء ولا ترسمل التدريب أو قائمة عملاء داخلية لمجرد وجود قيمة تقديرية.", "Do not amortize from purchase date or capitalize training or internally generated customer lists simply because an estimated value exists.")]
      },
      {
        partId: "q4c",
        show: [
          b("١. رصيد القطيع الافتتاحي 120؛ المواليد 20 تثبت أصلاً بيولوجياً ومكسباً في الربح أو الخسارة.", "1. Opening flock 120; births 20 recognized as biological asset and gain in profit or loss."),
          b("٢. بعد المواليد الرصيد 140، وإعادة القياس إلى 160 تعني مكسباً إضافياً 20. مكسب القطيع الإجمالي 40 ورصيده النهائي 160.", "2. After births, balance 140; remeasurement to 160 gives additional gain 20. Total flock gain 40 and closing carrying amount 160."),
          b("٣. عند حصاد الصوف: من المخزون 30 إلى مكسب الاعتراف بالإنتاج الزراعي في الربح أو الخسارة 30. بعدها من المخزون 4 إلى النقدية/الدائنين 4، فيبلغ مخزون الصوف 34.", "3. At wool harvest: Dr inventory 30, Cr gain on agricultural produce 30 in profit or loss. Subsequently Dr inventory 4, Cr cash/payables 4, for wool inventory 34."),
          b("٤. مجموع المكاسب المحددة في المسألة = 40 + 30 = 70؛ القطيع 160 أصل بيولوجي ومخزون الصوف 34 تحت IAS 2. مصروف التحويل المؤهل 4 داخل تكلفة المخزون، لا يُصرف فوراً.", "4. Total specified gains = 40 + 30 = 70; flock 160 is a biological asset, wool inventory 34 under IAS 2. Qualifying conversion expenditure 4 becomes inventory cost, not immediate expense."),
          b("٥. أشجار الحمضيات تستوفي وصف النباتات المثمرة المنتجة (bearer plants) وتخضع لـIAS 16؛ أما الثمار النامية عليها فتخضع لقياس IAS 41 حتى الحصاد ثم IAS 2.", "5. Citrus trees meet the bearer plant description and are within IAS 16; fruit growing on them is measured under IAS 41 until harvest, then IAS 2.")
        ],
        explain: [
          b("الأصل البيولوجي الحيواني يقاس بالقيمة العادلة ناقص تكاليف البيع عند الاعتراف وفي نهاية الفترة مع المكاسب والخسائر بالربح أو الخسارة (IAS 41: 12، 26).", "Measure animal biological assets at fair value less costs to sell on recognition and at period end, with gains and losses in profit or loss (IAS 41: 12, 26)."),
          b("يقاس الإنتاج عند الحصاد بالقيمة العادلة ناقص تكاليف البيع، تصبح تكلفة المخزون عند تطبيق IAS 2؛ وتثبت نتيجة الاعتراف الأولي بالربح أو الخسارة (IAS 41: 13، 28؛ IAS 2: 10، 20).", "Measure produce at harvest at fair value less costs to sell; this becomes inventory cost applying IAS 2, with initial recognition gain or loss in profit or loss (IAS 41: 13, 28; IAS 2: 10, 20)."),
          b("النبات المثمر ذاته يستخدم للإنتاج لأكثر من فترة ولا يُتوقع بيعه إلا بشكل عرضي كخردة؛ يستثنيه IAS 41: 2(b)، 5 من نطاقه لصالح IAS 16، بينما يظل المنتج النامي خاضعاً لـIAS 41.", "A bearer plant produces over multiple periods with remote likelihood of sale except incidental scrap; IAS 41: 2(b), 5 excludes the plant in favour of IAS 16, while growing produce remains in IAS 41.")
        ],
        marking: [
          m("q4c-1",2,"معالجة المواليد واحتساب مكسب القطيع 40 ورصيد 160.", "Birth recognition and flock gain 40, balance 160."),
          m("q4c-2",2,"الاعتراف بالصوف 30 عند الحصاد ومكسب الربح أو الخسارة.", "Wool recognized at 30 at harvest, gain in profit or loss."),
          m("q4c-3",2,"مخزون 34 ومكاسب إجمالية 70 دون ازدواج.", "Inventory 34 and total gains 70 without double counting."),
          m("q4c-4",2,"تمييز النبات المثمر IAS 16 والثمر النامي IAS 41 ثم IAS 2.", "Distinguish IAS 16 bearer plants and IAS 41 growing produce then IAS 2.")
        ],
        traps: [b("لا ترسمل الشجرة المثمرة كأصل بيولوجي بالقيمة العادلة وفقا لـIAS 41 ولا تعترف بمكسب الحصاد مرتين.", "Do not account for bearer trees as IAS 41 fair-value biological assets or recognize the harvest gain twice.")]
      }
    ],
    links: [
      lesson("IAS 36","ias-36","اضمحلال قيمة الأصول","Impairment of assets"),
      lesson("IAS 38","ias-38","الأصول غير الملموسة","Intangible assets"),
      lesson("IAS 41","ias-41","الزراعة","Agriculture"),
      lesson("IAS 16","ias-16","العقارات والآلات والمعدات","Property, plant and equipment"),
      lesson("IAS 2","ias-2","المخزون","Inventories"), glossary
    ]
  }
];
