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
    }
  ]
};
