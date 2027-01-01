import type { Ias16StudySheet } from "./dipifr-ias16-sheet-schema";

const b = (ar: string, en: string) => ({ ar, en });
const math = (value: string) => ({ math: value });
const rule = (title: ReturnType<typeof b>, detail: ReturnType<typeof b>, ref: string) => ({ title, detail, ref });
const row = (item: ReturnType<typeof b>, treatment: ReturnType<typeof b>, ref: string) => ({ item, treatment, ref });
const line = (ar: string, en: string, debit = 0, credit = 0) => ({ account: b(ar, en), debit, credit });

export const ias16RecognitionSheet = {
  id: "ias16-recognition-sheet",
  title: b("النطاق والتعريف والاعتراف", "Scope, definition and recognition"),
  summary: b("قبل حساب التكلفة أو الإهلاك: حدّد المعيار المنطبق، وهل يستوفي العنصر تعريف الأصل وشروط الاعتراف.", "Before calculating cost or depreciation, identify the applicable standard and assess the definition and recognition criteria."),
  rules: [
    rule(b("١. راجع النطاق", "1. Check the scope"), b("يُطبق IAS 16 ما لم يفرض أو يسمح معيار آخر بمعالجة مختلفة. من الاستثناءات: الأصول المصنفة كمحتفظ بها للبيع وفق IFRS 5، والأصول البيولوجية الزراعية عدا النباتات المثمرة، والاعتراف والقياس لأصول الاستكشاف والتقييم، والحقوق والاحتياطيات المعدنية. معدات تطوير أو صيانة الأصول المستثناة في الفقرات 3(b)–(d) قد تظل ضمن IAS 16.", "Apply IAS 16 unless another standard requires or permits different treatment. Exclusions include IFRS 5 held-for-sale assets, agricultural biological assets other than bearer plants, recognition and measurement of exploration and evaluation assets, and mineral rights and reserves. Equipment used to develop or maintain items excluded by 3(b)–(d) remains within IAS 16 if otherwise eligible."), "IAS 16:2–3"),
    rule(b("٢. اختبر التعريف", "2. Test the definition"), b("الأصل ملموس، محتفظ به للإنتاج أو توريد السلع أو الخدمات أو التأجير للغير أو الأغراض الإدارية، ومتوقع استخدامه لأكثر من فترة. طبيعة العنصر لا تكفي وحدها؛ الغرض وطريقة الاستخدام مهمّان.", "The item is tangible, held for production or supply of goods or services, rental to others, or administration, and expected to be used for more than one period. Physical form alone is not enough; purpose and use matter."), "IAS 16:6"),
    rule(b("٣. اختبر الشرطين معًا", "3. Apply both recognition tests"), b("اعترف بالتكلفة أصلًا فقط إذا كان تدفق المنافع الاقتصادية المستقبلية المرتبطة بالعنصر إلى المنشأة مرجحًا وكانت التكلفة قابلة للقياس بموثوقية. لا يحدد المعيار وحدة قياس ثابتة للاعتراف؛ استخدم الحكم المهني، بما في ذلك تجميع بنود صغيرة عند مناسبة ذلك. طبّق المبدأ عند تكبّد التكلفة أولًا ولاحقًا.", "Recognise cost as an asset only when related future economic benefits are probable and cost is reliably measurable. IAS 16 does not prescribe a fixed unit of account: use judgement, including aggregating small items where appropriate. Apply the principle when initial and subsequent costs are incurred."), "IAS 16:7, 9–10"),
  ],
  flow: [
    b("راجع نطاق المعايير الأخرى أولًا.", "Check other standards’ scope first."),
    b("اختبر طبيعة العنصر والغرض والمدة.", "Check the nature, purpose and expected period of use."),
    b("تحقق من المنافع المرجحة والقياس الموثوق؛ ثم اثبت التكلفة.", "Check probable benefits and reliable measurement; then recognise cost."),
  ],
  compare: [
    row(b("أرض أو مبنى لعوائد الإيجار أو ارتفاع القيمة", "Land or building for rent or appreciation"), b("افحص IAS 40 بدل افتراض تطبيق IAS 16؛ عند اختيار نموذج تكلفة IAS 40 على العقار الاستثماري المملوك، يُستخدم نموذج تكلفة IAS 16 وفق الفقرة 5.", "Assess IAS 40 rather than assuming IAS 16 applies; where IAS 40’s cost model is used for owned investment property, paragraph 5 directs use of IAS 16’s cost model."), "IAS 16:5; IAS 40:5, 56"),
    row(b("معدات للاستخدام الإداري لمُدد متعددة", "Equipment for multi-period administration"), b("الغرض الإداري مؤهل، لكن لا يزال لزامًا اختبار شرطي الاعتراف.", "Administration is a qualifying purpose; both recognition tests still apply."), "IAS 16:6–7"),
  ],
  cases: [{
    title: b("مولّد لخدمة عملاء التأجير", "Generator for a rental business"),
    prompt: b("اشترت منشأة مولّدًا جاهزًا مقابل 42,000 ريال نقدًا لتأجيره للغير لمدة متوقعة ثلاث سنوات. العقود تدعم ترجيح المنافع والفاتورة تثبت التكلفة. تجاهل الضرائب. صنّف العنصر وسجّل الاعتراف.", "An entity buys a ready-to-use generator for SAR 42,000 cash to rent out for an expected three years. Contracts support probable benefits and the invoice establishes cost. Ignore tax. Classify the item and record recognition."),
    calculation: [b("مولّد ملموس للتأجير لأكثر من فترة ويستوفي الشرطين؛ يثبت بالتكلفة.", "The tangible generator is rented out for more than one period and meets both tests, so recognise it at cost."), math("PPE = SAR 42,000")],
    journals: [line("المولّد — عقارات وآلات ومعدات", "Generator — PPE", 42000), line("النقدية", "Cash", 0, 42000)],
    ref: "IAS 16:6–7, 15",
  }],
  takeaways: [
    b("الاعتراف يسبق اختيار نموذج القياس. فاتورة الشراء وحدها لا تثبت كلا الشرطين.", "Recognition precedes model choice. An invoice alone does not prove both recognition criteria."),
    b("لا تخلط تأجير آلة مع محاسبة عقار استثماري أو شراء مخزون لإعادة البيع.", "Do not conflate renting equipment with accounting for investment property or buying inventory for resale."),
  ],
} satisfies Ias16StudySheet;

export const ias16SubsequentCostsSheet = {
  id: "ias16-subsequent-costs-sheet",
  title: b("التكاليف اللاحقة والاستبدال والفحص", "Subsequent costs, replacements and inspections"),
  summary: b("افصل الصيانة اليومية عن التكاليف التي تستوفي الاعتراف، وأزل المكوّن أو الفحص القديم عند إحلاله.", "Separate day-to-day service from costs meeting recognition, and remove the old component or inspection on replacement."),
  rules: [
    rule(b("١. قطع الغيار ومعدات الاحتياط", "1. Spares and standby equipment"), b("صنّفها ضمن العقارات والآلات والمعدات إذا استوفت تعريفها؛ وإلا فمخزون. لا يحسم اسم «قطعة غيار» التصنيف.", "Classify these as PPE when they meet its definition; otherwise as inventory. The label ‘spare’ does not settle the classification."), "IAS 16:8"),
    rule(b("٢. السلامة والصيانة", "2. Safety and servicing"), b("قد يستوفي أصل للسلامة أو البيئة الاعتراف لأن اقتناءه يمكّن المنشأة من تحقيق منافع من أصول أخرى؛ افحص الاضمحلال عند الانطباق. أما خدمة التشغيل اليومية والمواد المستهلكة فتُحمّل مصروفًا عند تكبّدها.", "A safety or environmental asset may qualify because it enables benefits from related assets; assess impairment as applicable. Day-to-day servicing and consumables are expensed when incurred."), "IAS 16:11–12; IAS 36"),
    rule(b("٣. الاستبدال والفحص الرئيسي", "3. Replacement and major inspection"), b("أثبت تكلفة المكوّن البديل أو الفحص الرئيسي عند تحقق شرطي الاعتراف، وألغِ القيمة الدفترية المتبقية للمكوّن أو الفحص السابق. للفحص، ينطبق الإلغاء حتى لو لم تُحدد تكلفته سابقًا منفصلة؛ وقد تساعد تكلفة فحص مماثل مستقبلي في تقدير التكلفة عند الاقتناء.", "Recognise a replacement component or major inspection cost when both recognition tests are met, and derecognise the previous component’s or inspection’s remaining carrying amount. For inspections, this applies even if the old cost was not separately identified; the estimated cost of a similar future inspection may help estimate acquisition-date cost."), "IAS 16:7, 13–14, 70"),
  ],
  flow: [
    b("حدّد: خدمة يومية، مخزون، أو مكوّن/فحص قابل للاعتراف.", "Identify routine service, inventory, or a component/inspection qualifying for recognition."),
    b("اختبر شروط الاعتراف قبل رسملة المبلغ.", "Test recognition before capitalising the amount."),
    b("ألغِ الجزء القديم واحسب الإهلاك للمكوّن الجديد حسب عمره.", "Remove the old component and depreciate the new one over its life."),
  ],
  compare: [
    row(b("تزييت وتنظيف دوريّان", "Routine lubrication and cleaning"), b("مصروف عند التحمّل، لا إضافة إلى الأصل.", "Expense when incurred, not an addition to PPE."), "IAS 16:12"),
    row(b("مكوّن كبير أو فحص رئيسي مؤهل", "Qualifying major component or inspection"), b("أثبت الجديد وألغِ المتبقي من القديم؛ راعِ الإهلاك المنفصل للمكوّن ذي التكلفة المهمة.", "Recognise the new item, remove the old balance and depreciate a significant-cost component separately."), "IAS 16:13–14, 43, 70"),
  ],
  cases: [{
    title: b("إحلال وحدة تبريد في آلة", "Replacing a machine’s cooling unit"),
    prompt: b("اشترت منشأة وحدة تبريد بديلة تستوفي شرطي الاعتراف مقابل 20,000 ريال، ودفعت 2,000 ريال لخدمة يومية. تكلفة الوحدة القديمة 12,000 ومجمع إهلاكها 9,000؛ استُبعدت بلا متحصلات. كل المدفوعات نقدية؛ تجاهل الضرائب. ما الذي يُرسمل وما الذي يُثبت في الربح أو الخسارة؟", "An entity buys a replacement cooling unit that meets both tests for SAR 20,000 and pays SAR 2,000 for routine servicing. The old unit cost SAR 12,000, has SAR 9,000 accumulated depreciation, and is discarded without proceeds. All payments are cash; ignore tax. What is capitalised and what goes to profit or loss?"),
    calculation: [b("تُرسمل الوحدة الجديدة؛ تُحمّل الخدمة مصروفًا؛ تُلغى الوحدة القديمة بخسارة تساوي قيمتها الدفترية.", "Capitalise the new unit, expense servicing, and remove the old unit with a loss equal to its carrying amount."), math("12,000 − 9,000 = 3,000; P&L expense + loss = 5,000")],
    journals: [
      line("١. المكوّن البديل", "1. Replacement component", 20000), line("١. النقدية", "1. Cash", 0, 20000),
      line("٢. مصروف الصيانة", "2. Servicing expense", 2000), line("٢. النقدية", "2. Cash", 0, 2000),
      line("٣. مجمع إهلاك المكوّن القديم", "3. Old component accumulated depreciation", 9000),
      line("٣. خسارة استبعاد المكوّن القديم", "3. Old component disposal loss", 3000),
      line("٣. تكلفة المكوّن القديم", "3. Old component cost", 0, 12000),
    ],
    ref: "IAS 16:7, 12–14, 67–71",
  }],
  takeaways: [
    b("لا تترك المكوّن القديم في الدفاتر بمجرد رسملة الجديد.", "Do not leave the old component on the books after capitalising its replacement."),
    b("النفقة قد تكون ضرورية للتشغيل من غير أن تصبح أصلًا؛ اختبر طبيعتها وشروطها.", "A cost may be necessary to operate without being an asset; assess its nature and criteria."),
  ],
} satisfies Ias16StudySheet;

export const ias16InitialMeasurementSheet = {
  id: "ias16-initial-measurement-sheet",
  title: b("القياس الأولي للتكلفة", "Initial measurement of cost"),
  summary: b("حدد ما يلزم لجعل الأصل قادرًا على التشغيل المقصود، وافصل عنه التشغيل اللاحق ومنتجات الاختبار والتمويل.", "Identify what brings the asset to intended operating capability, and separate subsequent operations, test output, and financing."),
  rules: [
    rule(b("١. سعر الشراء والتكاليف المباشرة", "1. Purchase price and directly attributable costs"), b("يُقاس الأصل أولًا بالتكلفة: سعر الشراء بعد الخصومات التجارية والحسومات، شاملًا رسوم الاستيراد وضرائب الشراء التي لا تُسترد؛ والتكاليف اللازمة مباشرة لوضع الأصل في الموقع والحالة المقصودين، مثل التسليم والتركيب واختبار سلامة التشغيل.", "Initially measure at cost: purchase price net of trade discounts and rebates, including import duties and non-refundable purchase taxes; and directly attributable costs of bringing the asset to intended location and condition, such as delivery, installation and testing whether it functions properly."), "IAS 16:15–17"),
    rule(b("٢. التفكيك وإعادة الموقع", "2. Dismantling and site restoration"), b("تدخل التكلفة المقدرة أولًا للتفكيك وإزالة الأصل وإعادة الموقع عند نشوء التزام، ويقاس المخصص وفق IAS 37، بالقيمة الحالية عندما يكون أثر القيمة الزمنية جوهريًا. تكاليف التزام ينشأ عن استخدام الأصل لإنتاج مخزون خلال الفترة تُعالج وفق IAS 2؛ ويُراجع أثر التغيرات اللاحقة وفق IFRIC 1 عند الانطباق.", "Include the initial estimate of dismantling, removing the asset and restoring the site when an obligation exists. Measure the provision under IAS 37, at present value when time value is material. Obligations arising from use to produce inventory during the period are treated under IAS 2; assess later changes under IFRIC 1 when applicable."), "IAS 16:16(c), 18; IAS 37:14, 45; IFRIC 1:4–8"),
    rule(b("٣. نقطة التوقف ومنتجات الاختبار", "3. Cut-off and test output"), b("تتوقف إضافة التكاليف عندما يبلغ الأصل الموقع والحالة اللازمين للتشغيل المقصود، حتى إن لم يبدأ التشغيل الفعلي. مصروفات التدريب وعدم الاستغلال الأولي وإعادة التنظيم ليست تكلفة أصل. تكاليف اختبار الأداء الفني المؤهلة تدخل الأصل؛ أما بيع المنتجات أثناء التجهيز وتكلفتها المقاسة وفق IAS 2 فتظهران في الربح أو الخسارة، ولا تخصم المتحصلات من الأصل. كذلك تُفصل العمليات العرضية غير اللازمة للإعداد.", "Stop adding costs when the asset reaches the location and condition needed for intended operation, even if not actually used. Training, initial underutilisation and reorganisation are not asset costs. Qualifying technical testing costs enter PPE; sales of items produced while bringing the asset to that condition and their cost measured under IAS 2 go to profit or loss, with no offset against PPE. Account separately for incidental operations not needed for preparation."), "IAS 16:17(e), 19–21; IAS 2"),
    rule(b("٤. الأصل المصنّع والشراء المؤجل والمبادلة", "4. Self-construction, deferred settlement and exchange"), b("يطبق على الأصل المصنّع نفس مبدأ التكلفة بلا أرباح داخلية أو هدر غير عادي، مع IAS 23 عند انطباقه. لقيمة الدفع المؤجل خارج شروط الائتمان العادية، استخدم المعادل النقدي عند الاعتراف؛ والفرق فائدة على مدة الائتمان إلا ما يُرسمل وفق IAS 23. في المبادلة يُستخدم عادةً العادل، إلا إن افتقرت للجوهر التجاري أو تعذّر قياس عادلة كلا الأصلين بموثوقية؛ حينها تُستخدم قيمة الأصل المتنازل عنه الدفترية. وعند القياس بالعادلة يُستخدم عادةً عادل الأصل المتنازل عنه، إلا إذا كان عادل الأصل المقتنى أوضح.", "Self-construction follows the same cost principles, excluding internal profit and abnormal waste, with IAS 23 when applicable. If payment is deferred beyond normal credit terms, use the cash-price equivalent at recognition; the difference is interest over the credit term unless capitalised under IAS 23. An exchange generally uses fair value unless it lacks commercial substance or neither asset’s fair value is reliably measurable; then use carrying amount of the asset given up. If using fair value, use that of the asset given up unless the acquired asset’s fair value is more clearly evident."), "IAS 16:22–26; IAS 23"),
    rule(b("٥. المنح المرتبطة بالأصول", "5. Asset-related grants"), b("افحص شروط الاعتراف بالمنحة وفق IAS 20. يجوز عرض منحة الأصل كدخل مؤجل أو طرحها لتحديد القيمة الدفترية؛ لا تخلط ذلك بخصم متحصلات بيع منتجات الاختبار.", "Check IAS 20 recognition criteria. An asset grant may be presented as deferred income or deducted in arriving at the asset’s carrying amount; this is not netting test-output proceeds against PPE."), "IAS 16:28; IAS 20:7, 24–27"),
  ],
  flow: [
    b("سجّل صافي سعر الشراء والضرائب غير المستردة.", "Identify net purchase price and non-refundable taxes."),
    b("أضف التجهيز المباشر والمخصص المؤهل فقط.", "Add qualifying direct preparation and restoration obligations only."),
    b("قف عند الجاهزية وافصل المنتجات والتمويل والمصروفات.", "Stop at readiness and separate output, financing and expenses."),
  ],
  compare: [
    row(b("اختبار فني ضروري قبل الجاهزية", "Necessary technical testing before readiness"), b("التكلفة المباشرة المؤهلة جزء من الأصل؛ لا تحتسب تكلفة منتجات الاختبار مرة أخرى ضمنه.", "Qualifying direct cost forms part of PPE; do not count test-output cost again in PPE."), "IAS 16:17(e), 20A"),
    row(b("تدريب ومبيعات أثناء التجهيز", "Training and sales during preparation"), b("التدريب مصروف. أثبت متحصلات البيع وتكلفة المنتجات في الربح أو الخسارة دون تخفيض تكلفة الأصل.", "Expense training. Recognise sales proceeds and output cost in profit or loss without reducing PPE cost."), "IAS 16:19(c), 20A; IAS 2"),
  ],
  cases: [{
    title: b("تجهيز آلة وتسجيل منتجات الاختبار", "Preparing a machine and accounting for test output"),
    prompt: b("سعر آلة 100,000 ريال، خصم تجاري 5,000، جمارك 4,000، ضريبة شراء غير مستردة 2,000، نقل 3,000، تركيب 8,000، اختبار فني لازم 2,000، والتزام إعادة موقع مستوفٍ لشروط IAS 37 بقيمة حالية 6,000. تدريب 1,000. أنتج الاختبار وحدات تكلفتها المنفصلة طبقًا لـIAS 2 مبلغ 700 (غير مضمّنة في الاختبار الفني)، وبيعت كلها بـ1,000. افترض الدفع والتحصيل نقدًا عدا المخصص.", "Machine list price SAR 100,000; trade discount 5,000; duties 4,000; non-refundable purchase tax 2,000; delivery 3,000; installation 8,000; necessary technical testing 2,000; qualifying IAS 37 restoration obligation at present value 6,000. Training costs 1,000. Test output has separate IAS 2 cost of 700 (not in technical testing above), and is sold in full for 1,000. Assume cash payment and collection except the provision."),
    calculation: [
      b("تحقق من صافي سعر الشراء ثم أضف التجهيز والمخصص. المصروف التدريبي ونتيجة بيع الوحدات منفصلان.", "Calculate net purchase price plus preparation and the provision. Training and the test-output result are separate."),
      math("100,000 − 5,000 + 4,000 + 2,000 + 3,000 + 8,000 + 2,000 + 6,000 = 120,000"),
      math("1,000 − 700 = 300"),
    ],
    journals: [
      line("١. الآلة", "1. Machine", 120000), line("١. النقدية", "1. Cash", 0, 114000), line("١. مخصص إعادة الموقع", "1. Restoration provision", 0, 6000),
      line("٢. مصروف التدريب", "2. Training expense", 1000), line("٢. النقدية", "2. Cash", 0, 1000),
      line("٣. مخزون منتجات الاختبار", "3. Test-output inventory", 700), line("٣. النقدية", "3. Cash", 0, 700),
      line("٤. النقدية", "4. Cash", 1000), line("٤. متحصلات بيع منتجات الاختبار", "4. Test-output sales proceeds", 0, 1000),
      line("٥. تكلفة منتجات الاختبار المبيعة", "5. Cost of test output sold", 700), line("٥. مخزون منتجات الاختبار", "5. Test-output inventory", 0, 700),
    ],
    ref: "IAS 16:16–20A; IAS 2; IAS 37:14, 45",
  }],
  takeaways: [
    b("حد الجاهزية مختلف عن أول تشغيل فعلي أو تحقيق إيراد.", "The readiness cut-off is not the first actual operation or revenue."),
    b("لا تخصم مبيعات الاختبار من الأصل، ولا تكرر نفس التكلفة ضمن الأصل والمخزون.", "Do not offset test sales against PPE or count the same cost in both PPE and inventory."),
  ],
} satisfies Ias16StudySheet;
