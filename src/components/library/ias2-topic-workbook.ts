import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IAS 2 study cases. Sources: issued IAS 2, IFRS 3, IAS 16, IAS 36 and IFRIC June 2021 agenda decision; ACCA DipIFR B6 (Dec 2026–Jun 2027). No exam model is imported. */
export const ias2Topics = [
  {
    "sheet": {
      "id": "ias2-scope-measurement",
      "title": {
        "ar": "النطاق وأساس القياس",
        "en": "Scope and measurement"
      },
      "summary": {
        "ar": "الأصل المخزني معد للبيع أو الإنتاج أو الاستهلاك في الإنتاج والخدمات. افصل الاستثناءات قبل تطبيق الأقل من التكلفة وصافي القيمة القابلة للتحقق.",
        "en": "Inventory is held for sale, in production, or materials/supplies used in production/services. Distinguish exemptions before lower of cost and NRV."
      },
      "rules": [
        {
          "title": {
            "ar": "النطاق",
            "en": "Scope"
          },
          "detail": {
            "ar": "يستثني الأدوات المالية والأصول البيولوجية والناتج الزراعي عند الحصاد ضمن IAS 41. بعد الحصاد تصبح القيمة العادلة ناقص تكاليف البيع في ذلك التاريخ تكلفة المخزون.",
            "en": "Excludes financial instruments and biological assets/agricultural produce at harvest under IAS 41. After harvest, harvest-date fair value less costs to sell becomes inventory cost."
          },
          "ref": "IAS 2:2,20"
        },
        {
          "title": {
            "ar": "استثناء القياس",
            "en": "Measurement exemption"
          },
          "detail": {
            "ar": "منتجو منتجات الزراعة والغابات والناتج الزراعي بعد الحصاد والمعادن والمنتجات المعدنية يقيسون بصافي القيمة القابلة للتحقق حيث توجد ممارسة راسخة في الصناعة؛ وفروق القياس في الربح أو الخسارة.",
            "en": "Producers of agricultural/forest products, produce after harvest, and minerals/mineral products use NRV when established industry practice exists; changes go to P/L."
          },
          "ref": "IAS 2:3(a),4"
        },
        {
          "title": {
            "ar": "الوسطاء المتاجرون",
            "en": "Commodity broker-traders"
          },
          "detail": {
            "ar": "يجوز للوسيط المتاجر في السلع الذي يقيس المخزون بالقيمة العادلة ناقص تكاليف البيع الاستمرار في هذا الأساس؛ فروق القيمة في الربح أو الخسارة. الاستثناء من القياس فقط.",
            "en": "Commodity broker-traders measuring inventory at fair value less costs to sell retain that measurement; changes go to P/L. Exemption is from measurement only."
          },
          "ref": "IAS 2:3(b),5"
        },
        {
          "title": {
            "ar": "القاعدة العامة",
            "en": "General rule"
          },
          "detail": {
            "ar": "الأقل من التكلفة وصافي القيمة القابلة للتحقق للمخزون العادي؛ لا تخلط صافي القيمة الخاصة بالمنشأة بالقيمة العادلة السوقية.",
            "en": "Lower of cost and NRV for ordinary inventories; entity-specific NRV is not market fair value."
          },
          "ref": "IAS 2:6–9"
        }
      ],
      "flow": [
        {
          "ar": "حدد طبيعة المخزون والمنشأة.",
          "en": "Identify inventory and entity type."
        },
        {
          "ar": "اختبر استثناءات النطاق والقياس.",
          "en": "Check scope/measurement exemptions."
        },
        {
          "ar": "اعرض الأساس والفرق في مكانه.",
          "en": "Show measurement basis and where changes go."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مخزون عادي",
            "en": "Ordinary inventory"
          },
          "treatment": {
            "ar": "الأقل من التكلفة وNRV.",
            "en": "Lower of cost and NRV."
          },
          "ref": "IAS 2:9"
        },
        {
          "item": {
            "ar": "وسيط سلع مؤهل",
            "en": "Qualifying broker-trader"
          },
          "treatment": {
            "ar": "FV ناقص تكاليف البيع إذا كان هذا أساس قياسه.",
            "en": "FV less costs to sell if that is its measurement basis."
          },
          "ref": "IAS 2:3(b)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "وسطاء ومعادن ومخزون عادي",
            "en": "Broker, mineral producer and ordinary stock"
          },
          "prompt": {
            "ar": "ثلاث منشآت مستقلة: وسيط سلع مؤهل يقيس مخزونه بالقيمة العادلة ناقص تكاليف البيع، رصيده 90,000 وقيمته العادلة 104,000 وتكاليف البيع 4,000. منتج معادن يقيس بـNRV وفق ممارسة راسخة، الرصيد 60,000 وNRV 64,000. متجر عادي تكلفته 50,000 وNRV 55,000. كل الأرقام ريال؛ سجل تعديلات القياس فقط في الدفاتر المستقلة.",
            "en": "Three independent entities: qualifying commodity broker-trader using FV less costs to sell, balance 90,000, fair value 104,000, costs to sell 4,000. Mineral producer using established-industry NRV, carrying amount 60,000, NRV 64,000. Ordinary shop cost 50,000 and NRV 55,000. All SAR; post measurement adjustments only in separate entity books."
          },
          "calculation": [
            {
              "math": "104,000 − 4,000 − 90,000 = 10,000 gain"
            },
            {
              "math": "64,000 − 60,000 = 4,000 gain"
            },
            {
              "math": "min(50,000, 55,000) = 50,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "الوسيط: المخزون",
                "en": "Broker: inventory"
              },
              "debit": 10000,
              "credit": 0
            },
            {
              "account": {
                "ar": "الوسيط: مكسب قياس",
                "en": "Broker: measurement gain (P/L)"
              },
              "debit": 0,
              "credit": 10000
            },
            {
              "account": {
                "ar": "المنتج: المخزون",
                "en": "Producer: inventory"
              },
              "debit": 4000,
              "credit": 0
            },
            {
              "account": {
                "ar": "المنتج: مكسب قياس",
                "en": "Producer: measurement gain (P/L)"
              },
              "debit": 0,
              "credit": 4000
            }
          ],
          "ref": "IAS 2:3–9"
        }
      ],
      "takeaways": [
        {
          "ar": "الناتج الزراعي بعد الحصاد يدخل IAS 2؛ قياس الحصاد IAS 41.",
          "en": "Produce after harvest enters IAS 2; harvest measurement is IAS 41."
        },
        {
          "ar": "فرق أساس NRV عن FV.",
          "en": "Distinguish NRV and FV."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "النطاق يحدد القياس الصحيح قبل الحساب.",
          "en": "Scope determines the correct measurement before arithmetic."
        },
        "trap": {
          "ar": "لا تعمم استثناء الوسطاء أو المنتجين.",
          "en": "Do not generalise broker/producer exceptions."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الوسيط",
              "en": "Broker"
            },
            {
              "ar": "المنتج",
              "en": "Producer"
            },
            {
              "ar": "المتجر",
              "en": "Shop"
            }
          ],
          "why": {
            "ar": "لا مكسب للمتجر على مخزون عادي لمجرد ارتفاع NRV؛ الاستثناءان محددان وليسا اختيار سياسة لأي متجر.",
            "en": "No gain for ordinary shop merely because NRV rises; exceptions are specific, not a policy choice for any retailer."
          }
        }
      ],
      "exam": {
        "ar": "حدد نوع المنشأة، القياس، الفرق والقيد.",
        "en": "Identify entity, measurement, difference and journal."
      }
    }
  },
  {
    "sheet": {
      "id": "ias2-purchase-cost",
      "title": {
        "ar": "تكلفة الشراء والتكاليف المستبعدة",
        "en": "Purchase cost and exclusions"
      },
      "summary": {
        "ar": "تضم التكلفة صافي الشراء والتكاليف اللازمة للموقع والحالة الحاليين، لا كل مصروف مرتبط بالمخزون.",
        "en": "Cost comprises net purchase and costs to present location/condition, not every inventory-related expense."
      },
      "rules": [
        {
          "title": {
            "ar": "تكلفة الشراء",
            "en": "Purchase cost"
          },
          "detail": {
            "ar": "سعر الشراء ناقص الخصومات والمردودات والحسومات، زائد رسوم الاستيراد والضرائب غير القابلة للاسترداد والنقل والمناولة المباشرة. الضريبة القابلة للاسترداد أصل مستقل.",
            "en": "Purchase price net of trade discounts, rebates and similar items plus import duties, non-recoverable taxes, transport and direct handling. Recoverable tax is separate."
          },
          "ref": "IAS 2:11"
        },
        {
          "title": {
            "ar": "استبعادات",
            "en": "Exclusions"
          },
          "detail": {
            "ar": "استبعد الهدر غير العادي، التخزين إلا إذا كان ضروريًا قبل مرحلة إنتاج أخرى، الإدارة غير المساهمة في الموقع والحالة، ومصاريف البيع. عنصر التمويل في شراء مؤجل مصروف فائدة، وIAS 23 لحالات محدودة مستوفية شروط الرسملة.",
            "en": "Exclude abnormal waste, storage unless necessary before a further production stage, non-contributing administration and selling costs. Financing element in deferred purchase is interest expense; IAS 23 in limited qualifying circumstances."
          },
          "ref": "IAS 2:16–18"
        },
        {
          "title": {
            "ar": "تكاليف أخرى",
            "en": "Other costs"
          },
          "detail": {
            "ar": "أضف فقط ما يلزم لجعل المخزون في الموقع والحالة الحاليين.",
            "en": "Include only other costs necessary to bring inventory to its present location and condition."
          },
          "ref": "IAS 2:15"
        }
      ],
      "flow": [
        {
          "ar": "ابدأ بسعر الشراء الصافي.",
          "en": "Start with net purchase price."
        },
        {
          "ar": "أضف التكاليف المباشرة وغير القابلة للاسترداد.",
          "en": "Add direct and non-recoverable costs."
        },
        {
          "ar": "أخرج الضريبة المستردة والمصروفات.",
          "en": "Separate recoverable tax and expenses."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "رسوم استيراد",
            "en": "Import duty"
          },
          "treatment": {
            "ar": "تضاف إن لم تكن قابلة للاسترداد.",
            "en": "Include if non-recoverable."
          },
          "ref": "IAS 2:11"
        },
        {
          "item": {
            "ar": "نقل بيع وتسويق",
            "en": "Selling freight/marketing"
          },
          "treatment": {
            "ar": "مصروف وليس تكلفة مخزون.",
            "en": "Expense, not inventory cost."
          },
          "ref": "IAS 2:16(d)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "شراء مخزون مع خصم وضريبة",
            "en": "Purchase with discount and tax"
          },
          "prompt": {
            "ar": "شراء بضاعة نقدًا: 100,000 ريال قبل خصم تجاري 10,000؛ نقل للمتجر 8,000؛ رسوم جمركية غير مستردة 5,000؛ ضريبة غير مستردة 7,000 وضريبة أخرى مستردة 5,000؛ تسويق 3,000. كل المبالغ مدفوعة. احسب قيد التكلفة والضريبة والمصروف.",
            "en": "Cash inventory purchase: SAR 100,000 before trade discount 10,000; inbound freight 8,000; non-recoverable import duty 5,000; non-recoverable tax 7,000 and separate recoverable tax 5,000; marketing 3,000. All paid. Calculate cost, tax and expense journal."
          },
          "calculation": [
            {
              "math": "100,000 − 10,000 = 90,000"
            },
            {
              "math": "90,000 + 8,000 + 5,000 + 7,000 = 110,000"
            },
            {
              "math": "110,000 + 5,000 + 3,000 = 118,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "المخزون",
                "en": "Inventory"
              },
              "debit": 110000,
              "credit": 0
            },
            {
              "account": {
                "ar": "ضريبة قابلة للاسترداد",
                "en": "Recoverable tax"
              },
              "debit": 5000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف تسويق",
                "en": "Marketing expense"
              },
              "debit": 3000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 118000
            }
          ],
          "ref": "IAS 2:11,15–16"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تضاعف الرسوم أو الضريبة.",
          "en": "Do not double-count charges or tax."
        },
        {
          "ar": "تكاليف التمويل ليست شراء تلقائيًا.",
          "en": "Financing costs are not automatically purchase cost."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التكلفة تتبع الحالة والموقع لا الإنفاق العام.",
          "en": "Cost follows condition/location rather than spending in general."
        },
        "trap": {
          "ar": "عدم الاسترداد شرط الضريبة الداخلة.",
          "en": "Non-recoverability is key for tax in cost."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي السعر",
              "en": "Net price"
            },
            {
              "ar": "تكلفة المخزون",
              "en": "Inventory cost"
            },
            {
              "ar": "النقد",
              "en": "Cash"
            }
          ],
          "why": {
            "ar": "الخصم يخفض التكلفة؛ الضريبة المستردة أصل مستقل؛ التسويق لا يجعل المخزون في موقعه وحالته الحاليين.",
            "en": "Discount reduces cost; recoverable tax is a separate asset; marketing does not bring stock to current location/condition."
          }
        }
      ],
      "exam": {
        "ar": "صنّف كل بند قبل جمع التكلفة.",
        "en": "Classify each item before summing cost."
      }
    }
  },
  {
    "sheet": {
      "id": "ias2-conversion-capacity",
      "title": {
        "ar": "تكاليف التحويل والطاقة العادية",
        "en": "Conversion and normal capacity"
      },
      "summary": {
        "ar": "التحميل الثابت يستند إلى الطاقة العادية، بينما المتغير يتبع الاستخدام الفعلي. لا يحمل المخزون نقص الإنتاج أو الهدر غير العادي.",
        "en": "Fixed overhead allocation uses normal capacity, variable overhead actual use. Inventory does not absorb idle capacity or abnormal waste."
      },
      "rules": [
        {
          "title": {
            "ar": "تكلفة التحويل",
            "en": "Conversion cost"
          },
          "detail": {
            "ar": "العمالة المباشرة والتوزيع المنهجي للتكاليف الصناعية الثابتة والمتغيرة.",
            "en": "Direct labour and systematic allocation of fixed and variable production overhead."
          },
          "ref": "IAS 2:12"
        },
        {
          "title": {
            "ar": "الطاقة العادية",
            "en": "Normal capacity"
          },
          "detail": {
            "ar": "متوسط الإنتاج المتوقع في ظروف عادية عبر فترات مع مراعاة الصيانة المخططة، ويجوز استخدام الفعلي إذا يقاربها. عند الانخفاض لا يزيد الثابت للوحدة؛ غير المحمل مصروف.",
            "en": "Expected average production under normal circumstances across periods, allowing planned maintenance; actual may be used if it approximates normal. At low output, do not increase fixed per unit; unallocated overhead expensed."
          },
          "ref": "IAS 2:13"
        },
        {
          "title": {
            "ar": "الطاقة المرتفعة والهدر",
            "en": "High production and waste"
          },
          "detail": {
            "ar": "عند الإنتاج المرتفع غير العادي تنقص حصة الثابت للوحدة لمنع تحميل المخزون فوق التكلفة؛ الهدر غير العادي مصروف.",
            "en": "At abnormally high production, lower fixed allocation per unit so inventory does not exceed cost; abnormal waste expensed."
          },
          "ref": "IAS 2:13,16(a)"
        }
      ],
      "flow": [
        {
          "ar": "حدد الطاقة والإنتاج الفعلي.",
          "en": "Identify capacity and actual production."
        },
        {
          "ar": "احسب معدل الثابت والتكاليف الفعلية.",
          "en": "Compute fixed rate and actual costs."
        },
        {
          "ar": "افصل غير المحمل والهدر.",
          "en": "Separate unallocated overhead and waste."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إنتاج منخفض",
            "en": "Low output"
          },
          "treatment": {
            "ar": "الثابت للوحدة على الطاقة العادية.",
            "en": "Fixed overhead per unit based on normal capacity."
          },
          "ref": "IAS 2:13"
        },
        {
          "item": {
            "ar": "إنتاج مرتفع غير عادي",
            "en": "Abnormally high output"
          },
          "treatment": {
            "ar": "استخدم المعدل المخفض على الفعلي.",
            "en": "Use reduced rate over actual units."
          },
          "ref": "IAS 2:13"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "انخفاض الإنتاج والهدر",
            "en": "Low output and abnormal waste"
          },
          "prompt": {
            "ar": "طاقة عادية 1,000 وحدة، الفعلي 600 وحدة سليمة غير مباعة. ثابت 60,000 ريال، متغير فعلي 18,000، مواد وعمالة عادية 90,000، هدر غير عادي منفصل 6,000. جميعها متراكمة في حساب تكاليف الإنتاج الوسيط. وزعها.",
            "en": "Normal capacity 1,000 units, actual 600 good unsold units. Fixed SAR 60,000; actual variable 18,000; normal materials and labour 90,000; separate abnormal waste 6,000. All accumulated in production clearing. Allocate."
          },
          "calculation": [
            {
              "math": "60,000 ÷ 1,000 = 60"
            },
            {
              "math": "600 × 60 = 36,000"
            },
            {
              "math": "36,000 + 18,000 + 90,000 = 144,000"
            },
            {
              "math": "60,000 − 36,000 = 24,000"
            },
            {
              "math": "144,000 ÷ 600 = 240"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مخزون تام",
                "en": "Finished goods"
              },
              "debit": 144000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف طاقة غير مستغلة",
                "en": "Unallocated overhead expense"
              },
              "debit": 24000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف هدر غير عادي",
                "en": "Abnormal waste expense"
              },
              "debit": 6000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حساب تكاليف الإنتاج الوسيط",
                "en": "Production clearing"
              },
              "debit": 0,
              "credit": 174000
            }
          ],
          "ref": "IAS 2:12–13,16(a)"
        },
        {
          "title": {
            "ar": "إنتاج مرتفع غير عادي",
            "en": "Abnormally high output"
          },
          "prompt": {
            "ar": "طاقة عادية 1,000 وحدة والفعلي 1,200 وحدة سليمة غير مباعة بصورة غير عادية. ثابت 60,000 ريال، متغير فعلي 24,000، مواد وعمالة 120,000. التكاليف متراكمة في حساب وسيط. احسب التحميل.",
            "en": "Normal capacity 1,000 units and abnormally high output 1,200 good unsold units. Fixed SAR 60,000; actual variable 24,000; materials and labour 120,000; all in production clearing. Calculate allocation."
          },
          "calculation": [
            {
              "math": "60,000 ÷ 1,200 = 50"
            },
            {
              "math": "60,000 + 24,000 + 120,000 = 204,000"
            },
            {
              "math": "204,000 ÷ 1,200 = 170"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مخزون تام",
                "en": "Finished goods"
              },
              "debit": 204000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حساب تكاليف الإنتاج الوسيط",
                "en": "Production clearing"
              },
              "debit": 0,
              "credit": 204000
            }
          ],
          "ref": "IAS 2:12–13"
        }
      ],
      "takeaways": [
        {
          "ar": "الطاقة العادية ليست دائمًا الحد الأقصى.",
          "en": "Normal capacity is not necessarily maximum."
        },
        {
          "ar": "لا تظهر أرباحًا من تحميل أكثر من التكلفة.",
          "en": "Do not create gains from over-allocation."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يمنع التحميل المنهجي تضخيم المخزون.",
          "en": "Systematic allocation prevents inventory overstatement."
        },
        "trap": {
          "ar": "لا تقسّم الثابت على الإنتاج المنخفض الفعلي تلقائيًا.",
          "en": "Do not divide fixed overhead by actual low output automatically."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "معدل الثابت",
              "en": "Fixed rate"
            },
            {
              "ar": "الثابت المحمل",
              "en": "Fixed allocated"
            },
            {
              "ar": "المخزون",
              "en": "Inventory"
            },
            {
              "ar": "الثابت غير المحمل",
              "en": "Unallocated fixed"
            },
            {
              "ar": "التكلفة للوحدة",
              "en": "Unit cost"
            }
          ],
          "why": {
            "ar": "لا نرفع معدل الثابت لتعويض نقص الإنتاج. الهدر المنفصل وغير المحمل مصروفان.",
            "en": "Fixed unit rate is not increased to compensate low output. Separate waste and unallocated overhead are expenses."
          }
        },
        {
          "steps": [
            {
              "ar": "معدل ثابت مخفض",
              "en": "Reduced fixed rate"
            },
            {
              "ar": "إجمالي المخزون",
              "en": "Total inventory"
            },
            {
              "ar": "تكلفة الوحدة",
              "en": "Unit cost"
            }
          ],
          "why": {
            "ar": "المعدل 50 وليس 60؛ التحميل يبلغ الثابت الفعلي بالكامل ولا يتجاوزه.",
            "en": "Rate is 50, not 60; allocated overhead totals actual fixed cost, not more."
          }
        }
      ],
      "exam": {
        "ar": "اعرض المعدل والتحميل والمصروف والمصالحة.",
        "en": "Show rate, allocation, expense and reconciliation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias2-joint-byproducts",
      "title": {
        "ar": "المنتجات المشتركة والمنتج الثانوي",
        "en": "Joint and by-products"
      },
      "summary": {
        "ar": "إذا لم يمكن فصل تكلفة التحويل، وزعها بطريقة عقلانية متسقة؛ المنتج الثانوي غير الجوهري يمكن قياسه بـNRV وخصمه من تكلفة الرئيسي.",
        "en": "If conversion costs cannot be separately identified, allocate rationally and consistently; an immaterial by-product may be measured at NRV and deducted from main-product cost."
      },
      "rules": [
        {
          "title": {
            "ar": "التوزيع",
            "en": "Allocation"
          },
          "detail": {
            "ar": "عند الإنتاج المتزامن للمنتجات المشتركة، وزع تكلفة التحويل بأساس عقلاني ومتسق مثل القيم البيعية النسبية عند نقطة الانفصال أو الإتمام.",
            "en": "For simultaneous joint products, allocate conversion cost on rational consistent basis such as relative sales values at split-off or completion."
          },
          "ref": "IAS 2:14"
        },
        {
          "title": {
            "ar": "المنتج الثانوي",
            "en": "By-product"
          },
          "detail": {
            "ar": "عندما يكون غير جوهري، يمكن قياسه بصافي القيمة القابلة للتحقق وخصمها من تكلفة الرئيسي.",
            "en": "Where immaterial, measure at NRV and deduct from main-product cost."
          },
          "ref": "IAS 2:14"
        },
        {
          "title": {
            "ar": "لا ازدواج",
            "en": "Avoid duplication"
          },
          "detail": {
            "ar": "افصل التكلفة المشتركة عن التكاليف المنفصلة اللازمة بعد الانفصال، وطبق اختبار NRV حيث يلزم.",
            "en": "Separate joint cost from necessary post-split-off costs and apply NRV testing as needed."
          },
          "ref": "IAS 2:14–15,28"
        }
      ],
      "flow": [
        {
          "ar": "حدد ما إذا كان المنتج جوهريًا مستقلًا.",
          "en": "Identify whether outputs are material joint products."
        },
        {
          "ar": "اختر أساس التوزيع المناسب.",
          "en": "Choose allocation basis."
        },
        {
          "ar": "صالح مجموع التكلفة.",
          "en": "Reconcile total assigned cost."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "منتجان جوهريان",
            "en": "Two material products"
          },
          "treatment": {
            "ar": "التوزيع بالقيم النسبية مثال صالح.",
            "en": "Relative value is a valid allocation example."
          },
          "ref": "IAS 2:14"
        },
        {
          "item": {
            "ar": "ثانوي غير جوهري",
            "en": "Immaterial by-product"
          },
          "treatment": {
            "ar": "خصم NRV من تكلفة الرئيسي.",
            "en": "Deduct NRV from main-product cost."
          },
          "ref": "IAS 2:14"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "توزيع تكلفة مشتركة",
            "en": "Joint cost allocation"
          },
          "prompt": {
            "ar": "تكلفة مشتركة 90,000 ريال لمنتجين جوهريين. قيمة بيع أ عند الانفصال 100,000 وب 50,000؛ لا تكاليف بيع أو إتمام، وكل المخزون غير مباع. حساب الإنتاج الوسيط يحمل التكلفة. وزع حسب القيمة النسبية.",
            "en": "Joint cost SAR 90,000 for two material products. A sales value at split-off 100,000 and B 50,000; no selling/completion costs and all unsold. Production clearing contains the cost. Allocate using relative value."
          },
          "calculation": [
            {
              "math": "100,000 + 50,000 = 150,000"
            },
            {
              "math": "90,000 × 100,000 ÷ 150,000 = 60,000"
            },
            {
              "math": "90,000 × 50,000 ÷ 150,000 = 30,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مخزون أ",
                "en": "Inventory A"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخزون ب",
                "en": "Inventory B"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حساب الإنتاج الوسيط",
                "en": "Production clearing"
              },
              "debit": 0,
              "credit": 90000
            }
          ],
          "ref": "IAS 2:14"
        },
        {
          "title": {
            "ar": "منتج ثانوي غير جوهري",
            "en": "Immaterial by-product"
          },
          "prompt": {
            "ar": "تكلفة مشتركة 80,000 ريال، المنتج الثانوي غير جوهري. سعر بيعه 6,000 وتكلفة بيعه اللازمة 1,000، لا إتمام. الرئيسي NRV أعلى من تكلفته المعدلة. المخزون غير مباع والتكاليف في حساب وسيط.",
            "en": "Joint cost SAR 80,000, immaterial by-product; selling price 6,000 and necessary selling cost 1,000, no completion. Main product NRV exceeds adjusted cost. Unsold stock and costs in clearing."
          },
          "calculation": [
            {
              "math": "6,000 − 1,000 = 5,000"
            },
            {
              "math": "80,000 − 5,000 = 75,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "المخزون الرئيسي",
                "en": "Main inventory"
              },
              "debit": 75000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخزون المنتج الثانوي",
                "en": "By-product inventory"
              },
              "debit": 5000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حساب الإنتاج الوسيط",
                "en": "Production clearing"
              },
              "debit": 0,
              "credit": 80000
            }
          ],
          "ref": "IAS 2:14"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تحمل مبيعات مستقبلية كإيراد قبل البيع.",
          "en": "Do not recognise future sales prematurely."
        },
        {
          "ar": "استخدم أساسًا ثابتًا.",
          "en": "Use consistent basis."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التوزيع لا يخلق تكاليف إضافية.",
          "en": "Allocation does not create additional costs."
        },
        "trap": {
          "ar": "المنتج الثانوي غير الجوهري يختلف عن شريك جوهري.",
          "en": "Immaterial by-product differs from material joint product."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المقام",
              "en": "Total value"
            },
            {
              "ar": "أ",
              "en": "A"
            },
            {
              "ar": "ب",
              "en": "B"
            }
          ],
          "why": {
            "ar": "القيم البيعية النسبية أساس عقلاني متسق، ومجموع المخصص 90,000.",
            "en": "Relative sales value is a rational consistent basis and assigned cost totals 90,000."
          }
        },
        {
          "steps": [
            {
              "ar": "NRV الثانوي",
              "en": "By-product NRV"
            },
            {
              "ar": "تكلفة الرئيسي",
              "en": "Main product cost"
            }
          ],
          "why": {
            "ar": "تخصم قيمة الثانوي غير الجوهري من الرئيسي ولا تسجل مبيعات لم تحدث.",
            "en": "Deduct immaterial by-product NRV from main cost; no sale has occurred."
          }
        }
      ],
      "exam": {
        "ar": "SHOW التوزيع والمجموع والقيد.",
        "en": "SHOW allocation, total and journal."
      }
    }
  },
  {
    "sheet": {
      "id": "ias2-cost-formulas",
      "title": {
        "ar": "طرق تحديد التكلفة",
        "en": "Cost assignment formulas"
      },
      "summary": {
        "ar": "التحديد المحدد لغير القابل للتبادل أو المشاريع المعينة؛ وللقابل للتبادل FIFO أو المتوسط المرجح.",
        "en": "Specific identification for non-interchangeable items or specific projects; FIFO or weighted average for interchangeable items."
      },
      "rules": [
        {
          "title": {
            "ar": "التحديد المحدد",
            "en": "Specific identification"
          },
          "detail": {
            "ar": "تتبع التكلفة الفعلية للوحدات غير القابلة للتبادل والمخصصة لمشاريع محددة. ليس وسيلة لاختيار الربح في السلع المتجانسة.",
            "en": "Trace actual cost of non-interchangeable items and segregated specific projects. Not a profit-selection device for interchangeable goods."
          },
          "ref": "IAS 2:23–24"
        },
        {
          "title": {
            "ar": "FIFO والمتوسط",
            "en": "FIFO and weighted average"
          },
          "detail": {
            "ar": "FIFO يفترض خروج الأقدم أولًا ويترك الأحدث. المتوسط المرجح يحسب متوسط التكلفة لكل وحدة دوريًا أو عند كل شحنة، حسب الظروف.",
            "en": "FIFO assumes earliest costs leave first, leaving recent costs. Weighted average calculated periodically or on each receipt according to circumstances."
          },
          "ref": "IAS 2:25–27"
        },
        {
          "title": {
            "ar": "الاتساق",
            "en": "Consistency"
          },
          "detail": {
            "ar": "استخدم نفس الصيغة للمخزون ذي الطبيعة والاستخدام المتشابهين، وقد تبرر الطبيعة أو الاستخدام المختلف صيغة مختلفة؛ الموقع الجغرافي وحده لا يكفي. LIFO غير مسموح.",
            "en": "Use same formula for similar nature/use; different nature/use may justify different formula. Geography alone insufficient. LIFO not permitted."
          },
          "ref": "IAS 2:25–26"
        }
      ],
      "flow": [
        {
          "ar": "حدد قابلية التبادل.",
          "en": "Identify interchangeability."
        },
        {
          "ar": "حسب الوحدات وتكاليفها.",
          "en": "Compute units and costs."
        },
        {
          "ar": "صالح تكلفة المبيعات والرصيد.",
          "en": "Reconcile cost of sales and closing balance."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "FIFO",
            "en": "FIFO"
          },
          "treatment": {
            "ar": "الأقدم يخرج أولًا.",
            "en": "Oldest costs issued first."
          },
          "ref": "IAS 2:27"
        },
        {
          "item": {
            "ar": "متوسط مرجح",
            "en": "Weighted average"
          },
          "treatment": {
            "ar": "توزيع متوسط مناسب.",
            "en": "Apply appropriate weighted average."
          },
          "ref": "IAS 2:27"
        },
        {
          "item": {
            "ar": "قطع مخصصة",
            "en": "Specific items"
          },
          "treatment": {
            "ar": "التكلفة المحددة.",
            "en": "Identified actual cost."
          },
          "ref": "IAS 2:23"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "FIFO مقابل المتوسط وقطعة مخصصة",
            "en": "FIFO vs average and specific item"
          },
          "prompt": {
            "ar": "حالة: اشتريت 100 وحدة متجانسة بـ10 ريالات للوحدة ثم 100 بـ14. بعت 120 وحدة بعد الشراء. احسب FIFO والمتوسط الدوري وقارن؛ المنشأة تستخدم FIFO فعليًا، سجل تكلفة المبيعات فقط. حالة مستقلة: قطعتان مخصصتان غير قابلتين للتبادل تكلفتهما 7,000 و9,000 ريال، بيعت الثانية. سجل التكلفة المحددة فقط. لا انخفاض NRV.",
            "en": "Case: buy 100 interchangeable units at SAR 10 then 100 at SAR 14; sell 120 after purchases. Compute FIFO and periodic weighted average; actual policy FIFO, journal cost of sales only. Independent case: two customised non-interchangeable items cost SAR 7,000 and 9,000, second sold. Journal specific cost only. No NRV write-down."
          },
          "calculation": [
            {
              "math": "100 × 10 + 100 × 14 = 2,400"
            },
            {
              "math": "100 × 10 + 20 × 14 = 1,280"
            },
            {
              "math": "80 × 14 = 1,120"
            },
            {
              "math": "2,400 ÷ 200 = 12"
            },
            {
              "math": "120 × 12 = 1,440"
            },
            {
              "math": "80 × 12 = 960"
            },
            {
              "math": "9,000; residual stock = 7,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "حالة FIFO: تكلفة مبيعات",
                "en": "FIFO case: cost of sales"
              },
              "debit": 1280,
              "credit": 0
            },
            {
              "account": {
                "ar": "حالة FIFO: مخزون",
                "en": "FIFO case: inventory"
              },
              "debit": 0,
              "credit": 1280
            },
            {
              "account": {
                "ar": "حالة مستقلة: تكلفة مبيعات",
                "en": "Independent specific case: cost of sales"
              },
              "debit": 9000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حالة مستقلة: مخزون",
                "en": "Independent specific case: inventory"
              },
              "debit": 0,
              "credit": 9000
            }
          ],
          "ref": "IAS 2:23–27,34"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تسجل بديلين للمعاملة نفسها.",
          "en": "Do not post two alternatives for same event."
        },
        {
          "ar": "LIFO غير مقبول.",
          "en": "LIFO not permitted."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الصيغة توزع تكلفة حقيقية بين المباع والمتبقي.",
          "en": "Formula allocates actual costs between sold and remaining."
        },
        "trap": {
          "ar": "لا تغيّر الصيغة حسب الربح المطلوب.",
          "en": "Do not select formula based on desired profit."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إجمالي التكلفة",
              "en": "Total cost"
            },
            {
              "ar": "FIFO تكلفة المبيعات",
              "en": "FIFO cost of sales"
            },
            {
              "ar": "FIFO الختامي",
              "en": "FIFO closing"
            },
            {
              "ar": "المتوسط للوحدة",
              "en": "Weighted average"
            },
            {
              "ar": "متوسط تكلفة المبيعات",
              "en": "Average cost of sales"
            },
            {
              "ar": "متوسط الختامي",
              "en": "Average closing"
            },
            {
              "ar": "التحديد المحدد للثانية",
              "en": "Specific cost of second item"
            }
          ],
          "why": {
            "ar": "المتوسط بديل مقارن لا قيد إضافي فوق FIFO. القطعة المخصصة تتبع تكلفتها الفعلية. تصالح 2,400 في كلا البديلين.",
            "en": "Average is comparison, not a second journal over FIFO. Custom item follows actual identified cost. Both methods reconcile 2,400."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الكمية المتاحة والمباعة والمتبقية والتكلفة.",
        "en": "SHOW available, sold, closing quantities and cost."
      }
    }
  },
  {
    "sheet": {
      "id": "ias2-nrv-item",
      "title": {
        "ar": "صافي القيمة القابلة للتحقق لكل بند",
        "en": "Item-by-item NRV"
      },
      "summary": {
        "ar": "NRV سعر البيع المتوقع في النشاط العادي ناقص تكاليف الإتمام والتكاليف اللازمة للبيع؛ لا تقتصر الأخيرة تلقائيًا على التكاليف الإضافية.",
        "en": "NRV is ordinary-course estimated sale price less completion and costs necessary to sell; the latter are not automatically limited to incremental costs."
      },
      "rules": [
        {
          "title": {
            "ar": "التقدير",
            "en": "Estimation"
          },
          "detail": {
            "ar": "استخدم أفضل أدلة متاحة، بما في ذلك الأحداث اللاحقة التي تؤكد ظروف تاريخ التقرير، والغرض من الاحتفاظ. عقود البيع الثابتة للكميات المشمولة، وأسعار البيع العامة للفائض.",
            "en": "Use best available evidence including subsequent events confirming conditions at reporting date and purpose held. Firm contract prices for contracted quantities; general selling prices for excess."
          },
          "ref": "IAS 2:30–31"
        },
        {
          "title": {
            "ar": "لكل بند",
            "en": "Item-level"
          },
          "detail": {
            "ar": "الخفض عادة لكل بند. يجوز التجميع للبنود المتشابهة أو المرتبطة التي لها أغراض واستخدام نهائي وسوق مرتبط ولا يمكن تقييمها منفصلة عمليًا. ليس على مستوى جميع المنتجات أو قطاع كامل.",
            "en": "Write down usually item by item. Group similar or related items with similar purposes/end uses and markets that cannot practicably be evaluated separately; not entire product classes or segment."
          },
          "ref": "IAS 2:29"
        },
        {
          "title": {
            "ar": "تكاليف البيع اللازمة",
            "en": "Costs necessary to make sale"
          },
          "detail": {
            "ar": "حدد ما يجب أن تتحمله المنشأة لإتمام البيع بطبيعة المخزون وظروفه، ولو لم تكن إضافية لكل بيع حسب قرار IFRIC يونيو 2021. بخلاف تكاليف الاستبعاد في IAS 36 المباشرة الإضافية.",
            "en": "Identify costs entity must incur to make the sale considering inventory nature/circumstances, even if not incremental per sale, per June 2021 IFRIC agenda decision. Contrast IAS 36 incremental direct disposal costs."
          },
          "ref": "IAS 2:6,28; IAS 36:6,28"
        }
      ],
      "flow": [
        {
          "ar": "حدد سعر البيع وتكاليف الإتمام والبيع اللازمة.",
          "en": "Identify selling price, completion and necessary sale costs."
        },
        {
          "ar": "قارن التكلفة وNRV لكل بند.",
          "en": "Compare cost and NRV by item."
        },
        {
          "ar": "سجل الخفض دون مقاصة فائض بند بآخر.",
          "en": "Post write-down without offsetting gains from other items."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "NRV",
            "en": "NRV"
          },
          "treatment": {
            "ar": "قيمة خاصة بالمنشأة مبنية على البيع والإتمام.",
            "en": "Entity-specific sale/completion measure."
          },
          "ref": "IAS 2:6–7"
        },
        {
          "item": {
            "ar": "FVLCD IAS 36",
            "en": "FVLCD IAS 36"
          },
          "treatment": {
            "ar": "قيمة سوقية وتكاليف استبعاد مباشرة إضافية.",
            "en": "Market value and direct incremental disposal costs."
          },
          "ref": "IAS 36:6,28"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "لا مقاصة بين مخزونين",
            "en": "No offset between two items"
          },
          "prompt": {
            "ar": "مخزون أ تكلفته 80,000 ريال، سعر البيع 90,000، إتمام 5,000، عمولة إضافية 2,000، وحصة 8,000 من خدمات بيع لازمة فعلًا غير إضافية لكل صفقة. لا تعويض مزدوج. ب تكلفته 90,000 وNRV 95,000. البندان مختلفان ويمكن تقييمهما منفصلين. احسب القيمة والقيد.",
            "en": "Inventory A cost SAR 80,000; sale price 90,000; completion 5,000; incremental commission 2,000 and 8,000 allocated genuinely necessary non-incremental selling services. No double count. B cost 90,000, NRV 95,000. Distinct items separately evaluable. Calculate value and entry."
          },
          "calculation": [
            {
              "math": "90,000 − 5,000 − 2,000 − 8,000 = 75,000"
            },
            {
              "math": "80,000 − 75,000 = 5,000"
            },
            {
              "math": "min(90,000, 95,000) = 90,000"
            },
            {
              "math": "75,000 + 90,000 = 165,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف خفض المخزون",
                "en": "Inventory write-down expense"
              },
              "debit": 5000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص خفض المخزون",
                "en": "Inventory write-down allowance"
              },
              "debit": 0,
              "credit": 5000
            }
          ],
          "ref": "IAS 2:6,28–29,34"
        }
      ],
      "takeaways": [
        {
          "ar": "NRV ليس قيمة عادلة.",
          "en": "NRV is not fair value."
        },
        {
          "ar": "خسارة بند لا تستتر بمكسب بند آخر.",
          "en": "A loss cannot hide behind another item gain."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الهدف ألا يحمل المخزون بأعلى من ما يتوقع استرداده من بيعه.",
          "en": "Goal is not to carry inventories above expected sale recovery."
        },
        "trap": {
          "ar": "لا تستبعد التكلفة غير الإضافية رغم كونها لازمة للبيع.",
          "en": "Do not exclude non-incremental but necessary selling cost."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "NRV أ",
              "en": "A NRV"
            },
            {
              "ar": "هبوط أ",
              "en": "A write-down"
            },
            {
              "ar": "ب",
              "en": "B balance"
            },
            {
              "ar": "الرصيد",
              "en": "Total closing"
            }
          ],
          "why": {
            "ar": "خدمات البيع اللازمة تدخل NRV حتى لو لم تكن إضافية لكل صفقة. لا نلغي خسارة أ بمكسب غير مثبت في ب. مجموع تكلفة البندين 170,000 لا يبقى رغم تساوي إجمالي NRV معه.",
            "en": "Necessary selling services enter NRV even if non-incremental per sale. Do not offset A's loss with B's unrecognised gain. Combined cost 170,000 does not remain even though total NRV equals it."
          }
        }
      ],
      "exam": {
        "ar": "SHOW لكل بند cost وNRV والأقل والفرق.",
        "en": "SHOW each item cost, NRV, lower amount and difference."
      }
    }
  },
  {
    "sheet": {
      "id": "ias2-materials-reversal",
      "title": {
        "ar": "المواد الخام وعكس الخفض",
        "en": "Materials and reversal"
      },
      "summary": {
        "ar": "لا تخفض المواد المخصصة لإنتاج مخزون سيباع بتكلفته أو أعلى؛ وإذا دل انخفاض السعر على تجاوز تكلفة المنتج النهائي NRV، اخفض المواد إلى NRV وقد يكون سعر الاستبدال أفضل دليل. راجع الخفض كل فترة.",
        "en": "Do not write materials down when finished goods will sell at or above cost; if falling material price indicates finished cost exceeds NRV, write materials to NRV, which replacement cost may best estimate. Review write-down each period."
      },
      "rules": [
        {
          "title": {
            "ar": "المواد",
            "en": "Materials"
          },
          "detail": {
            "ar": "لا تخفض المواد والمستلزمات المستخدمة في الإنتاج عن التكلفة إذا كان المتوقع بيع المنتج النهائي بالتكلفة أو أعلى. عند توقع تجاوز تكلفة النهائي NRV، تخفض المواد وقد يكون سعر الاستبدال أفضل مقياس لـNRV.",
            "en": "Materials/supplies used in production are not written below cost where finished goods expected to sell at/above cost. If finished cost expected above NRV, write materials down and replacement cost may best measure NRV."
          },
          "ref": "IAS 2:32"
        },
        {
          "title": {
            "ar": "إعادة التقدير",
            "en": "Reassessment"
          },
          "detail": {
            "ar": "أعد تقدير NRV كل فترة؛ إذا زالت الظروف السابقة أو دل تغير اقتصادي واضح على ارتفاعه، اعكس الخفض بحد أقصى الخسارة الأصلية بحيث يصبح الرصيد الأقل من التكلفة وNRV الجديد.",
            "en": "Reassess NRV each period; when original circumstances cease or clear economic evidence of increased NRV exists, reverse up to original write-down so carrying amount is lower of cost and revised NRV."
          },
          "ref": "IAS 2:33"
        },
        {
          "title": {
            "ar": "موقع العكس",
            "en": "Presentation"
          },
          "detail": {
            "ar": "العكس تخفيض لمصروف المخزون في فترة العكس، لا مكسب يرفع المخزون فوق التكلفة.",
            "en": "Reversal reduces inventory expense in period of reversal; not a gain inflating inventory above cost."
          },
          "ref": "IAS 2:34"
        }
      ],
      "flow": [
        {
          "ar": "اختبر أدلة سعر المنتج النهائي.",
          "en": "Assess finished-product price evidence."
        },
        {
          "ar": "حدد NRV للمواد إذا لزم.",
          "en": "Determine material NRV if required."
        },
        {
          "ar": "راجع سقف التكلفة عند العكس.",
          "en": "Apply cost ceiling on reversal."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "منتج مربح",
            "en": "Profitable finished product"
          },
          "treatment": {
            "ar": "تبقى المواد بالتكلفة.",
            "en": "Materials remain at cost."
          },
          "ref": "IAS 2:32"
        },
        {
          "item": {
            "ar": "منتج متوقع خسارته",
            "en": "Loss-making finished product"
          },
          "treatment": {
            "ar": "قد يكون الاستبدال أفضل مقياس NRV للمواد.",
            "en": "Replacement cost may best measure materials NRV."
          },
          "ref": "IAS 2:32"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "اختبار مجموعتين من المواد",
            "en": "Two material pools"
          },
          "prompt": {
            "ar": "مواد أ تكلفتها 30,000 ريال وسعر استبدالها 24,000، المنتج المتوقع تكلفته الإجمالية 50,000 وNRV 55,000. مواد ب منفصلة تكلفتها 30,000 وسعر استبدالها 24,000، المنتج المتوقع تكلفته 50,000 وNRV 42,000؛ الانخفاض في سعر المواد مؤشر خسارة المنتج، وسعر الاستبدال أفضل دليل موثوق لـNRV المواد ب. احسب القيد.",
            "en": "Pool A materials cost SAR 30,000, replacement cost 24,000, expected finished total cost 50,000 and NRV 55,000. Separate pool B costs 30,000, replacement cost 24,000, finished total cost 50,000, NRV 42,000; materials price decline signals product loss, and replacement cost best reliable evidence of B materials NRV. Calculate journal."
          },
          "calculation": [
            {
              "math": "55,000 − 50,000 = 5,000"
            },
            {
              "math": "50,000 − 42,000 = 8,000"
            },
            {
              "math": "30,000 − 24,000 = 6,000"
            },
            {
              "math": "30,000 + 24,000 = 54,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف خفض مواد ب",
                "en": "Pool B inventory write-down expense"
              },
              "debit": 6000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص خفض مواد ب",
                "en": "Pool B allowance"
              },
              "debit": 0,
              "credit": 6000
            }
          ],
          "ref": "IAS 2:32"
        },
        {
          "title": {
            "ar": "تحسن NRV فوق التكلفة",
            "en": "NRV recovers above cost"
          },
          "prompt": {
            "ar": "مخزون عادي تكلفته الأصلية 20,000 ريال، خفض إلى 14,000 في الفترة السابقة. بقي غير مباع وتغيرت الظروف فأصبح NRV 22,000. احسب العكس وقيده.",
            "en": "Ordinary inventory original cost SAR 20,000, previously written down to 14,000. Still unsold; circumstances changed and NRV now 22,000. Compute and post reversal."
          },
          "calculation": [
            {
              "math": "min(20,000, 22,000) = 20,000"
            },
            {
              "math": "20,000 − 14,000 = 6,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مخصص خفض المخزون",
                "en": "Inventory write-down allowance"
              },
              "debit": 6000,
              "credit": 0
            },
            {
              "account": {
                "ar": "عكس خفض المخزون (تخفيض المصروف)",
                "en": "Reversal (reduction of expense)"
              },
              "debit": 0,
              "credit": 6000
            }
          ],
          "ref": "IAS 2:33–34"
        }
      ],
      "takeaways": [
        {
          "ar": "سعر الاستبدال دليل محتمل وليس قاعدة لكل مادة.",
          "en": "Replacement cost is possible evidence, not universal rule."
        },
        {
          "ar": "راجع الظروف كل فترة.",
          "en": "Review circumstances every period."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الخفض يراعي استرداد قيمة المواد في المنتج النهائي، لا مجرد سعرها اليوم.",
          "en": "Write-down considers recovery through end product, not merely current input price."
        },
        "trap": {
          "ar": "لا تتجاوز التكلفة عند العكس.",
          "en": "Never reverse above cost."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "فائض أ",
              "en": "A headroom"
            },
            {
              "ar": "عجز ب",
              "en": "B deficit"
            },
            {
              "ar": "خفض مواد ب",
              "en": "B materials write-down"
            },
            {
              "ar": "القيمة الإجمالية",
              "en": "Total materials"
            }
          ],
          "why": {
            "ar": "انخفاض سعر الاستبدال وحده لا يخفض أ؛ ب يتوقع خسارة نهائية وNRV المواد مدعوم بسعر الاستبدال. لا تساو خسارة المنتج النهائي 8,000 بخفض المواد 6,000.",
            "en": "Replacement price dip alone does not reduce A; B has loss-making end product and evidenced materials NRV. Finished product deficit 8,000 is not necessarily materials write-down 6,000."
          }
        },
        {
          "steps": [
            {
              "ar": "القيمة الجديدة",
              "en": "New balance"
            },
            {
              "ar": "العكس",
              "en": "Reversal"
            }
          ],
          "why": {
            "ar": "لا يجوز رفع المخزون إلى 22,000 لأن عكس الخسارة يقف عند التكلفة الأصلية.",
            "en": "Do not increase inventory to 22,000; reversal capped at original cost."
          }
        }
      ],
      "exam": {
        "ar": "SHOW دليل المنتج النهائي ثم تكلفة المادة وNRV والسقف.",
        "en": "SHOW finished-product evidence then material cost, NRV and ceiling."
      }
    }
  },
  {
    "sheet": {
      "id": "ias2-expense-disclosure",
      "title": {
        "ar": "مصروف المخزون والإفصاح والتجميع",
        "en": "Inventory expense, disclosure and consolidation"
      },
      "summary": {
        "ar": "عند البيع تُحمّل قيمة المخزون إلى المصروف في فترة الإيراد، أو تنقل تكلفة المخزون لأصل آخر وتستهلك على عمره وفق المعيار المناسب.",
        "en": "On sale the carrying amount is expensed in revenue period, or inventory cost becomes another asset and is consumed over its life under applicable standard."
      },
      "rules": [
        {
          "title": {
            "ar": "الاعتراف بالمصروف",
            "en": "Expense recognition"
          },
          "detail": {
            "ar": "البيع: القيمة الدفترية مصروف في نفس فترة الإيراد. الخفض والفقد مصروف عند وقوعهما؛ العكس تخفيض مصروف. المخزون المستخدم لبناء أصل ذاتي يصبح جزءًا من تكلفته وفق شروط المعيار الآخر.",
            "en": "On sale carrying amount expensed in same revenue period; write-down/loss expensed upon occurrence; reversal reduces expense. Stock incorporated into self-constructed asset becomes part of cost subject to other standard requirements."
          },
          "ref": "IAS 2:34–35"
        },
        {
          "title": {
            "ar": "الإفصاح",
            "en": "Disclosure"
          },
          "detail": {
            "ar": "السياسات وصيغة التكلفة، إجمالي القيمة الدفترية والفئات، المخزون المقاس FV ناقص تكاليف البيع، المصروف خلال الفترة، الخفض والعكس ومسبباته، والمخزون المرهون لضمان التزامات.",
            "en": "Accounting policies and cost formula, total carrying amount and classes, inventory at FV less costs to sell, period expense, write-downs, reversals and reasons, and inventories pledged as security."
          },
          "ref": "IAS 2:36–39"
        },
        {
          "title": {
            "ar": "استحواذ مجموعة",
            "en": "Group acquisition"
          },
          "detail": {
            "ar": "تثبت أصول المخزون المحددة بالقيمة العادلة عند الاستحواذ في إطار IFRS 3، ثم عند بيعها بعد الاستحواذ يدخل أثر زيادة القيمة في تكلفة المبيعات المجمعة. فرّق عن خفض NRV وعن اختبار IAS 36 (المخزون خارج نطاقه).",
            "en": "Recognise identifiable acquired inventory at acquisition-date fair value under IFRS 3, then on post-acquisition sale the fair-value uplift affects consolidated cost of sales. Distinguish from NRV write-down and IAS 36 (inventory excluded)."
          },
          "ref": "IFRS 3:18; IAS 2:34; IAS 36:2(a)"
        }
      ],
      "flow": [
        {
          "ar": "حدد البيع أو الاستخدام في أصل آخر.",
          "en": "Identify sale or own-asset use."
        },
        {
          "ar": "رحّل القيمة الدفترية وتحقق من التوقيت.",
          "en": "Transfer carrying amount at proper time."
        },
        {
          "ar": "صالح الأرصدة وافصح عن السياسة والبنود المطلوبة.",
          "en": "Reconcile balances and disclose policy/required amounts."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "البيع",
            "en": "Sale"
          },
          "treatment": {
            "ar": "تكلفة مبيعات في فترة الإيراد.",
            "en": "Cost of sales in revenue period."
          },
          "ref": "IAS 2:34"
        },
        {
          "item": {
            "ar": "استخدام ذاتي",
            "en": "Own-asset use"
          },
          "treatment": {
            "ar": "يضاف لأصل مؤهل ثم يُستهلك مستقبلًا.",
            "en": "Transfer to qualifying asset then expense over its life."
          },
          "ref": "IAS 2:35"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "بيع واستخدام في أصل ذاتي",
            "en": "Sale and own-asset use"
          },
          "prompt": {
            "ar": "مخزون تام رصيده 80,000 ريال. بيع جزء بتكلفة دفترية 30,000 نقدًا بسعر 48,000. مواد أخرى من المخزون 10,000 استُخدمت فعليًا لتشييد أصل ذاتي مؤهل IAS 16. لا خسائر أو خفض آخر ولا ضرائب. سجل البيع والمصروف والتحويل؛ لا قيد إهلاك حتى الأصل جاهز.",
            "en": "Finished inventory opening SAR 80,000. Sold part carrying 30,000 for cash 48,000. Further materials 10,000 used in self-constructing qualifying IAS 16 asset. No other losses, write-downs or taxes. Record sale, expense and transfer; no depreciation until ready."
          },
          "calculation": [
            {
              "math": "48,000 − 30,000 = 18,000"
            },
            {
              "math": "80,000 − 30,000 − 10,000 = 40,000"
            },
            {
              "math": "10,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 48000,
              "credit": 0
            },
            {
              "account": {
                "ar": "الإيراد",
                "en": "Revenue"
              },
              "debit": 0,
              "credit": 48000
            },
            {
              "account": {
                "ar": "تكلفة المبيعات",
                "en": "Cost of sales"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "المخزون",
                "en": "Inventory"
              },
              "debit": 0,
              "credit": 30000
            },
            {
              "account": {
                "ar": "أصل تحت الإنشاء",
                "en": "Asset under construction"
              },
              "debit": 10000,
              "credit": 0
            },
            {
              "account": {
                "ar": "المخزون",
                "en": "Inventory"
              },
              "debit": 0,
              "credit": 10000
            }
          ],
          "ref": "IAS 2:34–36; IAS 16:16–17"
        },
        {
          "title": {
            "ar": "زيادة قيمة مخزون عند الاستحواذ وبيع جزئي",
            "en": "Acquisition-date inventory uplift and partial sale"
          },
          "prompt": {
            "ar": "اشترت مجموعة تابعة؛ مخزونها عند الاستحواذ رصيده الدفتري 100,000 ريال وقيمته العادلة 120,000. زيادة 20,000 مثبتة بالفعل في ورقة الاستحواذ ضمن صافي الأصول المجمعة؛ لا تعيد القيد الأولي. بعد الاستحواذ بيع خارجيًا 75% من كمية المخزون المتماثل؛ التابعة أثبتت تكلفة البيع 75,000 والمخزون 25,000. لا خفض أو ضريبة. احسب تعديل تكلفة البيع والمخزون المتبقي في ورقة التجميع فقط.",
            "en": "Group acquires subsidiary; acquisition-date inventory carrying 100,000, fair value 120,000. Uplift 20,000 already recognised in acquisition worksheet net assets; do not repeat initial acquisition entry. Subsequently 75% of homogeneous stock sold externally; subsidiary posted cost of sales 75,000 and inventory 25,000. No markdown or tax. Compute additional consolidated cost of sales and closing inventory in consolidation worksheet only."
          },
          "calculation": [
            {
              "math": "120,000 − 100,000 = 20,000"
            },
            {
              "math": "20,000 × 75% = 15,000"
            },
            {
              "math": "75,000 + 15,000 = 90,000"
            },
            {
              "math": "25,000 + 20,000 × 25% = 30,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "تسوية تجميع: تكلفة المبيعات",
                "en": "Consolidation adjustment: cost of sales"
              },
              "debit": 15000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تسوية تجميع: زيادة قيمة المخزون",
                "en": "Consolidation adjustment: stock uplift"
              },
              "debit": 0,
              "credit": 15000
            }
          ],
          "ref": "IFRS 3:18; IAS 2:34"
        }
      ],
      "takeaways": [
        {
          "ar": "تكلفة المبيعات تعكس القيمة الدفترية الصحيحة عند البيع.",
          "en": "Cost of sales reflects correct carrying amount on sale."
        },
        {
          "ar": "الخفض للمخزون حسب IAS 2 وليس IAS 36.",
          "en": "Inventory write-down follows IAS 2 not IAS 36."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المصروف يتطابق مع فترة البيع أو استهلاك الأصل المؤهل.",
          "en": "Expense matches sale or consumption of qualifying asset."
        },
        "trap": {
          "ar": "لا تكرر قيد زيادة القيمة عند الاستحواذ عندما تكون مثبتة.",
          "en": "Do not repeat acquisition uplift already recognised."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "مجمل الربح",
              "en": "Gross profit"
            },
            {
              "ar": "المخزون الباقي",
              "en": "Closing inventory"
            },
            {
              "ar": "النقل للأصل",
              "en": "Transfer to asset"
            }
          ],
          "why": {
            "ar": "النقل لأصل مؤهل لا يعد تكلفة مبيعات. يبقى المخزون 40,000. الإفصاح يبين صيغة التكلفة والقيمة حسب الفئة والمصروف 30,000 وغيرها حسب الانطباق.",
            "en": "Transfer to qualifying asset is not cost of sales. Inventory remains 40,000. Disclose formula, class carrying amount and expense 30,000 plus other applicable disclosures."
          }
        },
        {
          "steps": [
            {
              "ar": "الزيادة",
              "en": "Uplift"
            },
            {
              "ar": "زيادة تكلفة المبيعات",
              "en": "Extra cost of sales"
            },
            {
              "ar": "تكلفة البيع المجمعة",
              "en": "Consolidated cost of sales"
            },
            {
              "ar": "المتبقي في المخزون المجمع",
              "en": "Consolidated inventory"
            }
          ],
          "why": {
            "ar": "زيادة القيمة العادلة عند الاستحواذ تدخل التكلفة المجمعة عند البيع الخارجي. الجزء غير المباع 5,000 يبقى في تسوية المخزون. ليست خسارة انخفاض IAS 36 ولا قيدًا جديدًا في دفاتر التابعة.",
            "en": "Acquisition-date FV uplift affects consolidated cost when sold externally. Unsold uplift 5,000 remains in inventory adjustment. Neither IAS 36 impairment nor a fresh subsidiary ledger entry."
          }
        }
      ],
      "exam": {
        "ar": "SHOW القيد المناسب والمصالحة والإفصاح أو تعديل التجميع.",
        "en": "SHOW appropriate journal, reconciliation, disclosure or consolidation adjustment."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
