import type { CmaDomain } from "@/data/cma-topics";

type Bilingual = { ar: string; en: string };
export interface CmaDomainRevision {
  principle: Bilingual;
  rule: Bilingual;
  trap: Bilingual;
  prompt: Bilingual;
  answer: Bilingual;
  comparison: {
    first: { title: Bilingual; description: Bilingual };
    second: { title: Bilingual; description: Bilingual };
    distinction: Bilingual;
  };
}

/** Original domain-level review prompts; not official exam questions. */
export const CMA_DOMAIN_REVISION: Record<CmaDomain, CmaDomainRevision> = {
  "external-reporting": {
    "principle": {
      "ar": "الاعتراف يتبع شروط المعيار وليس توقيت التحصيل أو الدفع.",
      "en": "Recognition follows the applicable criteria, not the timing of cash receipts or payments."
    },
    "rule": {
      "ar": "الإهلاك بالقسط الثابت = (التكلفة − القيمة المتبقية) ÷ العمر الإنتاجي.",
      "en": "Straight-line depreciation = (cost − residual value) ÷ useful life."
    },
    "trap": {
      "ar": "لا تخلط بين القيمة العادلة وصافي القيمة القابلة للتحقق أو القيمة الدفترية.",
      "en": "Do not equate fair value with net realizable value or carrying amount."
    },
    "prompt": {
      "ar": "استلمت شركة 9,000 مقدمًا مقابل خدمة لم تبدأ بعد. هل يُعترف بالإيراد كاملًا عند القبض؟",
      "en": "A company receives 9,000 in advance for a service not yet started. Is all revenue recognized on receipt?"
    },
    "answer": {
      "ar": "لا. يُسجل التزام عقد، ثم يُعترف بالإيراد عند الوفاء بالتزام الأداء أو مع الوفاء به.",
      "en": "No. Record a contract liability and recognize revenue when or as the performance obligation is satisfied."
    },
    "comparison": {
      "first": {
        "title": {
          "ar": "القيمة العادلة",
          "en": "Fair value"
        },
        "description": {
          "ar": "سعر خروج في معاملة منظمة بين مشاركي السوق في تاريخ القياس.",
          "en": "Exit price in an orderly transaction between market participants at the measurement date."
        }
      },
      "second": {
        "title": {
          "ar": "صافي القيمة القابلة للتحقق",
          "en": "Net realizable value"
        },
        "description": {
          "ar": "سعر البيع المقدر للمخزون ناقص تكاليف الإتمام والبيع المقدرة.",
          "en": "Estimated inventory selling price less estimated completion and selling costs."
        }
      },
      "distinction": {
        "ar": "القيمة العادلة تعتمد على افتراضات السوق، وصافي القيمة القابلة للتحقق تقدير خاص بالمنشأة.",
        "en": "Fair value uses market-participant assumptions; NRV is entity-specific."
      }
    }
  },
  "planning-budgeting": {
    "principle": {
      "ar": "الموازنة المرنة تعيد حساب التكاليف لمستوى النشاط الفعلي وفق افتراضات الموازنة.",
      "en": "A flexible budget recalculates costs for actual activity using budget assumptions."
    },
    "rule": {
      "ar": "الإنتاج المخطط = المبيعات المخططة + المخزون النهائي المستهدف − المخزون الأولي.",
      "en": "Planned production = planned sales + target ending inventory − beginning inventory."
    },
    "trap": {
      "ar": "لا تساوِ بين إيرادات المبيعات والمقبوضات النقدية؛ راعِ مواعيد التحصيل.",
      "en": "Do not equate sales revenue with cash receipts; consider collection timing."
    },
    "prompt": {
      "ar": "المبيعات المخططة 3,000 وحدة، والمخزون الأولي 450، والنهائي المستهدف 650. كم وحدة يجب إنتاجها؟",
      "en": "Planned sales are 3,000 units, beginning inventory is 450 and target ending inventory is 650. How many units must be produced?"
    },
    "answer": {
      "ar": "الإنتاج = 3,000 + 650 − 450 = 3,200 وحدة.",
      "en": "Production = 3,000 + 650 − 450 = 3,200 units."
    },
    "comparison": {
      "first": {
        "title": {
          "ar": "الموازنة الثابتة",
          "en": "Static budget"
        },
        "description": {
          "ar": "تستخدم حجم النشاط المخطط دون تعديله لمستوى النشاط الفعلي.",
          "en": "Uses planned activity volume without adjusting it to actual activity."
        }
      },
      "second": {
        "title": {
          "ar": "الموازنة المرنة",
          "en": "Flexible budget"
        },
        "description": {
          "ar": "تعيد تقدير الإيرادات والتكاليف وفق حجم النشاط الفعلي باستخدام افتراضات الموازنة.",
          "en": "Recalculates budgeted revenues and costs at actual activity using budget assumptions."
        }
      },
      "distinction": {
        "ar": "الموازنة المرنة تساعد في عزل أثر اختلاف حجم النشاط عن انحرافات الأداء.",
        "en": "A flexible budget helps separate activity-volume effects from performance variances."
      }
    }
  },
  "performance-mgmt": {
    "principle": {
      "ar": "قيّم المدير على النتائج التي يستطيع التأثير فيها ضمن صلاحياته والفترة المحددة.",
      "en": "Evaluate managers on results they can influence within their authority and time horizon."
    },
    "rule": {
      "ar": "انحراف كفاءة العمل = (الساعات الفعلية − الساعات المعيارية للإنتاج الفعلي) × المعدل المعياري.",
      "en": "Labor efficiency variance = (actual hours − standard hours allowed for actual output) × standard rate."
    },
    "trap": {
      "ar": "انحراف التكلفة الموجب وفق اصطلاح الفعلي ناقص المعياري غير ملائم عادةً؛ تحقق من الاصطلاح وأسباب الانحراف.",
      "en": "A positive cost variance under actual-minus-standard is normally unfavorable; verify the convention and investigate its causes."
    },
    "prompt": {
      "ar": "أُنتجت 500 وحدة بمعيار ساعتين للوحدة، واستُخدمت 950 ساعة بمعدل معياري 12. احسب انحراف كفاءة العمل وفق اصطلاح الفعلي ناقص المعياري.",
      "en": "Output is 500 units at two standard hours per unit. Actual hours are 950 and the standard rate is 12. Calculate the labor efficiency variance using actual minus standard."
    },
    "answer": {
      "ar": "(950 − 1,000) × 12 = −600؛ أي 600 ملائم من حيث التكلفة، مع ضرورة مراجعة الجودة.",
      "en": "(950 − 1,000) × 12 = −600, or 600 favorable in cost terms; quality still requires review."
    },
    "comparison": {
      "first": {
        "title": {
          "ar": "انحراف معدل الأجر",
          "en": "Labor rate variance"
        },
        "description": {
          "ar": "فرق معدل الأجر الفعلي والمعياري مضروبًا في الساعات الفعلية.",
          "en": "Actual minus standard hourly rate multiplied by actual hours."
        }
      },
      "second": {
        "title": {
          "ar": "انحراف كفاءة العمل",
          "en": "Labor efficiency variance"
        },
        "description": {
          "ar": "فرق الساعات الفعلية والمعيارية المسموح بها للإنتاج الفعلي مضروبًا في المعدل المعياري.",
          "en": "Actual minus standard hours allowed for actual output, multiplied by the standard rate."
        }
      },
      "distinction": {
        "ar": "استخدم الساعات الفعلية في انحراف المعدل والمعدل المعياري في انحراف الكفاءة.",
        "en": "Use actual hours for the rate variance and the standard rate for the efficiency variance."
      }
    }
  },
  "cost-mgmt": {
    "principle": {
      "ar": "تميّز التكلفة الثابتة الإجمالية عن نصيب الوحدة منها؛ افتراض الثبات مقيد بمدى النشاط الملائم.",
      "en": "Distinguish total fixed cost from fixed cost per unit; constancy is limited to the relevant range."
    },
    "rule": {
      "ar": "معدل النشاط = تكلفة مجمع النشاط ÷ حجم مسبب التكلفة، وفق أساس التحميل المحدد.",
      "en": "Activity rate = activity cost pool ÷ cost-driver volume, using the specified allocation basis."
    },
    "trap": {
      "ar": "التكاليف المشتركة قبل نقطة الانفصال ليست تفاضلية لقرار المعالجة اللاحقة إذا لم تتغير بين البدائل.",
      "en": "Pre-split-off joint costs are not differential to a further-processing decision if they do not change between alternatives."
    },
    "prompt": {
      "ar": "تكلفة مجمع نشاط إعداد الآلات 36,000 لعدد 180 عملية إعداد. كم يُحمّل على منتج يستخدم 25 عملية؟",
      "en": "A machine setup cost pool is 36,000 for 180 setups. How much is allocated to a product using 25 setups?"
    },
    "answer": {
      "ar": "معدل النشاط = 200 للعملية؛ التكلفة المحملة = 200 × 25 = 5,000.",
      "en": "Activity rate = 200 per setup; allocated cost = 200 × 25 = 5,000."
    },
    "comparison": {
      "first": {
        "title": {
          "ar": "التكاليف الثابتة",
          "en": "Fixed costs"
        },
        "description": {
          "ar": "تبقى ثابتة إجمالًا ضمن مدى النشاط الملائم والفترة المحددة، وتتغير لكل وحدة مع الحجم.",
          "en": "Remain constant in total within the relevant range and period, while per-unit cost changes with volume."
        }
      },
      "second": {
        "title": {
          "ar": "التكاليف المتغيرة",
          "en": "Variable costs"
        },
        "description": {
          "ar": "تتغير إجمالًا مع النشاط، وتظل تكلفة الوحدة ثابتة تقريبًا وفق الافتراضات الخطية.",
          "en": "Change in total with activity; unit cost is approximately constant under linear assumptions."
        }
      },
      "distinction": {
        "ar": "حدد هل المطلوب تكلفة إجمالية أم تكلفة للوحدة قبل تطبيق قاعدة سلوك التكلفة.",
        "en": "Identify whether total or per-unit cost is requested before applying a cost-behavior rule."
      }
    }
  },
  "internal-controls": {
    "principle": {
      "ar": "توزيع الاعتماد والحيازة والتسجيل والمراجعة يقلل احتمال إخفاء الأخطاء والاحتيال.",
      "en": "Separating authorization, custody, recording and review reduces opportunities to conceal error and fraud."
    },
    "rule": {
      "ar": "الرقابة الوقائية تحد من وقوع الخطأ؛ والكاشفة تحدده بعد وقوعه؛ والتصحيحية تعالج آثاره أو أسبابه.",
      "en": "Preventive controls reduce occurrence; detective controls identify problems; corrective controls address effects or causes."
    },
    "trap": {
      "ar": "وجود إجراء رقابي مكتوب لا يثبت فعاليته التشغيلية ولا يوفر ضمانًا مطلقًا.",
      "en": "A documented control does not establish operating effectiveness or provide absolute assurance."
    },
    "prompt": {
      "ar": "اكتشف المراجع فاتورة مكررة عند مطابقة الحسابات بعد تسجيلها. هل المطابقة وقائية أم كاشفة؟",
      "en": "An auditor detects a duplicate invoice during a reconciliation after posting. Is the reconciliation preventive or detective?"
    },
    "answer": {
      "ar": "رقابة كاشفة؛ لأنها تحدد الخطأ بعد وقوعه. عكس القيد بعد التحقق إجراء تصحيحي.",
      "en": "Detective control because it identifies an error after occurrence. Reversing the verified duplicate is corrective."
    },
    "comparison": {
      "first": {
        "title": {
          "ar": "الرقابة الوقائية",
          "en": "Preventive control"
        },
        "description": {
          "ar": "تخفض احتمال وقوع الخطأ أو المخالفة قبل حدوثها، مثل اعتماد المعاملة.",
          "en": "Reduces the likelihood of error or violation before occurrence, such as transaction authorization."
        }
      },
      "second": {
        "title": {
          "ar": "الرقابة الكاشفة",
          "en": "Detective control"
        },
        "description": {
          "ar": "تكتشف الأخطاء أو المخالفات التي وقعت، مثل مطابقة الحسابات.",
          "en": "Identifies errors or violations that occurred, such as account reconciliation."
        }
      },
      "distinction": {
        "ar": "تصنيف الرقابة يعتمد على هدفها وطريقة عملها، وليس اسم الأداة وحده.",
        "en": "Control classification depends on its objective and operation, not merely the tool's name."
      }
    }
  },
  "technology-analytics": {
    "principle": {
      "ar": "التحليلات الوصفية تلخص ما حدث، والتنبؤية تقدّر ما قد يحدث، والتوجيهية تقترح إجراءات.",
      "en": "Descriptive analytics summarizes what happened, predictive analytics estimates possible outcomes, and prescriptive analytics recommends actions."
    },
    "rule": {
      "ar": "في نموذج خطي مبسط، القيمة المتوقعة = الثابت + المعامل × قيمة المتغير، ضمن نطاق ملاءمة النموذج.",
      "en": "In a simple linear model, prediction = intercept + coefficient × input, within the model's applicable range."
    },
    "trap": {
      "ar": "الارتباط لا يثبت السببية، والأتمتة لا تضمن صحة المدخلات أو الاستثناءات.",
      "en": "Correlation does not establish causation, and automation does not guarantee valid inputs or exception handling."
    },
    "prompt": {
      "ar": "أظهر نموذج ارتباطًا قويًا بين الإنفاق الإعلاني والمبيعات. هل يكفي ذلك لإثبات أن الإعلان تسبب في الزيادة؟",
      "en": "A model shows a strong association between advertising spending and sales. Does this establish that advertising caused the increase?"
    },
    "answer": {
      "ar": "لا. قد تؤثر الموسمية أو متغيرات أخرى؛ يتطلب الاستدلال السببي تصميمًا وتحليلًا مناسبين.",
      "en": "No. Seasonality or other factors may affect both; causal inference requires appropriate design and analysis."
    },
    "comparison": {
      "first": {
        "title": {
          "ar": "التحليلات التنبؤية",
          "en": "Predictive analytics"
        },
        "description": {
          "ar": "تقدّر النتائج المحتملة باستخدام البيانات والنماذج.",
          "en": "Estimates possible outcomes using data and models."
        }
      },
      "second": {
        "title": {
          "ar": "التحليلات التوجيهية",
          "en": "Prescriptive analytics"
        },
        "description": {
          "ar": "تقترح إجراءات في ضوء الأهداف والقيود والنتائج المحتملة.",
          "en": "Recommends actions given objectives, constraints and possible outcomes."
        }
      },
      "distinction": {
        "ar": "توقع الطلب لا يحدد تلقائيًا الكمية المثلى للشراء؛ يلزم تحليل القرار والقيود.",
        "en": "A demand forecast does not automatically determine optimal purchasing quantity; decision analysis and constraints are needed."
      }
    }
  },
  "financial-statement-analysis": {
    "principle": {
      "ar": "قارن النسب عبر الفترات والمنشآت مع مراعاة السياسات المحاسبية والصناعة والموسمية.",
      "en": "Compare ratios across periods and firms while considering accounting policies, industry and seasonality."
    },
    "rule": {
      "ar": "دورة التحويل النقدي = أيام المخزون + أيام التحصيل − أيام سداد الموردين.",
      "en": "Cash conversion cycle = inventory days + receivable days − trade payable days."
    },
    "trap": {
      "ar": "نسبة تداول مرتفعة لا تعني بالضرورة سيولة كافية؛ فقد يكون المخزون بطيء الحركة أو التحصيل متعثرًا.",
      "en": "A high current ratio does not necessarily imply sufficient liquidity; inventory may be slow-moving or receivables difficult to collect."
    },
    "prompt": {
      "ar": "أيام المخزون 45، وأيام التحصيل 35، وأيام سداد الموردين 55. احسب دورة التحويل النقدي.",
      "en": "Inventory days are 45, receivable days 35 and trade payable days 55. Calculate the cash conversion cycle."
    },
    "answer": {
      "ar": "45 + 35 − 55 = 25 يومًا؛ تُفسر النتيجة في سياق النشاط وشروط التجارة.",
      "en": "45 + 35 − 55 = 25 days; interpret the result in the business and trade-terms context."
    },
    "comparison": {
      "first": {
        "title": {
          "ar": "السيولة",
          "en": "Liquidity"
        },
        "description": {
          "ar": "القدرة على الوفاء بالالتزامات القريبة عند استحقاقها.",
          "en": "Ability to meet near-term obligations as they fall due."
        }
      },
      "second": {
        "title": {
          "ar": "الملاءة",
          "en": "Solvency"
        },
        "description": {
          "ar": "القدرة على تحمل الالتزامات والاستمرار ماليًا على المدى الطويل.",
          "en": "Ability to sustain obligations and financial viability over the long term."
        }
      },
      "distinction": {
        "ar": "قد تكون المنشأة مليئة ماليًا لكنها تواجه أزمة نقدية قصيرة الأجل.",
        "en": "A solvent company may still face a short-term cash shortage."
      }
    }
  },
  "corporate-finance": {
    "principle": {
      "ar": "تكلفة التمويل تعتمد على مخاطر التدفقات وهيكل التمويل، ولا تساوي تكلفة الدين وحدها.",
      "en": "Financing cost depends on cash-flow risk and capital structure; it is not simply the cost of debt."
    },
    "rule": {
      "ar": "في هيكل مبسط من الدين وحقوق الملكية: WACC = وزن الملكية × تكلفتها + وزن الدين × تكلفته بعد الضريبة.",
      "en": "For a simple debt-and-equity structure: WACC = equity weight × equity cost + debt weight × after-tax debt cost."
    },
    "trap": {
      "ar": "لا تستخدم أوزانًا دفترية بدل السوقية دون مبرر، ولا تطبق معدلًا واحدًا على مشروعات مختلفة المخاطر بلا تعديل.",
      "en": "Do not substitute book weights for market weights without justification or apply one rate to projects with different risk without adjustment."
    },
    "prompt": {
      "ar": "وزن حقوق الملكية بالقيمة السوقية 75% وتكلفتها 12%، ووزن الدين 25% وتكلفته بعد الضريبة 4%. احسب WACC.",
      "en": "Market-value equity weight is 75% at 12% cost, and debt weight is 25% at 4% after-tax cost. Calculate WACC."
    },
    "answer": {
      "ar": "WACC = 0.75 × 12% + 0.25 × 4% = 10%.",
      "en": "WACC = 0.75 × 12% + 0.25 × 4% = 10%."
    },
    "comparison": {
      "first": {
        "title": {
          "ar": "الرافعة التشغيلية",
          "en": "Operating leverage"
        },
        "description": {
          "ar": "تنشأ من التكاليف التشغيلية الثابتة وتؤثر في حساسية الربح التشغيلي للمبيعات.",
          "en": "Arises from fixed operating costs and affects operating-income sensitivity to sales."
        }
      },
      "second": {
        "title": {
          "ar": "الرافعة المالية",
          "en": "Financial leverage"
        },
        "description": {
          "ar": "تنشأ من الالتزامات التمويلية الثابتة وتؤثر في حساسية عائد الملكية لتغير الربح التشغيلي.",
          "en": "Arises from fixed financing obligations and affects equity-return sensitivity to operating-income changes."
        }
      },
      "distinction": {
        "ar": "لا تخلط بين التكاليف التشغيلية الثابتة والفوائد التمويلية عند تحليل الرافعة.",
        "en": "Do not confuse fixed operating costs with financing interest when analyzing leverage."
      }
    }
  },
  "decision-analysis": {
    "principle": {
      "ar": "التكاليف ذات الصلة مستقبلية وتختلف بين البدائل؛ أدرج تكلفة الفرصة البديلة عند وجودها.",
      "en": "Relevant costs are future and differ between alternatives; include opportunity costs where applicable."
    },
    "rule": {
      "ar": "نقطة التعادل بالوحدات = التكاليف الثابتة ÷ هامش مساهمة الوحدة، إذا كان الهامش موجبًا والافتراضات صالحة.",
      "en": "Break-even units = fixed costs ÷ unit contribution margin, if margin is positive and assumptions hold."
    },
    "trap": {
      "ar": "لا تعتبر التكلفة الغارقة أو كامل التكاليف الثابتة الموزعة وفرًا متوقعًا عند إغلاق قسم.",
      "en": "Do not treat sunk costs or all allocated fixed costs as savings from closing a department."
    },
    "prompt": {
      "ar": "سعر بيع الوحدة 70 وتكلفتها المتغيرة 45 والتكاليف الثابتة 50,000. احسب نقطة التعادل بالوحدات ضمن المدى الملائم.",
      "en": "Unit selling price is 70, variable cost is 45 and fixed costs are 50,000. Calculate break-even units within the relevant range."
    },
    "answer": {
      "ar": "هامش المساهمة = 25 للوحدة؛ نقطة التعادل = 50,000 ÷ 25 = 2,000 وحدة.",
      "en": "Unit contribution margin = 25; break-even volume = 50,000 ÷ 25 = 2,000 units."
    },
    "comparison": {
      "first": {
        "title": {
          "ar": "التكلفة الغارقة",
          "en": "Sunk cost"
        },
        "description": {
          "ar": "تكلفة ماضية لا يمكن استردادها ولا تتغير بالقرار الحالي.",
          "en": "A past unrecoverable cost that cannot be changed by the current decision."
        }
      },
      "second": {
        "title": {
          "ar": "تكلفة الفرصة البديلة",
          "en": "Opportunity cost"
        },
        "description": {
          "ar": "المنفعة من أفضل بديل متاح يتم التخلي عنه بسبب الاختيار.",
          "en": "Benefit forgone from the best available alternative because of a choice."
        }
      },
      "distinction": {
        "ar": "استبعد التكلفة الغارقة، وأدرج تكلفة الفرصة البديلة ذات الصلة حتى لو لم تُسجل محاسبيًا.",
        "en": "Exclude sunk costs and include relevant opportunity costs even if they are not recorded in the accounts."
      }
    }
  },
  "risk-mgmt": {
    "principle": {
      "ar": "قيّم احتمال الخطر وأثره في ضوء الأهداف والضوابط ومعايير قبول الخطر.",
      "en": "Assess likelihood and impact against objectives, controls and risk acceptance criteria."
    },
    "rule": {
      "ar": "في نموذج خسارة واحدة مبسط: الخسارة المتوقعة = احتمال الخسارة × مبلغ الخسارة عند وقوعها.",
      "en": "In a simple single-loss model: expected loss = probability of loss × loss amount if it occurs."
    },
    "trap": {
      "ar": "تحليل الحساسية لا يقيس احتمالات النتائج بذاته، ونقل المخاطر لا يزيل بالضرورة جميع المخاطر.",
      "en": "Sensitivity analysis does not itself measure outcome probabilities, and risk transfer does not necessarily eliminate all risk."
    },
    "prompt": {
      "ar": "احتمال خسارة واحدة قدرها 80,000 هو 5%، ولا توجد خسارة في الحالة الأخرى. ما الخسارة المتوقعة؟",
      "en": "A single loss of 80,000 has a 5% probability, with no loss otherwise. What is the expected loss?"
    },
    "answer": {
      "ar": "0.05 × 80,000 = 4,000؛ وهو متوسط احتمالي وليس أقصى خسارة ممكنة.",
      "en": "0.05 × 80,000 = 4,000, a probability-weighted mean rather than the maximum possible loss."
    },
    "comparison": {
      "first": {
        "title": {
          "ar": "الخطر الملازم",
          "en": "Inherent risk"
        },
        "description": {
          "ar": "التعرض للمخاطر قبل مراعاة أثر الضوابط أو الاستجابات ذات الصلة.",
          "en": "Risk exposure before considering relevant controls or responses."
        }
      },
      "second": {
        "title": {
          "ar": "الخطر المتبقي",
          "en": "Residual risk"
        },
        "description": {
          "ar": "التعرض الذي يبقى بعد مراعاة أثر الضوابط أو الاستجابات.",
          "en": "Exposure remaining after considering the effects of controls or responses."
        }
      },
      "distinction": {
        "ar": "لا يعني تنفيذ الضوابط أن الخطر المتبقي يساوي صفرًا؛ يلزم تقييم فعاليتها.",
        "en": "Implementing controls does not mean residual risk is zero; effectiveness must be assessed."
      }
    }
  },
  "investment-decisions": {
    "principle": {
      "ar": "قيّم التدفقات النقدية التفاضلية بعد الضريبة وتوقيت رأس المال العامل والتدفقات النهائية.",
      "en": "Evaluate incremental after-tax cash flows, working-capital timing and terminal flows."
    },
    "rule": {
      "ar": "صافي القيمة الحالية = مجموع القيم الحالية لصافي التدفقات المستقبلية − الاستثمار الأولي، في حالة استثمار أولي منفرد.",
      "en": "NPV = sum of present values of future net cash flows − initial outlay, for a single initial investment."
    },
    "trap": {
      "ar": "قد يتعارض ترتيب المشروعات المتنافية وفق IRR وNPV؛ عند تعظيم القيمة استخدم NPV بمعدل خصم ملائم.",
      "en": "IRR and NPV may rank mutually exclusive projects differently; for value maximization use NPV at an appropriate discount rate."
    },
    "prompt": {
      "ar": "استثمار أولي 20,000 وتدفق صافٍ واحد بعد سنة 23,100 بمعدل خصم 10%. احسب صافي القيمة الحالية.",
      "en": "Initial investment is 20,000 with one net inflow of 23,100 after a year and a 10% discount rate. Calculate NPV."
    },
    "answer": {
      "ar": "صافي القيمة الحالية = 23,100 ÷ 1.10 − 20,000 = 1,000.",
      "en": "NPV = 23,100 ÷ 1.10 − 20,000 = 1,000."
    },
    "comparison": {
      "first": {
        "title": {
          "ar": "صافي القيمة الحالية",
          "en": "Net present value (NPV)"
        },
        "description": {
          "ar": "مقياس نقدي للقيمة الحالية لصافي التدفقات بعد خصم الاستثمار الأولي المنفرد.",
          "en": "A monetary measure of present value of future net cash flows less a single initial outlay."
        }
      },
      "second": {
        "title": {
          "ar": "معدل العائد الداخلي",
          "en": "Internal rate of return (IRR)"
        },
        "description": {
          "ar": "معدل خصم يجعل صافي القيمة الحالية مساويًا للصفر؛ قد توجد معدلات متعددة أو لا يوجد معدل مناسب.",
          "en": "A discount rate that makes NPV zero; multiple rates or no suitable rate may exist."
        }
      },
      "distinction": {
        "ar": "عند تعارض ترتيب المشروعات المتنافية، استخدم صافي القيمة الحالية بمعدل ملائم لتعظيم القيمة.",
        "en": "When mutually exclusive project rankings conflict, use NPV at an appropriate rate to maximize value."
      }
    }
  },
  "professional-ethics": {
    "principle": {
      "ar": "حافظ على الكفاءة والسرية والنزاهة والمصداقية، وافصح عن القيود المؤثرة والمصالح المتعارضة.",
      "en": "Maintain competence, confidentiality, integrity and credibility, and disclose material limitations and conflicts."
    },
    "rule": {
      "ar": "تحقق من الأدلة واتبع إجراءات معالجة التعارض والتصعيد المهنية الملائمة.",
      "en": "Verify evidence and follow applicable professional conflict-resolution and escalation procedures."
    },
    "trap": {
      "ar": "لا تعتبر توجيه المدير مبررًا لتقديم معلومات مضللة أو تجاوز الالتزامات المهنية.",
      "en": "Management instructions do not justify misleading reporting or overriding professional obligations."
    },
    "prompt": {
      "ar": "طلب مدير من المحاسب حذف إفصاح جوهري عن قيود البيانات حتى يبدو التقرير أكثر دقة. هل موافقة المدير تكفي؟",
      "en": "A manager asks an accountant to omit a material data limitation to make a report appear more precise. Is management approval sufficient?"
    },
    "answer": {
      "ar": "لا. يجب عدم تقديم معلومات مضللة، مع الإفصاح الملائم واتباع إجراءات التصعيد المهنية عند الحاجة.",
      "en": "No. Avoid misleading reporting, disclose appropriately and follow applicable professional escalation procedures when necessary."
    },
    "comparison": {
      "first": {
        "title": {
          "ar": "النزاهة",
          "en": "Integrity"
        },
        "description": {
          "ar": "التصرف بأمانة وتجنب السلوك المهني غير السليم ومعالجة تعارض المصالح.",
          "en": "Act honestly, avoid improper professional conduct and address conflicts of interest."
        }
      },
      "second": {
        "title": {
          "ar": "المصداقية",
          "en": "Credibility"
        },
        "description": {
          "ar": "توصيل المعلومات بإنصاف وموضوعية والإفصاح عن المعلومات والقيود الجوهرية.",
          "en": "Communicate information fairly and objectively and disclose material information and limitations."
        }
      },
      "distinction": {
        "ar": "الأمانة الشخصية لا تكفي إذا كان التقرير يحجب معلومات جوهرية يحتاجها مستخدموه.",
        "en": "Personal honesty is insufficient if a report omits material information needed by its users."
      }
    }
  }
};
