import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual legacy IAS 1 cases: pre-IFRS18 periods only without early adoption. Current ACCA Dec26–Jun27 uses IFRS18 and revised IAS8; supplementary historical reference. */
export const ias1Topics = [
  {
    "sheet": {
      "id": "ias1-scope-transition",
      "title": {
        "ar": "النطاق والتاريخ الانتقالي",
        "en": "Scope and transition dates"
      },
      "summary": {
        "ar": "IAS 1 مرجع للفترات السابقة فقط عندما لم يطبق IFRS 18 مبكرا.",
        "en": "IAS 1 is a legacy reference for earlier periods when IFRS 18 was not early adopted."
      },
      "rules": [
        {
          "title": {
            "ar": "تاريخ التطبيق",
            "en": "Effective date"
          },
          "detail": {
            "ar": "IFRS 18 إلزامي للفترات السنوية التي تبدأ في 1 يناير 2027 أو بعده، ويجوز التطبيق المبكر.",
            "en": "IFRS 18 is mandatory for annual periods beginning on or after 1 January 2027; early application is permitted."
          },
          "ref": "IFRS 18:C1"
        },
        {
          "title": {
            "ar": "النطاق القديم",
            "en": "Legacy scope"
          },
          "detail": {
            "ar": "IAS 1 ينظم العرض العام ولا يحدد قياس المخزون أو الأدوات أو الإيراد.",
            "en": "IAS 1 governs general presentation, not inventory, instrument or revenue measurement."
          },
          "ref": "IAS 1:2–4"
        },
        {
          "title": {
            "ar": "نطاق الاختبار",
            "en": "Exam scope"
          },
          "detail": {
            "ar": "لجلسات DipIFR ديسمبر 2026 ويونيو 2027 راجع IFRS 18؛ هذا المرجع تاريخي تكميلي.",
            "en": "For DipIFR Dec 2026 and Jun 2027 use IFRS 18; this is supplementary historical reference."
          },
          "ref": "ACCA Dec 2026–Jun 2027 examinable documents"
        }
      ],
      "flow": [
        {
          "ar": "حدد بداية السنة.",
          "en": "Identify year start."
        },
        {
          "ar": "تحقق من التطبيق المبكر.",
          "en": "Check early adoption."
        },
        {
          "ar": "فرّق نطاق الاختبار عن التطبيق الفعلي.",
          "en": "Separate exam scope from actual application."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تاريخ التطبيق",
            "en": "Effective date"
          },
          "treatment": {
            "ar": "IFRS 18 إلزامي للفترات السنوية التي تبدأ في 1 يناير 2027 أو بعده، ويجوز التطبيق المبكر.",
            "en": "IFRS 18 is mandatory for annual periods beginning on or after 1 January 2027; early application is permitted."
          },
          "ref": "IFRS 18:C1"
        },
        {
          "item": {
            "ar": "النطاق القديم",
            "en": "Legacy scope"
          },
          "treatment": {
            "ar": "IAS 1 ينظم العرض العام ولا يحدد قياس المخزون أو الأدوات أو الإيراد.",
            "en": "IAS 1 governs general presentation, not inventory, instrument or revenue measurement."
          },
          "ref": "IAS 1:2–4"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "بداية الفترة لا نهايتها",
            "en": "Period start, not end"
          },
          "prompt": {
            "ar": "شركة سنتها من 1 يوليو 2026 إلى 30 يونيو 2027 ولم تطبق IFRS 18 مبكرا. حدد المعيار في تلك السنة والسنة التالية.",
            "en": "Entity reports from 1 July 2026 to 30 June 2027 and has not adopted IFRS 18 early. Identify standards for that year and the next."
          },
          "calculation": [
            {
              "math": "1 Jul 2026 < 1 Jan 2027 → IAS 1"
            },
            {
              "math": "1 Jul 2027 ≥ 1 Jan 2027 → IFRS 18"
            }
          ],
          "journals": [],
          "ref": "IFRS 18:C1"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد بداية السنة.",
          "en": "Identify year start."
        },
        {
          "ar": "فرّق نطاق الاختبار عن التطبيق الفعلي.",
          "en": "Separate exam scope from actual application."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "IAS 1 مرجع للفترات السابقة فقط عندما لم يطبق IFRS 18 مبكرا.",
          "en": "IAS 1 is a legacy reference for earlier periods when IFRS 18 was not early adopted."
        },
        "trap": {
          "ar": "لا تختار IAS1 في الاختبار الحالي لمجرد أن المثال مؤرخ 2026.",
          "en": "Do not choose IAS1 in the current exam merely because a scenario is dated 2026."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "بداية الفترة الأولى قبل التاريخ الإلزامي.",
              "en": "First period starts before mandatory date."
            },
            {
              "ar": "بداية الفترة التالية بعد التاريخ الإلزامي.",
              "en": "Next period starts after mandatory date."
            }
          ],
          "why": {
            "ar": "تاريخ البدء يحسم التطبيق الفعلي، بينما نطاق الاختبار تحدده قائمة ACCA، لا تاريخ نهاية الفترة وحده.",
            "en": "The start date determines actual application; ACCA scope is determined separately, not solely by the reporting end date."
          }
        }
      ],
      "exam": {
        "ar": "مرجع تاريخي تكميلي: حدد بداية السنة. تحقق من التطبيق المبكر. فرّق نطاق الاختبار عن التطبيق الفعلي. في DipIFR الحالي استخدم IFRS18 وIAS8 المعدل حسب نطاق ACCA.",
        "en": "Legacy supplementary reference: Identify year start. Check early adoption. Separate exam scope from actual application. For current DipIFR use IFRS18 and revised IAS8 per ACCA scope."
      }
    }
  },
  {
    "sheet": {
      "id": "ias1-complete-set",
      "title": {
        "ar": "مجموعة القوائم الكاملة",
        "en": "Complete set of financial statements"
      },
      "summary": {
        "ar": "في العرض القديم، اربط المركز والنتائج والتدفقات وحقوق الملكية والإيضاحات.",
        "en": "Under legacy presentation link position, performance, cash flows, equity and notes."
      },
      "rules": [
        {
          "title": {
            "ar": "القوائم",
            "en": "Statements"
          },
          "detail": {
            "ar": "تتكون المجموعة من المركز المالي والربح والدخل الشامل وتغيرات حقوق الملكية والتدفقات والإيضاحات والمقارنات.",
            "en": "A set includes financial position, profit and comprehensive income, equity changes, cash flows, notes and comparatives."
          },
          "ref": "IAS 1:10–11"
        },
        {
          "title": {
            "ar": "الربط",
            "en": "Linkage"
          },
          "detail": {
            "ar": "يطابق صافي النقد الختامي قائمة المركز، ويطابق إجمالي حقوق الملكية قائمة التغيرات.",
            "en": "Closing cash ties to financial position; total equity ties to the equity statement."
          },
          "ref": "IAS 1:10,106; IAS 7:45"
        },
        {
          "title": {
            "ar": "التواتر",
            "en": "Frequency"
          },
          "detail": {
            "ar": "تعرض مجموعة كاملة على الأقل سنويا مع تفسير الفترات المختلفة عند تغيير تاريخ التقرير.",
            "en": "A complete set is presented at least annually, explaining differing periods where reporting date changes."
          },
          "ref": "IAS 1:36"
        }
      ],
      "flow": [
        {
          "ar": "حدد القوائم المطلوبة.",
          "en": "Identify required statements."
        },
        {
          "ar": "طابق النقد والحقوق.",
          "en": "Reconcile cash and equity."
        },
        {
          "ar": "اربط الإيضاحات بالمقارنات.",
          "en": "Link notes and comparatives."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "القوائم",
            "en": "Statements"
          },
          "treatment": {
            "ar": "تتكون المجموعة من المركز المالي والربح والدخل الشامل وتغيرات حقوق الملكية والتدفقات والإيضاحات والمقارنات.",
            "en": "A set includes financial position, profit and comprehensive income, equity changes, cash flows, notes and comparatives."
          },
          "ref": "IAS 1:10–11"
        },
        {
          "item": {
            "ar": "الربط",
            "en": "Linkage"
          },
          "treatment": {
            "ar": "يطابق صافي النقد الختامي قائمة المركز، ويطابق إجمالي حقوق الملكية قائمة التغيرات.",
            "en": "Closing cash ties to financial position; total equity ties to the equity statement."
          },
          "ref": "IAS 1:10,106; IAS 7:45"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مطابقة القوائم",
            "en": "Cross-statement reconciliation"
          },
          "prompt": {
            "ar": "في سنة 2026 دون تطبيق مبكر: أصول 900,000، التزامات 340,000. حقوق افتتاحية 500,000، ربح 80,000، توزيعات 20,000، لا OCI. النقد الافتتاحي 50,000 وصافي تدفقات 30,000. طابق الإغلاقات.",
            "en": "In 2026 without early adoption: assets 900,000, liabilities 340,000. Opening equity 500,000, profit 80,000, dividends 20,000, no OCI. Opening cash 50,000 and net cash flows 30,000. Reconcile closing amounts."
          },
          "calculation": [
            {
              "math": "900,000 - 340,000 = 560,000"
            },
            {
              "math": "500,000 + 80,000 - 20,000 = 560,000"
            },
            {
              "math": "50,000 + 30,000 = 80,000"
            }
          ],
          "journals": [],
          "ref": "IAS 1:10,106; IAS 7:45"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد القوائم المطلوبة.",
          "en": "Identify required statements."
        },
        {
          "ar": "اربط الإيضاحات بالمقارنات.",
          "en": "Link notes and comparatives."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "في العرض القديم، اربط المركز والنتائج والتدفقات وحقوق الملكية والإيضاحات.",
          "en": "Under legacy presentation link position, performance, cash flows, equity and notes."
        },
        "trap": {
          "ar": "لا تضع الإيضاحات بدلا من قائمة كاملة.",
          "en": "Do not substitute notes for a complete statement."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "حقوق الملكية من المركز.",
              "en": "Equity from SFP."
            },
            {
              "ar": "حقوق الملكية من الحركة.",
              "en": "Equity from movement."
            },
            {
              "ar": "نقد ختامي.",
              "en": "Closing cash."
            }
          ],
          "why": {
            "ar": "هذه مطابقة عرض وليست قيودا إضافية. يجب أن يظهر النقد ضمن إجمالي الأصول.",
            "en": "Presentation reconciliation, not additional entries. Cash must be included in total assets."
          }
        }
      ],
      "exam": {
        "ar": "مرجع تاريخي تكميلي: حدد القوائم المطلوبة. طابق النقد والحقوق. اربط الإيضاحات بالمقارنات. في DipIFR الحالي استخدم IFRS18 وIAS8 المعدل حسب نطاق ACCA.",
        "en": "Legacy supplementary reference: Identify required statements. Reconcile cash and equity. Link notes and comparatives. For current DipIFR use IFRS18 and revised IAS8 per ACCA scope."
      }
    }
  },
  {
    "sheet": {
      "id": "ias1-fair-presentation",
      "title": {
        "ar": "العرض العادل وأساس الإعداد",
        "en": "Fair presentation and preparation basis"
      },
      "summary": {
        "ar": "المبادئ القديمة انتقلت إلى IAS8 مع IFRS18.",
        "en": "Legacy preparation principles move to IAS8 upon IFRS18 adoption."
      },
      "rules": [
        {
          "title": {
            "ar": "الامتثال",
            "en": "Compliance"
          },
          "detail": {
            "ar": "لا تدع امتثالا للمعايير إن لم تلب جميع متطلباتها المنطبقة.",
            "en": "Do not claim IFRS compliance unless all applicable requirements are met."
          },
          "ref": "IAS 1:15–16; IAS 8 revised"
        },
        {
          "title": {
            "ar": "الاستمرارية",
            "en": "Going concern"
          },
          "detail": {
            "ar": "قيّم الاستمرار وأفصح عن عدم التأكد الجوهري؛ عدم وجود بديل واقعي عن التصفية يمنع أساس الاستمرارية.",
            "en": "Assess going concern and disclose material uncertainty; liquidation with no realistic alternative precludes that basis."
          },
          "ref": "IAS 1:25–26; IAS 8 revised"
        },
        {
          "title": {
            "ar": "الاستحقاق",
            "en": "Accrual"
          },
          "detail": {
            "ar": "استخدم الاستحقاق باستثناء معلومات التدفق النقدي.",
            "en": "Apply accrual except for cash-flow information."
          },
          "ref": "IAS 1:27; IAS 8 revised"
        }
      ],
      "flow": [
        {
          "ar": "اختبر أساس الإعداد.",
          "en": "Assess preparation basis."
        },
        {
          "ar": "طبق الاستحقاق والاستمرارية.",
          "en": "Apply accrual and going concern."
        },
        {
          "ar": "اشرح عدم التأكد الجوهري.",
          "en": "Explain material uncertainty."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الامتثال",
            "en": "Compliance"
          },
          "treatment": {
            "ar": "لا تدع امتثالا للمعايير إن لم تلب جميع متطلباتها المنطبقة.",
            "en": "Do not claim IFRS compliance unless all applicable requirements are met."
          },
          "ref": "IAS 1:15–16; IAS 8 revised"
        },
        {
          "item": {
            "ar": "الاستمرارية",
            "en": "Going concern"
          },
          "treatment": {
            "ar": "قيّم الاستمرار وأفصح عن عدم التأكد الجوهري؛ عدم وجود بديل واقعي عن التصفية يمنع أساس الاستمرارية.",
            "en": "Assess going concern and disclose material uncertainty; liquidation with no realistic alternative precludes that basis."
          },
          "ref": "IAS 1:25–26; IAS 8 revised"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مصروف مستحق غير مدفوع",
            "en": "Unpaid accrued expense"
          },
          "prompt": {
            "ar": "قبل تطبيق IFRS18: خدمات شهر ديسمبر 18,000، سددت في يناير، لم تسجل عند إعداد القوائم. احسب أثر ديسمبر.",
            "en": "Before adopting IFRS18: December services 18,000, paid in January, not recorded at reporting. Calculate December impact."
          },
          "calculation": [
            {
              "math": "18,000"
            },
            {
              "math": "0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف خدمات",
                "en": "Service expense"
              },
              "debit": 18000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف مستحق",
                "en": "Accrued liability"
              },
              "debit": 0,
              "credit": 18000
            }
          ],
          "ref": "IAS 1:27; accrual basis"
        },
        {
          "title": {
            "ar": "عجز سيولة",
            "en": "Funding gap"
          },
          "prompt": {
            "ar": "قبل IFRS18: في 12 شهرا بعد التقرير، توقعات نقدية متاحة 150,000 والتزامات 220,000؛ لا تمويل مؤكد، لكن توجد خطة معقولة للتفاوض. عدم التأكد جوهري. اشرح قرار الإفصاح.",
            "en": "Before IFRS18: over 12 months after reporting, projected available cash 150,000 and obligations 220,000; no committed funding, but a realistic negotiation plan exists. Uncertainty is material. Explain disclosure."
          },
          "calculation": [
            {
              "math": "220,000 - 150,000 = 70,000"
            },
            {
              "math": "70,000 shortfall → material uncertainty disclosure"
            }
          ],
          "journals": [],
          "ref": "IAS 1:25–26; IAS 8 revised"
        }
      ],
      "takeaways": [
        {
          "ar": "اختبر أساس الإعداد.",
          "en": "Assess preparation basis."
        },
        {
          "ar": "اشرح عدم التأكد الجوهري.",
          "en": "Explain material uncertainty."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المبادئ القديمة انتقلت إلى IAS8 مع IFRS18.",
          "en": "Legacy preparation principles move to IAS8 upon IFRS18 adoption."
        },
        "trap": {
          "ar": "لا تعتبر إعلان الامتثال بديلا عن المعالجة الصحيحة.",
          "en": "A compliance declaration cannot replace correct accounting."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "مصروف الفترة والالتزام.",
              "en": "Period expense and liability."
            },
            {
              "ar": "نقد مدفوع في ديسمبر.",
              "en": "Cash paid in December."
            }
          ],
          "why": {
            "ar": "الخدمة استهلكت في ديسمبر؛ القيد نتيجة الاستحقاق لا تدفق نقدي في ديسمبر.",
            "en": "Service consumed in December; accrual drives the entry, not a December cash flow."
          }
        },
        {
          "steps": [
            {
              "ar": "احسب فجوة التمويل.",
              "en": "Calculate funding gap."
            },
            {
              "ar": "حدد أثر التقييم.",
              "en": "Identify assessment effect."
            }
          ],
          "why": {
            "ar": "الاستمرارية قد تبقى مناسبة حسب التقييم الكامل؛ يجب شرح عدم التأكد والخطة. الرقم وحده لا يفرض التصفية ولا قيدا جديدا.",
            "en": "Going concern may remain appropriate after full assessment; disclose material uncertainty and plans. The number alone does not mandate liquidation or a posting."
          }
        }
      ],
      "exam": {
        "ar": "مرجع تاريخي تكميلي: اختبر أساس الإعداد. طبق الاستحقاق والاستمرارية. اشرح عدم التأكد الجوهري. في DipIFR الحالي استخدم IFRS18 وIAS8 المعدل حسب نطاق ACCA.",
        "en": "Legacy supplementary reference: Assess preparation basis. Apply accrual and going concern. Explain material uncertainty. For current DipIFR use IFRS18 and revised IAS8 per ACCA scope."
      }
    }
  },
  {
    "sheet": {
      "id": "ias1-current-noncurrent",
      "title": {
        "ar": "متداول وغير متداول",
        "en": "Current and non-current"
      },
      "summary": {
        "ar": "طبق دورة التشغيل والحقوق الموجودة في تاريخ التقرير.",
        "en": "Apply operating cycle and rights existing at reporting date."
      },
      "rules": [
        {
          "title": {
            "ar": "الأصول",
            "en": "Assets"
          },
          "detail": {
            "ar": "الأصول المتداولة تشمل ما يتحقق في دورة التشغيل المعتادة أو خلال 12 شهرا أو للتداول أو النقد غير المقيد لمدة طويلة.",
            "en": "Current assets include realization in normal cycle or within 12 months, trading assets and cash not subject to long restriction."
          },
          "ref": "IAS 1:66–68"
        },
        {
          "title": {
            "ar": "الالتزامات",
            "en": "Liabilities"
          },
          "detail": {
            "ar": "الالتزام متداول إن استحق خلال الدورة أو 12 شهرا أو للتداول أو لم يوجد حق في تأجيل التسوية 12 شهرا على الأقل.",
            "en": "A liability is current if due in cycle, within 12 months, held for trading or lacking right to defer settlement at least 12 months."
          },
          "ref": "IAS 1:69"
        },
        {
          "title": {
            "ar": "التعهدات",
            "en": "Covenants"
          },
          "detail": {
            "ar": "التعهدات التي يجب استيفاؤها في أو قبل تاريخ التقرير تؤثر على الحق، أما التعهدات المطلوب استيفاؤها لاحقا فتتطلب إفصاحا عند انطباقه ولا تغير التصنيف بذاتها.",
            "en": "Covenants required on or before reporting affect the right; those required only afterward do not themselves change classification, but may require disclosure."
          },
          "ref": "IAS 1:72B,76ZA"
        }
      ],
      "flow": [
        {
          "ar": "حدد دورة التشغيل.",
          "en": "Identify operating cycle."
        },
        {
          "ar": "افحص الحقوق في تاريخ التقرير.",
          "en": "Assess rights at reporting date."
        },
        {
          "ar": "افصح عن التعهدات عند اللزوم.",
          "en": "Disclose covenants where required."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الأصول",
            "en": "Assets"
          },
          "treatment": {
            "ar": "الأصول المتداولة تشمل ما يتحقق في دورة التشغيل المعتادة أو خلال 12 شهرا أو للتداول أو النقد غير المقيد لمدة طويلة.",
            "en": "Current assets include realization in normal cycle or within 12 months, trading assets and cash not subject to long restriction."
          },
          "ref": "IAS 1:66–68"
        },
        {
          "item": {
            "ar": "الالتزامات",
            "en": "Liabilities"
          },
          "treatment": {
            "ar": "الالتزام متداول إن استحق خلال الدورة أو 12 شهرا أو للتداول أو لم يوجد حق في تأجيل التسوية 12 شهرا على الأقل.",
            "en": "A liability is current if due in cycle, within 12 months, held for trading or lacking right to defer settlement at least 12 months."
          },
          "ref": "IAS 1:69"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "قرض وشرط مستقبلي",
            "en": "Loan with future covenant"
          },
          "prompt": {
            "ar": "تقرير 31 ديسمبر 2026 دون تطبيق مبكر. قرض 600,000 يستحق في 2029، منه 100,000 مستحق خلال 2027، وحق التأجيل للباقي قائم في تاريخ التقرير؛ شرط يختبر فقط في يونيو 2027. احسب العرض.",
            "en": "31 December 2026 reporting without early adoption. Borrowing 600,000 due by 2029, of which 100,000 due in 2027; right to defer the balance exists at reporting. Covenant tested only in June 2027. Calculate presentation."
          },
          "calculation": [
            {
              "math": "100,000"
            },
            {
              "math": "600,000 - 100,000 = 500,000"
            }
          ],
          "journals": [],
          "ref": "IAS 1:69,72B,76ZA"
        },
        {
          "title": {
            "ar": "دورة تشغيل طويلة",
            "en": "Long operating cycle"
          },
          "prompt": {
            "ar": "في ظل IAS1: مخزون مشروع طبيعي مدته 18 شهرا 280,000؛ وديعة 90,000 مقيدة لسنتين؛ نقد متاح 40,000. صنف الأصول.",
            "en": "Under IAS1: inventory for a normal 18-month project cycle 280,000; deposit 90,000 restricted for two years; available cash 40,000. Classify assets."
          },
          "calculation": [
            {
              "math": "280,000 + 40,000 = 320,000"
            },
            {
              "math": "90,000"
            }
          ],
          "journals": [],
          "ref": "IAS 1:66–68"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد دورة التشغيل.",
          "en": "Identify operating cycle."
        },
        {
          "ar": "افصح عن التعهدات عند اللزوم.",
          "en": "Disclose covenants where required."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "طبق دورة التشغيل والحقوق الموجودة في تاريخ التقرير.",
          "en": "Apply operating cycle and rights existing at reporting date."
        },
        "trap": {
          "ar": "لا تصنف كل بند بعد 12 شهرا غير متداول تلقائيا؛ افحص الدورة والحقوق.",
          "en": "Do not automatically classify every item after 12 months as non-current; assess cycle and rights."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "جزء متداول.",
              "en": "Current portion."
            },
            {
              "ar": "جزء غير متداول.",
              "en": "Non-current portion."
            }
          ],
          "why": {
            "ar": "الشرط المستقبلي لا يغير الحق القائم؛ اشرح مخاطر عدم الامتثال إذا كانت الإفصاحات واجبة. لا قيد.",
            "en": "Future covenant does not alter existing right; explain compliance risk where required. No entry."
          }
        },
        {
          "steps": [
            {
              "ar": "متداول رغم تجاوز 12 شهرا للمخزون.",
              "en": "Current despite inventory exceeding 12 months."
            },
            {
              "ar": "غير متداول.",
              "en": "Non-current."
            }
          ],
          "why": {
            "ar": "المخزون يتحقق ضمن دورة التشغيل المعتادة؛ الوديعة طويلة القيد ليست نقدا متداولا.",
            "en": "Inventory realizes in normal operating cycle; long-restricted deposit is not current cash."
          }
        }
      ],
      "exam": {
        "ar": "مرجع تاريخي تكميلي: حدد دورة التشغيل. افحص الحقوق في تاريخ التقرير. افصح عن التعهدات عند اللزوم. في DipIFR الحالي استخدم IFRS18 وIAS8 المعدل حسب نطاق ACCA.",
        "en": "Legacy supplementary reference: Identify operating cycle. Assess rights at reporting date. Disclose covenants where required. For current DipIFR use IFRS18 and revised IAS8 per ACCA scope."
      }
    }
  },
  {
    "sheet": {
      "id": "ias1-profit-oci",
      "title": {
        "ar": "الربح والدخل الشامل الآخر",
        "en": "Profit and other comprehensive income"
      },
      "summary": {
        "ar": "تاريخيا يعرض الربح وOCI وفق قواعد القياس المحددة في المعايير الأخرى.",
        "en": "Historically present profit and OCI under measurement rules of other standards."
      },
      "rules": [
        {
          "title": {
            "ar": "العرض",
            "en": "Presentation"
          },
          "detail": {
            "ar": "يمكن عرض الربح وOCI في قائمة واحدة أو قائمتين متتاليتين وفق المتطلبات القديمة.",
            "en": "Profit and OCI could be shown in one statement or two consecutive statements under legacy rules."
          },
          "ref": "IAS 1:10A"
        },
        {
          "title": {
            "ar": "مجموعات OCI",
            "en": "OCI groups"
          },
          "detail": {
            "ar": "افصل البنود التي قد يعاد تصنيفها لاحقا إلى الربح عن البنود التي لا يعاد تصنيفها.",
            "en": "Separate items potentially reclassified to profit later from those not reclassified."
          },
          "ref": "IAS 1:82A"
        },
        {
          "title": {
            "ar": "المصاريف",
            "en": "Expenses"
          },
          "detail": {
            "ar": "في IAS1 القديم حلل المصروفات بالطبيعة أو الوظيفة أيهما أكثر ملاءمة وموثوقية مع الإفصاحات الإضافية عند استخدام الوظيفة.",
            "en": "Legacy IAS1 analyses expenses by nature or function, whichever is more relevant and reliable, with additional disclosures if function is used."
          },
          "ref": "IAS 1:99–105"
        }
      ],
      "flow": [
        {
          "ar": "احسب الربح.",
          "en": "Calculate profit."
        },
        {
          "ar": "صنف OCI حسب إعادة التصنيف.",
          "en": "Classify OCI by recycling."
        },
        {
          "ar": "اعرض الدخل الشامل.",
          "en": "Present comprehensive income."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "العرض",
            "en": "Presentation"
          },
          "treatment": {
            "ar": "يمكن عرض الربح وOCI في قائمة واحدة أو قائمتين متتاليتين وفق المتطلبات القديمة.",
            "en": "Profit and OCI could be shown in one statement or two consecutive statements under legacy rules."
          },
          "ref": "IAS 1:10A"
        },
        {
          "item": {
            "ar": "مجموعات OCI",
            "en": "OCI groups"
          },
          "treatment": {
            "ar": "افصل البنود التي قد يعاد تصنيفها لاحقا إلى الربح عن البنود التي لا يعاد تصنيفها.",
            "en": "Separate items potentially reclassified to profit later from those not reclassified."
          },
          "ref": "IAS 1:82A"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ربح وOCI",
            "en": "Profit and OCI bridge"
          },
          "prompt": {
            "ar": "في فترة قديمة دون IFRS18: الإيراد 700,000، التكلفة 420,000، مصروفات 100,000، فائدة 20,000 وضريبة 40,000. OCI بعد الضريبة: فائض إعادة تقييم 30,000 وإعادة قياس معاشات خسارة 10,000. جميعها مسجلة.",
            "en": "In legacy period without IFRS18: revenue 700,000, cost 420,000, expenses 100,000, interest 20,000 and tax 40,000. Post-tax OCI: revaluation surplus 30,000 and pension remeasurement loss 10,000. All posted."
          },
          "calculation": [
            {
              "math": "700,000 - 420,000 - 100,000 - 20,000 - 40,000 = 120,000"
            },
            {
              "math": "30,000 - 10,000 = 20,000"
            },
            {
              "math": "120,000 + 20,000 = 140,000"
            }
          ],
          "journals": [],
          "ref": "IAS 1:81A–82A; IAS 16; IAS 19"
        }
      ],
      "takeaways": [
        {
          "ar": "احسب الربح.",
          "en": "Calculate profit."
        },
        {
          "ar": "اعرض الدخل الشامل.",
          "en": "Present comprehensive income."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تاريخيا يعرض الربح وOCI وفق قواعد القياس المحددة في المعايير الأخرى.",
          "en": "Historically present profit and OCI under measurement rules of other standards."
        },
        "trap": {
          "ar": "لا تعتبر OCI دخلا تشغيليا أو ربحا قابلا للتوزيع تلقائيا.",
          "en": "Do not automatically treat OCI as operating income or distributable profit."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الربح.",
              "en": "Profit."
            },
            {
              "ar": "OCI غير قابل لإعادة التصنيف لهذين البندين.",
              "en": "OCI not reclassified for both items."
            },
            {
              "ar": "إجمالي الدخل الشامل.",
              "en": "Total comprehensive income."
            }
          ],
          "why": {
            "ar": "اعرض الربح وOCI منفصلين. عدم إعادة التصنيف لا يمنع تحويل الفائض داخل حقوق الملكية حسب IAS16.",
            "en": "Show profit and OCI separately. Non-recycling does not preclude a transfer within equity under IAS16."
          }
        }
      ],
      "exam": {
        "ar": "مرجع تاريخي تكميلي: احسب الربح. صنف OCI حسب إعادة التصنيف. اعرض الدخل الشامل. في DipIFR الحالي استخدم IFRS18 وIAS8 المعدل حسب نطاق ACCA.",
        "en": "Legacy supplementary reference: Calculate profit. Classify OCI by recycling. Present comprehensive income. For current DipIFR use IFRS18 and revised IAS8 per ACCA scope."
      }
    }
  },
  {
    "sheet": {
      "id": "ias1-equity-changes",
      "title": {
        "ar": "التغيرات في حقوق الملكية",
        "en": "Changes in equity"
      },
      "summary": {
        "ar": "افصل معاملات المالكين عن الأداء الشامل.",
        "en": "Separate owner transactions from comprehensive performance."
      },
      "rules": [
        {
          "title": {
            "ar": "المطابقة",
            "en": "Reconciliation"
          },
          "detail": {
            "ar": "اعرض لكل مكون افتتاح وإغلاق مع الربح وOCI والمعاملات مع المالكين.",
            "en": "For each equity component reconcile opening and closing with profit, OCI and owner transactions."
          },
          "ref": "IAS 1:106"
        },
        {
          "title": {
            "ar": "التوزيع",
            "en": "Dividends"
          },
          "detail": {
            "ar": "اعرض التوزيعات المعترف بها ومبلغ السهم عند انطباقه في القائمة أو الإيضاحات.",
            "en": "Show recognized dividends and per-share amount as applicable in statement or notes."
          },
          "ref": "IAS 1:107"
        },
        {
          "title": {
            "ar": "الأثر الرجعي",
            "en": "Retrospective effect"
          },
          "detail": {
            "ar": "افصل آثار التطبيق أو التصحيح الرجعي على الأرصدة الافتتاحية حسب IAS8.",
            "en": "Separate retrospective application or correction effects on opening balances under IAS8."
          },
          "ref": "IAS 1:106(b); IAS 8"
        }
      ],
      "flow": [
        {
          "ar": "ابدأ بالأرصدة الافتتاحية.",
          "en": "Start with opening balances."
        },
        {
          "ar": "افصل الأداء ومعاملات المالكين.",
          "en": "Separate performance and owner transactions."
        },
        {
          "ar": "طابق الإغلاق مع المركز.",
          "en": "Tie closing equity to SFP."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "المطابقة",
            "en": "Reconciliation"
          },
          "treatment": {
            "ar": "اعرض لكل مكون افتتاح وإغلاق مع الربح وOCI والمعاملات مع المالكين.",
            "en": "For each equity component reconcile opening and closing with profit, OCI and owner transactions."
          },
          "ref": "IAS 1:106"
        },
        {
          "item": {
            "ar": "التوزيع",
            "en": "Dividends"
          },
          "treatment": {
            "ar": "اعرض التوزيعات المعترف بها ومبلغ السهم عند انطباقه في القائمة أو الإيضاحات.",
            "en": "Show recognized dividends and per-share amount as applicable in statement or notes."
          },
          "ref": "IAS 1:107"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "جدول حقوق الملكية",
            "en": "Equity movement"
          },
          "prompt": {
            "ar": "فترة IAS1: رأس المال 300,000 واحتياطي 40,000 وأرباح محتجزة 100,000 في البداية؛ إصدار أسهم 50,000؛ ربح 60,000، فائض OCI 15,000، توزيعات 20,000. كل القيود تمت. احسب الإغلاق.",
            "en": "IAS1 period: opening share capital 300,000, reserve 40,000, retained earnings 100,000; share issue 50,000, profit 60,000, OCI surplus 15,000, dividends 20,000. All posted. Calculate closing."
          },
          "calculation": [
            {
              "math": "300,000 + 50,000 = 350,000"
            },
            {
              "math": "40,000 + 15,000 = 55,000"
            },
            {
              "math": "100,000 + 60,000 - 20,000 = 140,000"
            },
            {
              "math": "350,000 + 55,000 + 140,000 = 545,000"
            },
            {
              "math": "440,000 + 50,000 + 60,000 + 15,000 - 20,000 = 545,000"
            }
          ],
          "journals": [],
          "ref": "IAS 1:106–107"
        }
      ],
      "takeaways": [
        {
          "ar": "ابدأ بالأرصدة الافتتاحية.",
          "en": "Start with opening balances."
        },
        {
          "ar": "طابق الإغلاق مع المركز.",
          "en": "Tie closing equity to SFP."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "افصل معاملات المالكين عن الأداء الشامل.",
          "en": "Separate owner transactions from comprehensive performance."
        },
        "trap": {
          "ar": "لا تجعل التوزيعات جزءا من إجمالي الدخل الشامل.",
          "en": "Do not include dividends in total comprehensive income."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "رأس المال.",
              "en": "Share capital."
            },
            {
              "ar": "الاحتياطي.",
              "en": "Reserve."
            },
            {
              "ar": "الأرباح المحتجزة.",
              "en": "Retained earnings."
            },
            {
              "ar": "إجمالي الحقوق.",
              "en": "Total equity."
            },
            {
              "ar": "تحقق من الحركة.",
              "en": "Movement check."
            }
          ],
          "why": {
            "ar": "الإصدار والتوزيع معاملات مالكين وليست إيرادا أو مصروفا. لا قيد ثان.",
            "en": "Issue and dividends are owner transactions, not income or expense. No duplicate entry."
          }
        }
      ],
      "exam": {
        "ar": "مرجع تاريخي تكميلي: ابدأ بالأرصدة الافتتاحية. افصل الأداء ومعاملات المالكين. طابق الإغلاق مع المركز. في DipIFR الحالي استخدم IFRS18 وIAS8 المعدل حسب نطاق ACCA.",
        "en": "Legacy supplementary reference: Start with opening balances. Separate performance and owner transactions. Tie closing equity to SFP. For current DipIFR use IFRS18 and revised IAS8 per ACCA scope."
      }
    }
  },
  {
    "sheet": {
      "id": "ias1-comparatives",
      "title": {
        "ar": "المقارنات والمركز الافتتاحي",
        "en": "Comparatives and opening position"
      },
      "summary": {
        "ar": "حدد متى تلزم قائمة مركز مالي ثالثة في العرض القديم.",
        "en": "Identify when legacy presentation requires a third financial-position statement."
      },
      "rules": [
        {
          "title": {
            "ar": "المقارنة",
            "en": "Comparatives"
          },
          "detail": {
            "ar": "أدرج على الأقل الفترة السابقة للأرقام المعروضة والمعلومات الوصفية حين تفيد فهم الفترة الحالية.",
            "en": "Include at least prior-period amounts and narrative comparisons when useful for understanding current period."
          },
          "ref": "IAS 1:38–38A"
        },
        {
          "title": {
            "ar": "القائمة الثالثة",
            "en": "Third SFP"
          },
          "detail": {
            "ar": "تطلب عند تطبيق رجعي أو إعادة بيان أو إعادة تصنيف له أثر جوهري على المركز في بداية الفترة السابقة.",
            "en": "Required when retrospective application, restatement or reclassification materially affects the position at the beginning of preceding period."
          },
          "ref": "IAS 1:40A–40D"
        },
        {
          "title": {
            "ar": "إعادة التصنيف",
            "en": "Reclassification"
          },
          "detail": {
            "ar": "أعد تصنيف المقارنات عندما يتغير العرض ما لم يكن غير عملي وبيّن الطبيعة والمبلغ والسبب.",
            "en": "Reclassify comparatives on presentation change unless impracticable, explaining nature, amount and reason."
          },
          "ref": "IAS 1:41–42"
        }
      ],
      "flow": [
        {
          "ar": "حدد التغير الرجعي.",
          "en": "Identify retrospective change."
        },
        {
          "ar": "قيّم الأثر على بدء المقارنة.",
          "en": "Assess opening comparative impact."
        },
        {
          "ar": "اعرض قائمة ثالثة إن وجبت.",
          "en": "Present third SFP if required."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "المقارنة",
            "en": "Comparatives"
          },
          "treatment": {
            "ar": "أدرج على الأقل الفترة السابقة للأرقام المعروضة والمعلومات الوصفية حين تفيد فهم الفترة الحالية.",
            "en": "Include at least prior-period amounts and narrative comparisons when useful for understanding current period."
          },
          "ref": "IAS 1:38–38A"
        },
        {
          "item": {
            "ar": "القائمة الثالثة",
            "en": "Third SFP"
          },
          "treatment": {
            "ar": "تطلب عند تطبيق رجعي أو إعادة بيان أو إعادة تصنيف له أثر جوهري على المركز في بداية الفترة السابقة.",
            "en": "Required when retrospective application, restatement or reclassification materially affects the position at the beginning of preceding period."
          },
          "ref": "IAS 1:40A–40D"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تصحيح خطأ سابق جوهري",
            "en": "Material prior error"
          },
          "prompt": {
            "ar": "في تقرير 2026 وفق IAS1، اكتشف خطأ قبل 2025: مخزون افتتاح 2025 زائد 40,000 وأرباح محتجزة زائدة بالمبلغ نفسه، لا ضريبة. الأرصدة قبل التصحيح 210,000 و150,000. أثر افتتاح 2025 جوهري. عالج IAS8 وقدّم قائمة ثالثة.",
            "en": "For 2026 legacy report, a pre-2025 error overstates opening 2025 inventory and retained earnings by 40,000; ignore tax. Uncorrected balances 210,000 and 150,000. Opening effect is material. Correct under IAS8 and identify third SFP."
          },
          "calculation": [
            {
              "math": "210,000 - 40,000 = 170,000"
            },
            {
              "math": "150,000 - 40,000 = 110,000"
            },
            {
              "math": "31 Dec 2026; 31 Dec 2025; 1 Jan 2025"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أرباح محتجزة افتتاحية",
                "en": "Opening retained earnings"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخزون افتتاحي",
                "en": "Opening inventory"
              },
              "debit": 0,
              "credit": 40000
            }
          ],
          "ref": "IAS 1:40A–40D; IAS 8:42"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد التغير الرجعي.",
          "en": "Identify retrospective change."
        },
        {
          "ar": "اعرض قائمة ثالثة إن وجبت.",
          "en": "Present third SFP if required."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "حدد متى تلزم قائمة مركز مالي ثالثة في العرض القديم.",
          "en": "Identify when legacy presentation requires a third financial-position statement."
        },
        "trap": {
          "ar": "لا تضف قائمة ثالثة تلقائيا لكل إعادة تصنيف صغيرة.",
          "en": "Do not automatically add a third SFP for every small reclassification."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "مخزون افتتاحي مصحح.",
              "en": "Corrected opening inventory."
            },
            {
              "ar": "أرباح محتجزة افتتاحية مصححة.",
              "en": "Corrected opening retained earnings."
            },
            {
              "ar": "تواريخ قوائم المركز.",
              "en": "SFP dates."
            }
          ],
          "why": {
            "ar": "القيد تصحيح افتتاحي وفق IAS8 وليس مصروف 2026. القائمة الثالثة نتيجة أثر جوهري على بداية فترة المقارنة.",
            "en": "Opening correction under IAS8, not a 2026 expense. Third SFP follows material impact at start of comparative period."
          }
        }
      ],
      "exam": {
        "ar": "مرجع تاريخي تكميلي: حدد التغير الرجعي. قيّم الأثر على بدء المقارنة. اعرض قائمة ثالثة إن وجبت. في DipIFR الحالي استخدم IFRS18 وIAS8 المعدل حسب نطاق ACCA.",
        "en": "Legacy supplementary reference: Identify retrospective change. Assess opening comparative impact. Present third SFP if required. For current DipIFR use IFRS18 and revised IAS8 per ACCA scope."
      }
    }
  },
  {
    "sheet": {
      "id": "ias1-notes-materiality",
      "title": {
        "ar": "الإيضاحات والأهمية النسبية",
        "en": "Notes and materiality"
      },
      "summary": {
        "ar": "قدم معلومات جوهرية ولا تحجبها بتجميع غير ملائم.",
        "en": "Present material information without obscuring it through unsuitable aggregation."
      },
      "rules": [
        {
          "title": {
            "ar": "الأهمية",
            "en": "Materiality"
          },
          "detail": {
            "ar": "قيّم الحجم والطبيعة والسياق؛ لا توجد نسبة واحدة حاسمة لكل بند.",
            "en": "Assess size, nature and context; no single percentage decides every item."
          },
          "ref": "IAS 1:7,29–31"
        },
        {
          "title": {
            "ar": "المقاصة",
            "en": "Offsetting"
          },
          "detail": {
            "ar": "لا تقاصص الأصول والالتزامات أو الدخل والمصروف إلا عندما يسمح أو يطلب معيار ذلك.",
            "en": "Do not offset assets/liabilities or income/expenses unless permitted or required by a standard."
          },
          "ref": "IAS 1:32–35"
        },
        {
          "title": {
            "ar": "السياسات",
            "en": "Policies"
          },
          "detail": {
            "ar": "أفصح عن معلومات السياسات الجوهرية والأحكام الهامة ومصادر عدم تأكد التقدير حسب الشروط؛ بعض متطلبات أساس الإعداد والسياسات انتقلت إلى IAS8.",
            "en": "Disclose material policy information, significant judgments and estimation uncertainty as required; specified preparation and policy requirements move to IAS8."
          },
          "ref": "IAS 1:117,122,125; IAS 8 revised"
        }
      ],
      "flow": [
        {
          "ar": "قيّم طبيعة وحجم البند.",
          "en": "Assess item nature and size."
        },
        {
          "ar": "افحص شروط المقاصة.",
          "en": "Check offset conditions."
        },
        {
          "ar": "اعرض المعلومات الجوهرية بوضوح.",
          "en": "Present material information clearly."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الأهمية",
            "en": "Materiality"
          },
          "treatment": {
            "ar": "قيّم الحجم والطبيعة والسياق؛ لا توجد نسبة واحدة حاسمة لكل بند.",
            "en": "Assess size, nature and context; no single percentage decides every item."
          },
          "ref": "IAS 1:7,29–31"
        },
        {
          "item": {
            "ar": "المقاصة",
            "en": "Offsetting"
          },
          "treatment": {
            "ar": "لا تقاصص الأصول والالتزامات أو الدخل والمصروف إلا عندما يسمح أو يطلب معيار ذلك.",
            "en": "Do not offset assets/liabilities or income/expenses unless permitted or required by a standard."
          },
          "ref": "IAS 1:32–35"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "عرض دون مقاصة",
            "en": "No offsetting"
          },
          "prompt": {
            "ar": "تحت IAS1: مدينون 180,000 ودائنون مستقلون 130,000، لا شروط مقاصة. أرادت الإدارة عرض أصل 50,000. ما العرض الصحيح؟",
            "en": "Under IAS1: receivables 180,000 and independent payables 130,000; no offset conditions. Management proposes a 50,000 asset. Correct presentation?"
          },
          "calculation": [
            {
              "math": "180,000 - 130,000 = 50,000"
            },
            {
              "math": "Assets 180,000; liabilities 130,000"
            }
          ],
          "journals": [],
          "ref": "IAS 1:32; IAS 32:42"
        },
        {
          "title": {
            "ar": "بند صغير بطبيعة مهمة",
            "en": "Small item with significant nature"
          },
          "prompt": {
            "ar": "ربح قبل الضريبة 400,000 وغرامة 8,000 مرتبطة بخرق تنظيم هام؛ الغرامة مسجلة. احسب نسبتها وقرر الإفصاح دون افتراض حد آلي.",
            "en": "Pre-tax profit 400,000 and 8,000 fine related to significant regulatory breach; fine recorded. Compute ratio and assess disclosure without automatic threshold."
          },
          "calculation": [
            {
              "math": "8,000 / 400,000 = 2%"
            },
            {
              "math": "2% + regulatory nature → assess material separate disclosure"
            }
          ],
          "journals": [],
          "ref": "IAS 1:7,29–31,97"
        }
      ],
      "takeaways": [
        {
          "ar": "قيّم طبيعة وحجم البند.",
          "en": "Assess item nature and size."
        },
        {
          "ar": "اعرض المعلومات الجوهرية بوضوح.",
          "en": "Present material information clearly."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "قدم معلومات جوهرية ولا تحجبها بتجميع غير ملائم.",
          "en": "Present material information without obscuring it through unsuitable aggregation."
        },
        "trap": {
          "ar": "لا تحول نسبة إرشادية إلى حد إعفاء ملزم.",
          "en": "Do not turn a guideline into a mandatory exemption threshold."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "فرق الأرصدة ليس عرضا مسموحا.",
              "en": "Balance difference is not permitted presentation."
            },
            {
              "ar": "العرض الإجمالي.",
              "en": "Gross presentation."
            }
          ],
          "why": {
            "ar": "الفرق ليس قيمة أصل منفرد. لا قيد لأن الأرصدة صحيحة بالفعل.",
            "en": "Difference is not a single asset value. No entry because balances are already correct."
          }
        },
        {
          "steps": [
            {
              "ar": "النسبة إلى الربح.",
              "en": "Ratio to profit."
            },
            {
              "ar": "التقييم.",
              "en": "Assessment."
            }
          ],
          "why": {
            "ar": "قد تجعل الطبيعة البند جوهريا رغم النسبة الصغيرة؛ افحص أثره على قرارات المستخدم وأفصح بوضوح إذا جوهري.",
            "en": "Nature may make an item material despite small percentage; assess user decisions and disclose clearly if material."
          }
        }
      ],
      "exam": {
        "ar": "مرجع تاريخي تكميلي: قيّم طبيعة وحجم البند. افحص شروط المقاصة. اعرض المعلومات الجوهرية بوضوح. في DipIFR الحالي استخدم IFRS18 وIAS8 المعدل حسب نطاق ACCA.",
        "en": "Legacy supplementary reference: Assess item nature and size. Check offset conditions. Present material information clearly. For current DipIFR use IFRS18 and revised IAS8 per ACCA scope."
      }
    }
  },
  {
    "sheet": {
      "id": "ias1-ifrs18-bridge",
      "title": {
        "ar": "جسر IAS1 إلى IFRS18 وIAS8",
        "en": "Bridge from IAS1 to IFRS18 and IAS8"
      },
      "summary": {
        "ar": "العرض الجديد لا يغير القياس بذاته، ويعيد تنظيم متطلبات العرض وأساس الإعداد.",
        "en": "New presentation does not itself change measurement and reorganizes presentation and preparation requirements."
      },
      "rules": [
        {
          "title": {
            "ar": "العرض الجديد",
            "en": "New presentation"
          },
          "detail": {
            "ar": "IFRS18 يقدم فئات قائمة الربح والخسارة والمجاميع المحددة وإفصاح مقاييس الأداء التي تحددها الإدارة ضمن شروطها.",
            "en": "IFRS18 introduces profit or loss categories, defined subtotals and conditional MPM disclosures."
          },
          "ref": "IFRS 18:47,69,117–125"
        },
        {
          "title": {
            "ar": "النقل إلى IAS8",
            "en": "Relocation to IAS8"
          },
          "detail": {
            "ar": "تنتقل مبادئ العرض العادل والامتثال والاستمرارية والاستحقاق ومعلومات اختيار وتطبيق السياسات إلى IAS8 المعدل.",
            "en": "Fair presentation, compliance, going concern, accrual and policy selection/application information move to revised IAS8."
          },
          "ref": "IAS 8 Basis of Preparation; IFRS 18 consequential amendments"
        },
        {
          "title": {
            "ar": "الانتقال",
            "en": "Transition"
          },
          "detail": {
            "ar": "طبق IFRS18 بأثر رجعي مع مطابقة بنود قائمة الربح والخسارة للمقارنة السابقة وفق متطلبات الانتقال المحددة.",
            "en": "Apply IFRS18 retrospectively with prior comparative profit or loss line-item reconciliation as specified."
          },
          "ref": "IFRS 18:C2–C3"
        }
      ],
      "flow": [
        {
          "ar": "استخدم IFRS18 بعد الانتقال.",
          "en": "Apply IFRS18 after transition."
        },
        {
          "ar": "أعد عرض المقارنة.",
          "en": "Restate comparative."
        },
        {
          "ar": "طابق البنود وارجع إلى IAS8.",
          "en": "Reconcile items and consult IAS8."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "العرض الجديد",
            "en": "New presentation"
          },
          "treatment": {
            "ar": "IFRS18 يقدم فئات قائمة الربح والخسارة والمجاميع المحددة وإفصاح مقاييس الأداء التي تحددها الإدارة ضمن شروطها.",
            "en": "IFRS18 introduces profit or loss categories, defined subtotals and conditional MPM disclosures."
          },
          "ref": "IFRS 18:47,69,117–125"
        },
        {
          "item": {
            "ar": "النقل إلى IAS8",
            "en": "Relocation to IAS8"
          },
          "treatment": {
            "ar": "تنتقل مبادئ العرض العادل والامتثال والاستمرارية والاستحقاق ومعلومات اختيار وتطبيق السياسات إلى IAS8 المعدل.",
            "en": "Fair presentation, compliance, going concern, accrual and policy selection/application information move to revised IAS8."
          },
          "ref": "IAS 8 Basis of Preparation; IFRS 18 consequential amendments"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "جسر عرض مقارنة",
            "en": "Comparative presentation bridge"
          },
          "prompt": {
            "ar": "شركة صناعية عادية تطبق IFRS18 أول مرة 2027. مقارنة 2026: إيرادات 900,000، تشغيل وتكلفة 600,000، دخل استثمار 20,000 من أصل يولد عوائد مستقلة، فائدة قرض 30,000، ضريبة 50,000؛ لا أنشطة استثمار أو تمويل رئيسية. اعرض المجاميع الجديدة مع ثبات الربح.",
            "en": "Ordinary manufacturer first adopts IFRS18 in 2027. 2026 comparative: revenue 900,000, operating costs 600,000, investment income 20,000 from an asset independently generating returns, borrowing interest 30,000, tax 50,000; no main investing or financing activity. Show new subtotals preserving profit."
          },
          "calculation": [
            {
              "math": "900,000 - 600,000 = 300,000"
            },
            {
              "math": "300,000 + 20,000 = 320,000"
            },
            {
              "math": "320,000 - 30,000 = 290,000"
            },
            {
              "math": "290,000 - 50,000 = 240,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 18:47,69,C2–C3"
        }
      ],
      "takeaways": [
        {
          "ar": "استخدم IFRS18 بعد الانتقال.",
          "en": "Apply IFRS18 after transition."
        },
        {
          "ar": "طابق البنود وارجع إلى IAS8.",
          "en": "Reconcile items and consult IAS8."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "العرض الجديد لا يغير القياس بذاته، ويعيد تنظيم متطلبات العرض وأساس الإعداد.",
          "en": "New presentation does not itself change measurement and reorganizes presentation and preparation requirements."
        },
        "trap": {
          "ar": "لا تنقل أحكام IAS1 القديمة للاختبار الحالي دون التحقق من IFRS18 وIAS8.",
          "en": "Do not carry legacy IAS1 rules into current exam without checking IFRS18 and IAS8."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "ربح تشغيلي.",
              "en": "Operating profit."
            },
            {
              "ar": "ربح قبل التمويل والضريبة.",
              "en": "Profit before financing and income taxes."
            },
            {
              "ar": "ربح قبل الضريبة.",
              "en": "Profit before tax."
            },
            {
              "ar": "ربح الفترة ثابت.",
              "en": "Unchanged period profit."
            }
          ],
          "why": {
            "ar": "إعادة عرض المقارنات تتطلب مطابقة البنود المطلوبة؛ هذا المثال توضيح لتكوين المجاميع ولا يستبدل المطابقة التفصيلية. لا قيد قياس.",
            "en": "Comparative restatement requires specified line-item reconciliation; this illustrates subtotals, not a replacement for full reconciliation. No measurement entry."
          }
        }
      ],
      "exam": {
        "ar": "مرجع تاريخي تكميلي: استخدم IFRS18 بعد الانتقال. أعد عرض المقارنة. طابق البنود وارجع إلى IAS8. في DipIFR الحالي استخدم IFRS18 وIAS8 المعدل حسب نطاق ACCA.",
        "en": "Legacy supplementary reference: Apply IFRS18 after transition. Restate comparative. Reconcile items and consult IAS8. For current DipIFR use IFRS18 and revised IAS8 per ACCA scope."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
