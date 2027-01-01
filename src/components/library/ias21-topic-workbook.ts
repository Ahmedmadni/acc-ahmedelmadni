import type { IfrsTopic } from "./ifrs-topic-workbooks";
/** Original bilingual DipIFR B11 individual-entity study cases. */
export const ias21Topics = [
  {
    "sheet": {
      "id": "ias21-functional-currency",
      "title": {
        "ar": "العملة الوظيفية ومؤشرات تحديدها",
        "en": "Functional currency and indicators"
      },
      "summary": {
        "ar": "العملة الوظيفية تعكس البيئة الاقتصادية الرئيسية، وليست اختيارًا لأغراض العرض أو مجرد عملة التأسيس.",
        "en": "Functional currency reflects primary economic environment, not a presentation choice or currency of incorporation."
      },
      "rules": [
        {
          "title": {
            "ar": "المؤشرات الأساسية",
            "en": "Primary indicators"
          },
          "detail": {
            "ar": "العملة التي تؤثر أساسًا في سعر بيع السلع والخدمات، وبلد القوى التنافسية والتنظيمية التي تحدد الأسعار، والعملة التي تؤثر أساسًا على تكاليف الأجور والمواد وغيرها.",
            "en": "Currency mainly influencing selling prices, country whose competitive/regulatory forces determine prices, and currency mainly influencing labour/material and other costs."
          },
          "ref": "IAS 21:9"
        },
        {
          "title": {
            "ar": "المؤشرات المساندة",
            "en": "Supporting indicators"
          },
          "detail": {
            "ar": "عملة التمويل والعملة التي يحتفظ بها بمتحصلات التشغيل أدلة إضافية. عند اختلاط المؤشرات تستخدم الإدارة الحكم وتعطي الأولوية للأساسية.",
            "en": "Financing currency and currency in which operating receipts retained are additional evidence. With mixed indicators, use judgement prioritising primary indicators."
          },
          "ref": "IAS 21:10–12"
        },
        {
          "title": {
            "ar": "الوظيفية والأجنبية والعرض",
            "en": "Functional, foreign and presentation"
          },
          "detail": {
            "ar": "العملة الأجنبية أي عملة غير الوظيفية للمنشأة؛ عملة العرض هي التي تعرض بها القوائم ويمكن أن تختلف. لا يغير قرار العرض العملة الوظيفية.",
            "en": "Foreign currency is any currency other than functional currency; presentation currency is that of financial statements and may differ. Presentation choice does not change functional currency."
          },
          "ref": "IAS 21:8,13,17,38"
        }
      ],
      "flow": [
        {
          "ar": "حدد الأسعار والتكاليف المؤثرة أساسًا.",
          "en": "Identify main price/cost influences."
        },
        {
          "ar": "افحص التمويل وحفظ المتحصلات كمؤشرات مساندة.",
          "en": "Assess funding and retained receipts as supporting evidence."
        },
        {
          "ar": "اختر الوظيفية والحكم وميز عملة العرض.",
          "en": "Determine functional currency and distinguish presentation."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "أسعار وتكاليف",
            "en": "Prices and costs"
          },
          "treatment": {
            "ar": "مؤشرات أساسية.",
            "en": "Primary indicators."
          },
          "ref": "IAS 21:9"
        },
        {
          "item": {
            "ar": "عملة التمويل",
            "en": "Funding currency"
          },
          "treatment": {
            "ar": "مؤشر مساند.",
            "en": "Supporting indicator."
          },
          "ref": "IAS 21:10–12"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مبيعات محلية وتمويل أجنبي",
            "en": "Local sales and foreign funding"
          },
          "prompt": {
            "ar": "منشأة منفردة: إجمالي المبيعات يعادل 2,000,000 ريال، منها 85% تسعر وفق السوق المحلية بالريال؛ وإجمالي التكاليف 1,500,000 ريال، منها 80% عمالة ومواد تسعر بالريال. تمويل القرض بالدولار وتفضيل عرض تقارير المستثمرين بالدولار. حدد العملة الوظيفية ومبالغ المؤشرات دون قيد.",
            "en": "Standalone entity: total sales equivalent to SAR 2,000,000, of which 85% are priced by the local SAR market; total costs SAR 1,500,000, of which 80% are labour/material priced in SAR; USD loan funding and preference for investor reporting in USD. Determine functional currency and indicator amounts, no journal."
          },
          "calculation": [
            {
              "math": "2,000,000 × 85% = 1,700,000"
            },
            {
              "math": "1,500,000 × 80% = 1,200,000"
            }
          ],
          "journals": [],
          "ref": "IAS 21:9–12,38"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد الأسعار والتكاليف المؤثرة أساسًا.",
          "en": "Identify main price/cost influences."
        },
        {
          "ar": "اختر الوظيفية والحكم وميز عملة العرض.",
          "en": "Determine functional currency and distinguish presentation."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "العملة الوظيفية تعكس البيئة الاقتصادية الرئيسية، وليست اختيارًا لأغراض العرض أو مجرد عملة التأسيس.",
          "en": "Functional currency reflects primary economic environment, not a presentation choice or currency of incorporation."
        },
        "trap": {
          "ar": "لا تجعل عملة القرض أو التأسيس اختيارًا آليًا للوظيفية.",
          "en": "Do not mechanically use loan or incorporation currency."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المبيعات المتأثرة بالريال",
              "en": "SAR-influenced sales"
            },
            {
              "ar": "التكاليف المتأثرة بالريال",
              "en": "SAR-influenced costs"
            }
          ],
          "why": {
            "ar": "المؤشرات الأساسية للأسعار والتكاليف تدعم الريال، والتمويل مؤشر مساند لا يطغى هنا. العرض بالدولار ممكن دون تغيير الوظيفية؛ لا قيد للتصنيف.",
            "en": "Primary price and cost indicators support SAR; funding is secondary and does not override here. USD presentation possible without functional change; classification alone no journal."
          }
        }
      ],
      "exam": {
        "ar": "حدد نوع البند والسعر والتاريخ، واعرض الحساب والقيد أو سبب عدم القيد.",
        "en": "Identify item, rate and date; show calculation and entry or reason for no entry."
      }
    }
  },
  {
    "sheet": {
      "id": "ias21-initial-recognition",
      "title": {
        "ar": "الاعتراف الأولي وسعر المعاملة",
        "en": "Initial recognition and transaction rate"
      },
      "summary": {
        "ar": "تثبت معاملة العملة الأجنبية بالوظيفية بسعر الصرف الفوري عند تأهل المعاملة للاعتراف.",
        "en": "Recognise foreign-currency transaction in functional currency at transaction-date spot rate when it first qualifies for recognition."
      },
      "rules": [
        {
          "title": {
            "ar": "سعر الصرف وتاريخ المعاملة",
            "en": "Spot and transaction date"
          },
          "detail": {
            "ar": "استخدم السعر الفوري بين الوظيفية والأجنبية في تاريخ تأهل الأصل أو الالتزام أو الإيراد للاعتراف، وليس تاريخ الدفع تلقائيًا.",
            "en": "Use spot rate between functional/foreign currency on recognition date, not necessarily payment date."
          },
          "ref": "IAS 21:20–22"
        },
        {
          "title": {
            "ar": "المتوسط",
            "en": "Approximation"
          },
          "detail": {
            "ar": "يمكن استعمال سعر يقارب الفعلي مثل متوسط الأسبوع أو الشهر إذا كان تقريبًا مناسبًا؛ إذا تذبذبت الأسعار جوهريًا لا يصلح المتوسط.",
            "en": "Approximate actual rate via weekly/monthly average if reasonable approximation; significant rate fluctuations make average inappropriate."
          },
          "ref": "IAS 21:22"
        },
        {
          "title": {
            "ar": "اتجاه الاقتباس",
            "en": "Rate quotation"
          },
          "detail": {
            "ar": "تحقق من وحدات السعر. SAR لكل FCU يضرب في مبلغ العملة الأجنبية؛ FCU لكل SAR يقسم. هذا حساب لا تغيير لمبدأ المعيار.",
            "en": "Check quote units. SAR per FCU multiply foreign amount; FCU per SAR divide. Arithmetic, not an alternative accounting rule."
          },
          "ref": "IAS 21:21"
        }
      ],
      "flow": [
        {
          "ar": "حدد متى تحقق الاعتراف بالمعاملة.",
          "en": "Identify when transaction qualifies."
        },
        {
          "ar": "حدد السعر الفوري واتجاه الاقتباس.",
          "en": "Identify spot rate and quote direction."
        },
        {
          "ar": "احسب القيمة الوظيفية والقيد الأولي.",
          "en": "Compute functional amount and initial entry."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تاريخ الاعتراف",
            "en": "Recognition date"
          },
          "treatment": {
            "ar": "السعر الفوري يوم المعاملة.",
            "en": "Spot at transaction date."
          },
          "ref": "IAS 21:21"
        },
        {
          "item": {
            "ar": "متوسط مع تذبذب جوهري",
            "en": "Average during significant fluctuations"
          },
          "treatment": {
            "ar": "لا يصلح كتقريب.",
            "en": "Not appropriate approximation."
          },
          "ref": "IAS 21:22"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "شراء بالدولار وبيع باليورو",
            "en": "USD purchase and EUR sale"
          },
          "prompt": {
            "ar": "منشأة وظيفيتها SAR. اشترت مخزونًا آجلًا USD 20,000 في تاريخ الاستلام، سعر 3.70 SAR/USD. وباعت بضاعة مختلفة آجلًا EUR 12,000 انتقلت السيطرة بتاريخ السعر 4.20 SAR/EUR؛ تكلفة البضاعة المباعة 30,000 ريال مثبتة بالمخزون. لا ضريبة. سجل الاعتراف الأولي.",
            "en": "SAR functional entity receives inventory on credit USD 20,000 at SAR 3.70/USD. It sells different goods on credit EUR 12,000, control transferred at SAR 4.20/EUR; cost of goods sold SAR 30,000 already in inventory. No tax. Record initial recognition."
          },
          "calculation": [
            {
              "math": "20,000 × 3.70 = 74,000"
            },
            {
              "math": "12,000 × 4.20 = 50,400"
            },
            {
              "math": "30,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مخزون",
                "en": "Inventory"
              },
              "debit": 74000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دائن بالدولار",
                "en": "USD payable"
              },
              "debit": 0,
              "credit": 74000
            },
            {
              "account": {
                "ar": "مدين باليورو",
                "en": "EUR receivable"
              },
              "debit": 50400,
              "credit": 0
            },
            {
              "account": {
                "ar": "إيراد",
                "en": "Revenue"
              },
              "debit": 0,
              "credit": 50400
            },
            {
              "account": {
                "ar": "تكلفة مبيعات",
                "en": "Cost of sales"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخزون — بيع",
                "en": "Inventory — sale"
              },
              "debit": 0,
              "credit": 30000
            }
          ],
          "ref": "IAS 21:20–22; IFRS 15; IAS 2"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد متى تحقق الاعتراف بالمعاملة.",
          "en": "Identify when transaction qualifies."
        },
        {
          "ar": "احسب القيمة الوظيفية والقيد الأولي.",
          "en": "Compute functional amount and initial entry."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تثبت معاملة العملة الأجنبية بالوظيفية بسعر الصرف الفوري عند تأهل المعاملة للاعتراف.",
          "en": "Recognise foreign-currency transaction in functional currency at transaction-date spot rate when it first qualifies for recognition."
        },
        "trap": {
          "ar": "لا تستخدم سعر الإقفال أو تاريخ السداد للاعتراف الأولي تلقائيًا.",
          "en": "Do not automatically use closing or settlement rate for initial recognition."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "قيمة الشراء",
              "en": "Purchase value"
            },
            {
              "ar": "الإيراد",
              "en": "Revenue"
            },
            {
              "ar": "تكلفة المبيعات",
              "en": "Cost of sales"
            }
          ],
          "why": {
            "ar": "تثبت المعاملتان بسعر تاريخ الاعتراف؛ إعادة ترجمة المدين والدائن لاحقًا منفصلة عن التكلفة والإيراد الأصليين.",
            "en": "Recognise both at recognition-date rates; later receivable/payable retranslation is separate from original cost/revenue."
          }
        }
      ],
      "exam": {
        "ar": "حدد نوع البند والسعر والتاريخ، واعرض الحساب والقيد أو سبب عدم القيد.",
        "en": "Identify item, rate and date; show calculation and entry or reason for no entry."
      }
    }
  },
  {
    "sheet": {
      "id": "ias21-monetary-settlement",
      "title": {
        "ar": "البنود النقدية والإقفال والتسوية",
        "en": "Monetary items, closing and settlement"
      },
      "summary": {
        "ar": "البند النقدي يمثل حق قبض أو واجب دفع مبلغ عملة ثابت أو قابل للتحديد؛ يعاد قياسه بسعر الإقفال وتسويته بسعر الدفع.",
        "en": "Monetary item is a right/obligation to receive/pay fixed or determinable currency units; retranslate at closing and settlement rates."
      },
      "rules": [
        {
          "title": {
            "ar": "البنود النقدية",
            "en": "Monetary items"
          },
          "detail": {
            "ar": "النقد والذمم النقدية والقروض وغيرها التي تسدد بمبلغ محدد أو قابل للتحديد نقدًا. في نهاية الفترة تترجم بسعر الإقفال الفوري.",
            "en": "Cash, monetary receivables/payables, loans etc settled in fixed/determinable currency units. Translate at closing spot rate at period end."
          },
          "ref": "IAS 21:8,16,23(a)"
        },
        {
          "title": {
            "ar": "فرق الصرف",
            "en": "Exchange difference"
          },
          "detail": {
            "ar": "ينشأ عند التسوية أو إعادة الترجمة بسعر مختلف عن الاعتراف الأولي أو السابق؛ الربح أو الخسارة في الفترة عادة، مع الاستثناءات المحددة مثل بعض التحوطات أو صافي الاستثمار في قوائم مشتركة.",
            "en": "Arises at settlement or retranslation at rate different from initial/prior recognition; normally current P/L with scoped exceptions e.g. hedges or net investment in combined financial statements."
          },
          "ref": "IAS 21:28–32"
        },
        {
          "title": {
            "ar": "التسوية بعد التقرير",
            "en": "Settlement after reporting"
          },
          "detail": {
            "ar": "إذا امتدت المعاملة عبر فترتين، اعترف بفرق كل فترة من رصيدها الدفتري الافتتاحي أو تاريخ الاعتراف حتى سعر التقرير أو التسوية؛ لا تكرر فرق السنة الأولى.",
            "en": "If spans two periods, each period recognises its change from carrying amount at prior close/recognition to reporting or settlement rate; avoid double-counting first-year difference."
          },
          "ref": "IAS 21:29"
        }
      ],
      "flow": [
        {
          "ar": "حدد الحق أو الواجب النقدي.",
          "en": "Identify monetary right or duty."
        },
        {
          "ar": "أعد الترجمة بسعر الإقفال أو التسوية.",
          "en": "Retranslate at closing or settlement rate."
        },
        {
          "ar": "اعزل فرق كل فترة بالربح وفق القاعدة والاستثناءات.",
          "en": "Isolate each period FX in P/L under rule and exceptions."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "عملة أجنبية تقوى والمدين قائم",
            "en": "Foreign currency strengthens on receivable"
          },
          "treatment": {
            "ar": "أصل أكبر ومكسب عادة.",
            "en": "Higher asset, typically gain."
          },
          "ref": "IAS 21:28"
        },
        {
          "item": {
            "ar": "عملة أجنبية تقوى والدائن قائم",
            "en": "Foreign currency strengthens on payable"
          },
          "treatment": {
            "ar": "التزام أكبر وخسارة عادة.",
            "en": "Higher liability, typically loss."
          },
          "ref": "IAS 21:28"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "دائن عبر نهاية سنة",
            "en": "Payable across year end"
          },
          "prompt": {
            "ar": "شراء آجل USD 10,000 مسجل بسعر 3.60 SAR/USD. إقفال 31 ديسمبر 3.80، التسوية في فبراير التالي بسعر 3.75. احسب قيد الإقفال والتسوية فقط.",
            "en": "Credit purchase USD 10,000 already recognised at SAR 3.60/USD. 31 December closing 3.80, settlement next February 3.75. Record closing and settlement only."
          },
          "calculation": [
            {
              "math": "10,000 × 3.60 = 36,000"
            },
            {
              "math": "10,000 × 3.80 = 38,000"
            },
            {
              "math": "38,000 − 36,000 = 2,000"
            },
            {
              "math": "10,000 × 3.75 = 37,500"
            },
            {
              "math": "38,000 − 37,500 = 500"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة صرف — سنة 1",
                "en": "FX loss — Y1"
              },
              "debit": 2000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دائن",
                "en": "Payable"
              },
              "debit": 0,
              "credit": 2000
            },
            {
              "account": {
                "ar": "دائن — تسوية",
                "en": "Payable — settlement"
              },
              "debit": 38000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 37500
            },
            {
              "account": {
                "ar": "مكسب صرف — سنة 2",
                "en": "FX gain — Y2"
              },
              "debit": 0,
              "credit": 500
            }
          ],
          "ref": "IAS 21:23(a),28–29"
        },
        {
          "title": {
            "ar": "مدين عبر تاريخ التقرير",
            "en": "Receivable across reporting date"
          },
          "prompt": {
            "ar": "مدين EUR 5,000 ثبت بسعر 4.00 ريال لكل يورو؛ إقفال 4.15؛ قبض السنة التالية بسعر 4.10. لا انخفاض ولا رسوم. سجل الإقفال والقبض.",
            "en": "EUR 5,000 receivable recognised at SAR 4.00/EUR; close 4.15; collection next year 4.10. No impairment/fees. Record close and collection."
          },
          "calculation": [
            {
              "math": "5,000 × 4.00 = 20,000"
            },
            {
              "math": "5,000 × 4.15 = 20,750"
            },
            {
              "math": "750"
            },
            {
              "math": "5,000 × 4.10 = 20,500"
            },
            {
              "math": "20,750 − 20,500 = 250"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مدين — إقفال",
                "en": "Receivable — closing"
              },
              "debit": 750,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب صرف",
                "en": "FX gain"
              },
              "debit": 0,
              "credit": 750
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 20500,
              "credit": 0
            },
            {
              "account": {
                "ar": "خسارة صرف",
                "en": "FX loss"
              },
              "debit": 250,
              "credit": 0
            },
            {
              "account": {
                "ar": "مدين — قبض",
                "en": "Receivable — collected"
              },
              "debit": 0,
              "credit": 20750
            }
          ],
          "ref": "IAS 21:23(a),28–29"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد الحق أو الواجب النقدي.",
          "en": "Identify monetary right or duty."
        },
        {
          "ar": "اعزل فرق كل فترة بالربح وفق القاعدة والاستثناءات.",
          "en": "Isolate each period FX in P/L under rule and exceptions."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "البند النقدي يمثل حق قبض أو واجب دفع مبلغ عملة ثابت أو قابل للتحديد؛ يعاد قياسه بسعر الإقفال وتسويته بسعر الدفع.",
          "en": "Monetary item is a right/obligation to receive/pay fixed or determinable currency units; retranslate at closing and settlement rates."
        },
        "trap": {
          "ar": "لا تُعد ترجمة أصل المخزون أو الإيراد الأصلي لمجرد تغير الدائن/المدين.",
          "en": "Do not retranslate original inventory/revenue just because payable/receivable changes."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القيمة الأولية",
              "en": "Initial payable"
            },
            {
              "ar": "الإقفال",
              "en": "Closing payable"
            },
            {
              "ar": "خسارة السنة الأولى",
              "en": "Year 1 FX loss"
            },
            {
              "ar": "السداد",
              "en": "Cash settlement"
            },
            {
              "ar": "مكسب السنة التالية",
              "en": "Year 2 FX gain"
            }
          ],
          "why": {
            "ar": "ارتفاع تكلفة العملة الأجنبية يزيد الدائن وخسارة 2,000؛ انخفاضها بعد الإقفال يعطي 500 مكسبًا، لا إعادة حساب من 36,000 في السنة الثانية.",
            "en": "Stronger foreign currency increases payable and loss 2,000; easing after close gives gain 500, not recalculation from 36,000 in next period."
          }
        },
        {
          "steps": [
            {
              "ar": "الأولي",
              "en": "Initial"
            },
            {
              "ar": "الإقفال",
              "en": "Closing"
            },
            {
              "ar": "مكسب الإقفال",
              "en": "Closing gain"
            },
            {
              "ar": "القبض",
              "en": "Collection"
            },
            {
              "ar": "خسارة التسوية",
              "en": "Settlement loss"
            }
          ],
          "why": {
            "ar": "عكس الدائن: صعود سعر العملة يزيد أصل المدين ومكسبًا؛ التراجع اللاحق خسارة 250.",
            "en": "Opposite of payable: rising foreign rate increases asset/gain; subsequent decline means loss 250."
          }
        }
      ],
      "exam": {
        "ar": "حدد نوع البند والسعر والتاريخ، واعرض الحساب والقيد أو سبب عدم القيد.",
        "en": "Identify item, rate and date; show calculation and entry or reason for no entry."
      }
    }
  },
  {
    "sheet": {
      "id": "ias21-nonmonetary-historical",
      "title": {
        "ar": "البنود غير النقدية بالتكلفة التاريخية",
        "en": "Historical-cost non-monetary items"
      },
      "summary": {
        "ar": "الأصل غير النقدي بالتكلفة التاريخية يبقى بسعر تاريخ المعاملة؛ قارن القياسات الأجنبية المختلفة بأسعار تواريخ تحديدها.",
        "en": "Historical-cost non-monetary asset remains at transaction-date rate; compare different foreign-currency measures using rates at their determination dates."
      },
      "rules": [
        {
          "title": {
            "ar": "غير نقدي",
            "en": "Non-monetary"
          },
          "detail": {
            "ar": "الأصل غير النقدي لا ينشئ حقًا في وحدات نقد محددة؛ مثل المخزون والأصول الثابتة ومقدمات غير قابلة للاسترداد نقدًا. التاريخي يترجم بسعر المعاملة.",
            "en": "Non-monetary item lacks right to fixed/determinable currency units; examples inventory, PPE and prepayments not cash-refundable. Historical cost uses transaction rate."
          },
          "ref": "IAS 21:16,23(b)"
        },
        {
          "title": {
            "ar": "التكلفة والاختبار",
            "en": "Cost and testing"
          },
          "detail": {
            "ar": "قارن التكلفة التاريخية المترجمة بسعرها مع صافي قيمة قابلة للتحقق أو مبلغ قابل للاسترداد مترجم بسعر التاريخ الذي حُدد فيه؛ قد يتولد انخفاض رغم زيادة المبلغ بالعملة الأجنبية أو العكس.",
            "en": "Compare historical cost at historical rate with NRV/recoverable amount at rate of date determined; impairment can arise despite foreign-currency increase, and vice versa."
          },
          "ref": "IAS 21:25; IAS 2; IAS 36"
        },
        {
          "title": {
            "ar": "الفصل عن التمويل",
            "en": "Separate from financing"
          },
          "detail": {
            "ar": "شراء أصل تاريخي بعملة أجنبية ينشئ غالبًا دائنًا نقديًا يعاد ترجمته؛ فرق الدائن ليس تحديثًا تلقائيًا لتكلفة الأصل (مع مراعاة قواعد أخرى محددة مثل IAS23).",
            "en": "Foreign-currency historical-cost purchase often creates monetary payable retranslated; difference not automatic adjustment to asset cost (subject to specific other rules such as IAS23)."
          },
          "ref": "IAS 21:23,28"
        }
      ],
      "flow": [
        {
          "ar": "حدد تكلفة الأصل غير النقدي الأصلية.",
          "en": "Identify original non-monetary cost."
        },
        {
          "ar": "ترجم NRV أو القابل للاسترداد بسعر تاريخ قياسه.",
          "en": "Translate NRV/recoverable amount at measurement-date rate."
        },
        {
          "ar": "احسب الانخفاض إن لزم دون تحديث التكلفة التاريخية.",
          "en": "Compute write-down if needed without retranslating historical cost."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تكلفة تاريخية",
            "en": "Historical cost"
          },
          "treatment": {
            "ar": "سعر الاعتراف الأولي.",
            "en": "Initial recognition rate."
          },
          "ref": "IAS 21:23(b)"
        },
        {
          "item": {
            "ar": "NRV عند التقرير",
            "en": "Reporting-date NRV"
          },
          "treatment": {
            "ar": "سعر تحديد NRV.",
            "en": "Rate when NRV determined."
          },
          "ref": "IAS 21:25"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مخزون بالتكلفة وNRV مختلف السعر",
            "en": "Inventory cost and NRV at different rate"
          },
          "prompt": {
            "ar": "مخزون تكلفة USD 10,000 عند سعر 3.80 SAR/USD، بقي دون بيع. في نهاية السنة NRV USD 10,100 بسعر 3.65. دائن الشراء المدفوع سابقًا لذلك لا ذمة قائمة. احسب تكلفة المخزون واختبار NRV بالوظيفية.",
            "en": "Inventory cost USD 10,000 at SAR 3.80/USD, remains unsold. Year-end NRV USD 10,100 at 3.65. Supplier paid earlier, no payable outstanding. Calculate functional-currency cost and NRV test."
          },
          "calculation": [
            {
              "math": "10,000 × 3.80 = 38,000"
            },
            {
              "math": "10,100 × 3.65 = 36,865"
            },
            {
              "math": "38,000 − 36,865 = 1,135"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة خفض مخزون",
                "en": "Inventory write-down expense"
              },
              "debit": 1135,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخزون — تخفيض",
                "en": "Inventory reduction"
              },
              "debit": 0,
              "credit": 1135
            }
          ],
          "ref": "IAS 21:23(b),25; IAS 2:9,34"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد تكلفة الأصل غير النقدي الأصلية.",
          "en": "Identify original non-monetary cost."
        },
        {
          "ar": "احسب الانخفاض إن لزم دون تحديث التكلفة التاريخية.",
          "en": "Compute write-down if needed without retranslating historical cost."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الأصل غير النقدي بالتكلفة التاريخية يبقى بسعر تاريخ المعاملة؛ قارن القياسات الأجنبية المختلفة بأسعار تواريخ تحديدها.",
          "en": "Historical-cost non-monetary asset remains at transaction-date rate; compare different foreign-currency measures using rates at their determination dates."
        },
        "trap": {
          "ar": "لا تقارن التكلفة وNRV بالعملة الأجنبية فقط أو تعيد ترجمة التكلفة بسعر الإقفال.",
          "en": "Do not compare solely in foreign currency or retranslate historical cost at closing."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "التكلفة التاريخية",
              "en": "Historical cost"
            },
            {
              "ar": "NRV",
              "en": "NRV"
            },
            {
              "ar": "انخفاض المخزون",
              "en": "Inventory write-down"
            }
          ],
          "why": {
            "ar": "رغم NRV أعلى بالدولار، انخفاض سعر الدولار يجعل NRV بالريال أقل. الخفض حسب IAS2 لا إعادة ترجمة التكلفة التاريخية إلى 36,500.",
            "en": "Though USD NRV exceeds cost, weaker USD makes SAR NRV lower. IAS2 write-down, not retranslation of historical cost to 36,500."
          }
        }
      ],
      "exam": {
        "ar": "حدد نوع البند والسعر والتاريخ، واعرض الحساب والقيد أو سبب عدم القيد.",
        "en": "Identify item, rate and date; show calculation and entry or reason for no entry."
      }
    }
  },
  {
    "sheet": {
      "id": "ias21-fair-value-oci",
      "title": {
        "ar": "القيمة العادلة وفروق الصرف والربح أو OCI",
        "en": "Fair value and FX location in P/L or OCI"
      },
      "summary": {
        "ar": "غير النقدي بالقيمة العادلة يترجم بسعر تاريخ تحديد القيمة؛ يتبع عنصر الصرف مكان الاعتراف بالمكسب أو الخسارة الأساسي.",
        "en": "Fair-value non-monetary item uses valuation-date rate; FX component follows recognition location of underlying gain/loss."
      },
      "rules": [
        {
          "title": {
            "ar": "سعر تاريخ القياس",
            "en": "Valuation-date rate"
          },
          "detail": {
            "ar": "غير النقدي المقاس بالقيمة العادلة بعملة أجنبية يترجم بالسعر حين قيست القيمة العادلة؛ ليست كل القيم العادلة مقاسة في نهاية الفترة نفسها.",
            "en": "Non-monetary fair-valued item uses rate on date FV was measured; not all FV measurements necessarily coincide with closing date."
          },
          "ref": "IAS 21:23(c)"
        },
        {
          "title": {
            "ar": "نفس مكان الاعتراف",
            "en": "Same recognition location"
          },
          "detail": {
            "ar": "إذا كان مكسب/خسارة غير النقدي في OCI، عنصر الصرف أيضًا OCI. إذا كان في الربح أو الخسارة، عنصر الصرف أيضًا هناك؛ تطبق قواعد المعيار الأساسي أولًا.",
            "en": "When non-monetary gain/loss is OCI, FX component also OCI; when in P/L, FX component likewise P/L. Apply underlying standard's rules."
          },
          "ref": "IAS 21:30–31"
        },
        {
          "title": {
            "ar": "أدوات حقوق الملكية",
            "en": "Equity instruments"
          },
          "detail": {
            "ar": "الاستثمار في الأسهم غير نقدي. إما FVTPL أو اختيار FVOCI غير القابل للإلغاء للأداة المؤهلة غير المحتفظ بها للمتاجرة وفق IFRS9؛ مكان أثر الصرف يتبع التصنيف. الديون النقدية FVOCI ليست نفس الحالة.",
            "en": "Equity investment is non-monetary. FVTPL or irrevocable FVOCI election for eligible non-trading instrument under IFRS9; FX follows classification. Monetary FVOCI debt differs."
          },
          "ref": "IAS 21:30; IFRS 9:5.7.5–5.7.6"
        }
      ],
      "flow": [
        {
          "ar": "حدد أصلًا غير نقدي بالقيمة العادلة وتصنيفه.",
          "en": "Identify FV non-monetary asset and classification."
        },
        {
          "ar": "ترجم القيمة بسعر تاريخ قياسها.",
          "en": "Translate FV at valuation-date rate."
        },
        {
          "ar": "اتبع مكان الاعتراف بالمكسب والخسارة الأساسي.",
          "en": "Follow location of underlying gain/loss."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "FVOCI غير نقدي",
            "en": "Non-monetary FVOCI"
          },
          "treatment": {
            "ar": "أثر الصرف OCI أيضًا.",
            "en": "FX also OCI."
          },
          "ref": "IAS 21:30"
        },
        {
          "item": {
            "ar": "FVTPL غير نقدي",
            "en": "Non-monetary FVTPL"
          },
          "treatment": {
            "ar": "أثر الصرف في الربح أيضًا.",
            "en": "FX also P/L."
          },
          "ref": "IAS 21:30"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إعادة تقييم أرض ببند OCI",
            "en": "Land revaluation through OCI"
          },
          "prompt": {
            "ar": "أرض IAS16 نموذج إعادة التقييم، CA 400,000 ريال قبل إعادة التقييم دون خسارة سابقة، قيمتها العادلة EUR 100,000 عند تاريخ التقييم والسعر 4.50 SAR/EUR. سياسة إعادة تقييم الفئة، لا ضريبة. سعر إقفال لاحق 4.60 لكن لا تغيير جوهري يستلزم تقييمًا جديدًا وفق الوقائع. احسب التقييم وتسجيله.",
            "en": "IAS16 revaluation-model land CA SAR 400,000 with no prior loss; FV EUR 100,000 at valuation-date SAR 4.50/EUR. Class policy, no tax. Later closing rate 4.60 but no material difference requiring new valuation on stated facts. Calculate and record revaluation."
          },
          "calculation": [
            {
              "math": "100,000 × 4.50 = 450,000"
            },
            {
              "math": "450,000 − 400,000 = 50,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أرض",
                "en": "Land"
              },
              "debit": 50000,
              "credit": 0
            },
            {
              "account": {
                "ar": "OCI — فائض تقييم",
                "en": "OCI — revaluation surplus"
              },
              "debit": 0,
              "credit": 50000
            }
          ],
          "ref": "IAS 21:23(c),30–31; IAS 16:39"
        },
        {
          "title": {
            "ar": "استثمار أسهم FVOCI مقابل FVTPL",
            "en": "Equity FVOCI versus FVTPL"
          },
          "prompt": {
            "ar": "استثمار أسهم مؤهل غير متداول، اختيار FVOCI عند الاعتراف، CA 36,000 ريال؛ قيمته العادلة USD 11,000 في الإقفال بسعر 3.70. بصورة مستقلة أصل أسهم آخر FVTPL له CA وFV ونفس سعر مماثل. لا توزيعات أو ضرائب. سجل التغير لكل أصل.",
            "en": "Eligible non-trading equity investment irrevocably elected FVOCI, CA SAR 36,000; closing FV USD 11,000 at 3.70. Independently FVTPL equity investment has identical CA/FV and rate. No dividends/tax. Record change for both."
          },
          "calculation": [
            {
              "math": "11,000 × 3.70 = 40,700"
            },
            {
              "math": "40,700 − 36,000 = 4,700"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "استثمار أسهم FVOCI",
                "en": "FVOCI equity investment"
              },
              "debit": 4700,
              "credit": 0
            },
            {
              "account": {
                "ar": "OCI — مكسب أسهم",
                "en": "OCI — equity gain"
              },
              "debit": 0,
              "credit": 4700
            },
            {
              "account": {
                "ar": "استثمار أسهم FVTPL",
                "en": "FVTPL equity investment"
              },
              "debit": 4700,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب القيمة العادلة — الربح",
                "en": "FV gain — P/L"
              },
              "debit": 0,
              "credit": 4700
            }
          ],
          "ref": "IAS 21:30; IFRS 9:5.7.5–5.7.6"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد أصلًا غير نقدي بالقيمة العادلة وتصنيفه.",
          "en": "Identify FV non-monetary asset and classification."
        },
        {
          "ar": "اتبع مكان الاعتراف بالمكسب والخسارة الأساسي.",
          "en": "Follow location of underlying gain/loss."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "غير النقدي بالقيمة العادلة يترجم بسعر تاريخ تحديد القيمة؛ يتبع عنصر الصرف مكان الاعتراف بالمكسب أو الخسارة الأساسي.",
          "en": "Fair-value non-monetary item uses valuation-date rate; FX component follows recognition location of underlying gain/loss."
        },
        "trap": {
          "ar": "لا تفرض الربح أو الخسارة على فروق صرف كل غير نقدي.",
          "en": "Do not force FX on all non-monetary items into P/L."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القيمة العادلة في تاريخ القياس",
              "en": "Valuation-date fair value"
            },
            {
              "ar": "زيادة التقييم",
              "en": "Revaluation increase"
            }
          ],
          "why": {
            "ar": "الزيادة الوظيفية بأكملها 50,000 في OCI وفق IAS16 وتشمل أثر الصرف. لا إعادة ترجمة آلية للسعر اللاحق إذا لم يتغير تاريخ القياس المطلوب.",
            "en": "Whole SAR increase 50,000 goes to OCI under IAS16 incl FX. No mechanical later-rate translation if required valuation date unchanged."
          }
        },
        {
          "steps": [
            {
              "ar": "القيمة في الريال",
              "en": "Closing SAR FV"
            },
            {
              "ar": "المكسب لكل أصل",
              "en": "Gain each"
            }
          ],
          "why": {
            "ar": "التغير الوظيفي الكلي بما فيه الصرف 4,700 لكل أصل؛ الأول OCI لا يعاد إلى الربح عند الاستبعاد، الثاني الربح؛ لا تفصل صرف الأسهم تلقائيًا في الربح.",
            "en": "Total SAR movement incl FX 4,700 each; first OCI not recycled on disposal, second P/L. Do not automatically put equity FX in P/L."
          }
        }
      ],
      "exam": {
        "ar": "حدد نوع البند والسعر والتاريخ، واعرض الحساب والقيد أو سبب عدم القيد.",
        "en": "Identify item, rate and date; show calculation and entry or reason for no entry."
      }
    }
  },
  {
    "sheet": {
      "id": "ias21-advance-consideration",
      "title": {
        "ar": "الدفعات المقدمة: IFRIC 22",
        "en": "Advance consideration: IFRIC 22"
      },
      "summary": {
        "ar": "تحدد الدفعة المقدمة غير النقدية سعر جزء المعاملة عند الاعتراف بالمقدم؛ لكل دفعة تاريخ مستقل.",
        "en": "A non-monetary advance fixes exchange rate for related part at advance recognition; each advance has its own date."
      },
      "rules": [
        {
          "title": {
            "ar": "النطاق",
            "en": "Scope"
          },
          "detail": {
            "ar": "المقابل المقدم المدفوع أو المقبوض بعملة أجنبية الذي ينشئ أصلًا أو التزامًا غير نقدي قبل الاعتراف بالأصل أو المصروف أو الدخل المتعلق به. لا يعامل مثل وديعة نقدية مستردة.",
            "en": "Advance paid/received in foreign currency creating non-monetary asset/liability before related asset, expense or income recognised. Distinguish cash-refundable deposit."
          },
          "ref": "IFRIC 22:4–6"
        },
        {
          "title": {
            "ar": "تاريخ المعاملة",
            "en": "Transaction date"
          },
          "detail": {
            "ar": "سعر الجزء المتعلق بالمقدم هو سعر تاريخ الاعتراف الأولي بالمقدم غير النقدي. عند دفعات متعددة يحدد تاريخ لكل دفعة؛ الجزء غير المدفوع بسعر تاريخ الاعتراف المتعلق به.",
            "en": "Rate for portion covered by advance is date of initial recognition of non-monetary advance. Multiple advances each have own date; unpaid portion uses related recognition date."
          },
          "ref": "IFRIC 22:8–9; IAS 21:21–22"
        },
        {
          "title": {
            "ar": "الاستثناءات",
            "en": "Exceptions"
          },
          "detail": {
            "ar": "لا يطبق التفسير عندما يقتضي معيار آخر قياس البند بالقيمة العادلة أو بالقيمة العادلة للمقابل في تاريخ مختلف عن الاعتراف الأولي بالمقدم؛ توجد استثناءات محددة لضرائب الدخل وعقود التأمين.",
            "en": "Interpretation does not apply when other IFRS requires related item at FV or FV of consideration at date other than initial advance recognition; specified income tax and insurance exemptions."
          },
          "ref": "IFRIC 22:5–6"
        }
      ],
      "flow": [
        {
          "ar": "حدد المقدم غير النقدي وتميزه عن وديعة نقدية مستردة.",
          "en": "Identify non-monetary advance vs refundable monetary deposit."
        },
        {
          "ar": "حدد سعر كل مقدم وتاريخ الاعتراف.",
          "en": "Identify each advance rate/date."
        },
        {
          "ar": "اجمع تكلفة أجزاء المقابل واعزل الدائن النقدي.",
          "en": "Combine consideration parts and isolate monetary payable."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مقدم غير مسترد نقدًا",
            "en": "Non-cash-refundable prepayment"
          },
          "treatment": {
            "ar": "سعر كل دفعة عند الاعتراف بها.",
            "en": "Each advance rate on recognition."
          },
          "ref": "IFRIC 22:8–9"
        },
        {
          "item": {
            "ar": "باقي دائن نقدي",
            "en": "Remaining monetary payable"
          },
          "treatment": {
            "ar": "سعر يوم المعاملة ثم سعر الإقفال.",
            "en": "Transaction then closing rate."
          },
          "ref": "IAS 21:21,23(a)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مقدمان في تاريخين بسعرين مختلفين",
            "en": "Two advances at different rates"
          },
          "prompt": {
            "ar": "طلب آلة USD 30,000. دفع مقدم غير مسترد نقدًا USD 10,000 بسعر 3.60 ثم USD 5,000 بسعر 3.70، كلاهما حق باستلام الآلة. عند تسلمها سعر 3.80، الباقي دائن نقدي مؤجل. لا تكاليف أخرى. سجل الدفعتين والتسلم.",
            "en": "Machine ordered USD 30,000. Non-refundable (cash) advance USD 10,000 at 3.60 then USD 5,000 at 3.70, each right to machine. Delivery at 3.80, remaining monetary payable due later. No other costs. Record both advances and delivery."
          },
          "calculation": [
            {
              "math": "10,000 × 3.60 = 36,000"
            },
            {
              "math": "5,000 × 3.70 = 18,500"
            },
            {
              "math": "15,000 × 3.80 = 57,000"
            },
            {
              "math": "36,000 + 18,500 + 57,000 = 111,500"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مقدم شراء — أول",
                "en": "Purchase prepayment — first"
              },
              "debit": 36000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 36000
            },
            {
              "account": {
                "ar": "مقدم شراء — ثان",
                "en": "Purchase prepayment — second"
              },
              "debit": 18500,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 18500
            },
            {
              "account": {
                "ar": "آلة",
                "en": "Machine"
              },
              "debit": 111500,
              "credit": 0
            },
            {
              "account": {
                "ar": "مقدمات شراء",
                "en": "Purchase prepayments"
              },
              "debit": 0,
              "credit": 54500
            },
            {
              "account": {
                "ar": "دائن نقدي",
                "en": "Monetary payable"
              },
              "debit": 0,
              "credit": 57000
            }
          ],
          "ref": "IFRIC 22:8–9; IAS 21:21–23"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد المقدم غير النقدي وتميزه عن وديعة نقدية مستردة.",
          "en": "Identify non-monetary advance vs refundable monetary deposit."
        },
        {
          "ar": "اجمع تكلفة أجزاء المقابل واعزل الدائن النقدي.",
          "en": "Combine consideration parts and isolate monetary payable."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تحدد الدفعة المقدمة غير النقدية سعر جزء المعاملة عند الاعتراف بالمقدم؛ لكل دفعة تاريخ مستقل.",
          "en": "A non-monetary advance fixes exchange rate for related part at advance recognition; each advance has its own date."
        },
        "trap": {
          "ar": "لا تستخدم سعر التسلم لكامل المقابل المدفوع مسبقًا.",
          "en": "Do not use delivery rate for entire prepaid consideration."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "مقدم أول",
              "en": "First advance"
            },
            {
              "ar": "مقدم ثان",
              "en": "Second advance"
            },
            {
              "ar": "الدائن المتبقي",
              "en": "Remaining payable"
            },
            {
              "ar": "تكلفة الآلة",
              "en": "Machine cost"
            }
          ],
          "why": {
            "ar": "لكل مقدم غير نقدي سعر مستقل، والتكلفة ليست 30,000×3.80. الدائن المتبقي فقط نقدي ويعاد ترجمته لاحقًا.",
            "en": "Each non-monetary advance has its rate; cost is not 30,000×3.80. Only remaining payable monetary and retranslated later."
          }
        }
      ],
      "exam": {
        "ar": "حدد نوع البند والسعر والتاريخ، واعرض الحساب والقيد أو سبب عدم القيد.",
        "en": "Identify item, rate and date; show calculation and entry or reason for no entry."
      }
    }
  },
  {
    "sheet": {
      "id": "ias21-lack-exchangeability",
      "title": {
        "ar": "غياب قابلية الصرف: تعديلات 2023",
        "en": "Lack of exchangeability: 2023 amendments"
      },
      "summary": {
        "ar": "من 1 يناير 2025 تستخدم المنشأة تقييمًا محددًا لقابلية الصرف، وعند غيابها تقدر سعرًا فوريًا يحقق هدف المعيار.",
        "en": "From 1 January 2025 assess exchangeability consistently; if lacking, estimate a spot rate meeting standard's objective."
      },
      "rules": [
        {
          "title": {
            "ar": "تقييم القدرة والغرض",
            "en": "Ability and specified purpose"
          },
          "detail": {
            "ar": "قيّم في تاريخ القياس ولغرض محدد، قدرة المنشأة على الحصول على العملة الأخرى عبر سوق أو آلية تنشئ حقوقًا والتزامات قابلة للإنفاذ، خلال فترة تسمح بتأخير إداري اعتيادي. القدرة لا النية، والمبلغ غير الجوهري فقط مقابل إجمالي الحاجة يعني عدم قابلية الصرف؛ الاتجاه والغرض مهمان.",
            "en": "Assess at measurement date and specified purpose ability to obtain other currency through market/mechanism creating enforceable rights and obligations, within normal administrative delay. Ability not intent; no more than insignificant amount versus total required means lack; direction and purpose matter."
          },
          "ref": "IAS 21:8A–8B, A2–A10"
        },
        {
          "title": {
            "ar": "تقدير السعر الفوري",
            "en": "Estimate spot rate"
          },
          "detail": {
            "ar": "الهدف سعر تبادل منظم بين مشاركين في السوق بتاريخ القياس في الظروف الاقتصادية السائدة. يجوز استخدام معدل ملاحظ بلا تعديل إن حقق الهدف، أو أسلوب تقدير آخر؛ لا تعتمد سعرًا رسميًا غير متاح للغرض تلقائيًا.",
            "en": "Objective is orderly exchange transaction between market participants at measurement date in prevailing economic conditions. Use unadjusted observable rate if meets objective or alternative estimation technique; do not mechanically use unavailable official rate."
          },
          "ref": "IAS 21:19A,A11–A17"
        },
        {
          "title": {
            "ar": "الإفصاح",
            "en": "Disclosure"
          },
          "detail": {
            "ar": "اشرح طبيعة غياب القابلية وأثره المالي، أسعار القياس، أسلوب التقدير ومدخلاته، والمخاطر على الأداء والمركز والتدفقات. التعديلات نافذة للفترات التي تبدأ من 1 يناير 2025 ومشمولة في نطاق امتحان ديسمبر 2026/يونيو 2027.",
            "en": "Disclose nature and financial effects, rate(s), estimation process/inputs and risks on performance, position and cash flows. Amendments effective for periods beginning 1 January 2025, within Dec 2026/June 2027 exam cutoff."
          },
          "ref": "IAS 21:57A–57B, A18–A20,60L–60M"
        },
        {
          "title": {
            "ar": "التطبيق الأول",
            "en": "Initial application"
          },
          "detail": {
            "ar": "لا تعدل المقارنات عند التطبيق الأول للتعديل. في المعاملات بالوظيفية تترجم البنود النقدية وغير النقدية بالقيمة العادلة المتأثرة بسعر مقدر في التاريخ وتعدل الأرباح المبقاة الافتتاحية؛ وفي ترجمة العرض تعدل فروق الترجمة التراكمية وفق القواعد الخاصة.",
            "en": "No restatement of comparatives on first application. For transactions in functional currency, translate affected monetary/FV non-monetary items at estimated rate and adjust opening retained earnings; for presentation translation adjust cumulative translation differences under specific rules."
          },
          "ref": "IAS 21:60L–60M"
        }
      ],
      "flow": [
        {
          "ar": "اختبر القدرة في الاتجاه والغرض وتاريخ القياس المحدد.",
          "en": "Test ability by direction, purpose and date."
        },
        {
          "ar": "إذا غابت القابلية قدر سعرًا يحقق هدف 19A.",
          "en": "If lacking estimate rate meeting 19A objective."
        },
        {
          "ar": "أثبت أثر القياس وافصح عن المنهج والمخاطر.",
          "en": "Recognise measurement effect and disclose method/risks."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تأخير إداري اعتيادي فقط",
            "en": "Only normal administrative delay"
          },
          "treatment": {
            "ar": "قد تظل قابلة للصرف.",
            "en": "May remain exchangeable."
          },
          "ref": "IAS 21:A2–A10"
        },
        {
          "item": {
            "ar": "لا يتاح إلا مبلغ غير جوهري",
            "en": "Only insignificant amount obtainable"
          },
          "treatment": {
            "ar": "غياب قابلية للغرض المحدد.",
            "en": "Lack of exchangeability for specified purpose."
          },
          "ref": "IAS 21:A10"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "صرف محدود لغرض سداد ذمم",
            "en": "Limited exchange for liability settlement"
          },
          "prompt": {
            "ar": "في تاريخ إقفال عادي بعد تطبيق تعديل 2023 مسبقًا (ليس تاريخ التطبيق الأول)، وظيفية الريال، إجمالي دائنين بعملة افتراضية X 50,000 وحدة مثبتين بقيمة 100,000 ريال. في الإقفال لا يمكن الحصول لغرض السداد إلا على 100 وحدة X عبر آلية نافذة ضمن المدة العادية، مبلغ غير جوهري حسب الحكم الموثق مقارنة بالإجمالي. سعر رسمي 2.00 SAR/X لغرض مختلف غير متاح لسداد الذمم ولا يعكس هدف 19A. تقدير موثق 2.40 SAR/X يعكس معاملة منظمة في الظروف السائدة. لا تحوط. احسب القياس والإفصاح.",
            "en": "At ordinary reporting date after prior application of 2023 amendment (not transition), SAR functional entity has aggregate X-currency payables 50,000 units recorded SAR 100,000. At close, can obtain only 100 X for settlement through enforceable mechanism within normal time, insignificant versus total per documented judgement. Official SAR/X 2.00 for other purpose unavailable for payables and fails 19A objective. Documented estimate SAR/X 2.40 reflects orderly transaction under prevailing conditions. No hedge. Compute measurement and disclosures."
          },
          "calculation": [
            {
              "math": "100 ÷ 50,000 = 0.2%"
            },
            {
              "math": "50,000 × 2.40 = 120,000"
            },
            {
              "math": "120,000 − 100,000 = 20,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة صرف",
                "en": "FX loss"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دائنون بعملة X",
                "en": "X-currency payables"
              },
              "debit": 0,
              "credit": 20000
            }
          ],
          "ref": "IAS 21:8A–8B,19A,23(a),28,57A–B,A10–A17"
        },
        {
          "title": {
            "ar": "تأخير إداري واختلاف النية",
            "en": "Administrative delay and intention"
          },
          "prompt": {
            "ar": "تحتاج المنشأة للحصول على 20,000 وحدة من Y لتسوية دائنين؛ الآلية المتاحة والنافذة توفر كامل 20,000 خلال تأخير إداري عادي يومين، إلا أن المدير يفضل عدم التحويل الآن. لغرض مختلف يسمح القانون فقط بخروج مبالغ ضئيلة لكن ليس مطلوبًا للحالة الحالية. حدد القابلية للسداد فقط، بلا قيد ولا اختراع سعر.",
            "en": "Entity needs 20,000 units Y to settle payables; available enforceable mechanism provides all 20,000 within normal two-day administrative delay, but manager prefers not to exchange now. For a different purpose law permits insignificant amount only, not asked here. Assess settlement exchangeability only, no journal and no invented rate."
          },
          "calculation": [
            {
              "math": "20,000 ÷ 20,000 = 100%"
            }
          ],
          "journals": [],
          "ref": "IAS 21:8A–8B,A2–A10"
        }
      ],
      "takeaways": [
        {
          "ar": "اختبر القدرة في الاتجاه والغرض وتاريخ القياس المحدد.",
          "en": "Test ability by direction, purpose and date."
        },
        {
          "ar": "أثبت أثر القياس وافصح عن المنهج والمخاطر.",
          "en": "Recognise measurement effect and disclose method/risks."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "من 1 يناير 2025 تستخدم المنشأة تقييمًا محددًا لقابلية الصرف، وعند غيابها تقدر سعرًا فوريًا يحقق هدف المعيار.",
          "en": "From 1 January 2025 assess exchangeability consistently; if lacking, estimate a spot rate meeting standard's objective."
        },
        "trap": {
          "ar": "لا تستبدل سعرًا رسميًا بصورة آلية أو تضع حدًا عدديًا عامًا لقابلية الصرف.",
          "en": "Do not mechanically use official rate or universal numerical exchangeability threshold."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الجزء الممكن الحصول عليه",
              "en": "Amount available"
            },
            {
              "ar": "الالتزام بسعر مقدر مستوفٍ",
              "en": "Liability at compliant estimated rate"
            },
            {
              "ar": "خسارة الصرف",
              "en": "FX loss"
            }
          ],
          "why": {
            "ar": "القابلية غائبة لغرض السداد حسب أدلة القدرة لا رغبتها؛ 0.2% ليس معيارًا عدديًا عامًا. استخدم 2.40 الموثق لا 2.00 الرسمي غير الملائم، واعرض طبيعة القيود وتأثير 20,000 والأسلوب والمدخلات والمخاطر. لا قيد بسبب مجرد وجود قيد تنظيمي؛ القيد لفرق القياس.",
            "en": "Exchangeability lacks for settlement based on ability not intention; 0.2% not universal threshold. Use documented 2.40 not unsuitable 2.00; disclose restrictions, 20,000 effect, method/inputs and risks. Not journal solely for restriction; entry is measurement difference."
          }
        },
        {
          "steps": [
            {
              "ar": "التوفر للسداد",
              "en": "Availability for settlement"
            }
          ],
          "why": {
            "ar": "القابلية موجودة لغرض السداد؛ التأخير الاعتيادي والنية لا يغيران القدرة المتحققة. الغرض الآخر يقيّم منفصلًا، ولا حاجة تقدير 19A للسداد على الوقائع.",
            "en": "Exchangeable for settlement; normal delay and intention do not negate ability. Other purpose assessed separately; no 19A estimate for settlement on facts."
          }
        }
      ],
      "exam": {
        "ar": "حدد نوع البند والسعر والتاريخ، واعرض الحساب والقيد أو سبب عدم القيد.",
        "en": "Identify item, rate and date; show calculation and entry or reason for no entry."
      }
    }
  },
  {
    "sheet": {
      "id": "ias21-functional-change",
      "title": {
        "ar": "تغير العملة الوظيفية: تطبيق مستقبلي",
        "en": "Functional currency change: prospective application"
      },
      "summary": {
        "ar": "تتغير الوظيفية فقط بتغير المعاملات والظروف الأساسية، ومن تاريخ التغير تحول كل البنود بسعره وتطبق مستقبلًا.",
        "en": "Change functional currency only when underlying transactions and conditions change; translate all items at change-date rate and apply prospectively."
      },
      "rules": [
        {
          "title": {
            "ar": "الشرط",
            "en": "Change condition"
          },
          "detail": {
            "ar": "بعد تحديدها لا تتغير الوظيفية إلا عند تغير الظروف الأساسية المرتبطة بها؛ لا لمجرد تقلب السعر أو تغيير عملة العرض.",
            "en": "Once determined, functional currency changes only when relevant underlying conditions change, not merely exchange-rate fluctuation or presentation choice."
          },
          "ref": "IAS 21:13,36"
        },
        {
          "title": {
            "ar": "تطبيق مستقبلي",
            "en": "Prospective application"
          },
          "detail": {
            "ar": "في تاريخ التغيير ترجم جميع البنود إلى الوظيفية الجديدة بسعر الصرف في ذلك التاريخ؛ القيم الناتجة للبنود غير النقدية تعتبر تكلفتها التاريخية الجديدة. لا تعِد بيان المعاملات السابقة.",
            "en": "At change date translate all items into new functional currency using rate at that date; resulting non-monetary amounts treated as new historical cost. Do not retrospectively restate prior transactions."
          },
          "ref": "IAS 21:35–37"
        },
        {
          "title": {
            "ar": "الإفصاح",
            "en": "Disclosure"
          },
          "detail": {
            "ar": "إذا حدث تغيير في الوظيفية للمنشأة المعدة للتقرير أو لعملية أجنبية مهمة، افصح عن الحقيقة والسبب؛ واعرض العملة الوظيفية عندما تختلف عنها عملة العرض.",
            "en": "On functional-currency change of reporting entity or significant foreign operation, disclose fact and reason; disclose functional currency if presentation differs."
          },
          "ref": "IAS 21:53–54"
        }
      ],
      "flow": [
        {
          "ar": "تحقق من تغير الظروف الأساسية لا اختيار العرض.",
          "en": "Confirm underlying conditions changed not presentation choice."
        },
        {
          "ar": "ترجم كل البنود بسعر تاريخ التغير.",
          "en": "Translate all items at change-date rate."
        },
        {
          "ar": "طبق مستقبليًا وبيّن سبب التغير.",
          "en": "Apply prospectively and disclose reason."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تغير الظروف الاقتصادية",
            "en": "Changed economic circumstances"
          },
          "treatment": {
            "ar": "قد يتغير أساس الوظيفة مستقبلًا.",
            "en": "Functional currency may change prospectively."
          },
          "ref": "IAS 21:35–37"
        },
        {
          "item": {
            "ar": "تغيير عرض فقط",
            "en": "Presentation-only change"
          },
          "treatment": {
            "ar": "ليس تغيير الوظيفة.",
            "en": "Not functional change."
          },
          "ref": "IAS 21:38"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "انتقال وظيفي من الدولار إلى الريال",
            "en": "Functional shift from USD to SAR"
          },
          "prompt": {
            "ar": "منشأة مستقلة تغيرت بيئتها الأساسية فعليًا في 1 يوليو، فأصبحت الوظيفية SAR بدل USD. قبل التغير آلة تاريخية صافي CA USD 50,000، مدين USD 10,000، دائن USD 20,000، حقوق ملكية USD 40,000. سعر يوم التغيير 3.80 SAR/USD. لا بنود أخرى. احسب قاعدة التحويل في 1 يوليو فقط؛ لا قيد فرق مستقل ولا إعادة بيان للسنة السابقة.",
            "en": "Standalone entity's primary environment actually changes on 1 July, new functional SAR replacing USD. Before change historical machine net CA USD 50,000, USD receivable 10,000, USD payable 20,000, equity USD 40,000. Change-date rate SAR 3.80/USD. No other items. Compute conversion basis on 1 July only; no independent FX gain/loss journal or restatement of prior year."
          },
          "calculation": [
            {
              "math": "50,000 × 3.80 = 190,000"
            },
            {
              "math": "10,000 × 3.80 = 38,000"
            },
            {
              "math": "20,000 × 3.80 = 76,000"
            },
            {
              "math": "40,000 × 3.80 = 152,000"
            },
            {
              "math": "190,000 + 38,000 − 76,000 = 152,000"
            }
          ],
          "journals": [],
          "ref": "IAS 21:35–37,54"
        }
      ],
      "takeaways": [
        {
          "ar": "تحقق من تغير الظروف الأساسية لا اختيار العرض.",
          "en": "Confirm underlying conditions changed not presentation choice."
        },
        {
          "ar": "طبق مستقبليًا وبيّن سبب التغير.",
          "en": "Apply prospectively and disclose reason."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تتغير الوظيفية فقط بتغير المعاملات والظروف الأساسية، ومن تاريخ التغير تحول كل البنود بسعره وتطبق مستقبلًا.",
          "en": "Change functional currency only when underlying transactions and conditions change; translate all items at change-date rate and apply prospectively."
        },
        "trap": {
          "ar": "لا تستخدم تغيير الوظيفية لتصحيح النتائج السابقة أو مجرد تبديل العملة المعروضة.",
          "en": "Do not use functional change to recast prior results or simply change display currency."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي الآلة",
              "en": "Machine CA"
            },
            {
              "ar": "المدين",
              "en": "Receivable"
            },
            {
              "ar": "الدائن",
              "en": "Payable"
            },
            {
              "ar": "حقوق الملكية",
              "en": "Equity"
            },
            {
              "ar": "توازن القاعدة",
              "en": "Balance check"
            }
          ],
          "why": {
            "ar": "كل البنود تحول بسعر التغير، والآلة 190,000 تصبح أساسها التاريخي في الوظيفية الجديدة؛ الذمم بالدولار أصبحت نقدية أجنبية تعاد ترجمتها لاحقًا وفق IAS21. ليست ترجمة عرض؛ الإفصاح عن السبب مطلوب.",
            "en": "All items translated at change rate, machine 190,000 new historical-cost basis; USD receivable/payable now foreign monetary items subsequently retranslated. Not presentation translation; disclose reason."
          }
        }
      ],
      "exam": {
        "ar": "حدد نوع البند والسعر والتاريخ، واعرض الحساب والقيد أو سبب عدم القيد.",
        "en": "Identify item, rate and date; show calculation and entry or reason for no entry."
      }
    }
  },
  {
    "sheet": {
      "id": "ias21-presentation-disclosure",
      "title": {
        "ar": "عملة العرض والإفصاح وحدود نطاق العمليات الأجنبية",
        "en": "Presentation currency, disclosures and foreign-operation boundary"
      },
      "summary": {
        "ar": "الوظيفية أساس القياس؛ العرض عملة القوائم. حالات ترجمة التوابع الأجنبية في التجميع خارج نطاق DipIFR الحالي؛ هنا فصل المفاهيم فقط.",
        "en": "Functional currency underlies measurement; presentation currency is financial statement denomination. Foreign-subsidiary group translation excluded from current DipIFR; concepts distinguished only."
      },
      "rules": [
        {
          "title": {
            "ar": "عرض منشأة فردية غير مفرطة التضخم",
            "en": "Standalone presentation in non-hyperinflationary currency"
          },
          "detail": {
            "ar": "إذا اختلف العرض عن الوظيفية، ترجم الأصول والالتزامات بسعر الإقفال، والدخل والمصروف بسعر تواريخ المعاملات (متوسط مناسب إن لم يتذبذب جوهريًا)، وفروق الترجمة في OCI. هذا عرض لا إعادة قياس للذمم في الوظيفية.",
            "en": "If presentation differs, translate assets/liabilities at closing rate and income/expenses at transaction dates (reasonable average absent significant fluctuation), resulting differences in OCI. Presentation, not functional remeasurement of balances."
          },
          "ref": "IAS 21:38–41"
        },
        {
          "title": {
            "ar": "الإفصاح العام",
            "en": "General disclosures"
          },
          "detail": {
            "ar": "افصح عن فروق الصرف في الربح باستثناء الناشئة عن أدوات مالية مقاسة FVTPL وفق IFRS9، وصافي فروق الترجمة في OCI ومصالحة تراكمها. إذا العرض يختلف افصح عن الوظيفية وسبب العرض المختلف.",
            "en": "Disclose FX differences in P/L except those on IFRS9 FVTPL instruments; net translation differences in OCI and accumulated reconciliation. If presentation differs disclose functional currency and reason for different presentation."
          },
          "ref": "IAS 21:52–54"
        },
        {
          "title": {
            "ar": "حدود العمليات الأجنبية",
            "en": "Foreign operation boundary"
          },
          "detail": {
            "ar": "قد يكون بند نقدي جزءًا من صافي الاستثمار في عملية أجنبية عندما لا يكون السداد مخططًا أو مرجحًا في المستقبل المنظور؛ فرق الصرف في القوائم الفردية الربح، وفي القوائم التي تشمل العملية الأجنبية OCI وفق شروط IAS21. لا يشمل الذمم التجارية. ترجمة تابعة أجنبية وتجميعها خارج نطاق الامتحان الحالي هنا.",
            "en": "Monetary item may form part of net investment in foreign operation if settlement neither planned nor likely in foreseeable future; FX in individual P/L, OCI in statements including foreign operation under IAS21 conditions. Trade receivables/payables excluded. Foreign-subsidiary consolidation translation excluded from current exam here."
          },
          "ref": "IAS 21:15–15A,32–33; ACCA DipIFR D exclusions"
        }
      ],
      "flow": [
        {
          "ar": "فرق بين قياس وظيفي وترجمة العرض.",
          "en": "Distinguish functional measurement from presentation translation."
        },
        {
          "ar": "ترجم الأصول والخصوم بالإقفال والنتائج بتاريخها.",
          "en": "Translate assets/liabilities at close, results at their rates."
        },
        {
          "ar": "صالح فرق العرض في OCI وأفصح عن الوظيفية.",
          "en": "Reconcile presentation difference in OCI and disclose functional currency."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "خسارة على دائن نقدي",
            "en": "Monetary payable FX loss"
          },
          "treatment": {
            "ar": "ربح أو خسارة عادة.",
            "en": "Typically P/L."
          },
          "ref": "IAS 21:28"
        },
        {
          "item": {
            "ar": "فرق ترجمة عرض مستقل",
            "en": "Standalone presentation translation difference"
          },
          "treatment": {
            "ar": "OCI وفق قاعدة العرض.",
            "en": "OCI under presentation rule."
          },
          "ref": "IAS 21:39(c)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "عرض مستقل باليورو لا تغيير الوظيفة",
            "en": "Standalone EUR presentation without functional change"
          },
          "prompt": {
            "ar": "منشأة فردية وظيفيتها SAR غير مفرطة التضخم تعرض تقاريرها باليورو. افتتاحي صافي الأصول/الحقوق 100,000 ريال سبق عرضه EUR 25,000؛ ربح السنة 40,000 ريال ولا توزيعات أو OCI أخرى. سعر مناسب للربح 4.00 SAR/EUR (أسعار المعاملات أو متوسط يمثلها دون تذبذب جوهري)، إقفال 4.20. صافي الأصول نهاية السنة 140,000 ريال. احسب مصالحة عرض إجمالية فقط باليورو مقربة لأقرب وحدة، دون دفتر قيود وظيفية.",
            "en": "Standalone non-hyperinflationary SAR-functional entity presents in EUR. Opening net assets/equity SAR 100,000 previously presented EUR 25,000; annual profit SAR 40,000, no dividends/other OCI. Appropriate profit rate SAR 4.00/EUR (transaction dates or representative average without significant fluctuation), closing 4.20. Closing net assets SAR 140,000. Calculate aggregate presentation reconciliation only, EUR rounded to nearest unit, no functional ledger journal."
          },
          "calculation": [
            {
              "math": "40,000 ÷ 4.00 = EUR 10,000"
            },
            {
              "math": "140,000 ÷ 4.20 ≈ EUR 33,333"
            },
            {
              "math": "33,333 − (25,000 + 10,000) = −EUR 1,667"
            }
          ],
          "journals": [],
          "ref": "IAS 21:38–41,52–53"
        }
      ],
      "takeaways": [
        {
          "ar": "فرق بين قياس وظيفي وترجمة العرض.",
          "en": "Distinguish functional measurement from presentation translation."
        },
        {
          "ar": "صالح فرق العرض في OCI وأفصح عن الوظيفية.",
          "en": "Reconcile presentation difference in OCI and disclose functional currency."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الوظيفية أساس القياس؛ العرض عملة القوائم. حالات ترجمة التوابع الأجنبية في التجميع خارج نطاق DipIFR الحالي؛ هنا فصل المفاهيم فقط.",
          "en": "Functional currency underlies measurement; presentation currency is financial statement denomination. Foreign-subsidiary group translation excluded from current DipIFR; concepts distinguished only."
        },
        "trap": {
          "ar": "لا تخلط فرق عرض OCI بخسائر العملة على المدين أو الدائن في الوظيفية.",
          "en": "Do not confuse presentation OCI with functional receivable/payable FX loss."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الربح المعروض",
              "en": "Presented profit"
            },
            {
              "ar": "صافي الأصول المعروض",
              "en": "Presented closing net assets"
            },
            {
              "ar": "فرق الترجمة",
              "en": "Presentation translation difference"
            }
          ],
          "why": {
            "ar": "هذا فرق ترجمة عرض OCI بمبلغ خسارة 1,667 يورو، وليس خسارة معاملة في دفتر SAR. افصح عن الوظيفية وسبب العرض، وصالح فرق OCI. لا يتعلق بتجميع شركة تابعة أجنبية.",
            "en": "This is presentation-translation OCI loss EUR 1,667, not transaction loss in SAR ledger. Disclose functional currency, reason for presentation and OCI difference reconciliation. Not foreign-subsidiary consolidation."
          }
        }
      ],
      "exam": {
        "ar": "حدد نوع البند والسعر والتاريخ، واعرض الحساب والقيد أو سبب عدم القيد.",
        "en": "Identify item, rate and date; show calculation and entry or reason for no entry."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
