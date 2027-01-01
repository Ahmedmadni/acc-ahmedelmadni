import type { CmaDomain } from "@/data/cma-topics";

export interface CmaFlashcard {
  id: string;
  front: { ar: string; en: string };
  back: { ar: string; en: string };
}

/** Original recall cards for formulas and professional rules; not scored questions. */
export const CMA_DOMAIN_FLASHCARDS: Record<CmaDomain, CmaFlashcard[]> = {
  "external-reporting": [
    {
      "id": "external-reporting-1",
      "front": {
        "ar": "ما قانون الإهلاك السنوي بالقسط الثابت؟",
        "en": "What is annual straight-line depreciation?"
      },
      "back": {
        "ar": "(التكلفة − القيمة المتبقية) ÷ العمر الإنتاجي، مع مراعاة توقيت إتاحة الأصل للاستخدام.",
        "en": "(Cost − residual value) ÷ useful life, considering when the asset is available for use."
      }
    },
    {
      "id": "external-reporting-2",
      "front": {
        "ar": "كيف يُحسب صافي القيمة القابلة للتحقق للمخزون؟",
        "en": "How is inventory net realizable value calculated?"
      },
      "back": {
        "ar": "سعر البيع المقدر في النشاط المعتاد − تكاليف الإتمام − تكاليف البيع المقدرة.",
        "en": "Estimated ordinary-course selling price − estimated completion costs − estimated selling costs."
      }
    },
    {
      "id": "external-reporting-3",
      "front": {
        "ar": "كيف تحسب القيمة الدفترية لأصل بالتكلفة؟",
        "en": "How is carrying amount of a cost-model asset calculated?"
      },
      "back": {
        "ar": "التكلفة ناقص مجمع الإهلاك وخسائر انخفاض القيمة المتراكمة، مع مراعاة التسويات المنطبقة.",
        "en": "Cost less accumulated depreciation and impairment losses, subject to applicable adjustments."
      }
    },
    {
      "id": "external-reporting-4",
      "front": {
        "ar": "كيف تُقاس خسارة انخفاض القيمة وفق IAS 36؟",
        "en": "How is impairment loss measured under IAS 36?"
      },
      "back": {
        "ar": "الزيادة في القيمة الدفترية على المبلغ القابل للاسترداد؛ والمبلغ القابل للاسترداد هو الأعلى من قيمة الاستخدام والقيمة العادلة ناقص تكاليف الاستبعاد.",
        "en": "Excess of carrying amount over recoverable amount, which is the higher of value in use and fair value less costs of disposal."
      }
    },
    {
      "id": "external-reporting-5",
      "front": {
        "ar": "كيف يُحدد مجمل الربح؟",
        "en": "How is gross profit determined?"
      },
      "back": {
        "ar": "صافي إيرادات المبيعات ناقص تكلفة المبيعات؛ لا تُخصم المصروفات التشغيلية الأخرى عند حساب مجمل الربح.",
        "en": "Net sales revenue less cost of goods sold; other operating expenses are not deducted in gross profit."
      }
    },
    {
      "id": "external-reporting-6",
      "front": {
        "ar": "كيف يُحسب إهلاك وحدات الإنتاج؟",
        "en": "How is units-of-production depreciation calculated?"
      },
      "back": {
        "ar": "(التكلفة − القيمة المتبقية) ÷ إجمالي وحدات الإنتاج المقدرة × وحدات الفترة الفعلية، مع مراعاة التقديرات المحدثة.",
        "en": "(Cost − residual value) ÷ estimated total production units × actual units for the period, considering updated estimates."
      }
    },
    {
      "id": "external-reporting-7",
      "front": {
        "ar": "ما الفرق بين المصروف المستحق والمدفوع مقدمًا؟",
        "en": "How do accrued and prepaid expenses differ?"
      },
      "back": {
        "ar": "المستحق مصروف تحقق ولم يُدفع ويقابله التزام؛ والمدفوع مقدمًا أصل يمثل منفعة مستقبلية حتى استهلاكها.",
        "en": "An accrued expense is incurred but unpaid, with a liability; a prepayment is an asset representing future benefit until consumed."
      }
    },
    {
      "id": "external-reporting-8",
      "front": {
        "ar": "كيف يُحسب صافي التدفق التشغيلي بالطريقة المباشرة؟",
        "en": "How is operating cash flow calculated under the direct method?"
      },
      "back": {
        "ar": "إجمالي المقبوضات التشغيلية النقدية ناقص المدفوعات التشغيلية النقدية وفق تصنيف المعيار المطبق.",
        "en": "Operating cash receipts less operating cash payments, classified under the applicable accounting standard."
      }
    },
    {
      "id": "external-reporting-orig-1",
      "front": { "ar": "متى يتوقف إهلاك أصل محتفظ به للبيع؟", "en": "When does depreciation stop for a held-for-sale asset?" },
      "back": { "ar": "عند استيفاء شروط التصنيف، ويقاس بالأدنى من الدفترية والقيمة العادلة ناقص تكاليف البيع.", "en": "When classification criteria are met; measure at lower of carrying amount and fair value less costs to sell." }
    },
    {
      "id": "external-reporting-orig-2",
      "front": { "ar": "ما القيمة القابلة للاسترداد؟", "en": "What is recoverable amount?" },
      "back": { "ar": "الأعلى من القيمة العادلة ناقص تكاليف البيع والقيمة في الاستخدام.", "en": "Higher of fair value less costs of disposal and value in use." }
    }
  ],
  "planning-budgeting": [
    {
      "id": "planning-budgeting-1",
      "front": {
        "ar": "كيف تحسب وحدات الإنتاج المخططة؟",
        "en": "How do you calculate budgeted production units?"
      },
      "back": {
        "ar": "وحدات المبيعات المخططة + المخزون النهائي المستهدف − مخزون أول الفترة.",
        "en": "Budgeted sales units + target ending inventory − beginning inventory."
      }
    },
    {
      "id": "planning-budgeting-2",
      "front": {
        "ar": "كيف تحسب التكلفة في الموازنة المرنة؟",
        "en": "How do you calculate flexible-budget cost?"
      },
      "back": {
        "ar": "التكلفة الثابتة المخططة + المعدل المتغير المعياري × حجم النشاط الفعلي، ضمن المدى الملائم.",
        "en": "Budgeted fixed cost + standard variable rate × actual activity, within the relevant range."
      }
    },
    {
      "id": "planning-budgeting-3",
      "front": {
        "ar": "ما قانون كمية مشتريات المواد المخططة؟",
        "en": "What is the budgeted material purchases quantity formula?"
      },
      "back": {
        "ar": "كمية المواد المطلوبة للإنتاج + مخزون المواد النهائي المستهدف − مخزون المواد الأولي.",
        "en": "Materials needed for production + target ending materials inventory − beginning materials inventory."
      }
    },
    {
      "id": "planning-budgeting-4",
      "front": {
        "ar": "كيف تحسب رصيد النقد قبل التمويل؟",
        "en": "How do you calculate cash balance before financing?"
      },
      "back": {
        "ar": "رصيد النقد الأولي + المقبوضات المتوقعة − المدفوعات المتوقعة قبل التمويل.",
        "en": "Beginning cash + expected receipts − expected disbursements before financing."
      }
    },
    {
      "id": "planning-budgeting-5",
      "front": {
        "ar": "كيف تحسب ساعات العمل المباشر في الموازنة؟",
        "en": "How do you calculate budgeted direct labor hours?"
      },
      "back": {
        "ar": "وحدات الإنتاج المخططة × ساعات العمل المعيارية للوحدة لكل فئة عمل.",
        "en": "Budgeted production units × standard labor hours per unit for each labor category."
      }
    },
    {
      "id": "planning-budgeting-6",
      "front": {
        "ar": "كيف تحسب تكلفة مشتريات المواد المخططة؟",
        "en": "How do you calculate budgeted material purchases cost?"
      },
      "back": {
        "ar": "كمية المواد المخطط شراؤها × سعر الشراء المقدر لكل وحدة من المواد، مع جمع أنواع المواد.",
        "en": "Budgeted material purchase quantity × estimated purchase price per material unit, summed across material types."
      }
    },
    {
      "id": "planning-budgeting-7",
      "front": {
        "ar": "كيف تحسب إيرادات المبيعات المخططة؟",
        "en": "How do you compute budgeted sales revenue?"
      },
      "back": {
        "ar": "وحدات المبيعات المخططة × سعر البيع المخطط لكل منتج، ثم جمع الإيرادات المتوقعة.",
        "en": "Budgeted sales units × planned selling price for each product, then sum expected revenue."
      }
    },
    {
      "id": "planning-budgeting-8",
      "front": {
        "ar": "ما الفرق بين الموازنة المتجددة والموازنة السنوية الثابتة زمنيًا؟",
        "en": "How does a rolling budget differ from a fixed-horizon annual budget?"
      },
      "back": {
        "ar": "تضيف الموازنة المتجددة فترة جديدة مع انتهاء فترة سابقة، بينما تنتهي الموازنة السنوية عند نهاية السنة المحددة.",
        "en": "A rolling budget adds a new period as one expires, while a fixed-horizon annual budget ends at its specified year-end."
      }
    },
    {
      "id": "planning-budgeting-orig-1",
      "front": { "ar": "كيف يفصل فرق الحجم عن الأداء؟", "en": "How are volume and performance variances separated?" },
      "back": { "ar": "جسر من الموازنة الثابتة إلى المرنة ثم الفعلي.", "en": "Bridge static budget to flexible budget, then to actual." }
    },
    {
      "id": "planning-budgeting-orig-2",
      "front": { "ar": "ما أثر ركود الموازنة؟", "en": "Effect of budgetary slack?" },
      "back": { "ar": "أهداف سهلة وتخصيص موارد مشوه وثقة أقل في الموازنة.", "en": "Easy targets, distorted resource allocation and less budget credibility." }
    }
  ],
  "performance-mgmt": [
    {
      "id": "performance-mgmt-1",
      "front": {
        "ar": "ما قانون انحراف معدل الأجر المباشر؟",
        "en": "What is the direct labor rate variance formula?"
      },
      "back": {
        "ar": "الساعات الفعلية × (المعدل الفعلي − المعدل المعياري)، وفق اصطلاح انحراف التكلفة.",
        "en": "Actual hours × (actual rate − standard rate), using the actual-minus-standard cost convention."
      }
    },
    {
      "id": "performance-mgmt-2",
      "front": {
        "ar": "كيف تحسب الدخل المتبقي لمركز الاستثمار؟",
        "en": "How do you calculate residual income for an investment center?"
      },
      "back": {
        "ar": "الربح التشغيلي − (الأصول التشغيلية وفق أساس القياس المحدد × معدل العائد المطلوب).",
        "en": "Operating income − (operating assets on the specified measurement basis × required return)."
      }
    },
    {
      "id": "performance-mgmt-3",
      "front": {
        "ar": "كيف تحسب انحراف كفاءة العمل؟",
        "en": "How do you calculate labor efficiency variance?"
      },
      "back": {
        "ar": "(الساعات الفعلية − الساعات المعيارية للإنتاج الفعلي) × معدل الأجر المعياري.",
        "en": "(Actual hours − standard hours allowed for actual output) × standard hourly rate."
      }
    },
    {
      "id": "performance-mgmt-4",
      "front": {
        "ar": "ما قانون العائد على الاستثمار لمركز الاستثمار؟",
        "en": "What is ROI for an investment center?"
      },
      "back": {
        "ar": "الربح التشغيلي ÷ الأصول التشغيلية وفق أساس القياس المحدد؛ قد تُستخدم الأصول المتوسطة.",
        "en": "Operating income ÷ operating assets on the specified measurement basis; average assets may be used."
      }
    },
    {
      "id": "performance-mgmt-5",
      "front": {
        "ar": "ما قانون انحراف كمية المواد المباشرة؟",
        "en": "What is the direct materials quantity variance formula?"
      },
      "back": {
        "ar": "السعر المعياري × (الكمية الفعلية المستخدمة − الكمية المعيارية المسموح بها للإنتاج الفعلي).",
        "en": "Standard price × (actual quantity used − standard quantity allowed for actual output)."
      }
    },
    {
      "id": "performance-mgmt-6",
      "front": {
        "ar": "كيف تفكك عائد الاستثمار إلى هامش ودوران؟",
        "en": "How is ROI decomposed into margin and turnover?"
      },
      "back": {
        "ar": "(الربح التشغيلي ÷ المبيعات) × (المبيعات ÷ الأصول التشغيلية)، باستخدام مقاييس متسقة.",
        "en": "(Operating income ÷ sales) × (sales ÷ operating assets), using consistent measures."
      }
    },
    {
      "id": "performance-mgmt-7",
      "front": {
        "ar": "كيف تحسب انحراف سعر المواد المباشرة؟",
        "en": "How is direct material price variance calculated?"
      },
      "back": {
        "ar": "الكمية الفعلية على أساس القياس المحدد × (السعر الفعلي − السعر المعياري)؛ قد يُقاس عند الشراء أو الاستخدام.",
        "en": "Actual quantity on the specified measurement basis × (actual price − standard price); measurement may occur at purchase or usage."
      }
    },
    {
      "id": "performance-mgmt-8",
      "front": {
        "ar": "ما الفرق بين مركز الربح ومركز الاستثمار؟",
        "en": "How do profit and investment centers differ?"
      },
      "back": {
        "ar": "مركز الربح مسؤول عن الإيرادات والتكاليف، ومركز الاستثمار يمتد تقييمه إلى الأصول أو رأس المال المستخدم ضمن صلاحياته.",
        "en": "A profit center is responsible for revenues and costs; an investment center also considers assets or capital employed within its authority."
      }
    },
    {
      "id": "performance-mgmt-orig-1",
      "front": { "ar": "متى يقبل مشروع يخفض ROI؟", "en": "When accept a project diluting ROI?" },
      "back": { "ar": "إذا زاد الدخل المتبقي، أي عائده فوق تكلفة رأس المال.", "en": "If residual income rises, i.e. return exceeds capital cost." }
    },
    {
      "id": "performance-mgmt-orig-2",
      "front": { "ar": "حد سعر التحويل الأدنى بطاقة فائضة؟", "en": "Transfer-price floor with spare capacity?" },
      "back": { "ar": "التكلفة المتغيرة الإضافية؛ وبطاقة ممتلئة تضاف تكلفة الفرصة.", "en": "Incremental variable cost; at full capacity add opportunity cost." }
    }
  ],
  "cost-mgmt": [
    {
      "id": "cost-mgmt-1",
      "front": {
        "ar": "كيف تحسب معدل تحميل نشاط في ABC؟",
        "en": "How do you calculate an ABC activity rate?"
      },
      "back": {
        "ar": "تكلفة مجمع النشاط ÷ حجم مسبب التكلفة وفق أساس التحميل المحدد.",
        "en": "Activity cost pool ÷ cost-driver volume on the specified allocation basis."
      }
    },
    {
      "id": "cost-mgmt-2",
      "front": {
        "ar": "كيف تحسب التكلفة الإجمالية وفق نموذج التكلفة الخطي؟",
        "en": "How do you calculate total cost under a linear cost model?"
      },
      "back": {
        "ar": "التكلفة الثابتة الإجمالية + التكلفة المتغيرة للوحدة × عدد الوحدات، ضمن المدى الملائم.",
        "en": "Total fixed cost + variable cost per unit × units, within the relevant range."
      }
    },
    {
      "id": "cost-mgmt-3",
      "front": {
        "ar": "كيف تحسب التكاليف الصناعية غير المباشرة المحملة؟",
        "en": "How do you calculate applied manufacturing overhead?"
      },
      "back": {
        "ar": "معدل التحميل المحدد مسبقًا × كمية أساس التحميل وفق نظام التكلفة المستخدم.",
        "en": "Predetermined overhead rate × allocation-base quantity under the applicable costing system."
      }
    },
    {
      "id": "cost-mgmt-4",
      "front": {
        "ar": "ما قاعدة قرار المعالجة بعد نقطة الانفصال؟",
        "en": "What is the rule for processing further after split-off?"
      },
      "back": {
        "ar": "قارن الإيراد التفاضلي من المعالجة بالتكلفة التفاضلية لها، ولا تدخل التكاليف المشتركة التي لا تتغير بالقرار.",
        "en": "Compare incremental revenue with incremental processing costs; exclude joint costs unchanged by the decision."
      }
    },
    {
      "id": "cost-mgmt-5",
      "front": {
        "ar": "كيف تحسب تكلفة الوحدة وفق تكلفة الامتصاص؟",
        "en": "How is absorption production cost per unit determined?"
      },
      "back": {
        "ar": "المواد المباشرة والعمل المباشر والتكاليف الصناعية غير المباشرة المتغيرة والثابتة المحملة لكل وحدة؛ لا تشمل تكاليف البيع والإدارة غير الصناعية.",
        "en": "Direct materials, direct labor, and allocated variable and fixed manufacturing overhead per unit; exclude nonmanufacturing selling and administrative costs."
      }
    },
    {
      "id": "cost-mgmt-6",
      "front": {
        "ar": "ما الفرق بين التحميل الزائد والناقص للتكاليف الصناعية؟",
        "en": "How do overapplied and underapplied overhead differ?"
      },
      "back": {
        "ar": "إذا تجاوز المحمل الفعلي فهو تحميل زائد، وإذا قل المحمل عن الفعلي فهو تحميل ناقص، وفق إجمالي التكاليف للفترة.",
        "en": "Applied overhead above actual overhead is overapplied; applied overhead below actual is underapplied, based on period totals."
      }
    },
    {
      "id": "cost-mgmt-7",
      "front": {
        "ar": "كيف تحسب معدل التحميل الصناعي المحدد مسبقًا؟",
        "en": "How do you calculate a predetermined overhead rate?"
      },
      "back": {
        "ar": "التكاليف الصناعية غير المباشرة المقدرة ÷ حجم أساس التحميل المقدر، وفق نظام التكلفة المستخدم.",
        "en": "Estimated manufacturing overhead ÷ estimated allocation-base volume under the chosen costing system."
      }
    },
    {
      "id": "cost-mgmt-8",
      "front": {
        "ar": "ما الفرق بين التكلفة الأولية وتكلفة التحويل؟",
        "en": "How do prime costs and conversion costs differ?"
      },
      "back": {
        "ar": "التكلفة الأولية = المواد المباشرة + العمل المباشر؛ تكلفة التحويل = العمل المباشر + التكاليف الصناعية غير المباشرة.",
        "en": "Prime costs = direct materials + direct labor; conversion costs = direct labor + manufacturing overhead."
      }
    },
    {
      "id": "cost-mgmt-orig-1",
      "front": { "ar": "معادلة العالي والمنخفض؟", "en": "High-low formula?" },
      "back": { "ar": "المعدل المتغير = فرق التكلفة ÷ فرق النشاط، ثم الثابت من أي نقطة.", "en": "Variable rate = cost difference / activity difference; fixed from either point." }
    },
    {
      "id": "cost-mgmt-orig-2",
      "front": { "ar": "متى يزيد ربح التكلفة الكلية؟", "en": "When is absorption profit higher?" },
      "back": { "ar": "عندما يزيد المخزون فتؤجل ثابتة صناعية في المخزون.", "en": "When inventory rises, deferring fixed overhead in inventory." }
    }
  ],
  "internal-controls": [
    {
      "id": "internal-controls-1",
      "front": {
        "ar": "ما الوظائف التي ينبغي فصلها عند تصميم الرقابة؟",
        "en": "Which functions should be separated when designing controls?"
      },
      "back": {
        "ar": "الاعتماد والحيازة والتسجيل والمراجعة المستقلة، بحسب مخاطر العملية وإمكانات المنشأة.",
        "en": "Authorization, custody, recording and independent review, according to process risks and organizational capacity."
      }
    },
    {
      "id": "internal-controls-2",
      "front": {
        "ar": "متى نستخدم رقابة تعويضية؟",
        "en": "When is a compensating control used?"
      },
      "back": {
        "ar": "عند تعذر الرقابة الأصلية، مع تقييم قدرة البديل على تخفيف الخطر بالفعل.",
        "en": "When the original control is impracticable, assess whether the alternative actually mitigates the risk."
      }
    },
    {
      "id": "internal-controls-3",
      "front": {
        "ar": "ما الفرق بين الرقابة الكاشفة والتصحيحية؟",
        "en": "How do detective and corrective controls differ?"
      },
      "back": {
        "ar": "الكاشفة تحدد الخطأ أو المخالفة، والتصحيحية تعالج آثارها أو أسبابها بعد اكتشافها.",
        "en": "Detective controls identify errors or violations; corrective controls address their effects or causes after detection."
      }
    },
    {
      "id": "internal-controls-4",
      "front": {
        "ar": "لماذا لا تحقق الرقابة الداخلية ضمانًا مطلقًا؟",
        "en": "Why does internal control not provide absolute assurance?"
      },
      "back": {
        "ar": "بسبب القيود الملازمة مثل الخطأ البشري والتواطؤ وتجاوز الإدارة للضوابط؛ فهي توفر تأكيدًا معقولًا فقط.",
        "en": "Inherent limitations include human error, collusion and management override; controls provide reasonable rather than absolute assurance."
      }
    },
    {
      "id": "internal-controls-5",
      "front": {
        "ar": "ما هدف المطابقة الثلاثية قبل دفع الفاتورة؟",
        "en": "What is the purpose of three-way matching before payment?"
      },
      "back": {
        "ar": "مطابقة أمر الشراء ومستند الاستلام وفاتورة المورد للتحقق من الكمية والسعر والاستلام المصرح به قبل الاعتماد.",
        "en": "Compare purchase order, receiving record and supplier invoice to verify quantities, prices and authorized receipt before approval."
      }
    },
    {
      "id": "internal-controls-6",
      "front": {
        "ar": "ما الفرق بين تصميم الرقابة وفعاليتها التشغيلية؟",
        "en": "How do control design and operating effectiveness differ?"
      },
      "back": {
        "ar": "التصميم يحدد قدرة الرقابة على معالجة الخطر إذا نُفذت كما ينبغي؛ والفعالية التشغيلية تتطلب دليلًا على تنفيذها فعليًا بصورة مناسبة.",
        "en": "Design addresses whether a control can mitigate risk if properly performed; operating effectiveness requires evidence that it actually operates appropriately."
      }
    },
    {
      "id": "internal-controls-7",
      "front": {
        "ar": "ما مبدأ الحد الأدنى من الصلاحيات؟",
        "en": "What is the principle of least privilege?"
      },
      "back": {
        "ar": "منح المستخدم الصلاحيات الضرورية فقط لأداء وظيفته ومراجعتها عند تغير المسؤوليات.",
        "en": "Grant only the permissions needed for a user's duties and review them when responsibilities change."
      }
    },
    {
      "id": "internal-controls-8",
      "front": {
        "ar": "لماذا يجب توثيق معالجة فروق المطابقة؟",
        "en": "Why document resolution of reconciliation differences?"
      },
      "back": {
        "ar": "لإثبات متابعة الاستثناءات والتحقق من التصحيحات وإتاحة مسار مراجعة مستقل، لا مجرد إتمام المطابقة شكليًا.",
        "en": "To evidence exception follow-up, verify corrections and support independent review rather than merely completing reconciliation formally."
      }
    },
    {
      "id": "internal-controls-orig-1",
      "front": { "ar": "مثال فصل صلاحيات في المدفوعات؟", "en": "Segregation example in payments?" },
      "back": { "ar": "من ينشئ المورد لا يعتمد فواتيره ولا يحرر الدفع، مع مطابقة ثلاثية.", "en": "Vendor creator must not approve invoices or release payment; use three-way matching." }
    },
    {
      "id": "internal-controls-orig-2",
      "front": { "ar": "من يملك المخاطر في الخط الأول؟", "en": "Who owns risk in the first line?" },
      "back": { "ar": "تملك الإدارة التشغيلية المخاطر في الخط الأول.", "en": "Operating management." }
    }
  ],
  "technology-analytics": [
    {
      "id": "technology-analytics-1",
      "front": {
        "ar": "ما معادلة التنبؤ في الانحدار الخطي البسيط؟",
        "en": "What is the simple linear regression prediction equation?"
      },
      "back": {
        "ar": "القيمة المتوقعة = الثابت + معامل الانحدار × المتغير المستقل، ضمن نطاق صلاحية النموذج.",
        "en": "Prediction = intercept + regression coefficient × independent variable, within the model's applicable range."
      }
    },
    {
      "id": "technology-analytics-2",
      "front": {
        "ar": "ما الفرق بين التنبؤ والتوجيه في التحليلات؟",
        "en": "How do predictive and prescriptive analytics differ?"
      },
      "back": {
        "ar": "التنبؤ يقدّر النتائج المحتملة؛ والتوجيه يقترح إجراءً وفق الأهداف والقيود.",
        "en": "Predictive analytics estimates outcomes; prescriptive analytics recommends actions subject to objectives and constraints."
      }
    },
    {
      "id": "technology-analytics-3",
      "front": {
        "ar": "ما هدف حوكمة البيانات؟",
        "en": "What is the purpose of data governance?"
      },
      "back": {
        "ar": "تحديد الملكية والمسؤوليات والقواعد المتعلقة بجودة البيانات وأمنها واستخدامها والاحتفاظ بها.",
        "en": "Define ownership, responsibilities and rules for data quality, security, use and retention."
      }
    },
    {
      "id": "technology-analytics-4",
      "front": {
        "ar": "لماذا نراجع استثناءات الأتمتة؟",
        "en": "Why must automation exceptions be reviewed?"
      },
      "back": {
        "ar": "لأن القواعد الآلية قد لا تغطي الحالات غير المعتادة، وقد تُضخم أخطاء البيانات أو الإعدادات.",
        "en": "Automated rules may not cover unusual cases and can amplify data or configuration errors."
      }
    },
    {
      "id": "technology-analytics-5",
      "front": {
        "ar": "ما الفرق بين اكتمال البيانات ودقتها؟",
        "en": "How do data completeness and accuracy differ?"
      },
      "back": {
        "ar": "الاكتمال يعني عدم فقد السجلات أو الحقول المطلوبة؛ والدقة تعني أن البيانات تمثل الواقع أو المصدر الصحيح.",
        "en": "Completeness concerns missing required records or fields; accuracy concerns whether data represent the correct source or reality."
      }
    },
    {
      "id": "technology-analytics-6",
      "front": {
        "ar": "لماذا يجب اختبار النموذج ببيانات لم يُدرّب عليها؟",
        "en": "Why test a model on data not used to train it?"
      },
      "back": {
        "ar": "لتقدير قدرته على التعميم والكشف عن فرط التوافق مع بيانات التدريب، مع مراعاة تغير الظروف.",
        "en": "To estimate generalization and detect overfitting to training data, while considering changing conditions."
      }
    },
    {
      "id": "technology-analytics-7",
      "front": {
        "ar": "ما الفرق بين ضوابط الإدخال وضوابط المعالجة؟",
        "en": "How do input and processing controls differ?"
      },
      "back": {
        "ar": "ضوابط الإدخال تتحقق من صحة واكتمال المدخلات، وضوابط المعالجة تتحقق من تنفيذ التحويلات والحسابات بشكل صحيح.",
        "en": "Input controls validate input accuracy and completeness; processing controls verify correct transformations and calculations."
      }
    },
    {
      "id": "technology-analytics-8",
      "front": {
        "ar": "كيف تختبر جودة البيانات قبل التحليل؟",
        "en": "How should data quality be checked before analysis?"
      },
      "back": {
        "ar": "افحص الاكتمال والدقة والاتساق والتكرار والتوقيت، وطابق عينات مع المصدر، ووثق القيود المؤثرة.",
        "en": "Check completeness, accuracy, consistency, duplication and timeliness; reconcile samples to the source and document material limitations."
      }
    },
    {
      "id": "technology-analytics-orig-1",
      "front": { "ar": "أنواع التحليلات الأربعة؟", "en": "Four analytics types?" },
      "back": { "ar": "وصفي وتشخيصي وتنبؤي وتوجيهي.", "en": "Descriptive, diagnostic, predictive, prescriptive." }
    },
    {
      "id": "technology-analytics-orig-2",
      "front": { "ar": "أقل صلاحية لازمة تعني؟", "en": "Least privilege means?" },
      "back": { "ar": "منح كل مستخدم الصلاحيات الضرورية لعمله فقط.", "en": "Grant each user only access necessary for their job." }
    }
  ],
  "financial-statement-analysis": [
    {
      "id": "financial-statement-analysis-1",
      "front": {
        "ar": "ما قانون معدل دوران المخزون؟",
        "en": "What is the inventory turnover formula?"
      },
      "back": {
        "ar": "تكلفة المبيعات للفترة ÷ متوسط المخزون للفترة، مع اتساق أساس القياس.",
        "en": "Cost of goods sold for the period ÷ average inventory for the period, using consistent measurement."
      }
    },
    {
      "id": "financial-statement-analysis-2",
      "front": {
        "ar": "ما قانون دورة التحويل النقدي؟",
        "en": "What is the cash conversion cycle formula?"
      },
      "back": {
        "ar": "أيام المخزون + أيام تحصيل الذمم المدينة − أيام سداد الذمم الدائنة التجارية.",
        "en": "Inventory days + receivable days − trade payable days."
      }
    },
    {
      "id": "financial-statement-analysis-3",
      "front": {
        "ar": "ما قانون نسبة التداول؟",
        "en": "What is the current ratio formula?"
      },
      "back": {
        "ar": "الأصول المتداولة ÷ الالتزامات المتداولة، إذا كان المقام موجبًا؛ وتُفسر مع جودة الأصول وآجال الاستحقاق.",
        "en": "Current assets ÷ current liabilities, when positive; interpret with asset quality and maturity timing."
      }
    },
    {
      "id": "financial-statement-analysis-4",
      "front": {
        "ar": "كيف تحسب هامش صافي الربح؟",
        "en": "How do you calculate net profit margin?"
      },
      "back": {
        "ar": "صافي الدخل ÷ صافي المبيعات × 100%، مع اتساق الفترة وأساس القياس.",
        "en": "Net income ÷ net sales × 100%, with consistent period and measurement basis."
      }
    },
    {
      "id": "financial-statement-analysis-5",
      "front": {
        "ar": "ما قانون نسبة تغطية الفوائد؟",
        "en": "What is the interest coverage ratio formula?"
      },
      "back": {
        "ar": "الربح قبل الفوائد والضرائب ÷ مصروف الفوائد، إذا كان المصروف موجبًا؛ راجع التعريف المستخدم عند المقارنة.",
        "en": "Earnings before interest and taxes ÷ interest expense when positive; verify the definition used in comparisons."
      }
    },
    {
      "id": "financial-statement-analysis-6",
      "front": {
        "ar": "كيف تحسب صافي رأس المال العامل؟",
        "en": "How do you calculate net working capital?"
      },
      "back": {
        "ar": "الأصول المتداولة − الالتزامات المتداولة؛ وقد يختلف رأس المال العامل التشغيلي باستبعاد بنود تمويلية.",
        "en": "Current assets − current liabilities; operating working capital may exclude financing-related items."
      }
    },
    {
      "id": "financial-statement-analysis-7",
      "front": {
        "ar": "كيف تحسب العائد على الأصول في تعريف صافي الدخل؟",
        "en": "How is return on assets calculated using net income?"
      },
      "back": {
        "ar": "صافي الدخل ÷ متوسط إجمالي الأصول، مع توضيح التعريف عند المقارنة لأن بعض الصيغ تستخدم ربحًا تشغيليًا معدلًا.",
        "en": "Net income ÷ average total assets; specify the definition for comparisons because some versions use adjusted operating earnings."
      }
    },
    {
      "id": "financial-statement-analysis-8",
      "front": {
        "ar": "كيف تحسب نسبة التحليل الأفقي للتغير؟",
        "en": "How do you calculate horizontal analysis percentage change?"
      },
      "back": {
        "ar": "(قيمة الفترة الحالية − قيمة فترة الأساس) ÷ قيمة فترة الأساس × 100%، إذا كان الأساس غير صفري، مع الحذر من القيم السالبة.",
        "en": "(Current-period value − base-period value) ÷ base-period value × 100%, with a nonzero base and caution for negative values."
      }
    },
    {
      "id": "financial-statement-analysis-orig-1",
      "front": { "ar": "معادلة دورة تحويل النقد؟", "en": "Cash conversion cycle formula?" },
      "back": { "ar": "دورة تحويل النقد = DSO + DIO − DPO.", "en": "Cash conversion cycle = DSO + DIO − DPO." }
    },
    {
      "id": "financial-statement-analysis-orig-2",
      "front": { "ar": "علامة ضعف جودة أرباح؟", "en": "Sign of weak earnings quality?" },
      "back": { "ar": "ربح متزايد مع تدفق تشغيلي ضعيف وذمم تنمو أسرع من المبيعات.", "en": "Rising profit with weak operating cash flow and receivables outgrowing sales." }
    }
  ],
  "corporate-finance": [
    {
      "id": "corporate-finance-1",
      "front": {
        "ar": "ما قانون تكلفة حقوق الملكية وفق CAPM؟",
        "en": "What is the CAPM cost of equity formula?"
      },
      "back": {
        "ar": "معدل العائد الخالي من المخاطر + بيتا × علاوة مخاطر السوق.",
        "en": "Risk-free rate + beta × market risk premium."
      }
    },
    {
      "id": "corporate-finance-2",
      "front": {
        "ar": "كيف تحسب WACC عند التمويل بالدين وحقوق الملكية فقط؟",
        "en": "How do you calculate WACC with debt and equity only?"
      },
      "back": {
        "ar": "وزن حقوق الملكية بالقيمة السوقية × تكلفتها + وزن الدين بالقيمة السوقية × تكلفة الدين بعد الضريبة.",
        "en": "Market-value equity weight × equity cost + market-value debt weight × after-tax debt cost."
      }
    },
    {
      "id": "corporate-finance-3",
      "front": {
        "ar": "ما قانون درجة الرافعة التشغيلية؟",
        "en": "What is degree of operating leverage?"
      },
      "back": {
        "ar": "هامش المساهمة ÷ الربح التشغيلي عند مستوى نشاط محدد وبافتراض نموذج تكلفة وحجم وربح ملائم.",
        "en": "Contribution margin ÷ operating income at a specified activity level under valid cost-volume-profit assumptions."
      }
    },
    {
      "id": "corporate-finance-4",
      "front": {
        "ar": "ما قانون العائد الجاري للسند؟",
        "en": "What is a bond's current yield formula?"
      },
      "back": {
        "ar": "الفائدة السنوية ÷ سعر السند الحالي × 100%؛ ولا يتضمن أثر فرق سعر الاستحقاق.",
        "en": "Annual coupon interest ÷ current bond price × 100%; excludes the maturity price difference."
      }
    },
    {
      "id": "corporate-finance-5",
      "front": {
        "ar": "كيف تحسب تكلفة الدين بعد الضريبة؟",
        "en": "How do you calculate after-tax cost of debt?"
      },
      "back": {
        "ar": "تكلفة الدين قبل الضريبة × (1 − معدل الضريبة الملائم)، بافتراض قابلية خصم الفوائد والاستفادة من الوفر الضريبي.",
        "en": "Pre-tax cost of debt × (1 − applicable tax rate), assuming interest deductibility and usable tax savings."
      }
    },
    {
      "id": "corporate-finance-6",
      "front": {
        "ar": "كيف تحسب درجة الرافعة المالية في نموذج الفوائد فقط؟",
        "en": "How is financial leverage measured in an interest-only financing model?"
      },
      "back": {
        "ar": "الربح قبل الفوائد والضرائب ÷ (الربح قبل الفوائد والضرائب − الفوائد)، عند مستوى محدد ومقام غير صفري ودون أسهم ممتازة.",
        "en": "EBIT ÷ (EBIT − interest), at a specified level with a nonzero denominator and no preferred stock."
      }
    },
    {
      "id": "corporate-finance-7",
      "front": {
        "ar": "كيف تحسب القيمة المستقبلية لمبلغ واحد؟",
        "en": "How is future value of one amount calculated?"
      },
      "back": {
        "ar": "القيمة الحالية × (1 + معدل العائد لكل فترة) مرفوعًا لعدد الفترات، بافتراض التركيب الدوري.",
        "en": "Present value × (1 + periodic return)^n, assuming periodic compounding."
      }
    },
    {
      "id": "corporate-finance-8",
      "front": {
        "ar": "كيف تُحدد علاوة مخاطر السوق في CAPM؟",
        "en": "How is the market risk premium defined in CAPM?"
      },
      "back": {
        "ar": "العائد المتوقع للسوق ناقص معدل العائد الخالي من المخاطر، باستخدام أفق وأساس قياس متسقين.",
        "en": "Expected market return less the risk-free rate, using a consistent horizon and measurement basis."
      }
    },
    {
      "id": "corporate-finance-orig-1",
      "front": { "ar": "تكلفة الدين في WACC؟", "en": "Cost of debt in WACC?" },
      "back": { "ar": "بعد الضريبة: المعدل × (1 − معدل الضريبة) عند قابلية الفائدة للخصم.", "en": "After tax: rate \u00d7 (1 \u2212 tax rate) when interest is deductible." }
    },
    {
      "id": "corporate-finance-orig-2",
      "front": { "ar": "نموذج جوردون؟", "en": "Gordon model?" },
      "back": { "ar": "P0 = D1 ÷ (ke − g) بشرط ke أكبر من g.", "en": "P0 = D1 / (ke \u2212 g), requiring ke > g." }
    }
  ],
  "decision-analysis": [
    {
      "id": "decision-analysis-1",
      "front": {
        "ar": "ما قانون نقطة التعادل بالوحدات لمنتج واحد؟",
        "en": "What is the break-even units formula for one product?"
      },
      "back": {
        "ar": "التكاليف الثابتة ÷ (سعر الوحدة − التكلفة المتغيرة للوحدة)، إذا كان هامش المساهمة موجبًا وضمن المدى الملائم.",
        "en": "Fixed costs ÷ (unit price − unit variable cost), assuming positive contribution margin and a valid relevant range."
      }
    },
    {
      "id": "decision-analysis-2",
      "front": {
        "ar": "كيف تحسب نسبة هامش الأمان؟",
        "en": "How do you calculate the margin of safety percentage?"
      },
      "back": {
        "ar": "(المبيعات الفعلية أو المتوقعة − مبيعات التعادل) ÷ المبيعات الفعلية أو المتوقعة × 100%، بشرط عدم انعدام المقام.",
        "en": "(Actual or expected sales − break-even sales) ÷ actual or expected sales × 100%, with a nonzero denominator."
      }
    },
    {
      "id": "decision-analysis-3",
      "front": {
        "ar": "ما قانون هامش المساهمة للوحدة؟",
        "en": "What is unit contribution margin?"
      },
      "back": {
        "ar": "سعر بيع الوحدة − إجمالي التكلفة المتغيرة للوحدة؛ وهو المتاح لتغطية الثابت وتحقيق الربح.",
        "en": "Unit selling price − total variable cost per unit; available to cover fixed costs and profit."
      }
    },
    {
      "id": "decision-analysis-4",
      "front": {
        "ar": "كيف تميز التكلفة الملائمة للقرار؟",
        "en": "How do you identify a relevant decision cost?"
      },
      "back": {
        "ar": "تكون مستقبلية ومختلفة بين البدائل، ويشمل التحليل المنافع البديلة المتنازل عنها عند وجودها.",
        "en": "It is future and differs between alternatives; include forgone alternative benefits when applicable."
      }
    },
    {
      "id": "decision-analysis-5",
      "front": {
        "ar": "كيف تحسب كمية المبيعات اللازمة لتحقيق ربح مستهدف قبل الضريبة؟",
        "en": "How do you calculate units needed for a target pre-tax profit?"
      },
      "back": {
        "ar": "(التكاليف الثابتة + الربح المستهدف قبل الضريبة) ÷ هامش مساهمة الوحدة، بافتراض هامش موجب ومدى ملائم.",
        "en": "(Fixed costs + target pre-tax profit) ÷ unit contribution margin, assuming positive margin and a valid relevant range."
      }
    },
    {
      "id": "decision-analysis-6",
      "front": {
        "ar": "كيف ترتب المنتجات عند وجود مورد مقيد واحد؟",
        "en": "How do you prioritize products with one constrained resource?"
      },
      "back": {
        "ar": "قارن هامش المساهمة لكل وحدة من المورد المقيد، مع مراعاة حدود الطلب والقيود الأخرى.",
        "en": "Compare contribution margin per unit of the constrained resource, subject to demand limits and other constraints."
      }
    },
    {
      "id": "decision-analysis-7",
      "front": {
        "ar": "كيف تحسب نسبة هامش المساهمة؟",
        "en": "How do you calculate contribution margin ratio?"
      },
      "back": {
        "ar": "هامش المساهمة ÷ صافي المبيعات، أو هامش الوحدة ÷ سعرها لمنتج واحد، إذا كان المقام غير صفري.",
        "en": "Contribution margin ÷ net sales, or unit contribution ÷ unit price for one product, with a nonzero denominator."
      }
    },
    {
      "id": "decision-analysis-8",
      "front": {
        "ar": "ما قاعدة قبول طلب خاص عند وجود طاقة فائضة؟",
        "en": "What is the rule for a special order with spare capacity?"
      },
      "back": {
        "ar": "قارن الإيرادات التفاضلية بالتكاليف التفاضلية، وراعِ تكلفة الفرصة البديلة إن وجدت وتأثير الطلب على العملاء والأسعار.",
        "en": "Compare incremental revenue with incremental costs, considering any opportunity cost and effects on existing customers and prices."
      }
    },
    {
      "id": "decision-analysis-orig-1",
      "front": { "ar": "نقطة التعادل بالوحدات؟", "en": "Break-even units?" },
      "back": { "ar": "التكاليف الثابتة ÷ هامش مساهمة الوحدة.", "en": "Fixed costs / unit contribution margin." }
    },
    {
      "id": "decision-analysis-orig-2",
      "front": { "ar": "قرار إيقاف خط يعتمد على؟", "en": "Drop-line decision depends on?" },
      "back": { "ar": "هامش المساهمة المفقود مقابل الثابتة القابلة للتجنب فقط.", "en": "Lost contribution versus avoidable fixed cost only." }
    }
  ],
  "risk-mgmt": [
    {
      "id": "risk-mgmt-1",
      "front": {
        "ar": "كيف تحسب الخسارة المتوقعة في نموذج خسارة واحدة؟",
        "en": "How do you calculate expected loss for a single-loss model?"
      },
      "back": {
        "ar": "احتمال الخسارة × مبلغ الخسارة عند وقوعها، بافتراض عدم وجود خسارة في الحالة الأخرى.",
        "en": "Probability of loss × loss amount if it occurs, assuming no loss otherwise."
      }
    },
    {
      "id": "risk-mgmt-2",
      "front": {
        "ar": "ما الفرق بين الخطر الملازم والمتبقي؟",
        "en": "How do inherent and residual risk differ?"
      },
      "back": {
        "ar": "الملازم قبل مراعاة الضوابط؛ والمتبقي بعد مراعاة أثرها، ولا يلزم أن ينعدم.",
        "en": "Inherent risk is before considering controls; residual risk is after considering their effects and need not be zero."
      }
    },
    {
      "id": "risk-mgmt-3",
      "front": {
        "ar": "ما الفرق بين شهية المخاطر وتحمل المخاطر؟",
        "en": "How do risk appetite and risk tolerance differ?"
      },
      "back": {
        "ar": "الشهية تحدد مقدار ونوع المخاطر المقبولة في السعي للأهداف؛ والتحمل يحدد حدود التباين المقبول لهدف محدد.",
        "en": "Appetite describes the amount and type of risk accepted in pursuing objectives; tolerance specifies acceptable variation for a particular objective."
      }
    },
    {
      "id": "risk-mgmt-4",
      "front": {
        "ar": "ماذا يقيس تحليل الحساسية؟",
        "en": "What does sensitivity analysis measure?"
      },
      "back": {
        "ar": "أثر تغير افتراض أو أكثر على النتيجة وفق طريقة التحليل، ولا يحدد احتمال حدوث التغير بذاته.",
        "en": "Effects of changes in assumptions on an outcome under the chosen method; it does not itself establish probabilities."
      }
    },
    {
      "id": "risk-mgmt-5",
      "front": {
        "ar": "ما الفرق بين تجنب الخطر وتخفيفه؟",
        "en": "How do risk avoidance and mitigation differ?"
      },
      "back": {
        "ar": "التجنب يوقف النشاط المولد للخطر؛ والتخفيف يخفض احتماله أو أثره دون أن يزيله بالضرورة.",
        "en": "Avoidance stops the activity generating risk; mitigation reduces likelihood or impact without necessarily eliminating risk."
      }
    },
    {
      "id": "risk-mgmt-6",
      "front": {
        "ar": "كيف يختلف تحليل السيناريو عن تحليل الحساسية أحادي المتغير؟",
        "en": "How does scenario analysis differ from one-variable sensitivity analysis?"
      },
      "back": {
        "ar": "السيناريو يغير مجموعة افتراضات مترابطة؛ وتحليل الحساسية أحادي المتغير يغير افتراضًا واحدًا مع ثبات البقية.",
        "en": "Scenario analysis changes a coherent set of assumptions; one-variable sensitivity changes one assumption while holding the others constant."
      }
    },
    {
      "id": "risk-mgmt-7",
      "front": {
        "ar": "ما معنى قبول الخطر؟",
        "en": "What does risk acceptance mean?"
      },
      "back": {
        "ar": "قرار واعٍ بالاحتفاظ بخطر ضمن المعايير المحددة مع توثيق المبررات ومراقبته، لا تجاهله.",
        "en": "A deliberate decision to retain risk within defined criteria, document the rationale and monitor it, rather than ignore it."
      }
    },
    {
      "id": "risk-mgmt-8",
      "front": {
        "ar": "كيف يختلف نقل الخطر عن إزالته؟",
        "en": "How does risk transfer differ from eliminating risk?"
      },
      "back": {
        "ar": "نقل الخطر يشارك طرفًا آخر بعض تبعاته، مثل التأمين، وقد تبقى مخاطر التحمل والاستثناءات والطرف المقابل.",
        "en": "Risk transfer shifts or shares some consequences with another party, such as insurance; deductibles, exclusions and counterparty risks may remain."
      }
    },
    {
      "id": "risk-mgmt-orig-1",
      "front": { "ar": "استجابات المخاطر الأربع؟", "en": "Four risk responses?" },
      "back": { "ar": "تجنب وتخفيف ونقل وقبول واعٍ.", "en": "Avoid, reduce, transfer, consciously accept." }
    },
    {
      "id": "risk-mgmt-orig-2",
      "front": { "ar": "شهية مقابل تحمل المخاطر؟", "en": "Appetite versus tolerance?" },
      "back": { "ar": "الشهية مستوى عام، والتحمل انحراف مسموح حول هدف.", "en": "Appetite is broad level; tolerance is allowable deviation around an objective." }
    }
  ],
  "investment-decisions": [
    {
      "id": "investment-decisions-1",
      "front": {
        "ar": "ما قانون القيمة الحالية لتدفق واحد بعد n فترات؟",
        "en": "What is present value of one cash flow after n periods?"
      },
      "back": {
        "ar": "التدفق المستقبلي ÷ (1 + معدل الخصم لكل فترة) مرفوعًا لعدد الفترات، مع اتساق المعدل والزمن.",
        "en": "Future cash flow ÷ (1 + periodic discount rate)^n, with consistent timing and rate."
      }
    },
    {
      "id": "investment-decisions-2",
      "front": {
        "ar": "ما قاعدة قبول مشروع مستقل حسب NPV؟",
        "en": "What is the NPV acceptance rule for an independent project?"
      },
      "back": {
        "ar": "يُقبل ماليًا إذا كان NPV موجبًا عند معدل خصم ملائم، مع مراعاة القيود والاعتبارات الأخرى؛ والصفر يعني التعادل عند المعدل.",
        "en": "Financially accept if NPV is positive at an appropriate rate, subject to constraints and other considerations; zero means earning that rate."
      }
    },
    {
      "id": "investment-decisions-3",
      "front": {
        "ar": "كيف تحسب مؤشر الربحية لاستثمار أولي منفرد؟",
        "en": "How do you calculate profitability index for a single initial outlay?"
      },
      "back": {
        "ar": "القيمة الحالية لصافي التدفقات النقدية المستقبلية ÷ الاستثمار الأولي، إذا كان موجبًا.",
        "en": "Present value of future net cash flows ÷ initial outlay, when the outlay is positive."
      }
    },
    {
      "id": "investment-decisions-4",
      "front": {
        "ar": "كيف تحسب فترة الاسترداد البسيطة لتدفقات سنوية متساوية؟",
        "en": "How do you calculate simple payback for equal annual inflows?"
      },
      "back": {
        "ar": "الاستثمار الأولي ÷ صافي التدفق السنوي المنتظم، مع مراعاة توقيت التدفقات عند تفسير الكسور.",
        "en": "Initial outlay ÷ equal annual net inflow, considering cash-flow timing when interpreting fractional periods."
      }
    },
    {
      "id": "investment-decisions-5",
      "front": {
        "ar": "ما تعريف معدل العائد الداخلي؟",
        "en": "What defines the internal rate of return?"
      },
      "back": {
        "ar": "معدل الخصم الذي يجعل صافي القيمة الحالية صفرًا؛ وقد توجد عدة معدلات أو لا يوجد معدل مناسب للتدفقات غير التقليدية.",
        "en": "A discount rate that makes NPV zero; nonconventional cash flows may yield multiple rates or no suitable rate."
      }
    },
    {
      "id": "investment-decisions-6",
      "front": {
        "ar": "كيف تحسب حصيلة بيع أصل بعد الضريبة في مثال مبسط؟",
        "en": "How do you compute after-tax asset disposal proceeds in a simple model?"
      },
      "back": {
        "ar": "سعر البيع − (سعر البيع − القيمة الدفترية الضريبية) × معدل الضريبة، بافتراض تطبيق المعدل على الربح أو الخسارة وإمكان الانتفاع بالأثر الضريبي.",
        "en": "Sale proceeds − (sale proceeds − tax book value) × tax rate, assuming the rate applies to gains or losses and tax effects are usable."
      }
    },
    {
      "id": "investment-decisions-7",
      "front": {
        "ar": "كيف تعالج استرداد رأس المال العامل في نهاية المشروع؟",
        "en": "How is recovered working capital treated at project end?"
      },
      "back": {
        "ar": "يُضاف المبلغ المتوقع استرداده فعليًا إلى التدفق النقدي النهائي، مع عدم افتراض استرداد كامل دون مبرر.",
        "en": "Include expected actual working-capital recovery in terminal cash flow without assuming full recovery without justification."
      }
    },
    {
      "id": "investment-decisions-8",
      "front": {
        "ar": "ما الفرق بين فترة الاسترداد العادية والمخصومة؟",
        "en": "How do simple and discounted payback differ?"
      },
      "back": {
        "ar": "العادية تجمع التدفقات غير المخصومة؛ والمخصومة تجمع القيم الحالية للتدفقات حتى استرداد الاستثمار، وقد لا يتحقق الاسترداد.",
        "en": "Simple payback accumulates undiscounted cash flows; discounted payback accumulates present values until recovery, which may never occur."
      }
    },
    {
      "id": "investment-decisions-orig-1",
      "front": { "ar": "NPV أم IRR عند التعارض لمشاريع متنافية؟", "en": "NPV or IRR when mutually exclusive projects conflict?" },
      "back": { "ar": "NPV لأنه يقيس زيادة الثروة بالمبلغ.", "en": "NPV, as it measures wealth added in currency." }
    },
    {
      "id": "investment-decisions-orig-2",
      "front": { "ar": "فترة الاسترداد تقيس؟", "en": "Payback measures?" },
      "back": { "ar": "السيولة والزمن لاسترداد الاستثمار، لا ربحية ما بعده.", "en": "Liquidity and time to recover investment, not later profitability." }
    }
  ],
  "professional-ethics": [
    {
      "id": "professional-ethics-1",
      "front": {
        "ar": "ما المعايير الأربعة للسلوك المهني في إطار IMA؟",
        "en": "What are the four IMA professional conduct standards?"
      },
      "back": {
        "ar": "الكفاءة والسرية والنزاهة والمصداقية؛ وهي معايير السلوك المهني وليست قائمة المبادئ العامة.",
        "en": "Competence, confidentiality, integrity and credibility; these are conduct standards, not the list of overarching principles."
      }
    },
    {
      "id": "professional-ethics-2",
      "front": {
        "ar": "كيف تتعامل مع طلب تقديم تقرير مضلل؟",
        "en": "How should you handle a request to issue a misleading report?"
      },
      "back": {
        "ar": "ارفض المعالجة المضللة واتبع إجراءات معالجة التعارض والتصعيد الملائمة، مع احترام الالتزامات القانونية والمهنية.",
        "en": "Refuse misleading treatment and follow appropriate conflict-resolution and escalation procedures, respecting legal and professional duties."
      }
    },
    {
      "id": "professional-ethics-3",
      "front": {
        "ar": "ما حدود واجب السرية المهنية؟",
        "en": "What are the limits of professional confidentiality?"
      },
      "back": {
        "ar": "احمِ المعلومات ولا تفصح عنها دون تفويض مناسب أو موجب قانوني، ولا تستخدمها لتحقيق منفعة غير أخلاقية.",
        "en": "Protect information, disclose only with appropriate authorization or legal requirement, and never use it for unethical advantage."
      }
    },
    {
      "id": "professional-ethics-4",
      "front": {
        "ar": "كيف تحد من تحيز التأكيد في التقديرات؟",
        "en": "How can confirmation bias in estimates be reduced?"
      },
      "back": {
        "ar": "افحص الأدلة المخالفة، ووثق الافتراضات والقيود، واطلب مراجعة مستقلة عندما تكون ملائمة.",
        "en": "Examine contrary evidence, document assumptions and limitations, and seek independent review when appropriate."
      }
    },
    {
      "id": "professional-ethics-5",
      "front": {
        "ar": "ما المبادئ العامة الأربعة في إطار IMA؟",
        "en": "What are the four overarching IMA ethical principles?"
      },
      "back": {
        "ar": "الصدق والإنصاف والموضوعية والمسؤولية، وهي متميزة عن معايير الكفاءة والسرية والنزاهة والمصداقية.",
        "en": "Honesty, fairness, objectivity and responsibility; distinct from competence, confidentiality, integrity and credibility standards."
      }
    },
    {
      "id": "professional-ethics-6",
      "front": {
        "ar": "كيف يتعامل المحاسب مع حدود خبرته المهنية؟",
        "en": "How should an accountant handle limitations of professional expertise?"
      },
      "back": {
        "ar": "يفصح عن القيود ذات الصلة، ويطلب المساعدة المؤهلة، ويتجنب إصدار حكم غير مدعوم، ويحافظ على كفاءته المهنية.",
        "en": "Disclose relevant limitations, seek qualified assistance, avoid unsupported judgments and maintain professional competence."
      }
    },
    {
      "id": "professional-ethics-7",
      "front": {
        "ar": "ما المقصود بتعارض المصالح؟",
        "en": "What is a conflict of interest?"
      },
      "back": {
        "ar": "وجود مصلحة أو علاقة قد تؤثر في الحكم المهني أو تبدو مؤثرة فيه؛ يلزم تحديدها والإفصاح ومعالجتها حسب الظروف.",
        "en": "An interest or relationship that may influence or appear to influence professional judgment; identify, disclose and address it as appropriate."
      }
    },
    {
      "id": "professional-ethics-8",
      "front": {
        "ar": "كيف تتعامل مع ضغط موعد التسليم على جودة التقرير؟",
        "en": "How should reporting quality be handled under deadline pressure?"
      },
      "back": {
        "ar": "حافظ على إجراءات التحقق الجوهرية، وأبلغ عن القيود أو التأخير اللازم، ولا تعرض نتائج غير مؤكدة على أنها مؤكدة.",
        "en": "Retain material verification procedures, communicate limitations or necessary delay, and do not present uncertain results as certain."
      }
    },
    {
      "id": "professional-ethics-orig-1",
      "front": { "ar": "معايير IMA الأخلاقية؟", "en": "IMA ethical standards?" },
      "back": { "ar": "الكفاءة والسرية والنزاهة والمصداقية.", "en": "Competence, confidentiality, integrity, credibility." }
    },
    {
      "id": "professional-ethics-orig-2",
      "front": { "ar": "عوامل مثلث الاحتيال؟", "en": "Fraud triangle factors?" },
      "back": { "ar": "عوامل مثلث الاحتيال هي الضغط والفرصة والتبرير.", "en": "Pressure, opportunity, rationalisation." }
    }
  ]
};
