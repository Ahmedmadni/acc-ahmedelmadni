import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IAS 36 study cases. Primary references: issued IAS 36, IAS 16, IFRS 3; ACCA DipIFR B3 (Dec 2026–Jun 2027). No exam model material is imported or changed. */
export const ias36Topics = [
  {
    "sheet": {
      "id": "ias36-scope-indicators",
      "title": {
        "ar": "النطاق ومؤشرات انخفاض القيمة",
        "en": "Scope and impairment indicators"
      },
      "summary": {
        "ar": "تحقق أولًا من المعيار المنطبق ثم من وجود مؤشر أو اختبار سنوي إلزامي. المؤشر لا يعني خسارة تلقائية.",
        "en": "First check which standard applies, then indicators or mandatory annual testing. An indicator is not automatically a loss."
      },
      "rules": [
        {
          "title": {
            "ar": "النطاق",
            "en": "Scope"
          },
          "detail": {
            "ar": "يطبق على أصول مثل الممتلكات والمعدات والأصول غير الملموسة والشهرة وأصول حق الاستخدام عند انطباق IAS 36. يستثني المخزون (IAS 2)، الأصول الضريبية المؤجلة (IAS 12)، أصول منافع الموظفين (IAS 19)، الأصول المالية ضمن IFRS 9، عقارات الاستثمار بالقيمة العادلة (IAS 40)، والأصول البيولوجية بالقيمة العادلة ناقص تكاليف البيع وفق IAS 41، وأصول العقود وغيرها ضمن IFRS 15 بحسب نطاقه، وعقود التأمين المحددة ضمن IFRS 17 والأصول المصنفة محتفظًا بها للبيع ضمن IFRS 5.",
            "en": "Applies to PPE, intangibles, goodwill and relevant right-of-use assets. Excludes inventories (IAS 2), deferred tax assets (IAS 12), employee benefit assets (IAS 19), financial assets within IFRS 9, investment property at fair value (IAS 40), biological assets at fair value less costs to sell under IAS 41, specified IFRS 15 contract assets/costs, specified insurance contract assets under IFRS 17 and assets classified as held for sale under IFRS 5."
          },
          "ref": "IAS 36:2"
        },
        {
          "title": {
            "ar": "المؤشرات الخارجية والداخلية",
            "en": "External and internal indicators"
          },
          "detail": {
            "ar": "انخفاض سوقي غير عادي، تغير سلبي اقتصادي أو تقني أو قانوني، ارتفاع معدلات الخصم، أو تجاوز صافي الأصول للقيمة السوقية؛ ومن الداخل تلف وتقادم وإعادة هيكلة وأداء أسوأ من المتوقع. راجع في كل تاريخ تقرير.",
            "en": "Unusual market decline, adverse economic/technical/legal changes, higher discount rates or net assets exceeding market capitalisation; internal damage, obsolescence, restructuring or worse-than-expected performance. Review each reporting date."
          },
          "ref": "IAS 36:9, 12–14"
        },
        {
          "title": {
            "ar": "الاختبار السنوي",
            "en": "Annual testing"
          },
          "detail": {
            "ar": "اختبر سنويًا الشهرة المكتسبة، والأصل غير الملموس بالعمر غير المحدد، وغير المتاح للاستخدام حتى دون مؤشر؛ واختبر كذلك عند المؤشر. اختبر الشهرة ضمن CGU المخصصة لها.",
            "en": "Test acquired goodwill, indefinite-life intangibles and intangibles not yet available for use annually even without an indicator, and additionally on indication. Test goodwill within its allocated CGU."
          },
          "ref": "IAS 36:10, 90, 96"
        }
      ],
      "flow": [
        {
          "ar": "تحقق من النطاق.",
          "en": "Check scope."
        },
        {
          "ar": "حدد مؤشرات الانخفاض أو الاختبار السنوي.",
          "en": "Identify indicators or annual testing."
        },
        {
          "ar": "إذا وجب الاختبار، قارن بالقيمة القابلة للاسترداد؛ لا تسجل خسارة قبل المقارنة.",
          "en": "If required compare with recoverable amount; do not book loss before comparison."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مخزون",
            "en": "Inventory"
          },
          "treatment": {
            "ar": "اختبار صافي القيمة القابلة للتحقق وفق IAS 2 وليس IAS 36.",
            "en": "IAS 2 net realisable value, not IAS 36."
          },
          "ref": "IAS 36:2(a)"
        },
        {
          "item": {
            "ar": "أصل حق الاستخدام",
            "en": "Right-of-use asset"
          },
          "treatment": {
            "ar": "اختبر انخفاض القيمة وفق IAS 36 عند الانطباق.",
            "en": "Apply IAS 36 impairment when applicable."
          },
          "ref": "IFRS 16:33"
        },
        {
          "item": {
            "ar": "أصل ضريبي مؤجل",
            "en": "Deferred tax asset"
          },
          "treatment": {
            "ar": "طبق IAS 12 وشروط تحقق الأرباح الخاضعة للضريبة.",
            "en": "Apply IAS 12 taxable-profit recognition criteria."
          },
          "ref": "IAS 36:2(c)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "فرز أصول في تاريخ التقرير",
            "en": "Reporting-date scope screening"
          },
          "prompt": {
            "ar": "حالة مستقلة: مخزون 90,000 ريال، ذمم مالية 75,000 ريال خاضعة لـ IFRS 9، ومعدة بقيمة دفترية بعد الإهلاك 160,000 ريال أصابها تلف مادي. لا بيانات تكفي لقياس انخفاض أي بند. حدد البند الذي يجب اختباره وفق IAS 36 والقيد الآن.",
            "en": "Independent case: inventory SAR 90,000, IFRS 9 financial receivables SAR 75,000, and equipment carrying at depreciated cost SAR 160,000 damaged physically. No sufficient measurement data. Identify IAS 36 testing and any entry now."
          },
          "calculation": [
            {
              "math": "90,000 → IAS 2"
            },
            {
              "math": "75,000 → IFRS 9"
            },
            {
              "math": "160,000 → IAS 36"
            }
          ],
          "journals": [],
          "ref": "IAS 36:2, 9, 12"
        },
        {
          "title": {
            "ar": "اختبار سنوي دون مؤشر",
            "en": "Annual test without an indicator"
          },
          "prompt": {
            "ar": "حالة مستقلة: أصل غير ملموس بعمر غير محدد قيمته الدفترية 100,000 ريال ولا توجد مؤشرات. في اختبار السنة، القيمة القابلة للاسترداد 112,000 ريال. هل يلزم الاختبار والقيد؟",
            "en": "Independent case: indefinite-life intangible asset carrying amount SAR 100,000, no indicators. At annual test its recoverable amount is SAR 112,000. Is the test required and any entry needed?"
          },
          "calculation": [
            {
              "math": "112,000 − 100,000 = 12,000"
            },
            {
              "math": "max(100,000 − 112,000, 0) = 0"
            }
          ],
          "journals": [],
          "ref": "IAS 36:10, 59"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تخلط انخفاض القيمة وفق IAS 36 مع نموذج ECL.",
          "en": "Do not confuse IAS 36 impairment and ECL."
        },
        {
          "ar": "راجع العمر وطريقة الإهلاك والقيمة المتبقية إذا وجد مؤشر، حتى لو لم توجد خسارة.",
          "en": "Consider useful life, depreciation method and residual value when indicators exist, even without impairment."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "النطاق يحمي من تطبيق نموذج قياس على أصل يعالجه معيار آخر.",
          "en": "Scope prevents applying the wrong measurement model."
        },
        "trap": {
          "ar": "وجود مؤشر أو اختبار سنوي لا يعني أن الأصل منخفض القيمة بالضرورة.",
          "en": "An indicator or annual test does not necessarily mean impairment."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المخزون خارج النطاق",
              "en": "Inventory outside scope"
            },
            {
              "ar": "الذمم خارج النطاق",
              "en": "Receivables outside scope"
            },
            {
              "ar": "المعدة تدخل الاختبار",
              "en": "Equipment requires test"
            }
          ],
          "why": {
            "ar": "التلف مؤشر يستلزم تقدير القيمة القابلة للاسترداد للمعدة؛ لا يمكن اختلاق خسارة. البندان الآخران يختبران طبقًا لمعياريهما.",
            "en": "Damage triggers an estimate of recoverable amount for equipment; a loss cannot be fabricated. The other items apply their own standards."
          }
        },
        {
          "steps": [
            {
              "ar": "فرق الاختبار",
              "en": "Test headroom"
            },
            {
              "ar": "الخسارة",
              "en": "Loss"
            }
          ],
          "why": {
            "ar": "الاختبار السنوي واجب حتى دون مؤشر، ولكن فائض الاسترداد لا يبرر زيادة الأصل في IAS 36 ولا خسارة.",
            "en": "Annual testing is mandatory even without an indicator, but recoverable headroom does not authorise an uplift under IAS 36 or an impairment loss."
          }
        }
      ],
      "exam": {
        "ar": "حدد المعيار والمبرر، ثم اكتب الحاجة إلى الاختبار وعدم وجود قيد إذا لم يمكن تحديد الخسارة.",
        "en": "State the standard and reason, then testing requirement and no journal when loss cannot be determined."
      }
    }
  },
  {
    "sheet": {
      "id": "ias36-recoverable-amount",
      "title": {
        "ar": "القيمة القابلة للاسترداد وطريقة المقارنة",
        "en": "Recoverable amount and comparison"
      },
      "summary": {
        "ar": "القيمة القابلة للاسترداد هي الأكبر من القيمة العادلة ناقص تكاليف الاستبعاد والقيمة الاستخدامية. قارنها بالقيمة الدفترية الحالية.",
        "en": "Recoverable amount is the higher of fair value less costs of disposal and value in use. Compare with current carrying amount."
      },
      "rules": [
        {
          "title": {
            "ar": "القيمة العادلة ناقص التكاليف",
            "en": "Fair value less costs of disposal"
          },
          "detail": {
            "ar": "القيمة العادلة تستند إلى مشاركي السوق؛ اطرح تكاليف الاستبعاد المباشرة الإضافية، لا تكاليف التمويل أو ضريبة الدخل.",
            "en": "Fair value reflects market participants; deduct incremental direct disposal costs, not finance costs or income tax."
          },
          "ref": "IAS 36:6, 28"
        },
        {
          "title": {
            "ar": "القيمة الاستخدامية",
            "en": "Value in use"
          },
          "detail": {
            "ar": "القيمة الحالية للتدفقات النقدية المتوقعة من الاستخدام المستمر والاستبعاد النهائي للأصل أو الوحدة وفق الافتراضات الخاصة بالمنشأة.",
            "en": "Present value of expected cash flows from continued use and ultimate disposal of the asset or unit using entity-specific assumptions."
          },
          "ref": "IAS 36:6, 30–31"
        },
        {
          "title": {
            "ar": "الأكبر لا المتوسط",
            "en": "Higher, not average"
          },
          "detail": {
            "ar": "قد يكفي قياس أحد المقدارين إذا تجاوز القيمة الدفترية؛ وإلا احسب المبلغ القابل للاسترداد بصورة مناسبة.",
            "en": "One measure may suffice if it exceeds carrying amount; otherwise determine recoverable amount appropriately."
          },
          "ref": "IAS 36:18–22"
        }
      ],
      "flow": [
        {
          "ar": "حدد القيمة الدفترية بعد الإهلاك.",
          "en": "Determine carrying amount after depreciation."
        },
        {
          "ar": "احسب FVLCD وVIU عند الحاجة.",
          "en": "Compute FVLCD and VIU as needed."
        },
        {
          "ar": "خذ الأكبر؛ الخسارة هي زيادة القيمة الدفترية عليه إن وجدت.",
          "en": "Take higher; impairment is excess of carrying amount if any."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "FVLCD",
            "en": "FVLCD"
          },
          "treatment": {
            "ar": "قيمة عادلة 500 ألف ناقص تكلفة استبعاد 30 ألف = 470 ألف.",
            "en": "Fair value 500k less disposal cost 30k = 470k."
          },
          "ref": "IAS 36:28"
        },
        {
          "item": {
            "ar": "VIU",
            "en": "VIU"
          },
          "treatment": {
            "ar": "قد يكون أكبر إذا كانت منافع الاستخدام أفضل من البيع.",
            "en": "May be higher if use generates more benefit than sale."
          },
          "ref": "IAS 36:18"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "المقارنة على أساس الأكبر",
            "en": "Higher-amount comparison"
          },
          "prompt": {
            "ar": "حالة مستقلة: آلة وفق نموذج التكلفة بقيمة دفترية 500,000 ريال. القيمة العادلة 500,000 ريال، وتكاليف الاستبعاد المباشرة الإضافية 30,000 ريال. القيمة الاستخدامية 460,000 ريال. احسب الخسارة والقيمة الجديدة.",
            "en": "Independent case: cost-model machine carrying amount SAR 500,000. Fair value SAR 500,000 and incremental direct disposal costs SAR 30,000. Value in use SAR 460,000. Calculate impairment and revised amount."
          },
          "calculation": [
            {
              "math": "500,000 − 30,000 = 470,000"
            },
            {
              "math": "max(470,000, 460,000) = 470,000"
            },
            {
              "math": "500,000 − 470,000 = 30,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة انخفاض القيمة",
                "en": "Impairment loss (P/L)"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع انخفاض قيمة الآلة",
                "en": "Accumulated impairment – machine"
              },
              "debit": 0,
              "credit": 30000
            }
          ],
          "ref": "IAS 36:18, 28, 59–60"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تستخدم القيمة الأقل أو المتوسط.",
          "en": "Never use lower amount or average."
        },
        {
          "ar": "تكاليف الاستبعاد ليست تكلفة تمويل.",
          "en": "Disposal costs exclude finance costs."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الأصل يمكن استرداده من البيع أو الاستخدام الأفضل.",
          "en": "An asset can be recovered through the better of sale or use."
        },
        "trap": {
          "ar": "الخلط بين fair value وFVLCD يؤدي إلى خسارة خاطئة.",
          "en": "Confusing fair value with FVLCD gives incorrect impairment."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "FVLCD",
              "en": "FVLCD"
            },
            {
              "ar": "القيمة القابلة للاسترداد",
              "en": "Recoverable amount"
            },
            {
              "ar": "الخسارة والقيمة بعد الاختبار",
              "en": "Loss and revised amount"
            }
          ],
          "why": {
            "ar": "الأكبر هو 470,000، ومن ثم القيمة بعد الخسارة 470,000. الخسارة في الربح أو الخسارة لنموذج التكلفة.",
            "en": "The higher measure is 470,000, so revised carrying amount is 470,000. Cost-model impairment is recognised in profit or loss."
          }
        }
      ],
      "exam": {
        "ar": "اعرض القيمة الدفترية، المقدارين، max ثم الفرق ومكان عرضه.",
        "en": "Show carrying amount, both measures, max, difference and presentation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias36-value-in-use",
      "title": {
        "ar": "القيمة الاستخدامية والخصم",
        "en": "Value in use and discounting"
      },
      "summary": {
        "ar": "قدّر تدفقات الأصل بحالته الحالية ثم خصمها بمعدل قبل الضريبة متسق مع المخاطر دون تكرارها.",
        "en": "Estimate cash flows of the asset in its present condition and discount consistently using a pre-tax rate without duplicating risk."
      },
      "rules": [
        {
          "title": {
            "ar": "أساس التوقع",
            "en": "Forecast basis"
          },
          "detail": {
            "ar": "استخدم افتراضات معقولة ومدعومة وأوزان مناسبة للأدلة الخارجية، وميزانيات أو توقعات معتمدة حديثًا لخمس سنوات كحد أقصى عادةً، إلا إذا أمكن تبرير مدة أطول. استقرأ الفترات التالية بمعدل نمو ثابت أو متناقص عادة وفق حدود السوق.",
            "en": "Use reasonable supportable assumptions giving appropriate weight to external evidence and recent management-approved budgets/forecasts normally up to five years unless a longer period is justified. Extrapolate later cash flows generally with a steady or declining growth rate within market constraints."
          },
          "ref": "IAS 36:33–35"
        },
        {
          "title": {
            "ar": "الحالة الحالية",
            "en": "Current condition"
          },
          "detail": {
            "ar": "استبعد التدفقات التي تنشأ من إعادة هيكلة مستقبلية غير ملتزم بها، أو تحسين الأداء المستقبلي للأصل، وتجنب الازدواج. ادرج التدفقات اللازمة للمحافظة على المنفعة الحالية وصافي استبعاد الأصل النهائي.",
            "en": "Exclude cash flows from uncommitted future restructuring or future enhancement, avoiding duplication. Include flows necessary to maintain current benefits and net ultimate disposal."
          },
          "ref": "IAS 36:39, 44–49"
        },
        {
          "title": {
            "ar": "معدل الخصم",
            "en": "Discount rate"
          },
          "detail": {
            "ar": "استبعد التدفقات المتعلقة بالتمويل وضريبة الدخل، واختر معدلًا قبل الضريبة يعكس قيمة الزمن والمخاطر الخاصة التي لم تُعدل التدفقات بسببها. لا تُحتسب المخاطر مرتين.",
            "en": "Exclude financing and income-tax flows; use a pre-tax rate reflecting time value and asset-specific risks not already adjusted in cash flows. Avoid double-counting risk."
          },
          "ref": "IAS 36:50, 55–57"
        }
      ],
      "flow": [
        {
          "ar": "حصر التدفقات الحالية والإبقاء على تكاليف الصيانة الضرورية.",
          "en": "Identify current-condition flows including necessary maintenance."
        },
        {
          "ar": "استبعاد التمويل والضريبة والتحسين غير المنطبق.",
          "en": "Exclude financing, tax and inapplicable enhancements."
        },
        {
          "ar": "خصم التدفقات ثم مقارنة الأكبر بالقيمة الدفترية.",
          "en": "Discount cash flows then compare higher measure with carrying amount."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "صيانة دورية",
            "en": "Routine maintenance"
          },
          "treatment": {
            "ar": "تشمل التدفقات اللازمة للمحافظة على الحالة والأداء الحاليين.",
            "en": "Include cash flows necessary for present condition/performance."
          },
          "ref": "IAS 36:49"
        },
        {
          "item": {
            "ar": "توسع مستقبلي غير منفذ",
            "en": "Unincurred future enhancement"
          },
          "treatment": {
            "ar": "استبعد الإنفاق والتدفقات الناشئة عنه إلى أن ينطبق القياس بحالة الأصل الجديدة.",
            "en": "Exclude future enhancement outlays and related cash inflows until new condition applies."
          },
          "ref": "IAS 36:44–48"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تدفق سنتين وخصم متسق",
            "en": "Two-year discounted cash flow"
          },
          "prompt": {
            "ar": "حالة مستقلة: معدة نموذج تكلفة قيمتها الدفترية 240,000 ريال، تدفقات تشغيلية صافية قبل الضريبة في نهاية السنة الأولى 110,000 والثانية 110,000 (بعد الصيانة اللازمة)، وصافي تصرف نهائي في نهاية الثانية 11,000. اقتُرح تحسين غير منفذ يضيف تدفقات 30,000 سنويًا؛ وتكاليف تمويل 6,000 سنويًا. استخدم معدل خصم قبل الضريبة 10% لم يعكس خطرًا محسوبًا بالفعل. FVLCD تساوي 190,000. احسب VIU والخسارة مع توضيح الاستبعادات.",
            "en": "Independent case: cost-model equipment carrying SAR 240,000, year-end pre-tax operating net cash flows SAR 110,000 in each of years one and two (after necessary maintenance), plus ultimate net disposal SAR 11,000 at end of year two. Proposed unincurred enhancement would add SAR 30,000 each year; financing costs SAR 6,000 annually. Use pre-tax discount rate 10% with no duplicated risk. FVLCD SAR 190,000. Calculate VIU and loss, explaining exclusions."
          },
          "calculation": [
            {
              "math": "110,000 ÷ 1.10 = 100,000"
            },
            {
              "math": "(110,000 + 11,000) ÷ 1.21 = 100,000"
            },
            {
              "math": "100,000 + 100,000 = 200,000"
            },
            {
              "math": "max(200,000, 190,000) = 200,000"
            },
            {
              "math": "240,000 − 200,000 = 40,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة انخفاض القيمة",
                "en": "Impairment loss (P/L)"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع انخفاض قيمة المعدة",
                "en": "Accumulated impairment – equipment"
              },
              "debit": 0,
              "credit": 40000
            }
          ],
          "ref": "IAS 36:30–31, 39, 44–50, 55, 59"
        }
      ],
      "takeaways": [
        {
          "ar": "اعتمد التدفقات وفق التوقيت الصحيح.",
          "en": "Apply cash-flow timing correctly."
        },
        {
          "ar": "لا تكرر المخاطر في التدفقات والمعدل.",
          "en": "Do not duplicate risk in flows and rate."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "القيمة الحالية تقيس منفعة الاستخدام المتوقعة في الحالة الحالية للأصل.",
          "en": "Present value measures expected benefits of use in current condition."
        },
        "trap": {
          "ar": "لا تدخل خطة تحسين غير منفذة أو تكلفة تمويل في VIU.",
          "en": "Do not put unincurred enhancement or financing costs into VIU."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "السنة الأولى",
              "en": "Year one"
            },
            {
              "ar": "السنة الثانية مع التصرف",
              "en": "Year two including disposal"
            },
            {
              "ar": "القيمة الاستخدامية",
              "en": "Value in use"
            },
            {
              "ar": "المبلغ القابل للاسترداد",
              "en": "Recoverable amount"
            },
            {
              "ar": "الخسارة",
              "en": "Loss"
            }
          ],
          "why": {
            "ar": "استبعد أثر التحسين المستقبلي 30,000 وتكاليف التمويل 6,000؛ التدفقات المتاحة تشمل الصيانة اللازمة والتصرف النهائي فقط. VIU أكبر من FVLCD، والقيمة بعد الخسارة 200,000.",
            "en": "Exclude future enhancement benefit 30,000 and financing cost 6,000; available flows include necessary maintenance and final disposal. VIU exceeds FVLCD, leaving carrying amount 200,000."
          }
        }
      ],
      "exam": {
        "ar": "اعرض كل سنة ومعامل الخصم ثم مجموع VIU، واكتب سبب الاستبعاد.",
        "en": "Show each year and discount factor, total VIU, and exclusion rationale."
      }
    }
  },
  {
    "sheet": {
      "id": "ias36-individual-assets",
      "title": {
        "ar": "انخفاض الأصل الفردي: الربح أو الخسارة وOCI",
        "en": "Individual asset impairment: P/L and OCI"
      },
      "summary": {
        "ar": "في نموذج التكلفة تكون الخسارة في الربح أو الخسارة. في نموذج إعادة التقييم تعامل كهبوط إعادة تقييم وفق معيار الأصل.",
        "en": "Cost-model impairment goes to profit or loss. Revalued asset impairment is treated as a revaluation decrease under the relevant asset standard."
      },
      "rules": [
        {
          "title": {
            "ar": "نموذج التكلفة",
            "en": "Cost model"
          },
          "detail": {
            "ar": "اعترف بالخسارة فورًا في الربح أو الخسارة، وخفض القيمة الدفترية إلى القيمة القابلة للاسترداد.",
            "en": "Recognise impairment immediately in profit or loss; reduce carrying amount to recoverable amount."
          },
          "ref": "IAS 36:59–60"
        },
        {
          "title": {
            "ar": "نموذج إعادة التقييم",
            "en": "Revaluation model"
          },
          "detail": {
            "ar": "تُحمل الخسارة على OCI إلى حد رصيد فائض إعادة التقييم لهذا الأصل نفسه، والباقي في الربح أو الخسارة.",
            "en": "Recognise impairment in OCI up to the existing revaluation surplus for that same asset; remaining loss is in profit or loss."
          },
          "ref": "IAS 36:60–61; IAS 16:40"
        },
        {
          "title": {
            "ar": "إعادة حساب الإهلاك",
            "en": "Revise depreciation"
          },
          "detail": {
            "ar": "بعد الخسارة، وزع القيمة الدفترية المعدلة ناقص القيمة المتبقية على العمر المتبقي مستقبلًا؛ وراجع IAS 12 للآثار الضريبية.",
            "en": "After the loss, allocate revised carrying amount less residual value over remaining useful life prospectively; consider IAS 12 tax effects."
          },
          "ref": "IAS 36:63–64"
        }
      ],
      "flow": [
        {
          "ar": "حدد نموذج القياس ورصيد الفائض للأصل نفسه.",
          "en": "Identify measurement model and same-asset surplus."
        },
        {
          "ar": "احسب الخسارة وقسّمها بين OCI وP/L بحسب الحالة.",
          "en": "Compute the loss and split OCI/P/L where applicable."
        },
        {
          "ar": "أعد حساب الإهلاك من القيمة بعد الخسارة وراجع الضرائب.",
          "en": "Recompute depreciation from impaired amount and consider tax."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "التكلفة",
            "en": "Cost"
          },
          "treatment": {
            "ar": "الخسارة كلها في الربح أو الخسارة.",
            "en": "Entire loss in profit or loss."
          },
          "ref": "IAS 36:60"
        },
        {
          "item": {
            "ar": "إعادة التقييم",
            "en": "Revaluation"
          },
          "treatment": {
            "ar": "OCI حتى فائض الأصل، والباقي P/L.",
            "en": "OCI up to same-asset surplus; excess P/L."
          },
          "ref": "IAS 36:60–61"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "آلة بنموذج التكلفة وإهلاك لاحق",
            "en": "Cost-model machine and later depreciation"
          },
          "prompt": {
            "ar": "حالة مستقلة: القيمة الدفترية لآلة في نهاية السنة 260,000 ريال والقيمة القابلة للاسترداد 200,000 ريال. العمر المتبقي 4 سنوات والقيمة المتبقية صفر، الإهلاك بالقسط الثابت. احسب خسارة السنة والإهلاك السنوي مستقبلًا؛ سجل الخسارة فقط في تاريخ الاختبار (تجاهل الضريبة لهذه المسألة).",
            "en": "Independent case: end-year machine carrying SAR 260,000 and recoverable amount SAR 200,000. Remaining life four years, nil residual, straight-line. Calculate current-year impairment and future annual depreciation. Post impairment only at testing date (ignore tax in this example)."
          },
          "calculation": [
            {
              "math": "260,000 − 200,000 = 60,000"
            },
            {
              "math": "(200,000 − 0) ÷ 4 = 50,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة انخفاض القيمة",
                "en": "Impairment loss (P/L)"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع انخفاض قيمة الآلة",
                "en": "Accumulated impairment – machine"
              },
              "debit": 0,
              "credit": 60000
            }
          ],
          "ref": "IAS 36:59–60, 63"
        },
        {
          "title": {
            "ar": "أرض معاد تقييمها",
            "en": "Revalued land"
          },
          "prompt": {
            "ar": "حالة مستقلة: أرض بموجب نموذج إعادة التقييم في IAS 16، قيمتها الدفترية 150,000 ريال وقيمتها القابلة للاسترداد 110,000، ويخصها فائض إعادة تقييم متاح 25,000 ريال. لا إعادة تقييم أخرى أو ضرائب لهذه المسألة. اعترف بخسارة الانخفاض وحدد الأثر على OCI وP/L.",
            "en": "Independent case: IAS 16 revalued land carrying SAR 150,000, recoverable SAR 110,000, available revaluation surplus for this land SAR 25,000. No other revaluation or tax in this example. Recognise impairment, identifying OCI and P/L."
          },
          "calculation": [
            {
              "math": "150,000 − 110,000 = 40,000"
            },
            {
              "math": "min(40,000, 25,000) = 25,000"
            },
            {
              "math": "40,000 − 25,000 = 15,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "انخفاض إعادة التقييم في OCI",
                "en": "Revaluation decrease (OCI)"
              },
              "debit": 25000,
              "credit": 0
            },
            {
              "account": {
                "ar": "خسارة انخفاض القيمة",
                "en": "Impairment loss (P/L)"
              },
              "debit": 15000,
              "credit": 0
            },
            {
              "account": {
                "ar": "الأرض / انخفاض القيمة",
                "en": "Land / impairment"
              },
              "debit": 0,
              "credit": 40000
            }
          ],
          "ref": "IAS 36:60–61; IAS 16:40"
        }
      ],
      "takeaways": [
        {
          "ar": "الجزء المقابل لفائض الأصل في OCI وليس مصروفًا في P/L.",
          "en": "The same-asset surplus part is OCI, not P/L expense."
        },
        {
          "ar": "الإهلاك المستقبلي يعتمد على القيمة المعدلة.",
          "en": "Future depreciation depends on the revised carrying amount."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المعالجة تحافظ على اتساق انخفاض القيمة مع نموذج القياس السابق.",
          "en": "Treatment is consistent with the existing measurement model."
        },
        "trap": {
          "ar": "لا تخصم الخسارة كلها من OCI لمجرد وجود فائض عام للمنشأة.",
          "en": "Do not use total entity surplus to justify all-OCI treatment."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الخسارة",
              "en": "Impairment"
            },
            {
              "ar": "الإهلاك المعدل",
              "en": "Revised depreciation"
            }
          ],
          "why": {
            "ar": "بعد الخسارة تظهر الآلة بـ200,000 ريال والإهلاك المتوقع 50,000 سنويًا. لا تسجل إهلاك السنوات المقبلة فورًا.",
            "en": "After impairment the machine is carried at 200,000 and expected annual depreciation is 50,000. Future-year depreciation is not posted immediately."
          }
        },
        {
          "steps": [
            {
              "ar": "إجمالي الخسارة",
              "en": "Total loss"
            },
            {
              "ar": "الجزء في OCI",
              "en": "OCI portion"
            },
            {
              "ar": "الجزء في P/L",
              "en": "P/L portion"
            }
          ],
          "why": {
            "ar": "تعامل الخسارة كهبوط إعادة تقييم؛ يستنفد فائض الأرض نفسها، لا فائض أصل آخر. تصبح الأرض 110,000 ريال.",
            "en": "Treat as a revaluation decrease: use this land's surplus, not another asset's surplus. Land becomes 110,000."
          }
        }
      ],
      "exam": {
        "ar": "SHOW احسب الفرق، ثم وزّعه صراحة على P/L وOCI واذكر القيمة الجديدة والإهلاك.",
        "en": "SHOW the difference, split P/L/OCI and state revised amount and depreciation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias36-cgu-allocation",
      "title": {
        "ar": "وحدة توليد النقد: توزيع الخسارة وحدودها",
        "en": "Cash-generating unit: allocation and floors"
      },
      "summary": {
        "ar": "إذا تعذر تحديد الاسترداد لأصل منفرد، اختبر أصغر مجموعة ذات تدفقات نقدية داخلة مستقلة إلى حد كبير. خصص الخسارة أولًا للشهرة، ثم للأصول الأخرى مع مراعاة الحدود.",
        "en": "When individual recovery cannot be determined, test the smallest group with largely independent cash inflows. Allocate first to goodwill then other assets subject to floors."
      },
      "rules": [
        {
          "title": {
            "ar": "تحديد الوحدة",
            "en": "Identify CGU"
          },
          "detail": {
            "ar": "حدد أصغر مجموعة تولد تدفقات داخلة مستقلة إلى حد كبير من أصل أو مجموعة أخرى، مع الاتساق بين الفترات ما لم يوجد مبرر للتغيير.",
            "en": "Use the smallest group generating cash inflows largely independently of other assets/groups, consistent from period to period unless change is justified."
          },
          "ref": "IAS 36:66–72"
        },
        {
          "title": {
            "ar": "ترتيب التخصيص",
            "en": "Allocation order"
          },
          "detail": {
            "ar": "بعد اختبار الأصول منفردة حيث يلزم، قارن الاسترداد بالقيمة الدفترية للوحدة على أساس متسق. خفض الشهرة المخصصة أولًا، ثم الأصول الأخرى بنسبة قيمها الدفترية.",
            "en": "After individual tests where required, compare CGU recovery with consistently determined carrying amount. Reduce allocated goodwill first, then other assets pro rata by carrying amounts."
          },
          "ref": "IAS 36:75–79, 97, 104"
        },
        {
          "title": {
            "ar": "حدود كل أصل",
            "en": "Individual floors"
          },
          "detail": {
            "ar": "لا تخفض أصلًا إلى أقل من أكبر: FVLCD (إن أمكن قياسها)، VIU (إن أمكن تحديدها)، وصفر. أعد توزيع الخسارة غير المخصصة على الأصول الأخرى المشمولة وفق النسب والحدود. إن بقيت خسارة لا تسجل التزامًا إلا إذا أوجب معيار آخر ذلك.",
            "en": "Do not reduce an asset below the highest of FVLCD (if measurable), VIU (if determinable) and zero. Reallocate unallocated loss pro rata to other included assets subject to floors. Any remaining amount creates a liability only if another standard requires it."
          },
          "ref": "IAS 36:105–108"
        }
      ],
      "flow": [
        {
          "ar": "حدد نطاق الوحدة وقيمها والحدود.",
          "en": "Identify unit, balances and floors."
        },
        {
          "ar": "احسب الخسارة الإجمالية ثم اشطب الشهرة حتى رصيدها.",
          "en": "Compute total loss then write off goodwill up to its balance."
        },
        {
          "ar": "وزع المتبقي بالنسب، طبّق الحدود وأعد التوزيع.",
          "en": "Allocate residual pro rata, enforce floors and reallocate."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الشهرة",
            "en": "Goodwill"
          },
          "treatment": {
            "ar": "تُخفض أولًا إلى حد الصفر.",
            "en": "Reduced first down to zero."
          },
          "ref": "IAS 36:104(a)"
        },
        {
          "item": {
            "ar": "الأصول الأخرى",
            "en": "Other assets"
          },
          "treatment": {
            "ar": "نسب القيم الدفترية بعد مراعاة الحدود الفردية.",
            "en": "Carrying-amount ratios subject to individual floors."
          },
          "ref": "IAS 36:104(b), 105"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حد أصل يغيّر التوزيع",
            "en": "Asset floor changes allocation"
          },
          "prompt": {
            "ar": "حالة مستقلة: وحدة تضم شهرة 60,000 ريال وأصل أ 180,000 وأصل ب 120,000، وفق نموذج التكلفة. لا مؤشرات لانخفاض مستقل قبل اختبار الوحدة؛ المبلغ القابل للاسترداد للوحدة 230,000. الحد الأدنى لأ هو 155,000 (FVLCD 155,000، VIU منفردًا لا يمكن تحديدها)، والحد لب 60,000 (FVLCD 60,000، VIU منفردًا لا يمكن تحديدها). تجاهل الضرائب. وزع الخسارة مع الحدود.",
            "en": "Independent case: CGU contains goodwill SAR 60,000, asset A SAR 180,000 and asset B SAR 120,000, cost model. No separate impairment before the CGU test; CGU recoverable amount SAR 230,000. A floor SAR 155,000 (FVLCD 155,000, individual VIU not determinable), B floor SAR 60,000 (FVLCD 60,000, individual VIU not determinable). Ignore tax. Allocate impairment including floors."
          },
          "calculation": [
            {
              "math": "(60,000 + 180,000 + 120,000) − 230,000 = 130,000"
            },
            {
              "math": "130,000 − 60,000 = 70,000"
            },
            {
              "math": "70,000 × 180,000 ÷ 300,000 = 42,000"
            },
            {
              "math": "70,000 × 120,000 ÷ 300,000 = 28,000"
            },
            {
              "math": "180,000 − 155,000 = 25,000"
            },
            {
              "math": "70,000 − 25,000 = 45,000"
            },
            {
              "math": "0 + 155,000 + (120,000 − 45,000) = 230,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة انخفاض الوحدة",
                "en": "CGU impairment loss (P/L)"
              },
              "debit": 130000,
              "credit": 0
            },
            {
              "account": {
                "ar": "الشهرة",
                "en": "Goodwill"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "مجمع انخفاض قيمة الأصل أ",
                "en": "Accumulated impairment – A"
              },
              "debit": 0,
              "credit": 25000
            },
            {
              "account": {
                "ar": "مجمع انخفاض قيمة الأصل ب",
                "en": "Accumulated impairment – B"
              },
              "debit": 0,
              "credit": 45000
            }
          ],
          "ref": "IAS 36:104–105"
        }
      ],
      "takeaways": [
        {
          "ar": "إجمالي الخسارة لا يتغير بمجرد أن يقيّد حد أصل حصة التخصيص.",
          "en": "An asset floor does not itself reduce total CGU impairment."
        },
        {
          "ar": "راجع المبلغ النهائي لكل أصل وحده، لا مجموع الوحدة فقط.",
          "en": "Check each final asset balance against its own floor, not only CGU total."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تختبر الوحدة عندما ترتبط التدفقات بالأصول مجتمعة؛ الحدود تمنع تخفيض أصل إلى أقل من استرداده الفردي الممكن.",
          "en": "CGU testing reflects joint inflows; floors prevent reduction below individual recoverable measures."
        },
        "trap": {
          "ar": "لا تضع الشهرة في مقام نسب التوزيع بعد شطبها.",
          "en": "Exclude goodwill from pro rata denominator after its write-off."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الخسارة الإجمالية",
              "en": "Total loss"
            },
            {
              "ar": "بعد شطب الشهرة",
              "en": "Remaining after goodwill"
            },
            {
              "ar": "التخصيص النظري إلى أ",
              "en": "Theoretical allocation to A"
            },
            {
              "ar": "التخصيص النظري إلى ب",
              "en": "Theoretical allocation to B"
            },
            {
              "ar": "حد خسارة أ",
              "en": "A loss cap"
            },
            {
              "ar": "التخصيص المعدل إلى ب",
              "en": "Reallocated loss to B"
            },
            {
              "ar": "رصيد الوحدة بعد الخسارة",
              "en": "Closing unit"
            }
          ],
          "why": {
            "ar": "تخصيص أ النظري 42,000 يخفضه دون 155,000، فيقتصر على 25,000. تُنقل 17,000 إلى ب ليصبح تخصيصه 45,000، ورصيده 75,000 أعلى من حده 60,000. مجموع القيم يطابق الاسترداد.",
            "en": "A's theoretical 42,000 breaches its 155,000 floor, so it is capped at 25,000. Reallocate 17,000 to B (total B loss 45,000, remaining 75,000 above 60,000 floor). Final amounts reconcile to recoverable amount."
          }
        }
      ],
      "exam": {
        "ar": "اعرض جدول الشهرة والأصول: قبل، تخصيص أولي، حد، إعادة توزيع، بعد. أظهر المصالحة.",
        "en": "Show goodwill and assets: before, initial allocation, floor, reallocation, after. Reconcile."
      }
    }
  },
  {
    "sheet": {
      "id": "ias36-goodwill-nci",
      "title": {
        "ar": "الشهرة والحصص غير المسيطرة",
        "en": "Goodwill and non-controlling interests"
      },
      "summary": {
        "ar": "اختبر الشهرة ضمن الوحدات التي تستفيد من التآزر. يختلف اختبار الشهرة الكاملة عن الشهرة الجزئية عندما لا تكون حصة NCI في الشهرة مثبتة في الدفاتر.",
        "en": "Test goodwill in the units benefiting from synergies. Full and proportionate goodwill differ when the NCI share of goodwill is unrecognised."
      },
      "rules": [
        {
          "title": {
            "ar": "تخصيص الشهرة والاختبار",
            "en": "Allocate and test goodwill"
          },
          "detail": {
            "ar": "خصص الشهرة من تاريخ الاستحواذ للوحدات أو مجموعاتها المتوقع استفادتها من التآزر، على أدنى مستوى تراقب فيه الإدارة الشهرة ولا يزيد عن قطاع تشغيلي قبل التجميع. اختبر سنويًا وعند مؤشر؛ وإذا تخص شهرة مشتراة خلال السنة الوحدة فاختبر قبل نهاية السنة.",
            "en": "Allocate goodwill from acquisition to units/groups expected to benefit from synergies, at the lowest internal monitoring level no larger than an operating segment before aggregation. Test annually and on indication; test newly acquired goodwill's unit before year end."
          },
          "ref": "IAS 36:80, 90, 96"
        },
        {
          "title": {
            "ar": "الشهرة الكاملة",
            "en": "Full goodwill"
          },
          "detail": {
            "ar": "إذا قيست NCI بالقيمة العادلة، تتضمن الشهرة حصة الشركة الأم وNCI. خصص الانخفاض المتعلق بالشهرة وفق أساس توزيع الربح أو الخسارة؛ في الأمثلة نفترض نسب الملكية متساوية مع نسب توزيع الأرباح.",
            "en": "Where NCI is measured at fair value, goodwill includes both parent and NCI. Attribute goodwill impairment on the basis profit/loss is allocated; illustrations assume ownership percentages equal profit-allocation interests."
          },
          "ref": "IAS 36:Appendix C: C2–C6; IFRS 3:19"
        },
        {
          "title": {
            "ar": "الشهرة الجزئية",
            "en": "Proportionate goodwill"
          },
          "detail": {
            "ar": "إذا قيست NCI كنسبة من صافي الأصول المحددة، فإن الشهرة غير المعترف بها لحصتها تضاف تقديريًا للاختبار فقط. بعد تحديد الخسارة الإجمالية، يُعترف فقط بحصة الشهرة المثبتة من خسارتها؛ إذا تجاوزت الخسارة الشهرة الافتراضية، تخفض الأصول الأخرى حسب IAS 36 وتوزع خسارتها على الأم وNCI.",
            "en": "If NCI is measured proportionately to identifiable net assets, notionally gross up unrecognised NCI goodwill for testing only. Recognise only the recognised share of goodwill impairment; where loss exceeds notional goodwill, reduce other assets under IAS 36 and attribute those losses to parent and NCI."
          },
          "ref": "IAS 36:Appendix C: C3–C8"
        }
      ],
      "flow": [
        {
          "ar": "حدد اختيار قياس NCI عند الاستحواذ.",
          "en": "Identify acquisition-date NCI measurement."
        },
        {
          "ar": "أضف الشهرة غير المثبتة افتراضيًا فقط إذا كانت جزئية.",
          "en": "Gross up unrecognised goodwill only where proportionate."
        },
        {
          "ar": "اختبر الوحدة واكتب مبلغ الخسارة المثبتة وتوزيعها.",
          "en": "Test CGU and show recognised loss and attribution."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الشهرة الكاملة",
            "en": "Full goodwill"
          },
          "treatment": {
            "ar": "الشهرة الظاهرة تشمل NCI؛ لا تضخيم، والخسارة المثبتة توزع.",
            "en": "Recognised goodwill includes NCI; no gross-up, and recognised loss is attributed."
          },
          "ref": "IAS 36:C2–C6"
        },
        {
          "item": {
            "ar": "الشهرة الجزئية",
            "en": "Proportionate goodwill"
          },
          "treatment": {
            "ar": "الزيادة الافتراضية للاختبار ليست أصلًا مثبتًا ولا قيد استحواذ جديدًا.",
            "en": "Notional gross-up is a test adjustment only, not a recognised asset or fresh acquisition entry."
          },
          "ref": "IAS 36:C3–C8"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "الشهرة الكاملة وتوزيع الخسارة",
            "en": "Full goodwill impairment and attribution"
          },
          "prompt": {
            "ar": "حالة مستقلة: أم تمتلك 80% من تابعة، وNCI 20% مقيسة بالقيمة العادلة عند الاستحواذ. في القوائم المجمعة لوحدة تمثل كامل التابعة، الشهرة المثبتة 100,000 ريال، صافي الأصول الأخرى 400,000، والاسترداد 440,000. نسب توزيع النتيجة 80/20؛ لا اختبارات منفصلة تستلزم خسائر أخرى وتجاهل الضريبة. احسب القيد المجمع وتوزيع الخسارة.",
            "en": "Independent case: parent owns 80%, NCI 20% measured at fair value on acquisition. Consolidated CGU representing the entire subsidiary contains recognised goodwill SAR 100,000, other net assets SAR 400,000, recoverable amount SAR 440,000. Profit attribution 80/20; no separate impairment and ignore tax. Compute consolidated entry and allocation."
          },
          "calculation": [
            {
              "math": "100,000 + 400,000 = 500,000"
            },
            {
              "math": "500,000 − 440,000 = 60,000"
            },
            {
              "math": "60,000 × 80% = 48,000"
            },
            {
              "math": "60,000 × 20% = 12,000"
            },
            {
              "math": "100,000 − 60,000 = 40,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة انخفاض الشهرة المجمعة",
                "en": "Consolidated goodwill impairment loss (P/L)"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "الشهرة",
                "en": "Goodwill"
              },
              "debit": 0,
              "credit": 60000
            }
          ],
          "ref": "IAS 36:104, Appendix C:C2–C6; IFRS 3:19"
        },
        {
          "title": {
            "ar": "الشهرة الجزئية: الزيادة الافتراضية",
            "en": "Proportionate goodwill: notional gross-up"
          },
          "prompt": {
            "ar": "حالة مستقلة: أم 80% وNCI 20% مقيسة بنسبة صافي الأصول المحددة عند الاستحواذ. الشهرة المثبتة للأم 80,000 ريال، صافي الأصول الأخرى 400,000، والاسترداد للوحدة الكاملة 430,000. افترض أن حصة الشهرة غير المثبتة تحدد بتضخيم 80,000 بنسبة الملكية. تجاهل الضريبة. احسب الخسارة الافتراضية والمثبتة وتوزيعها.",
            "en": "Independent case: parent 80%, NCI 20% measured at proportionate identifiable net assets on acquisition. Recognised parent goodwill SAR 80,000; other net assets SAR 400,000; whole-CGU recovery SAR 430,000. Assume unrecognised NCI goodwill is determined by grossing up SAR 80,000 using ownership. Ignore tax. Calculate notional and recognised impairment and attribution."
          },
          "calculation": [
            {
              "math": "80,000 ÷ 80% = 100,000"
            },
            {
              "math": "(100,000 + 400,000) − 430,000 = 70,000"
            },
            {
              "math": "70,000 × 20% = 14,000"
            },
            {
              "math": "70,000 × 80% = 56,000"
            },
            {
              "math": "80,000 − 56,000 = 24,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة انخفاض الشهرة المجمعة",
                "en": "Consolidated goodwill impairment loss (P/L)"
              },
              "debit": 56000,
              "credit": 0
            },
            {
              "account": {
                "ar": "الشهرة المثبتة",
                "en": "Recognised goodwill"
              },
              "debit": 0,
              "credit": 56000
            }
          ],
          "ref": "IAS 36:Appendix C:C3–C8"
        }
      ],
      "takeaways": [
        {
          "ar": "الزيادة الافتراضية لا تسجل قيدًا مستقلًا.",
          "en": "Notional gross-up creates no accounting entry."
        },
        {
          "ar": "إذا مس الانخفاض الأصول الأخرى بعد استنفاد الشهرة الافتراضية، تخص الأجزاء المثبتة جميع المساهمين بحسب توزيع النتائج.",
          "en": "If impairment extends beyond notional goodwill, recognised other-asset losses are attributed to all shareholders according to profit allocation."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المقارنة تتم مع استرداد الوحدة بكاملها؛ لذلك يجب توحيد أساس القياس.",
          "en": "Recovery pertains to the entire CGU, so test bases must match."
        },
        "trap": {
          "ar": "لا تعترف بخسارة الشهرة غير المثبتة أو تُنقص NCI بها.",
          "en": "Do not recognise impairment of unrecognised goodwill or reduce NCI for it."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القيمة الدفترية",
              "en": "Carrying amount"
            },
            {
              "ar": "خسارة الشهرة",
              "en": "Goodwill loss"
            },
            {
              "ar": "حصة الأم",
              "en": "Parent attribution"
            },
            {
              "ar": "حصة NCI",
              "en": "NCI attribution"
            },
            {
              "ar": "الشهرة المتبقية",
              "en": "Remaining goodwill"
            }
          ],
          "why": {
            "ar": "الشهرة الكاملة تشمل حصة NCI بالفعل، فلا تُضخّم. القيد المجمع 60,000؛ ثم توزع الخسارة في إسناد نتائج الفترة 48,000 للأم و12,000 لـNCI. القيمة بعد الاختبار 440,000.",
            "en": "Full goodwill already includes NCI, so no gross-up. Consolidated loss is 60,000, then attributed 48,000 to parent and 12,000 to NCI in period results. Closing unit carrying amount 440,000."
          }
        },
        {
          "steps": [
            {
              "ar": "الشهرة الافتراضية الكاملة",
              "en": "Notional full goodwill"
            },
            {
              "ar": "الخسارة على أساس الاختبار",
              "en": "Test-basis loss"
            },
            {
              "ar": "حصة شهرة غير مثبتة",
              "en": "Unrecognised goodwill loss"
            },
            {
              "ar": "الخسارة المثبتة للأم",
              "en": "Recognised parent goodwill impairment"
            },
            {
              "ar": "الشهرة المثبتة بعد الخسارة",
              "en": "Recognised closing goodwill"
            }
          ],
          "why": {
            "ar": "الخسارة الافتراضية 70,000 أقل من الشهرة الافتراضية 100,000؛ لذلك لا انخفاض في الأصول الأخرى ولا خسارة مثبتة على NCI. خسارة الأم 56,000، وحصة 14,000 لا تثبت لأنها تتعلق بشهرة غير معترف بها. القيمة الدفترية المثبتة بعد الاختبار 424,000، والفرق 6,000 عن الاسترداد هو شهرة NCI المتبقية غير المثبتة.",
            "en": "Notional loss 70,000 is less than notional goodwill 100,000, so no other asset loss and no recognised NCI impairment. Recognise parent's 56,000 only; 14,000 relates to unrecognised goodwill. Recognised closing carrying amount is 424,000; the 6,000 difference from recovery is remaining unrecognised NCI goodwill."
          }
        }
      ],
      "exam": {
        "ar": "اذكر اختيار NCI؛ اعرض gross-up إن لزم؛ افصل notional loss عن recognised loss وتوزيعها.",
        "en": "Identify NCI choice; show any gross-up; separate notional loss, recognised loss and attribution."
      }
    }
  },
  {
    "sheet": {
      "id": "ias36-reversal-depreciation",
      "title": {
        "ar": "عكس خسارة الانخفاض والإهلاك اللاحق",
        "en": "Reversal and subsequent depreciation"
      },
      "summary": {
        "ar": "اعكس الخسائر للأصول غير الشهرة إذا تغيرت تقديرات المبلغ القابل للاسترداد، مع حد القيمة التي كانت ستبقى بعد الإهلاك دون خسارة سابقة.",
        "en": "Reverse non-goodwill impairments on a change in recovery estimates, capped at the carrying amount that would exist net of depreciation without prior impairment."
      },
      "rules": [
        {
          "title": {
            "ar": "مؤشرات العكس",
            "en": "Reversal indicators"
          },
          "detail": {
            "ar": "راجع في كل تاريخ تقرير هل توجد مؤشرات على زوال أو انخفاض الخسارة السابقة لغير الشهرة. اعكس فقط عند تغير التقديرات المعتمدة لقياس المبلغ القابل للاسترداد، لا لمجرد مرور الزمن أو فك الخصم.",
            "en": "At each reporting date review whether indicators show a prior non-goodwill loss has reduced or ceased. Reverse only where estimates of recoverable amount have changed, not merely because time passed or discount unwound."
          },
          "ref": "IAS 36:110–116"
        },
        {
          "title": {
            "ar": "سقف العكس وموقعه",
            "en": "Reversal cap and presentation"
          },
          "detail": {
            "ar": "لا تتجاوز القيمة الدفترية التي كانت ستثبت (بعد الإهلاك/الإطفاء) دون الخسارة السابقة. العكس في P/L، إلا للأصل المعاد تقييمه فيعامل كزيادة إعادة تقييم، فيعكس أولًا خسارة الأصل السابقة في P/L ثم OCI وفق القواعد.",
            "en": "Do not exceed the carrying amount that would have been determined net of depreciation/amortisation without the prior loss. Reverse in P/L unless revalued, where treated as a revaluation increase, reversing prior P/L loss on the same asset first then OCI under applicable rules."
          },
          "ref": "IAS 36:117–120; IAS 16:39"
        },
        {
          "title": {
            "ar": "الوحدة والشهرة والإهلاك",
            "en": "CGU, goodwill and depreciation"
          },
          "detail": {
            "ar": "خصص عكس الوحدة للأصول الأخرى غير الشهرة بنسبة القيم الدفترية مع حدود كل أصل؛ لا تعكس انخفاض الشهرة أبدًا. أعد احتساب الإهلاك مستقبلًا بعد العكس.",
            "en": "Allocate a CGU reversal pro rata to assets other than goodwill, subject to individual caps; never reverse goodwill impairment. Recompute subsequent depreciation prospectively."
          },
          "ref": "IAS 36:121–125"
        }
      ],
      "flow": [
        {
          "ar": "حدد تغير التقدير ومؤشر العكس.",
          "en": "Identify changed estimate and reversal evidence."
        },
        {
          "ar": "احسب السقف بعد الإهلاك وكلا المبلغين.",
          "en": "Compute depreciated no-loss cap and current recoverable amount."
        },
        {
          "ar": "اختر الأقل كقيمة محدثة، ثم احسب العكس وأعد حساب الإهلاك.",
          "en": "Use lower as updated carrying value, compute reversal and revised depreciation."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الأصل غير المعاد تقييمه",
            "en": "Non-revalued asset"
          },
          "treatment": {
            "ar": "العكس في P/L ضمن سقف عدم الانخفاض.",
            "en": "Reversal in P/L within no-impairment cap."
          },
          "ref": "IAS 36:117, 119"
        },
        {
          "item": {
            "ar": "الشهرة",
            "en": "Goodwill"
          },
          "treatment": {
            "ar": "لا عكس حتى إذا تعافت الوحدة.",
            "en": "No reversal even if CGU recovers."
          },
          "ref": "IAS 36:124"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "سقف العكس بعد الإهلاك",
            "en": "Reversal cap after depreciation"
          },
          "prompt": {
            "ar": "حالة مستقلة: آلة وفق نموذج التكلفة كانت منخفضة القيمة. اليوم قيمتها الدفترية 120,000 ريال، ولو لم تقع الخسارة السابقة لبلغت القيمة بعد الإهلاك 140,000. بسبب تغير تقدير التدفقات أصبحت القيمة القابلة للاسترداد 155,000. بقي 4 سنوات دون قيمة متبقية. احسب العكس والإهلاك المستقبلي؛ سجل العكس فقط، وتجاهل الضريبة.",
            "en": "Independent case: previously impaired cost-model machine now carrying SAR 120,000; without previous impairment its depreciated carrying amount would be SAR 140,000. Changed cash-flow estimates raise recoverable amount to SAR 155,000. Four years remain, nil residual. Calculate reversal and future depreciation; post reversal only, ignore tax."
          },
          "calculation": [
            {
              "math": "min(155,000, 140,000) = 140,000"
            },
            {
              "math": "140,000 − 120,000 = 20,000"
            },
            {
              "math": "120,000 ÷ 4 = 30,000"
            },
            {
              "math": "140,000 ÷ 4 = 35,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مجمع انخفاض قيمة الآلة",
                "en": "Accumulated impairment – machine"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "عكس خسارة انخفاض القيمة",
                "en": "Impairment reversal (P/L)"
              },
              "debit": 0,
              "credit": 20000
            }
          ],
          "ref": "IAS 36:114, 117, 119, 121"
        },
        {
          "title": {
            "ar": "عكس انخفاض أرض معاد تقييمها",
            "en": "Reversal of revalued land impairment"
          },
          "prompt": {
            "ar": "حالة مستقلة: أرض قيمتها اليوم 110,000 ريال بعد خسارة سابقة 40,000 (15,000 في P/L و25,000 في OCI). لولا الخسارة لكانت 150,000، والأرض غير قابلة للإهلاك. نتيجة تغير التقديرات أصبح مبلغ الاسترداد 160,000. احسب عكس IAS 36 فقط، دون افتراض إعادة تقييم مستقلة، وتجاهل الضريبة.",
            "en": "Independent case: revalued land is now SAR 110,000 after prior impairment of SAR 40,000 (15,000 in P/L and 25,000 in OCI). Without the impairment it would be SAR 150,000; land is non-depreciable. Changed estimates give recoverable amount SAR 160,000. Compute IAS 36 reversal only; do not assume a separate revaluation. Ignore tax."
          },
          "calculation": [
            {
              "math": "min(160,000, 150,000) = 150,000"
            },
            {
              "math": "150,000 − 110,000 = 40,000"
            },
            {
              "math": "min(40,000, 15,000) = 15,000"
            },
            {
              "math": "40,000 − 15,000 = 25,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "الأرض / عكس انخفاض القيمة",
                "en": "Land / reversal of impairment"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "عكس الخسارة السابقة",
                "en": "Reversal of prior loss (P/L)"
              },
              "debit": 0,
              "credit": 15000
            },
            {
              "account": {
                "ar": "زيادة إعادة التقييم (OCI)",
                "en": "Revaluation increase (OCI)"
              },
              "debit": 0,
              "credit": 25000
            }
          ],
          "ref": "IAS 36:117–120; IAS 16:39"
        }
      ],
      "takeaways": [
        {
          "ar": "عكس الخسارة لا يعني أن الأصل يتجاوز مسار قيمته الدفترية الطبيعية.",
          "en": "Reversal does not mean the asset exceeds its normal carrying-amount trajectory."
        },
        {
          "ar": "لا عكس للشهرة: لا يُثبت تحسن الشهرة داخليًا.",
          "en": "No goodwill reversal: internally generated goodwill improvement is not recognised."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "العكس يعيد أصلًا إلى قيمة يمكن استردادها دون خلق زيادة غير مبررة عن مساره قبل الانخفاض.",
          "en": "Reversal restores recoverable value without an unjustified uplift beyond the no-impairment trajectory."
        },
        "trap": {
          "ar": "لا تأخذ القيمة القابلة للاسترداد مباشرة إذا تجاوزت السقف.",
          "en": "Do not use recoverable amount directly when above the ceiling."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القيمة بعد تطبيق السقف",
              "en": "Capped updated amount"
            },
            {
              "ar": "مبلغ العكس",
              "en": "Reversal"
            },
            {
              "ar": "الإهلاك قبل العكس",
              "en": "Depreciation before reversal"
            },
            {
              "ar": "الإهلاك بعد العكس",
              "en": "Depreciation after reversal"
            }
          ],
          "why": {
            "ar": "لا تُرفع الآلة إلى 155,000؛ سقف عدم الخسارة محسوب بعد الإهلاك 140,000، وليس التكلفة الأصلية. يزداد الإهلاك السنوي مستقبلًا من 30,000 إلى 35,000.",
            "en": "Do not raise machine to 155,000; no-impairment depreciated cap is 140,000, not original cost. Future annual depreciation increases from 30,000 to 35,000."
          }
        },
        {
          "steps": [
            {
              "ar": "قيمة ما بعد العكس",
              "en": "Capped carrying amount"
            },
            {
              "ar": "العكس الإجمالي",
              "en": "Total reversal"
            },
            {
              "ar": "عكس P/L",
              "en": "P/L recovery"
            },
            {
              "ar": "زيادة OCI",
              "en": "OCI increase"
            }
          ],
          "why": {
            "ar": "العكس ضمن سقف 150,000 فقط. يعكس أولًا الجزء السابق في P/L لنفس الأصل، ثم يعترف بالرصيد كزيادة في OCI. أي إعادة تقييم مستقلة تخضع لـIAS 16 وليست جزءًا من عكس IAS 36 هنا.",
            "en": "The reversal is capped at 150,000. Recover the same asset's prior P/L loss first, then recognise the balance in OCI. A separate revaluation would be governed by IAS 16, outside this IAS 36 reversal."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الاسترداد والسقف والأقل والفرق؛ EXPLAIN موضع العكس وحظر عكس الشهرة.",
        "en": "SHOW recoverable amount, cap, lower amount and difference; EXPLAIN presentation and goodwill prohibition."
      }
    }
  },
  {
    "sheet": {
      "id": "ias36-disclosures",
      "title": {
        "ar": "العرض والإفصاح بعد الاختبار",
        "en": "Presentation and impairment disclosure"
      },
      "summary": {
        "ar": "الإفصاح يوضح مقدار الخسارة أو العكس وأين ظهر، وسبب التغير، وأساس القيمة القابلة للاسترداد وحساسية التقديرات حين تنطبق المتطلبات.",
        "en": "Disclose impairment/reversal amount and location, triggering circumstances, basis of recovery and assumptions/sensitivity where required."
      },
      "rules": [
        {
          "title": {
            "ar": "حسب فئة الأصول",
            "en": "By class of assets"
          },
          "detail": {
            "ar": "أفصح عن مبالغ الخسائر والعكس في P/L والبنود المعنية، ومبالغ الخسائر والعكس للأصول المعاد تقييمها في OCI. إذا قدمت معلومات القطاعات أفصح عن المبالغ حسب القطاع الذي تنطبق عليه المتطلبات.",
            "en": "Disclose losses/reversals recognised in P/L and relevant line items, and losses/reversals on revalued assets in OCI. If segment information is reported, disclose applicable amounts by segment."
          },
          "ref": "IAS 36:126–129"
        },
        {
          "title": {
            "ar": "انخفاض أو عكس أصل أو وحدة",
            "en": "Impaired or reversed asset/CGU"
          },
          "detail": {
            "ar": "أفصح عن الأحداث، المبلغ، طبيعة الأصل أو وصف الوحدة والقطاع حيث ينطبق، ومقدار الاسترداد وأساسه. لـFVLCD قدم معلومات التسلسل الهرمي وتقنيات التقييم والافتراضات المطلوبة؛ ولـVIU معدل الخصم الحالي والسابق عند اللزوم.",
            "en": "Disclose events, amount, asset nature or CGU description and segment if applicable, recoverable amount and basis. For FVLCD provide required hierarchy, valuation technique and assumption information; for VIU provide current and prior discount rates as required."
          },
          "ref": "IAS 36:130–131"
        },
        {
          "title": {
            "ar": "الشهرة والأعمار غير المحددة",
            "en": "Goodwill and indefinite lives"
          },
          "detail": {
            "ar": "للوحدات ذات حصة مهمة من الشهرة أو الأصول غير الملموسة بأعمار غير محددة، أفصح عن المبلغ المخصص وأساس الاسترداد والافتراضات وفترات التوقع ومعدلات النمو والخصم حيث تنطبق، وحساسية الافتراضات إذا كان تغير معقول يزيل هامش الاسترداد.",
            "en": "For CGUs with significant goodwill/indefinite-life intangibles, disclose allocations, recovery basis, assumptions, forecast periods, growth/discount rates as applicable and sensitivity where a reasonably possible assumption change removes headroom."
          },
          "ref": "IAS 36:134–135"
        }
      ],
      "flow": [
        {
          "ar": "اربط الخسائر والعكس بأرقام P/L وOCI وفئات الأصول.",
          "en": "Tie losses and reversals to P/L/OCI and asset classes."
        },
        {
          "ar": "حدد أساس الاسترداد والمسببات والإفصاحات الخاصة بالوحدات.",
          "en": "Identify recovery basis, triggers and unit-specific notes."
        },
        {
          "ar": "قيم الحساسية إذا كان تغير معقول قد يسبب انخفاضًا.",
          "en": "Assess sensitivity if reasonably possible change could cause impairment."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "VIU",
            "en": "Value in use"
          },
          "treatment": {
            "ar": "أساس الاسترداد ومعدلات الخصم والافتراضات المطلوبة المناسبة.",
            "en": "Recovery basis and relevant required discount rates/assumptions."
          },
          "ref": "IAS 36:130(g), 134(d)"
        },
        {
          "item": {
            "ar": "FVLCD",
            "en": "Fair value less costs of disposal"
          },
          "treatment": {
            "ar": "معلومات القيمة العادلة وتقنيات التقييم وفق المتطلبات المحددة.",
            "en": "Required fair-value and valuation technique information."
          },
          "ref": "IAS 36:130(f), 134(e)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مصالحة ملاحظة الانخفاض المسجل بالفعل",
            "en": "Reconcile an already-posted impairment note"
          },
          "prompt": {
            "ar": "حالة مستقلة: في هذه السنة سبق تسجيل خسارة معدات نموذج تكلفة 36,000 ريال في P/L وعكس خسارة معدات أخرى 8,000 في P/L. وسجلت أرض معاد تقييمها خسارة 12,000 ريال في OCI من فائضها. الأرقام مثبتة بالكامل ولا تقييم جديد؛ اكتب المجاميع المطلوبة للملاحظة وهل يلزم قيد إضافي.",
            "en": "Independent case: this year equipment cost-model impairment SAR 36,000 already posted in P/L and reversal on another machine SAR 8,000 already posted in P/L. Revalued land loss SAR 12,000 already posted in OCI against surplus. All amounts already recognised, no new valuation. Show note totals and whether a further entry is needed."
          },
          "calculation": [
            {
              "math": "36,000"
            },
            {
              "math": "8,000"
            },
            {
              "math": "36,000 − 8,000 = 28,000"
            },
            {
              "math": "12,000"
            }
          ],
          "journals": [],
          "ref": "IAS 36:126–131"
        }
      ],
      "takeaways": [
        {
          "ar": "الإفصاح ليس قيد اعتراف جديدًا.",
          "en": "Disclosure is not a new recognition entry."
        },
        {
          "ar": "لا تخف صافي المقاصة بين الخسائر والعكس عن قارئ القوائم.",
          "en": "Do not obscure gross loss and reversal information by netting."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الإفصاح يساعد المستخدم على تقييم حساسية الاسترداد للتقديرات.",
          "en": "Disclosure helps users assess sensitivity of recovery to estimates."
        },
        "trap": {
          "ar": "لا تقل صافي الخسارة فقط عندما يطلب المعيار الخسائر والعكس منفصلين.",
          "en": "Do not disclose only net loss where the standard requires separate loss/reversal amounts."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الخسائر في P/L",
              "en": "Losses in P/L"
            },
            {
              "ar": "العكس في P/L",
              "en": "Reversals in P/L"
            },
            {
              "ar": "صافي مصروف P/L للتصالح",
              "en": "P/L net expense reconciliation"
            },
            {
              "ar": "الخسارة في OCI",
              "en": "Losses in OCI"
            }
          ],
          "why": {
            "ar": "تظهر الملاحظة الخسائر 36,000 والعكس 8,000 منفصلين، مع بندي P/L؛ وتوضح خسارة OCI البالغة 12,000. صافي P/L 28,000 مصالحة فقط وليس بديلًا عن الإفصاح المنفصل. لا يوجد قيد جديد لأن القيود مكتملة. اطلب الأحداث والقيم القابلة للاسترداد وأساسها حيث تتطلب ظروف الأصول ذلك.",
            "en": "Show P/L losses 36,000 and reversals 8,000 separately with relevant line items; separately disclose OCI loss 12,000. Net P/L 28,000 is reconciliation only, not a substitute for separate disclosure. No new journal; entries were posted. Obtain events, recovery amounts and basis as required for the assets."
          }
        }
      ],
      "exam": {
        "ar": "اذكر الفئة ومبلغ الخسارة والعكس وموضع العرض، ثم الأساس والافتراضات المتصلة بالمطلوب.",
        "en": "State class, loss/reversal amounts and location, then relevant basis and assumptions."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
