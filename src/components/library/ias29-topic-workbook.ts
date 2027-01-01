import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual supplementary IAS 29 workbook. ACCA DipIFR Dec2026–Jun2027 syllabus p6 excludes hyperinflationary reporting and the effects of price changes. References: IAS 29, IFRIC 7 and underlying standards. Fictional currency HU; no actual exam models imported. */
export const ias29Topics = [
  {
    "sheet": {
      "id": "ias29-scope-indicators",
      "title": {
        "ar": "النطاق ومؤشرات التضخم المفرط",
        "en": "Scope and hyperinflation indicators"
      },
      "summary": {
        "ar": "يطبق IAS29 على العملة الوظيفية لاقتصاد مفرط التضخم؛ المحتوى تكميلي، إذ يستبعد DipIFR ديسمبر 2026 ويونيو 2027 أثر تغير الأسعار والتقارير في اقتصادات التضخم المفرط.",
        "en": "IAS 29 applies to the functional currency of a hyperinflationary economy. Supplementary only: December 2026 and June 2027 DipIFR excludes price-change effects and hyperinflationary financial reporting."
      },
      "rules": [
        {
          "title": {
            "ar": "العملة الوظيفية",
            "en": "Functional currency"
          },
          "detail": {
            "ar": "حدد العملة وفق IAS21 ولا تعتمد على بلد التسجيل أو عملة العرض وحدها.",
            "en": "Determine currency under IAS 21, not solely incorporation country or presentation currency."
          },
          "ref": "IAS 29:1; IAS 21:9–12"
        },
        {
          "title": {
            "ar": "المؤشرات النوعية",
            "en": "Qualitative indicators"
          },
          "detail": {
            "ar": "اتجاه الجمهور إلى الأصول غير النقدية أو عملة مستقرة، التسعير بعملة مستقرة، تعويض خسارة القوة الشرائية بالبيع الآجل، وربط الأجور والأسعار والفائدة بمؤشر.",
            "en": "Preference for non-monetary assets or stable currency, pricing in stable currency, credit-price compensation for lost purchasing power, and indexed wages, prices and interest."
          },
          "ref": "IAS 29:3"
        },
        {
          "title": {
            "ar": "المؤشر الكمي",
            "en": "Quantitative indicator"
          },
          "detail": {
            "ar": "تضخم تراكمي يقارب 100% أو أكثر في ثلاث سنوات مؤشر مهم لا حد آلي وحيد؛ طبّق الحكم على مجمل الأدلة.",
            "en": "Three-year cumulative inflation around 100% or more is important evidence, not a single automatic threshold; assess all evidence."
          },
          "ref": "IAS 29:3–4"
        }
      ],
      "flow": [
        {
          "ar": "حدد العملة الوظيفية",
          "en": "Determine functional currency"
        },
        {
          "ar": "احسب التراكمي",
          "en": "Compute cumulative change"
        },
        {
          "ar": "وازن الأدلة النوعية",
          "en": "Assess qualitative evidence"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "العملة الوظيفية مفرطة التضخم",
            "en": "Hyperinflationary functional currency"
          },
          "treatment": {
            "ar": "أعد البيان حتى إذا كانت عملة العرض مستقرة.",
            "en": "Restate even when presentation currency is stable."
          },
          "ref": "IAS 29:1"
        },
        {
          "item": {
            "ar": "عملة عرض مفرطة فقط",
            "en": "Hyperinflationary presentation currency only"
          },
          "treatment": {
            "ar": "لا يكفي وحده لتطبيق IAS29 على العملة الوظيفية؛ افحص قواعد ترجمة IAS21 المنطبقة.",
            "en": "Alone insufficient to trigger IAS 29 for functional currency; assess applicable IAS 21 translation rules."
          },
          "ref": "IAS 29:1; IAS 21"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "قرائن الاقتصاد",
            "en": "Economic evidence"
          },
          "prompt": {
            "ar": "مؤشرات ثلاث سنوات من 100 إلى 130 ثم 169 ثم 202.8. الأجور مرتبطة بالمؤشر والسكان يفضلون عملة مستقرة. الوحدة تستخدم عملة هذا الاقتصاد وظيفياً. احسب التضخم وناقش النطاق؛ لا أرصدة.",
            "en": "Three-year index from 100 to 130, 169 then 202.8. Wages indexed and population prefers stable currency. Entity's functional currency is that economy's currency. Calculate inflation and discuss scope; no balances."
          },
          "calculation": [
            {
              "math": "(202.8 ÷ 100 − 1) × 100% = 102.8%"
            },
            {
              "math": "102.8% + qualitative evidence"
            }
          ],
          "journals": [],
          "ref": "IAS 29:1–4"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تجعل نسبة 100% قراراً آلياً",
          "en": "Do not treat 100% as automatic bright line"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "العملة تحدد وحدة القياس الاقتصادية.",
          "en": "Functional currency determines the economic measurement unit."
        },
        "trap": {
          "ar": "لا تستخدم عملة العرض وحدها لتحديد النطاق.",
          "en": "Do not use presentation currency alone."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "التضخم التراكمي",
              "en": "Cumulative inflation"
            },
            {
              "ar": "التقييم",
              "en": "Assessment"
            }
          ],
          "why": {
            "ar": "لا قيد؛ الأدلة تدعم التضخم المفرط لكن الحكم اقتصادي كلي، لا مجموع نسب سنوية أو اختبار آلي.",
            "en": "No entry; evidence supports hyperinflation, but judgment is economy-wide, not a sum of annual rates or automatic test."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة تكميلية: اذكر العملة والأدلة الكمية والنوعية.",
        "en": "Supplementary: identify currency, quantitative and qualitative evidence."
      }
    }
  },
  {
    "sheet": {
      "id": "ias29-monetary-units",
      "title": {
        "ar": "وحدة القياس والبنود النقدية",
        "en": "Measuring unit and monetary items"
      },
      "summary": {
        "ar": "حوّل الأرقام إلى قوة شرائية عند نهاية الفترة؛ الأرصدة النقدية محددة بمبلغ نقدي فلا تضرب في معامل التضخم العام.",
        "en": "Express amounts in closing purchasing power; monetary balances are fixed or determinable cash amounts and are not multiplied by the general index."
      },
      "rules": [
        {
          "title": {
            "ar": "النقدي",
            "en": "Monetary"
          },
          "detail": {
            "ar": "النقد وحقوق قبض أو التزامات دفع مبلغ محدد أو قابل للتحديد؛ تعكس بالفعل وحدة نهاية الفترة.",
            "en": "Cash and rights/obligations to receive or pay fixed or determinable cash; already expressed in closing measuring units."
          },
          "ref": "IAS 29:12; IAS 21:8"
        },
        {
          "title": {
            "ar": "المرتبط بالمؤشر",
            "en": "Index-linked balances"
          },
          "detail": {
            "ar": "عدل وفق العقد لتحديد المبلغ المستحق في نهاية الفترة، وليس ضربه مجدداً في المؤشر العام.",
            "en": "Adjust under contract to determine end-period amount, not a second general-index multiplication."
          },
          "ref": "IAS 29:13"
        },
        {
          "title": {
            "ar": "غير النقدي",
            "en": "Non-monetary"
          },
          "detail": {
            "ar": "إذا كان بالتكلفة التاريخية يعاد بيانه من التاريخ المناسب؛ ما يقاس بالفعل بقيمة نهاية الفترة لا يعدل ثانية.",
            "en": "Historical-cost items are restated from appropriate dates; amounts already at closing current value are not restated again."
          },
          "ref": "IAS 29:14–15"
        }
      ],
      "flow": [
        {
          "ar": "اختبر التسوية بنقد ثابت",
          "en": "Test fixed cash settlement"
        },
        {
          "ar": "افحص الربط التعاقدي",
          "en": "Check contractual indexation"
        },
        {
          "ar": "حدد الأرصدة التاريخية",
          "en": "Identify historical balances"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "عميل نقدي",
            "en": "Trade receivable"
          },
          "treatment": {
            "ar": "نقدي، لا تضرب رصيد الإقفال في المؤشر.",
            "en": "Monetary; no index multiplier on closing balance."
          },
          "ref": "IAS 29:12"
        },
        {
          "item": {
            "ar": "دفعة مقدمة لاستلام بضاعة",
            "en": "Prepayment for goods"
          },
          "treatment": {
            "ar": "عادة غير نقدية إذا كانت تسوي بتسليم بضائع لا نقد.",
            "en": "Normally non-monetary where settled by goods rather than cash."
          },
          "ref": "IAS 21:16"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "فرز رصيد الإقفال",
            "en": "Closing balance classification"
          },
          "prompt": {
            "ar": "الوحدة الافتراضية HU: نقد 36,000، عملاء ثابتون 24,000، قرض أصل 80,000 مربوط تعاقدياً بمعامل 1.25 لم يسو بعد، ومخزون مقاس بقيمة نهاية الفترة 42,000. حدد أرصدة عرض الإقفال فقط، لا تطلب كامل الحسابات.",
            "en": "Fictional currency HU: cash 36,000, fixed receivables 24,000, loan principal 80,000 contractually indexed by 1.25 not yet settled, and inventory already measured at closing current value 42,000. Identify closing reporting balances only, not full accounts."
          },
          "calculation": [
            {
              "math": "36,000 + 24,000 = 60,000"
            },
            {
              "math": "80,000 × 1.25 = 100,000"
            },
            {
              "math": "42,000"
            }
          ],
          "journals": [],
          "ref": "IAS 29:12–14"
        }
      ],
      "takeaways": [
        {
          "ar": "فرق القوة الشرائية للنقد يظهر ضمن صافي النتيجة النقدية",
          "en": "Purchasing-power effect on money enters net monetary result"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التصنيف يمنع مضاعفة التضخم.",
          "en": "Classification avoids double restatement."
        },
        "trap": {
          "ar": "النقد ليس أصلاً يحافظ على القوة الشرائية تلقائياً.",
          "en": "Cash does not automatically preserve purchasing power."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "النقد والعملاء",
              "en": "Cash and receivables"
            },
            {
              "ar": "القرض وفق شروطه",
              "en": "Contract-adjusted loan"
            },
            {
              "ar": "المخزون دون إعادة",
              "en": "Inventory unchanged"
            }
          ],
          "why": {
            "ar": "عرض وتسوية فقط، لا قيد مستقل مطلوب؛ القرض يتحدد بالعقد والمخزون الحالي لا يتضخم مرتين.",
            "en": "Presentation/reconciliation only, no separate entry requested; loan determined by contract and current inventory is not inflated twice."
          }
        }
      ],
      "exam": {
        "ar": "ابدأ بنوع التسوية ثم طبّق المؤشر المناسب.",
        "en": "Begin with settlement type, then apply appropriate index."
      }
    }
  },
  {
    "sheet": {
      "id": "ias29-nonmonetary-restatement",
      "title": {
        "ar": "إعادة بيان غير النقدي",
        "en": "Non-monetary restatement"
      },
      "summary": {
        "ar": "استخدم مؤشراً عاماً من تاريخ الاقتناء أو القياس إلى الإقفال، ثم افحص الحد القابل للاسترداد أو NRV.",
        "en": "Use a general index from acquisition or measurement date to closing, then test recoverable amount or NRV."
      },
      "rules": [
        {
          "title": {
            "ar": "التكلفة التاريخية",
            "en": "Historical cost"
          },
          "detail": {
            "ar": "يضرب الأصل والتراكم ذوا الصلة في معامل الإقفال إلى تاريخ نشأتهما المناسب؛ لا تخلط المؤشر العام بسعر الأصل المحدد.",
            "en": "Apply closing-to-relevant-origin index factor to historical asset amounts and related accumulated depreciation; do not confuse general index with specific asset price."
          },
          "ref": "IAS 29:15–16"
        },
        {
          "title": {
            "ar": "إعادة التقييم الحالية",
            "en": "Current measurement"
          },
          "detail": {
            "ar": "القيمة العادلة أو NRV في نهاية الفترة لا تحتاج تضخيماً آخر؛ القياس السابق يعاد من تاريخه عند الاقتضاء.",
            "en": "Closing fair value or NRV needs no further restatement; earlier current measurement is restated from its date where appropriate."
          },
          "ref": "IAS 29:14,18"
        },
        {
          "title": {
            "ar": "اختبار الحد",
            "en": "Recoverability"
          },
          "detail": {
            "ar": "خفض المبالغ المعاد بيانها إذا تجاوزت القيمة القابلة للاسترداد أو NRV وفق المعيار المعني.",
            "en": "Reduce restated amounts exceeding recoverable amount or NRV under the relevant standard."
          },
          "ref": "IAS 29:19"
        }
      ],
      "flow": [
        {
          "ar": "حدد تاريخ القياس",
          "en": "Identify measurement date"
        },
        {
          "ar": "احسب المعامل",
          "en": "Calculate index factor"
        },
        {
          "ar": "اختبر السقف",
          "en": "Test applicable ceiling"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "آلة تاريخية",
            "en": "Historical machine"
          },
          "treatment": {
            "ar": "أعد التكلفة والإهلاك المرتبط بها.",
            "en": "Restate cost and associated depreciation."
          },
          "ref": "IAS 29:15"
        },
        {
          "item": {
            "ar": "عقار بالقيمة العادلة الختامية",
            "en": "Closing fair-value property"
          },
          "treatment": {
            "ar": "لا تضربه في المؤشر مرة أخرى.",
            "en": "Do not multiply again."
          },
          "ref": "IAS 29:14"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "الآلة والإهلاك",
            "en": "Machine and depreciation"
          },
          "prompt": {
            "ar": "آلة HU200,000 اقتنيت أول السنة بمؤشر 100؛ عمر 5 سنوات دون متبقٍ، إهلاك سنة كامل، مؤشر الإقفال 160؛ لا انخفاض. احسب ورقة إعادة البيان فقط.",
            "en": "Machine HU200,000 acquired at opening index 100; five-year life nil residual, full year's depreciation, closing index 160; no impairment. Calculate restatement worksheet only."
          },
          "calculation": [
            {
              "math": "200,000 × 160 ÷ 100 = 320,000"
            },
            {
              "math": "320,000 ÷ 5 = 64,000"
            },
            {
              "math": "320,000 − 64,000 = 256,000"
            }
          ],
          "journals": [],
          "ref": "IAS 29:15,19; IAS 16"
        },
        {
          "title": {
            "ar": "مخزون وسقف NRV",
            "en": "Inventory and NRV ceiling"
          },
          "prompt": {
            "ar": "مخزون HU50,000 اقتني عند مؤشر 125، الإقفال 175، وصافي القيمة القابلة للتحقق في الإقفال 62,000. احسب المبلغ المعروض والخفض؛ المطلوب ورقة قياس فقط.",
            "en": "Inventory HU50,000 bought at index 125, closing 175, closing NRV 62,000. Calculate reported amount and reduction; measurement worksheet only."
          },
          "calculation": [
            {
              "math": "50,000 × 175 ÷ 125 = 70,000"
            },
            {
              "math": "70,000 − 62,000 = 8,000"
            },
            {
              "math": "min(70,000; 62,000) = 62,000"
            }
          ],
          "journals": [],
          "ref": "IAS 29:19; IAS 2:9"
        }
      ],
      "takeaways": [
        {
          "ar": "المؤشر العام لا يلغي اختبارات الانخفاض",
          "en": "General index does not override impairment tests"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "القيمة المعدلة تعكس وحدة نقد قابلة للمقارنة لا قيمة عادلة تلقائية.",
          "en": "Restated amount reflects comparable purchasing power, not automatic fair value."
        },
        "trap": {
          "ar": "لا تتجاوز NRV بسبب التضخم.",
          "en": "Do not exceed NRV because of inflation."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "التكلفة المعاد بيانها",
              "en": "Restated cost"
            },
            {
              "ar": "الإهلاك المحتسب على التكلفة المعاد بيانها",
              "en": "Depreciation on restated cost"
            },
            {
              "ar": "صافي الأصل",
              "en": "Net asset"
            }
          ],
          "why": {
            "ar": "ورقة إعادة بيان لا قيد مستقل؛ النتيجة النقدية تعتمد على كامل المركز والحركات لا هذه الآلة وحدها.",
            "en": "Restatement worksheet, not a standalone entry; monetary result depends on overall balances and movements, not this machine alone."
          }
        },
        {
          "steps": [
            {
              "ar": "التكلفة المعاد بيانها",
              "en": "Restated cost"
            },
            {
              "ar": "الخفض",
              "en": "Write-down"
            },
            {
              "ar": "الرصيد النهائي",
              "en": "Closing balance"
            }
          ],
          "why": {
            "ar": "الخفض يخضع لـIAS2 في النتيجة؛ لا قيد منفصل هنا لأن السؤال يقيس ورقة إعادة البيان فقط.",
            "en": "Write-down follows IAS 2 in results; no separate entry here as the question measures the reporting worksheet only."
          }
        }
      ],
      "exam": {
        "ar": "أظهر التاريخ والمؤشر والتكلفة والسقف قبل الاختيار.",
        "en": "Show date, index, cost and ceiling before selection."
      }
    }
  },
  {
    "sheet": {
      "id": "ias29-equity-restatement",
      "title": {
        "ar": "إعادة بيان حقوق الملكية",
        "en": "Equity restatement"
      },
      "summary": {
        "ar": "اذكر أول تطبيق مقابل فترات لاحقة؛ مكونات الملكية يعاد بيانها من تواريخ المساهمة أو النشوء وفق القواعد الخاصة.",
        "en": "Distinguish initial application from later periods; equity components are restated from contribution or arising dates subject to specific rules."
      },
      "rules": [
        {
          "title": {
            "ar": "أول تطبيق",
            "en": "Initial application"
          },
          "detail": {
            "ar": "عند بداية أول فترة تطبيق يعاد بيان مكونات الملكية من تواريخ المساهمة أو النشوء باستثناء الأرباح المبقاة وأي فائض إعادة تقييم سابق؛ يلغى الفائض السابق، وتستخرج الأرباح المبقاة المعاد بيانها من بقية الأرصدة.",
            "en": "At beginning of first application restate equity components from contribution/arising dates except retained earnings and previous revaluation surplus; remove previous surplus and derive restated retained earnings from other balances."
          },
          "ref": "IAS 29:24; IFRIC 7"
        },
        {
          "title": {
            "ar": "نهاية الفترة",
            "en": "Period end"
          },
          "detail": {
            "ar": "أعد بيان المكونات من بداية الفترة أو تاريخ المساهمة اللاحق؛ تظهر حركات الملكية بوحدة الإقفال.",
            "en": "Restate components from beginning of period or later contribution date; present equity movements in closing units."
          },
          "ref": "IAS 29:25"
        },
        {
          "title": {
            "ar": "بداية أول تطبيق",
            "en": "First application"
          },
          "detail": {
            "ar": "طبق منهج إعادة البيان كما لو كان الاقتصاد مفرط التضخم دائماً، استناداً إلى تواريخ الاقتناء أو إعادة القياس التاريخية ذات الصلة، لا من تاريخ التصنيف الجديد فقط.",
            "en": "Apply the restatement approach as if the economy had always been hyperinflationary, using relevant historical acquisition or remeasurement dates rather than only the new classification date."
          },
          "ref": "IFRIC 7:3"
        }
      ],
      "flow": [
        {
          "ar": "حدد تاريخ كل مساهمة",
          "en": "Identify each contribution date"
        },
        {
          "ar": "احسب الملكية المعدلة",
          "en": "Calculate restated equity"
        },
        {
          "ar": "استخرج الأرباح المبقاة حسب الحالة",
          "en": "Derive retained earnings where appropriate"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "رأس مال جديد",
            "en": "New contributed capital"
          },
          "treatment": {
            "ar": "المعامل منذ تاريخ المساهمة، لا بداية السنة دائماً.",
            "en": "Factor from contribution date, not always year start."
          },
          "ref": "IAS 29:25"
        },
        {
          "item": {
            "ar": "فائض إعادة تقييم سابق",
            "en": "Previous revaluation surplus"
          },
          "treatment": {
            "ar": "يلغى في إعادة بيان افتتاح أول تطبيق وفق الفقرة 24.",
            "en": "Eliminate in opening restatement on first application under paragraph 24."
          },
          "ref": "IAS 29:24"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "رأس المال على دفعتين",
            "en": "Two capital contributions"
          },
          "prompt": {
            "ar": "في فترة لاحقة للتطبيق، رأس المال الافتتاحي المعاد بيانُه بوحدة أول الفترة HU100,000 عند مؤشر 120، ومساهمة منتصف السنة 40,000 عند مؤشر 150؛ الإقفال 180. لا تغيير آخر في رأس المال؛ المطلوب عرضه فقط.",
            "en": "In a subsequent application period, opening share capital restated in opening units HU100,000 at index 120 and mid-year contribution 40,000 at index 150; closing 180. No other capital movements; presentation only."
          },
          "calculation": [
            {
              "math": "100,000 × 180 ÷ 120 = 150,000"
            },
            {
              "math": "40,000 × 180 ÷ 150 = 48,000"
            },
            {
              "math": "150,000 + 48,000 = 198,000"
            }
          ],
          "journals": [],
          "ref": "IAS 29:25"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تعدل كل مساهمات السنة بمعامل الافتتاح",
          "en": "Do not restate all contributions at opening factor"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "كل مساهمة تنتمي لقدرة شرائية مختلفة.",
          "en": "Each contribution belongs to a different purchasing-power date."
        },
        "trap": {
          "ar": "لا تصف الزيادة المعدلة بأنها تحصيل نقدي.",
          "en": "Do not describe the restated increase as a cash receipt."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الرصيد الافتتاحي بوحدة الإقفال",
              "en": "Opening amount in closing unit"
            },
            {
              "ar": "المساهمة الجديدة",
              "en": "New contribution"
            },
            {
              "ar": "رأس المال المعاد بيانه",
              "en": "Restated capital"
            }
          ],
          "why": {
            "ar": "لا قيد إضافي مطلوب لورقة العرض؛ فرق إعادة البيان ليس نقداً جديداً أو إصدار أسهم إضافي.",
            "en": "No additional entry requested for presentation; restatement uplift is neither new cash nor extra share issuance."
          }
        }
      ],
      "exam": {
        "ar": "اكتب جدول تاريخ ومبلغ ومعامل لكل حركة.",
        "en": "Write date, amount and factor for each movement."
      }
    }
  },
  {
    "sheet": {
      "id": "ias29-income-restatement",
      "title": {
        "ar": "إعادة بيان الأداء",
        "en": "Restatement of performance"
      },
      "summary": {
        "ar": "جميع بنود الدخل الشامل تعرض بوحدة القياس الحالية عند الإقفال؛ عدل من تاريخ الاعتراف الأصلي.",
        "en": "All comprehensive income items are expressed in the closing measuring unit; restate from initial recognition dates."
      },
      "rules": [
        {
          "title": {
            "ar": "الإيرادات والمصروفات",
            "en": "Income and expenses"
          },
          "detail": {
            "ar": "أعد بيانها بتغير المؤشر العام منذ تاريخ تسجيلها؛ لا تستخدم متوسطاً غير ممثل.",
            "en": "Restate by general index changes since initial recognition; avoid unrepresentative average factors."
          },
          "ref": "IAS 29:26"
        },
        {
          "title": {
            "ar": "التكلفة الحالية",
            "en": "Current cost statements"
          },
          "detail": {
            "ar": "بنود قائمة الدخل المقاسة بالتكلفة الحالية وقت المعاملة يعاد بيانها إلى وحدة الإقفال.",
            "en": "Income statement items measured at current cost at transaction date are restated to closing units."
          },
          "ref": "IAS 29:30"
        },
        {
          "title": {
            "ar": "اقتران الصافي النقدي",
            "en": "Monetary result"
          },
          "detail": {
            "ar": "اعرض صافي الربح أو الخسارة النقدية في الربح أو الخسارة بصورة منفصلة؛ لا تستنتجه من فرق الإيراد وحده.",
            "en": "Include and separately disclose net monetary gain/loss in profit or loss; do not infer it solely from revenue change."
          },
          "ref": "IAS 29:9,27–28"
        }
      ],
      "flow": [
        {
          "ar": "حدد تواريخ الدخل والتكلفة",
          "en": "Identify income and cost dates"
        },
        {
          "ar": "حول كل بند إلى وحدة الإقفال",
          "en": "Convert each to closing unit"
        },
        {
          "ar": "أضف الصافي النقدي من تسوية مستقلة",
          "en": "Add independently reconciled monetary result"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إيراد ربع سنوي",
            "en": "Quarterly revenue"
          },
          "treatment": {
            "ar": "معامل تاريخ الاعتراف المناسب.",
            "en": "Relevant recognition-date factor."
          },
          "ref": "IAS 29:26"
        },
        {
          "item": {
            "ar": "إهلاك تكلفة معاد بيانها",
            "en": "Depreciation on restated cost"
          },
          "treatment": {
            "ar": "تأكد من عدم تضخيم المبلغ المعبّر بالفعل بوحدة الإقفال ثانية.",
            "en": "Avoid double-restating a closing-unit amount."
          },
          "ref": "IAS 29:15,26"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "هامش معدل",
            "en": "Restated margin"
          },
          "prompt": {
            "ar": "إيراد HU120,000 عند مؤشر 120 وإيراد 90,000 عند 150؛ مصروفات خدمة 60,000 عند 120 و45,000 عند 150. الإقفال 180. لا بنود أخرى في هذا المثال الجزئي؛ احسب الهامش قبل النتيجة النقدية.",
            "en": "Revenue HU120,000 at index 120 and 90,000 at 150; service expenses 60,000 at 120 and 45,000 at 150. Closing 180. No other items in partial example; calculate margin before monetary result."
          },
          "calculation": [
            {
              "math": "120,000 × 1.5 + 90,000 × 1.2 = 288,000"
            },
            {
              "math": "60,000 × 1.5 + 45,000 × 1.2 = 144,000"
            },
            {
              "math": "288,000 − 144,000 = 144,000"
            }
          ],
          "journals": [],
          "ref": "IAS 29:26–28"
        }
      ],
      "takeaways": [
        {
          "ar": "وحد وحدة القياس قبل حساب الهامش",
          "en": "Align measuring units before calculating margin"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الجمع الاسمي يخلط قدرات شرائية مختلفة.",
          "en": "Nominal aggregation mixes different purchasing powers."
        },
        "trap": {
          "ar": "لا تعد الهامش المعدل الربح النهائي.",
          "en": "Do not call restated margin final profit."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الإيراد المعدل",
              "en": "Restated revenue"
            },
            {
              "ar": "المصروف المعدل",
              "en": "Restated expense"
            },
            {
              "ar": "الهامش قبل النتيجة النقدية",
              "en": "Margin before monetary result"
            }
          ],
          "why": {
            "ar": "ورقة عرض لا قيد منفصل؛ هذا ليس الربح النهائي دون النتيجة النقدية وغيرها من الأرقام المطلوبة.",
            "en": "Presentation worksheet, no separate entry; not final profit without monetary result and other required figures."
          }
        }
      ],
      "exam": {
        "ar": "اعرض كل عامل ثم الهامش؛ قل هل النتيجة النقدية مشمولة.",
        "en": "Show each factor and margin; state whether monetary result included."
      }
    }
  },
  {
    "sheet": {
      "id": "ias29-net-monetary-result",
      "title": {
        "ar": "صافي الربح أو الخسارة النقدية",
        "en": "Net monetary gain or loss"
      },
      "summary": {
        "ar": "امتلاك صافي أصول نقدية مع التضخم يخفض القوة الشرائية، وصافي التزامات نقدية ثابتة يحقق مكسباً؛ احسب عبر فترات الاحتفاظ والحركات.",
        "en": "Net monetary assets lose purchasing power during inflation, while fixed net monetary liabilities generate a gain; calculate using exposure periods and movements."
      },
      "rules": [
        {
          "title": {
            "ar": "التعرض النقدي",
            "en": "Monetary exposure"
          },
          "detail": {
            "ar": "الفرق بين الأصول والالتزامات النقدية؛ يضاف أثر البنود المرتبطة تعاقدياً وفق الفقرة 28.",
            "en": "Difference between monetary assets and liabilities; include contractual index-linked adjustments as required by paragraph 28."
          },
          "ref": "IAS 29:27–28"
        },
        {
          "title": {
            "ar": "إعادة البيان",
            "en": "Restatement"
          },
          "detail": {
            "ar": "يمكن اشتقاق النتيجة من فروق إعادة بيان البنود، أو تقديرها بتطبيق تغير المؤشر العام على متوسط مرجح للتعرض النقدي خلال الفترة.",
            "en": "Can derive from restatement differences or estimate via general-index change applied to weighted-average monetary exposure."
          },
          "ref": "IAS 29:27"
        },
        {
          "title": {
            "ar": "العرض",
            "en": "Presentation"
          },
          "detail": {
            "ar": "اعرض المكسب أو الخسارة النقدية ضمن الربح أو الخسارة وافصح عنها منفصلة.",
            "en": "Include and separately disclose monetary gain or loss in profit or loss."
          },
          "ref": "IAS 29:9,28"
        }
      ],
      "flow": [
        {
          "ar": "حدد التعرض والتوقيت",
          "en": "Determine exposure and timing"
        },
        {
          "ar": "احسب فرق القوة الشرائية",
          "en": "Calculate purchasing-power difference"
        },
        {
          "ar": "راجع نتيجة الربح أو الخسارة",
          "en": "Check profit/loss result"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "صافي أصل نقدي",
            "en": "Net monetary asset"
          },
          "treatment": {
            "ar": "خسارة إذا ارتفع المؤشر وثبت الرصيد.",
            "en": "Loss if index rises and balance is fixed."
          },
          "ref": "IAS 29:27"
        },
        {
          "item": {
            "ar": "صافي التزام نقدي",
            "en": "Net monetary liability"
          },
          "treatment": {
            "ar": "مكسب إذا ارتفع المؤشر وثبت الرصيد.",
            "en": "Gain if index rises and balance is fixed."
          },
          "ref": "IAS 29:27"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تعرض ثابت طوال السنة",
            "en": "Constant annual exposure"
          },
          "prompt": {
            "ar": "نقد وعملاء ثابتون HU150,000 وقرض غير مرتبط بمؤشر HU90,000؛ كل الأرصدة ثابتة من مؤشر 100 إلى 150 ولا فوائد أو حركات. احسب خسارة القوة الشرائية الصافية بوحدة الإقفال؛ ورقة جزئية.",
            "en": "Fixed cash and receivables HU150,000 and non-indexed loan HU90,000; balances unchanged from index 100 to 150, no interest or movements. Calculate net purchasing-power loss in closing units; partial worksheet."
          },
          "calculation": [
            {
              "math": "150,000 − 90,000 = 60,000"
            },
            {
              "math": "150,000 × (1.5 − 1) = 75,000"
            },
            {
              "math": "90,000 × (1.5 − 1) = 45,000"
            },
            {
              "math": "75,000 − 45,000 = 30,000"
            }
          ],
          "journals": [],
          "ref": "IAS 29:27–28"
        },
        {
          "title": {
            "ar": "تمويل منتصف السنة",
            "en": "Mid-year financing exposure"
          },
          "prompt": {
            "ar": "صافي التزام نقدي ثابت HU100,000 منذ بداية الفترة عند مؤشر 100؛ قرض إضافي HU50,000 عند مؤشر 125 أنفق فوراً على أصل غير نقدي؛ مؤشر الإقفال 150، لا حركات نقدية أخرى أو فوائد. احسب مكسب التعرض النقدي.",
            "en": "Fixed net monetary liability HU100,000 from opening index 100; additional borrowing HU50,000 at index 125 immediately spent on a non-monetary asset; closing index 150, no other monetary movements or interest. Calculate monetary-exposure gain."
          },
          "calculation": [
            {
              "math": "100,000 × (150 ÷ 100 − 1) = 50,000"
            },
            {
              "math": "50,000 × (150 ÷ 125 − 1) = 10,000"
            },
            {
              "math": "50,000 + 10,000 = 60,000"
            }
          ],
          "journals": [],
          "ref": "IAS 29:27–28"
        }
      ],
      "takeaways": [
        {
          "ar": "راعي توقيت كل تدفق وتعرض",
          "en": "Respect timing of each flow and exposure"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "النتيجة النقدية تقيس تغير القدرة الشرائية للأرصدة الاسمية.",
          "en": "Monetary result measures purchasing-power changes in nominal positions."
        },
        "trap": {
          "ar": "لا تستخدم رصيد الإقفال لجميع أشهر السنة.",
          "en": "Do not use closing exposure for every month."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي الأصول النقدية",
              "en": "Net monetary assets"
            },
            {
              "ar": "خسارة الأصول",
              "en": "Asset purchasing-power loss"
            },
            {
              "ar": "مكسب الالتزام",
              "en": "Liability purchasing-power gain"
            },
            {
              "ar": "صافي الخسارة",
              "en": "Net loss"
            }
          ],
          "why": {
            "ar": "لا نضخم الرصيد النقدي نفسه؛ ورقة النتيجة النقدية الجزئية لا تفرض قيداً اصطناعياً على حساب النقد.",
            "en": "Do not inflate monetary balances themselves; partial monetary-result worksheet does not create an artificial cash entry."
          }
        },
        {
          "steps": [
            {
              "ar": "مكسب الالتزام الأول",
              "en": "Opening liability gain"
            },
            {
              "ar": "مكسب القرض اللاحق",
              "en": "Later borrowing gain"
            },
            {
              "ar": "إجمالي المكسب",
              "en": "Total gain"
            }
          ],
          "why": {
            "ar": "القرض الإضافي لا يحمل معامل سنة كاملة؛ ورقة احتساب المكسب فقط لا قيد نقدي جديد.",
            "en": "Later borrowing does not receive a full-year factor; gain computation only, no new cash entry."
          }
        }
      ],
      "exam": {
        "ar": "اعرض الأصول والالتزامات والتوقيت والعلامة قبل الجمع.",
        "en": "Show assets, liabilities, timing and sign before aggregation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias29-tax-translation",
      "title": {
        "ar": "الضريبة والترجمة بعد إعادة البيان",
        "en": "Tax and translation after restatement"
      },
      "summary": {
        "ar": "احسب الضريبة المؤجلة من الرصيد المعدل وأساسه الضريبي، ثم ترجم وفق IAS21 بعد IAS29.",
        "en": "Calculate deferred tax from restated carrying amount and tax base, then translate under IAS 21 after IAS 29."
      },
      "rules": [
        {
          "title": {
            "ar": "الضريبة",
            "en": "Tax"
          },
          "detail": {
            "ar": "قد تنشأ فروق مؤقتة من إعادة بيان الأرصدة؛ طبق IAS12، وعند أول تطبيق راعِ خطوات IFRIC7 الخاصة بالضريبة المؤجلة الافتتاحية.",
            "en": "Restatement may create temporary differences; apply IAS 12 and, on first application, IFRIC 7's specific opening deferred-tax steps."
          },
          "ref": "IAS 29:32; IFRIC 7:4"
        },
        {
          "title": {
            "ar": "الترجمة",
            "en": "Translation"
          },
          "detail": {
            "ar": "بعد إعادة بيان العملة الوظيفية مفرطة التضخم ترجم المبالغ الحالية بسعر إقفال أحدث مركز مالي وفق IAS21؛ العملة غير القابلة للتبادل تتبع قواعد IAS21.",
            "en": "After restating hyperinflationary functional currency, translate current amounts at latest financial-position closing rate under IAS 21; lack of exchangeability follows IAS 21 rules."
          },
          "ref": "IAS 21:42–43"
        },
        {
          "title": {
            "ar": "المقارنات",
            "en": "Comparatives"
          },
          "detail": {
            "ar": "إذا كانت عملة العرض غير مفرطة التضخم، تبقى المقارنات المترجمة كما عرضت أرقام السنة الحالية في التقرير السابق؛ لا تعدلها لمؤشر أو صرف لاحق.",
            "en": "With non-hyperinflationary presentation currency, translated comparatives remain prior-report current-year figures, not updated for subsequent index or FX."
          },
          "ref": "IAS 21:42(b)"
        }
      ],
      "flow": [
        {
          "ar": "أعد البيان أولاً",
          "en": "Restate first"
        },
        {
          "ar": "احسب الضريبة من القيم المعدلة",
          "en": "Calculate tax on restated balances"
        },
        {
          "ar": "ترجم بالقواعد المعنية",
          "en": "Translate under applicable rules"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الأساس الضريبي غير معدل",
            "en": "Unindexed tax base"
          },
          "treatment": {
            "ar": "قد يحدث فرق مؤقت خاضع للضريبة.",
            "en": "May create taxable temporary difference."
          },
          "ref": "IAS 12:15"
        },
        {
          "item": {
            "ar": "عملة عرض مستقرة",
            "en": "Stable presentation currency"
          },
          "treatment": {
            "ar": "ترجمة بعد إعادة البيان ومقارنات وفق استثناء IAS21.",
            "en": "Translate after restatement and apply IAS 21 comparative exception."
          },
          "ref": "IAS 21:42–43"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "فرق مؤقت بعد التضخم",
            "en": "Temporary difference after inflation"
          },
          "prompt": {
            "ar": "أصل HU100,000 تاريخي وأساس ضريبي HU100,000 غير قابل للتعديل. معامل إعادة البيان 1.6 ولا انخفاض؛ معدل ضريبة نافذ 25%، لا استثناء. احسب القياس في نهاية الفترة فقط (ليس أول تطبيق ولا تحديد قيد الملكية أو الربح).",
            "en": "Historical asset HU100,000 and unindexed tax base HU100,000. Restatement factor 1.6, no impairment; enacted tax rate 25%, no exception. Compute closing measurement only (not first application or allocation of entry to equity/profit)."
          },
          "calculation": [
            {
              "math": "100,000 × 1.6 = 160,000"
            },
            {
              "math": "160,000 − 100,000 = 60,000"
            },
            {
              "math": "60,000 × 25% = 15,000"
            }
          ],
          "journals": [],
          "ref": "IAS 29:32; IAS 12:15,58,61A"
        },
        {
          "title": {
            "ar": "ترجمة بعد إعادة البيان",
            "en": "Translation after restatement"
          },
          "prompt": {
            "ar": "بعد IAS29 أصبحت الأصول HU800,000 والالتزامات 300,000 والإيراد 220,000 للفترة. سعر الإقفال القابل للتبادل 4 HU لكل وحدة عرض مستقرة SU. إيراد المقارنة المعلن سابقاً SU40,000. احسب مبالغ العرض المطلوبة فقط.",
            "en": "After IAS 29, assets HU800,000, liabilities 300,000, and period revenue 220,000. Exchangeable closing rate is 4 HU per stable presentation unit SU. Prior reported comparative revenue SU40,000. Calculate requested presentation amounts only."
          },
          "calculation": [
            {
              "math": "800,000 ÷ 4 = SU200,000"
            },
            {
              "math": "300,000 ÷ 4 = SU75,000"
            },
            {
              "math": "220,000 ÷ 4 = SU55,000"
            },
            {
              "math": "SU40,000 unchanged"
            }
          ],
          "journals": [],
          "ref": "IAS 21:42–43"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تترجم أولاً ثم تضخم بعملة العرض",
          "en": "Do not translate first then inflate presentation currency"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "ترتيب المعالجة مهم للقياس والضريبة والمقارنة.",
          "en": "Processing order matters for measurement, tax and comparison."
        },
        "trap": {
          "ar": "لا تعدل المقارنات المستقرة بآثار لاحقة.",
          "en": "Do not update stable-currency comparatives for later effects."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القيمة الدفترية المعدلة",
              "en": "Restated carrying amount"
            },
            {
              "ar": "الفرق المؤقت",
              "en": "Temporary difference"
            },
            {
              "ar": "التزام الضريبة المؤجلة",
              "en": "Deferred tax liability"
            }
          ],
          "why": {
            "ar": "ورقة قياس لا قيد مطلوب؛ تخصيص أثر الضريبة يتبع موقع الاعتراف الأصلي وفق IAS12، ولا تتوافر بيانات القيد الكامل.",
            "en": "Measurement worksheet, no entry requested; tax allocation follows original recognition under IAS 12, and full entry facts are not supplied."
          }
        },
        {
          "steps": [
            {
              "ar": "الأصول",
              "en": "Assets"
            },
            {
              "ar": "الالتزامات",
              "en": "Liabilities"
            },
            {
              "ar": "الإيراد",
              "en": "Revenue"
            },
            {
              "ar": "المقارنة",
              "en": "Comparative"
            }
          ],
          "why": {
            "ar": "لا قيد جديد؛ هذه مبالغ ترجمة بعد IAS29، وليست احتساب احتياطي الترجمة الكامل.",
            "en": "No new entry; these are post-IAS29 translated amounts, not a complete translation reserve calculation."
          }
        }
      ],
      "exam": {
        "ar": "حدد العملة الوظيفية والسعر بعد إكمال ورقة إعادة البيان.",
        "en": "Identify functional currency and rate after completing restatement."
      }
    }
  },
  {
    "sheet": {
      "id": "ias29-comparatives-cashflow",
      "title": {
        "ar": "المقارنات والتدفقات النقدية",
        "en": "Comparatives and cash flows"
      },
      "summary": {
        "ar": "داخل القوائم بعملة وظيفية مفرطة التضخم تعرض المعلومات المقارنة والتدفقات بوحدة الإقفال الحالية.",
        "en": "Within hyperinflationary functional-currency statements, comparatives and cash flows are expressed in the current closing unit."
      },
      "rules": [
        {
          "title": {
            "ar": "المقارنات",
            "en": "Comparatives"
          },
          "detail": {
            "ar": "تعدل الأرقام المقارنة وكل معلومات الفترات السابقة المعروضة بمؤشر الإقفال الحالي؛ استثناء الترجمة المستقرة وفق IAS21.",
            "en": "Restate comparative and earlier presented information to current closing index, subject to stable-presentation translation exception under IAS 21."
          },
          "ref": "IAS 29:34; IAS 21:42(b)"
        },
        {
          "title": {
            "ar": "النقد",
            "en": "Cash flows"
          },
          "detail": {
            "ar": "تعبر عن جميع بنود القائمة بوحدة القياس الحالية عند نهاية الفترة؛ افصل أثر التضخم في تسوية النقد ولا تسميه حركة نقدية.",
            "en": "Express all statement items in closing measuring units; distinguish inflation effect in cash reconciliation from actual cash movement."
          },
          "ref": "IAS 29:33; IAS 7"
        },
        {
          "title": {
            "ar": "المجموعة",
            "en": "Group reporting"
          },
          "detail": {
            "ar": "أعد بيان عمليات المجموعة ذات العملة الوظيفية مفرطة التضخم باستخدام مؤشر اقتصادها قبل الترجمة والتجميع؛ عالج فروق تواريخ التقرير وفق المعيار.",
            "en": "Restate hyperinflationary functional-currency operations using their economy's index before translation and consolidation; handle different reporting dates under the standard."
          },
          "ref": "IAS 29:35–36"
        }
      ],
      "flow": [
        {
          "ar": "حدد آخر مؤشر ومؤشر المقارنة",
          "en": "Identify current and comparative indices"
        },
        {
          "ar": "حول التدفقات حسب تواريخها",
          "en": "Restate flows by dates"
        },
        {
          "ar": "طابق النقد بوحدة واحدة",
          "en": "Reconcile cash in one unit"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "رقم مقارنة محلي",
            "en": "Local comparative amount"
          },
          "treatment": {
            "ar": "يحول من مؤشر الإقفال السابق إلى الحالي.",
            "en": "Convert prior closing index to current closing index."
          },
          "ref": "IAS 29:34"
        },
        {
          "item": {
            "ar": "شركة تابعة بعملة مفرطة",
            "en": "Hyperinflationary subsidiary"
          },
          "treatment": {
            "ar": "أعد البيان قبل الترجمة.",
            "en": "Restate before translating."
          },
          "ref": "IAS 29:35; IAS 21:43"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مقارنة وحركة نقد",
            "en": "Comparative and cash movement"
          },
          "prompt": {
            "ar": "إيراد السنة السابقة معاد بوحدة إقفالها HU200,000 عند مؤشر 150. الإقفال الحالي 180. نقد أول الفترة HU60,000 عند مؤشر 150؛ قبض عميل HU30,000 عند 160، ولا مدفوعات؛ نقد الإقفال الاسمي HU90,000. احسب المقارنة وتسوية التدفق مع أثر التضخم، دون قيد.",
            "en": "Previous-year revenue restated in its closing unit HU200,000 at index 150. Current close 180. Opening cash HU60,000 at index 150; customer receipt HU30,000 at 160, no payments; nominal closing cash HU90,000. Compute comparative and cash reconciliation with inflation effect, no entry."
          },
          "calculation": [
            {
              "math": "200,000 × 180 ÷ 150 = 240,000"
            },
            {
              "math": "60,000 × 180 ÷ 150 = 72,000"
            },
            {
              "math": "30,000 × 180 ÷ 160 = 33,750"
            },
            {
              "math": "90,000 − 72,000 − 33,750 = −15,750"
            },
            {
              "math": "72,000 + 33,750 − 15,750 = 90,000"
            }
          ],
          "journals": [],
          "ref": "IAS 29:33–34; IAS 21:42(b)"
        }
      ],
      "takeaways": [
        {
          "ar": "اجمع التدفقات بوحدة الإقفال لا بوحدات متباينة",
          "en": "Aggregate flows in closing units, not mixed units"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المقارنات تحتاج قوة شرائية مشتركة.",
          "en": "Comparisons need common purchasing power."
        },
        "trap": {
          "ar": "لا تضخم النقد الختامي ثانية.",
          "en": "Do not restate closing cash again."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إيراد المقارنة بوحدة الإقفال",
              "en": "Comparative revenue in closing unit"
            },
            {
              "ar": "نقد الافتتاح بوحدة الإقفال",
              "en": "Opening cash in closing unit"
            },
            {
              "ar": "المقبوض بوحدة الإقفال",
              "en": "Receipt in closing unit"
            },
            {
              "ar": "أثر التضخم في التسوية",
              "en": "Inflation reconciliation effect"
            },
            {
              "ar": "تحقق الإقفال",
              "en": "Closing check"
            }
          ],
          "why": {
            "ar": "ورقة عرض فقط؛ الأثر غير نقدي ولا يمثل مدفوعاً إضافياً. المقارنة المحلية ليست المقارنة المترجمة لعملة عرض مستقرة.",
            "en": "Presentation worksheet only; effect is non-cash, not an extra payment. Local comparative differs from a stable-currency translated comparative."
          }
        }
      ],
      "exam": {
        "ar": "أثبت جسر النقد منفصلاً عن المقارنة المترجمة.",
        "en": "Prove cash bridge separately from translated comparative."
      }
    }
  },
  {
    "sheet": {
      "id": "ias29-cessation-disclosure",
      "title": {
        "ar": "انتهاء التضخم والإفصاح",
        "en": "Cessation and disclosure"
      },
      "summary": {
        "ar": "عند توقف التضخم المفرط توقف عن IAS29 واستخدم المبالغ بوحدة نهاية آخر فترة تطبيق كأساس لاحق؛ افصح عن المنهج والمؤشر.",
        "en": "When hyperinflation ceases, stop IAS 29 and use amounts in the last application period's closing unit as subsequent basis; disclose method and index."
      },
      "rules": [
        {
          "title": {
            "ar": "التوقف",
            "en": "Cessation"
          },
          "detail": {
            "ar": "تستخدم المبالغ المعبر عنها بوحدة القياس الحالية في نهاية الفترة السابقة كأساس للأرصدة في القوائم اللاحقة.",
            "en": "Use amounts expressed in the closing measuring unit of the previous period as basis for subsequent carrying amounts."
          },
          "ref": "IAS 29:38"
        },
        {
          "title": {
            "ar": "الإفصاح",
            "en": "Disclosure"
          },
          "detail": {
            "ar": "اذكر أن القوائم والمقارنات أعيد بيانها، وهل أساسها التكلفة التاريخية أو الحالية، وهوية ومستوى مؤشر الأسعار وتغيره خلال الفترتين الحالية والسابقة.",
            "en": "Disclose that statements and comparatives are restated, historical/current cost basis, price index identity and level and its movement in current and prior periods."
          },
          "ref": "IAS 29:39"
        },
        {
          "title": {
            "ar": "مؤشر موحد",
            "en": "Consistent index"
          },
          "detail": {
            "ar": "يفضل استخدام مؤشر عام موحد لجميع المنشآت التي تبلغ بعملة الاقتصاد نفسه.",
            "en": "Prefer consistent general index for entities reporting in currency of same economy."
          },
          "ref": "IAS 29:37"
        }
      ],
      "flow": [
        {
          "ar": "قيم انتهاء الظروف الاقتصادية",
          "en": "Assess cessation of economic conditions"
        },
        {
          "ar": "ثبت أساس آخر إقفال",
          "en": "Fix last restated closing basis"
        },
        {
          "ar": "أكمل الإفصاح",
          "en": "Complete disclosure"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "العودة للتكلفة الأصلية",
            "en": "Revert to original cost"
          },
          "treatment": {
            "ar": "لا؛ آخر مبلغ معاد بيانه هو الأساس اللاحق.",
            "en": "No; last restated amount is subsequent basis."
          },
          "ref": "IAS 29:38"
        },
        {
          "item": {
            "ar": "المؤشر الخاص بسعر منتج",
            "en": "Product price index"
          },
          "treatment": {
            "ar": "ليس بديلاً عن مؤشر القوة الشرائية العام.",
            "en": "Not a substitute for general purchasing-power index."
          },
          "ref": "IAS 29:37"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "أساس الإهلاك بعد التوقف",
            "en": "Depreciation basis after cessation"
          },
          "prompt": {
            "ar": "انتهى التضخم المفرط بعد آخر فترة تطبيق. صافي آلة HU240,000 معاد بيانُه في نهاية تلك الفترة، عمر متبقٍ 4 سنوات، قيمة متبقية 0؛ نموذج التكلفة ولا تغير آخر. احسب الإهلاك اللاحق ورصيد السنة؛ القيود الاعتيادية مسجلة، المطلوب أساس القياس فقط.",
            "en": "Hyperinflation ceases after last application period. Machine net carrying amount HU240,000 restated at that period-end, four years remaining, nil residual; cost model and no other change. Compute subsequent depreciation and after-year balance; routine entries posted, measurement basis only."
          },
          "calculation": [
            {
              "math": "240,000"
            },
            {
              "math": "240,000 ÷ 4 = 60,000"
            },
            {
              "math": "240,000 − 60,000 = 180,000"
            }
          ],
          "journals": [],
          "ref": "IAS 29:38–39; IAS 16:50"
        }
      ],
      "takeaways": [
        {
          "ar": "وثق مستوى المؤشر وتغيره والانتقال",
          "en": "Document index level, movement and transition"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التوقف لا يعكس كل إعادة البيان السابقة.",
          "en": "Cessation does not unwind prior restatements."
        },
        "trap": {
          "ar": "لا تبدأ من تكلفة تاريخية منسية بعد التوقف.",
          "en": "Do not restart from forgotten historical cost after cessation."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأساس المستمر",
              "en": "Continuing basis"
            },
            {
              "ar": "إهلاك السنة التالية",
              "en": "Next-year depreciation"
            },
            {
              "ar": "القيمة في نهاية السنة",
              "en": "Year-end carrying amount"
            }
          ],
          "why": {
            "ar": "لا قيد إضافي؛ لا نرجع إلى تكلفة ما قبل التضخم، والإهلاك الاعتيادي مفترض أنه سجل.",
            "en": "No additional entry; do not revert to pre-inflation cost, routine depreciation assumed posted."
          }
        }
      ],
      "exam": {
        "ar": "اذكر آخر أساس معاد ثم احسب القياس اللاحق.",
        "en": "State last restated basis then calculate subsequent measurement."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
