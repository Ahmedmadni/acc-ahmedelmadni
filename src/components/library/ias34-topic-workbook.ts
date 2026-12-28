import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual supplementary IAS 34 workbook. ACCA DipIFR Dec2026–Jun2027 syllabus p6 excludes preparation of interim financial statements. References: IAS 34, IFRIC 10, IFRS 18 consequential amendments on adoption. No exam models imported. */
export const ias34Topics = [
  {
    "sheet": {
      "id": "ias34-scope-content",
      "title": {
        "ar": "النطاق ومكونات التقرير المرحلي",
        "en": "Scope and interim report components"
      },
      "summary": {
        "ar": "مراجعة تكميلية فقط: إعداد القوائم المرحلية خارج نطاق DipIFR ديسمبر 2026–يونيو 2027. IAS34 لا يفرض بذاته دورية النشر أو إلزام منشأة معينة به.",
        "en": "Supplementary only: preparation of interim statements is outside December 2026–June 2027 DipIFR. IAS 34 itself does not mandate which entities report or their reporting frequency."
      },
      "rules": [
        {
          "title": {
            "ar": "التقرير",
            "en": "Interim report"
          },
          "detail": {
            "ar": "مجموعة كاملة أو مختصرة من القوائم لفترة أقل من السنة المالية، مع احترام متطلبات IFRS عند التصريح بالامتثال.",
            "en": "Complete or condensed statements for a period shorter than the financial year, complying with IFRS when claiming compliance."
          },
          "ref": "IAS 34:1–4,19"
        },
        {
          "title": {
            "ar": "الحد الأدنى",
            "en": "Minimum components"
          },
          "detail": {
            "ar": "مركز مالي، ربح أو خسارة ودخل شامل، تغيرات الملكية، تدفقات نقدية مختصرة، وإيضاحات منتقاة.",
            "en": "Condensed financial position, profit or loss and comprehensive income, changes in equity, cash flows and selected notes."
          },
          "ref": "IAS 34:8"
        },
        {
          "title": {
            "ar": "الاختصار",
            "en": "Condensation"
          },
          "detail": {
            "ar": "يشمل على الأقل العناوين والمجاميع الفرعية من آخر قوائم سنوية، مع بنود إضافية إذا كان حذفها مضللاً؛ المجموعة الكاملة تتبع متطلبات العرض الكاملة.",
            "en": "Include at least annual statement headings and subtotals, plus items needed to avoid misleading omission; full sets follow full presentation requirements."
          },
          "ref": "IAS 34:9–10"
        }
      ],
      "flow": [
        {
          "ar": "تحقق من متطلب التقرير",
          "en": "Check reporting requirement"
        },
        {
          "ar": "اختر كاملة أو مختصرة",
          "en": "Choose full or condensed"
        },
        {
          "ar": "راجع المكونات والإيضاحات",
          "en": "Review components and notes"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تقرير مختصر",
            "en": "Condensed report"
          },
          "treatment": {
            "ar": "لا يعني الاستغناء عن الإيضاحات المختارة أو التدفقات.",
            "en": "Does not eliminate selected notes or cash flows."
          },
          "ref": "IAS 34:8"
        },
        {
          "item": {
            "ar": "تقرير سنوي",
            "en": "Annual report"
          },
          "treatment": {
            "ar": "ليس فترة مرحلية.",
            "en": "Not an interim period."
          },
          "ref": "IAS 34:4"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حزمة نصف سنوية",
            "en": "Half-year package"
          },
          "prompt": {
            "ar": "شركة نشرت مركزاً مالياً وربحاً ودخلاً شاملاً وبيان تغيرات الملكية فقط عن ستة أشهر، وتريد التصريح بامتثال IAS34. لا توجد تدفقات أو إيضاحات. حدد الناقص؛ لا أرصدة.",
            "en": "Company publishes only financial position, profit/comprehensive income and changes in equity for six months and seeks IAS 34 compliance statement. No cash flows or notes. Identify omissions; no balances."
          },
          "calculation": [
            {
              "math": "3"
            },
            {
              "math": "5"
            },
            {
              "math": "5 − 3 = 2: cash flows + selected notes"
            }
          ],
          "journals": [],
          "ref": "IAS 34:8,19"
        }
      ],
      "takeaways": [
        {
          "ar": "الاختصار ليس إسقاطاً للمكونات",
          "en": "Condensation is not omission of components"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التقرير المرحلي يحدث المعلومات السنوية بصورة مفيدة.",
          "en": "Interim report updates annual information usefully."
        },
        "trap": {
          "ar": "لا تعتبر تقرير النتائج وحده IAS34.",
          "en": "Do not call earnings announcement alone IAS 34."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المكونات الموجودة",
              "en": "Components present"
            },
            {
              "ar": "الحد الأدنى",
              "en": "Minimum categories"
            },
            {
              "ar": "الناقص",
              "en": "Missing"
            }
          ],
          "why": {
            "ar": "لا قيد؛ يجب استكمال العرض والإيضاحات قبل تصريح الامتثال.",
            "en": "No entry; complete presentation and notes before claiming compliance."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة تكميلية: تحقق من كل مكون ثم من تصريح الامتثال.",
        "en": "Supplementary: check each component then compliance statement."
      }
    }
  },
  {
    "sheet": {
      "id": "ias34-periods-comparatives",
      "title": {
        "ar": "الفترات والمقارنات",
        "en": "Periods and comparatives"
      },
      "summary": {
        "ar": "حدد لكل قائمة الفترة المطلوبة بدقة؛ مقارن المركز المالي نهاية السنة السابقة، وليس نهاية الربع المماثل.",
        "en": "Identify each required period precisely; financial-position comparative is prior annual end, not prior equivalent quarter-end."
      },
      "rules": [
        {
          "title": {
            "ar": "المركز المالي",
            "en": "Financial position"
          },
          "detail": {
            "ar": "نهاية الفترة المرحلية ونهاية السنة المالية السابقة.",
            "en": "Current interim end and previous annual financial year-end."
          },
          "ref": "IAS 34:20(a)"
        },
        {
          "title": {
            "ar": "الأداء",
            "en": "Performance"
          },
          "detail": {
            "ar": "الفترة المرحلية الحالية والمتراكم منذ بداية السنة، مع المقارنات المناظرة من السنة السابقة.",
            "en": "Current interim period and current year-to-date with corresponding prior-year comparatives."
          },
          "ref": "IAS 34:20(b)"
        },
        {
          "title": {
            "ar": "الملكية والتدفقات",
            "en": "Equity and cash flows"
          },
          "detail": {
            "ar": "متراكمة منذ بداية السنة مع نفس الفترة المتراكمة السابقة.",
            "en": "Year-to-date with corresponding prior-year cumulative period."
          },
          "ref": "IAS 34:20(c)–(d)"
        }
      ],
      "flow": [
        {
          "ar": "حدد نهاية السنة المالية",
          "en": "Identify financial year-end"
        },
        {
          "ar": "حدد الربع والمتراكم",
          "en": "Identify quarter and YTD"
        },
        {
          "ar": "طابق كل قائمة بمقارنتها",
          "en": "Match each statement with comparative"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الربع الثالث",
            "en": "Third quarter"
          },
          "treatment": {
            "ar": "قائمة الأداء تظهر ثلاثة أشهر وتسعة أشهر والمقارنات.",
            "en": "Performance shows three-month and nine-month periods with comparatives."
          },
          "ref": "IAS 34:20(b)"
        },
        {
          "item": {
            "ar": "التدفقات",
            "en": "Cash flows"
          },
          "treatment": {
            "ar": "الحد الأدنى تسعة أشهر مقارنة بتسعة أشهر لا ربع منفرد.",
            "en": "Minimum nine-month YTD with comparative, not a standalone quarter."
          },
          "ref": "IAS 34:20(d)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تقرير سبتمبر",
            "en": "September report"
          },
          "prompt": {
            "ar": "شركة سنة تقويمية تصدر التقرير للربع الثالث 30 سبتمبر 2027. حدد فترات المركز والأداء والتدفقات والملكية.",
            "en": "Calendar-year entity issues Q3 report at 30 Sep 2027. Identify periods for financial position, performance, cash flows and equity."
          },
          "calculation": [
            {
              "math": "30 Sep 2027 vs 31 Dec 2026"
            },
            {
              "math": "Jul–Sep 2027 vs Jul–Sep 2026"
            },
            {
              "math": "Jan–Sep 2027 vs Jan–Sep 2026"
            },
            {
              "math": "Jan–Sep 2027 vs Jan–Sep 2026"
            }
          ],
          "journals": [],
          "ref": "IAS 34:20"
        }
      ],
      "takeaways": [
        {
          "ar": "المقارنة تتبع نوع القائمة",
          "en": "Comparatives follow statement type"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المدى الزمني يوضح التغير الموسمي والمتراكم.",
          "en": "Period coverage reveals seasonal and cumulative change."
        },
        "trap": {
          "ar": "لا تستخدم سبتمبر السابق لمقارن المركز المالي المطلوب.",
          "en": "Do not use prior September as required financial-position comparator."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المركز المالي",
              "en": "Financial position"
            },
            {
              "ar": "الأداء الربعي",
              "en": "Quarter performance"
            },
            {
              "ar": "الأداء المتراكم",
              "en": "YTD performance"
            },
            {
              "ar": "الملكية والتدفقات",
              "en": "Equity and cash flows"
            }
          ],
          "why": {
            "ar": "لا قيد؛ المقارنة الصحيحة تختلف حسب القائمة.",
            "en": "No entry; correct comparison differs by statement."
          }
        }
      ],
      "exam": {
        "ar": "ارسم أربع صفوف لكل قائمة والفترتين المطلوبتين.",
        "en": "Draw four rows by statement and required periods."
      }
    }
  },
  {
    "sheet": {
      "id": "ias34-ytd-policies",
      "title": {
        "ar": "السياسات والقياس المتراكم",
        "en": "Policies and year-to-date measurement"
      },
      "summary": {
        "ar": "طبق السياسات السنوية نفسها، باستثناء تغيرات ستنعكس في السنة المقبلة ذات الصلة، وقس على أساس منذ بداية السنة بحيث لا تغير دورية التقرير النتيجة السنوية.",
        "en": "Apply the same annual policies except relevant changes to be reflected in subsequent annual statements; measure YTD so reporting frequency does not alter annual outcomes."
      },
      "rules": [
        {
          "title": {
            "ar": "سياسات ثابتة",
            "en": "Consistent policies"
          },
          "detail": {
            "ar": "تستخدم السياسات نفسها في المرحلي والسنوي إلا تغير السياسة المعالج وفق المتطلبات.",
            "en": "Use consistent interim and annual policies except policy changes accounted for under requirements."
          },
          "ref": "IAS 34:28,43"
        },
        {
          "title": {
            "ar": "القياس منذ البداية",
            "en": "YTD measurement"
          },
          "detail": {
            "ar": "تطبق شروط الاعتراف والقياس السنوية على الفترة المتراكمة؛ يستخرج الربع الحالي من الفرق بين المتراكمين.",
            "en": "Apply annual recognition and measurement criteria cumulatively; derive current quarter as difference between cumulative amounts."
          },
          "ref": "IAS 34:28–29"
        },
        {
          "title": {
            "ar": "تغير التقدير",
            "en": "Estimate change"
          },
          "detail": {
            "ar": "أي تغير في تقدير مبلغ مرحلي سابق يظهر في المتراكم الحالي دون إعادة كتابة التقدير السابق لمجرد توفر معلومات جديدة.",
            "en": "A change to earlier interim estimate enters current YTD; do not rewrite prior estimate merely because new information emerges."
          },
          "ref": "IAS 34:35–36"
        }
      ],
      "flow": [
        {
          "ar": "حدد السياسة المعنية",
          "en": "Identify policy"
        },
        {
          "ar": "احسب المتراكم الحالي",
          "en": "Compute current YTD"
        },
        {
          "ar": "اطرح المعترف سابقاً",
          "en": "Subtract previously recognised"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تقدير تغير",
            "en": "Changed estimate"
          },
          "treatment": {
            "ar": "عدل المتراكم الجاري.",
            "en": "Adjust current cumulative amount."
          },
          "ref": "IAS 34:35"
        },
        {
          "item": {
            "ar": "خطأ جوهري سابق",
            "en": "Material prior error"
          },
          "treatment": {
            "ar": "طبق IAS8 لا توصيفه كتقدير جديد.",
            "en": "Apply IAS 8 rather than labelling new estimate."
          },
          "ref": "IAS 8:41–49"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مخصص متراكم",
            "en": "Cumulative provision"
          },
          "prompt": {
            "ar": "في مارس أثبتت شركة مخصص ضمان 18,000. في يونيو أصبحت قيمة الالتزام عن مطالبات هذا العام 26,000 بتقدير محدث، لا دفعات ولا رصيد افتتاحي، جميع شروط IAS37 مستوفاة. لم يسجل الفرق بعد.",
            "en": "In March entity recognised warranty provision 18,000. In June liability for this year's claims becomes 26,000 under updated estimate, no payments or opening balance; IAS 37 criteria met. Difference is unposted."
          },
          "calculation": [
            {
              "math": "26,000"
            },
            {
              "math": "26,000 − 18,000 = 8,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف ضمان",
                "en": "Warranty expense"
              },
              "debit": 8000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص ضمان",
                "en": "Warranty provision"
              },
              "debit": 0,
              "credit": 8000
            }
          ],
          "ref": "IAS 34:28,35; IAS 37:59"
        },
        {
          "title": {
            "ar": "إهلاك متراكم",
            "en": "Year-to-date depreciation"
          },
          "prompt": {
            "ar": "آلة تكلفتها 240,000 وقيمة متبقية صفر وعمر 4 سنوات متاحة للاستخدام منذ 1 يناير. إهلاك الربع الأول 15,000 مسجل. لا تغيير تقدير أو انخفاض. احسب قيد الربع الثاني غير المسجل.",
            "en": "Machine costs 240,000, nil residual, four-year life, available from 1 January. Q1 depreciation 15,000 posted. No estimate change or impairment. Calculate unposted Q2 entry."
          },
          "calculation": [
            {
              "math": "240,000 ÷ 4 = 60,000"
            },
            {
              "math": "60,000 × 6 ÷ 12 = 30,000"
            },
            {
              "math": "30,000 − 15,000 = 15,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف إهلاك",
                "en": "Depreciation expense"
              },
              "debit": 15000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع إهلاك",
                "en": "Accumulated depreciation"
              },
              "debit": 0,
              "credit": 15000
            }
          ],
          "ref": "IAS 34:28–29; IAS 16:50,55"
        }
      ],
      "takeaways": [
        {
          "ar": "احسب فرق المتراكم وليس مبلغ الفترة كاملاً مرة أخرى",
          "en": "Calculate YTD difference, not entire amount again"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يمنع التكرار في القياس المرحلي.",
          "en": "Prevents double-counted interim measurement."
        },
        "trap": {
          "ar": "لا تعكس المخصص السابق بلا سبب.",
          "en": "Do not reverse previously recognised provision without cause."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المطلوب المتراكم",
              "en": "Required YTD"
            },
            {
              "ar": "فرق الربع",
              "en": "Current-quarter adjustment"
            }
          ],
          "why": {
            "ar": "تغير التقدير لا يعيد إصدار الربع الأول؛ يثبت الفرق في الجاري.",
            "en": "Estimate change does not reissue Q1; recognise difference currently."
          }
        },
        {
          "steps": [
            {
              "ar": "الإهلاك السنوي",
              "en": "Annual depreciation"
            },
            {
              "ar": "الإهلاك المتراكم",
              "en": "YTD depreciation"
            },
            {
              "ar": "الفرق الجاري",
              "en": "Current adjustment"
            }
          ],
          "why": {
            "ar": "تطابق السياسة السنوية؛ إثبات إهلاك نصف السنة كاملاً مرة أخرى يؤدي إلى تكرار 15,000.",
            "en": "Consistent annual policy; recording all half-year depreciation again would double count 15,000."
          }
        }
      ],
      "exam": {
        "ar": "ابدأ برصيد المطلوب ثم اطرح المعترف.",
        "en": "Start from required balance then subtract recognised."
      }
    }
  },
  {
    "sheet": {
      "id": "ias34-estimates-tax",
      "title": {
        "ar": "التقديرات وضريبة الدخل",
        "en": "Estimates and income tax"
      },
      "summary": {
        "ar": "المرحلي يعتمد أكثر على التقديرات الموثوقة؛ للمصروف الضريبي يطبق أفضل معدل ضريبة سنوي فعلي مرجح مقدر على الأرباح المرحلية ذات الصلة.",
        "en": "Interim reporting may rely more on reliable estimates; apply the best estimate of weighted-average annual effective income tax rate to relevant interim earnings."
      },
      "rules": [
        {
          "title": {
            "ar": "المعدل السنوي",
            "en": "Annual effective rate"
          },
          "detail": {
            "ar": "استخدم أفضل تقدير لمعدل السنة الكاملة المتوقع وليس المعدل الاسمي آلياً، وأعد التقدير عند تغير المعلومات.",
            "en": "Use best estimate of expected full-year effective rate rather than mechanically applying statutory rate; update as information changes."
          },
          "ref": "IAS 34:30(c),B12–B13"
        },
        {
          "title": {
            "ar": "الفصل",
            "en": "Separate rates"
          },
          "detail": {
            "ar": "قدر معدلاً لكل دولة أو فئة دخل بقدر الإمكان إذا تختلف المعدلات أو المعاملة؛ يجوز متوسط مناسب حين يكون تقريباً معقولاً.",
            "en": "To extent practicable estimate separately by jurisdiction or income category where rates differ; appropriate weighted average acceptable when reasonable approximation."
          },
          "ref": "IAS 34:B14"
        },
        {
          "title": {
            "ar": "الفرق الجاري",
            "en": "Current adjustment"
          },
          "detail": {
            "ar": "احسب مصروف الضريبة المتراكم وفق التقدير الحالي ثم اطرح المعترف سابقاً؛ راعِ بنود الضريبة الخاصة وفق IAS12.",
            "en": "Compute YTD tax at current estimate then subtract previously recognised tax; account for specific tax items under IAS 12."
          },
          "ref": "IAS 34:B12–B15"
        }
      ],
      "flow": [
        {
          "ar": "قدر الدخل والضريبة السنوية",
          "en": "Estimate annual income and tax"
        },
        {
          "ar": "حدد معدل كل نطاق",
          "en": "Determine each rate"
        },
        {
          "ar": "اطرح الضريبة المسجلة",
          "en": "Subtract tax already recognised"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "معدل اسمي 25%",
            "en": "Statutory 25%"
          },
          "treatment": {
            "ar": "قد لا يساوي المعدل السنوي الفعلي.",
            "en": "May differ from annual effective rate."
          },
          "ref": "IAS 34:B12"
        },
        {
          "item": {
            "ar": "دول مختلفة",
            "en": "Different jurisdictions"
          },
          "treatment": {
            "ar": "افصلها عند الإمكان، دون مقاصة غير مبررة.",
            "en": "Separate where practicable, no unjustified offset."
          },
          "ref": "IAS 34:B14"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تحديث معدل السنة",
            "en": "Update full-year rate"
          },
          "prompt": {
            "ar": "ربح الربع الأول 100,000 ومصروف ضريبة مسجل 20,000. ربح الربع الثاني 80,000 ومعدل السنة الفعلي المتوقع الآن 25% بسبب تغير التقدير؛ افترض أن كامل الضريبة جارية بلا دفعات أو بنود خاصة. قيد الربع الثاني غير مسجل.",
            "en": "Q1 profit 100,000 and recorded tax expense 20,000. Q2 profit 80,000; estimated annual effective rate now 25% due to estimate change. Assume all tax current, no payments or special items. Q2 entry unposted."
          },
          "calculation": [
            {
              "math": "100,000 + 80,000 = 180,000"
            },
            {
              "math": "180,000 × 25% = 45,000"
            },
            {
              "math": "45,000 − 20,000 = 25,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف ضريبة دخل جارية",
                "en": "Current income tax expense"
              },
              "debit": 25000,
              "credit": 0
            },
            {
              "account": {
                "ar": "ضريبة دخل مستحقة",
                "en": "Income tax payable"
              },
              "debit": 0,
              "credit": 25000
            }
          ],
          "ref": "IAS 34:30(c),B12–B13"
        },
        {
          "title": {
            "ar": "دولتان بمعدلين",
            "en": "Two jurisdictions"
          },
          "prompt": {
            "ar": "أرباح نصف السنة في دولة أ 120,000 ومعدل فعلي سنوي مقدر 20%، ودولة ب 80,000 بمعدل 30%؛ لا مقاصة أو بنود خاصة، كلها ضريبة جارية، لا سجل سابق ولا دفعات. احسب القيد.",
            "en": "Half-year profits in jurisdiction A 120,000 at estimated annual effective rate 20%, and B 80,000 at 30%; no offset or special items, all current tax, no prior entries or payments. Calculate entry."
          },
          "calculation": [
            {
              "math": "120,000 × 20% = 24,000"
            },
            {
              "math": "80,000 × 30% = 24,000"
            },
            {
              "math": "24,000 + 24,000 = 48,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف ضريبة دخل جارية",
                "en": "Current income tax expense"
              },
              "debit": 48000,
              "credit": 0
            },
            {
              "account": {
                "ar": "ضريبة مستحقة - أ",
                "en": "Tax payable - A"
              },
              "debit": 0,
              "credit": 24000
            },
            {
              "account": {
                "ar": "ضريبة مستحقة - ب",
                "en": "Tax payable - B"
              },
              "debit": 0,
              "credit": 24000
            }
          ],
          "ref": "IAS 34:B14"
        }
      ],
      "takeaways": [
        {
          "ar": "الضريبة المرحلية تعتمد تقدير السنة لا مجرد الربع",
          "en": "Interim tax uses annual estimate, not quarter alone"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التقدير السنوي ينسق أثر الشرائح والاختلافات الضريبية.",
          "en": "Annual estimate coordinates tax scale and differences."
        },
        "trap": {
          "ar": "لا تعترف بمصروف متراكم مرتين.",
          "en": "Do not recognise cumulative expense twice."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الربح المتراكم",
              "en": "YTD profit"
            },
            {
              "ar": "الضريبة المتراكمة",
              "en": "YTD tax"
            },
            {
              "ar": "مصروف الربع الثاني",
              "en": "Q2 expense"
            }
          ],
          "why": {
            "ar": "المعدل المحدث يطبق على المتراكم ويصحح الفرق في الربع الجاري دون إعادة كتابة تقدير الربع الأول.",
            "en": "Apply updated rate YTD and recognise difference in current quarter, without rewriting Q1 estimate."
          }
        },
        {
          "steps": [
            {
              "ar": "ضريبة أ",
              "en": "Country A tax"
            },
            {
              "ar": "ضريبة ب",
              "en": "Country B tax"
            },
            {
              "ar": "المجموع",
              "en": "Total"
            }
          ],
          "why": {
            "ar": "لا تستخدم متوسطاً غير مرجح إذا تتوفر المعدلات المنفصلة.",
            "en": "Do not use an unweighted average if separate rates are available."
          }
        }
      ],
      "exam": {
        "ar": "أظهر المعدل والأساس والمتراكم والفرق الجاري.",
        "en": "Show rate, base, cumulative tax and current difference."
      }
    }
  },
  {
    "sheet": {
      "id": "ias34-seasonal-revenue",
      "title": {
        "ar": "الإيراد الموسمي وعدم التمهيد",
        "en": "Seasonal revenue and no smoothing"
      },
      "summary": {
        "ar": "لا تستبق أو تؤجل إيرادات موسمية إذا لم يكن ذلك مقبولاً عند نهاية السنة؛ اعترف وفق استيفاء شروط المعيار المعني.",
        "en": "Do not anticipate or defer seasonal revenue if not appropriate at annual year-end; recognise when relevant standard's criteria are satisfied."
      },
      "rules": [
        {
          "title": {
            "ar": "الإيرادات",
            "en": "Revenue"
          },
          "detail": {
            "ar": "الموسمية لا تبرر الاعتراف قبل انتقال السيطرة أو تقديم الخدمة وفق IFRS15.",
            "en": "Seasonality does not justify recognition before control transfer or service under IFRS 15."
          },
          "ref": "IAS 34:37–38; IFRS 15:31"
        },
        {
          "title": {
            "ar": "الإفصاح",
            "en": "Disclosure"
          },
          "detail": {
            "ar": "اشرح موسمية العمليات وأثرها؛ المنشآت شديدة الموسمية تشجع على معلومات 12 شهراً المناظرة.",
            "en": "Explain seasonal effects; highly seasonal entities are encouraged to provide rolling 12-month comparative information."
          },
          "ref": "IAS 34:16A(b),21"
        }
      ],
      "flow": [
        {
          "ar": "حدد العقد والأداء",
          "en": "Identify contract and performance"
        },
        {
          "ar": "اعترف بمقدار الأداء الفعلي",
          "en": "Recognise actual performance"
        },
        {
          "ar": "اشرح الموسمية بالإيضاحات",
          "en": "Explain seasonality in notes"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إيراد موسمي متوقع",
            "en": "Expected seasonal revenue"
          },
          "treatment": {
            "ar": "لا يسجل لمجرد موازنة الأرباع.",
            "en": "Not recorded merely to smooth quarters."
          },
          "ref": "IAS 34:37"
        },
        {
          "item": {
            "ar": "قسط مقبوض مسبقاً",
            "en": "Advance received"
          },
          "treatment": {
            "ar": "التزام عقد حتى الوفاء بالأداء وفق IFRS15.",
            "en": "Contract liability until performance under IFRS 15."
          },
          "ref": "IFRS 15:106"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حجوزات موسم الصيف",
            "en": "Summer bookings"
          },
          "prompt": {
            "ar": "شركة استلمت 90,000 في مارس لخدمات ستؤدى كاملة في يوليو؛ لا أداء حتى مارس، ولا حق إيراد قبل الخدمة. القيد غير مسجل. توقع الإيراد السنوي 360,000.",
            "en": "Entity receives 90,000 in March for services delivered wholly in July; no performance through March or revenue entitlement before service. Entry unposted. Forecast annual revenue 360,000."
          },
          "calculation": [
            {
              "math": "0"
            },
            {
              "math": "90,000"
            },
            {
              "math": "360,000 ÷ 4 = 90,000 ≠ Q1 revenue"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "نقد",
                "en": "Cash"
              },
              "debit": 90000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام عقد",
                "en": "Contract liability"
              },
              "debit": 0,
              "credit": 90000
            }
          ],
          "ref": "IAS 34:37; IFRS 15:106"
        }
      ],
      "takeaways": [
        {
          "ar": "اعترف بالأداء لا المتوسط الموسمي",
          "en": "Recognise performance, not seasonal average"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الموسمية حقيقة اقتصادية يجب أن تظهر.",
          "en": "Seasonality is economic reality to be shown."
        },
        "trap": {
          "ar": "لا تقس الإيراد السنوي على أربعة بلا أساس.",
          "en": "Do not divide annual revenue by four without basis."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الإيراد حتى مارس",
              "en": "Revenue to March"
            },
            {
              "ar": "التزام العقد",
              "en": "Contract liability"
            },
            {
              "ar": "لا تمهيد",
              "en": "No smoothing"
            }
          ],
          "why": {
            "ar": "المبلغ المقبوض يمثل التزام خدمة مستقبلية؛ التوقع السنوي لا يخلق إيراداً حالياً.",
            "en": "Receipt represents future service obligation; full-year forecast creates no current revenue."
          }
        }
      ],
      "exam": {
        "ar": "قارن الأداء المكتسب بالنقد والتوقع السنوي.",
        "en": "Compare earned performance with cash and full-year forecast."
      }
    }
  },
  {
    "sheet": {
      "id": "ias34-uneven-costs",
      "title": {
        "ar": "التكاليف غير المنتظمة",
        "en": "Uneven costs"
      },
      "summary": {
        "ar": "استبق أو أجل تكلفة غير منتظمة فقط إن كانت المعالجة نفسها مناسبة عند نهاية السنة؛ لا تنشئ أصولاً أو التزامات لمجرد تمهيد الأرباح.",
        "en": "Anticipate or defer uneven costs only if same treatment would be appropriate at annual year-end; no invented asset or liability to smooth profits."
      },
      "rules": [
        {
          "title": {
            "ar": "الالتزام الحالي",
            "en": "Present obligation"
          },
          "detail": {
            "ar": "لا مخصص لتكاليف التشغيل المستقبلية لمجرد التخطيط؛ يلزم التزام قائم وفق IAS37.",
            "en": "No provision for future operating costs merely planned; present obligation required by IAS 37."
          },
          "ref": "IAS 34:39; IAS 37:14"
        },
        {
          "title": {
            "ar": "خدمة مدفوعة مقدماً",
            "en": "Prepaid service"
          },
          "detail": {
            "ar": "إذا نشأ أصل حق في خدمة مستقبلية، وزع المصروف عند الاستهلاك لا عند الدفع فقط.",
            "en": "If a right to future service creates asset, expense as consumed rather than solely on payment."
          },
          "ref": "IAS 34:39; applicable recognition principles"
        }
      ],
      "flow": [
        {
          "ar": "حدد هل الخدمة استهلكت",
          "en": "Check whether service consumed"
        },
        {
          "ar": "اختبر وجود أصل أو التزام",
          "en": "Test asset or liability"
        },
        {
          "ar": "أثبت الجزء المستحق",
          "en": "Recognise earned/incurred part"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "صيانة مخططة مستقبلاً",
            "en": "Planned future maintenance"
          },
          "treatment": {
            "ar": "لا تستحق قبل الخدمة إذا لا التزام قائم.",
            "en": "No accrual before service absent present obligation."
          },
          "ref": "IAS 37:14"
        },
        {
          "item": {
            "ar": "تأمين مدفوع مقدماً",
            "en": "Prepaid insurance"
          },
          "treatment": {
            "ar": "أصل يستنفد مع التغطية.",
            "en": "Asset consumed over coverage."
          },
          "ref": "IAS 34:39"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "قسط تأمين سنوي",
            "en": "Annual insurance premium"
          },
          "prompt": {
            "ar": "دفعت شركة 48,000 في 1 يناير لتغطية متساوية 12 شهراً. حتى مارس لا قيود مسجلة. الصيانة المخططة في سبتمبر 24,000 لا عقد ملزم أو خدمة أو التزام حالي. احسب قيود مارس.",
            "en": "Entity pays 48,000 on 1 January for even 12-month cover. Through March no entries posted. Planned September maintenance 24,000 has no binding contract, service or present obligation. Calculate March entries."
          },
          "calculation": [
            {
              "math": "48,000 × 3 ÷ 12 = 12,000"
            },
            {
              "math": "48,000 − 12,000 = 36,000"
            },
            {
              "math": "0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "تأمين مدفوع مقدماً: الدفع",
                "en": "Prepaid insurance: payment"
              },
              "debit": 48000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 48000
            },
            {
              "account": {
                "ar": "مصروف تأمين: الاستهلاك",
                "en": "Insurance expense: consumption"
              },
              "debit": 12000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تأمين مدفوع مقدماً: الاستهلاك",
                "en": "Prepaid insurance: consumption"
              },
              "debit": 0,
              "credit": 12000
            }
          ],
          "ref": "IAS 34:39; IAS 37:14"
        }
      ],
      "takeaways": [
        {
          "ar": "التوزيع المقبول يتبع أصل الخدمة أو الالتزام الحقيقي",
          "en": "Valid allocation follows service asset or actual obligation"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "غياب الالتزام يعني أن التمهيد يخالف الاعتراف.",
          "en": "No obligation means smoothing breaches recognition."
        },
        "trap": {
          "ar": "لا تسجل كل تكاليف السنة مقدماً.",
          "en": "Do not accrue all annual costs in advance."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "مصروف تغطية ثلاثة أشهر",
              "en": "Three-month cover expense"
            },
            {
              "ar": "الأصل المدفوع مقدماً",
              "en": "Prepayment"
            },
            {
              "ar": "مخصص الصيانة",
              "en": "Maintenance provision"
            }
          ],
          "why": {
            "ar": "قيدان منفصلان للدفع ثم الاستهلاك؛ لا استحقاق للصيانة لمجرد خطة مستقبلية.",
            "en": "Separate payment and consumption entries; no accrual for mere future maintenance plan."
          }
        }
      ],
      "exam": {
        "ar": "اعرض الجزء المستهلك والمتبقي واختبر الالتزام.",
        "en": "Show consumed and remaining portion and test obligation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias34-impairment",
      "title": {
        "ar": "الانخفاض في الفترات المرحلية",
        "en": "Interim impairment"
      },
      "summary": {
        "ar": "طبق اختبار الانخفاض نفسه كما في السنوي؛ IFRIC10 يمنع عكس خسارة شهرة اعترف بها في فترة مرحلية سابقة.",
        "en": "Apply the same impairment test as annually; IFRIC 10 prohibits reversal of goodwill impairment recognised in an earlier interim period."
      },
      "rules": [
        {
          "title": {
            "ar": "الاختبار",
            "en": "Testing"
          },
          "detail": {
            "ar": "إذا ظهرت مؤشرات انخفاض عند التقرير المرحلي طبق IAS36؛ اختبارات الشهرة الإلزامية تبقى حسب المعيار.",
            "en": "If impairment indicators arise at interim reporting, apply IAS 36; mandatory goodwill testing remains under that standard."
          },
          "ref": "IAS 34:28; IAS 36:9–10"
        },
        {
          "title": {
            "ar": "الشهرة",
            "en": "Goodwill"
          },
          "detail": {
            "ar": "لا تعكس خسارة شهرة سابقة سواء جاء التحسن في نفس السنة أو لاحقاً.",
            "en": "Do not reverse previous goodwill impairment even if recovery comes later in same year."
          },
          "ref": "IFRIC 10:8; IAS 36:124"
        },
        {
          "title": {
            "ar": "أصول أخرى",
            "en": "Other assets"
          },
          "detail": {
            "ar": "قد يعكس انخفاض أصل غير شهرة إذا استوفيت IAS36، مع سقف الرصيد الذي كان سيظهر دون الخسارة.",
            "en": "Other-asset impairment may be reversed when IAS 36 criteria are met, capped at no-impairment carrying amount."
          },
          "ref": "IAS 36:110–117"
        }
      ],
      "flow": [
        {
          "ar": "حدد الأصل والمؤشر",
          "en": "Identify asset and indicator"
        },
        {
          "ar": "احسب القيمة القابلة للاسترداد",
          "en": "Compute recoverable amount"
        },
        {
          "ar": "اختبر جواز العكس والسقف",
          "en": "Test reversal eligibility and cap"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "شهرة",
            "en": "Goodwill"
          },
          "treatment": {
            "ar": "عدم العكس إلزامي.",
            "en": "Reversal prohibited."
          },
          "ref": "IFRIC 10:8"
        },
        {
          "item": {
            "ar": "آلة غير شهرة",
            "en": "Non-goodwill machine"
          },
          "treatment": {
            "ar": "عكس مشروط مع سقف بعد الإهلاك المفترض.",
            "en": "Conditional reversal capped after hypothetical depreciation."
          },
          "ref": "IAS 36:117"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "شهرة خلال السنة",
            "en": "Interim goodwill impairment"
          },
          "prompt": {
            "ar": "في يونيو وحدة CGU قيمتها الدفترية 500,000 منها شهرة 90,000، قيمة قابلة للاسترداد 440,000. الخسارة غير مسجلة بعد. في ديسمبر ارتفعت القيمة القابلة للاسترداد إلى 530,000، لا تغير آخر أو ضريبة. احسب الانخفاض والعكس.",
            "en": "In June CGU carrying amount 500,000 includes goodwill 90,000, recoverable amount 440,000. Loss unposted. In December recoverable amount rises to 530,000, no other changes or tax. Compute impairment and reversal."
          },
          "calculation": [
            {
              "math": "500,000 − 440,000 = 60,000"
            },
            {
              "math": "90,000 − 60,000 = 30,000"
            },
            {
              "math": "0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف انخفاض شهرة",
                "en": "Goodwill impairment expense"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "شهرة",
                "en": "Goodwill"
              },
              "debit": 0,
              "credit": 60000
            }
          ],
          "ref": "IFRIC 10:8; IAS 36:104,124"
        },
        {
          "title": {
            "ar": "عكس انخفاض آلة",
            "en": "Machine impairment reversal"
          },
          "prompt": {
            "ar": "آلة نموذج تكلفة بعد انخفاض سابق، قيمتها الدفترية في يونيو 70,000 بعد الإهلاك؛ دون الانخفاض كانت ستبلغ 85,000. القيمة القابلة للاسترداد المحدثة 95,000، ويثبت تغير التقديرات المؤهل للعكس؛ لا ضريبة والقيد غير مسجل.",
            "en": "Cost-model machine previously impaired, carrying amount in June 70,000 after depreciation; without impairment it would be 85,000. Updated recoverable amount 95,000 and qualifying change in estimates established; no tax, entry unposted."
          },
          "calculation": [
            {
              "math": "95,000 − 70,000 = 25,000"
            },
            {
              "math": "85,000 − 70,000 = 15,000"
            },
            {
              "math": "min(25,000; 15,000) = 15,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "آلة أو مجمع الانخفاض",
                "en": "Machine or accumulated impairment"
              },
              "debit": 15000,
              "credit": 0
            },
            {
              "account": {
                "ar": "عكس خسارة انخفاض في الربح أو الخسارة",
                "en": "Impairment reversal in P/L"
              },
              "debit": 0,
              "credit": 15000
            }
          ],
          "ref": "IAS 36:110–119; IFRIC 10:8"
        }
      ],
      "takeaways": [
        {
          "ar": "افصل الشهرة عن باقي الأصول",
          "en": "Distinguish goodwill from other assets"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "القياس المرحلي لا يلغي اختبار الانخفاض أو قواعد العكس.",
          "en": "Interim measurement does not remove impairment or reversal rules."
        },
        "trap": {
          "ar": "لا تعكس الشهرة عند تحسن السوق.",
          "en": "Do not reverse goodwill when market improves."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "خسارة يونيو",
              "en": "June loss"
            },
            {
              "ar": "الشهرة المتبقية",
              "en": "Remaining goodwill"
            },
            {
              "ar": "عكس ديسمبر",
              "en": "December reversal"
            }
          ],
          "why": {
            "ar": "تثبت الخسارة في يونيو، ولا قيد عكس في ديسمبر رغم التحسن؛ لا ينتظر الاختبار حتى السنة.",
            "en": "Recognise loss in June, no December reversal despite recovery; do not postpone testing to year-end."
          }
        },
        {
          "steps": [
            {
              "ar": "التحسن المحتمل",
              "en": "Potential recovery"
            },
            {
              "ar": "سقف العكس",
              "en": "Reversal cap"
            },
            {
              "ar": "العكس المسموح",
              "en": "Permitted reversal"
            }
          ],
          "why": {
            "ar": "السقف هو الرصيد المفترض بعد الإهلاك لا التكلفة الأصلية؛ IFRIC10 يتعلق بالشهرة، فلا يعمم حظره على الآلة.",
            "en": "Cap is hypothetical depreciated amount, not original cost; IFRIC 10 concerns goodwill, do not extend prohibition to this machine."
          }
        }
      ],
      "exam": {
        "ar": "اعرض الخسارة وتخصيصها ثم اختبار العكس المستقل.",
        "en": "Show loss and allocation then independent reversal test."
      }
    }
  },
  {
    "sheet": {
      "id": "ias34-materiality",
      "title": {
        "ar": "الأهمية النسبية المرحلية",
        "en": "Interim materiality"
      },
      "summary": {
        "ar": "تقدر الأهمية النسبية وفق بيانات الفترة المرحلية لا السنة الكاملة وحدها، مع العوامل الكمية والنوعية.",
        "en": "Assess materiality using interim-period data rather than annual data alone, with quantitative and qualitative factors."
      },
      "rules": [
        {
          "title": {
            "ar": "أساس التقييم",
            "en": "Assessment basis"
          },
          "detail": {
            "ar": "تبحث الاعتراف والقياس والتصنيف والإفصاح وفق بيانات الفترة المرحلية؛ التقديرات قد تكون أكثر استخداماً.",
            "en": "Assess recognition, measurement, classification and disclosure against interim data; estimates may be more frequent."
          },
          "ref": "IAS 34:23–25"
        },
        {
          "title": {
            "ar": "الأحداث المهمة",
            "en": "Significant events"
          },
          "detail": {
            "ar": "اشرح المعاملات والأحداث المهمة للفهم منذ آخر نهاية سنوية، لا تكرر كل الإفصاحات السنوية غير المتغيرة.",
            "en": "Explain events material to understanding since last annual end; avoid repeating unchanged annual disclosures."
          },
          "ref": "IAS 34:15–15C"
        },
        {
          "title": {
            "ar": "الحكم",
            "en": "Judgment"
          },
          "detail": {
            "ar": "لا توجد نسبة آلية؛ طبيعة الحدث والظروف قد تجعل مبلغاً صغيراً مهماً.",
            "en": "No automatic percentage; nature and context can make small amounts material."
          },
          "ref": "IAS 34:23–25"
        }
      ],
      "flow": [
        {
          "ar": "حدد البيانات المرحلية",
          "en": "Identify interim data"
        },
        {
          "ar": "قيّم الحجم والطبيعة",
          "en": "Evaluate size and nature"
        },
        {
          "ar": "حدد إفصاحاً مفهوماً",
          "en": "Determine useful disclosure"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "نسبة للسنة الكاملة فقط",
            "en": "Full-year-only percentage"
          },
          "treatment": {
            "ar": "قد تخفي حدثاً مهماً في الربع.",
            "en": "May mask significant quarterly event."
          },
          "ref": "IAS 34:23"
        },
        {
          "item": {
            "ar": "خرق تعهد قرض",
            "en": "Loan covenant breach"
          },
          "treatment": {
            "ar": "قد يكون جوهرياً نوعياً ولو صغر أثر الربح.",
            "en": "May be qualitatively material even with small profit effect."
          },
          "ref": "IAS 34:15B"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حدث مهم في الربع",
            "en": "Significant quarterly event"
          },
          "prompt": {
            "ar": "تكلفة حدث تشغيلي غير عادي 18,000 مسجلة، ربح الربع قبلها 90,000، ربح السنة المتوقعة قبل الحدث 900,000. افترض أن نوع الحدث مهم للمستخدمين. احسب نسب المقارنة وناقش الإفصاح فقط.",
            "en": "Unusual operating event cost 18,000 posted; quarterly profit before it 90,000, projected annual profit before event 900,000. Assume event nature matters to users. Calculate benchmarks and discuss disclosure only."
          },
          "calculation": [
            {
              "math": "18,000 ÷ 90,000 = 20%"
            },
            {
              "math": "18,000 ÷ 900,000 = 2%"
            }
          ],
          "journals": [],
          "ref": "IAS 34:15–15B,23–25"
        }
      ],
      "takeaways": [
        {
          "ar": "الأهمية ليست نسبة ثابتة",
          "en": "Materiality is not a fixed percentage"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المستخدم يحتاج فهم أثر الحدث على المرحلة الحالية.",
          "en": "Users need to understand effect on current period."
        },
        "trap": {
          "ar": "لا تخفِ الحدث بسبب نسبة سنوية صغيرة.",
          "en": "Do not obscure event using small annual percentage."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "نسبة الربع",
              "en": "Quarter benchmark"
            },
            {
              "ar": "نسبة التوقع السنوي",
              "en": "Full-year forecast benchmark"
            }
          ],
          "why": {
            "ar": "لا قيد إضافي؛ 2% سنوية لا تنفي أهمية الحدث المرحلي؛ صف طبيعته وأثره، ولا تفترض حد 20% آلياً.",
            "en": "No additional entry; annual 2% does not negate interim materiality; explain nature and impact, not automatic 20% threshold."
          }
        }
      ],
      "exam": {
        "ar": "اذكر قياس الفترة وطبيعة الحدث وقرار الإفصاح.",
        "en": "State interim benchmark, nature and disclosure decision."
      }
    }
  },
  {
    "sheet": {
      "id": "ias34-notes-disclosures",
      "title": {
        "ar": "الإيضاحات والتغيرات وIFRS18",
        "en": "Notes, changes and IFRS 18"
      },
      "summary": {
        "ar": "الإيضاحات المرحلية تحدث ما تغير منذ السنوي الأخير؛ عند تطبيق IFRS18 تسري تعديلات IAS34 لإفصاح مقاييس الأداء المحددة من الإدارة.",
        "en": "Interim notes update changes since last annual reporting; when IFRS 18 is adopted, IAS 34 amendments require MPM disclosures."
      },
      "rules": [
        {
          "title": {
            "ar": "المعلومات المختارة",
            "en": "Selected notes"
          },
          "detail": {
            "ar": "السياسات وتغيراتها، الموسمية، الأحداث غير العادية، تغير التقديرات، إصدارات وسداد الديون والأسهم، التوزيعات، القطاعات عند الانطباق، وأحداث ما بعد الفترة والتغيرات في التركيب.",
            "en": "Policies and changes, seasonality, unusual items, estimate changes, debt/equity issues and repayments, dividends, applicable segments, subsequent events and composition changes."
          },
          "ref": "IAS 34:16A"
        },
        {
          "title": {
            "ar": "تقديرات في آخر فترة",
            "en": "Estimates in final interim period"
          },
          "detail": {
            "ar": "إذا تغير تقدير جوهري في آخر فترة مرحلية ولم ينشر تقرير منفصل عنها، افصح عن طبيعة ومبلغ التغير في السنوي.",
            "en": "If a material estimate changes in final interim period with no separate report for it, disclose nature and amount of change in annual statements."
          },
          "ref": "IAS 34:26"
        },
        {
          "title": {
            "ar": "MPM عند التطبيق",
            "en": "MPM upon adoption"
          },
          "detail": {
            "ar": "IFRS18 يسري للفترات السنوية من 1 يناير 2027 مع السماح بالتطبيق المبكر؛ عند تطبيقه افصح في التقرير المختصر عن معلومات MPM المطلوبة، بما فيها التسوية وأثر الضريبة وNCI عند الانطباق.",
            "en": "IFRS 18 effective for annual periods beginning 1 January 2027, early application permitted; on adoption disclose required MPM information in condensed report including reconciliation, tax and NCI effects where relevant."
          },
          "ref": "IAS 34:16A(m) amended; IFRS 18:117–125,C1"
        },
        {
          "title": {
            "ar": "التدفقات المختصرة",
            "en": "Condensed cash flows"
          },
          "detail": {
            "ar": "أظهر المجاميع والعناوين اللازمة، وأضف المعلومات الجوهرية كي لا يكون الاختصار مضللاً؛ طبق IAS7 المعدل عند تطبيق IFRS18.",
            "en": "Include necessary headings/subtotals and add material information to avoid misleading condensation; apply amended IAS 7 on adoption of IFRS 18."
          },
          "ref": "IAS 34:8,10; IAS 7"
        }
      ],
      "flow": [
        {
          "ar": "راجع تغيرات السنة حتى الآن",
          "en": "Review YTD changes"
        },
        {
          "ar": "اختبر جوهرية التقديرات والأحداث",
          "en": "Test estimate and event materiality"
        },
        {
          "ar": "حدد نسخة العرض المعمول بها",
          "en": "Identify applicable presentation version"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "MPM مؤهل بعد IFRS18",
            "en": "Qualifying MPM after IFRS 18"
          },
          "treatment": {
            "ar": "تسوية وشرح وفق IFRS18 في الإيضاحات المرحلية.",
            "en": "Reconciliation and explanation under IFRS 18 in interim notes."
          },
          "ref": "IAS 34:16A(m) amended"
        },
        {
          "item": {
            "ar": "قبل التطبيق",
            "en": "Before adoption"
          },
          "treatment": {
            "ar": "لا تنسب متطلبات تعديل MPM إلى IAS34 السابق تلقائياً.",
            "en": "Do not automatically attribute amended MPM rules to pre-adoption IAS 34."
          },
          "ref": "IFRS 18:C1"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تسوية مقياس الإدارة",
            "en": "MPM reconciliation"
          },
          "prompt": {
            "ar": "شركة تطبق IFRS18 اعتباراً من 2027. الربع: ربح تشغيلي IFRS 220,000؛ مقياس الربح التشغيلي المعدل منشور خارج القوائم ويستوفي تعريف MPM، يستبعد تكلفة إعادة هيكلة 30,000. الأثر الضريبي للبند 7,500، ولا NCI. الأرقام مسجلة؛ اعرض التسوية المطلوبة لهذا البند.",
            "en": "Entity adopts IFRS 18 from 2027. Quarter: IFRS operating profit 220,000; adjusted operating profit published outside statements qualifies as MPM and excludes restructuring cost 30,000. Item tax effect 7,500, no NCI. Amounts posted; show required reconciliation for this item."
          },
          "calculation": [
            {
              "math": "220,000"
            },
            {
              "math": "30,000"
            },
            {
              "math": "220,000 + 30,000 = 250,000"
            },
            {
              "math": "7,500; NCI = 0"
            }
          ],
          "journals": [],
          "ref": "IAS 34:16A(m) amended; IFRS 18:121–125"
        }
      ],
      "takeaways": [
        {
          "ar": "افصل العرض والإفصاح عن القيود المحاسبية",
          "en": "Separate presentation and disclosure from journal entries"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الإيضاح الصحيح يوصل التغيرات ذات الأثر دون إغراق القارئ.",
          "en": "Useful notes communicate important changes without overwhelming readers."
        },
        "trap": {
          "ar": "لا تدع MPM بديلاً عن مجاميع IFRS.",
          "en": "Do not present MPM as replacement for IFRS subtotals."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الربح التشغيلي IFRS",
              "en": "IFRS operating profit"
            },
            {
              "ar": "البند المضاف للمقياس",
              "en": "MPM reconciling item"
            },
            {
              "ar": "المقياس المعدل",
              "en": "Adjusted measure"
            },
            {
              "ar": "الإفصاح عن أثر الضريبة والملكية",
              "en": "Tax and NCI effects disclosed"
            }
          ],
          "why": {
            "ar": "لا قيد جديد؛ التسوية لا تغير الربح التشغيلي IFRS، وتعطي تفسير المقياس وطريقة حسابه وتوضح أنه يعكس رؤية الإدارة.",
            "en": "No new entry; reconciliation does not change IFRS operating profit; explain measure and calculation and identify it as management's view."
          }
        }
      ],
      "exam": {
        "ar": "حدد تاريخ التطبيق ثم اعرض التسوية والأثر الضريبي والملكية.",
        "en": "Establish adoption date then show reconciliation, tax and NCI impact."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
