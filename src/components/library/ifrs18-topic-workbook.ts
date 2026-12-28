import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IFRS 18 presentation/disclosure exercises under ACCA DipIFR Dec 2026–Jun 2027; IFRS18 issued Apr2024, amended IAS7/IAS8. MPM and full cash-flow preparation explicitly supplemental/outside examined scope. Every case is presentation-only, no ledger journal. */
export const ifrs18Topics = [
  {
    "sheet": {
      "id": "ifrs18-scope-general",
      "title": {
        "ar": "النطاق والمتطلبات العامة للقوائم المالية",
        "en": "Scope and general financial-statement requirements"
      },
      "summary": {
        "ar": "IFRS18 معيار العرض والإفصاح وليس معيارًا جديدًا لقياس الأصول أو الربح؛ يحل محل IAS1 من 1 يناير 2027 مع السماح بالتطبيق المبكر.",
        "en": "IFRS18 governs presentation/disclosure, not new asset or profit measurement; replaces IAS1 from 1 January 2027 with early application permitted."
      },
      "rules": [
        {
          "title": {
            "ar": "مجموعة كاملة",
            "en": "Complete set"
          },
          "detail": {
            "ar": "قائمة المركز المالي، الربح أو الخسارة والدخل الشامل الآخر، التغيرات في حقوق الملكية، التدفقات النقدية، الإيضاحات والمقارنات؛ قائمة مركز مالي افتتاحية عند حالات محددة من التطبيق بأثر رجعي/إعادة البيان/إعادة التصنيف ذات أثر جوهري.",
            "en": "Financial position, profit or loss and OCI, changes in equity, cash flows, notes and comparatives; opening financial position statement in specified material retrospective/reclassification cases."
          },
          "ref": "IFRS 18:10–12,37–40"
        },
        {
          "title": {
            "ar": "الأساس والتكرار",
            "en": "Basis and frequency"
          },
          "detail": {
            "ar": "عرض سنوي على الأقل، تعريف القوائم والفترة والعملة ومستوى التقريب، واتساق العرض مع استثناءات مبررة. الإفصاحات عن أساس الإعداد والاستمرارية والاستحقاق والامتثال انتقلت إلى IAS8 المعدل.",
            "en": "At least annual reporting, identify statements/period/currency/rounding, consistent presentation subject to justified changes. Basis of preparation, going concern, accrual and compliance moved to amended IAS8."
          },
          "ref": "IFRS 18:20–31; IAS 8"
        },
        {
          "title": {
            "ar": "الأدوار",
            "en": "Roles"
          },
          "detail": {
            "ar": "القوائم الأساسية ملخص هيكلي مفيد والإيضاحات تكملها بالمعلومات الجوهرية؛ لا تعوض الإيضاحات عن العرض المطلوب في القائمة ولا يلزم عرض تفاصيل غير جوهرية.",
            "en": "Primary statements provide useful structured summaries and notes supplement them with material information; notes do not replace required face presentation and immaterial detail need not be disclosed."
          },
          "ref": "IFRS 18:15–24"
        }
      ],
      "flow": [
        {
          "ar": "حدد مجموعة القوائم وفترة التقرير.",
          "en": "Identify complete statements and reporting period."
        },
        {
          "ar": "اختبر متطلبات المقارنة وأثر إعادة التصنيف.",
          "en": "Test comparative requirements and reclassification impact."
        },
        {
          "ar": "اعرض ملخصًا مفيدًا وإيضاحات جوهرية.",
          "en": "Present useful summary and material notes."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إعادة تصنيف غير جوهرية في افتتاح المقارنة",
            "en": "Immaterial opening comparative reclassification"
          },
          "treatment": {
            "ar": "لا قائمة افتتاحية إضافية لهذا السبب وحده.",
            "en": "No extra opening statement for this reason alone."
          },
          "ref": "IFRS 18:37–40"
        },
        {
          "item": {
            "ar": "إعادة تصنيف ذات أثر افتتاحي جوهري",
            "en": "Material opening reclassification"
          },
          "treatment": {
            "ar": "اعرض قائمة افتتاح المقارنة الإضافية.",
            "en": "Present additional opening comparison statement."
          },
          "ref": "IFRS 18:37–40"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مجموعة قوائم وإعادة عرض",
            "en": "Complete set and reclassification"
          },
          "prompt": {
            "ar": "شركة تطبق IFRS18؛ ربح السنة 210,000 ريال وإجمالي شامل 225,000. أعادت تصنيف مقارنة جوهرية: 70,000 من أصول افتتاحية من غير متداولة إلى متداولة، بلا تغيير إجمالي الأصول 900,000. قبل التصنيف متداولة 300,000 وغير متداولة 600,000. حدد أثر هذه المعلومة وقائمة المركز الافتتاحية المطلوبة؛ الأرصدة مثبتة.",
            "en": "Entity applies IFRS18; annual profit SAR 210,000 and TCI 225,000. Material comparative reclassification moves 70,000 opening assets from non-current to current, total assets 900,000 unchanged. Before classification current 300,000/non-current 600,000. Determine effect and required opening SFP; amounts booked."
          },
          "calculation": [
            {
              "math": "300,000 + 70,000 = 370,000"
            },
            {
              "math": "600,000 − 70,000 = 530,000"
            },
            {
              "math": "370,000 + 530,000 = 900,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 18:10–12,37–40"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد مجموعة القوائم وفترة التقرير.",
          "en": "Identify complete statements and reporting period."
        },
        {
          "ar": "اعرض ملخصًا مفيدًا وإيضاحات جوهرية.",
          "en": "Present useful summary and material notes."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "IFRS18 معيار العرض والإفصاح وليس معيارًا جديدًا لقياس الأصول أو الربح؛ يحل محل IAS1 من 1 يناير 2027 مع السماح بالتطبيق المبكر.",
          "en": "IFRS18 governs presentation/disclosure, not new asset or profit measurement; replaces IAS1 from 1 January 2027 with early application permitted."
        },
        "trap": {
          "ar": "لا تتعامل مع IFRS18 كتغير تلقائي في الاعتراف أو إجمالي الربح.",
          "en": "Do not treat IFRS18 as automatic recognition or total-profit change."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأصول المتداولة المعاد تصنيفها",
              "en": "Reclassified current assets"
            },
            {
              "ar": "غير المتداولة",
              "en": "Non-current"
            },
            {
              "ar": "إجمالي الأصول",
              "en": "Total assets"
            }
          ],
          "why": {
            "ar": "عرض افتتاحي إضافي مطلوب لأن إعادة التصنيف ذات أثر جوهري على مركز بداية المقارنة؛ لا يتغير الإجمالي أو الربح. اعرض طبيعة ومبالغ وأسباب إعادة التصنيف بحسب المتطلبات؛ لا قيد أصلي.",
            "en": "Additional opening statement required given material effect on beginning comparative financial position; total and profit unchanged. Disclose nature/amount/reason for reclassification as required; no original journal."
          }
        }
      ],
      "exam": {
        "ar": "صنف البنود وفق الوقائع، واعرض الإجماليات أو الإفصاح المطلوب؛ لا تخترع قيدًا لمجرد تغيير العرض.",
        "en": "Classify items on facts and present required subtotals/disclosure; do not invent ledger entries for presentation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs18-categories-subtotals",
      "title": {
        "ar": "فئات الربح أو الخسارة والإجماليات الفرعية",
        "en": "P/L categories and defined subtotals"
      },
      "summary": {
        "ar": "خمس فئات للربح أو الخسارة: تشغيل واستثمار وتمويل وضرائب دخل وعمليات متوقفة؛ التشغيل فئة متبقية وليست صافي التدفق النقدي.",
        "en": "Five P/L categories: operating, investing, financing, income taxes and discontinued operations; operating is residual, not operating cash flow."
      },
      "rules": [
        {
          "title": {
            "ar": "التشغيل والاستثمار",
            "en": "Operating and investing"
          },
          "detail": {
            "ar": "التشغيل يضم ما لم يصنف ضمن الفئات الأخرى. الاستثمار عادة نتائج الاستثمارات المحاسبة بطريقة حقوق الملكية، النقد ومعادلاته والأصول ذات عائد مستقل إلى حد كبير، مع قواعد نشاط رئيسي محدد.",
            "en": "Operating includes items not classified elsewhere. Investing generally includes equity-accounted investments, cash/equivalents and assets generating largely independent returns, subject to specified main business rules."
          },
          "ref": "IFRS 18:47–54"
        },
        {
          "title": {
            "ar": "التمويل والضريبة والمتوقف",
            "en": "Financing, tax, discontinued"
          },
          "detail": {
            "ar": "التمويل: دخل ومصروف عن التزامات ناشئة حصراً لجمع التمويل، وفائدة/تغير معدل فائدة محدد من التزامات أخرى بحسب الشروط؛ ضريبة الدخل وفق IAS12 منفصلة، والمتوقفة وفق IFRS5.",
            "en": "Financing: income/expense from liabilities arising solely to raise finance and specified interest/rate effects of other liabilities; IAS12 income tax separate; discontinued under IFRS5."
          },
          "ref": "IFRS 18:59–68"
        },
        {
          "title": {
            "ar": "الإجماليات",
            "en": "Subtotals"
          },
          "detail": {
            "ar": "الربح التشغيلي، الربح قبل التمويل وضرائب الدخل (مع استثناء محدد لمن يصنف جميع الالتزامات لجمع التمويل في التشغيل بموجب 65(a)(ii))، والربح أو الخسارة؛ يمكن إضافة إجماليات مفيدة متسقة دون حجب المحددة.",
            "en": "Operating profit, profit before financing and income taxes (specific exception when all solely-financing liabilities in operating under 65(a)(ii)), and profit or loss; useful consistent additional subtotals without obscuring required ones."
          },
          "ref": "IFRS 18:69–74"
        }
      ],
      "flow": [
        {
          "ar": "حدد الفئة المناسبة لكل بند دخل أو مصروف.",
          "en": "Determine category for each income/expense."
        },
        {
          "ar": "اجمع التشغيل ثم الاستثمار للوصول للإجمالي المحدد.",
          "en": "Combine operating then investing to reach defined subtotal."
        },
        {
          "ar": "أضف التمويل والضريبة والمتوقف وصالح الربح النهائي.",
          "en": "Include financing, tax, discontinued and reconcile profit."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مكسب بيع آلة تشغيل",
            "en": "Production machine disposal gain"
          },
          "treatment": {
            "ar": "تشغيلية في الوقائع المعتادة.",
            "en": "Operating in ordinary facts."
          },
          "ref": "IFRS 18:52–54"
        },
        {
          "item": {
            "ar": "حصة ربح طريقة الحقوق",
            "en": "Equity-method share of profit"
          },
          "treatment": {
            "ar": "استثمارية.",
            "en": "Investing."
          },
          "ref": "IFRS 18:53(a)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "شركة صناعية وخمس فئات",
            "en": "Manufacturing company and five categories"
          },
          "prompt": {
            "ar": "شركة صناعية ليست مستثمرة أو ممولة للعملاء كنشاط رئيسي. إيراد 900,000 ريال، تكلفة مبيعات 540,000، إدارة 100,000، مكسب بيع آلة مستخدمة في الإنتاج 20,000، إيجار عقار استثماري 30,000، حصة ربح زميلة بطريقة الحقوق 15,000، فائدة نقد 5,000، مصروف فائدة قرض 40,000 وفائدة التزام إيجار 10,000، ضريبة دخل عمليات مستمرة 56,000، ربح متوقف بعد الضريبة 8,000. كل الأرقام مثبتة. جهز قائمة الربح.",
            "en": "Manufacturer has no specified investment/customer-finance main activity. Revenue SAR 900,000, COGS 540,000, admin 100,000, gain on production machine disposal 20,000, investment property rental 30,000, equity-accounted associate profit 15,000, cash interest 5,000, loan interest 40,000 and lease liability interest 10,000, continuing income tax 56,000, discontinued post-tax profit 8,000. All booked. Prepare P/L."
          },
          "calculation": [
            {
              "math": "900,000 − 540,000 − 100,000 + 20,000 = 280,000"
            },
            {
              "math": "30,000 + 15,000 + 5,000 = 50,000"
            },
            {
              "math": "280,000 + 50,000 = 330,000"
            },
            {
              "math": "40,000 + 10,000 = 50,000"
            },
            {
              "math": "330,000 − 50,000 = 280,000"
            },
            {
              "math": "280,000 − 56,000 = 224,000"
            },
            {
              "math": "224,000 + 8,000 = 232,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 18:47–69; IAS 12; IFRS 5"
        },
        {
          "title": {
            "ar": "فروق صرف وتحوط مرتبط",
            "en": "FX and hedging classification"
          },
          "prompt": {
            "ar": "شركة تجارية عادية: ربح تشغيلي قبل البنود التالية 100,000 ريال؛ مكسب صرف ذمة تجارة 6,000، خسارة صرف قرض تمويلي 4,000، مكسب مشتق تحوط شراء مخزون 3,000 في الربح لا OCI حسب القياس المعطى، فائدة نقد 2,000. لا عبء غير مبرر للتصنيف، مصروف فائدة القرض 10,000. اعرض الإجماليات قبل ضريبة الدخل.",
            "en": "Ordinary trader: operating profit before following items SAR 100,000; trade-receivable FX gain 6,000, loan FX loss 4,000, inventory-purchase hedge derivative gain 3,000 in P/L not OCI under given measurement, cash interest 2,000. No undue cost/effort, loan interest expense 10,000. Present subtotals before income tax."
          },
          "calculation": [
            {
              "math": "100,000 + 6,000 + 3,000 = 109,000"
            },
            {
              "math": "2,000"
            },
            {
              "math": "109,000 + 2,000 = 111,000"
            },
            {
              "math": "−4,000 − 10,000 = −14,000"
            },
            {
              "math": "111,000 − 14,000 = 97,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 18:B65–B76,52–63; IAS 21; IFRS 9"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد الفئة المناسبة لكل بند دخل أو مصروف.",
          "en": "Determine category for each income/expense."
        },
        {
          "ar": "أضف التمويل والضريبة والمتوقف وصالح الربح النهائي.",
          "en": "Include financing, tax, discontinued and reconcile profit."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "خمس فئات للربح أو الخسارة: تشغيل واستثمار وتمويل وضرائب دخل وعمليات متوقفة؛ التشغيل فئة متبقية وليست صافي التدفق النقدي.",
          "en": "Five P/L categories: operating, investing, financing, income taxes and discontinued operations; operating is residual, not operating cash flow."
        },
        "trap": {
          "ar": "لا تساوِ التشغيل بتدفق التشغيل أو كل فائدة بالتمويل.",
          "en": "Do not equate operating with operating cash flow or all interest with financing."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الربح التشغيلي",
              "en": "Operating profit"
            },
            {
              "ar": "نتيجة الاستثمار",
              "en": "Investing result"
            },
            {
              "ar": "قبل التمويل والضريبة",
              "en": "Profit before financing and income taxes"
            },
            {
              "ar": "التمويل",
              "en": "Financing expense"
            },
            {
              "ar": "قبل الضريبة",
              "en": "Profit before income taxes"
            },
            {
              "ar": "المستمرة",
              "en": "Continuing profit"
            },
            {
              "ar": "الربح النهائي",
              "en": "Profit"
            }
          ],
          "why": {
            "ar": "مكسب آلة الإنتاج تشغيل لأنها ليست أصل عائد مستقل؛ العقار والزميلة والنقد استثمار في الوقائع. الربح التشغيلي 280,000 وقبل التمويل والضريبة 330,000؛ الربح 232,000. هذا تصنيف عرض فقط.",
            "en": "Production-machine gain operating as asset does not yield independently; property, associate, cash investing here. Operating 280,000, before financing/tax 330,000, total profit 232,000. Presentation only."
          }
        },
        {
          "steps": [
            {
              "ar": "التشغيل",
              "en": "Operating profit"
            },
            {
              "ar": "الاستثمار",
              "en": "Investing"
            },
            {
              "ar": "قبل التمويل والضريبة",
              "en": "Before financing and income taxes"
            },
            {
              "ar": "التمويل",
              "en": "Financing result"
            },
            {
              "ar": "قبل الضريبة",
              "en": "Before tax"
            }
          ],
          "why": {
            "ar": "فروق الصرف تتبع الفئة المناسبة للبند المسبب، مع إعفاء العبء غير المبرر عند انطباقه؛ والتحوط المعترف في الربح يتبع فئة المخاطر المدارة. لا يغير IFRS18 قياس IFRS9 أو مكان OCI المحدد بمعياره.",
            "en": "FX follows relevant underlying category subject to undue-cost/effort relief when applicable; P/L hedge follows managed-risk category. IFRS18 does not change IFRS9 measurement or prescribed OCI treatment."
          }
        }
      ],
      "exam": {
        "ar": "صنف البنود وفق الوقائع، واعرض الإجماليات أو الإفصاح المطلوب؛ لا تخترع قيدًا لمجرد تغيير العرض.",
        "en": "Classify items on facts and present required subtotals/disclosure; do not invent ledger entries for presentation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs18-main-business",
      "title": {
        "ar": "نشاط رئيسي محدد: الاستثمار وتمويل العملاء",
        "en": "Specified main business: investing and customer financing"
      },
      "summary": {
        "ar": "عند الاستثمار في أنواع من الأصول أو تقديم التمويل للعملاء كنشاط رئيسي، قد تنتقل نتائج معينة إلى التشغيل؛ التقييم حسب الوقائع لا اسم الشركة.",
        "en": "Where investing in assets or financing customers is a main business, certain results move to operating; assessment based on facts not entity label."
      },
      "rules": [
        {
          "title": {
            "ar": "تحديد النشاط الرئيسي",
            "en": "Determine main business activity"
          },
          "detail": {
            "ar": "قد يكون للمنشأة أكثر من نشاط رئيسي؛ اختبر الاستثمار في أنواع أصول معينة أو التمويل للعملاء على مستوى المنشأة المعدة للتقرير، وأدلة الأداء الداخلي والخارجي. افصح عن وجود النشاط أو تغير الاستنتاج.",
            "en": "Entity may have more than one main activity; test specified asset investing or customer financing at reporting-entity level, evidence from internal/external performance. Disclose existence or changed assessment."
          },
          "ref": "IFRS 18:49–51,B30–B41"
        },
        {
          "title": {
            "ar": "استثمار الأصول",
            "en": "Investing assets"
          },
          "detail": {
            "ar": "دخل ومصروف أصول تولد عائدًا مستقلًا إذا كان الاستثمار فيها نشاطًا رئيسيًا يدرج في التشغيل وفق الشروط؛ نتائج استثمارات طريقة حقوق الملكية تظل استثمارية حتى لو نشاط رئيسي. النقد له قواعد خاصة حسب النشاط.",
            "en": "Income/expense of independently yielding assets invested in as main business goes operating under rules; equity-method investments remain investing even if main business. Cash has specific rules by activity."
          },
          "ref": "IFRS 18:53–58"
        },
        {
          "title": {
            "ar": "تمويل العملاء",
            "en": "Customer financing"
          },
          "detail": {
            "ar": "التزامات ناشئة حصراً لجمع التمويل المرتبطة بتمويل العملاء في نشاط رئيسي تصنف نتائجها في التشغيل؛ غير المرتبطة تخضع خيار السياسة المحدد، أو جميعها تشغيل إذا تعذر تمييزها وفق الشروط. فائدة الالتزامات الأخرى المحددة تبقى تمويلية.",
            "en": "Income/expense of solely-financing liabilities relating to customer financing as main business is operating; unrelated ones subject to specified policy choice, or all operating if distinction not feasible under requirements. Specified interest on other liabilities remains financing."
          },
          "ref": "IFRS 18:65–66"
        }
      ],
      "flow": [
        {
          "ar": "حدد ما إذا كان الاستثمار أو تمويل العملاء نشاطًا رئيسيًا.",
          "en": "Determine whether investing/customer financing is main business."
        },
        {
          "ar": "طبق قواعد نوع الأصل والالتزام والنقد والسياسة المتسقة.",
          "en": "Apply asset/liability/cash rules and consistent policy."
        },
        {
          "ar": "صالح الإجماليات ولا تغيّر القياس الأساسي.",
          "en": "Reconcile subtotals without changing underlying measurement."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "عقار استثماري نشاط رئيسي",
            "en": "Investment property as main business"
          },
          "treatment": {
            "ar": "نتائجه التشغيلية وفق الشروط.",
            "en": "Operating under conditions."
          },
          "ref": "IFRS 18:55"
        },
        {
          "item": {
            "ar": "نفس الأصل كاستثمار عرضي",
            "en": "Same asset as incidental investment"
          },
          "treatment": {
            "ar": "استثمارية عادة.",
            "en": "Normally investing."
          },
          "ref": "IFRS 18:53(c)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "شركة عقارية كنشاط استثمار رئيسي",
            "en": "Property investment main business"
          },
          "prompt": {
            "ar": "شركة تستثمر في العقارات المؤجرة كنشاط رئيسي مثبت. إيجار 300,000 ريال ومكسب FV عقار 40,000، مصروف صيانة متعلق 60,000، إدارة 30,000، حصة زميلة بطريقة الحقوق 20,000، فائدة نقد غير مرتبطة بتمويل العملاء 5,000، مصروف قرض محض 35,000؛ لا نشاط تمويل عملاء أو استثمار مالي رئيسي. احسب الربح قبل الضريبة.",
            "en": "Entity's main business demonstrably invests in rental properties. Rental SAR 300,000, property FV gain 40,000, related maintenance 60,000, admin 30,000, equity-accounted associate share 20,000, cash interest 5,000, solely financing loan interest 35,000; no customer financing or financial asset investing main business. Compute PBT."
          },
          "calculation": [
            {
              "math": "300,000 + 40,000 − 60,000 − 30,000 = 250,000"
            },
            {
              "math": "20,000 + 5,000 = 25,000"
            },
            {
              "math": "250,000 + 25,000 = 275,000"
            },
            {
              "math": "275,000 − 35,000 = 240,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 18:49–58,59–63"
        },
        {
          "title": {
            "ar": "تمويل العملاء مع فصل التزامات أخرى",
            "en": "Customer financing with distinguishable other liabilities"
          },
          "prompt": {
            "ar": "شركة تصنيع وتمويل عملاء كنشاطين رئيسيين. ربح التصنيع التشغيلي 120,000 ريال، فائدة قروض العملاء 75,000 وخسارة ائتمانية 10,000، فائدة اقتراض محض مرتبط بتمويل العملاء 30,000. فائدة نقد متعلق بالتمويل 3,000 وفائدة نقد آخر 2,000؛ فائدة اقتراض محض آخر 8,000. الشركة ليست مستثمرة في الأصول المالية كنشاط رئيسي، تفصل الأصول/الالتزامات وتتخذ سياسة متسقة تصنف النقد الآخر استثمارًا والاقتراض الآخر تمويلًا. فائدة إيجار 4,000. احسب الإجماليات.",
            "en": "Manufacturer with customer financing also demonstrably main business. Manufacturing operating profit SAR 120,000; customer loan interest 75,000 and credit loss 10,000; solely-financing borrowing interest related to customer financing 30,000. Related cash interest 3,000 and other cash 2,000; other solely-financing borrowing interest 8,000. Not financial-asset investing main business; distinguishes assets/liabilities and consistently elects other cash investing/other borrowing financing. Lease interest 4,000. Compute subtotals."
          },
          "calculation": [
            {
              "math": "120,000 + 75,000 − 10,000 − 30,000 + 3,000 = 158,000"
            },
            {
              "math": "2,000"
            },
            {
              "math": "158,000 + 2,000 = 160,000"
            },
            {
              "math": "−8,000 − 4,000 = −12,000"
            },
            {
              "math": "160,000 − 12,000 = 148,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 18:55–58,65–66,69"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد ما إذا كان الاستثمار أو تمويل العملاء نشاطًا رئيسيًا.",
          "en": "Determine whether investing/customer financing is main business."
        },
        {
          "ar": "صالح الإجماليات ولا تغيّر القياس الأساسي.",
          "en": "Reconcile subtotals without changing underlying measurement."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "عند الاستثمار في أنواع من الأصول أو تقديم التمويل للعملاء كنشاط رئيسي، قد تنتقل نتائج معينة إلى التشغيل؛ التقييم حسب الوقائع لا اسم الشركة.",
          "en": "Where investing in assets or financing customers is a main business, certain results move to operating; assessment based on facts not entity label."
        },
        "trap": {
          "ar": "لا تصنف جميع نتائج الاستثمارات أو التمويل حسب اسم المنشأة فقط.",
          "en": "Do not classify all investment/financing results from entity label alone."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "التشغيل",
              "en": "Operating"
            },
            {
              "ar": "الاستثمار",
              "en": "Investing"
            },
            {
              "ar": "قبل التمويل والضريبة",
              "en": "Before financing and tax"
            },
            {
              "ar": "قبل الضريبة",
              "en": "Before tax"
            }
          ],
          "why": {
            "ar": "دخل وتغير FV العقاري نشاط رئيسي في التشغيل، لا استثمار عرضي؛ حصة طريقة الحقوق استثمار دائمًا في هذه الحالة والنقد استثمار والقرض تمويل.",
            "en": "Property rental/FV main operating, not incidental investing; equity method investing here, cash investing and loan financing."
          }
        },
        {
          "steps": [
            {
              "ar": "التشغيل",
              "en": "Operating"
            },
            {
              "ar": "الاستثمار",
              "en": "Investing"
            },
            {
              "ar": "قبل التمويل والضريبة",
              "en": "Before financing and income taxes"
            },
            {
              "ar": "التمويل",
              "en": "Financing"
            },
            {
              "ar": "قبل الضريبة",
              "en": "Before tax"
            }
          ],
          "why": {
            "ar": "التمويل الرئيسي يجعل فوائد قروض العملاء والتمويل المرتبط ونتائج النقد المرتبط تشغيلًا؛ السياسة المتسقة للأخرى استثمار/تمويل. فائدة الإيجار ليست التزامًا نشأ حصراً لتمويل العملاء وتبقى تمويلية. هذا تصنيف عرض فقط.",
            "en": "Main customer financing puts loan interest, related financing and related cash in operating; consistent policy for others investing/financing. Lease interest not solely-financing liability and remains financing. Presentation only."
          }
        }
      ],
      "exam": {
        "ar": "صنف البنود وفق الوقائع، واعرض الإجماليات أو الإفصاح المطلوب؛ لا تخترع قيدًا لمجرد تغيير العرض.",
        "en": "Classify items on facts and present required subtotals/disclosure; do not invent ledger entries for presentation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs18-aggregation-disaggregation",
      "title": {
        "ar": "التجميع والتفصيل والتسميات",
        "en": "Aggregation, disaggregation and labels"
      },
      "summary": {
        "ar": "جمع البنود المتشابهة وتفصيل المختلفة إذا كانت المعلومات جوهرية؛ لا تحجب معلومات جوهرية في بند «أخرى».",
        "en": "Aggregate shared characteristics and disaggregate dissimilar characteristics when material; do not obscure material information in ‘other’."
      },
      "rules": [
        {
          "title": {
            "ar": "خصائص مشتركة",
            "en": "Shared characteristics"
          },
          "detail": {
            "ar": "جمع البنود على أساس خصائص مشتركة وتفصيل البنود ذات خصائص مختلفة، بحيث توفر القائمة ملخصًا هيكليًا مفيدًا وتوفر الإيضاحات المعلومات الجوهرية.",
            "en": "Aggregate based on shared characteristics and disaggregate differing ones so primary statements provide useful structured summary and notes material information."
          },
          "ref": "IFRS 18:41–43"
        },
        {
          "title": {
            "ar": "التسميات",
            "en": "Labels"
          },
          "detail": {
            "ar": "وصف البنود بصدق ووضوح، الإفصاح عن معنى المبالغ وتكوينها إذا لم يفهم من الاسم؛ استخدم «أخرى» فقط حين لا تتوافر تسمية أوضح مع وصف المعلومات اللازمة.",
            "en": "Faithful meaningful labels and description of amounts/composition when not evident; use ‘other’ only if no more informative label available with necessary disclosures."
          },
          "ref": "IFRS 18:43,B24–B26"
        },
        {
          "title": {
            "ar": "المقاصة",
            "en": "Offsetting"
          },
          "detail": {
            "ar": "لا تقاص أصولًا والتزامات أو دخلًا ومصروفًا إلا إذا تطلب أو سمح معيار آخر. صافي نتيجة بعض المعاملات المماثلة قد يكون العرض المناسب وفق شروط المعايير.",
            "en": "Do not offset assets/liabilities or income/expenses unless another IFRS requires or permits. Net result of certain similar transactions may be appropriate under standard conditions."
          },
          "ref": "IFRS 18:44–46"
        }
      ],
      "flow": [
        {
          "ar": "اجمع البنود التي تشترك في خصائص.",
          "en": "Aggregate items with shared characteristics."
        },
        {
          "ar": "افحص الفروق الجوهرية التي تستلزم التفصيل.",
          "en": "Identify material dissimilarity requiring breakdown."
        },
        {
          "ar": "اختر القائمة أو الإيضاح والتسمية الواضحة.",
          "en": "Choose meaningful face/note presentation and label."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "بنود صغيرة متجانسة",
            "en": "Similar immaterial items"
          },
          "treatment": {
            "ar": "يجوز تجميعها بوضوح.",
            "en": "May aggregate meaningfully."
          },
          "ref": "IFRS 18:41–43"
        },
        {
          "item": {
            "ar": "مصروف جوهري مختلف",
            "en": "Material dissimilar expense"
          },
          "treatment": {
            "ar": "فصله في القائمة أو الإيضاح وفق الملخص المفيد.",
            "en": "Disaggregate on face/note according to useful summary."
          },
          "ref": "IFRS 18:41–43"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تفصيل مصروفات تشغيل غير متجانسة",
            "en": "Disaggregate dissimilar operating expenses"
          },
          "prompt": {
            "ar": "بند «مصروفات أخرى» تشغيلي إجماليه 155,000 ريال: إصلاحات عادية متنوعة 40,000، خسارة إعادة هيكلة جوهرية 65,000، مصروف دعوى جوهرية 30,000، أخرى متجانسة صغيرة 20,000. الإدارة تريد إخفاء البنود غير المتكررة داخل «أخرى». المطلوب اقتراح عرض القائمة أو الإيضاح وفق الجوهرية، دون قيد أو نقل للفئة.",
            "en": "Operating ‘other expenses’ SAR 155,000: routine miscellaneous repairs 40,000, material restructuring loss 65,000, material claim expense 30,000, other similar small expenses 20,000. Management wants to hide unusual items in ‘other’. Suggest statement or note presentation based on materiality, no journal/category change."
          },
          "calculation": [
            {
              "math": "65,000 + 30,000 = 95,000"
            },
            {
              "math": "40,000 + 20,000 = 60,000"
            },
            {
              "math": "95,000 + 60,000 = 155,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 18:41–43,B24–B26,B79"
        }
      ],
      "takeaways": [
        {
          "ar": "اجمع البنود التي تشترك في خصائص.",
          "en": "Aggregate items with shared characteristics."
        },
        {
          "ar": "اختر القائمة أو الإيضاح والتسمية الواضحة.",
          "en": "Choose meaningful face/note presentation and label."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "جمع البنود المتشابهة وتفصيل المختلفة إذا كانت المعلومات جوهرية؛ لا تحجب معلومات جوهرية في بند «أخرى».",
          "en": "Aggregate shared characteristics and disaggregate dissimilar characteristics when material; do not obscure material information in ‘other’."
        },
        "trap": {
          "ar": "لا تستخدم «استثنائي» لنقل مصروف تشغيلي إلى خارج التشغيل أو إخفائه.",
          "en": "Do not use ‘exceptional’ to move or obscure operating expense."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "البنود غير المتجانسة الجوهرية",
              "en": "Material dissimilar items"
            },
            {
              "ar": "الباقي مع تسمية واضحة",
              "en": "Remaining with meaningful label"
            },
            {
              "ar": "تحقق الإجمالي",
              "en": "Total check"
            }
          ],
          "why": {
            "ar": "لا تخف خسارة إعادة الهيكلة والدعوى الجوهرية؛ قدمهما منفصلتين في القائمة إن كان ذلك لازمًا للملخص المفيد، وإلا فصل واضح بالإيضاحات. افصل الروتيني بتسمية مناسبة، والإجمالي ثابت 155,000.",
            "en": "Do not hide material restructuring/claim; separate on face if needed for useful structured summary, otherwise clear note disaggregation. Label routine remainder meaningfully; total 155,000 unchanged."
          }
        }
      ],
      "exam": {
        "ar": "صنف البنود وفق الوقائع، واعرض الإجماليات أو الإفصاح المطلوب؛ لا تخترع قيدًا لمجرد تغيير العرض.",
        "en": "Classify items on facts and present required subtotals/disclosure; do not invent ledger entries for presentation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs18-expenses",
      "title": {
        "ar": "عرض مصروفات التشغيل حسب الطبيعة أو الوظيفة",
        "en": "Operating expenses by nature or function"
      },
      "summary": {
        "ar": "استخدم التصنيف الذي يوفر الملخص الأكثر فائدة؛ قد يكون بالطبيعة أو الوظيفة أو مزيج، مع إيضاح إضافي عند وجود بنود وظيفية.",
        "en": "Use classification giving most useful structured summary: nature, function or mixed; additional single-note disclosures when any function-based operating line."
      },
      "rules": [
        {
          "title": {
            "ar": "طبيعة ووظيفة",
            "en": "Nature and function"
          },
          "detail": {
            "ar": "الطبيعة تصف المورد المستهلك مثل أجور وإهلاك، والوظيفة تصف الغرض مثل تكلفة مبيعات وإدارة وتسويق. اختَر بناء على كيفية إدارة النشاط وطبيعة المصروفات ومدى وضوح التخصيص؛ مزيج ممكن إذا كان الأكثر فائدة.",
            "en": "Nature identifies resource consumed (wages, depreciation); function identifies purpose (COGS, administration, selling). Choose based on business management, expense nature and allocation usefulness; mixed possible if most useful."
          },
          "ref": "IFRS 18:78–82,B80–B85"
        },
        {
          "title": {
            "ar": "إيضاح الفئات الخمس",
            "en": "Five-nature note"
          },
          "detail": {
            "ar": "إذا عرضت واحدًا أو أكثر من بنود التشغيل حسب الوظيفة، افصح في إيضاح واحد عن الإجماليات المحددة للإهلاك والإطفاء ومنافع الموظفين والانخفاض وعكسه وخفض المخزون وعكسه، وكم يدخل كل بند تشغيلي من هذه الطبيعة؛ وضح بنود خارج التشغيل التي تتضمنها عند الحاجة.",
            "en": "If any operating expense line uses function, disclose in single note specified totals for depreciation, amortisation, employee benefits, impairment/reversals and inventory write-down/reversals, and amount in each operating line; identify outside-operating lines containing them as needed."
          },
          "ref": "IFRS 18:83–84"
        },
        {
          "title": {
            "ar": "تكلفة المبيعات",
            "en": "Cost of sales"
          },
          "detail": {
            "ar": "إذا استعملت وظائف تتضمن وظيفة تكلفة المبيعات، افصح عن تكلفة المبيعات منفصلة مع وصف نوعي لطبيعة المصروفات المضمنة في بنود الوظائف.",
            "en": "If functions include cost-of-sales function, present cost of sales separately and qualitatively describe nature of expenses included in function lines."
          },
          "ref": "IFRS 18:81–82"
        }
      ],
      "flow": [
        {
          "ar": "حدد التصنيف الأكثر فائدة بالطبيعة أو الوظيفة أو مزيج.",
          "en": "Determine most useful nature/function/mixed classification."
        },
        {
          "ar": "إذا وجدت وظيفة تشغيلية، احصر الفئات الخمس ومواقعها.",
          "en": "If operating function line exists compile five nature expenses by line."
        },
        {
          "ar": "بيّن الإجماليات والبنود خارج التشغيل دون تكرار المصروف.",
          "en": "Show totals and outside-operating lines without duplicate expense."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "طبيعة",
            "en": "Nature"
          },
          "treatment": {
            "ar": "مورد مستهلك مثل أجور.",
            "en": "Consumed resource e.g. wages."
          },
          "ref": "IFRS 18:78–79"
        },
        {
          "item": {
            "ar": "وظيفة",
            "en": "Function"
          },
          "treatment": {
            "ar": "غرض مثل تكلفة المبيعات؛ إيضاح الفئات الخمس عند الانطباق.",
            "en": "Purpose e.g. COGS; five-nature note where applicable."
          },
          "ref": "IFRS 18:80–84"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "شركة تعرض الوظائف وإيضاح الطبيعة",
            "en": "Function-based presentation and nature note"
          },
          "prompt": {
            "ar": "شركة تعرض تكلفة مبيعات 400,000 ريال (أجور100,000، إهلاك30,000، خفض مخزون5,000، أخرى265,000)، مصروف إدارة120,000 (أجور60,000، إهلاك10,000، إطفاء8,000، أخرى42,000)، تسويق60,000 (أجور35,000، إطفاء2,000، أخرى23,000)، وخسارة انخفاض تشغيلية معروضة بالطبيعة 12,000. خسارة انخفاض عقار استثماري منفصلة خارج التشغيل 4,000؛ جميع الأرقام مصروفات في الربح دون رسملة أو عكس. أعد مقتطف إيضاح الطبيعة.",
            "en": "Function lines COGS SAR 400,000 (employee benefits100,000,depreciation30,000,inventory write-down5,000,other265,000), admin120,000 (employee benefits60,000,depreciation10,000,amortisation8,000,other42,000), selling60,000 (employee benefits35,000,amortisation2,000,other23,000), separate operating impairment nature line12,000. Separate investing property impairment4,000 outside operating; all P/L expenses, no capitalisation/reversal. Draft nature-note extract."
          },
          "calculation": [
            {
              "math": "100,000 + 60,000 + 35,000 = 195,000"
            },
            {
              "math": "30,000 + 10,000 = 40,000"
            },
            {
              "math": "8,000 + 2,000 = 10,000"
            },
            {
              "math": "12,000 + 4,000 = 16,000"
            },
            {
              "math": "5,000"
            },
            {
              "math": "400,000 + 120,000 + 60,000 + 12,000 = 592,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 18:78–84"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد التصنيف الأكثر فائدة بالطبيعة أو الوظيفة أو مزيج.",
          "en": "Determine most useful nature/function/mixed classification."
        },
        {
          "ar": "بيّن الإجماليات والبنود خارج التشغيل دون تكرار المصروف.",
          "en": "Show totals and outside-operating lines without duplicate expense."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "استخدم التصنيف الذي يوفر الملخص الأكثر فائدة؛ قد يكون بالطبيعة أو الوظيفة أو مزيج، مع إيضاح إضافي عند وجود بنود وظيفية.",
          "en": "Use classification giving most useful structured summary: nature, function or mixed; additional single-note disclosures when any function-based operating line."
        },
        "trap": {
          "ar": "إيضاح الطبيعة تحليل للمبالغ لا مصروف مكرر.",
          "en": "Nature note analyses amounts; it is not duplicate expense."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إجمالي منافع الموظفين",
              "en": "Employee benefits total"
            },
            {
              "ar": "الإهلاك",
              "en": "Depreciation total"
            },
            {
              "ar": "الإطفاء",
              "en": "Amortisation total"
            },
            {
              "ar": "الانخفاض",
              "en": "Impairment total"
            },
            {
              "ar": "خفض المخزون",
              "en": "Inventory write-down total"
            },
            {
              "ar": "إجمالي المصروف التشغيلي المعروض",
              "en": "Operating expense total on face"
            }
          ],
          "why": {
            "ar": "إيضاح واحد: الفئات الخمس إجمالياتها أعلاه مع مصفوفة المبالغ حسب بنود التشغيل المعطاة (بما فيها صفر حيث لا ينطبق). وضح أن 4,000 انخفاض في بند العقار الاستثماري خارج التشغيل، ولذلك إجمالي انخفاض 16,000 لا يساوي بند التشغيل 12,000. لا تجمع المبالغ المفصلة كمصروف جديد.",
            "en": "Single note: five totals above and amounts by given operating lines (zeros where not applicable). Identify 4,000 impairment in investing property line outside operating; total impairment 16,000 differs from operating line 12,000. Do not add disclosed nature amounts as extra expenses."
          }
        }
      ],
      "exam": {
        "ar": "صنف البنود وفق الوقائع، واعرض الإجماليات أو الإفصاح المطلوب؛ لا تخترع قيدًا لمجرد تغيير العرض.",
        "en": "Classify items on facts and present required subtotals/disclosure; do not invent ledger entries for presentation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs18-oci-equity",
      "title": {
        "ar": "قائمة الدخل الشامل الآخر وحقوق الملكية",
        "en": "OCI and statement of changes in equity"
      },
      "summary": {
        "ar": "يميز العرض OCI الذي قد يعاد تصنيفه للربح والذي لا يعاد؛ المعالجة تحددها المعايير الأصلية لا IFRS18 وحده.",
        "en": "Separate potentially reclassifiable OCI from non-reclassifiable OCI; underlying standards determine treatment, not IFRS18 alone."
      },
      "rules": [
        {
          "title": {
            "ar": "عرض OCI",
            "en": "OCI presentation"
          },
          "detail": {
            "ar": "يمكن قائمة واحدة للربح وOCI أو قائمتان متتاليتان، وتعرض مجموعات OCI التي لن يعاد تصنيفها للربح والتي قد يعاد تصنيفها عند تحقق شروط محددة. افصح عن الضريبة لكل بند والتسويات الناتجة عن إعادة التصنيف.",
            "en": "One combined statement or two consecutive statements; group OCI items never reclassified versus potentially reclassified when conditions met. Disclose tax on OCI items and reclassification adjustments."
          },
          "ref": "IFRS 18:12–14,86–95"
        },
        {
          "title": {
            "ar": "الإجمالي والنسب",
            "en": "Totals and attribution"
          },
          "detail": {
            "ar": "اعرض الربح وOCI والإجمالي الشامل مع نسب الربح والإجمالي الشامل لمالكي الأم وغير المسيطرين وفق المتطلبات، وافصل توزيعات الملاك عن الأداء.",
            "en": "Present profit, OCI, TCI and required attribution of profit and TCI to parent owners and NCI; separate owner distributions from performance."
          },
          "ref": "IFRS 18:76,86–89,107"
        },
        {
          "title": {
            "ar": "حقوق الملكية",
            "en": "Changes in equity"
          },
          "detail": {
            "ar": "صالح كل مكون من الافتتاح للإقفال مع أثر الربح وOCI والمعاملات مع الملاك وأثر التطبيق بأثر رجعي أو إعادة البيان وفق IAS8. لا تعد توزيعات الأرباح مصروفًا.",
            "en": "Reconcile each equity component from opening to closing with P/L, OCI, owner transactions and retrospective/restatement effects under IAS8. Dividends are not expense."
          },
          "ref": "IFRS 18:107–110; IAS 8"
        }
      ],
      "flow": [
        {
          "ar": "حدد مكان الربح أو OCI بالمعيار المعني.",
          "en": "Identify P/L or OCI from underlying standard."
        },
        {
          "ar": "افصل OCI القابل وغير القابل لإعادة التصنيف.",
          "en": "Separate potentially recyclable vs nonrecyclable OCI."
        },
        {
          "ar": "احسب الإجمالي الشامل وصالح التغير في حقوق الملكية.",
          "en": "Calculate TCI and reconcile changes in equity."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "OCI غير قابل لإعادة التصنيف",
            "en": "Non-reclassifiable OCI"
          },
          "treatment": {
            "ar": "مثل IAS19 إعادة القياس وFVOCI أسهم.",
            "en": "E.g. IAS19 remeasurement and FVOCI equities."
          },
          "ref": "IFRS 18:88–95"
        },
        {
          "item": {
            "ar": "OCI قد يعاد تصنيفه",
            "en": "Potentially reclassifiable OCI"
          },
          "treatment": {
            "ar": "مثل دين FVOCI حسب شروط IFRS9.",
            "en": "E.g. FVOCI debt under IFRS9 conditions."
          },
          "ref": "IFRS 18:88–95"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "OCI قابل وغير قابل لإعادة التصنيف",
            "en": "Reclassifiable and non-reclassifiable OCI"
          },
          "prompt": {
            "ar": "ربح بعد الضريبة 220,000 ريال. OCI بعد الضريبة: فائض تقييم IAS16 25,000، خسارة اكتوارية IAS19 6,000، مكسب أسهم IFRS9 FVOCI 8,000؛ مكسب أدوات دين FVOCI 12,000، خسارة فعالة لتحوط تدفق نقدي 4,000 (تخص تدفقات مستقبلية تؤثر في الربح)، الأرقام لا تتضمن تسويات إعادة تصنيف حالية. حقوق ملكية افتتاحية 800,000 وتوزيعات نقدية 50,000 ولا معاملات أخرى. اعرض OCI والإجمالي والتسوية، لا قيود.",
            "en": "After-tax profit SAR 220,000. OCI after tax: IAS16 revaluation surplus 25,000, IAS19 actuarial loss 6,000, IFRS9 FVOCI equity gain 8,000; FVOCI debt gain 12,000, effective cash-flow hedge loss 4,000 (future cash flows affect P/L). No current reclassification adjustments. Opening equity 800,000, cash dividends 50,000, no other matters. Present OCI, TCI and reconciliation only."
          },
          "calculation": [
            {
              "math": "25,000 − 6,000 + 8,000 = 27,000"
            },
            {
              "math": "12,000 − 4,000 = 8,000"
            },
            {
              "math": "27,000 + 8,000 = 35,000"
            },
            {
              "math": "220,000 + 35,000 = 255,000"
            },
            {
              "math": "800,000 + 255,000 − 50,000 = 1,005,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 18:86–95,107; IAS 16; IAS 19; IFRS 9"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد مكان الربح أو OCI بالمعيار المعني.",
          "en": "Identify P/L or OCI from underlying standard."
        },
        {
          "ar": "احسب الإجمالي الشامل وصالح التغير في حقوق الملكية.",
          "en": "Calculate TCI and reconcile changes in equity."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يميز العرض OCI الذي قد يعاد تصنيفه للربح والذي لا يعاد؛ المعالجة تحددها المعايير الأصلية لا IFRS18 وحده.",
          "en": "Separate potentially reclassifiable OCI from non-reclassifiable OCI; underlying standards determine treatment, not IFRS18 alone."
        },
        "trap": {
          "ar": "لا تفترض أن كل OCI يعاد تصنيفه أو أنه كله غير قابل لإعادة التصنيف.",
          "en": "Do not assume all OCI is or is not recyclable."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "OCI لن يعاد تصنيفه",
              "en": "Never-reclassified OCI"
            },
            {
              "ar": "OCI قد يعاد تصنيفه",
              "en": "Potentially reclassified OCI"
            },
            {
              "ar": "إجمالي OCI",
              "en": "Total OCI"
            },
            {
              "ar": "الإجمالي الشامل",
              "en": "Total comprehensive income"
            },
            {
              "ar": "حقوق الإقفال",
              "en": "Closing equity"
            }
          ],
          "why": {
            "ar": "فائض التقييم وإعادة قياس المعاش وأسهم FVOCI لا تُعاد للربح. الدين FVOCI وتحوط التدفق المحدد قد يعادان عند تحقق الشروط؛ الأثر الصافي 35,000. التوزيع يخفض الحقوق وليس الربح. الإفصاح الضريبي لكل بند والإسناد للملاك/NCI إن انطبق أيضًا مطلوب.",
            "en": "Revaluation, pension remeasurement, FVOCI equity not recycled. Debt FVOCI and specified hedge may reclassify when conditions occur; net OCI 35,000. Dividend reduces equity not profit. Disclose per-item tax and owners/NCI attribution as applicable."
          }
        }
      ],
      "exam": {
        "ar": "صنف البنود وفق الوقائع، واعرض الإجماليات أو الإفصاح المطلوب؛ لا تخترع قيدًا لمجرد تغيير العرض.",
        "en": "Classify items on facts and present required subtotals/disclosure; do not invent ledger entries for presentation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs18-financial-position-notes",
      "title": {
        "ar": "المركز المالي والإيضاحات",
        "en": "Financial position and notes"
      },
      "summary": {
        "ar": "يستخدم عرض متداول وغير متداول عادة، ما لم يكن عرض السيولة أكثر فائدة؛ الإيضاحات تكمل الملخص ولا تخفي البنود الجوهرية.",
        "en": "Normally classify current/non-current unless liquidity presentation more useful; notes supplement summary without obscuring material items."
      },
      "rules": [
        {
          "title": {
            "ar": "الأصول المتداولة",
            "en": "Current assets"
          },
          "detail": {
            "ar": "تُصنف متداولة عند توقع تحققها أو بيعها أو استهلاكها في الدورة العادية، أو الاحتفاظ للمتاجرة، أو تحققها خلال 12 شهرًا، أو نقد/معادل غير مقيد لمدة 12 شهرًا على الأقل. غيرها غير متداول.",
            "en": "Current if expected realised/sold/consumed in normal cycle, held for trading, expected realised within 12 months, or cash/equivalent not restricted for at least 12 months; others non-current."
          },
          "ref": "IFRS 18:96–100"
        },
        {
          "title": {
            "ar": "الالتزامات المتداولة",
            "en": "Current liabilities"
          },
          "detail": {
            "ar": "متداولة إذا تسوى في الدورة العادية أو للمتاجرة أو تستحق خلال 12 شهرًا أو ليس للمنشأة حق في نهاية التقرير لتأجيل التسوية 12 شهرًا على الأقل؛ النية وحدها لا تغير الحق. التزامات الضرائب المؤجلة وأصولها ليست متداولة.",
            "en": "Current if settled in normal cycle, trading, due within 12 months or no right at reporting date to defer for at least 12 months; intention alone does not alter right. Deferred tax assets/liabilities not current."
          },
          "ref": "IFRS 18:98,101–102,B99–B108"
        },
        {
          "title": {
            "ar": "الإيضاحات",
            "en": "Notes"
          },
          "detail": {
            "ar": "أدرج معلومات أساس الإعداد والسياسات الجوهرية والإفصاحات المطلوبة وغير المعروضة في مكان آخر، والمعلومات الجوهرية اللازمة للفهم؛ ترتيب منهجي وروابط مرجعية للقوائم الأساسية.",
            "en": "Include basis/material accounting policy information, required disclosures not otherwise presented and other material information needed for understanding; systematic ordering/cross references to primary statements."
          },
          "ref": "IFRS 18:113–117; IAS 8"
        }
      ],
      "flow": [
        {
          "ar": "افحص دورة التشغيل والتوقيت والحق عند التقرير.",
          "en": "Check operating cycle, timing and reporting-date right."
        },
        {
          "ar": "صنف المتداول وغير المتداول مع الضريبة المؤجلة منفصلة.",
          "en": "Classify current/noncurrent including separate deferred tax rule."
        },
        {
          "ar": "صالح صافي الأصول وربط الإيضاحات.",
          "en": "Reconcile net assets and link notes."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مخزون ضمن دورة 18 شهرًا",
            "en": "Inventory in 18-month normal cycle"
          },
          "treatment": {
            "ar": "متداول رغم بعد 12 شهرًا.",
            "en": "Current despite >12 months."
          },
          "ref": "IFRS 18:99"
        },
        {
          "item": {
            "ar": "ضريبة مؤجلة تنعكس قريبًا",
            "en": "Near-term reversing deferred tax"
          },
          "treatment": {
            "ar": "غير متداولة.",
            "en": "Non-current."
          },
          "ref": "IFRS 18:98"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تصنيف المركز المالي",
            "en": "Classification of financial position"
          },
          "prompt": {
            "ar": "منشأة دورة تشغيلها المعتادة 18 شهرًا: مخزون 90,000 ريال سيباع خلال 16 شهرًا؛ ذمم عملاء 40,000 خلال الدورة؛ نقد حر 25,000؛ نقد مقيد قانونًا للتسوية بعد 24 شهرًا 15,000؛ آلات 210,000؛ أصل ضريبة مؤجلة 8,000 سيعكس خلال 6 أشهر. دائنون تجاريون 60,000 في الدورة 15 شهرًا؛ قرض 120,000 منه 20,000 يستحق خلال 10 أشهر والباقي للمنشأة حق تأجيله 24 شهرًا عند التقرير، رغم نية السداد السريع؛ التزام ضريبة مؤجلة 10,000. لا حق في مقاصة الضريبة المؤجلة وفق الوقائع. كل الأرصدة مثبتة، صنفها واحسب صافي الأصول.",
            "en": "Normal operating cycle 18 months: inventory SAR 90,000 sold in 16 months; trade receivables 40,000 in cycle; free cash 25,000; cash legally restricted 15,000 for settlement after 24 months; PPE 210,000; DTA 8,000 reversing in six months. Trade payables 60,000 in cycle 15 months; loan120,000 of which20,000 due in ten months, remaining right at reporting to defer 24 months despite intent to pay quickly; DTL10,000. No deferred-tax offset right on facts. All booked; classify and calculate net assets."
          },
          "calculation": [
            {
              "math": "90,000 + 40,000 + 25,000 = 155,000"
            },
            {
              "math": "15,000 + 210,000 + 8,000 = 233,000"
            },
            {
              "math": "60,000 + 20,000 = 80,000"
            },
            {
              "math": "100,000 + 10,000 = 110,000"
            },
            {
              "math": "155,000 + 233,000 − 80,000 − 110,000 = 198,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 18:96–102"
        }
      ],
      "takeaways": [
        {
          "ar": "افحص دورة التشغيل والتوقيت والحق عند التقرير.",
          "en": "Check operating cycle, timing and reporting-date right."
        },
        {
          "ar": "صالح صافي الأصول وربط الإيضاحات.",
          "en": "Reconcile net assets and link notes."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يستخدم عرض متداول وغير متداول عادة، ما لم يكن عرض السيولة أكثر فائدة؛ الإيضاحات تكمل الملخص ولا تخفي البنود الجوهرية.",
          "en": "Normally classify current/non-current unless liquidity presentation more useful; notes supplement summary without obscuring material items."
        },
        "trap": {
          "ar": "لا تجعل 12 شهرًا الاختبار الوحيد ولا تعرض الضريبة المؤجلة كمتداولة.",
          "en": "Do not make 12 months the sole test or present deferred tax as current."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأصول المتداولة",
              "en": "Current assets"
            },
            {
              "ar": "غير المتداولة",
              "en": "Non-current assets"
            },
            {
              "ar": "المتداولة خصوم",
              "en": "Current liabilities"
            },
            {
              "ar": "غير المتداولة خصوم",
              "en": "Non-current liabilities"
            },
            {
              "ar": "صافي الأصول",
              "en": "Net assets"
            }
          ],
          "why": {
            "ar": "دورة 18 شهرًا تفسر تداول المخزون والدائنين رغم 12 شهرًا؛ القرض حسب الحق عند التقرير لا النية؛ النقد المقيد غير متداول، والضريبة المؤجلة غير متداولة حتى لو انعكست قريبًا. لا قيد؛ تقسيم عرض.",
            "en": "18-month cycle explains current inventory/payables despite 12 months; loan follows reporting-date right not intent; restricted cash non-current, deferred tax non-current even near reversal. Presentation only."
          }
        }
      ],
      "exam": {
        "ar": "صنف البنود وفق الوقائع، واعرض الإجماليات أو الإفصاح المطلوب؛ لا تخترع قيدًا لمجرد تغيير العرض.",
        "en": "Classify items on facts and present required subtotals/disclosure; do not invent ledger entries for presentation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs18-mpm-supplemental",
      "title": {
        "ar": "إثراء خارج امتحان DipIFR: مقاييس الأداء المحددة إداريًا",
        "en": "Supplemental/outside DipIFR: management-defined performance measures"
      },
      "summary": {
        "ar": "إثراء فقط: ACCA تستبعد MPM من امتحان DipIFR الحالي، رغم أنها من متطلبات IFRS18؛ لا تخلطها مع الإجماليات المحددة.",
        "en": "Supplemental only: ACCA excludes MPMs from current DipIFR exam despite IFRS18 requirements; distinguish them from defined subtotals."
      },
      "rules": [
        {
          "title": {
            "ar": "تعريف MPM",
            "en": "MPM definition"
          },
          "detail": {
            "ar": "إجمالي فرعي للدخل والمصروف يستخدم في اتصالات عامة خارج القوائم، يعبر عن وجهة نظر الإدارة لأداء المنشأة ككل، وليس إجماليًا مدرجًا أو مطلوبًا تحديدًا في معايير IFRS. تستثنى الاتصالات الشفهية ونصوصها ومنشورات التواصل الاجتماعي.",
            "en": "Income/expense subtotal in public communications outside statements, conveying management view of entity-wide performance, not listed or specifically required in IFRSs. Oral communications/transcripts and social media posts excluded."
          },
          "ref": "IFRS 18:117–120"
        },
        {
          "title": {
            "ar": "الإيضاح الموحد",
            "en": "Single note"
          },
          "detail": {
            "ar": "افصح عن كل MPM في إيضاح واحد، مع بيان أنه رؤية الإدارة وقد لا يقارن بمقاييس مماثلة، وطريقة الحساب والسبب، ومصالحة أقرب إجمالي IFRS وأثر ضريبة الدخل وNCI لكل بند مصالحة.",
            "en": "Disclose all MPMs in one note, explaining management view and potential non-comparability, calculation/usefulness, reconciliation to closest IFRS subtotal and income-tax/NCI effects per reconciling item."
          },
          "ref": "IFRS 18:121–125"
        },
        {
          "title": {
            "ar": "التغيرات",
            "en": "Changes"
          },
          "detail": {
            "ar": "افصح عن تغير تعريف المقياس أو حسابه أو إضافته أو وقفه وسبب وأثر التغير، ومعلومات المقارنة المعاد بيانها عند الطلب إلا إذا تعذر التطبيق عمليًا. ليس مقياسًا قياسيًا لمجرد تسميته.",
            "en": "Disclose changed definition/calculation, new/discontinued MPM, reasons/effects and restated comparatives where required unless impracticable. Label alone does not make measure standardised."
          },
          "ref": "IFRS 18:126–127; ACCA technical article (MPM excluded)"
        }
      ],
      "flow": [
        {
          "ar": "إثراء: تحقق من تعريف MPM والاتصال العام.",
          "en": "Supplemental: test MPM definition and public communication."
        },
        {
          "ar": "صالح أقرب إجمالي IFRS مع آثار الضريبة وNCI.",
          "en": "Reconcile closest IFRS subtotal with tax/NCI effects."
        },
        {
          "ar": "اعرض في إيضاح واحد وبيّن عدم قابلية المقارنة.",
          "en": "Present single note and explain non-comparability."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الربح التشغيلي المحدد",
            "en": "Defined operating profit"
          },
          "treatment": {
            "ar": "ليس MPM وهو مطلوب معياريًا.",
            "en": "Not MPM; standard required."
          },
          "ref": "IFRS 18:69,117"
        },
        {
          "item": {
            "ar": "الربح التشغيلي المعدل المؤهل",
            "en": "Eligible adjusted operating profit"
          },
          "treatment": {
            "ar": "إيضاح MPM؛ خارج الامتحان الحالي.",
            "en": "MPM note; outside current exam."
          },
          "ref": "IFRS 18:117–127"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إثراء: ربح تشغيلي معدل",
            "en": "Supplemental: adjusted operating profit"
          },
          "prompt": {
            "ar": "شركة تعلن في تقرير عام خارج القوائم «ربح تشغيل معدل» يعبر عن منظور الإدارة للأداء الكلي، ليس إجمالي IFRS محددًا، الربح التشغيلي IFRS18 250,000 ريال. تستبعد خسارة إعادة هيكلة 30,000 ومكسب بيع أصل تشغيل 5,000؛ أثر ضريبي قابل للخصم/خاضع بالمعدل 20% لكل بند ولا NCI. اعرض مصالحة المقياس في الإيضاح، بلا قيد. هذا خارج امتحان DipIFR الحالي.",
            "en": "Company publicly reports ‘adjusted operating profit’ outside financial statements as entity-wide management view, not an IFRS-listed subtotal. IFRS18 operating profit SAR 250,000. It excludes restructuring loss 30,000 and operating-asset disposal gain 5,000; deductible/taxable at 20% each, no NCI. Show MPM note reconciliation only. Outside current DipIFR exam."
          },
          "calculation": [
            {
              "math": "250,000 + 30,000 − 5,000 = 275,000"
            },
            {
              "math": "30,000 × 20% = 6,000 expense increase"
            },
            {
              "math": "5,000 × 20% = 1,000 expense decrease"
            },
            {
              "math": "0 per item"
            }
          ],
          "journals": [],
          "ref": "IFRS 18:117–127; ACCA IFRS18 DipIFR technical article"
        }
      ],
      "takeaways": [
        {
          "ar": "إثراء: تحقق من تعريف MPM والاتصال العام.",
          "en": "Supplemental: test MPM definition and public communication."
        },
        {
          "ar": "اعرض في إيضاح واحد وبيّن عدم قابلية المقارنة.",
          "en": "Present single note and explain non-comparability."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "إثراء فقط: ACCA تستبعد MPM من امتحان DipIFR الحالي، رغم أنها من متطلبات IFRS18؛ لا تخلطها مع الإجماليات المحددة.",
          "en": "Supplemental only: ACCA excludes MPMs from current DipIFR exam despite IFRS18 requirements; distinguish them from defined subtotals."
        },
        "trap": {
          "ar": "لا تحفظ MPM كأولوية امتحانية لـDipIFR الحالي؛ ولا تستبدل به الربح التشغيلي المحدد.",
          "en": "Do not prioritise MPM as current DipIFR exam content or substitute for defined operating profit."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الإجمالي المعدل",
              "en": "Adjusted subtotal"
            },
            {
              "ar": "أثر ضريبي لإضافة الخسارة",
              "en": "Tax effect of loss add-back"
            },
            {
              "ar": "أثر ضريبي لاستبعاد المكسب",
              "en": "Tax effect of gain exclusion"
            },
            {
              "ar": "أثر NCI",
              "en": "NCI effect"
            }
          ],
          "why": {
            "ar": "مصالحـة 250,000 إلى 275,000 مع كل تعديل وآثار الضريبة وNCI لكل منها. اشرح الحساب ودوافع الإدارة وعدم المقارنة المضمونة. لا تعرض 275,000 بدل الإجمالي المعياري، ولا قيد. إثراء لا سؤال في نطاق الامتحان الحالي.",
            "en": "Reconcile 250,000 to 275,000 with each item and corresponding tax/NCI effects. Explain calculation, management usefulness and non-comparability. Do not replace IFRS subtotal with 275,000, no journal. Supplemental, not current exam requirement."
          }
        }
      ],
      "exam": {
        "ar": "هذا الموضوع خارج نطاق DipIFR الحالي: اقرأه إثراءً فقط.",
        "en": "Outside current DipIFR exam scope: supplemental reading only."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs18-transition-ias7",
      "title": {
        "ar": "التطبيق الأول وأثر IAS7 وIAS8",
        "en": "First application and IAS7/IAS8 effects"
      },
      "summary": {
        "ar": "IFRS18 يطبق بأثر رجعي وفق IAS8 المعدل مع مصالحات مقارنة محددة، ويعدل تصنيف النقد في IAS7 ونقطة بدء الطريقة غير المباشرة.",
        "en": "Apply IFRS18 retrospectively under amended IAS8 with specified comparative reconciliations, changes to IAS7 cash classification and indirect-method starting point."
      },
      "rules": [
        {
          "title": {
            "ar": "التطبيق والانتقال",
            "en": "Effective date and transition"
          },
          "detail": {
            "ar": "من 1 يناير 2027 للفترات السنوية مع جواز التبكير والإفصاح عنه. تطبيق بأثر رجعي وفق IAS8، ومصالحة لكل بند في الربح أو الخسارة للمقارنة السابقة مباشرة بين المبلغ المعاد العرض وفق IFRS18 والمبلغ السابق وفق IAS1.",
            "en": "Annual periods from 1 January 2027 with earlier application and disclosure. Retrospective under IAS8; reconcile each P/L line for immediately preceding comparative between restated IFRS18 and previous IAS1 amounts."
          },
          "ref": "IFRS 18:C1–C3"
        },
        {
          "title": {
            "ar": "IAS7: الطريقة غير المباشرة",
            "en": "IAS7 indirect method"
          },
          "detail": {
            "ar": "يبدأ حساب تدفق التشغيل بالطريقة غير المباشرة من الربح التشغيلي المحدد في IFRS18؛ يعدل للعناصر غير النقدية ورأس المال العامل وغيرها وفق IAS7. فئات التدفقات ليست نفس فئات الربح.",
            "en": "Indirect cash flow starts from IFRS18 operating profit; adjust non-cash, working capital and other items under IAS7. Cash-flow categories are not same as P/L categories."
          },
          "ref": "IAS 7:18(b),20 (as amended by IFRS 18)"
        },
        {
          "title": {
            "ar": "فوائد وتوزيعات نقدية",
            "en": "Cash interest and dividends"
          },
          "detail": {
            "ar": "التوزيعات المدفوعة تمويل لجميع المنشآت؛ لمن لا نشاط رئيسي محدد للاستثمار أو تمويل العملاء، فائدة مدفوعة تمويل وفائدة وتوزيعات مقبوضة استثمار. للمنشآت ذات النشاط المحدد قواعد وأحكام مستقلة وفق تصنيفات الربح أو الخسارة؛ لا تعمم القاعدة العادية.",
            "en": "Dividends paid financing for all entities; for entities without specified investing/customer-financing main activity, interest paid financing, interest/dividends received investing. Specified-main-business entities follow separate requirements linked to P/L classification; do not generalise ordinary rule."
          },
          "ref": "IAS 7:31–34D (as amended by IFRS 18)"
        }
      ],
      "flow": [
        {
          "ar": "حدد تاريخ التطبيق الأول والمقارنات المطلوب إعادة عرضها.",
          "en": "Identify first application and comparatives to restate."
        },
        {
          "ar": "صالح بنود الربح السابقة والجديدة دون تغيير القياس.",
          "en": "Reconcile old/new P/L items without changing measurement."
        },
        {
          "ar": "راجع نقطة بدء وتبويب التدفق وفق IAS7 المعدل.",
          "en": "Check starting point and cash categories under amended IAS7."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "قبل 2027 لا تطبيق مبكر",
            "en": "Before 2027 absent early adoption"
          },
          "treatment": {
            "ar": "IAS1 السابقة للمقارنة.",
            "en": "Previous IAS1 basis for comparison."
          },
          "ref": "IFRS 18:C1"
        },
        {
          "item": {
            "ar": "أول تطبيق 2027",
            "en": "2027 first application"
          },
          "treatment": {
            "ar": "مصالحة مقارنة 2026 لكل بند ربح.",
            "en": "2026 P/L line-by-line reconciliation."
          },
          "ref": "IFRS 18:C2–C3"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مصالحة مقارنة IFRS18",
            "en": "Comparative transition reconciliation"
          },
          "prompt": {
            "ar": "شركة صناعية بلا نشاط استثمار/تمويل عملاء رئيسي تطبق IFRS18 لأول مرة في 2027. مقارنة 2026 سابقًا IAS1: ربح تشغيل 300,000 ريال تشمل فائدة نقد 15,000 وحصة زميلة 20,000، وفائدة قرض 35,000 مصنفة بعد التشغيل، ضريبة 53,000، صافي الربح 212,000. لا بنود أخرى أو تغير قياس. أعد مقتطف مصالحة وتصنيف جديد.",
            "en": "Manufacturer no specified investing/customer-finance main business first applies IFRS18 in 2027. 2026 prior IAS1 comparative: operating profit SAR 300,000 includes cash interest 15,000 and associate share 20,000; loan interest 35,000 below operating, tax 53,000, profit 212,000. No other items or measurement changes. Draft reconciliation extract and new classification."
          },
          "calculation": [
            {
              "math": "15,000 + 20,000 = 35,000"
            },
            {
              "math": "300,000 − 35,000 = 265,000"
            },
            {
              "math": "265,000 + 35,000 = 300,000"
            },
            {
              "math": "300,000 − 35,000 = 265,000"
            },
            {
              "math": "265,000 − 53,000 = 212,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 18:C1–C3,47–69"
        },
        {
          "title": {
            "ar": "أثر IAS7 لشركة عادية (إثراء مرتبط)",
            "en": "IAS7 impact for ordinary company (related context)"
          },
          "prompt": {
            "ar": "شركة صناعية ليست استثمارات/تمويل عملاء نشاطًا رئيسيًا. ربح تشغيلي 200,000 ريال بعد إهلاك 40,000، زيادة مخزون 15,000 وزيادة ذمم مدينة 10,000 وزيادة دائنين 5,000؛ ضريبة دخل نقدية تشغيلية 30,000، فائدة مدفوعة 20,000، فائدة مقبوضة 4,000، توزيعات مقبوضة 3,000، توزيعات مدفوعة 25,000. شراء PPE نقدًا 50,000. لا بنود أخرى، لا تغيرات غير نقدية لرأس المال العامل. صنف واحسب التدفقات تحت IAS7 المعدل دون قيد.",
            "en": "Manufacturer no investing/customer-financing main activity. Operating profit SAR 200,000 after depreciation 40,000; inventory increase 15,000, receivables increase 10,000, payables increase 5,000; cash income tax operating 30,000, interest paid 20,000, interest received 4,000, dividends received 3,000, dividends paid 25,000. PPE cash purchase 50,000. No other items/noncash WC changes. Classify and calculate amended IAS7 cash flows without journal."
          },
          "calculation": [
            {
              "math": "200,000 + 40,000 − 15,000 − 10,000 + 5,000 = 220,000"
            },
            {
              "math": "220,000 − 30,000 = 190,000"
            },
            {
              "math": "4,000 + 3,000 − 50,000 = −43,000"
            },
            {
              "math": "−20,000 − 25,000 = −45,000"
            },
            {
              "math": "190,000 − 43,000 − 45,000 = 102,000"
            }
          ],
          "journals": [],
          "ref": "IAS 7:18–20,31–34D (IFRS18 amendments)"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد تاريخ التطبيق الأول والمقارنات المطلوب إعادة عرضها.",
          "en": "Identify first application and comparatives to restate."
        },
        {
          "ar": "راجع نقطة بدء وتبويب التدفق وفق IAS7 المعدل.",
          "en": "Check starting point and cash categories under amended IAS7."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "IFRS18 يطبق بأثر رجعي وفق IAS8 المعدل مع مصالحات مقارنة محددة، ويعدل تصنيف النقد في IAS7 ونقطة بدء الطريقة غير المباشرة.",
          "en": "Apply IFRS18 retrospectively under amended IAS8 with specified comparative reconciliations, changes to IAS7 cash classification and indirect-method starting point."
        },
        "trap": {
          "ar": "لا تعتبر التطبيق الأول تغييرًا في إجمالي الربح ولا تخلط فئات التدفق بالربح.",
          "en": "Do not treat transition as total-profit change or equate cash-flow and P/L categories."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "تحويل الاستثمار",
              "en": "Move to investing"
            },
            {
              "ar": "تشغيل IFRS18",
              "en": "IFRS18 operating profit"
            },
            {
              "ar": "قبل التمويل والضريبة",
              "en": "Before financing and income taxes"
            },
            {
              "ar": "قبل الضريبة",
              "en": "Before tax"
            },
            {
              "ar": "الربح",
              "en": "Profit"
            }
          ],
          "why": {
            "ar": "المقارنة تعاد عرضها؛ إجمالي الربح 212,000 ثابت. جدول C3 يبين كل بند بين المبلغ السابق والمعاد عرضُه، لا يكتفي بالربح التشغيلي؛ هنا مقتطف البنود المتأثرة والمعطاة. لا قيد قياس.",
            "en": "Comparative restated; total profit 212,000 unchanged. C3 table reconciles each line prior/restated, not only operating profit; extract covers affected/provided lines. No measurement journal."
          }
        },
        {
          "steps": [
            {
              "ar": "قبل الضريبة النقدية",
              "en": "Before cash tax"
            },
            {
              "ar": "صافي تشغيل",
              "en": "Net operating flows"
            },
            {
              "ar": "صافي استثمار",
              "en": "Net investing flows"
            },
            {
              "ar": "صافي تمويل",
              "en": "Net financing flows"
            },
            {
              "ar": "صافي التغير",
              "en": "Net cash change"
            }
          ],
          "why": {
            "ar": "الطريقة غير المباشرة تبدأ 200,000 تشغيل لا الربح الصافي. الفوائد المدفوعة والتوزيعات المدفوعة تمويل، المقبوضة استثمار في الوقائع. هذه صلة تطبيقية للتعديل وليست قيدًا أو تعميمًا على المنشآت ذات النشاط المحدد. إعداد التدفقات الكامل خارج قائمة موضوعات DipIFR المقصودة هنا؛ المثال إثرائي لرابط IAS7.",
            "en": "Indirect starts with operating profit 200,000, not net profit. Interest/dividends paid financing, received investing on facts. Related amendment illustration, not a journal or generalisation to specified-main-business entities. Full cash-flow preparation is outside DipIFR topics intended here; this example supplements IAS7 context."
          }
        }
      ],
      "exam": {
        "ar": "صنف البنود وفق الوقائع، واعرض الإجماليات أو الإفصاح المطلوب؛ لا تخترع قيدًا لمجرد تغيير العرض.",
        "en": "Classify items on facts and present required subtotals/disclosure; do not invent ledger entries for presentation."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
