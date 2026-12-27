import type { IfrsTopic } from "./ifrs-topic-workbooks";
/** Original bilingual DipIFR D4 study cases. */
export const ias28Topics = [
  {
    "sheet": {
      "id": "ias28-significant-influence",
      "title": {
        "ar": "التأثير الهام وتحديد نوع الاستثمار",
        "en": "Significant influence and investment classification"
      },
      "summary": {
        "ar": "التأثير الهام مشاركة في قرارات السياسات دون سيطرة أو سيطرة مشتركة؛ نسبة 20% قرينة قابلة للدحض.",
        "en": "Significant influence is participation in policy decisions without control or joint control; 20% is a rebuttable presumption."
      },
      "rules": [
        {
          "title": {
            "ar": "التأثير الهام",
            "en": "Significant influence"
          },
          "detail": {
            "ar": "إذا امتلك المستثمر مباشرة أو غير مباشرة 20% أو أكثر من قوة التصويت يفترض وجود التأثير ما لم يثبت العكس؛ أقل منها يفترض غيابه ما لم يثبت بوضوح.",
            "en": "At least 20% of voting power directly or indirectly presumes influence unless clearly disproved; below presumes absence unless demonstrated."
          },
          "ref": "IAS 28:3, 5"
        },
        {
          "title": {
            "ar": "دلائل نوعية",
            "en": "Qualitative evidence"
          },
          "detail": {
            "ar": "التمثيل في مجلس الإدارة والمشاركة في السياسات والمعاملات الجوهرية وتبادل الإدارة وتوفير المعلومات الفنية الأساسية أدلة؛ يراعى أيضًا حقوق التصويت المحتملة القابلة للممارسة أو التحويل حاليًا.",
            "en": "Board representation, policy participation, material transactions, interchange of management and essential technical information are indicators; consider currently exercisable or convertible potential voting rights."
          },
          "ref": "IAS 28:6–8"
        },
        {
          "title": {
            "ar": "طريق المعالجة",
            "en": "Accounting route"
          },
          "detail": {
            "ar": "التابعة وفق IFRS10، الزميلة وفق طريقة حقوق الملكية IAS28، المشروع المشترك (حقوق في صافي الأصول) IFRS11/IAS28، والعملية المشتركة تعترف بالحقوق والالتزامات مباشرة وفق IFRS11. الاستثمار بلا تأثير يخضع IFRS9 عادة؛ توجد إعفاءات IAS28 محددة.",
            "en": "Subsidiary under IFRS10; associate under IAS28 equity method; joint venture (rights to net assets) under IFRS11/IAS28; joint operation directly recognises rights and obligations under IFRS11. No significant influence usually IFRS9; IAS28 specifies exemptions."
          },
          "ref": "IAS 28:16–19; IFRS 10; IFRS 11:15–16, 20, 24"
        }
      ],
      "flow": [
        {
          "ar": "اختبر السيطرة ثم السيطرة المشتركة.",
          "en": "Test control then joint control."
        },
        {
          "ar": "اختبر قوة التصويت والقرينة والدلائل النوعية.",
          "en": "Test voting power, presumption and qualitative evidence."
        },
        {
          "ar": "حدد IAS28 أو المعيار الآخر.",
          "en": "Select IAS28 or other standard."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "20% بلا أدلة مناقضة",
            "en": "20% without contrary evidence"
          },
          "treatment": {
            "ar": "قرينة تأثير هام.",
            "en": "Presumed influence."
          },
          "ref": "IAS 28:5"
        },
        {
          "item": {
            "ar": "15% ومشاركة مؤكدة في السياسات",
            "en": "15% with demonstrated policy participation"
          },
          "treatment": {
            "ar": "قد تكون زميلة.",
            "en": "May be associate."
          },
          "ref": "IAS 28:5–6"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "القرينة والأدلة",
            "en": "Presumption and evidence"
          },
          "prompt": {
            "ar": "في حالة أ، 15,000 من 100,000 صوت مع مقعد مجلس مؤثر ومشاركة ثابتة في قرارات السياسات دون تحكم. حالة ب: 25,000 من 100,000 صوت، اتفاق ملزم ووقائع تثبت بوضوح غياب أي مشاركة في السياسات؛ لا سيطرة أو سيطرة مشتركة. صنّف فقط ولا قيود.",
            "en": "Case A owns 15,000 of 100,000 votes with effective board representation and ongoing policy participation, no control. Case B owns 25,000 of 100,000 votes but binding terms and facts clearly demonstrate absence of policy participation; no control or joint control. Classify only, no journal."
          },
          "calculation": [
            {
              "math": "15,000 ÷ 100,000 = 15%"
            },
            {
              "math": "25,000 ÷ 100,000 = 25%"
            }
          ],
          "journals": [],
          "ref": "IAS 28:3, 5–6"
        }
      ],
      "takeaways": [
        {
          "ar": "اختبر السيطرة ثم السيطرة المشتركة.",
          "en": "Test control then joint control."
        },
        {
          "ar": "حدد IAS28 أو المعيار الآخر.",
          "en": "Select IAS28 or other standard."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التأثير الهام مشاركة في قرارات السياسات دون سيطرة أو سيطرة مشتركة؛ نسبة 20% قرينة قابلة للدحض.",
          "en": "Significant influence is participation in policy decisions without control or joint control; 20% is a rebuttable presumption."
        },
        "trap": {
          "ar": "لا تعتمد النسبة وحدها.",
          "en": "Do not rely on percentage alone."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "نسبة أ",
              "en": "A voting percentage"
            },
            {
              "ar": "نسبة ب",
              "en": "B voting percentage"
            }
          ],
          "why": {
            "ar": "أ تأثير هام مثبت رغم أقل من 20%. ب القرينة مدحوضة في الوقائع، عادة IFRS9. لا قيد لمجرد التصنيف.",
            "en": "A demonstrates influence despite <20%. B rebuts the presumption on facts, normally IFRS9. Classification alone needs no entry."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias28-initial-recognition",
      "title": {
        "ar": "الاعتراف الأولي والشهرة الضمنية",
        "en": "Initial recognition and implicit goodwill"
      },
      "summary": {
        "ar": "تبدأ طريقة حقوق الملكية بالتكلفة؛ الشهرة تدخل ضمن القيمة الدفترية للاستثمار لا أصلًا مستقلاً.",
        "en": "Equity method starts at cost; goodwill is included in investment carrying amount, not a separate asset."
      },
      "rules": [
        {
          "title": {
            "ar": "التكلفة",
            "en": "Cost"
          },
          "detail": {
            "ar": "يعترف بالاستثمار عند الحصول على التأثير الهام أو السيطرة المشتركة، بالتكلفة ثم تعدل القيمة لحصة المستثمر في نتائج ما بعد الاقتناء.",
            "en": "Recognise at cost when significant influence or joint control starts, then adjust for investor share of post-acquisition results."
          },
          "ref": "IAS 28:10, 32"
        },
        {
          "title": {
            "ar": "الشهرة الضمنية",
            "en": "Implicit goodwill"
          },
          "detail": {
            "ar": "فرق التكلفة عن الحصة في صافي القيمة العادلة للأصول والالتزامات القابلة للتحديد يدخل ضمن الاستثمار؛ لا يطفأ.",
            "en": "Excess cost over share of fair value of identifiable net assets and liabilities is included in investment; not amortised."
          },
          "ref": "IAS 28:32(a)"
        },
        {
          "title": {
            "ar": "الشراء بأقل من القيمة",
            "en": "Bargain purchase"
          },
          "detail": {
            "ar": "بعد التحقق من القياسات، زيادة الحصة في صافي القيمة العادلة عن التكلفة تدرج دخلًا في حصة الربح للفترة عند الاقتناء، وترفع رصيد الاستثمار.",
            "en": "After reassessing measurements, excess share of FV net assets over cost is included as income in share of profit for acquisition period, increasing investment."
          },
          "ref": "IAS 28:32(b)"
        }
      ],
      "flow": [
        {
          "ar": "حدد تاريخ الحصول على التأثير والتكلفة.",
          "en": "Identify acquisition date and cost."
        },
        {
          "ar": "قارن التكلفة بحصة صافي الأصول العادلة.",
          "en": "Compare cost with FV net asset share."
        },
        {
          "ar": "احسب الشهرة الضمنية أو دخل الشراء بعد التحقق.",
          "en": "Compute implicit goodwill or bargain income after reassessment."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "التكلفة أكبر من الحصة العادلة",
            "en": "Cost above FV net asset share"
          },
          "treatment": {
            "ar": "شهرة ضمنية في الاستثمار.",
            "en": "Implicit goodwill within investment."
          },
          "ref": "IAS 28:32(a)"
        },
        {
          "item": {
            "ar": "التكلفة أقل بعد التحقق",
            "en": "Cost below share after review"
          },
          "treatment": {
            "ar": "دخل شراء في حصة الربح.",
            "en": "Bargain income in profit share."
          },
          "ref": "IAS 28:32(b)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "شهرة ضمنية",
            "en": "Implicit goodwill"
          },
          "prompt": {
            "ar": "اشترى مستثمر 30% من زميلة بمبلغ 240,000 ريال نقدًا؛ صافي الأصول المحددة بالقيمة العادلة 700,000، لا فروق أخرى. احسب الشهرة وسجل الاستثمار.",
            "en": "Investor buys 30% of associate for SAR 240,000 cash; identifiable FV net assets 700,000, no other differences. Compute goodwill and initial investment."
          },
          "calculation": [
            {
              "math": "700,000 × 30% = 210,000"
            },
            {
              "math": "240,000 − 210,000 = 30,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "استثمار في زميلة",
                "en": "Investment in associate"
              },
              "debit": 240000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 240000
            }
          ],
          "ref": "IAS 28:10, 32(a)"
        },
        {
          "title": {
            "ar": "شراء بأقل من القيمة",
            "en": "Bargain purchase"
          },
          "prompt": {
            "ar": "استحواذ 25% مؤثر بتكلفة 120,000 ريال وصافي أصول محددة عادل 600,000. أعيد التحقق من القياسات وأكدها، لا ضرائب إضافية. سجل البداية والتسوية.",
            "en": "25% influential acquisition costs SAR 120,000; identifiable FV net assets 600,000. Measurements reassessed and confirmed, no further tax. Record acquisition and adjustment."
          },
          "calculation": [
            {
              "math": "600,000 × 25% = 150,000"
            },
            {
              "math": "150,000 − 120,000 = 30,000"
            },
            {
              "math": "120,000 + 30,000 = 150,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "استثمار",
                "en": "Investment"
              },
              "debit": 120000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 120000
            },
            {
              "account": {
                "ar": "استثمار — تسوية",
                "en": "Investment — adjustment"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حصة الربح — دخل شراء",
                "en": "Share of profit — bargain income"
              },
              "debit": 0,
              "credit": 30000
            }
          ],
          "ref": "IAS 28:32(b)"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد تاريخ الحصول على التأثير والتكلفة.",
          "en": "Identify acquisition date and cost."
        },
        {
          "ar": "احسب الشهرة الضمنية أو دخل الشراء بعد التحقق.",
          "en": "Compute implicit goodwill or bargain income after reassessment."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تبدأ طريقة حقوق الملكية بالتكلفة؛ الشهرة تدخل ضمن القيمة الدفترية للاستثمار لا أصلًا مستقلاً.",
          "en": "Equity method starts at cost; goodwill is included in investment carrying amount, not a separate asset."
        },
        "trap": {
          "ar": "لا تسجل الشهرة الضمنية منفصلة.",
          "en": "Do not record implicit goodwill separately."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الحصة",
              "en": "Share of net assets"
            },
            {
              "ar": "الشهرة الضمنية",
              "en": "Implicit goodwill"
            }
          ],
          "why": {
            "ar": "لا يسجل أصل شهرة منفصلًا؛ 30,000 ضمن رصيد 240,000.",
            "en": "No separate goodwill asset; 30,000 is within investment 240,000."
          }
        },
        {
          "steps": [
            {
              "ar": "الحصة بالقيمة العادلة",
              "en": "Share of FV net assets"
            },
            {
              "ar": "دخل الشراء",
              "en": "Bargain income"
            },
            {
              "ar": "القيمة المعدلة",
              "en": "Adjusted investment"
            }
          ],
          "why": {
            "ar": "دخل 30,000 بعد إعادة التحقق، ويزيد رصيد الاستثمار وليس شهرة سالبة.",
            "en": "Income 30,000 after reassessment increases investment; no negative goodwill asset."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias28-equity-method-movements",
      "title": {
        "ar": "حركة طريقة حقوق الملكية",
        "en": "Equity-method movements"
      },
      "summary": {
        "ar": "حصة الربح وOCI تزيد أو تخفض الاستثمار؛ التوزيعات المقبوضة تخفض الاستثمار لا دخلًا ثانيًا.",
        "en": "Share of profit and OCI changes investment; distributions reduce investment rather than duplicate income."
      },
      "rules": [
        {
          "title": {
            "ar": "نتائج ما بعد الاقتناء",
            "en": "Post-acquisition results"
          },
          "detail": {
            "ar": "يعترف بحصة المستثمر في الربح أو الخسارة بعد الحصول على التأثير/السيطرة المشتركة ضمن الربح؛ تعدل القيمة الدفترية للاستثمار.",
            "en": "Recognise share of post-acquisition P/L in P/L; adjust investment carrying amount."
          },
          "ref": "IAS 28:10, 32"
        },
        {
          "title": {
            "ar": "الدخل الشامل الآخر",
            "en": "Other comprehensive income"
          },
          "detail": {
            "ar": "حصة OCI للزميلة أو المشروع المشترك تثبت في OCI للمستثمر وتعدل الاستثمار؛ تراعى طبيعة البنود ذات الصلة.",
            "en": "Investor share of investee OCI is recognised in investor OCI and adjusts investment; respect underlying item nature."
          },
          "ref": "IAS 28:10"
        },
        {
          "title": {
            "ar": "التوزيعات والعرض",
            "en": "Distributions and presentation"
          },
          "detail": {
            "ar": "التوزيعات تخفض القيمة الدفترية؛ يعرض الاستثمار وحصة النتائج كسطر مناسب لا دمجًا سطرًا بسطر.",
            "en": "Distributions reduce carrying amount; present investment and share of results as appropriate lines rather than line-by-line consolidation."
          },
          "ref": "IAS 28:10; IFRS 18:53–54, 75"
        }
      ],
      "flow": [
        {
          "ar": "ابدأ من تكلفة أو رصيد افتتاحي.",
          "en": "Start from cost or opening balance."
        },
        {
          "ar": "أضف حصة ما بعد الاقتناء من الربح وOCI منفصلين.",
          "en": "Add post-acquisition P/L and OCI shares separately."
        },
        {
          "ar": "اطرح التوزيعات وصالح الإقفال.",
          "en": "Deduct distributions and reconcile closing."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "حصة ربح",
            "en": "Profit share"
          },
          "treatment": {
            "ar": "تزيد الاستثمار والربح.",
            "en": "Increases investment and P/L."
          },
          "ref": "IAS 28:10"
        },
        {
          "item": {
            "ar": "توزيع مقبوض",
            "en": "Dividend received"
          },
          "treatment": {
            "ar": "يخفض الاستثمار دون دخل ثانٍ.",
            "en": "Reduces investment without duplicate income."
          },
          "ref": "IAS 28:10"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ربح وOCI وتوزيع",
            "en": "Profit, OCI and dividend"
          },
          "prompt": {
            "ar": "اشترى مستثمر 30% في 1 يوليو مقابل 200,000 ريال. ربح الزميلة للسنة 120,000، تحقق 60,000 قبل يوليو و60,000 بعده؛ OCI بعد يوليو 20,000 زيادة، توزيعات بعد يوليو 30,000 إجماليًا. لا فروق أخرى. احسب الإقفال وسجل أحداث بعد الشراء.",
            "en": "Investor buys 30% on 1 July for SAR 200,000. Annual associate profit 120,000, 60,000 before July and 60,000 after; post-July OCI gain 20,000, total dividends declared and paid after July 30,000. No other differences. Compute closing and journal post-purchase events."
          },
          "calculation": [
            {
              "math": "60,000 × 30% = 18,000"
            },
            {
              "math": "20,000 × 30% = 6,000"
            },
            {
              "math": "30,000 × 30% = 9,000"
            },
            {
              "math": "200,000 + 18,000 + 6,000 − 9,000 = 215,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "استثمار",
                "en": "Investment"
              },
              "debit": 18000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حصة ربح الزميلة",
                "en": "Share of associate profit"
              },
              "debit": 0,
              "credit": 18000
            },
            {
              "account": {
                "ar": "استثمار — OCI",
                "en": "Investment — OCI"
              },
              "debit": 6000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حصة OCI",
                "en": "Share of OCI"
              },
              "debit": 0,
              "credit": 6000
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 9000,
              "credit": 0
            },
            {
              "account": {
                "ar": "استثمار — توزيعات",
                "en": "Investment — dividends"
              },
              "debit": 0,
              "credit": 9000
            }
          ],
          "ref": "IAS 28:10, 32"
        }
      ],
      "takeaways": [
        {
          "ar": "ابدأ من تكلفة أو رصيد افتتاحي.",
          "en": "Start from cost or opening balance."
        },
        {
          "ar": "اطرح التوزيعات وصالح الإقفال.",
          "en": "Deduct distributions and reconcile closing."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "حصة الربح وOCI تزيد أو تخفض الاستثمار؛ التوزيعات المقبوضة تخفض الاستثمار لا دخلًا ثانيًا.",
          "en": "Share of profit and OCI changes investment; distributions reduce investment rather than duplicate income."
        },
        "trap": {
          "ar": "لا تجمع الربح قبل الاقتناء والتوزيع مع حصة الربح.",
          "en": "Do not include pre-acquisition profit or count dividends as extra income."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "حصة الربح",
              "en": "Share of profit"
            },
            {
              "ar": "حصة OCI",
              "en": "Share of OCI"
            },
            {
              "ar": "حصة التوزيع",
              "en": "Dividend share"
            },
            {
              "ar": "الإقفال",
              "en": "Closing investment"
            }
          ],
          "why": {
            "ar": "فقط ما بعد الاقتناء؛ التوزيع ليس إيرادًا مكررًا.",
            "en": "Only post-acquisition; dividends are not duplicate income."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias28-unrealised-profit",
      "title": {
        "ar": "الأرباح غير المحققة: صاعد وهابط",
        "en": "Unrealised profit: upstream and downstream"
      },
      "summary": {
        "ar": "ألغِ من ربح المعاملة بين المستثمر والزميلة مقدار حصة المستثمر غير المحققة، لا كامل ربح المعاملة.",
        "en": "Eliminate the investor’s share of unrealised profit on investor–associate transactions, not the entire profit."
      },
      "rules": [
        {
          "title": {
            "ar": "معاملة هابطة",
            "en": "Downstream"
          },
          "detail": {
            "ar": "بيع المستثمر للزميلة: الربح المعترف به يعادل حصة المستثمرين غير المرتبطين فقط؛ ألغِ حصة المستثمر من الربح غير المحقق مقابل الاستثمار.",
            "en": "Investor sells to associate: recognise gain only to extent of unrelated investors; eliminate investor share of unrealised profit against investment."
          },
          "ref": "IAS 28:28"
        },
        {
          "title": {
            "ar": "معاملة صاعدة",
            "en": "Upstream"
          },
          "detail": {
            "ar": "بيع الزميلة للمستثمر: تعدل حصة ربح الزميلة للجزء غير المحقق المرتبط بحصة المستثمر؛ يمكن عرض التسوية مقابل الأصل المحتوي على الربح وفق الطريقة المتسقة المستخدمة في المثال.",
            "en": "Associate sells to investor: adjust share of associate profit for investor's interest in unrealised portion; adjustment can be shown against the asset containing the profit using the consistent method illustrated."
          },
          "ref": "IAS 28:28"
        },
        {
          "title": {
            "ar": "الخسائر والانخفاض",
            "en": "Losses and impairment"
          },
          "detail": {
            "ar": "إذا أظهرت المعاملة الهابطة انخفاضًا في صافي القيمة القابلة للتحقق أو خسارة انخفاض للأصل، يعترف بالمبلغ كاملًا وفق المعيار؛ في الصاعدة يعترف المستثمر بحصته من تلك الخسائر.",
            "en": "If downstream transaction provides evidence of NRV reduction or impairment, recognise losses in full; upstream transaction recognises investor share of such losses."
          },
          "ref": "IAS 28:29"
        }
      ],
      "flow": [
        {
          "ar": "حدد اتجاه البيع ومكان الأصل المتبقي.",
          "en": "Identify sale direction and location of unsold asset."
        },
        {
          "ar": "احسب الربح غير المحقق وحصة المستثمر.",
          "en": "Calculate unrealised profit and investor's share."
        },
        {
          "ar": "اعكس التسوية عند تحقق البيع الخارجي وافحص الانخفاض.",
          "en": "Reverse when externally realised; check impairment."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "البيع الهابط",
            "en": "Downstream"
          },
          "treatment": {
            "ar": "حصة الربح غير المحقق تخصم من ربح المستثمر.",
            "en": "Investor share of unrealised profit deducted from investor profit."
          },
          "ref": "IAS 28:28"
        },
        {
          "item": {
            "ar": "البيع الصاعد",
            "en": "Upstream"
          },
          "treatment": {
            "ar": "حصة الربح غير المحقق تعدل حصة ربح الزميلة.",
            "en": "Investor share adjusts share of associate profit."
          },
          "ref": "IAS 28:28"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "بيع هابط ومخزون متبقٍ",
            "en": "Downstream sale with unsold inventory"
          },
          "prompt": {
            "ar": "باع المستثمر بضاعة تكلفتها 60,000 ريال إلى زميلة يملك 30% منها بسعر 80,000. نصفها لم يبع خارجيًا عند التقرير، ولا انخفاض أو ضريبة. المبيعات مسجلة، سجل تسوية التجميع فقط.",
            "en": "Investor sold goods costing SAR 60,000 to 30%-owned associate for 80,000. Half remains unsold externally at reporting date, no impairment or tax. Sale already booked; consolidation adjustment only."
          },
          "calculation": [
            {
              "math": "80,000 − 60,000 = 20,000"
            },
            {
              "math": "20,000 × 50% = 10,000"
            },
            {
              "math": "10,000 × 30% = 3,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "تسوية تجميع — ربح البيع",
                "en": "Consolidation — sale profit adjustment"
              },
              "debit": 3000,
              "credit": 0
            },
            {
              "account": {
                "ar": "استثمار في زميلة",
                "en": "Investment in associate"
              },
              "debit": 0,
              "credit": 3000
            }
          ],
          "ref": "IAS 28:28–29"
        },
        {
          "title": {
            "ar": "بيع صاعد ومخزون لدى المستثمر",
            "en": "Upstream sale and investor inventory"
          },
          "prompt": {
            "ar": "باعت زميلة بنسبة 25% بضاعة تكلفتها 50,000 بسعر 70,000 ريال للمستثمر؛ بقي 40% منها لديه عند التقرير. لا ضريبة ولا انخفاض؛ حصة الربح مسجلة قبل التسوية. سجل التسوية مقابل مخزون المستثمر.",
            "en": "25%-owned associate sold goods costing SAR 50,000 for 70,000 to investor; 40% remains in investor inventory. No tax/impairment; share of profit recorded before adjustment. Show adjustment against investor inventory."
          },
          "calculation": [
            {
              "math": "70,000 − 50,000 = 20,000"
            },
            {
              "math": "20,000 × 40% = 8,000"
            },
            {
              "math": "8,000 × 25% = 2,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "تسوية تجميع — حصة ربح الزميلة",
                "en": "Consolidation — share of associate profit"
              },
              "debit": 2000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخزون المستثمر",
                "en": "Investor inventory"
              },
              "debit": 0,
              "credit": 2000
            }
          ],
          "ref": "IAS 28:28–29"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد اتجاه البيع ومكان الأصل المتبقي.",
          "en": "Identify sale direction and location of unsold asset."
        },
        {
          "ar": "اعكس التسوية عند تحقق البيع الخارجي وافحص الانخفاض.",
          "en": "Reverse when externally realised; check impairment."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "ألغِ من ربح المعاملة بين المستثمر والزميلة مقدار حصة المستثمر غير المحققة، لا كامل ربح المعاملة.",
          "en": "Eliminate the investor’s share of unrealised profit on investor–associate transactions, not the entire profit."
        },
        "trap": {
          "ar": "لا تستخدم إلغاء المجموعة الكامل IFRS10 على الزميلة.",
          "en": "Do not use full IFRS10 group elimination for an associate."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الربح الكلي",
              "en": "Total profit"
            },
            {
              "ar": "غير المحقق",
              "en": "Unrealised"
            },
            {
              "ar": "حصة المستثمر الملغاة",
              "en": "Investor share eliminated"
            }
          ],
          "why": {
            "ar": "الربح غير المحقق الملغى 3,000، وليس كامل 10,000؛ لا ندمج مخزون الزميلة سطرًا بسطر.",
            "en": "Eliminate 3,000, not entire 10,000; associate inventory not consolidated line-by-line."
          }
        },
        {
          "steps": [
            {
              "ar": "الربح",
              "en": "Profit"
            },
            {
              "ar": "غير المحقق",
              "en": "Unrealised profit"
            },
            {
              "ar": "حصة المستثمر",
              "en": "Investor share"
            }
          ],
          "why": {
            "ar": "يلغى الجزء المرتبط بحصة المستثمر من الربح في مخزونه. عند البيع لطرف خارجي يتحقق الجزء المؤجل.",
            "en": "Eliminate investor share of profit embedded in its inventory. External sale realises the deferred portion."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias28-fair-value-policies",
      "title": {
        "ar": "تعديل القيمة العادلة والسياسات والتواريخ",
        "en": "Fair-value adjustments, policies and dates"
      },
      "summary": {
        "ar": "حصة ربح الزميلة تقاس بعد تعديل الإهلاك الإضافي الناتج من قيم الاستحواذ وتوحيد السياسات ذات الصلة.",
        "en": "Share of associate profit reflects extra depreciation on acquisition fair values and aligned accounting policies."
      },
      "rules": [
        {
          "title": {
            "ar": "القيم العادلة",
            "en": "Fair values"
          },
          "detail": {
            "ar": "استخدم القيم العادلة عند الاقتناء لتعديل صافي الأصول وحساب الشهرة؛ عدل حصة الأرباح اللاحقة للإهلاك أو الانخفاض على أساسها.",
            "en": "Use acquisition fair values for net assets and goodwill; adjust subsequent share of results for depreciation or impairment based on those values."
          },
          "ref": "IAS 28:32"
        },
        {
          "title": {
            "ar": "السياسات الموحدة",
            "en": "Uniform policies"
          },
          "detail": {
            "ar": "إذا استخدمت الزميلة سياسات مختلفة لمعاملات مماثلة في ظروف مماثلة، عدل قوائمها لتتفق مع سياسات المستثمر لأغراض الطريقة، مع مراعاة إعفاءات محددة.",
            "en": "If investee uses different policies for like transactions in similar circumstances, adjust to investor policies for equity method, subject to specified exemptions."
          },
          "ref": "IAS 28:35–36A"
        },
        {
          "title": {
            "ar": "تاريخ التقرير",
            "en": "Reporting date"
          },
          "detail": {
            "ar": "الأصل استخدام نفس التاريخ. إن تعذر ذلك، أحدث قوائم متاحة مع تعديل أحداث جوهرية بين التاريخين، والفرق لا يزيد على ثلاثة أشهر وبثبات الفترة والفرق.",
            "en": "Use same date. If impracticable, latest available statements adjusted for significant intervening events, difference no more than three months; maintain consistent periods and gap."
          },
          "ref": "IAS 28:33–34"
        }
      ],
      "flow": [
        {
          "ar": "افحص فرق القيمة العادلة عند الاقتناء.",
          "en": "Inspect acquisition FV difference."
        },
        {
          "ar": "عدّل الربح بالإهلاك والضريبة والسياسات.",
          "en": "Adjust profit for depreciation, tax and policies."
        },
        {
          "ar": "تأكد من الفترة والتواريخ وحساب الحصة.",
          "en": "Check period and dates then calculate share."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "رفع آلة بالقيمة العادلة",
            "en": "Machine FV uplift"
          },
          "treatment": {
            "ar": "يولد إهلاكًا إضافيًا بعد الاقتناء.",
            "en": "Generates extra post-acquisition depreciation."
          },
          "ref": "IAS 28:32"
        },
        {
          "item": {
            "ar": "تاريخ مختلف عند تعذر التوحيد",
            "en": "Different date when alignment impracticable"
          },
          "treatment": {
            "ar": "فرق لا يتجاوز 3 أشهر مع تعديل الأحداث الجوهرية.",
            "en": "Gap ≤3 months and significant intervening event adjustments."
          },
          "ref": "IAS 28:33–34"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "رفع قيمة آلة وضرائبها",
            "en": "Machine uplift with tax effect"
          },
          "prompt": {
            "ar": "استثمار 30% في بداية السنة. ربح الزميلة بعد الضريبة 100,000 ريال. آلة زادت قيمتها العادلة عند الاقتناء 50,000 فوق القيمة الدفترية، لا تعديل للأساس الضريبي، العمر 5 سنوات مستقيم، معدل ضريبة 20%. الالتزام المؤجل عند الاقتناء محسوب، لا فروق أخرى. احسب حصة الربح بعد الإهلاك وعكس المؤجل.",
            "en": "30% investment acquired at start of year. Associate P/L after tax SAR 100,000. Machine acquisition FV uplift 50,000, unchanged tax base, five-year straight-line life, tax 20%. Acquisition DTL already considered, no other differences. Compute share of profit after depreciation and DTL release."
          },
          "calculation": [
            {
              "math": "50,000 ÷ 5 = 10,000"
            },
            {
              "math": "10,000 × 20% = 2,000"
            },
            {
              "math": "100,000 − 10,000 + 2,000 = 92,000"
            },
            {
              "math": "92,000 × 30% = 27,600"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "استثمار",
                "en": "Investment"
              },
              "debit": 27600,
              "credit": 0
            },
            {
              "account": {
                "ar": "حصة ربح الزميلة",
                "en": "Share of associate profit"
              },
              "debit": 0,
              "credit": 27600
            }
          ],
          "ref": "IAS 28:32; IAS 12:19, 58"
        }
      ],
      "takeaways": [
        {
          "ar": "افحص فرق القيمة العادلة عند الاقتناء.",
          "en": "Inspect acquisition FV difference."
        },
        {
          "ar": "تأكد من الفترة والتواريخ وحساب الحصة.",
          "en": "Check period and dates then calculate share."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "حصة ربح الزميلة تقاس بعد تعديل الإهلاك الإضافي الناتج من قيم الاستحواذ وتوحيد السياسات ذات الصلة.",
          "en": "Share of associate profit reflects extra depreciation on acquisition fair values and aligned accounting policies."
        },
        "trap": {
          "ar": "لا تخصم كامل زيادة القيمة بدلًا من إهلاك الفترة.",
          "en": "Do not deduct entire uplift instead of period depreciation."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إهلاك إضافي",
              "en": "Extra depreciation"
            },
            {
              "ar": "عكس المؤجل",
              "en": "DTL release"
            },
            {
              "ar": "ربح معدل",
              "en": "Adjusted profit"
            },
            {
              "ar": "حصة المستثمر",
              "en": "Investor share"
            }
          ],
          "why": {
            "ar": "التعديل على أساس القيمة العادلة والضريبة المرتبطة؛ حصة المستثمر ليست 30,000 قبل التعديل.",
            "en": "Adjust for fair-value basis and related tax; investor share is not unadjusted 30,000."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias28-losses-long-term",
      "title": {
        "ar": "الخسائر وحد الاستثمار والمصالح طويلة الأجل",
        "en": "Loss limit and long-term interests"
      },
      "summary": {
        "ar": "طبّق IFRS9 أولًا على المصالح طويلة الأجل، ثم وزع الخسائر وفق الأولوية؛ لا تتجاوز صافي الاستثمار إلا لالتزام أو دفعات نيابة.",
        "en": "Apply IFRS9 first to long-term interests, then allocate losses by seniority; do not exceed net investment except obligations/payments on behalf."
      },
      "rules": [
        {
          "title": {
            "ar": "مصالح طويلة الأجل",
            "en": "Long-term interests"
          },
          "detail": {
            "ar": "القروض أو المصالح التي في جوهرها امتداد لصافي الاستثمار (تسويتها غير مخطط لها أو محتملة في المستقبل المنظور) تدخل حد الخسائر؛ لا تشمل الذمم التجارية أو القروض ذات ضمان كافٍ. IFRS9 يطبق أولًا على الأدوات التي لا تطبق عليها طريقة حقوق الملكية.",
            "en": "Loans/interests that in substance form part of net investment (settlement neither planned nor likely in foreseeable future) enter loss limit; exclude trade balances and adequately secured loans. Apply IFRS9 first to instruments outside equity method."
          },
          "ref": "IAS 28:14A, 38"
        },
        {
          "title": {
            "ar": "توزيع الخسارة",
            "en": "Allocate loss"
          },
          "detail": {
            "ar": "بعد استنفاد الرصيد العادي تخصم الخسائر من المصالح الأخرى بعكس ترتيب أولويتها في التصفية، ثم يتوقف الاعتراف حين يصل الصافي صفرًا.",
            "en": "After ordinary investment exhausted, allocate losses to other components in reverse order of seniority in liquidation; stop when net interest reaches zero."
          },
          "ref": "IAS 28:38–39"
        },
        {
          "title": {
            "ar": "الالتزام واستئناف الأرباح",
            "en": "Obligations and resuming profit"
          },
          "detail": {
            "ar": "بعد الصفر يسجل التزام فقط بقدر التزام قانوني أو ضمني أو مدفوعات نيابة؛ الأرباح المستقبلية لا تثبت حتى تعادل حصتها الخسائر غير المعترف بها.",
            "en": "After zero recognise liability only for legal/constructive obligations or payments on behalf; resume profit only after share of unrecognised losses is recovered."
          },
          "ref": "IAS 28:39"
        }
      ],
      "flow": [
        {
          "ar": "طبق IFRS9 على المصالح الطويلة أولًا.",
          "en": "Apply IFRS9 first to long-term interests."
        },
        {
          "ar": "وزع الخسائر إلى حد الصافي حسب الأولوية.",
          "en": "Allocate losses up to net interest by seniority."
        },
        {
          "ar": "تتبع غير المثبت واختبر الالتزامات قبل الاعتراف مجددًا.",
          "en": "Track unrecognised losses and test obligations before resuming."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "خسارة أقل من صافي الاستثمار",
            "en": "Loss below net investment"
          },
          "treatment": {
            "ar": "تعترف بالحصة وفق ترتيب الأولوية.",
            "en": "Recognise share according to allocation order."
          },
          "ref": "IAS 28:38"
        },
        {
          "item": {
            "ar": "خسارة بعد وصول الصافي صفرًا",
            "en": "Loss after net investment nil"
          },
          "treatment": {
            "ar": "تثبت فقط بقدر الالتزام أو الدفع نيابة.",
            "en": "Recognise only obligations/payment on behalf."
          },
          "ref": "IAS 28:39"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "خسائر تتجاوز الاستثمار والقرض طويل الأجل",
            "en": "Losses exceed equity and long-term loan"
          },
          "prompt": {
            "ar": "استثمار عادي افتتاحي 40,000 ريال، قرض طويل غير مضمون ضمن صافي الاستثمار 20,000 قبل ECL واجب 3,000 وفق IFRS9. حصة الخسارة 70,000. لا التزام أو دفع نيابة. احسب القيد والجزء غير المعترف به.",
            "en": "Ordinary investment opening SAR 40,000; unsecured long-term loan in net investment 20,000 before required IFRS9 ECL 3,000. Share of investee loss 70,000. No obligations/payments on behalf. Compute entry and unrecognised part."
          },
          "calculation": [
            {
              "math": "20,000 − 3,000 = 17,000"
            },
            {
              "math": "40,000 + 17,000 = 57,000"
            },
            {
              "math": "70,000 − 57,000 = 13,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة ECL",
                "en": "ECL expense"
              },
              "debit": 3000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص ECL",
                "en": "ECL allowance"
              },
              "debit": 0,
              "credit": 3000
            },
            {
              "account": {
                "ar": "حصة خسارة الزميلة",
                "en": "Share of associate loss"
              },
              "debit": 57000,
              "credit": 0
            },
            {
              "account": {
                "ar": "استثمار عادي",
                "en": "Ordinary investment"
              },
              "debit": 0,
              "credit": 40000
            },
            {
              "account": {
                "ar": "تسوية IAS28 على القرض طويل الأجل",
                "en": "IAS28 adjustment on long-term loan"
              },
              "debit": 0,
              "credit": 17000
            }
          ],
          "ref": "IAS 28:14A, 38–39; IFRS 9:5.5"
        },
        {
          "title": {
            "ar": "استئناف الاعتراف بعد الخسائر",
            "en": "Resuming profit after losses"
          },
          "prompt": {
            "ar": "حالة مستقلة: الاستثمار العادي فقط دون مصالح أخرى في صافي الاستثمار، رصيده صفر مع خسائر سابقة غير معترف بها 13,000 ريال. حصة الربح اللاحق 20,000 ولا توزيعات أو التزامات. احسب ما يعترف به.",
            "en": "Independent case: ordinary investment only, no other net interests; investment balance nil with prior unrecognised losses SAR 13,000. Subsequent profit share 20,000, no dividends or obligations. Calculate recognition."
          },
          "calculation": [
            {
              "math": "min(20,000, 13,000) = 13,000"
            },
            {
              "math": "20,000 − 13,000 = 7,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "استثمار",
                "en": "Investment"
              },
              "debit": 7000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حصة ربح الزميلة",
                "en": "Share of associate profit"
              },
              "debit": 0,
              "credit": 7000
            }
          ],
          "ref": "IAS 28:39"
        }
      ],
      "takeaways": [
        {
          "ar": "طبق IFRS9 على المصالح الطويلة أولًا.",
          "en": "Apply IFRS9 first to long-term interests."
        },
        {
          "ar": "تتبع غير المثبت واختبر الالتزامات قبل الاعتراف مجددًا.",
          "en": "Track unrecognised losses and test obligations before resuming."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "طبّق IFRS9 أولًا على المصالح طويلة الأجل، ثم وزع الخسائر وفق الأولوية؛ لا تتجاوز صافي الاستثمار إلا لالتزام أو دفعات نيابة.",
          "en": "Apply IFRS9 first to long-term interests, then allocate losses by seniority; do not exceed net investment except obligations/payments on behalf."
        },
        "trap": {
          "ar": "لا تمدد الخسائر دون حد أو تعترف بالأرباح قبل امتصاص الخسائر.",
          "en": "Do not extend losses without limit or recognise profit before absorbing unrecognised loss."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القرض بعد IFRS9",
              "en": "Loan after IFRS9"
            },
            {
              "ar": "حد الخسارة",
              "en": "Loss limit"
            },
            {
              "ar": "المتبقي غير المثبت",
              "en": "Unrecognised excess"
            }
          ],
          "why": {
            "ar": "بعد ECL يصبح الصافي 57,000 ويستنفد؛ 13,000 لا تثبت، وتتابع للمستقبل. احتفظ بتسوية IAS28 منفصلة عن قياس IFRS9.",
            "en": "After ECL, net interest 57,000 exhausted; 13,000 unrecognised and tracked. Keep IAS28 adjustment distinct from IFRS9 measurement."
          }
        },
        {
          "steps": [
            {
              "ar": "امتصاص الخسائر السابقة",
              "en": "Absorb prior unrecognised loss"
            },
            {
              "ar": "الربح المعترف",
              "en": "Recognised profit"
            }
          ],
          "why": {
            "ar": "يستأنف الاعتراف فقط بعد تعويض الخسائر غير المعترف بها الـ13,000. المثال يفترض استثمارًا عاديًا بلا مصالح أخرى.",
            "en": "Resume only after offsetting prior unrecognised 13,000; this example assumes ordinary investment without other interests."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias28-impairment",
      "title": {
        "ar": "انخفاض صافي الاستثمار والشهرة الضمنية",
        "en": "Impairment of net investment and implicit goodwill"
      },
      "summary": {
        "ar": "لا تختبر الشهرة الضمنية وحدها؛ اختبر صافي الاستثمار كأصل واحد عند وجود دليل موضوعي على الانخفاض.",
        "en": "Do not test implicit goodwill separately; test the net investment as a single asset when objective evidence indicates impairment."
      },
      "rules": [
        {
          "title": {
            "ar": "ترتيب الاختبار",
            "en": "Testing sequence"
          },
          "detail": {
            "ar": "بعد تطبيق IFRS9 على المصالح طويلة الأجل وتسجيل حصة الخسائر، ابحث عن دليل موضوعي على انخفاض صافي الاستثمار، مثل صعوبة مالية كبيرة أو تراجع جوهري أو طويل لقيمة استثمار في حقوق ملكية تحت التكلفة.",
            "en": "After applying IFRS9 to long-term interests and recording share of losses, assess objective evidence of net investment impairment, e.g. significant financial difficulty or significant/prolonged FV decline below cost for an equity investment."
          },
          "ref": "IAS 28:40–41C"
        },
        {
          "title": {
            "ar": "أصل واحد",
            "en": "Single asset"
          },
          "detail": {
            "ar": "اختبر صافي الاستثمار بأكمله وفق IAS36، بمقارنة القيمة الدفترية والقابل للاسترداد (الأكبر من قيمة الاستخدام والقيمة العادلة ناقص تكاليف الاستبعاد). لا توزع خسارة الانخفاض على الشهرة الضمنية أو الأصول الأخرى منفردة.",
            "en": "Test entire net investment under IAS36, comparing carrying amount to recoverable amount (higher of VIU/FV less costs of disposal); do not allocate impairment individually to implicit goodwill or other assets."
          },
          "ref": "IAS 28:42–43; IAS 36:18"
        },
        {
          "title": {
            "ar": "عكس الانخفاض",
            "en": "Reversal"
          },
          "detail": {
            "ar": "أي عكس لاحق يخضع IAS36 إذا زادت القيمة القابلة للاسترداد، وبالحد الأقصى للقيمة التي كانت ستثبت دون انخفاض؛ لا يطبق منع عكس الشهرة المنفصلة على الاستثمار بأكمله.",
            "en": "Subsequent reversal follows IAS36 when recoverable amount increases, capped at no-impairment carrying value; separate goodwill non-reversal rule does not prohibit reversal on whole investment."
          },
          "ref": "IAS 28:42; IAS 36:114, 117"
        }
      ],
      "flow": [
        {
          "ar": "طبق IFRS9 وحصة الخسائر أولًا.",
          "en": "Apply IFRS9 and share of losses first."
        },
        {
          "ar": "اختبر دليل الانخفاض وقابلية استرداد كامل الصافي.",
          "en": "Test impairment evidence and recoverability of entire net interest."
        },
        {
          "ar": "احسب الخسارة أو العكس وفق الحد.",
          "en": "Calculate loss or reversal under cap."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "شهرة ضمنية داخل الاستثمار",
            "en": "Implicit goodwill in investment"
          },
          "treatment": {
            "ar": "لا اختبار منفصل.",
            "en": "No separate test."
          },
          "ref": "IAS 28:42"
        },
        {
          "item": {
            "ar": "زيادة القابل للاسترداد لاحقًا",
            "en": "Increase in later recoverable amount"
          },
          "treatment": {
            "ar": "عكس وفق IAS36 وحده.",
            "en": "Reverse under IAS36 cap."
          },
          "ref": "IAS 28:42; IAS 36:117"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "اختبار وعكس لاحق",
            "en": "Impairment test and later reversal"
          },
          "prompt": {
            "ar": "استثمار في زميلة CA 210,000 ريال يتضمن شهرة ضمنية 30,000، لا مصالح أخرى، ودليل موضوعي على الانخفاض. VIU 165,000 وFV ناقص تكاليف الاستبعاد 175,000. في تاريخ لاحق CA بعد الخسارة 175,000 بلا حركات أخرى، والقابل للاسترداد 225,000 ودليل على تحسن التقديرات؛ القيمة دون الانخفاض 210,000. سجل الخسارة والعكس.",
            "en": "Associate investment CA SAR 210,000 includes implicit goodwill 30,000, no other interests, objective impairment evidence. VIU 165,000 and FV less disposal costs 175,000. Later CA after loss 175,000 with no other movements, recoverable amount 225,000 and changed estimates supporting reversal; no-impairment CA 210,000. Record loss and reversal."
          },
          "calculation": [
            {
              "math": "max(165,000, 175,000) = 175,000"
            },
            {
              "math": "210,000 − 175,000 = 35,000"
            },
            {
              "math": "min(225,000, 210,000) = 210,000"
            },
            {
              "math": "210,000 − 175,000 = 35,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة انخفاض الاستثمار",
                "en": "Investment impairment loss"
              },
              "debit": 35000,
              "credit": 0
            },
            {
              "account": {
                "ar": "استثمار في زميلة",
                "en": "Investment in associate"
              },
              "debit": 0,
              "credit": 35000
            },
            {
              "account": {
                "ar": "استثمار — عكس",
                "en": "Investment — reversal"
              },
              "debit": 35000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل عكس انخفاض",
                "en": "Impairment reversal income"
              },
              "debit": 0,
              "credit": 35000
            }
          ],
          "ref": "IAS 28:40–43; IAS 36:18, 114, 117"
        }
      ],
      "takeaways": [
        {
          "ar": "طبق IFRS9 وحصة الخسائر أولًا.",
          "en": "Apply IFRS9 and share of losses first."
        },
        {
          "ar": "احسب الخسارة أو العكس وفق الحد.",
          "en": "Calculate loss or reversal under cap."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "لا تختبر الشهرة الضمنية وحدها؛ اختبر صافي الاستثمار كأصل واحد عند وجود دليل موضوعي على الانخفاض.",
          "en": "Do not test implicit goodwill separately; test the net investment as a single asset when objective evidence indicates impairment."
        },
        "trap": {
          "ar": "لا تختبر الشهرة الضمنية منفردة.",
          "en": "Do not test implicit goodwill separately."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القابل للاسترداد",
              "en": "Recoverable amount"
            },
            {
              "ar": "الخسارة",
              "en": "Impairment loss"
            },
            {
              "ar": "الإقفال اللاحق الأقصى",
              "en": "Later capped CA"
            },
            {
              "ar": "العكس",
              "en": "Reversal"
            }
          ],
          "why": {
            "ar": "الخسارة 35,000 على الاستثمار كاملاً لا 30,000 على الشهرة وحدها. العكس 35,000 وفق الحد والوقائع الجديدة، وليس عكس شهرة منفصلة.",
            "en": "Loss 35,000 on whole investment, not 30,000 against standalone goodwill. Reverse 35,000 under the cap and changed facts, not a separate goodwill reversal."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias28-discontinuation-disclosure",
      "title": {
        "ar": "فقد التأثير والقوائم المنفصلة والإفصاح",
        "en": "Loss of influence, separate statements and disclosure"
      },
      "summary": {
        "ar": "عند فقد التأثير أو السيطرة المشتركة تتوقف الطريقة ويعاد قياس الحصة المتبقية وفق الدلالة المناسبة؛ القوائم المنفصلة تختلف.",
        "en": "Discontinue equity method when influence/joint control is lost; measure retained holding under appropriate guidance; separate statements differ."
      },
      "rules": [
        {
          "title": {
            "ar": "فقد التأثير",
            "en": "Loss of influence"
          },
          "detail": {
            "ar": "إذا أصبحت الحصة المتبقية أصلًا ماليًا تقاس بالقيمة العادلة في التاريخ وتعد القيمة الأولية في IFRS9؛ الفرق بين المتحصلات والقيمة العادلة للحصة المتبقية من جهة والقيمة الدفترية للاستثمار من جهة أخرى يدخل الربح أو الخسارة.",
            "en": "If residual interest becomes financial asset, measure at FV at date as IFRS9 initial amount; difference between proceeds plus retained FV and investment CA goes to P/L."
          },
          "ref": "IAS 28:22(b)"
        },
        {
          "title": {
            "ar": "مصير OCI",
            "en": "OCI handling"
          },
          "detail": {
            "ar": "عندما تتوقف الطريقة، عالج مبالغ OCI السابقة وفق الأساس نفسه لو استبعدت الزميلة مباشرة الأصول أو الالتزامات المعنية؛ لا تعِد تصنيف كل OCI تلقائيًا إلى الربح. إذا أصبح الاستثمار تابعًا تطبق IFRS3/IFRS10.",
            "en": "On discontinuation account for previous OCI as if investee directly disposed of related assets/liabilities; do not recycle all OCI automatically. If investment becomes a subsidiary apply IFRS3/IFRS10."
          },
          "ref": "IAS 28:22(a), 22(c)"
        },
        {
          "title": {
            "ar": "القوائم المنفصلة والإفصاح",
            "en": "Separate statements and disclosure"
          },
          "detail": {
            "ar": "في القوائم المنفصلة يسمح IAS27 بالتكلفة أو IFRS9 أو طريقة حقوق الملكية لفئات الاستثمارات وفق سياسة متسقة. IFRS12 يتطلب معلومات عن طبيعة المصالح والمخاطر والمعلومات المالية للزميلات والمشروعات المشتركة الجوهرية، والقيود والالتزامات المحددة.",
            "en": "IAS27 permits cost, IFRS9 or equity method in separate statements consistently by investment category. IFRS12 requires nature, risks and financial information for material associates/JVs, and specified restrictions and commitments."
          },
          "ref": "IAS 27:10; IFRS 12:20–23"
        }
      ],
      "flow": [
        {
          "ar": "حدد تاريخ فقد التأثير وما إذا كانت الحصة أصلًا ماليًا.",
          "en": "Identify date influence lost and whether retained holding is financial asset."
        },
        {
          "ar": "احسب المتحصل والقيمة العادلة المتبقية وOCI حسب طبيعتها.",
          "en": "Compute proceeds, retained FV and OCI according to nature."
        },
        {
          "ar": "افصل سياسة المنفصلة ومتطلبات الإفصاح.",
          "en": "Distinguish separate-statements policy and disclosure."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "فقد التأثير مع استثمار متبقٍ مالي",
            "en": "Loss of influence with retained financial asset"
          },
          "treatment": {
            "ar": "FV عند التوقف وIFRS9 لاحقًا.",
            "en": "FV at discontinuation and IFRS9 thereafter."
          },
          "ref": "IAS 28:22(b)"
        },
        {
          "item": {
            "ar": "قوائم منفصلة بسياسة التكلفة",
            "en": "Separate statements at cost"
          },
          "treatment": {
            "ar": "لا حصة ربح؛ دخل توزيع عند الحق.",
            "en": "No profit share; dividend income when right arises."
          },
          "ref": "IAS 27:10, 12"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "فقد التأثير مع حصة متبقية",
            "en": "Loss of influence with retained interest"
          },
          "prompt": {
            "ar": "استثمار زميلة CA 180,000 ريال، بيع جزء مقابل 160,000 وفقد التأثير؛ حصة متبقية FV 35,000 مؤهلة لIFRS9. لا OCI متراكمة ولا تكلفة أو ضريبة. احسب القيد.",
            "en": "Associate investment CA SAR 180,000, partial sale proceeds 160,000 and influence lost; retained holding FV 35,000 now subject to IFRS9. No accumulated OCI, disposal costs or tax. Calculate entry."
          },
          "calculation": [
            {
              "math": "160,000 + 35,000 = 195,000"
            },
            {
              "math": "195,000 − 180,000 = 15,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 160000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل مالي — IFRS9",
                "en": "Financial asset — IFRS9"
              },
              "debit": 35000,
              "credit": 0
            },
            {
              "account": {
                "ar": "استثمار زميلة",
                "en": "Associate investment"
              },
              "debit": 0,
              "credit": 180000
            },
            {
              "account": {
                "ar": "مكسب فقد التأثير",
                "en": "Loss-of-influence gain"
              },
              "debit": 0,
              "credit": 15000
            }
          ],
          "ref": "IAS 28:22(b); IFRS 9"
        },
        {
          "title": {
            "ar": "مقارنة مع القوائم المنفصلة",
            "en": "Compare separate financial statements"
          },
          "prompt": {
            "ar": "اختيار سياسة تكلفة IAS27 في القوائم المنفصلة: استثمار زميلة 100,000 ريال، حصة ربح 12,000 وتوزيع مدفوع 4,000. لا انخفاض. قارن القيمة في قوائم طريقة حقوق الملكية والمنفصلة؛ سجل فقط قبض التوزيع في المنفصلة.",
            "en": "Separate statements use IAS27 cost policy: associate investment SAR 100,000, share of profit 12,000 and distribution paid 4,000. No impairment. Compare equity-method and separate cost carrying amounts; post distribution receipt only in separate statements."
          },
          "calculation": [
            {
              "math": "100,000 + 12,000 − 4,000 = 108,000"
            },
            {
              "math": "100,000"
            },
            {
              "math": "4,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "نقدية — منفصلة",
                "en": "Cash — separate statements"
              },
              "debit": 4000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل توزيع — منفصلة",
                "en": "Dividend income — separate statements"
              },
              "debit": 0,
              "credit": 4000
            }
          ],
          "ref": "IAS 27:10, 12; IAS 28:10"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد تاريخ فقد التأثير وما إذا كانت الحصة أصلًا ماليًا.",
          "en": "Identify date influence lost and whether retained holding is financial asset."
        },
        {
          "ar": "افصل سياسة المنفصلة ومتطلبات الإفصاح.",
          "en": "Distinguish separate-statements policy and disclosure."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "عند فقد التأثير أو السيطرة المشتركة تتوقف الطريقة ويعاد قياس الحصة المتبقية وفق الدلالة المناسبة؛ القوائم المنفصلة تختلف.",
          "en": "Discontinue equity method when influence/joint control is lost; measure retained holding under appropriate guidance; separate statements differ."
        },
        "trap": {
          "ar": "لا تفرض طريقة حقوق الملكية دائمًا على المنفصلة.",
          "en": "Do not impose equity method on all separate statements."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إجمالي المقابل والقيمة المتبقية",
              "en": "Proceeds plus retained FV"
            },
            {
              "ar": "المكسب",
              "en": "Gain"
            }
          ],
          "why": {
            "ar": "تتوقف طريقة حقوق الملكية؛ أصل IFRS9 يبدأ بالقيمة العادلة 35,000 والمكسب 15,000.",
            "en": "Equity method stops; IFRS9 asset starts at FV 35,000 and gain is 15,000."
          }
        },
        {
          "steps": [
            {
              "ar": "طريقة حقوق الملكية",
              "en": "Equity method"
            },
            {
              "ar": "سياسة التكلفة المنفصلة",
              "en": "Separate cost policy"
            },
            {
              "ar": "دخل التوزيع المنفصل",
              "en": "Separate dividend income"
            }
          ],
          "why": {
            "ar": "سياسة التكلفة لا تثبت حصة ربح الزميلة، وتثبت التوزيع عندما ينشأ الحق فيه. طريقة حقوق الملكية تخفض الاستثمار بالتوزيع، ولا تسجل القيود في مجموعتين بقائمة واحدة.",
            "en": "Cost policy does not recognise share of investee profit and recognises dividend when right arises. Equity method reduces investment by distribution; do not post both approaches in one set of statements."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
