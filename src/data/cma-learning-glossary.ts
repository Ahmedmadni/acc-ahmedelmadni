import type { CmaDomain } from "@/data/cma-topics";

export interface CmaGlossaryTerm {
  ar: string;
  en: string;
  meaningAr: string;
  meaningEn: string;
  exampleAr?: string;
  exampleEn?: string;
}
/** Concise bilingual vocabulary support for unfamiliar technical language. */
export const CMA_DOMAIN_GLOSSARY: Record<CmaDomain, CmaGlossaryTerm[]> = {
  "external-reporting": [
    {
      "ar": "الاستحقاق",
      "en": "Accrual",
      "meaningAr": "تسجيل الإيرادات والمصروفات في فترة حدوثها المحاسبي لا بحسب قبض أو دفع النقد.",
      "meaningEn": "Recording earned revenue and incurred expenses in the appropriate period rather than only when cash moves.",
      "exampleAr": "قدمت المنشأة خدمة بقيمة 8,000 في ديسمبر واستلمت النقد في يناير؛ وفق أساس الاستحقاق يُعترف بالإيراد في ديسمبر إذا تحققت شروط الاعتراف.",
      "exampleEn": "A company provides a service worth 8,000 in December and receives cash in January. Under accrual accounting, revenue is recognized in December if recognition criteria are satisfied."
    },
    {
      "ar": "القيمة الدفترية",
      "en": "Carrying amount",
      "meaningAr": "الرصيد الذي يظهر به الأصل أو الالتزام في السجلات بعد التسويات المناسبة.",
      "meaningEn": "An asset or liability's recorded amount after the appropriate adjustments.",
      "exampleAr": "آلة تكلفتها 80,000 ومجمع إهلاكها 25,000 دون خسائر انخفاض قيمة أو تسويات أخرى؛ القيمة الدفترية = 55,000.",
      "exampleEn": "A machine costs 80,000 and has accumulated depreciation of 25,000, with no impairment or other adjustments. Carrying amount = 55,000."
    },
    {
      "ar": "الاعتراف",
      "en": "Recognition",
      "meaningAr": "تسجيل عنصر في القوائم عند تحقق شروط المعيار المحاسبي المختص.",
      "meaningEn": "Recording an item in financial statements when the applicable criteria are satisfied.",
      "exampleAr": "تستلم شركة دفعة مقدمة قدرها 12,000 مقابل خدمة ستقدمها لاحقًا؛ وفق نموذج الإيراد من العقود مع العملاء تُسجل الدفعة التزام عقد عند استلامها، ويُعترف بالإيراد عند الوفاء بالتزام الأداء أو مع الوفاء به.",
      "exampleEn": "A company receives an advance of 12,000 for a future service. Under the revenue-from-contracts model, it records a contract liability on receipt and recognizes revenue when or as the performance obligation is satisfied."
    },
    {
      "ar": "القيمة العادلة",
      "en": "Fair value",
      "meaningAr": "مقياس قيمة وفق افتراضات المشاركين في السوق؛ ليس مرادفًا للتكلفة التاريخية.",
      "meaningEn": "A market-participant-based valuation measure, not the same as historical cost.",
      "exampleAr": "تملك المنشأة أصلًا تتداوله سوق رئيسية نشطة، وسعر بيعه في معاملة منظمة بين المشاركين في السوق في تاريخ القياس 75,000؛ تكون قيمته العادلة 75,000 بافتراض ملاءمة السعر وعدم الحاجة إلى تعديلات، ولو كانت تكلفته التاريخية 60,000.",
      "exampleEn": "An asset trades in an active principal market at an orderly market-participant exit price of 75,000 on the measurement date. Its fair value is 75,000, assuming that price is appropriate without adjustments, even if historical cost was 60,000."
    },
    {
      "ar": "الانخفاض في القيمة",
      "en": "Impairment",
      "meaningAr": "انخفاض في القيمة يُعترف به عندما تستوفي القيمة الدفترية شروط تخفيض القيمة وفق الإطار المحاسبي ونوع الأصل المعني.",
      "meaningEn": "A reduction in carrying amount recognized when impairment criteria under the applicable framework and asset type are met.",
      "exampleAr": "وفق نموذج IAS 36، إذا كانت القيمة الدفترية لآلة 90,000 والمبلغ القابل للاسترداد 70,000، فإن خسارة انخفاض القيمة = 20,000، بافتراض عدم وجود فائض إعادة تقييم يتعلق بالأصل.",
      "exampleEn": "Under the IAS 36 model, if a machine's carrying amount is 90,000 and recoverable amount is 70,000, impairment loss = 20,000, assuming no revaluation surplus for that asset."
    },
    {
      "ar": "صافي القيمة القابلة للتحقق",
      "en": "Net realizable value (NRV)",
      "meaningAr": "سعر البيع المقدر للمخزون في النشاط المعتاد ناقص تكاليف الإتمام والبيع المقدرة.",
      "meaningEn": "Estimated ordinary-course selling price of inventory less estimated completion and selling costs.",
      "exampleAr": "مخزون تكلفته 100 وسعر بيعه المتوقع 115، ويحتاج إلى تكاليف إتمام 10 وبيع 8؛ صافي القيمة القابلة للتحقق = 97، ويُخفض المخزون بمقدار 3 عند تطبيق قاعدة الأقل من التكلفة وصافي القيمة القابلة للتحقق.",
      "exampleEn": "Inventory costs 100, with an estimated selling price of 115, completion costs of 10 and selling costs of 8. NRV = 97, requiring a write-down of 3 under the lower-of-cost-and-NRV rule."
    },
    {
      "ar": "التدفقات النقدية من الأنشطة التشغيلية",
      "en": "Operating cash flows",
      "meaningAr": "التدفقات النقدية المرتبطة بالأنشطة الرئيسية المدرة للإيراد وغيرها مما لا يصنف ضمن الاستثمار أو التمويل وفق الإطار المنطبق.",
      "meaningEn": "Cash flows from principal revenue-producing activities and other activities not classified as investing or financing under the applicable framework.",
      "exampleAr": "بلغت المقبوضات النقدية من العملاء 120,000 والمدفوعات النقدية للموردين والموظفين 85,000؛ صافي التدفق النقدي التشغيلي = 35,000، بافتراض عدم وجود تدفقات تشغيلية أخرى.",
      "exampleEn": "Cash receipts from customers are 120,000 and cash payments to suppliers and employees are 85,000. Net operating cash flow = 35,000, assuming no other operating cash flows."
    },
    {
      "ar": "الإهلاك",
      "en": "Depreciation",
      "meaningAr": "توزيع القيمة القابلة للإهلاك للأصل الملموس بصورة منتظمة على عمره الإنتاجي، وليس قياسًا مباشرًا لانخفاض قيمته السوقية.",
      "meaningEn": "Systematic allocation of a tangible asset's depreciable amount over its useful life, rather than a direct measurement of market value decline.",
      "exampleAr": "أصل تكلفته 50,000 وقيمته المتبقية 5,000 وعمره 5 سنوات؛ الإهلاك السنوي بالقسط الثابت = (50,000 − 5,000) ÷ 5 = 9,000.",
      "exampleEn": "An asset costs 50,000, has a residual value of 5,000 and a five-year life. Annual straight-line depreciation = (50,000 − 5,000) ÷ 5 = 9,000."
    },
    {
      "ar": "أصل العقد",
      "en": "Contract asset",
      "meaningAr": "حق في مقابل عن أداء منجز لم يصبح غير مشروط بعد.",
      "meaningEn": "Right to consideration for performance completed that is not yet unconditional.",
      "exampleAr": "مثال افتراضي: سلّمت منشأة وحدة للعميل، لكن حقها في المقابل عن تلك الوحدة مشروط بتسليم وحدة ثانية. ما دام الشرط قائمًا، تعرض حقها عن الوحدة المسلّمة أصلَ عقد، لا ذمة مدينة.",
      "exampleEn": "Illustration: An entity transfers one unit to its customer, but its right to payment for that unit depends on transferring a second unit. While that condition remains, it presents the right for the delivered unit as a contract asset rather than a receivable."
    },
    {
      "ar": "القيمة في الاستخدام",
      "en": "Value in use",
      "meaningAr": "القيمة الحالية للتدفقات النقدية المتوقعة من أصل أو وحدة توليد نقد.",
      "meaningEn": "Present value of expected cash flows from an asset or cash-generating unit.",
      "exampleAr": "مثال افتراضي مبسّط: إذا كان صافي التدفق النقدي الوحيد المتوقع من أصل بحالته الحالية 11,000 في نهاية سنة، وكان معدل الخصم المناسب 10%، فإن قيمته في الاستخدام تساوي 11,000 ÷ 1.10 = 10,000.",
      "exampleEn": "Simplified illustration: If the only expected net cash flow from an asset in its current condition is 11,000 at the end of one year and the appropriate discount rate is 10%, its value in use is 11,000 ÷ 1.10 = 10,000."
    }
  ],
  "planning-budgeting": [
    {
      "ar": "الموازنة",
      "en": "Budget",
      "meaningAr": "خطة مالية تقديرية مرتبطة بنشاط وفترة وافتراضات واضحة.",
      "meaningEn": "A quantified financial plan for an activity and period based on specified assumptions.",
      "exampleAr": "تخطط الإدارة لبيع 2,500 وحدة بسعر 40 للوحدة؛ موازنة إيرادات المبيعات = 100,000، بافتراض تحقق الكمية والسعر المخططين. لا يمثل هذا المبلغ إيرادًا محققًا أو مقبوضات نقدية مؤكدة.",
      "exampleEn": "Management plans to sell 2,500 units at 40 per unit. Budgeted sales revenue = 100,000, assuming the planned volume and price. This is neither earned revenue nor guaranteed cash receipts."
    },
    {
      "ar": "الموازنة المرنة",
      "en": "Flexible budget",
      "meaningAr": "موازنة تُعدل التكلفة المتوقعة لتناسب مستوى النشاط الفعلي.",
      "meaningEn": "A budget recalculated for the actual activity level.",
      "exampleAr": "إذا كانت التكلفة المتغيرة المعيارية 4 للوحدة والتكاليف الثابتة 6,000، وكان الإنتاج الفعلي 2,000 وحدة، فالموازنة المرنة للتكلفة = 14,000 ضمن مدى النشاط الملائم.",
      "exampleEn": "At a standard variable cost of 4 per unit, fixed costs of 6,000 and actual output of 2,000 units, flexible budget cost = 14,000 within the relevant range."
    },
    {
      "ar": "التكلفة المعيارية",
      "en": "Standard cost",
      "meaningAr": "تكلفة كان متوقعًا تحقيقها بكميات وأسعار محددة وفق معيار مسبق.",
      "meaningEn": "A planned cost based on preset input quantities and rates.",
      "exampleAr": "تتطلب الوحدة معياريًا 3 كيلوجرامات من المواد بتكلفة 8 لكل كيلوجرام؛ التكلفة المعيارية للمواد المباشرة للوحدة = 24، وتستخدم أساسًا للمقارنة مع التكلفة الفعلية.",
      "exampleEn": "The material standard is 3 kilograms per unit at 8 per kilogram. Standard direct material cost per unit = 24, providing a benchmark for actual cost."
    },
    {
      "ar": "التحصيلات النقدية",
      "en": "Cash collections",
      "meaningAr": "النقد المتوقع قبضه من العملاء خلال فترة، وقد يختلف عن مبيعات تلك الفترة.",
      "meaningEn": "Customer cash expected in a period, which can differ from sales recognized in that period.",
      "exampleAr": "تبلغ المبيعات الآجلة لشهر مارس 100,000، ويُحصّل 70% منها في مارس و30% في أبريل؛ المقبوضات من هذه المبيعات في مارس = 70,000 وفي أبريل = 30,000، دون مراعاة مبيعات الأشهر الأخرى.",
      "exampleEn": "March credit sales are 100,000; 70% is collected in March and 30% in April. Receipts from these sales are 70,000 in March and 30,000 in April, excluding other months' sales."
    },
    {
      "ar": "الموازنة الرئيسية",
      "en": "Master budget",
      "meaningAr": "مجموعة مترابطة من الموازنات التشغيلية والمالية التي تعبر عن خطة المنشأة للفترة.",
      "meaningEn": "An integrated set of operating and financial budgets reflecting the organization's plan for the period.",
      "exampleAr": "تخطط شركة لبيع 5,000 وحدة ولديها مخزون أول الفترة 600 وحدة، وتريد مخزونًا نهائيًا قدره 800 وحدة؛ موازنة الإنتاج = 5,000 + 800 − 600 = 5,200 وحدة. وترتبط بها موازنات المواد والعمل والنقد ضمن الموازنة الرئيسية.",
      "exampleEn": "A company plans sales of 5,000 units, has opening inventory of 600 units and targets ending inventory of 800 units. Production budget = 5,000 + 800 − 600 = 5,200 units, linking materials, labor and cash budgets within the master budget."
    },
    {
      "ar": "الموازنة النقدية",
      "en": "Cash budget",
      "meaningAr": "تقدير المقبوضات والمدفوعات النقدية ورصيد النقد والاحتياجات التمويلية خلال فترة محددة.",
      "meaningEn": "A forecast of cash receipts, disbursements, balances and financing needs over a specified period.",
      "exampleAr": "رصيد النقد أول الفترة 15,000 والمقبوضات المتوقعة 40,000 والمدفوعات 48,000؛ الرصيد المتوقع قبل التمويل = 7,000. إذا كان الحد الأدنى 10,000 فالفجوة التمويلية = 3,000 قبل تكاليف التمويل.",
      "exampleEn": "Opening cash is 15,000, expected receipts are 40,000 and payments are 48,000. Expected cash before financing = 7,000. A minimum balance of 10,000 implies a financing gap of 3,000 before financing costs."
    },
    {
      "ar": "الموازنة الثابتة",
      "en": "Static budget",
      "meaningAr": "موازنة معدة لمستوى نشاط مخطط واحد ولا يعاد احتسابها تبعًا لمستوى النشاط الفعلي عند المقارنة.",
      "meaningEn": "A budget prepared for one planned activity level and not recalculated for actual activity when used as a comparison.",
      "exampleAr": "خطط المصنع لإنتاج 1,000 وحدة بتكلفة متغيرة معيارية 8 للوحدة وتكاليف ثابتة 4,000؛ إجمالي الموازنة الثابتة = 12,000، ويظل أساسها المخطط كما هو حتى إذا اختلف حجم الإنتاج الفعلي.",
      "exampleEn": "A factory budgets 1,000 units at a standard variable cost of 8 per unit and fixed costs of 4,000. Its static budget totals 12,000 and retains the planned activity basis even when actual volume differs."
    },
    {
      "ar": "الموازنة على أساس صفري",
      "en": "Zero-based budgeting",
      "meaningAr": "منهج يتطلب تبرير الأنشطة والموارد المطلوبة للفترة الجديدة دون اعتبار مخصصات الفترة السابقة حقًا مكتسبًا.",
      "meaningEn": "A budgeting approach requiring activities and resource requests to be justified for the new period rather than automatically carrying forward prior allocations.",
      "exampleAr": "بدلًا من زيادة موازنة التدريب السابقة البالغة 20,000 بنسبة ثابتة، تبرر الإدارة كل دورة مطلوبة وتبني الموازنة من الأنشطة المعتمدة.",
      "exampleEn": "Rather than increasing last year's 20,000 training budget by a fixed percentage, management justifies each proposed course and budgets approved activities."
    },
    {
      "ar": "الموازنة المرنة",
      "en": "Flexible budget",
      "meaningAr": "موازنة يعاد حسابها على مستوى النشاط الفعلي لفصل أثر الحجم عن الأداء.",
      "meaningEn": "Budget recalculated at actual activity to separate volume from performance.",
      "exampleAr": "مثال افتراضي: تتوقع ورشة قبل بدء الشهر تكلفة ثابتة قدرها 12,000 وتكلفة متغيرة قدرها 3 للوحدة. تضع موازنة قدرها 15,000 عند 1,000 وحدة، و16,500 عند 1,500 وحدة.",
      "exampleEn": "Illustration: Before the month starts, a workshop expects fixed costs of 12,000 and variable costs of 3 per unit. Its flexible budget allows 15,000 at 1,000 units and 16,500 at 1,500 units."
    },
    {
      "ar": "ركود الموازنة",
      "en": "Budgetary slack",
      "meaningAr": "تضخيم مصروفات أو تخفيض إيرادات متعمد لتسهيل تحقيق الهدف.",
      "meaningEn": "Deliberately padding expenses or understating revenue to ease target achievement.",
      "exampleAr": "مثال افتراضي: يتوقع مدير أن تبلغ المبيعات 250 وحدة، لكنه يقترح عمدًا هدفًا قدره 210 وحدات ليصبح تحقيق مكافأة الموازنة أسهل. الفرق البالغ 40 وحدة يمثل تراخيًا متعمدًا في الموازنة.",
      "exampleEn": "Illustration: A manager expects sales of 250 units but deliberately proposes a target of 210 units to make the budget-based bonus easier to earn. The 40-unit gap is intentional budgetary slack."
    }
  ],
  "performance-mgmt": [
    {
      "ar": "مركز المسؤولية",
      "en": "Responsibility center",
      "meaningAr": "وحدة يُقيّم مديرها وفق قرارات ونتائج يستطيع التأثير فيها.",
      "meaningEn": "A unit whose manager is assessed using measures linked to controllable decisions.",
      "exampleAr": "يُعامل قسم الصيانة كمركز تكلفة عندما تكون مسؤولية مديره إدارة تكاليف الصيانة وجودة الخدمة؛ ويُقيّم وفق التكاليف التي يستطيع التأثير فيها ومستوى الخدمة، لا وفق إيرادات لا يملك صلاحية إدارتها.",
      "exampleEn": "A maintenance department is treated as a cost center when its manager is responsible for maintenance costs and service quality. Evaluation focuses on costs the manager can influence and service levels, rather than revenue outside their authority."
    },
    {
      "ar": "الانحراف",
      "en": "Variance",
      "meaningAr": "فرق بين مبلغ فعلي ومبلغ معياري أو مخطط مع ضرورة تفسير أساس المقارنة.",
      "meaningEn": "The difference between actual and expected amounts, interpreted using a consistent basis.",
      "exampleAr": "بلغت تكلفة النشاط الفعلية 52,000 مقابل موازنة مرنة لنفس مستوى النشاط قدرها 48,000؛ انحراف التكلفة = 4,000 غير ملائم وفق اصطلاح الفعلي ناقص الموازنة. ويلزم تحليل مسبباته قبل تقييم الأداء.",
      "exampleEn": "Actual activity cost is 52,000 versus a flexible budget of 48,000 at the same activity level. The cost variance = 4,000 unfavorable under the actual-minus-budget convention. Its causes must be investigated before judging performance."
    },
    {
      "ar": "العائد على الاستثمار",
      "en": "Return on investment (ROI)",
      "meaningAr": "نسبة تربط ربحًا محددًا بحجم الاستثمار المستخدم لتحقيقه.",
      "meaningEn": "A ratio comparing a defined profit with investment employed.",
      "exampleAr": "إذا بلغ الربح التشغيلي 60,000 ومتوسط الأصول التشغيلية 300,000، فإن العائد على الاستثمار = 20% وفق هذا التعريف للربح والأصول.",
      "exampleEn": "With operating income of 60,000 and average operating assets of 300,000, ROI = 20% under this definition of income and assets."
    },
    {
      "ar": "التكلفة القابلة للتحكم",
      "en": "Controllable cost",
      "meaningAr": "تكلفة يستطيع مدير معين التأثير فيها بدرجة معقولة ضمن صلاحياته.",
      "meaningEn": "A cost that a particular manager can materially influence within their authority.",
      "exampleAr": "يستطيع مدير القسم التحكم في ساعات العمل الإضافية التي يعتمدها، لكنه لا يحدد إيجار المبنى المخصص له مركزيًا؛ تعتمد قابلية التحكم على صلاحيات المدير والفترة الزمنية.",
      "exampleEn": "A department manager controls the overtime hours they authorize but does not set centrally allocated building rent. Controllability depends on managerial authority and the time horizon."
    },
    {
      "ar": "الدخل المتبقي",
      "en": "Residual income",
      "meaningAr": "الدخل التشغيلي المحدد ناقص تكلفة رأسمالية محسوبة على قاعدة الاستثمار وفق معدل العائد المطلوب.",
      "meaningEn": "Defined operating income less a capital charge based on invested assets and a required rate of return.",
      "exampleAr": "الربح التشغيلي 90,000 ومتوسط الأصول التشغيلية 500,000 ومعدل العائد المطلوب 12%؛ الدخل المتبقي = 90,000 − (500,000 × 12%) = 30,000.",
      "exampleEn": "Operating income is 90,000, average operating assets are 500,000 and the required return is 12%. Residual income = 90,000 − (500,000 × 12%) = 30,000."
    },
    {
      "ar": "انحراف الكفاءة",
      "en": "Efficiency variance",
      "meaningAr": "أثر اختلاف كمية المدخلات الفعلية عن الكمية المعيارية المسموح بها للإنتاج الفعلي، مقومًا بالسعر أو المعدل المعياري.",
      "meaningEn": "The effect of actual input quantity differing from the standard quantity allowed for actual output, valued at the standard rate.",
      "exampleAr": "أُنتجت 200 وحدة بمعيار ساعتين للوحدة، واستُخدمت 430 ساعة فعلية بمعدل معياري 15 للساعة؛ انحراف كفاءة العمل = (430 − 400) × 15 = 450 غير ملائم.",
      "exampleEn": "Output is 200 units at a standard of two labor hours each. Actual hours are 430 and the standard rate is 15. Labor efficiency variance = (430 − 400) × 15 = 450 unfavorable."
    },
    {
      "ar": "انحراف معدل الأجر",
      "en": "Labor rate variance",
      "meaningAr": "الفرق بين معدل الأجر الفعلي والمعياري مضروبًا في ساعات العمل الفعلية؛ يحدد اتجاه الملاءمة وفق اصطلاح الإشارة المستخدم.",
      "meaningEn": "Actual hours multiplied by the difference between actual and standard labor rates; favorability depends on the sign convention used.",
      "exampleAr": "بلغت ساعات العمل الفعلية 400 ساعة، ومعدل الأجر الفعلي 22 مقابل معدل معياري 20؛ انحراف معدل الأجر = 400 × (22 − 20) = 800 غير ملائم.",
      "exampleEn": "Actual labor hours are 400 and the actual hourly rate is 22 versus a standard of 20. Labor rate variance = 400 × (22 − 20) = 800 unfavorable."
    },
    {
      "ar": "انحراف سعر المواد المباشرة",
      "en": "Direct materials price variance",
      "meaningAr": "فرق السعر الفعلي عن السعر المعياري مضروبًا في الكمية الفعلية ذات الصلة؛ قد تحسب عند الشراء أو الاستخدام وفق نظام المنشأة.",
      "meaningEn": "The difference between actual and standard material prices multiplied by the relevant actual quantity, measured at purchase or usage depending on the system.",
      "exampleAr": "اشترت المنشأة 800 وحدة بسعر 6 بدلًا من السعر المعياري 5؛ انحراف سعر الشراء = 800 × (6 − 5) = 800 غير ملائم.",
      "exampleEn": "A company purchases 800 units at 6 versus a standard of 5. Purchase price variance = 800 × (6 − 5) = 800 unfavorable."
    },
    {
      "ar": "الدخل المتبقي",
      "en": "Residual income",
      "meaningAr": "ربح القسم ناقص تكلفة رأس المال المستثمر فيه.",
      "meaningEn": "Division profit less a capital charge on invested capital.",
      "exampleAr": "مثال افتراضي: ربح تشغيلي قدره 80,000 وأصول مستثمرة قدرها 500,000 ومعدل مطلوب 10% ينتج عنها دخل متبقٍ قدره 30,000.",
      "exampleEn": "Illustration: Operating profit of 80,000 less a 10% capital charge on invested assets of 500,000 leaves residual income of 30,000."
    },
    {
      "ar": "سعر التحويل",
      "en": "Transfer price",
      "meaningAr": "سعر بيع داخلي بين أقسام المنشأة نفسها.",
      "meaningEn": "Internal selling price between divisions of the same entity.",
      "exampleAr": "مثال افتراضي: إذا نقل قسم الإنتاج 200 قطعة لقسم التجميع بسعر داخلي 30 للقطعة، تبلغ قيمة التحويل بين القسمين 6,000.",
      "exampleEn": "Illustration: If production transfers 200 parts to assembly at an internal price of 30 each, the transfer is recorded between divisions at 6,000."
    }
  ],
  "cost-mgmt": [
    {
      "ar": "التكلفة المتغيرة",
      "en": "Variable cost",
      "meaningAr": "تكلفة يتغير إجماليها مع النشاط ضمن مدى ملائم، مثل المواد المباشرة.",
      "meaningEn": "A cost whose total changes with activity within the relevant range.",
      "exampleAr": "إذا كانت تكلفة المواد المتغيرة 7 للوحدة، فإن إنتاج 1,500 وحدة يتطلب تكلفة متغيرة إجمالية قدرها 10,500، بافتراض ثبات تكلفة الوحدة ضمن مدى النشاط الملائم.",
      "exampleEn": "At a variable material cost of 7 per unit, producing 1,500 units incurs total variable cost of 10,500, assuming constant unit cost within the relevant range."
    },
    {
      "ar": "التكلفة الثابتة",
      "en": "Fixed cost",
      "meaningAr": "تكلفة يبقى إجماليها عادة ثابتًا ضمن مدى نشاط محدد، مثل الإيجار.",
      "meaningEn": "A cost whose total generally stays constant over a defined activity range.",
      "exampleAr": "إيجار المصنع الشهري 12,000 ضمن مدى النشاط الملائم؛ عند إنتاج 2,000 وحدة يبلغ نصيب الوحدة من الإيجار 6، وعند إنتاج 3,000 وحدة يصبح 4، بينما يظل الإجمالي ثابتًا.",
      "exampleEn": "Monthly factory rent is 12,000 within the relevant range. Rent per unit is 6 at 2,000 units and 4 at 3,000 units, while total rent stays constant."
    },
    {
      "ar": "مسبب التكلفة",
      "en": "Cost driver",
      "meaningAr": "عامل يرتبط باستهلاك نشاط أو مورد، مثل عدد مرات إعداد الآلات.",
      "meaningEn": "An activity measure that helps explain resource consumption, such as machine setups.",
      "exampleAr": "إذا بلغت تكلفة نشاط الفحص 18,000 مقابل 300 عملية فحص، فإن معدل تكلفة النشاط = 60 لكل عملية. منتج يتطلب 20 عملية يُحمّل بمبلغ 1,200، بافتراض ملاءمة عدد عمليات الفحص كمسبب للتكلفة.",
      "exampleEn": "Inspection activity costs 18,000 for 300 inspections. The activity rate = 60 per inspection. A product requiring 20 inspections is assigned 1,200, assuming inspection count is an appropriate cost driver."
    },
    {
      "ar": "المصاريف الصناعية المحملة",
      "en": "Applied overhead",
      "meaningAr": "نصيب من المصاريف الصناعية غير المباشرة يُخصص للإنتاج بمعدل تحميل.",
      "meaningEn": "Indirect manufacturing cost assigned to output using an application rate.",
      "exampleAr": "إذا كان معدل تحميل التكاليف الصناعية غير المباشرة المحدد مسبقًا 12 لكل ساعة آلة واستُخدمت 500 ساعة، فإن التكاليف المحملة = 6,000، وقد تختلف عن التكاليف الفعلية.",
      "exampleEn": "At a predetermined manufacturing overhead rate of 12 per machine hour and 500 machine hours used, applied overhead = 6,000; actual overhead may differ."
    },
    {
      "ar": "التصنيع في الوقت المحدد",
      "en": "Just-in-time (JIT)",
      "meaningAr": "نظام سحب يهدف إلى توريد المواد والإنتاج عند الحاجة وتقليل المخزون مع ضبط مخاطر التوريد والجودة.",
      "meaningEn": "A pull system that times procurement and production to actual needs while reducing inventory and managing supply and quality risks.",
      "exampleAr": "يرسل خط التجميع إشارة لإعادة توريد المكونات بحسب الاستهلاك الفعلي بدلًا من تخزين كميات كبيرة مسبقًا. يحد ذلك من المخزون، لكن نجاحه يتطلب توريدًا موثوقًا وجودة مناسبة وخطة للتعامل مع التعطل.",
      "exampleEn": "An assembly line signals replenishment of components based on actual consumption instead of accumulating large stocks in advance. This reduces inventory but requires reliable supply, appropriate quality and contingency plans for disruptions."
    },
    {
      "ar": "التكاليف على أساس الأنشطة",
      "en": "Activity-based costing (ABC)",
      "meaningAr": "منهج يحمّل تكاليف الموارد على الأنشطة ثم على أغراض التكلفة وفق مسببات تعكس استهلاكها.",
      "meaningEn": "A method assigning resource costs to activities and then to cost objects using drivers reflecting consumption.",
      "exampleAr": "تكلفة نشاط إعداد الآلات 24,000 مقابل 120 عملية إعداد؛ معدل النشاط = 200 لكل عملية. منتج يحتاج إلى 15 عملية إعداد يُحمّل بمبلغ 3,000 من هذا النشاط.",
      "exampleEn": "Machine setup activity costs 24,000 for 120 setups. The activity rate = 200 per setup. A product requiring 15 setups is assigned 3,000 of this activity's cost."
    },
    {
      "ar": "مدى النشاط الملائم",
      "en": "Relevant range",
      "meaningAr": "نطاق النشاط الذي تظل فيه افتراضات سلوك التكلفة صالحة تقريبًا خلال الفترة المحددة، وقد تتغير خارجه.",
      "meaningEn": "The activity interval over which cost behavior assumptions remain approximately valid during a specified period.",
      "exampleAr": "إيجار المصنع 18,000 شهريًا ويستوعب حتى 6,000 وحدة. إذا تجاوز الإنتاج 6,000 وحدة فقد يلزم استئجار مساحة إضافية؛ لذلك لا يصح افتراض ثبات الإيجار نفسه خارج مدى الطاقة المتاحة.",
      "exampleEn": "Monthly factory rent is 18,000 and capacity is up to 6,000 units. Production beyond 6,000 units may require additional space, so the same fixed-rent assumption may not hold outside available capacity."
    },
    {
      "ar": "التكاليف المشتركة",
      "en": "Joint costs",
      "meaningAr": "تكاليف عملية إنتاج مشتركة حتى نقطة الانفصال؛ توزيعها على المنتجات لا يجعلها تكاليف تفاضلية لقرار المعالجة اللاحقة.",
      "meaningEn": "Costs of a common production process up to split-off; allocating them to products does not make them differential costs for a further-processing decision.",
      "exampleAr": "إذا زادت إيرادات المعالجة اللاحقة بمقدار 12,000 وزادت تكاليفها بمقدار 9,000، فالمنفعة التفاضلية = 3,000؛ التكاليف المشتركة قبل الانفصال لا تتغير بهذا القرار.",
      "exampleEn": "If further processing adds revenue of 12,000 and costs of 9,000, the incremental benefit is 3,000; pre-split-off joint costs do not change with this decision."
    },
    {
      "ar": "مسبب التكلفة",
      "en": "Cost driver",
      "meaningAr": "مقياس نشاط يفسر سببيًا استهلاك الموارد.",
      "meaningEn": "Activity measure that causally explains resource consumption.",
      "exampleAr": "مثال افتراضي: إذا كانت تكلفة إعداد الآلات تتأثر بعدد مرات الإعداد، فإن تنفيذ 7 عمليات إعداد لمنتج و3 لآخر يحمّل الأول 70% من مجمع التكلفة.",
      "exampleEn": "Illustration: If setup costs are assigned by number of setups, a product requiring seven of ten setups receives 70% of the setup cost pool."
    },
    {
      "ar": "المدى الملائم",
      "en": "Relevant range",
      "meaningAr": "نطاق نشاط تظل فيه افتراضات سلوك التكلفة صالحة.",
      "meaningEn": "Activity range within which cost-behavior assumptions hold.",
      "exampleAr": "مثال افتراضي: إيجار ورشة واحدة ثابت ما دام الإنتاج لا يتجاوز 2,000 وحدة شهريًا. إذا تطلب إنتاج 2,100 وحدة ورشة ثانية، يصبح افتراض ثبات الإيجار غير صالح.",
      "exampleEn": "Illustration: One workshop's rent is fixed up to 2,000 units per month. If 2,100 units require a second workshop, the original fixed-rent assumption no longer applies."
    }
  ],
  "internal-controls": [
    {
      "ar": "الفصل بين المهام (فصل الصلاحيات)",
      "en": "Segregation of duties",
      "meaningAr": "فصل المهام المتعارضة مثل الاعتماد وحيازة الأصول والتسجيل والمراجعة بين أدوار مناسبة للحد من مخاطر الخطأ والاحتيال.",
      "meaningEn": "Separating incompatible duties such as authorization, asset custody, recordkeeping and review to mitigate error and fraud risk.",
      "exampleAr": "يفصل المتجر بين موظف استلام النقد وموظف تسجيل المقبوضات ومن يقوم بمطابقة حساب البنك، لتقليل فرصة إخفاء الخطأ أو الاختلاس.",
      "exampleEn": "A store separates cash custody, receipt recording and bank reconciliation to reduce the opportunity to conceal errors or misappropriation."
    },
    {
      "ar": "رقابة وقائية",
      "en": "Preventive control",
      "meaningAr": "إجراء يسعى لمنع الخطأ قبل وقوعه، مثل صلاحيات الموافقة.",
      "meaningEn": "A control designed to stop an error or unauthorized action before it happens.",
      "exampleAr": "يشترط النظام اعتماد طلب الشراء قبل إصدار أمر الشراء، ويمنع المستخدم غير المخول من تجاوز هذا الإجراء؛ مما يقلل احتمال الشراء غير المعتمد قبل وقوعه.",
      "exampleEn": "A system requires approval of a purchase requisition before issuing a purchase order and blocks unauthorized overrides, reducing the risk of unapproved purchases before they occur."
    },
    {
      "ar": "رقابة اكتشافية",
      "en": "Detective control",
      "meaningAr": "إجراء يكشف الخطأ بعد حدوثه، مثل المطابقة والجرد.",
      "meaningEn": "A control designed to identify problems after they have occurred.",
      "exampleAr": "تُطابق كشوف البنك مع السجلات شهريًا للكشف عن الفروق بعد وقوعها، ثم تُفحص الفروق وتُصحح عند الحاجة؛ المطابقة لا تمنع جميع الأخطاء مسبقًا.",
      "exampleEn": "Monthly bank reconciliations detect discrepancies after they occur; differences are investigated and corrected when needed. Reconciliation does not prevent all errors in advance."
    },
    {
      "ar": "أثر المراجعة",
      "en": "Audit trail",
      "meaningAr": "سجل يبين من أدخل أو غيّر بيانات المعاملة ومتى وكيف.",
      "meaningEn": "A traceable history of who entered or changed transaction data and when.",
      "exampleAr": "عند تعديل فاتورة إلكترونية يحتفظ النظام بمعرف المستخدم ووقت التعديل والقيم السابقة والجديدة؛ يستطيع المراجع تتبع العملية من القيد إلى مستندها والتحقق من تاريخ التغيير.",
      "exampleEn": "When an electronic invoice is amended, the system retains the user ID, timestamp and old and new values, allowing an auditor to trace the entry to its document and review changes."
    },
    {
      "ar": "رقابة تصحيحية",
      "en": "Corrective control",
      "meaningAr": "إجراء لمعالجة أثر خلل اكتشف بالفعل والحد من تكراره، مثل تصحيح السجلات ومعالجة السبب.",
      "meaningEn": "A control that addresses an identified problem and mitigates its recurrence, such as correcting records and remediating causes.",
      "exampleAr": "تكشف مطابقة البنك قيدًا مكررًا؛ بعد التحقق واعتماد التصحيح، يُعكس القيد الزائد وتُعالج أسباب التكرار لتقليل تكرار الخطأ.",
      "exampleEn": "A bank reconciliation identifies a duplicate entry. After verification and approval, the excess entry is reversed and the cause is addressed to reduce recurrence."
    },
    {
      "ar": "تأكيد معقول",
      "en": "Reasonable assurance",
      "meaningAr": "درجة من التأكيد بشأن تحقيق أهداف الرقابة دون ضمان مطلق، بسبب القيود الملازمة للرقابة الداخلية.",
      "meaningEn": "Assurance regarding achievement of control objectives, short of an absolute guarantee because of inherent limitations.",
      "exampleAr": "تستخدم المنشأة صلاحيات اعتماد ومطابقات مستقلة للحد من المدفوعات الخاطئة؛ ومع ذلك قد يؤدي التواطؤ أو تجاوز الإدارة للضوابط إلى عدم اكتشاف خطأ، ولذلك لا توفر الرقابة ضمانًا مطلقًا.",
      "exampleEn": "An organization uses authorization limits and independent reconciliations to reduce erroneous payments. Collusion or management override may still allow errors to go undetected, so internal control cannot provide absolute assurance."
    },
    {
      "ar": "الرقابة التعويضية",
      "en": "Compensating control",
      "meaningAr": "إجراء رقابي بديل يخفف خطرًا عندما يتعذر تنفيذ الرقابة الأصلية؛ وتقييمه يتطلب النظر إلى فعاليته الفعلية.",
      "meaningEn": "An alternative control that mitigates risk when the original control is impracticable; its actual effectiveness must be assessed.",
      "exampleAr": "في منشأة صغيرة يتعذر فصل تسجيل المقبوضات عن حيازتها بالكامل؛ يراجع مالك مستقل عن هاتين المهمتين كشوف البنك والمستندات والمطابقات، ويوثق معالجة الفروق. تقلل المراجعة الخطر إذا كانت فعالة، لكنها لا تضمن إزالته.",
      "exampleEn": "In a small business, cash custody cannot be fully separated from recording receipts. An owner independent of both duties reviews bank statements, supporting documents and reconciliations and documents the resolution of differences. Effective review mitigates risk but does not eliminate it."
    },
    {
      "ar": "ضوابط الوصول",
      "en": "Access controls",
      "meaningAr": "إجراءات تحدد من يمكنه الاطلاع على الأنظمة والبيانات أو تعديلها وفق الصلاحيات الممنوحة والحاجة الوظيفية.",
      "meaningEn": "Measures restricting who may view or modify systems and data according to authorized permissions and business need.",
      "exampleAr": "يستطيع موظف الحسابات إدخال فاتورة، لكن صلاحية اعتماد الدفع منفصلة؛ ويُراجع سجل الصلاحيات عند انتقال الموظفين أو مغادرتهم.",
      "exampleEn": "An accounts clerk can enter an invoice but cannot approve its payment. Access permissions are reviewed when employees transfer or leave."
    },
    {
      "ar": "فصل الصلاحيات",
      "en": "Segregation of duties",
      "meaningAr": "توزيع الاعتماد والتنفيذ والتسجيل على أشخاص مختلفين لمنع الاحتيال والخطأ.",
      "meaningEn": "Splitting authorisation, execution and recording among different people.",
      "exampleAr": "مثال افتراضي: يعتمد مسؤول المشتريات الفاتورة، ويطلق موظف آخر الدفع، ويراجع موظف مستقل كشف البنك؛ فلا ينفرد شخص واحد بتنفيذ المعاملة والتحقق منها.",
      "exampleEn": "Illustration: One employee approves an invoice, another releases payment, and an independent employee reconciles the bank statement; no one controls the transaction and its review."
    },
    {
      "ar": "خطوط الدفاع",
      "en": "Lines of defense",
      "meaningAr": "الإدارة التشغيلية أولًا، وظائف المخاطر والامتثال ثانيًا، المراجعة الداخلية ثالثًا.",
      "meaningEn": "Operations first, risk and compliance second, internal audit third.",
      "exampleAr": "مثال افتراضي: في إدارة مخزون افتراضية، ينفذ فريق التشغيل الضوابط، ويراقب فريق المخاطر الالتزام بها، ويقدم التدقيق الداخلي تأكيدًا مستقلًا حول فعاليتها.",
      "exampleEn": "Illustration: For inventory, operations runs the controls, risk staff monitor adherence, and internal audit independently assesses whether the controls work."
    }
  ],
  "technology-analytics": [
    {
      "ar": "جودة البيانات",
      "en": "Data quality",
      "meaningAr": "مدى اكتمال البيانات ودقتها واتساقها وملاءمتها لغرض التحليل.",
      "meaningEn": "How complete, accurate, consistent and fit-for-purpose data are.",
      "exampleAr": "يظهر رقم فاتورة مكرر في ملف المبيعات؛ يتحقق المحاسب من المصدر قبل حذف السجل لأن التكرار الظاهري قد يمثل عملية صحيحة أو خطأ في الإدخال.",
      "exampleEn": "An invoice number appears twice in a sales file. The accountant verifies the source before removing a record because apparent duplication may be valid or an input error."
    },
    {
      "ar": "الانحدار",
      "en": "Regression",
      "meaningAr": "أسلوب يقدّر العلاقة الإحصائية بين متغير تابع ومؤثرات؛ لا يثبت السببية وحده.",
      "meaningEn": "A statistical model of associations between variables that does not establish causality by itself.",
      "exampleAr": "يستخدم المحاسب بيانات تاريخية لتقدير تكلفة الصيانة وفق ساعات التشغيل. إذا كان النموذج المقدر 2,000 + 3 × ساعات التشغيل، فالتكلفة المتوقعة عند 1,000 ساعة = 5,000، ضمن نطاق ملاءمة النموذج.",
      "exampleEn": "An accountant estimates maintenance cost using historical machine hours. If the fitted model is 2,000 + 3 × machine hours, predicted cost at 1,000 hours = 5,000, within the model's applicable range."
    },
    {
      "ar": "حوكمة البيانات",
      "en": "Data governance",
      "meaningAr": "تحديد مالكي البيانات ومسموحيات الوصول والتعريفات وقواعد الجودة.",
      "meaningEn": "Rules for data ownership, access, definitions and quality control.",
      "exampleAr": "تحدد المنشأة مالكًا لبيانات الموردين ومسؤولًا عن اعتماد التغييرات وتضع قواعد للاحتفاظ بالبيانات؛ لضمان المساءلة واتساق إدارة البيانات.",
      "exampleEn": "An organization assigns an owner for supplier data, defines who approves changes and sets retention rules to establish accountability and consistent data management."
    },
    {
      "ar": "الأتمتة",
      "en": "Automation",
      "meaningAr": "تنفيذ خطوات متكررة بواسطة نظام، مع ضرورة اختبار المدخلات والاستثناءات.",
      "meaningEn": "Using a system for repeatable tasks while validating inputs and exceptions.",
      "exampleAr": "يطابق النظام فواتير الموردين بأوامر الشراء ومستندات الاستلام تلقائيًا وفق قواعد محددة، ويحيل حالات اختلاف الكمية أو السعر للمراجعة البشرية بدلًا من اعتمادها بلا تحقق.",
      "exampleEn": "A system automatically matches supplier invoices against purchase orders and receiving documents using defined rules, routing quantity or price discrepancies for human review rather than approving them without verification."
    },
    {
      "ar": "تخطيط موارد المنشأة",
      "en": "Enterprise resource planning (ERP)",
      "meaningAr": "منصة تدمج عمليات المنشأة وبياناتها عبر نظم مترابطة؛ نجاحها يعتمد على جودة البيانات والتنفيذ والرقابة.",
      "meaningEn": "An integrated platform connecting organizational processes and data; its success depends on implementation, data quality and controls.",
      "exampleAr": "عند اعتماد استلام مواد في نظام متكامل، تتحدث سجلات المخزون وترتبط العملية بأمر الشراء ومطابقة فاتورة المورد، وفق إعدادات النظام. تقل إعادة إدخال البيانات، لكن تظل الصلاحيات وجودة البيانات ضرورية.",
      "exampleEn": "In an integrated system, approved receipt of materials updates inventory records and links the transaction to the purchase order and supplier invoice matching, depending on configuration. Duplicate entry is reduced, but access controls and data quality remain essential."
    },
    {
      "ar": "التحليلات التنبؤية",
      "en": "Predictive analytics",
      "meaningAr": "استخدام البيانات والنماذج لتقدير نتائج مستقبلية محتملة دون ضمان تحققها أو إثبات السببية.",
      "meaningEn": "Use of data and models to estimate possible future outcomes without guaranteeing them or establishing causation.",
      "exampleAr": "يستخدم متجر سجل المبيعات والموسمية لتوقع الطلب في الشهر المقبل، ويقارن التوقع بالمبيعات الفعلية لاحقًا لتحسين النموذج؛ فالنتيجة تقدير وليست ضمانًا.",
      "exampleEn": "A retailer uses historical sales and seasonality to forecast next month's demand, then compares the forecast with actual sales to improve the model. The prediction is an estimate, not a guarantee."
    },
    {
      "ar": "التحليلات الوصفية",
      "en": "Descriptive analytics",
      "meaningAr": "تلخيص البيانات التاريخية أو الحالية لتوضيح ما حدث، دون أن يحدد ذلك وحده السبب أو يتنبأ بالمستقبل.",
      "meaningEn": "Summarizing historical or current data to explain what happened, without by itself establishing why or predicting future outcomes.",
      "exampleAr": "يلخص المحاسب المبيعات الشهرية حسب الفرع والمنتج لعرض الاتجاهات الفعلية؛ إذا بلغت المبيعات 100,000 ثم 110,000 فإن الزيادة = 10%، دون أن يثبت الملخص سبب الزيادة أو يتنبأ بالمستقبل.",
      "exampleEn": "An accountant summarizes monthly sales by branch and product to show actual trends. Sales rising from 100,000 to 110,000 represent a 10% increase; the summary does not establish its cause or predict the future."
    },
    {
      "ar": "التحليلات التوجيهية",
      "en": "Prescriptive analytics",
      "meaningAr": "استخدام النماذج والبيانات لتقييم الإجراءات الممكنة واقتراح قرارات في ضوء الأهداف والقيود، دون ضمان النتيجة.",
      "meaningEn": "Use of models and data to evaluate possible actions and recommend decisions given objectives and constraints, without guaranteeing outcomes.",
      "exampleAr": "يختار نموذج تخطيط الإنتاج مزيج المنتجات الذي يعظم هامش المساهمة في حدود ساعات الآلات والطلب المتوقع، وتبقى النتيجة مرتبطة بصحة الافتراضات.",
      "exampleEn": "A production planning model recommends the product mix maximizing contribution margin subject to machine hours and expected demand; the recommendation depends on its assumptions."
    },
    {
      "ar": "التحليلات التشخيصية",
      "en": "Diagnostic analytics",
      "meaningAr": "تحليل يبحث في البيانات لتفسير أسباب حدوث نتيجة معيّنة.",
      "meaningEn": "Analysis explaining why an outcome occurred.",
      "exampleAr": "مثال افتراضي: بعد ارتفاع المرتجعات، حلل فريق بيانات الطلبات بحسب نوع التغليف، فوجد الزيادة متركزة في نوع محدد وبدأ التحقق من علاقته بالتلف.",
      "exampleEn": "Illustration: After returns increased, a team segmented orders by packaging type, found the increase concentrated in one type and investigated whether it contributed to damage."
    },
    {
      "ar": "حوكمة البيانات",
      "en": "Data governance",
      "meaningAr": "سياسات ومسؤوليات تضمن جودة البيانات وأمنها واستخدامها الصحيح.",
      "meaningEn": "Policies and accountabilities ensuring data quality, security and proper use.",
      "exampleAr": "مثال افتراضي: تحدد منشأة مسؤولًا عن بيانات الموردين، وتوثق قواعد تعديل الحسابات البنكية، وتحصر الوصول في الأدوار المخوّلة وتراجع جودة السجل دوريًا.",
      "exampleEn": "Illustration: An entity assigns ownership of supplier data, documents bank-detail change rules, limits access to authorized roles and periodically checks record quality."
    }
  ],
  "financial-statement-analysis": [
    {
      "ar": "السيولة",
      "en": "Liquidity",
      "meaningAr": "القدرة على سداد الالتزامات القريبة عند استحقاقها.",
      "meaningEn": "Ability to meet near-term payments when they fall due.",
      "exampleAr": "لدى منشأة نقد متاح 30,000 والتزامات مستحقة فورًا 50,000 ولا توجد مصادر نقدية فورية أخرى؛ تبلغ فجوة النقد الحالية 20,000 رغم احتمال امتلاكها أصولًا أخرى طويلة الأجل.",
      "exampleEn": "A company has 30,000 in available cash and 50,000 in immediately due obligations, with no other immediate cash sources. The current cash shortfall is 20,000 despite possible ownership of other long-term assets."
    },
    {
      "ar": "الملاءة",
      "en": "Solvency",
      "meaningAr": "قدرة المنشأة على تحمل التزاماتها وتمويلها على المدى الطويل.",
      "meaningEn": "Capacity to sustain borrowing and financial obligations over the long term.",
      "exampleAr": "إجمالي الأصول 900,000 وإجمالي الالتزامات 540,000؛ نسبة الالتزامات إلى الأصول = 60%. تُستخدم النسبة مؤشرًا للملاءة مع تحليل آجال الديون والتدفقات النقدية والقدرة على خدمة الدين.",
      "exampleEn": "Total assets are 900,000 and total liabilities are 540,000. Liabilities to assets = 60%. This is one solvency indicator, to be interpreted alongside debt maturities, cash flows and debt-service capacity."
    },
    {
      "ar": "هامش الربح",
      "en": "Profit margin",
      "meaningAr": "نسبة ربح محدد إلى المبيعات، مع ضرورة معرفة مستوى الربح المستخدم.",
      "meaningEn": "A selected profit measure divided by sales; always identify which profit level.",
      "exampleAr": "صافي الدخل 45,000 وصافي المبيعات 300,000؛ هامش صافي الربح = 15%، ويجب تمييزه عن هامش الربح الإجمالي وهامش التشغيل.",
      "exampleEn": "Net income is 45,000 and net sales are 300,000. Net profit margin = 15%; distinguish it from gross and operating profit margins."
    },
    {
      "ar": "جودة الأرباح",
      "en": "Earnings quality",
      "meaningAr": "مدى استدامة الربح وارتباطه بالتشغيل والتحصيل وتقديرات المحاسبة.",
      "meaningEn": "How sustainable earnings are and how they relate to operations, cash and estimates.",
      "exampleAr": "سجلت شركة صافي ربح 100,000 يتضمن مكسبًا غير متكرر من بيع أصل قدره 40,000 بعد الضريبة؛ الربح بعد استبعاد هذا المكسب = 60,000. يساعد التحليل في تقييم الاستدامة، لكنه لا يكفي وحده للحكم على جودة الأرباح.",
      "exampleEn": "A company's net income of 100,000 includes a nonrecurring after-tax gain of 40,000 from an asset sale. Income excluding this gain = 60,000. This helps assess sustainability but is not sufficient by itself to establish earnings quality."
    },
    {
      "ar": "رأس المال العامل",
      "en": "Working capital",
      "meaningAr": "الأصول المتداولة ناقص الالتزامات المتداولة؛ لا يمثل بالضرورة نقدًا متاحًا بالكامل.",
      "meaningEn": "Current assets less current liabilities; it does not necessarily represent immediately available cash.",
      "exampleAr": "الأصول المتداولة 250,000 والالتزامات المتداولة 170,000؛ صافي رأس المال العامل = 80,000، لكنه ليس بالضرورة نقدًا متاحًا.",
      "exampleEn": "Current assets are 250,000 and current liabilities are 170,000. Net working capital = 80,000, which is not necessarily available cash."
    },
    {
      "ar": "معدل دوران المخزون",
      "en": "Inventory turnover",
      "meaningAr": "تكلفة المبيعات مقسومة على متوسط المخزون للفترة؛ يفسر في ضوء الصناعة وسياسة المخزون.",
      "meaningEn": "Cost of goods sold divided by average inventory for the period, interpreted in its industry and inventory-policy context.",
      "exampleAr": "تكلفة المبيعات السنوية 360,000 ومتوسط المخزون 60,000؛ معدل دوران المخزون = 6 مرات سنويًا. يُفسّر المعدل في ضوء طبيعة النشاط ومستوى توافر البضائع.",
      "exampleEn": "Annual cost of goods sold is 360,000 and average inventory is 60,000. Inventory turnover = 6 times per year. Interpret the ratio in light of the business and stock availability."
    },
    {
      "ar": "نسبة التداول",
      "en": "Current ratio",
      "meaningAr": "الأصول المتداولة مقسومة على الالتزامات المتداولة عندما يكون المقام غير صفري؛ ولا تكفي وحدها للحكم على القدرة على السداد.",
      "meaningEn": "Current assets divided by current liabilities when the denominator is nonzero; the ratio alone does not establish payment capacity.",
      "exampleAr": "الأصول المتداولة 180,000 والالتزامات المتداولة 120,000؛ نسبة التداول = 1.5 مرة، لكنها لا تثبت وحدها قدرة المنشأة على السداد في موعد الاستحقاق.",
      "exampleEn": "Current assets are 180,000 and current liabilities are 120,000. Current ratio = 1.5 times, but this alone does not establish ability to pay obligations when due."
    },
    {
      "ar": "دورة التحويل النقدي",
      "en": "Cash conversion cycle",
      "meaningAr": "متوسط أيام بقاء المخزون زائد متوسط أيام تحصيل الذمم المدينة ناقص متوسط أيام سداد الذمم الدائنة التجارية.",
      "meaningEn": "Average inventory days plus average receivables days minus average trade payables days.",
      "exampleAr": "إذا كانت أيام المخزون 50 وأيام التحصيل 30 وأيام سداد الموردين 40، فدورة التحويل النقدي = 50 + 30 − 40 = 40 يومًا.",
      "exampleEn": "With 50 inventory days, 30 receivables days and 40 trade payables days, the cash conversion cycle = 50 + 30 − 40 = 40 days."
    },
    {
      "ar": "دورة تحويل النقد",
      "en": "Cash conversion cycle",
      "meaningAr": "أيام الذمم زائد أيام المخزون ناقص أيام الدائنين.",
      "meaningEn": "Receivable days plus inventory days less payable days.",
      "exampleAr": "مثال افتراضي: إذا بقي المخزون 38 يومًا، واستغرق التحصيل 27 يومًا، وسُددت مستحقات الموردين بعد 30 يومًا، بلغت دورة تحويل النقد 35 يومًا.",
      "exampleEn": "Illustration: With 38 inventory days, 27 receivable days and 30 payable days, the cash conversion cycle is 35 days."
    },
    {
      "ar": "جودة الأرباح",
      "en": "Earnings quality",
      "meaningAr": "مدى اتساق الربح مع التدفق النقدي وقابليته للتكرار.",
      "meaningEn": "How well profit converts to cash and can recur.",
      "exampleAr": "مثال افتراضي: ارتفع الربح بسبب مكسب غير متكرر من بيع آلة، بينما لم يتحسن النشاط المعتاد. يفصل المحلل ذلك المكسب عند تقييم استدامة الأرباح.",
      "exampleEn": "Illustration: Profit rose because of a one-off gain on selling a machine while normal operations did not improve. An analyst separates the gain when assessing earnings persistence."
    }
  ],
  "corporate-finance": [
    {
      "ar": "تكلفة رأس المال",
      "en": "Cost of capital",
      "meaningAr": "العائد المطلوب من ممولي الشركة مقابل مخاطر التمويل.",
      "meaningEn": "The return required by providers of capital in view of financing risk.",
      "exampleAr": "إذا كان مشروع مماثل لمخاطر أعمال الشركة يتطلب عائدًا قدره 9%، فيمكن استخدام هذا المعدل لتقييم تدفقاته المتسقة مع أساسه. لا يعني ذلك استخدام 9% لكل مشروع مهما اختلفت مخاطره.",
      "exampleEn": "If a project with risk comparable to the firm's operations requires a 9% return, that rate may be used to evaluate cash flows on a consistent basis. This does not justify applying 9% to every project regardless of risk."
    },
    {
      "ar": "هيكل رأس المال",
      "en": "Capital structure",
      "meaningAr": "مزيج الدين وحقوق الملكية الذي تموّل به المنشأة نفسها.",
      "meaningEn": "The mix of debt and equity used to finance the business.",
      "exampleAr": "تمول شركة أعمالها بدين قيمته السوقية 400,000 وحقوق ملكية قيمتها السوقية 600,000؛ يبلغ وزن الدين 40% ووزن حقوق الملكية 60% من مجموع هذين المصدرين.",
      "exampleEn": "A company finances operations with debt of market value 400,000 and equity of market value 600,000. Debt and equity weights are 40% and 60% of these two funding sources."
    },
    {
      "ar": "العائد",
      "en": "Yield",
      "meaningAr": "مقياس عائد الاستثمار، وتتغير صيغته بحسب ما يُحتسب من تدفقات وقيمة.",
      "meaningEn": "A return measure whose formula depends on which cash flows and value are considered.",
      "exampleAr": "سند يدفع فائدة سنوية ثابتة قدرها 600 ويتداول بسعر 10,000؛ العائد الجاري = 6%. لا يشمل هذا المقياس الربح أو الخسارة عند الاستحقاق ولا يمثل بالضرورة العائد حتى الاستحقاق.",
      "exampleEn": "A bond pays fixed annual interest of 600 and trades at 10,000. Current yield = 6%. This measure excludes gains or losses at maturity and is not necessarily the yield to maturity."
    },
    {
      "ar": "التحوط",
      "en": "Hedging",
      "meaningAr": "إجراء لتقليل أثر تغير غير مرغوب في سعر أو عملة أو فائدة.",
      "meaningEn": "An action to reduce unwanted exposure to price, currency or interest-rate changes.",
      "exampleAr": "تتوقع شركة دفع 100,000 دولار لمورد أجنبي بعد ثلاثة أشهر؛ تتعاقد على شراء المبلغ بسعر صرف آجل محدد لتقليل تعرضها لتقلب سعر الصرف، مع بقاء مخاطر أخرى وشروط العقد.",
      "exampleEn": "A company expects to pay a foreign supplier 100,000 dollars in three months. It contracts to buy that amount at a fixed forward exchange rate to reduce currency exposure, while other risks and contract terms remain."
    },
    {
      "ar": "المتوسط المرجح لتكلفة رأس المال",
      "en": "Weighted average cost of capital (WACC)",
      "meaningAr": "متوسط تكلفة مصادر التمويل بأوزانها المناسبة، مع مراعاة الأثر الضريبي للدين عند انطباقه.",
      "meaningEn": "Weighted average cost of financing sources, reflecting the tax effect of debt where applicable.",
      "exampleAr": "إذا كانت أوزان التمويل بالقيمة السوقية 60% حقوق ملكية بتكلفة 10% و40% دين بتكلفة بعد الضريبة 5%، فإن المتوسط المرجح = 8%.",
      "exampleEn": "With market-value weights of 60% equity costing 10% and 40% debt costing 5% after tax, WACC = 8%."
    },
    {
      "ar": "الرافعة المالية",
      "en": "Financial leverage",
      "meaningAr": "استخدام التمويل ذي التكلفة الثابتة بما قد يضخم عوائد المساهمين أو خسائرهم ويزيد المخاطر.",
      "meaningEn": "Use of fixed-charge financing that can amplify shareholder returns or losses and increase risk.",
      "exampleAr": "في مثال مبسط، الربح قبل الفوائد والضرائب 90,000 والفوائد الثابتة 30,000؛ الربح قبل الضريبة = 60,000، ودرجة الرافعة المالية = 1.5 عند هذا المستوى، دون توزيعات أسهم ممتازة.",
      "exampleEn": "In a simple case, EBIT is 90,000 and fixed interest is 30,000. Pre-tax income = 60,000 and degree of financial leverage = 1.5 at this level, with no preferred dividends."
    },
    {
      "ar": "الرافعة التشغيلية",
      "en": "Operating leverage",
      "meaningAr": "حساسية الربح التشغيلي لتغير المبيعات نتيجة وجود تكاليف تشغيلية ثابتة، مع ثبات الافتراضات الأخرى ذات الصلة.",
      "meaningEn": "Sensitivity of operating income to sales changes arising from fixed operating costs, other relevant assumptions held constant.",
      "exampleAr": "هامش المساهمة 120,000 والربح التشغيلي 40,000 عند مستوى المبيعات الحالي؛ درجة الرافعة التشغيلية = 3. إذا زادت المبيعات 5% مع ثبات الأسعار والتكاليف ومزيج البيع، يرتفع الربح التشغيلي 15%.",
      "exampleEn": "Contribution margin is 120,000 and operating income is 40,000 at current sales. Degree of operating leverage = 3. A 5% sales increase raises operating income by 15%, assuming unchanged prices, cost behavior and sales mix."
    },
    {
      "ar": "تكلفة حقوق الملكية",
      "en": "Cost of equity",
      "meaningAr": "معدل العائد المطلوب من المستثمرين في حقوق الملكية مقابل المخاطر، وهو تقدير اقتصادي وليس مصروف فوائد تعاقديًا.",
      "meaningEn": "The return required by equity investors for bearing risk; an economic estimate rather than a contractual interest expense.",
      "exampleAr": "وفق نموذج CAPM، إذا كان العائد الخالي من المخاطر 4% وبيتا 1.2 وعلاوة مخاطر السوق 5%، فإن تكلفة حقوق الملكية المقدرة = 4% + 1.2 × 5% = 10%.",
      "exampleEn": "Under CAPM, a 4% risk-free rate, beta of 1.2 and 5% market risk premium imply an estimated cost of equity = 4% + 1.2 × 5% = 10%."
    },
    {
      "ar": "تكلفة رأس المال المرجحة",
      "en": "WACC",
      "meaningAr": "متوسط تكلفة الدين بعد الضريبة والملكية بأوزان القيمة السوقية.",
      "meaningEn": "Market-weighted average of after-tax debt cost and equity cost.",
      "exampleAr": "مثال افتراضي: بافتراض تمويل 60% بحقوق ملكية تكلفتها 10% و40% بدين تكلفته بعد الضريبة 5%، يكون المتوسط المرجح لتكلفة رأس المال 8%.",
      "exampleEn": "Illustration: With 60% equity costing 10% and 40% debt costing 5% after tax, the weighted average cost of capital is 8%."
    },
    {
      "ar": "بيتا",
      "en": "Beta",
      "meaningAr": "حساسية عائد أصل لعائد السوق في الخطر المنتظم.",
      "meaningEn": "Sensitivity of an asset's return to market return for systematic risk.",
      "exampleAr": "مثال افتراضي: إذا كانت بيتا سهم في نموذج مبسط 1.2، ارتبط تغير عائد السوق الزائد بنقطة مئوية واحدة بتغير مقدّر قدره 1.2 نقطة في عائد السهم الزائد، وليس نتيجة مضمونة.",
      "exampleEn": "Illustration: With an estimated beta of 1.2, a one-percentage-point change in the market's excess return corresponds to an estimated 1.2-point change in the stock's excess return, not a guaranteed outcome."
    }
  ],
  "decision-analysis": [
    {
      "ar": "هامش المساهمة",
      "en": "Contribution margin",
      "meaningAr": "المبيعات ناقص التكاليف المتغيرة، أو سعر بيع الوحدة ناقص تكلفتها المتغيرة عند القياس للوحدة؛ يساهم الهامش في تغطية الثابت ثم الربح.",
      "meaningEn": "Sales less variable costs, or unit selling price less unit variable cost when measured per unit; available to cover fixed costs and then profit.",
      "exampleAr": "سعر البيع 80 للوحدة والتكلفة المتغيرة الإجمالية للوحدة 50؛ هامش المساهمة للوحدة = 30، ونسبته إلى سعر البيع = 37.5%، قبل تغطية التكاليف الثابتة.",
      "exampleEn": "Selling price is 80 per unit and total variable cost per unit is 50. Unit contribution margin = 30, or 37.5% of sales price, before covering fixed costs."
    },
    {
      "ar": "تكلفة الفرصة البديلة",
      "en": "Opportunity cost",
      "meaningAr": "منفعة تفقدها الشركة عندما تختار بديلًا بدل أفضل استخدام آخر متاح.",
      "meaningEn": "The benefit given up by choosing one option over the best available alternative.",
      "exampleAr": "تستطيع منشأة تأجير مساحة غير مستخدمة بمبلغ 18,000 سنويًا أو استخدامها في مشروع خاص؛ إيراد الإيجار الصافي المتنازل عنه هو تكلفة الفرصة البديلة إذا كان 18,000 صافيًا وقابلًا للتحقق.",
      "exampleEn": "A company can rent unused space for 18,000 per year or use it in a project. Forgone net rent is the opportunity cost if 18,000 is net and achievable."
    },
    {
      "ar": "التكلفة الغارقة",
      "en": "Sunk cost",
      "meaningAr": "تكلفة وقعت في الماضي ولا يمكن تغييرها بالقرار الحالي.",
      "meaningEn": "A past cost that cannot be changed by the present decision.",
      "exampleAr": "دفعت المنشأة 20,000 لدراسة مشروع غير قابلة للاسترداد؛ لا تدخل هذه التكلفة الماضية في قرار استمرار المشروع أو إلغائه، الذي يعتمد على التدفقات المستقبلية المختلفة بين البدائل.",
      "exampleEn": "A company has paid 20,000 for a nonrefundable project study. This past cost is excluded from the continue-or-cancel decision, which depends on future cash flows differing between alternatives."
    },
    {
      "ar": "التكلفة الملائمة",
      "en": "Relevant cost",
      "meaningAr": "تكلفة مستقبلية تختلف بين البدائل المقارنة.",
      "meaningEn": "A future cost that differs between the alternatives being compared.",
      "exampleAr": "يتطلب تصنيع مكون مستقبليًا تكلفة متغيرة 28 للوحدة وتكلفة ثابتة قابلة للتجنب 4 للوحدة، مقابل سعر شراء 35؛ تكلفة التصنيع ذات الصلة = 32، ووفر التصنيع = 3 للوحدة، بافتراض عدم وجود تكلفة فرصة بديلة أو فروق أخرى.",
      "exampleEn": "Making a component requires future variable cost of 28 per unit and avoidable fixed cost of 4 per unit, versus a purchase price of 35. Relevant make cost = 32, saving 3 per unit, assuming no opportunity cost or other differences."
    },
    {
      "ar": "نقطة التعادل",
      "en": "Break-even point",
      "meaningAr": "مستوى النشاط الذي تتساوى عنده الإيرادات والتكاليف الكلية وفق افتراضات التحليل.",
      "meaningEn": "The activity level at which total revenue equals total costs under the assumptions of the analysis.",
      "exampleAr": "سعر بيع الوحدة 50 وتكلفتها المتغيرة 30 والتكاليف الثابتة 40,000؛ نقطة التعادل = 2,000 وحدة، بافتراض ثبات السعر والتكاليف ضمن المدى الملائم.",
      "exampleEn": "Unit selling price is 50, variable cost is 30 and fixed costs are 40,000. Break-even volume = 2,000 units, assuming stable prices and costs within the relevant range."
    },
    {
      "ar": "التكلفة التفاضلية",
      "en": "Differential cost",
      "meaningAr": "الفرق في التكلفة بين بديلين؛ لا تكون التكلفة ذات صلة بالقرار إلا إذا كانت مستقبلية ومختلفة.",
      "meaningEn": "The cost difference between alternatives; decision relevance requires a future cost that differs between them.",
      "exampleAr": "تكلفة بديل أول مستقبلية قدرها 45,000 وتكلفة بديل ثانٍ 38,000؛ الفرق في التكلفة = 7,000 لصالح البديل الثاني. لا يُحسم الاختيار قبل مقارنة الإيرادات والجودة والمخاطر وأي آثار أخرى مختلفة.",
      "exampleEn": "One alternative has a future cost of 45,000 and another costs 38,000. Differential cost = 7,000 in favor of the second alternative. The decision also requires comparing revenue, quality, risk and other differing effects."
    },
    {
      "ar": "التكلفة القابلة للتجنب",
      "en": "Avoidable cost",
      "meaningAr": "تكلفة يمكن التخلص منها كليًا أو جزئيًا باختيار بديل معين؛ الجزء الذي يستمر ليس قابلًا للتجنب في ذلك القرار.",
      "meaningEn": "A cost that can be eliminated in whole or in part by choosing an alternative; the remaining portion is not avoidable in that decision.",
      "exampleAr": "عند دراسة إغلاق قسم، تبلغ تكاليفه الثابتة 50,000، منها 18,000 ستستمر بعد الإغلاق؛ التكلفة الثابتة القابلة للتجنب = 32,000. ويُقارن الوفر أيضًا بهامش المساهمة المفقود والآثار الأخرى.",
      "exampleEn": "When considering a department closure, its fixed costs are 50,000, of which 18,000 would continue after closure. Avoidable fixed cost = 32,000. Compare this saving with lost contribution margin and other effects."
    },
    {
      "ar": "هامش الأمان",
      "en": "Margin of safety",
      "meaningAr": "الفرق بين المبيعات الفعلية أو المتوقعة ومبيعات نقطة التعادل، ويمكن التعبير عنه بالوحدات أو القيمة أو النسبة.",
      "meaningEn": "The difference between actual or expected sales and break-even sales, expressed in units, revenue or as a percentage.",
      "exampleAr": "المبيعات 150,000 ومبيعات التعادل 120,000؛ هامش الأمان = 30,000، ونسبته إلى المبيعات الفعلية = 20%.",
      "exampleEn": "Actual sales are 150,000 and break-even sales are 120,000. Margin of safety = 30,000, or 20% of actual sales."
    },
    {
      "ar": "التكلفة الملائمة",
      "en": "Relevant cost",
      "meaningAr": "تكلفة مستقبلية يتغيّر مقدارها بحسب البديل الذي يُختار.",
      "meaningEn": "Future cost that differs between alternatives.",
      "exampleAr": "مثال افتراضي: تكلفة شراء قطعة مستقبلًا 9,000، وتكلفة تصنيعها التي يمكن تجنبها بالشراء 7,000. الإيجار القائم لا يتغير بين الخيارين، لذا فرق التكلفة الملائمة 2,000 ولا يدخل الإيجار في المقارنة.",
      "exampleEn": "Illustration: A component would cost 9,000 to buy, and its avoidable cost to make is 7,000. Existing rent is unchanged either way; it is excluded from the comparison, leaving a relevant cost difference of 2,000."
    },
    {
      "ar": "هامش الأمان",
      "en": "Margin of safety",
      "meaningAr": "المبيعات الفعلية ناقص مبيعات التعادل.",
      "meaningEn": "The difference between actual sales and break-even sales, measured on the same basis.",
      "exampleAr": "مثال افتراضي: باعت منشأة 1,350 وحدة خلال الشهر، وكانت مبيعات التعادل 1,000 وحدة. هامش الأمان الفعلي 350 وحدة، وهو مقدار انخفاض المبيعات الذي يوصلها إلى التعادل.",
      "exampleEn": "Illustration: An entity sold 1,350 units during the month, while break-even sales were 1,000 units. Its actual margin of safety was 350 units, the decline in sales that would bring it to break-even."
    }
  ],
  "risk-mgmt": [
    {
      "ar": "الخطر الكامن",
      "en": "Inherent risk",
      "meaningAr": "مستوى التعرض قبل إجراءات المعالجة والرقابة.",
      "meaningEn": "Risk exposure before specific controls or responses are applied.",
      "exampleAr": "يواجه متجر يتعامل بكميات كبيرة من النقد خطر السرقة قبل النظر إلى الكاميرات والمطابقات والإجراءات الرقابية؛ يمثل هذا التعرض الخطر الملازم قبل مراعاة الضوابط.",
      "exampleEn": "A cash-intensive retailer faces theft risk before considering cameras, reconciliations and other controls. This exposure represents inherent risk before considering controls."
    },
    {
      "ar": "الخطر المتبقي",
      "en": "Residual risk",
      "meaningAr": "مستوى الخطر الذي يبقى بعد تنفيذ إجراءات الاستجابة.",
      "meaningEn": "The risk remaining after controls and responses are in place.",
      "exampleAr": "بعد تطبيق ضوابط المصادقة ومراجعة الصلاحيات يبقى احتمال اختراق الحسابات قائمًا؛ الخطر المتبقي هو التعرض الذي يستمر بعد مراعاة أثر الضوابط.",
      "exampleEn": "After implementing authentication controls and access reviews, account compromise remains possible. Residual risk is the exposure remaining after considering the effects of controls."
    },
    {
      "ar": "شهية المخاطر",
      "en": "Risk appetite",
      "meaningAr": "نوع ومستوى المخاطر التي تقبلها المنشأة لتحقيق أهدافها.",
      "meaningEn": "The type and amount of risk an organization is willing to accept in pursuit of objectives.",
      "exampleAr": "تحدد الإدارة استعدادها لقبول تقلبات محدودة في عوائد استثمار فائض النقد، وتمنع توجيه الأموال اللازمة للرواتب إلى استثمارات عالية المخاطر؛ يعكس ذلك مستوى المخاطر المقبول لتحقيق الأهداف.",
      "exampleEn": "Management is willing to accept limited volatility in returns on surplus cash but prohibits exposing payroll funds to high-risk investments. This reflects the risk it is willing to accept in pursuing objectives."
    },
    {
      "ar": "الخسارة المتوقعة",
      "en": "Expected loss",
      "meaningAr": "متوسط الخسائر المحتملة المرجح باحتمالات حدوثها؛ لا يعني خسارة مؤكدة.",
      "meaningEn": "A probability-weighted average of possible loss amounts, not a guaranteed loss.",
      "exampleAr": "في نموذج مبسط، إذا كان احتمال وقوع خسارة 10% وقيمتها عند الوقوع 50,000، فإن الخسارة المتوقعة = 5,000، وليست حدًا أقصى للخسارة.",
      "exampleEn": "In a simple model with a 10% probability of a loss of 50,000, expected loss = 5,000, not the maximum possible loss."
    },
    {
      "ar": "تقييم المخاطر",
      "en": "Risk assessment",
      "meaningAr": "تحديد المخاطر وتحليل احتمالها وأثرها وتقييمها بالنسبة للأهداف ومعايير المخاطر.",
      "meaningEn": "Identification, analysis and evaluation of risks in relation to objectives and risk criteria.",
      "exampleAr": "تحدد شركة خطر توقف التوريد، وتقيّم احتمال حدوثه وأثره على الإنتاج، ثم تقارن مستوى الخطر بمعاييرها وتحدد أولويات المعالجة. وتعيد التقييم عند تغير ظروف الموردين.",
      "exampleEn": "A company identifies supply disruption risk, assesses its likelihood and impact on production, compares the risk level with its criteria and prioritizes responses. It reassesses when supplier conditions change."
    },
    {
      "ar": "تحليل الحساسية",
      "en": "Sensitivity analysis",
      "meaningAr": "تغيير افتراض أو مدخل مع تثبيت الباقي غالبًا لمعرفة أثره على النتيجة دون تقدير احتمال وقوعه بالضرورة.",
      "meaningEn": "Varying an assumption or input, often holding others constant, to examine its effect without necessarily assigning probabilities.",
      "exampleAr": "صافي القيمة الحالية الأساسي 20,000، وينخفض إلى 8,000 عند خفض سعر البيع وحده بنسبة 5% مع ثبات بقية الافتراضات؛ يوضح الانخفاض 12,000 حساسية المشروع للسعر، لا احتمال وقوعه.",
      "exampleEn": "Base NPV is 20,000 and falls to 8,000 when selling price alone decreases by 5%, other assumptions unchanged. The decline of 12,000 illustrates price sensitivity, not its probability."
    },
    {
      "ar": "تحمل المخاطر",
      "en": "Risk tolerance",
      "meaningAr": "حدود التباين المقبول في الأداء أو التعرض للمخاطر بالنسبة لهدف محدد، بما يتسق مع شهية المخاطر.",
      "meaningEn": "Acceptable variation in performance or risk exposure for a specific objective, consistent with risk appetite.",
      "exampleAr": "تحدد الإدارة هدفًا لتحصيل 95% من الفواتير في موعدها وتقبل انخفاض الأداء حتى 92% قبل التصعيد؛ يمثل هذا الحد مقدار التباين المقبول في تحقيق هدف التحصيل وليس ضمانًا لتحققه.",
      "exampleEn": "Management targets collection of 95% of invoices on time and tolerates performance down to 92% before escalation. This threshold represents acceptable variation around the collection objective, not a guarantee of achieving it."
    },
    {
      "ar": "نقل المخاطر",
      "en": "Risk transfer",
      "meaningAr": "إسناد جانب من العواقب المالية للمخاطر إلى طرف آخر، مثل التأمين، دون أن يعني ذلك إزالة جميع المخاطر المتبقية.",
      "meaningEn": "Shifting some financial consequences of risk to another party, such as through insurance, without necessarily eliminating residual risk.",
      "exampleAr": "تشتري المنشأة تأمينًا على الممتلكات؛ ينقل العقد الخسائر المغطاة إلى شركة التأمين، بينما يبقى مبلغ التحمل والاستثناءات على المنشأة.",
      "exampleEn": "A company purchases property insurance, transferring covered losses to the insurer while retaining deductibles and excluded exposures."
    },
    {
      "ar": "شهية المخاطر",
      "en": "Risk appetite",
      "meaningAr": "مستوى المخاطر العام الذي تقبله الإدارة لتحقيق أهدافها.",
      "meaningEn": "Broad level of risk management accepts in pursuit of objectives.",
      "exampleAr": "مثال افتراضي: تقبل منشأة بعض مخاطر الطلب عند تجربة أسواق جديدة، لكنها تتجنب التوسع الذي قد يعطّل خدمة عملائها الحاليين. يوضح ذلك نوع المخاطر التي تقبلها بوجه عام لتحقيق النمو.",
      "exampleEn": "Illustration: An entity accepts some demand uncertainty when testing new markets, but avoids expansion that could disrupt service to existing customers. This describes the types of risk it is broadly willing to accept in pursuing growth."
    },
    {
      "ar": "تحمل المخاطر",
      "en": "Risk tolerance",
      "meaningAr": "مقدار التفاوت المقبول في الأداء مقارنةً بتحقيق هدف محدد.",
      "meaningEn": "Allowable deviation around a specific objective.",
      "exampleAr": "مثال افتراضي: تستهدف منشأة تسليم 95% من الطلبات في موعدها كل شهر. تقبل انحرافًا لا يزيد على نقطتين مئويتين دون الهدف؛ لذا يقع معدل 93% داخل الحد، بينما يقع 92% خارجه.",
      "exampleEn": "Illustration: An entity targets 95% on-time delivery each month and permits a shortfall of up to two percentage points. An on-time rate of 93% is within tolerance, while 92% is outside it."
    }
  ],
  "investment-decisions": [
    {
      "ar": "صافي القيمة الحالية",
      "en": "Net present value (NPV)",
      "meaningAr": "مجموع القيم الحالية لصافي التدفقات النقدية الإضافية للمشروع بما فيها الاستثمار الأولي والتدفقات اللاحقة، دون تكرار خصم التكلفة.",
      "meaningEn": "The sum of discounted incremental project cash flows, including initial investment and subsequent flows, without double-counting outlays.",
      "exampleAr": "استثمار أولي 10,000 وتدفق نقدي صافٍ في نهاية السنة الأولى 12,100 ومعدل خصم 10% دون تدفقات أخرى؛ صافي القيمة الحالية = 12,100 ÷ 1.10 − 10,000 = 1,000.",
      "exampleEn": "An initial outlay of 10,000 and a net cash inflow of 12,100 at the end of year one, discounted at 10% with no other flows, give NPV = 12,100 ÷ 1.10 − 10,000 = 1,000."
    },
    {
      "ar": "معدل الخصم",
      "en": "Discount rate",
      "meaningAr": "معدل يُستخدم لتحويل مبلغ مستقبلي إلى قيمته الحالية بما يلائم المخاطر.",
      "meaningEn": "Rate used to convert future cash into present value, appropriate to risk.",
      "exampleAr": "تدفق نقدي متوقع قدره 11,000 بعد سنة واحدة ومعدل خصم سنوي 10%؛ القيمة الحالية = 11,000 ÷ 1.10 = 10,000. ويجب اختيار المعدل بما يتسق مع مخاطر التدفقات وأساسها الاسمي أو الحقيقي.",
      "exampleEn": "An expected cash flow of 11,000 in one year discounted at an annual rate of 10% has present value = 11,000 ÷ 1.10 = 10,000. The chosen rate should be consistent with cash-flow risk and nominal or real measurement."
    },
    {
      "ar": "معدل العائد الداخلي",
      "en": "Internal rate of return (IRR)",
      "meaningAr": "معدل الخصم الذي يجعل صافي القيمة الحالية للتدفقات يساوي صفرًا ضمن شروط الحل.",
      "meaningEn": "A discount rate at which an investment's NPV equals zero, subject to applicable assumptions.",
      "exampleAr": "استثمار أولي 10,000 يحقق تدفقًا نقديًا واحدًا قدره 11,500 في نهاية السنة الأولى؛ معدل العائد الداخلي = 15%، لأن خصم 11,500 بهذا المعدل يعطي قيمة حالية تساوي 10,000.",
      "exampleEn": "An initial investment of 10,000 yields a single cash inflow of 11,500 at the end of year one. IRR = 15%, because discounting 11,500 at that rate gives a present value of 10,000."
    },
    {
      "ar": "التدفق النهائي",
      "en": "Terminal cash flow",
      "meaningAr": "المبالغ النقدية عند نهاية المشروع مثل بيع الأصل واسترداد رأس المال العامل.",
      "meaningEn": "End-of-project cash such as salvage proceeds and recovery of working capital.",
      "exampleAr": "في نهاية المشروع تُباع آلة بمبلغ 12,000 وقيمتها الدفترية الضريبية 8,000، ومعدل الضريبة 25%، ويُسترد رأس مال عامل 5,000؛ التدفق النهائي = 12,000 − 1,000 + 5,000 = 16,000، بافتراض خضوع الربح للضريبة وعدم وجود آثار أخرى.",
      "exampleEn": "At project end, a machine sells for 12,000 with a tax book value of 8,000 and a tax rate of 25%, and working capital of 5,000 is recovered. Terminal cash flow = 12,000 − 1,000 + 5,000 = 16,000, assuming taxable gain and no other effects."
    },
    {
      "ar": "فترة الاسترداد",
      "en": "Payback period",
      "meaningAr": "المدة اللازمة لاسترداد الاستثمار من صافي التدفقات النقدية؛ الصيغة العادية لا تخصم التدفقات.",
      "meaningEn": "Time needed to recover an investment through net cash flows; ordinary payback does not discount those flows.",
      "exampleAr": "استثمار أولي 60,000 يحقق تدفقات نقدية صافية منتظمة قدرها 15,000 سنويًا؛ فترة الاسترداد البسيطة = 4 سنوات، دون خصم التدفقات أو النظر في التدفقات اللاحقة للاسترداد.",
      "exampleEn": "An initial investment of 60,000 produces regular net cash inflows of 15,000 annually. Simple payback = 4 years, ignoring discounting and post-payback cash flows."
    },
    {
      "ar": "مؤشر الربحية",
      "en": "Profitability index",
      "meaningAr": "نسبة القيمة الحالية للتدفقات النقدية الداخلة المستقبلية إلى الاستثمار الأولي في الحالة البسيطة ذات الاستثمار الواحد.",
      "meaningEn": "Ratio of present value of future cash inflows to initial investment in the simple single-outlay case.",
      "exampleAr": "استثمار أولي منفرد 20,000 والقيمة الحالية للتدفقات النقدية الصافية المستقبلية 25,000؛ مؤشر الربحية = 1.25، وصافي القيمة الحالية = 5,000.",
      "exampleEn": "A single initial outlay is 20,000 and the present value of future net cash flows is 25,000. Profitability index = 1.25 and NPV = 5,000."
    },
    {
      "ar": "فترة الاسترداد المخصومة",
      "en": "Discounted payback period",
      "meaningAr": "المدة اللازمة لتغطية الاستثمار الأولي من صافي التدفقات النقدية بعد خصمها؛ وقد لا يتحقق الاسترداد خلال عمر المشروع.",
      "meaningEn": "Time required to recover the initial outlay from discounted net cash flows; recovery may not occur within the project life.",
      "exampleAr": "استثمار أولي 10,000 وتدفقان نقديان صافيان في نهاية السنتين الأولى والثانية قدرهما 5,500 و6,050 بمعدل خصم 10%؛ القيمة الحالية لكل تدفق = 5,000، والاسترداد المخصوم يتحقق بنهاية السنة الثانية، أي سنتين.",
      "exampleEn": "An initial outlay of 10,000 is followed by year-end net cash flows of 5,500 and 6,050 in years one and two at a 10% discount rate. Each flow has present value of 5,000, so discounted payback occurs at the end of year two, or two years."
    },
    {
      "ar": "التدفقات النقدية التفاضلية",
      "en": "Incremental cash flows",
      "meaningAr": "التغيرات المتوقعة في التدفقات النقدية الناتجة عن قبول مشروع مقارنة بعدم قبوله، بما فيها الآثار الضريبية ذات الصلة.",
      "meaningEn": "Expected changes in cash flows caused by accepting a project relative to not accepting it, including relevant tax effects.",
      "exampleAr": "يحقق مشروع إيرادات نقدية إضافية 40,000 وتكاليف تشغيل نقدية إضافية 25,000 سنويًا؛ التدفق التشغيلي التفاضلي قبل الضريبة = 15,000، قبل آثار رأس المال العامل والاستثمار.",
      "exampleEn": "A project adds annual cash revenue of 40,000 and cash operating costs of 25,000. Incremental pre-tax operating cash flow = 15,000 before working capital and investment effects."
    },
    {
      "ar": "مؤشر الربحية",
      "en": "Profitability index",
      "meaningAr": "القيمة الحالية للتدفقات الداخلة مقسومة على الاستثمار الأولي.",
      "meaningEn": "Present value of inflows divided by initial investment.",
      "exampleAr": "مثال افتراضي: إذا بلغت القيمة الحالية للتدفقات الداخلة لمشروع 126,000، وكان الاستثمار الأولي 105,000 دون تدفقات خارجة لاحقة، فإن مؤشر الربحية يساوي 1.20.",
      "exampleEn": "Illustration: If the present value of a project's inflows is 126,000, the initial investment is 105,000 and there are no later outflows, the profitability index is 1.20."
    },
    {
      "ar": "الخيار الحقيقي",
      "en": "Real option",
      "meaningAr": "مرونة إدارية للتوسع أو التأجيل أو التخلي عن مشروع.",
      "meaningEn": "Managerial flexibility to expand, defer or abandon a project.",
      "exampleAr": "مثال افتراضي: تبدأ منشأة بخط تجريبي ويمكنها توسيعه لاحقًا إذا اتضح ارتفاع الطلب، دون التزام بالتوسع من البداية. هذه المرونة تمثل خيار توسع حقيقي.",
      "exampleEn": "Illustration: An entity starts with a pilot line and may expand if demand proves strong, without committing to expansion upfront. That flexibility is a real option to expand."
    }
  ],
  "professional-ethics": [
    {
      "ar": "النزاهة",
      "en": "Integrity",
      "meaningAr": "تجنب التحريف المتعمد وتعارض المصالح والتصرف غير المهني.",
      "meaningEn": "Acting without deliberate misrepresentation or improper conflicts.",
      "exampleAr": "يطلب مدير من المحاسب تقديم إيراد لم تتحقق شروط الاعتراف به لتحسين النتائج؛ يرفض المحاسب المعالجة غير السليمة ويتبع إجراءات التصعيد المهنية المعتمدة.",
      "exampleEn": "A manager asks an accountant to recognize revenue before the recognition criteria are met to improve results. The accountant refuses the improper treatment and follows applicable professional escalation procedures."
    },
    {
      "ar": "المصداقية",
      "en": "Credibility",
      "meaningAr": "تقديم معلومات كاملة وعادلة وفي الوقت المناسب وفق المسؤولية المهنية.",
      "meaningEn": "Communicating fair, complete and timely information as required professionally.",
      "exampleAr": "يعرض المحاسب تقريرًا يتضمن تقديرات مبنية على بيانات ناقصة؛ يفصح عن القيود المؤثرة والمعلومات اللازمة لفهم التقرير بدلًا من تقديم الأرقام بوصفها نتائج مؤكدة.",
      "exampleEn": "An accountant reports estimates based on incomplete data, disclosing material limitations and information needed to understand the report instead of presenting estimates as certain results."
    },
    {
      "ar": "السرية",
      "en": "Confidentiality",
      "meaningAr": "حماية المعلومات واستخدامها فقط ضمن الصلاحيات والأغراض المسموح بها.",
      "meaningEn": "Safeguarding information and using it only for authorized purposes.",
      "exampleAr": "يتلقى المحاسب تقرير رواتب يتضمن بيانات شخصية؛ يحصر الوصول في المخولين ولا يرسله إلى طرف خارجي دون تفويض أو موجب قانوني مناسب.",
      "exampleEn": "An accountant receives a payroll report containing personal information. Access is limited to authorized people and the report is not sent externally without appropriate authorization or legal obligation."
    },
    {
      "ar": "تعارض المصالح",
      "en": "Conflict of interest",
      "meaningAr": "مصلحة شخصية قد تؤثر في الحكم أو القرار المهني أو مظهر استقلاله.",
      "meaningEn": "A personal interest that may affect professional judgment or its perceived impartiality.",
      "exampleAr": "يشارك محاسب في تقييم عرض مورد له مصلحة مالية فيه؛ يفصح عن التعارض ويتبع إجراءات التنحي أو المعالجة المعتمدة.",
      "exampleEn": "An accountant evaluates a bid from a supplier in which they have a financial interest. They disclose the conflict and follow applicable recusal or mitigation procedures."
    },
    {
      "ar": "الكفاءة المهنية",
      "en": "Professional competence",
      "meaningAr": "المحافظة على المعرفة والمهارات وتقديم العمل وفق المعايير المناسبة مع بيان حدود الخبرة عند الحاجة.",
      "meaningEn": "Maintaining knowledge and skills and performing work to appropriate standards while disclosing relevant limitations.",
      "exampleAr": "يُكلف محاسب بتقييم عقد يتطلب معرفة متخصصة غير متوافرة لديه؛ يحدد حدود خبرته ويستعين بمتخصص مؤهل ويتحقق من النتائج بدلًا من تقديم استنتاج غير مدعوم.",
      "exampleEn": "An accountant is assigned a contract assessment requiring expertise they lack. They identify their limitations, seek qualified assistance and verify the results rather than presenting an unsupported conclusion."
    },
    {
      "ar": "الموضوعية",
      "en": "Objectivity",
      "meaningAr": "تجنب التحيز وتأثير المصالح غير الملائمة عند تقييم الأدلة واتخاذ الأحكام المهنية.",
      "meaningEn": "Avoiding bias and improper influence when evaluating evidence and exercising professional judgment.",
      "exampleAr": "عند مقارنة عرضين لموردين، يستخدم المحاسب معايير موحدة للتكلفة والجودة والشروط، ويتحقق من الأدلة ويفصح عن المصالح المؤثرة بدلًا من تفضيل مورد لعلاقة شخصية.",
      "exampleEn": "When comparing two supplier bids, an accountant applies consistent cost, quality and terms criteria, verifies the evidence and discloses relevant interests rather than favoring a supplier because of a personal relationship."
    },
    {
      "ar": "التحيز المهني",
      "en": "Professional bias",
      "meaningAr": "ميل يؤثر في تقييم الأدلة أو الحكم المهني وقد يكون غير مقصود؛ ينبغي التعرف عليه والحد من أثره.",
      "meaningEn": "A tendency that affects evidence assessment or professional judgment and may be unconscious; it should be identified and mitigated.",
      "exampleAr": "يتوقع محاسب نجاح مشروع سبق أن أوصى به، فيبحث عن أدلة تؤيد توقعه ويتجاهل الإشارات السلبية. للحد من تحيز التأكيد، يفحص الأدلة المخالفة ويطلب مراجعة مستقلة لافتراضاته.",
      "exampleEn": "An accountant expects a previously recommended project to succeed, seeking supporting evidence and overlooking adverse signals. To mitigate confirmation bias, they examine contrary evidence and seek independent review of assumptions."
    },
    {
      "ar": "العناية المهنية الواجبة",
      "en": "Due professional care",
      "meaningAr": "بذل مستوى مناسب من المهارة والاجتهاد والحكم عند أداء العمل المهني مع مراعاة المخاطر والقيود المتاحة.",
      "meaningEn": "Applying an appropriate level of skill, diligence and judgment in professional work given relevant risks and constraints.",
      "exampleAr": "يراجع المحاسب افتراضات تقدير المخزون ويوثق حدود البيانات ويطلب مساعدة مختص عند تجاوز المسألة خبرته، بدلًا من اعتماد تقدير غير مدعوم.",
      "exampleEn": "An accountant reviews inventory estimate assumptions, documents data limitations and seeks specialist assistance when needed rather than approving an unsupported estimate."
    },
    {
      "ar": "تعارض المصالح",
      "en": "Conflict of interest",
      "meaningAr": "مصلحة شخصية قد تؤثر في الحكم المهني وتستوجب الإفصاح والتنحي.",
      "meaningEn": "Personal interest that may affect professional judgment, requiring disclosure and recusal.",
      "exampleAr": "مثال افتراضي: يشارك موظف في تقييم عروض الموردين ويملك قريب له حصة في أحد المتنافسين. يفصح عن العلاقة ويحيل تقييم العرض إلى مراجع مستقل.",
      "exampleEn": "Illustration: An employee scores supplier bids and a relative owns part of one bidder. The employee discloses the relationship and refers evaluation of the bid to an independent reviewer."
    },
    {
      "ar": "مثلث الاحتيال",
      "en": "Fraud triangle",
      "meaningAr": "ضغط وفرصة وتبرير كعوامل لحدوث الاحتيال.",
      "meaningEn": "Pressure, opportunity and rationalisation as fraud factors.",
      "exampleAr": "مثال افتراضي: قد يواجه موظف ضغطًا ماليًا، وتتيح له مراجعة ضعيفة فرصة للتلاعب، ويبرر لنفسه أنه سيعيد المبلغ. اجتماع العوامل إشارة خطر لا إثبات احتيال.",
      "exampleEn": "Illustration: An employee may face financial pressure, perceive an opportunity because reviews are weak, and rationalize the act by intending to repay the money. These factors indicate risk, not proof of fraud."
    }
  ]
};

/** Presentation view only: every original row remains a distinct study note. */
export interface CmaGlossaryGroup {
  key: string;
  primary: CmaGlossaryTerm;
  variants: Array<{ key: string; term: CmaGlossaryTerm }>;
}

export function groupCmaGlossaryTerms(terms: readonly CmaGlossaryTerm[]): CmaGlossaryGroup[] {
  const groups = new Map<string, CmaGlossaryGroup>();
  for (const term of terms) {
    const key = term.en.trim().toLowerCase();
    const group = groups.get(key);
    if (!group) {
      groups.set(key, { key, primary: term, variants: [] });
      continue;
    }
    // A content key survives reordering and distinguishes translated readings.
    const variantKey = JSON.stringify([
      term.en, term.ar, term.meaningEn, term.meaningAr, term.exampleEn, term.exampleAr,
    ]);
    const occurrence = group.variants.filter(({ key }) => key.startsWith(variantKey + ":")).length;
    group.variants.push({ key: variantKey + ":" + occurrence, term });
  }
  return [...groups.values()];
}
