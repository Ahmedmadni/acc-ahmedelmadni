import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original supplementary bilingual IFRS 7 disclosure examples, connected to IFRS 9 and IAS 32. Not an independently listed ACCA DipIFR Dec 2026–Jun 2027 standard. */
export const ifrs7Topics = [
  {
    "sheet": {
      "id": "ifrs7-scope-significance",
      "title": {
        "ar": "النطاق والأهمية",
        "en": "Scope and significance"
      },
      "summary": {
        "ar": "إفصاح تكميلي يوضح أثر الأدوات المالية لا يقيسها.",
        "en": "Supplementary disclosure explains the significance of instruments, not their measurement."
      },
      "rules": [
        {
          "title": {
            "ar": "الهدف",
            "en": "Purpose"
          },
          "detail": {
            "ar": "اشرح حجم الأدوات وأثرها المالي ومخاطرها.",
            "en": "Explain instrument significance and exposure to risks."
          },
          "ref": "IFRS 7:1,7,31"
        },
        {
          "title": {
            "ar": "النطاق",
            "en": "Scope"
          },
          "detail": {
            "ar": "يشمل الأدوات المعترف بها وغير المعترف بها ضمن النطاق مع الاستثناءات؛ راجع الإفصاحات الخاصة بالمشاركات في IFRS 12.",
            "en": "Includes recognized and unrecognized instruments within scope, subject to exceptions; see IFRS 12 for interests in other entities."
          },
          "ref": "IFRS 7:3–5"
        },
        {
          "title": {
            "ar": "فئات الإفصاح",
            "en": "Classes"
          },
          "detail": {
            "ar": "اجمع أدوات ذات خصائص متشابهة واربط الفئات ببنود قائمة المركز المالي.",
            "en": "Group similar characteristics and reconcile classes to statement line items."
          },
          "ref": "IFRS 7:6"
        }
      ],
      "flow": [
        {
          "ar": "تحقق من نطاق الأداة.",
          "en": "Check instrument scope."
        },
        {
          "ar": "حدد فئة الإفصاح.",
          "en": "Identify disclosure class."
        },
        {
          "ar": "طابقها بالمركز المالي.",
          "en": "Reconcile to statement balances."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الهدف",
            "en": "Purpose"
          },
          "treatment": {
            "ar": "اشرح حجم الأدوات وأثرها المالي ومخاطرها.",
            "en": "Explain instrument significance and exposure to risks."
          },
          "ref": "IFRS 7:1,7,31"
        },
        {
          "item": {
            "ar": "النطاق",
            "en": "Scope"
          },
          "treatment": {
            "ar": "يشمل الأدوات المعترف بها وغير المعترف بها ضمن النطاق مع الاستثناءات؛ راجع الإفصاحات الخاصة بالمشاركات في IFRS 12.",
            "en": "Includes recognized and unrecognized instruments within scope, subject to exceptions; see IFRS 12 for interests in other entities."
          },
          "ref": "IFRS 7:3–5"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مطابقة فئات الأدوات",
            "en": "Reconcile instrument classes"
          },
          "prompt": {
            "ar": "تظهر المدينون 460,000 ريال منهم 410,000 تجاري و50,000 سلفة تعاقدية نقدية. يوجد وديعة 120,000. الأرصدة صافية بعد المخصصات. أعد مطابقة إفصاح.",
            "en": "Receivables show SAR 460,000, comprising 410,000 trade and a 50,000 contractual cash advance. Deposit is 120,000. Balances are net of allowances. Prepare a disclosure reconciliation."
          },
          "calculation": [
            {
              "math": "410,000 + 50,000 = 460,000"
            },
            {
              "math": "460,000 + 120,000 = 580,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 7:6–8"
        }
      ],
      "takeaways": [
        {
          "ar": "تحقق من نطاق الأداة.",
          "en": "Check instrument scope."
        },
        {
          "ar": "طابقها بالمركز المالي.",
          "en": "Reconcile to statement balances."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "إفصاح تكميلي يوضح أثر الأدوات المالية لا يقيسها.",
          "en": "Supplementary disclosure explains the significance of instruments, not their measurement."
        },
        "trap": {
          "ar": "لا تخلط الفئة المحاسبية مع فئة مخاطر متجانسة.",
          "en": "Do not confuse measurement categories with homogeneous disclosure classes."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "طابق بند المدينين.",
              "en": "Reconcile receivables."
            },
            {
              "ar": "إجمالي الفئات الثلاث.",
              "en": "Total three classes."
            }
          ],
          "why": {
            "ar": "هذا تحليل إفصاح لا قيد. فئة السلفة هنا حق تعاقدي في نقد لا دفعة مقدمة لبضائع.",
            "en": "This is a disclosure analysis, no entry. The advance is a contractual cash right, not a prepayment for goods."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: حدد فئات الأدوات وفق طبيعتها وقياسها، ثم SHOW تسوية الإيضاح مع المركز المالي؛ اشرح أثرها دون تغيير القياس.",
        "en": "Supplementary, not independently examined: Identify instrument classes and measurement, then SHOW the note-to-statement reconciliation; explain significance without changing measurement."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs7-categories-performance",
      "title": {
        "ar": "الفئات والأداء المالي",
        "en": "Categories and performance"
      },
      "summary": {
        "ar": "اربط القيم الدفترية والدخل بمواقع العرض.",
        "en": "Connect carrying amounts and income to presentation locations."
      },
      "rules": [
        {
          "title": {
            "ar": "فئات IFRS9",
            "en": "IFRS9 categories"
          },
          "detail": {
            "ar": "اعرض القيم حسب فئات القياس ذات الصلة، ولا تعيد تصنيف أداة لمجرد الإفصاح.",
            "en": "Present carrying amounts by applicable measurement category; disclosure does not reclassify instruments."
          },
          "ref": "IFRS 7:8"
        },
        {
          "title": {
            "ar": "الأداء",
            "en": "Performance"
          },
          "detail": {
            "ar": "بيّن المكاسب والخسائر الصافية حسب الفئة والفوائد بطريقة الفائدة الفعلية حيث تنطبق.",
            "en": "Show net gains/losses by category and applicable EIR interest amounts."
          },
          "ref": "IFRS 7:20"
        },
        {
          "title": {
            "ar": "حقوق ملكية FVOCI",
            "en": "Equity FVOCI"
          },
          "detail": {
            "ar": "اشرح اختيار العرض في OCI وأسباب الاختيار وتوزيعات الأرباح والتصرفات حيث تنطبق.",
            "en": "Explain the OCI election, reasons, dividends and disposals where applicable."
          },
          "ref": "IFRS 7:11A–11B"
        }
      ],
      "flow": [
        {
          "ar": "اقرأ فئة IFRS9 أولا.",
          "en": "Read IFRS9 category first."
        },
        {
          "ar": "اجمع الأرصدة والدخل.",
          "en": "Aggregate balances and income."
        },
        {
          "ar": "افصل الربح وOCI.",
          "en": "Separate profit and OCI."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "فئات IFRS9",
            "en": "IFRS9 categories"
          },
          "treatment": {
            "ar": "اعرض القيم حسب فئات القياس ذات الصلة، ولا تعيد تصنيف أداة لمجرد الإفصاح.",
            "en": "Present carrying amounts by applicable measurement category; disclosure does not reclassify instruments."
          },
          "ref": "IFRS 7:8"
        },
        {
          "item": {
            "ar": "الأداء",
            "en": "Performance"
          },
          "treatment": {
            "ar": "بيّن المكاسب والخسائر الصافية حسب الفئة والفوائد بطريقة الفائدة الفعلية حيث تنطبق.",
            "en": "Show net gains/losses by category and applicable EIR interest amounts."
          },
          "ref": "IFRS 7:20"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "جدول أرصدة حسب القياس",
            "en": "Measurement-category schedule"
          },
          "prompt": {
            "ar": "بعد IFRS9: قروض مدينة بالتكلفة المطفأة 480,000، سندات دين FVOCI 200,000، أسهم تداول FVTPL 70,000، وقرض دائن بالتكلفة المطفأة 310,000. اجمع دون مقاصة.",
            "en": "After IFRS 9: amortised-cost receivables 480,000, debt FVOCI 200,000, trading equities FVTPL 70,000 and amortised-cost borrowing 310,000. Summarize without offsetting."
          },
          "calculation": [
            {
              "math": "480,000 + 200,000 + 70,000 = 750,000"
            },
            {
              "math": "310,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 7:8"
        },
        {
          "title": {
            "ar": "مكان الأثر",
            "en": "Location of effects"
          },
          "prompt": {
            "ar": "الفوائد الفعلية لقرض 24,000، خسارة ECL 3,000، ربح تداول 7,000، وزيادة قيمة سهم غير متداول اختير له FVOCI 9,000؛ كله معترف به بالفعل. اعرض الأثر قبل الضريبة.",
            "en": "Loan EIR interest 24,000, ECL loss 3,000, trading gain 7,000 and increase on a non-trading equity elected FVOCI 9,000, already recognized. Show pre-tax effects."
          },
          "calculation": [
            {
              "math": "24,000 - 3,000 + 7,000 = 28,000"
            },
            {
              "math": "9,000"
            },
            {
              "math": "28,000 + 9,000 = 37,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 7:20; IFRS 9:5.7"
        }
      ],
      "takeaways": [
        {
          "ar": "اقرأ فئة IFRS9 أولا.",
          "en": "Read IFRS9 category first."
        },
        {
          "ar": "افصل الربح وOCI.",
          "en": "Separate profit and OCI."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اربط القيم الدفترية والدخل بمواقع العرض.",
          "en": "Connect carrying amounts and income to presentation locations."
        },
        "trap": {
          "ar": "لا تستنتج سياسة قياس جديدة من جدول الفئات.",
          "en": "Do not infer a new measurement policy from a category table."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إجمالي الأصول المالية.",
              "en": "Total financial assets."
            },
            {
              "ar": "الالتزامات المالية منفصلة.",
              "en": "Financial liabilities separately."
            }
          ],
          "why": {
            "ar": "لا قيد؛ الفصل حسب فئة القياس هو غرض الجدول.",
            "en": "No entry; the table separates measurement categories."
          }
        },
        {
          "steps": [
            {
              "ar": "أثر الربح أو الخسارة.",
              "en": "Profit or loss effect."
            },
            {
              "ar": "أثر OCI.",
              "en": "OCI effect."
            },
            {
              "ar": "الأثر الشامل الإجمالي.",
              "en": "Total comprehensive effect."
            }
          ],
          "why": {
            "ar": "اعرض المسارات منفصلة؛ لا تكرر القيود ولا تعيد تدوير ربح السهم إلى الربح أو الخسارة.",
            "en": "Show routes separately; do not duplicate entries or recycle equity FVOCI gains."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: SHOW الأصول والالتزامات حسب فئة IFRS9 دون مقاصة؛ افصل أثر الربح أو الخسارة عن OCI واذكر المبالغ المسجلة.",
        "en": "Supplementary, not independently examined: SHOW assets and liabilities by IFRS9 category without offsetting; separate P/L from OCI and identify recognised amounts."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs7-credit-risk",
      "title": {
        "ar": "مخاطر الائتمان والضمان",
        "en": "Credit exposure and collateral"
      },
      "summary": {
        "ar": "اشرح عدم السداد والتركيزات وسياسات الضمان.",
        "en": "Explain default exposure, concentrations and collateral policies."
      },
      "rules": [
        {
          "title": {
            "ar": "سياسة المخاطر",
            "en": "Risk policy"
          },
          "detail": {
            "ar": "اشرح مصادر الخطر وكيف يدار وكيف تراقب التركيزات والمدفوعات المتأخرة.",
            "en": "Explain sources, management and monitoring of concentrations and arrears."
          },
          "ref": "IFRS 7:33–35B"
        },
        {
          "title": {
            "ar": "بيانات التعرض",
            "en": "Exposure data"
          },
          "detail": {
            "ar": "حلل التعرض حسب درجات مخاطر الائتمان وفئات الأدوات؛ لا تخلط الإجمالي والصافي.",
            "en": "Analyse credit exposure by credit-risk grading and instrument class; distinguish gross from net."
          },
          "ref": "IFRS 7:35M–35N"
        },
        {
          "title": {
            "ar": "الضمانات",
            "en": "Collateral"
          },
          "detail": {
            "ar": "صف طبيعة الضمان وجودته وتأثيره حيث ينطبق، وليس طرحه تلقائيا من الرصيد الدفتري.",
            "en": "Describe collateral nature, quality and effects as applicable; do not automatically net it from carrying amounts."
          },
          "ref": "IFRS 7:35K–35L,36"
        }
      ],
      "flow": [
        {
          "ar": "استخرج التعرض قبل الضمان.",
          "en": "Extract exposure before collateral."
        },
        {
          "ar": "حلل التركزات.",
          "en": "Analyse concentrations."
        },
        {
          "ar": "صف الحماية ولا تقاصص.",
          "en": "Describe protection without netting."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "سياسة المخاطر",
            "en": "Risk policy"
          },
          "treatment": {
            "ar": "اشرح مصادر الخطر وكيف يدار وكيف تراقب التركيزات والمدفوعات المتأخرة.",
            "en": "Explain sources, management and monitoring of concentrations and arrears."
          },
          "ref": "IFRS 7:33–35B"
        },
        {
          "item": {
            "ar": "بيانات التعرض",
            "en": "Exposure data"
          },
          "treatment": {
            "ar": "حلل التعرض حسب درجات مخاطر الائتمان وفئات الأدوات؛ لا تخلط الإجمالي والصافي.",
            "en": "Analyse credit exposure by credit-risk grading and instrument class; distinguish gross from net."
          },
          "ref": "IFRS 7:35M–35N"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "التركز الجغرافي",
            "en": "Geographic concentration"
          },
          "prompt": {
            "ar": "إجمالي المدينين التعاقديين 1,000,000: منطقة ألف 600,000 ومنطقة باء 400,000. مخصص إجمالي 30,000 وضمانات اسمية 200,000، لا حق مقاصة. احسب التركيز والصافي.",
            "en": "Gross contractual receivables 1,000,000: region A 600,000 and region B 400,000. Total allowance 30,000 and nominal collateral 200,000, with no offset right. Calculate concentration and net balance."
          },
          "calculation": [
            {
              "math": "600,000 / 1,000,000 = 60%"
            },
            {
              "math": "400,000 / 1,000,000 = 40%"
            },
            {
              "math": "1,000,000 - 30,000 = 970,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 7:34,35K–35M"
        }
      ],
      "takeaways": [
        {
          "ar": "استخرج التعرض قبل الضمان.",
          "en": "Extract exposure before collateral."
        },
        {
          "ar": "صف الحماية ولا تقاصص.",
          "en": "Describe protection without netting."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اشرح عدم السداد والتركيزات وسياسات الضمان.",
          "en": "Explain default exposure, concentrations and collateral policies."
        },
        "trap": {
          "ar": "الضمان ليس مقاصة؛ والخسارة المتوقعة ليست قيمة الضمان.",
          "en": "Collateral is not offsetting; ECL is not the collateral amount."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "تركيز ألف من الإجمالي.",
              "en": "Region A concentration."
            },
            {
              "ar": "تركيز باء.",
              "en": "Region B concentration."
            },
            {
              "ar": "الصافي بعد مخصص الخسارة.",
              "en": "Net after allowance."
            }
          ],
          "why": {
            "ar": "لا تخفض الرصيد بمبلغ الضمان؛ اشرح حماية الائتمان ومخاطر التركز في الإيضاح.",
            "en": "Do not reduce carrying amount by collateral; explain credit protection and concentration in the note."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: SHOW التعرض الإجمالي ونسب التركّز والمخصص وصافي القيمة الدفترية؛ لا تخصم الضمانات الاسمية وكأنها مقاصة.",
        "en": "Supplementary, not independently examined: SHOW gross exposure, concentration percentages, allowance and net carrying amount; do not subtract nominal collateral as if it were offsetting."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs7-ecl-reconciliation",
      "title": {
        "ar": "مطابقة مخصص الخسائر المتوقعة",
        "en": "ECL allowance reconciliation"
      },
      "summary": {
        "ar": "اربط رصيد المخصص في بداية الفترة ونهايتها حسب أساس القياس.",
        "en": "Reconcile opening and closing loss allowances by measurement basis."
      },
      "rules": [
        {
          "title": {
            "ar": "مطابقة المخصص",
            "en": "Allowance bridge"
          },
          "detail": {
            "ar": "أظهر التغيرات حسب أساس 12 شهر أو العمر أو الأصول المتعثرة المناسبة، مع شرح الأسباب.",
            "en": "Show movements by appropriate 12-month, lifetime or credit-impaired basis with reasons."
          },
          "ref": "IFRS 7:35H–35I"
        },
        {
          "title": {
            "ar": "الافتراضات",
            "en": "Assumptions"
          },
          "detail": {
            "ar": "اشرح التقييم والانتقال بين المراحل ومعلومات المستقبل والشطب.",
            "en": "Explain assessment, stage migration, forward-looking information and write-offs."
          },
          "ref": "IFRS 7:35F–35G"
        },
        {
          "title": {
            "ar": "النهج المبسط",
            "en": "Simplified approach"
          },
          "detail": {
            "ar": "يمكن استخدام مصفوفة مخصصات عمرية لمديني التجارة وفق IFRS9، مع الإفصاح عن الفئات المناسبة.",
            "en": "A lifetime provision matrix may be used for trade receivables under IFRS9; disclose applicable classes."
          },
          "ref": "IFRS 7:35N; IFRS 9:5.5.15"
        }
      ],
      "flow": [
        {
          "ar": "حدد أساس خسائر الائتمان.",
          "en": "Identify credit-loss basis."
        },
        {
          "ar": "طابق الحركة والمراحل.",
          "en": "Reconcile movements and stages."
        },
        {
          "ar": "افصل قياس IFRS9 عن إفصاح IFRS7.",
          "en": "Separate IFRS9 measurement from IFRS7 disclosure."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مطابقة المخصص",
            "en": "Allowance bridge"
          },
          "treatment": {
            "ar": "أظهر التغيرات حسب أساس 12 شهر أو العمر أو الأصول المتعثرة المناسبة، مع شرح الأسباب.",
            "en": "Show movements by appropriate 12-month, lifetime or credit-impaired basis with reasons."
          },
          "ref": "IFRS 7:35H–35I"
        },
        {
          "item": {
            "ar": "الافتراضات",
            "en": "Assumptions"
          },
          "treatment": {
            "ar": "اشرح التقييم والانتقال بين المراحل ومعلومات المستقبل والشطب.",
            "en": "Explain assessment, stage migration, forward-looking information and write-offs."
          },
          "ref": "IFRS 7:35F–35G"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حركة المخصص",
            "en": "Allowance bridge"
          },
          "prompt": {
            "ar": "مخصص افتتاحي 20,000، خسارة إضافية 11,000، عكس 3,000، وشطب 5,000 من مدين كان مخصصا بالكامل. كل العمليات مسجلة. اعرض المطابقة.",
            "en": "Opening allowance 20,000, additional loss 11,000, reversal 3,000 and write-off of a fully provided debtor 5,000. All posted. Prepare reconciliation."
          },
          "calculation": [
            {
              "math": "11,000 - 3,000 = 8,000"
            },
            {
              "math": "20,000 + 11,000 - 3,000 - 5,000 = 23,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 7:35H–35I"
        },
        {
          "title": {
            "ar": "مصفوفة العمر",
            "en": "Lifetime matrix"
          },
          "prompt": {
            "ar": "مدينون 300,000 غير متأخرين بنسبة خسارة عمرية 1%، متأخرون 100,000 بنسبة 5%، و50,000 عالي المخاطر بنسبة 20%. المخصص المحسوب وفق IFRS9 لم يسجل، الموجود 13,000. احسب القيد ثم جدول الإفصاح.",
            "en": "Trade balances: 300,000 current at 1% lifetime loss, 100,000 overdue at 5%, 50,000 high risk at 20%. IFRS9 estimate not yet posted; existing allowance 13,000. Calculate entry then disclosure."
          },
          "calculation": [
            {
              "math": "300,000 × 1% = 3,000; 100,000 × 5% = 5,000; 50,000 × 20% = 10,000"
            },
            {
              "math": "3,000 + 5,000 + 10,000 = 18,000"
            },
            {
              "math": "18,000 - 13,000 = 5,000"
            },
            {
              "math": "450,000 - 18,000 = 432,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة انخفاض",
                "en": "Impairment loss"
              },
              "debit": 5000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص خسارة",
                "en": "Loss allowance"
              },
              "debit": 0,
              "credit": 5000
            }
          ],
          "ref": "IFRS 7:35N; IFRS 9:5.5.15"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد أساس خسائر الائتمان.",
          "en": "Identify credit-loss basis."
        },
        {
          "ar": "افصل قياس IFRS9 عن إفصاح IFRS7.",
          "en": "Separate IFRS9 measurement from IFRS7 disclosure."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اربط رصيد المخصص في بداية الفترة ونهايتها حسب أساس القياس.",
          "en": "Reconcile opening and closing loss allowances by measurement basis."
        },
        "trap": {
          "ar": "لا تجعل جدول IFRS7 مصدرا مستقلا لقيد ECL.",
          "en": "Do not make an IFRS7 schedule a separate ECL measurement rule."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي مصروف الانخفاض.",
              "en": "Net impairment expense."
            },
            {
              "ar": "رصيد نهاية الفترة.",
              "en": "Closing allowance."
            }
          ],
          "why": {
            "ar": "الشطب المستخدم ضد مخصص موجود لا مصروف ثان. إفصاح فقط.",
            "en": "Write-off against existing allowance is not a second expense. Disclosure only."
          }
        },
        {
          "steps": [
            {
              "ar": "الخسائر حسب الفئات.",
              "en": "Loss by bands."
            },
            {
              "ar": "مخصص مطلوب.",
              "en": "Required allowance."
            },
            {
              "ar": "زيادة IFRS9.",
              "en": "IFRS9 increase."
            },
            {
              "ar": "إجمالي صافي المدينين.",
              "en": "Net trade balances."
            }
          ],
          "why": {
            "ar": "القيد من IFRS9 فقط، ثم مصفوفة IFRS7 تشرح المدخلات والتعرض. معدلات افتراضية معدلة لمعلومات مستقبلية.",
            "en": "The posting is under IFRS9 only; IFRS7 then explains inputs and exposure. Synthetic rates are assumed forward-looking adjusted."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: ابدأ برصيد المخصص الافتتاحي ثم اشرح الإضافات والعكس والشطب؛ SHOW الفرق المطلوب والقيد فقط إذا لم يسجل وفق IFRS9.",
        "en": "Supplementary, not independently examined: Start with opening allowance and explain additions, reversals and write-offs; SHOW required change and journal only if not yet recognised under IFRS9."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs7-liquidity-risk",
      "title": {
        "ar": "مخاطر السيولة والاستحقاقات",
        "en": "Liquidity risk and maturities"
      },
      "summary": {
        "ar": "استخدم التدفقات التعاقدية غير المخصومة ومواعيد السداد الممكنة.",
        "en": "Use undiscounted contractual cash flows and possible payment dates."
      },
      "rules": [
        {
          "title": {
            "ar": "الجدول الزمني",
            "en": "Maturity table"
          },
          "detail": {
            "ar": "أفصح عن آجال الالتزامات غير المشتقة وعلى المشتقات حيث يلزم، مع شرح إدارة السيولة.",
            "en": "Disclose maturities of non-derivative liabilities and relevant derivatives, explaining liquidity management."
          },
          "ref": "IFRS 7:39"
        },
        {
          "title": {
            "ar": "التدفق الإجمالي",
            "en": "Gross cash flow"
          },
          "detail": {
            "ar": "تتضمن المبالغ غير المخصومة الفوائد التعاقدية وليس الرصيد المحاسبي فقط.",
            "en": "Undiscounted amounts include contractual interest, not merely carrying amounts."
          },
          "ref": "IFRS 7:B11D"
        },
        {
          "title": {
            "ar": "أقرب تاريخ",
            "en": "Earliest date"
          },
          "detail": {
            "ar": "التزم بأقرب تاريخ يمكن أن يطلب فيه الطرف الآخر السداد.",
            "en": "Use the earliest date the counterparty can require payment."
          },
          "ref": "IFRS 7:B11C"
        }
      ],
      "flow": [
        {
          "ar": "حدد أقرب سداد تعاقدي.",
          "en": "Identify earliest contractual payment."
        },
        {
          "ar": "أضف الفائدة غير المخصومة.",
          "en": "Include undiscounted interest."
        },
        {
          "ar": "وزع التدفقات حسب الآجال.",
          "en": "Allocate flows to maturity bands."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الجدول الزمني",
            "en": "Maturity table"
          },
          "treatment": {
            "ar": "أفصح عن آجال الالتزامات غير المشتقة وعلى المشتقات حيث يلزم، مع شرح إدارة السيولة.",
            "en": "Disclose maturities of non-derivative liabilities and relevant derivatives, explaining liquidity management."
          },
          "ref": "IFRS 7:39"
        },
        {
          "item": {
            "ar": "التدفق الإجمالي",
            "en": "Gross cash flow"
          },
          "treatment": {
            "ar": "تتضمن المبالغ غير المخصومة الفوائد التعاقدية وليس الرصيد المحاسبي فقط.",
            "en": "Undiscounted amounts include contractual interest, not merely carrying amounts."
          },
          "ref": "IFRS 7:B11D"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "جدول القرض",
            "en": "Loan maturity table"
          },
          "prompt": {
            "ar": "قرض قيمته الدفترية 300,000، يسدد أصل 100,000 بعد سنة و200,000 بعد سنتين، مع فائدة 18,000 و12,000 تباعا. دائنون 60,000 خلال 3 أشهر. أعد الجدول.",
            "en": "Borrowing carrying amount 300,000; principal 100,000 due in year one and 200,000 in year two, with interest 18,000 and 12,000 respectively. Payables 60,000 within three months. Prepare table."
          },
          "calculation": [
            {
              "math": "60,000"
            },
            {
              "math": "100,000 + 18,000 = 118,000"
            },
            {
              "math": "200,000 + 12,000 = 212,000"
            },
            {
              "math": "60,000 + 118,000 + 212,000 = 390,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 7:39,B11D"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد أقرب سداد تعاقدي.",
          "en": "Identify earliest contractual payment."
        },
        {
          "ar": "وزع التدفقات حسب الآجال.",
          "en": "Allocate flows to maturity bands."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "استخدم التدفقات التعاقدية غير المخصومة ومواعيد السداد الممكنة.",
          "en": "Use undiscounted contractual cash flows and possible payment dates."
        },
        "trap": {
          "ar": "لا تخصم التدفقات في هذا الجدول ولا تستخدم آجال الإدارة بدلا من الحق التعاقدي.",
          "en": "Do not discount these flows or use management plans in place of contractual rights."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "حتى 3 أشهر.",
              "en": "Within three months."
            },
            {
              "ar": "بعد 3 أشهر إلى سنة.",
              "en": "Over three months to one year."
            },
            {
              "ar": "بعد سنة إلى سنتين.",
              "en": "Over one to two years."
            },
            {
              "ar": "إجمالي التدفقات.",
              "en": "Total outflows."
            }
          ],
          "why": {
            "ar": "إجمالي الجدول يفوق الالتزام المحاسبي بسبب الفوائد المستقبلية. لا قيد جديد.",
            "en": "Total schedule exceeds carrying liabilities due to future interest. No new entry."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: وزع التدفقات التعاقدية غير المخصومة حسب أقرب استحقاق، بما فيها الفوائد؛ لا تستخدم القيمة الدفترية بدلاً منها.",
        "en": "Supplementary, not independently examined: Allocate undiscounted contractual cash flows to earliest maturity bands, including interest; do not substitute carrying value."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs7-market-risk",
      "title": {
        "ar": "مخاطر السوق والحساسية",
        "en": "Market risk sensitivity"
      },
      "summary": {
        "ar": "وضّح أثر تغير معقول في سعر السوق على الربح وحقوق الملكية.",
        "en": "Illustrate reasonably possible market changes affecting profit and equity."
      },
      "rules": [
        {
          "title": {
            "ar": "أنواع المخاطر",
            "en": "Risk types"
          },
          "detail": {
            "ar": "حدد العملة والفائدة والأسعار الأخرى حسب التعرض الفعلي.",
            "en": "Identify currency, interest-rate and other price risk from actual exposures."
          },
          "ref": "IFRS 7:40"
        },
        {
          "title": {
            "ar": "الحساسية",
            "en": "Sensitivity"
          },
          "detail": {
            "ar": "استخدم تغيرات ممكنة بصورة معقولة عند نهاية الفترة مع افتراضات وطرق واضحة.",
            "en": "Use reasonably possible changes at period end with clear assumptions and methods."
          },
          "ref": "IFRS 7:40–42"
        },
        {
          "title": {
            "ar": "الموقع",
            "en": "Location"
          },
          "detail": {
            "ar": "أظهر أثر الربح أو الخسارة وحقوق الملكية منفصلين بحسب القياس، لا جميعها في الربح.",
            "en": "Separate profit/loss and equity effects according to measurement, not all in profit."
          },
          "ref": "IFRS 7:40(a)"
        }
      ],
      "flow": [
        {
          "ar": "حدد مخاطر السوق.",
          "en": "Identify market risks."
        },
        {
          "ar": "طبق تغيرا معقولا.",
          "en": "Apply a reasonably possible change."
        },
        {
          "ar": "اعرض مساري الربح وحقوق الملكية.",
          "en": "Show profit and equity effects."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "أنواع المخاطر",
            "en": "Risk types"
          },
          "treatment": {
            "ar": "حدد العملة والفائدة والأسعار الأخرى حسب التعرض الفعلي.",
            "en": "Identify currency, interest-rate and other price risk from actual exposures."
          },
          "ref": "IFRS 7:40"
        },
        {
          "item": {
            "ar": "الحساسية",
            "en": "Sensitivity"
          },
          "treatment": {
            "ar": "استخدم تغيرات ممكنة بصورة معقولة عند نهاية الفترة مع افتراضات وطرق واضحة.",
            "en": "Use reasonably possible changes at period end with clear assumptions and methods."
          },
          "ref": "IFRS 7:40–42"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "فائدة متغيرة",
            "en": "Floating-rate exposure"
          },
          "prompt": {
            "ar": "قرض عائم 500,000 دون تحوط. افترض بقاء الرصيد لسنة والتغير المعقول ±1 نقطة مئوية وكل العوامل الأخرى ثابتة. احسب الحساسية قبل الضريبة.",
            "en": "Floating borrowing 500,000, unhedged. Assume constant balance for a year, reasonably possible ±1 percentage point, other factors constant. Calculate pre-tax sensitivity."
          },
          "calculation": [
            {
              "math": "500,000 × 1% = 5,000 expense increase"
            },
            {
              "math": "500,000 × 1% = 5,000 expense decrease"
            }
          ],
          "journals": [],
          "ref": "IFRS 7:40"
        },
        {
          "title": {
            "ar": "سهم بسعر سوق",
            "en": "Quoted equity"
          },
          "prompt": {
            "ar": "سهم تداول 80,000 وسهم FVOCI غير متداول 120,000. حساسية سعر السوق ±10%، قبل الضريبة. احسب الأثر.",
            "en": "Trading equity 80,000 and non-trading equity elected FVOCI 120,000. Market price sensitivity ±10%, pre-tax. Compute effects."
          },
          "calculation": [
            {
              "math": "80,000 × 10% = ±8,000"
            },
            {
              "math": "120,000 × 10% = ±12,000"
            },
            {
              "math": "±8,000 ± 12,000 = ±20,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 7:40; IFRS 9:5.7"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد مخاطر السوق.",
          "en": "Identify market risks."
        },
        {
          "ar": "اعرض مساري الربح وحقوق الملكية.",
          "en": "Show profit and equity effects."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "وضّح أثر تغير معقول في سعر السوق على الربح وحقوق الملكية.",
          "en": "Illustrate reasonably possible market changes affecting profit and equity."
        },
        "trap": {
          "ar": "لا تخلط اختبار الحساسية بحركة سوق فعلية ولا تستخدم نسبة اعتباطية غير مفسرة.",
          "en": "Do not confuse sensitivity with actual market movement or use an unexplained arbitrary percentage."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "ارتفاع الفائدة.",
              "en": "Rate increase."
            },
            {
              "ar": "انخفاض الفائدة.",
              "en": "Rate decrease."
            }
          ],
          "why": {
            "ar": "زيادة الفائدة تخفض الربح المتوقع بمقدار 5,000 والعكس؛ ليست خسارة واقعة الآن.",
            "en": "Higher rates reduce illustrative profit by 5,000 and vice versa; not a current realized loss."
          }
        },
        {
          "steps": [
            {
              "ar": "الربح أو الخسارة.",
              "en": "Profit or loss."
            },
            {
              "ar": "OCI وحقوق الملكية.",
              "en": "OCI and equity."
            },
            {
              "ar": "إجمالي أثر حقوق الملكية.",
              "en": "Total equity impact."
            }
          ],
          "why": {
            "ar": "ارتفاع الأسعار يزيد المسارين والانخفاض يخفضهما؛ الإفصاح افتراضي ولا قيد.",
            "en": "Rising prices increase both routes and falling prices reduce them; hypothetical disclosure, no entry."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: حدد الصدمة المحتملة والافتراضات والاتجاه؛ SHOW أثر ± على الربح أو الخسارة أو OCI بحسب التصنيف ولا تسجل سيناريو افتراضياً.",
        "en": "Supplementary, not independently examined: State reasonably possible shock, assumptions and direction; SHOW ± effect on P/L or OCI by classification; do not post hypothetical scenarios."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs7-defaults-offsetting",
      "title": {
        "ar": "التعثر والمقاصة",
        "en": "Defaults and offsetting"
      },
      "summary": {
        "ar": "أوضح التعثر والاتفاقات القابلة للإنفاذ دون مقاصة غير مسموحة.",
        "en": "Explain defaults and enforceable arrangements without unauthorized netting."
      },
      "rules": [
        {
          "title": {
            "ar": "التعثر",
            "en": "Defaults"
          },
          "detail": {
            "ar": "أفصح عن طبيعة التخلف عن السداد ومبلغ القرض وأي تسوية أو إعادة تفاوض قبل اعتماد القوائم.",
            "en": "Disclose nature of payment defaults, loan carrying amount and remedy or renegotiation before authorization."
          },
          "ref": "IFRS 7:18–19"
        },
        {
          "title": {
            "ar": "المقاصة",
            "en": "Offsetting"
          },
          "detail": {
            "ar": "العرض الصافي ليس مسموحا لمجرد اتفاق مقاصة رئيسي؛ شروط IAS32 مستقلة.",
            "en": "Net presentation is not allowed merely because there is a master netting arrangement; IAS32 conditions are separate."
          },
          "ref": "IAS 32:42; IFRS 7:13A–13F"
        },
        {
          "title": {
            "ar": "جدول المقاصة",
            "en": "Netting table"
          },
          "detail": {
            "ar": "بيّن الإجمالي، المقاصة المعترف بها، الصافي المعروض، ومبالغ الاتفاقات والضمان ذات الصلة دون تجاوز الصافي.",
            "en": "Show gross, recognized offsets, net presented and relevant arrangements/collateral without exceeding net amounts."
          },
          "ref": "IFRS 7:13C–13D"
        }
      ],
      "flow": [
        {
          "ar": "تحقق من التعثر والحقوق.",
          "en": "Check defaults and rights."
        },
        {
          "ar": "طبق IAS32 على العرض.",
          "en": "Apply IAS32 to presentation."
        },
        {
          "ar": "اعرض آثار الاتفاق منفصلة.",
          "en": "Disclose arrangement effects separately."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "التعثر",
            "en": "Defaults"
          },
          "treatment": {
            "ar": "أفصح عن طبيعة التخلف عن السداد ومبلغ القرض وأي تسوية أو إعادة تفاوض قبل اعتماد القوائم.",
            "en": "Disclose nature of payment defaults, loan carrying amount and remedy or renegotiation before authorization."
          },
          "ref": "IFRS 7:18–19"
        },
        {
          "item": {
            "ar": "المقاصة",
            "en": "Offsetting"
          },
          "treatment": {
            "ar": "العرض الصافي ليس مسموحا لمجرد اتفاق مقاصة رئيسي؛ شروط IAS32 مستقلة.",
            "en": "Net presentation is not allowed merely because there is a master netting arrangement; IAS32 conditions are separate."
          },
          "ref": "IAS 32:42; IFRS 7:13A–13F"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "اتفاق مشروط",
            "en": "Conditional netting"
          },
          "prompt": {
            "ar": "أصل مشتق 180,000 والتزام مشتق للطرف نفسه 120,000؛ لا حق مقاصة حالي إلا عند التعثر، لكن اتفاق المقاصة قابل للإنفاذ في تلك الحالة. لا ضمان. احسب العرض والتعرض التعاقدي الصافي.",
            "en": "Derivative asset 180,000 and liability with same counterparty 120,000; no current offset right except default, but enforceable master netting then. No collateral. Calculate presentation and contractual net exposure."
          },
          "calculation": [
            {
              "math": "0"
            },
            {
              "math": "180,000 and 120,000"
            },
            {
              "math": "180,000 - 120,000 = 60,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 7:13A–13D; IAS 32:42"
        }
      ],
      "takeaways": [
        {
          "ar": "تحقق من التعثر والحقوق.",
          "en": "Check defaults and rights."
        },
        {
          "ar": "اعرض آثار الاتفاق منفصلة.",
          "en": "Disclose arrangement effects separately."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "أوضح التعثر والاتفاقات القابلة للإنفاذ دون مقاصة غير مسموحة.",
          "en": "Explain defaults and enforceable arrangements without unauthorized netting."
        },
        "trap": {
          "ar": "لا تجعل اتفاقا مشروطا عند التعثر حق مقاصة حاليا.",
          "en": "Do not treat a default-contingent arrangement as a current offset right."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "مقاصة معترف بها.",
              "en": "Recognized offset."
            },
            {
              "ar": "الأصل والالتزام معروضان منفصلين.",
              "en": "Asset and liability shown separately."
            },
            {
              "ar": "التعرض الصافي بعد الاتفاق (الأصل).",
              "en": "Asset net exposure after arrangement."
            }
          ],
          "why": {
            "ar": "الصافي الأخير إفصاح فقط، وليس قيدا أو قيمة معروضة في المركز المالي.",
            "en": "Final net amount is disclosure only, not posting or statement carrying amount."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: حدد التعثر وشروط المقاصة؛ SHOW الأرصدة الإجمالية أولاً ثم مبالغ الاتفاق المشروط، ولا تخلط الإفصاح بصافي العرض.",
        "en": "Supplementary, not independently examined: Identify default and offset conditions; SHOW gross balances then conditional netting amounts, distinguishing note exposure from net presentation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs7-transfers",
      "title": {
        "ar": "تحويل الأصول واستمرار التعرض",
        "en": "Transfers and continuing involvement"
      },
      "summary": {
        "ar": "اشرح التحويلات مع الاحتفاظ بالمخاطر أو استمرار ارتباط بعد الاستبعاد.",
        "en": "Explain transfers with retained risks or continuing involvement after derecognition."
      },
      "rules": [
        {
          "title": {
            "ar": "أصول غير مستبعدة",
            "en": "Not derecognized"
          },
          "detail": {
            "ar": "صف طبيعة الأصول المحولة والمخاطر والالتزامات المرتبطة والقيم الدفترية.",
            "en": "Describe transferred assets, risks, associated liabilities and carrying amounts."
          },
          "ref": "IFRS 7:42D"
        },
        {
          "title": {
            "ar": "أصول مستبعدة",
            "en": "Derecognized assets"
          },
          "detail": {
            "ar": "إذا بقي ارتباط مستمر ضمن تعريف الإفصاح، اشرح الأصول والخصوم والتعرض الأقصى والتدفقات ومخاطرها.",
            "en": "If disclosure-defined continuing involvement remains, explain related assets, liabilities, maximum exposure and cash flows."
          },
          "ref": "IFRS 7:42E–42H"
        },
        {
          "title": {
            "ar": "القياس منفصل",
            "en": "Separate measurement"
          },
          "detail": {
            "ar": "اختبار الاستبعاد والاحتفاظ بالمخاطر IFRS9 وليس قرارا من الإفصاح.",
            "en": "Derecognition and retained-risk tests are IFRS9, not decided by disclosure."
          },
          "ref": "IFRS 9:3.2"
        }
      ],
      "flow": [
        {
          "ar": "حدد نتيجة اختبار IFRS9.",
          "en": "Determine IFRS9 test result."
        },
        {
          "ar": "حدد الارتباط المتبقي.",
          "en": "Identify retained involvement."
        },
        {
          "ar": "أفصح عن المخاطر والقيم.",
          "en": "Disclose risks and balances."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "أصول غير مستبعدة",
            "en": "Not derecognized"
          },
          "treatment": {
            "ar": "صف طبيعة الأصول المحولة والمخاطر والالتزامات المرتبطة والقيم الدفترية.",
            "en": "Describe transferred assets, risks, associated liabilities and carrying amounts."
          },
          "ref": "IFRS 7:42D"
        },
        {
          "item": {
            "ar": "أصول مستبعدة",
            "en": "Derecognized assets"
          },
          "treatment": {
            "ar": "إذا بقي ارتباط مستمر ضمن تعريف الإفصاح، اشرح الأصول والخصوم والتعرض الأقصى والتدفقات ومخاطرها.",
            "en": "If disclosure-defined continuing involvement remains, explain related assets, liabilities, maximum exposure and cash flows."
          },
          "ref": "IFRS 7:42E–42H"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تمويل مقابل ذمم",
            "en": "Receivable-backed financing"
          },
          "prompt": {
            "ar": "حولت منشأة ذمما 500,000 إلى ممول لقاء 450,000 نقدا مع احتفاظها بجميع مخاطر الائتمان تقريبا. لا تزال الذمم 500,000 والالتزام 450,000 مثبتين بالفعل وفق IFRS9؛ اعرض الإفصاح.",
            "en": "Entity transfers receivables 500,000 for cash 450,000 retaining substantially all credit risk. Receivables 500,000 and financing liability 450,000 are already recognized under IFRS9; prepare disclosure."
          },
          "calculation": [
            {
              "math": "500,000"
            },
            {
              "math": "450,000"
            },
            {
              "math": "500,000 - 450,000 = 50,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 7:42D; IFRS 9:3.2"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد نتيجة اختبار IFRS9.",
          "en": "Determine IFRS9 test result."
        },
        {
          "ar": "أفصح عن المخاطر والقيم.",
          "en": "Disclose risks and balances."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اشرح التحويلات مع الاحتفاظ بالمخاطر أو استمرار ارتباط بعد الاستبعاد.",
          "en": "Explain transfers with retained risks or continuing involvement after derecognition."
        },
        "trap": {
          "ar": "البيع القانوني لا يثبت الاستبعاد المحاسبي تلقائيا.",
          "en": "Legal sale does not automatically establish accounting derecognition."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القيمة الدفترية للأصل المحول.",
              "en": "Transferred asset carrying amount."
            },
            {
              "ar": "الالتزام المرتبط.",
              "en": "Associated liability."
            },
            {
              "ar": "فرق القيم الدفترية (ليس صافي عرض).",
              "en": "Carrying difference (not net presentation)."
            }
          ],
          "why": {
            "ar": "اشرح استمرار مخاطر الائتمان وعلاقة الأصل بالتمويل؛ لا تستبعد الذمم أو تعيد تسجيل التمويل.",
            "en": "Explain continuing credit risk and the asset-financing relationship; do not derecognize or repost financing."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: اختبر نتيجة الاستبعاد وفق IFRS9؛ SHOW الأصل المحول والالتزام المرتبط دون مقاصة إذا بقي الأصل، واشرح المخاطر المحتفظ بها.",
        "en": "Supplementary, not independently examined: Assess derecognition under IFRS9; SHOW transferred asset and associated liability without offset if retained, explain risks retained."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs7-hedge-disclosures",
      "title": {
        "ar": "إفصاحات التحوط",
        "en": "Hedge disclosures"
      },
      "summary": {
        "ar": "اربط استراتيجية إدارة المخاطر بالأدوات وآثار التحوط وتوقيت التدفقات.",
        "en": "Link risk management strategy, instruments, hedge effects and cash-flow timing."
      },
      "rules": [
        {
          "title": {
            "ar": "الاستراتيجية",
            "en": "Strategy"
          },
          "detail": {
            "ar": "اشرح المخاطر المتحوط لها والأدوات والعلاقة الاقتصادية ونسبة التحوط ومصادر عدم الفعالية.",
            "en": "Explain hedged risks, instruments, economic relationship, hedge ratio and ineffectiveness sources."
          },
          "ref": "IFRS 7:21A–22C"
        },
        {
          "title": {
            "ar": "الشروط والآجال",
            "en": "Terms and maturity"
          },
          "detail": {
            "ar": "قدم معلومات كمية عن الأدوات وآجالها وأثرها على مقدار وتوقيت وعدم يقين التدفقات.",
            "en": "Provide quantitative instrument and maturity information affecting amount, timing and uncertainty of cash flows."
          },
          "ref": "IFRS 7:23A–23F"
        },
        {
          "title": {
            "ar": "الآثار المحاسبية",
            "en": "Accounting effects"
          },
          "detail": {
            "ar": "بيّن مبالغ التحوط وأثره على المركز والربح وOCI وحركة احتياطي التحوط حسب النوع.",
            "en": "Show instrument and hedge effects on position, profit, OCI and reserve movements by hedge type."
          },
          "ref": "IFRS 7:24A–24F"
        }
      ],
      "flow": [
        {
          "ar": "حدد خطر التحوط ونوعه.",
          "en": "Identify hedge risk and type."
        },
        {
          "ar": "طابق الفعالية والحركات.",
          "en": "Reconcile effectiveness and movements."
        },
        {
          "ar": "اربط الاحتياطي بوجهة الأثر.",
          "en": "Link reserve to destination of effects."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الاستراتيجية",
            "en": "Strategy"
          },
          "treatment": {
            "ar": "اشرح المخاطر المتحوط لها والأدوات والعلاقة الاقتصادية ونسبة التحوط ومصادر عدم الفعالية.",
            "en": "Explain hedged risks, instruments, economic relationship, hedge ratio and ineffectiveness sources."
          },
          "ref": "IFRS 7:21A–22C"
        },
        {
          "item": {
            "ar": "الشروط والآجال",
            "en": "Terms and maturity"
          },
          "treatment": {
            "ar": "قدم معلومات كمية عن الأدوات وآجالها وأثرها على مقدار وتوقيت وعدم يقين التدفقات.",
            "en": "Provide quantitative instrument and maturity information affecting amount, timing and uncertainty of cash flows."
          },
          "ref": "IFRS 7:23A–23F"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "احتياطي تحوط تدفقات",
            "en": "Cash-flow hedge reserve"
          },
          "prompt": {
            "ar": "افتتاحي احتياطي تحوط 12,000 دائن. ربح أداة 18,000، منه 16,000 فعال في OCI و2,000 غير فعال في الربح؛ أعيد تصنيف 5,000 إلى الربح عندما أثر بيع متوقع في الربح. جميعها مسجلة وفق IFRS9، ولا ضريبة. أعد مطابقة الإفصاح.",
            "en": "Opening cash-flow hedge reserve 12,000 credit. Instrument gain 18,000, 16,000 effective in OCI and 2,000 ineffective in profit; 5,000 reclassified to profit when a forecast sale affected profit. All posted under IFRS9, no tax. Prepare note reconciliation."
          },
          "calculation": [
            {
              "math": "16,000 + 2,000 = 18,000"
            },
            {
              "math": "12,000 + 16,000 - 5,000 = 23,000"
            },
            {
              "math": "2,000 + 5,000 = 7,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 7:24C–24F; IFRS 9:6.5.11"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد خطر التحوط ونوعه.",
          "en": "Identify hedge risk and type."
        },
        {
          "ar": "اربط الاحتياطي بوجهة الأثر.",
          "en": "Link reserve to destination of effects."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اربط استراتيجية إدارة المخاطر بالأدوات وآثار التحوط وتوقيت التدفقات.",
          "en": "Link risk management strategy, instruments, hedge effects and cash-flow timing."
        },
        "trap": {
          "ar": "لا تفترض أن كل حركة احتياطي تنقل إلى الربح.",
          "en": "Do not assume every reserve movement is recycled to profit."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "ربح الأداة الإجمالي.",
              "en": "Total instrument gain."
            },
            {
              "ar": "رصيد الاحتياطي الختامي.",
              "en": "Closing reserve."
            },
            {
              "ar": "صافي أثر الربح.",
              "en": "Net profit effect."
            }
          ],
          "why": {
            "ar": "التحوط غير الفعال لا يضاف إلى الاحتياطي. إعادة التصنيف هنا مرتبطة بالبيع؛ الأصل غير المالي قد يستلزم تعديل أساس بدلا من ذلك.",
            "en": "Ineffectiveness does not enter the reserve. Reclassification here follows the sale; a non-financial asset may instead require basis adjustment."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: SHOW رصيد احتياطي التحوط أول وآخر الفترة والأثر الفعال وغير الفعال وإعادة التصنيف؛ لا تكرر القيود المسجلة.",
        "en": "Supplementary, not independently examined: SHOW opening and closing hedge reserve, effective and ineffective amounts and reclassification; do not duplicate posted entries."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
