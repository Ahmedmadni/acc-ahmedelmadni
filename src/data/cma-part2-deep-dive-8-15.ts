import type { CmaTopicGuide } from "@/data/cma-guides";

type Lesson = NonNullable<CmaTopicGuide["lessonSections"]>[number];

/** Original bilingual deep-dive lessons for Part 2 units 8-15, mirroring the 1-7 set. */
export const CMA_PART2_DEEP_DIVE_8_15: Record<string, Lesson[]> = {
  "p2-su8-exchange-systems": [
    { heading: { ar: "أنظمة سعر الصرف", en: "Exchange-rate systems" }, body: {
      ar: "في التعويم الحر يحدد العرض والطلب السعر، وفي الربط تتدخل السلطة النقدية للحفاظ على نطاق، وبينهما تعويم مدار. للشركة يعني النظام مدى قابلية التنبؤ بالتدفقات الأجنبية وحجم التحوط اللازم.",
      en: "Under free float, supply and demand set the rate; under a peg, authorities intervene to hold a band; managed float lies between. For a firm, the regime drives cash-flow predictability and hedging needs.",
    } },
  ],
  "p2-su8-fx-effects": [
    { heading: { ar: "أثر تغير سعر الصرف على القوائم", en: "FX effects on statements" }, body: {
      ar: "ذمة مدينة 100,000 دولار بسعر 3.75 ثم 3.80 عند الإقفال: فرق ترجمة 5,000 ربح على بند نقدي. البنود غير النقدية بالتكلفة التاريخية لا يعاد ترجمتها بسعر الإقفال في العادة.",
      en: "A USD 100,000 receivable booked at 3.75 and closing at 3.80 creates a 5,000 translation gain on a monetary item. Non-monetary items at historical cost are not normally retranslated at closing rate.",
    } },
  ],
  "p2-su8-fx-risk": [
    { heading: { ar: "تحوط تعرض معاملة", en: "Hedging transaction exposure" }, body: {
      ar: "التزام شراء 200,000 يورو بعد 3 أشهر. عقد آجل يثبت السعر ويلغي فرصة الاستفادة من انخفاض اليورو، بينما خيار الشراء يضع سقفًا مقابل علاوة. قارن التكلفة الشاملة في سيناريوهات صعود وهبوط.",
      en: "A EUR 200,000 payable in three months: a forward locks the rate and removes upside if the euro falls, while a call option caps the cost for a premium. Compare all-in cost under up and down scenarios.",
    } },
  ],
  "p2-su8-international-trade": [
    { heading: { ar: "شروط التسليم وتكلفة الاستيراد", en: "Delivery terms and landed cost" }, body: {
      ar: "سعر بضاعة 100,000 وشحن 6,000 وتأمين 1,000 ورسوم 5,000: التكلفة الواصلة 112,000 قبل خصومات. حدد نقطة انتقال المخاطر في شرط التسليم لأنها تحدد ما يدخل المخزون وما هو مصروف فترة.",
      en: "Goods 100,000 plus freight 6,000, insurance 1,000 and duty 5,000 give landed cost 112,000 before discounts. The delivery term's risk-transfer point decides what enters inventory versus period expense.",
    } },
  ],
  "p2-su8-mergers": [
    { heading: { ar: "قيمة التآزر وسعر الاستحواذ", en: "Synergy and acquisition price" }, body: {
      ar: "هدف قيمته المستقلة 800,000 وتآزر صافي بعد تكاليف الدمج 130,000: أقصى سعر نظري 930,000. دفع 950,000 ينقل 20,000 من قيمة مساهمي المشتري للبائع حتى لو بدا الاستحواذ استراتيجيًا.",
      en: "Target stand-alone value 800,000 and net synergy after integration costs 130,000 cap the theoretical price at 930,000. Paying 950,000 transfers 20,000 from acquirer shareholders to the seller, however strategic the deal sounds.",
    } },
  ],
  "p2-su9-cvp": [
    { heading: { ar: "نقطة تعادل وهامش أمان", en: "Break-even and margin of safety" }, body: {
      ar: "ثابتة 300,000 وهامش مساهمة 60 للوحدة: التعادل 5,000 وحدة. مبيعات فعلية 6,500 فهامش الأمان 1,500 وحدة أي 23% تقريبًا من المبيعات. انخفاض أكبر من ذلك يدخل منطقة الخسارة بافتراض ثبات المزيج والسعر.",
      en: "Fixed cost 300,000 and contribution 60 per unit give break-even of 5,000 units. Actual sales 6,500 give margin of safety 1,500 units, about 23% of sales. A larger drop enters loss, assuming price and mix hold.",
    } },
  ],
  "p2-su9-multi-product": [
    { heading: { ar: "تعادل منتجات متعددة بالمزيج", en: "Multi-product break-even" }, body: {
      ar: "منتجان بهامش 40 و100 ومزيج مبيعات 3:1. هامش الحزمة = 3×40+100=220. ثابتة 440,000 فالتعادل 2,000 حزمة: 6,000 و2,000 وحدة. تغير المزيج يغير نقطة التعادل حتى لو ثبت إجمالي الوحدات.",
      en: "Two products contribute 40 and 100 with a 3:1 sales mix. Bundle contribution = 3\u00d740+100=220. Fixed cost 440,000 needs 2,000 bundles: 6,000 and 2,000 units. Mix change moves break-even even at constant total units.",
    } },
  ],
  "p2-su9-target-income": [
    { heading: { ar: "دخل مستهدف بعد الضريبة", en: "After-tax target income" }, body: {
      ar: "ربح مستهدف بعد ضريبة 25% قدره 150,000 يعني قبل الضريبة 200,000. مع ثابتة 300,000 وهامش 50 للوحدة: الوحدات = (300,000+200,000)÷50=10,000. نسيان تحويل الهدف لبعد الضريبة يقلل الحجم المطلوب خطأ.",
      en: "Target after-tax profit 150,000 at 25% tax means 200,000 pre-tax. With fixed cost 300,000 and contribution 50, units = (300,000+200,000)/50=10,000. Forgetting the tax gross-up understates required volume.",
    } },
  ],
  "p2-su10-keep-drop": [
    { heading: { ar: "إيقاف خط منتج", en: "Dropping a product line" }, body: {
      ar: "خط هامش مساهمته 80,000 وثابتة قابلة للتجنب 50,000 وثابتة مشتركة موزعة 60,000. إيقافه يخسر 30,000 صافيًا لأن المشتركة تبقى. القرار على القابل للتجنب فقط.",
      en: "A line contributes 80,000, has avoidable fixed cost 50,000 and allocated common cost 60,000. Dropping it loses 30,000 net because common cost remains. Decide on avoidable amounts only.",
    } },
  ],
  "p2-su10-make-buy": [
    { heading: { ar: "صنع أو شراء مع طاقة بديلة", en: "Make or buy with alternative use" }, body: {
      ar: "تكلفة صنع قابلة للتجنب 42 للوحدة وسعر شراء 48، لكن تحرير الطاقة يتيح منتجًا بهامش 9 للوحدة المكافئة. التكلفة الحقيقية للصنع تصبح 51 فالشراء أفضل. تجاهل الفرصة البديلة يقلب القرار.",
      en: "Avoidable make cost is 42 per unit versus buy price 48, but freed capacity earns contribution 9 per equivalent unit. True make cost becomes 51, so buying wins. Ignoring opportunity cost reverses the decision.",
    } },
  ],
  "p2-su10-marginal-profit": [
    { heading: { ar: "هامش لكل وحدة قيد", en: "Contribution per scarce unit" }, body: {
      ar: "منتج أ هامشه 120 ويستهلك 4 ساعات آلة، وب هامشه 90 وساعتين. لكل ساعة: أ 30 وب 45، فيقدم ب عند ندرة الساعات رغم هامشه الأقل للوحدة.",
      en: "Product A contributes 120 using 4 machine hours; B contributes 90 using 2. Per hour: A 30, B 45, so B ranks first when hours are scarce despite lower unit margin.",
    } },
  ],
  "p2-su10-process-further": [
    { heading: { ar: "معالجة إضافية بعد الانفصال", en: "Process further after split-off" }, body: {
      ar: "منتج يباع عند الانفصال بـ50, وبمعالجة إضافية تكلفتها 18 يباع بـ75. المنفعة الإضافية 7 للوحدة فتعالج. التكلفة المشتركة قبل الانفصال لا تدخل المقارنة.",
      en: "A product sells at split-off for 50; further processing costing 18 raises price to 75. Incremental benefit is 7 per unit, so process. Joint cost before split-off is irrelevant.",
    } },
  ],
  "p2-su10-relevant-costs": [
    { heading: { ar: "تكاليف ملائمة وغارقة", en: "Relevant and sunk costs" }, body: {
      ar: "دراسة جدوى سابقة 30,000 غارقة لا تدخل قرار استبدال آلة، بينما قيمة بيع الآلة القديمة اليوم 80,000 ملائمة لأنها تختلف بين البدائل. اسأل: هل يختلف البند مستقبلًا بين الخيارات؟",
      en: "A past feasibility study of 30,000 is sunk and excluded from a replacement decision, while the old machine's current sale value of 80,000 is relevant because it differs by alternative. Ask: does the item differ in future between options?",
    } },
  ],
  "p2-su10-special-orders": [
    { heading: { ar: "طلب خاص بطاقة فائضة", en: "Special order with spare capacity" }, body: {
      ar: "سعر طلب خاص 65 وتكلفة متغيرة 48 وتغليف إضافي 4: مساهمة 13 للوحدة إذا وجدت طاقة فائضة ولم يتأثر سعر العملاء الحاليين. مع طاقة ممتلئة أضف هامش المبيعات المزاحة.",
      en: "Special-order price 65, variable cost 48 and extra packaging 4 give contribution 13 per unit with spare capacity and no effect on regular prices. At full capacity add displaced contribution.",
    } },
  ],
  "p2-su11-elasticity": [
    { heading: { ar: "مرونة سعر الطلب", en: "Price elasticity of demand" }, body: {
      ar: "رفع السعر 10% خفض الكمية 15%: المرونة −1.5 طلب مرن، والإيراد ينخفض تقريبًا. قارن أثر الهامش لا الإيراد وحده قبل التسعير.",
      en: "A 10% price rise cut quantity 15%: elasticity \u22121.5, elastic demand, and revenue falls. Compare margin impact, not revenue alone, before repricing.",
    } },
  ],
  "p2-su11-market-structures": [
    { heading: { ar: "هياكل السوق والتسعير", en: "Market structures and pricing" }, body: {
      ar: "في منافسة كاملة الشركة متلقية سعر، وفي احتكار قلة تراقب ردود المنافسين، وفي احتكار تختار السعر والكمية على منحنى الطلب. افتراض قوة تسعير غير موجودة يفسد الموازنة.",
      en: "In perfect competition the firm is a price taker; in oligopoly it watches rivals' reactions; in monopoly it chooses price and quantity on the demand curve. Assuming pricing power that does not exist corrupts the budget.",
    } },
  ],
  "p2-su11-pricing": [
    { heading: { ar: "تسعير بالتكلفة زائد هامش", en: "Cost-plus pricing" }, body: {
      ar: "تكلفة كاملة 80 وهامش مستهدف 25% من سعر البيع: السعر = 80÷0.75=106.67 لا 100. الخلط بين هامش على التكلفة وهامش على السعر خطأ متكرر.",
      en: "Full cost 80 with target margin 25% of selling price: price = 80/0.75=106.67, not 100. Confusing markup on cost with margin on price is a recurring error.",
    } },
  ],
  "p2-su12-coso-erm": [
    { heading: { ar: "شهية المخاطر وتحملها", en: "Risk appetite and tolerance" }, body: {
      ar: "شهية المخاطر مستوى عام تقبله الإدارة، والتحمل انحراف مسموح حول هدف محدد. حد ائتمان عميل واحد مثال تحمل قابل للقياس والمتابعة.",
      en: "Risk appetite is the broad level management accepts; tolerance is allowable deviation around a specific objective. A single-customer credit limit is measurable tolerance.",
    } },
  ],
  "p2-su12-risk-management": [
    { heading: { ar: "استجابات المخاطر", en: "Risk responses" }, body: {
      ar: "تجنب أو تخفيف أو نقل بالتأمين أو قبول واعٍ. نقل الخطر لا يلغي مسؤولية الإدارة عن اختيار المؤمّن وحدود التغطية.",
      en: "Avoid, reduce, transfer through insurance, or consciously accept. Transferring risk does not remove management responsibility for insurer choice and coverage limits.",
    } },
  ],
  "p2-su13-capital-budgeting": [
    { heading: { ar: "تدفقات مشروع ملائمة", en: "Relevant project cash flows" }, body: {
      ar: "أدخل الاستثمار الأولي ورأس المال العامل وقيمته المستردة في النهاية والضرائب، واستبعد التمويل إذا خصمت بتكلفة رأس المال حتى لا تحسب الفائدة مرتين.",
      en: "Include initial investment, working capital and its recovery, and taxes; exclude financing when discounting at cost of capital to avoid counting interest twice.",
    } },
  ],
  "p2-su13-discounted-cash": [
    { heading: { ar: "NPV وIRR معًا", en: "NPV and IRR together" }, body: {
      ar: "مشروعان متنافيان: الأعلى IRR قد يكون أصغر حجمًا وأقل NPV. عند تعارضهما في مشاريع متنافية اختر NPV لأنه يقيس زيادة الثروة بالمبلغ.",
      en: "Mutually exclusive projects: the higher IRR may be smaller with lower NPV. When they conflict, choose NPV because it measures wealth added in currency.",
    } },
  ],
  "p2-su13-integrated-decisions": [
    { heading: { ar: "قرار متكامل: سعر وحجم واستثمار", en: "Integrated price-volume-investment decision" }, body: {
      ar: "خفض السعر لرفع الحجم قد يتطلب آلة جديدة؛ قيّم الحزمة كلها بتدفقاتها لا كل قرار منفصلًا. افتراضات المبيعات والطاقة يجب أن تتسق.",
      en: "Cutting price to raise volume may require a new machine; evaluate the whole package by its cash flows, not each decision alone. Sales and capacity assumptions must agree.",
    } },
  ],
  "p2-su13-payback": [
    { heading: { ar: "فترة استرداد مخصومة", en: "Discounted payback" }, body: {
      ar: "استرداد بسيط 3 سنوات قد يصبح 3.6 سنة بعد الخصم. الفترة تقيس السيولة والمخاطرة الزمنية ولا تقيس ربحية ما بعد الاسترداد.",
      en: "Simple payback of 3 years may become 3.6 years discounted. Payback measures liquidity and time risk, not profitability after recovery.",
    } },
  ],
  "p2-su13-ranking": [
    { heading: { ar: "ترتيب بقيود رأسمالية", en: "Ranking under capital rationing" }, body: {
      ar: "عند قيد رأسمالي رتب بمؤشر الربحية NPV لكل ريال مستثمر، ثم اختبر تركيبات المشاريع غير القابلة للتجزئة لأن الأعلى مؤشرًا قد يترك رأس مال عاطلًا.",
      en: "Under capital rationing rank by profitability index, NPV per riyal invested, then test combinations of indivisible projects because the top index may leave idle capital.",
    } },
  ],
  "p2-su13-risk-real-options": [
    { heading: { ar: "خيارات حقيقية", en: "Real options" }, body: {
      ar: "مشروع تجريبي صغير يمنح خيار توسع أو تخلي؛ قيمته أعلى من NPV ساكن يفترض مسارًا واحدًا. لا تضف قيمة خيار دون سيناريوهات واحتمالات موثقة.",
      en: "A small pilot grants options to expand or abandon; its value exceeds a static NPV assuming one path. Do not add option value without documented scenarios and probabilities.",
    } },
  ],
  "p2-su14-business-ethics": [
    { heading: { ar: "تعارض مصالح", en: "Conflict of interest" }, body: {
      ar: "محاسب يملك حصة في مورد يراجع فواتيره: إفصاح وتنحي عن الاعتماد، لا مجرد نية حسنة. وثق القرار ومن اعتمده.",
      en: "An accountant owning a stake in a supplier whose invoices they review must disclose and recuse from approval, not rely on good intent. Document the decision and approver.",
    } },
  ],
  "p2-su14-fraud": [
    { heading: { ar: "مثلث الاحتيال", en: "Fraud triangle" }, body: {
      ar: "ضغط وفرصة وتبرير. الإدارة تتحكم أكثر في الفرصة بفصل الصلاحيات والمراجعة، فهي نقطة التدخل العملية.",
      en: "Pressure, opportunity and rationalization. Management controls opportunity most, through segregation and review, making it the practical intervention point.",
    } },
  ],
  "p2-su14-ima-ethics": [
    { heading: { ar: "معايير IMA الأخلاقية", en: "IMA ethical standards" }, body: {
      ar: "الكفاءة والسرية والنزاهة والمصداقية. عند تعارض أمر مدير مع القانون، صعّد عبر القنوات ولا تنفذ قيدًا مضللًا.",
      en: "Competence, confidentiality, integrity and credibility. When a manager's instruction conflicts with law, escalate through channels and do not post a misleading entry.",
    } },
  ],
  "p2-su15-legislation": [
    { heading: { ar: "تشريعات مؤثرة في المحاسب", en: "Legislation affecting accountants" }, body: {
      ar: "تابع أنظمة الشركات والزكاة والضريبة والعمل وحماية البيانات في نطاق عملك؛ الجهل بالتعديل لا يعفي المنشأة من الغرامة. وثق تاريخ سريان كل تعديل تطبقه.",
      en: "Track company, zakat, tax, labor and data-protection rules in your scope; ignorance of an amendment does not exempt the entity from penalties. Document each amendment's effective date.",
    } },
  ],
  "p2-su15-responsibility": [
    { heading: { ar: "مسؤولية مهنية واجتماعية", en: "Professional and social responsibility" }, body: {
      ar: "دقة التقارير مسؤولية تجاه مستخدمين لا تعرفهم؛ الإفصاح عن أثر بيئي جوهري جزء من مصداقية المنشأة لا ترف تسويقي.",
      en: "Report accuracy is a duty to users you will never meet; disclosing material environmental impact is part of credibility, not marketing decoration.",
    } },
  ],
};
