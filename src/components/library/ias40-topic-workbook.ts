import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IAS 40 study cases. References: issued IAS 40, IFRS 13, IFRS 16, IAS 16, IAS 2, IAS 36, IAS 12; ACCA DipIFR B2 (Dec 2026–Jun 2027). No examination model imported. */
export const ias40Topics = [
  {
    "sheet": {
      "id": "ias40-definition-classification",
      "title": {
        "ar": "التعريف والتصنيف حسب الاستخدام",
        "en": "Definition and use-based classification"
      },
      "summary": {
        "ar": "العقار الاستثماري أرض أو مبنى أو جزء منه يحتفظ به المالك أو المستأجر كحق استخدام لتحصيل الإيجار أو زيادة رأس المال أو كليهما.",
        "en": "Investment property is land, building or part held by owner or lessee as right-of-use for rentals or capital appreciation or both."
      },
      "rules": [
        {
          "title": {
            "ar": "الغرض",
            "en": "Purpose"
          },
          "detail": {
            "ar": "الإيراد الإيجاري أو نمو القيمة يختلف عن استخدام العقار في إنتاج أو توريد السلع والخدمات أو الإدارة وعن البيع ضمن النشاط العادي.",
            "en": "Rental income/capital appreciation differs from use in production, supply or administration and from ordinary-course sale."
          },
          "ref": "IAS 40:5"
        },
        {
          "title": {
            "ar": "أمثلة مشمولة",
            "en": "Examples included"
          },
          "detail": {
            "ar": "أرض لارتفاع القيمة طويلًا أو لاستخدام مستقبلي غير محدد؛ مبنى مؤجر بعقد تشغيل أو شاغر للاحتفاظ به للتأجير؛ عقار قيد الإنشاء للاستخدام الاستثماري المستقبلي.",
            "en": "Land held for long-term appreciation or undetermined future use; building leased under operating lease or vacant held for letting; property constructed for future investment use."
          },
          "ref": "IAS 40:8"
        },
        {
          "title": {
            "ar": "أمثلة خارج النطاق",
            "en": "Examples excluded"
          },
          "detail": {
            "ar": "العقار للبيع المعتاد IAS 2، المشغول ذاتيًا IAS 16 أو IFRS 16، العقار المؤجر للغير بموجب إيجار تمويلي يخضع لمحـاسبة المؤجر IFRS 16.",
            "en": "Ordinary sale inventory IAS 2, owner-occupied IAS 16 or IFRS 16, finance-leased property to another party follows IFRS 16 lessor accounting."
          },
          "ref": "IAS 40:9"
        }
      ],
      "flow": [
        {
          "ar": "حدد الغرض الفعلي من العقار.",
          "en": "Identify actual holding purpose."
        },
        {
          "ar": "اختبر الإيجار أو نمو القيمة مقابل التشغيل والبيع.",
          "en": "Test rental/appreciation versus own use or ordinary sales."
        },
        {
          "ar": "حدد المعيار قبل القياس.",
          "en": "Identify standard before measurement."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "أرض غير محدد استخدامها",
            "en": "Undetermined land use"
          },
          "treatment": {
            "ar": "يفترض الاحتفاظ لزيادة رأس المال.",
            "en": "Treated as held for capital appreciation."
          },
          "ref": "IAS 40:8(b)"
        },
        {
          "item": {
            "ar": "عقار مطور للبيع",
            "en": "Developer inventory"
          },
          "treatment": {
            "ar": "IAS 2 وليس IAS 40.",
            "en": "IAS 2, not IAS 40."
          },
          "ref": "IAS 40:9(a)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "فرز خمسة عقارات",
            "en": "Screen five properties"
          },
          "prompt": {
            "ar": "عند تاريخ التقرير، مبنى مؤجر للغير إيجارًا تشغيليًا بقيمة دفترية 500,000 ريال، أرض غير محدد استخدامها 200,000، مقر إدارة 300,000، شقق مطورة للبيع المعتاد 450,000، ومبنى قيد الإنشاء للاستعمال الاستثماري المؤجر مستقبلًا 150,000. افرز الأرصدة القائمة دون قيد قياس جديد.",
            "en": "At reporting date, building let externally under operating lease carrying SAR 500,000; land with undetermined use 200,000; administration headquarters 300,000; apartments developed for ordinary sale 450,000; building under construction for future rental investment 150,000. Classify existing balances, no new measurement entry."
          },
          "calculation": [
            {
              "math": "500,000 + 200,000 + 150,000 = 850,000"
            },
            {
              "math": "300,000"
            },
            {
              "math": "450,000"
            }
          ],
          "journals": [],
          "ref": "IAS 40:5,8–9"
        }
      ],
      "takeaways": [
        {
          "ar": "افصل عقار الاستثمار عن مخزون المطور.",
          "en": "Distinguish investment property from developer inventory."
        },
        {
          "ar": "قيد الإنشاء قد يكون عقارًا استثماريًا.",
          "en": "Construction can be investment property."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الغرض الاقتصادي لا الشكل يحدد التصنيف.",
          "en": "Economic purpose rather than form drives classification."
        },
        "trap": {
          "ar": "لا تصنف كل أرض ومبنى ضمن IAS 16.",
          "en": "Do not place every land/building in IAS 16."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "العقار الاستثماري",
              "en": "Investment property"
            },
            {
              "ar": "العقار المشغول ذاتيًا",
              "en": "Owner-occupied"
            },
            {
              "ar": "المخزون",
              "en": "Inventory"
            }
          ],
          "why": {
            "ar": "غرض العقار يحدد المعيار؛ الشاغر أو غير محدد الاستخدام قد يدخل IAS 40، لكن البيع المعتاد والإدارة خارج نطاقه. لا إعادة قياس تلقائية من التصنيف.",
            "en": "Use determines standard; vacant/undetermined-use property may be IAS 40, but ordinary sale and administration are outside. Classification alone does not trigger remeasurement."
          }
        }
      ],
      "exam": {
        "ar": "SHOW تصنيف كل عقار ثم EXPLAIN سبب المعيار.",
        "en": "SHOW classification by property then EXPLAIN standard."
      }
    }
  },
  {
    "sheet": {
      "id": "ias40-mixed-ancillary",
      "title": {
        "ar": "العقار متعدد الاستخدام والخدمات المساندة",
        "en": "Mixed-use property and ancillary services"
      },
      "summary": {
        "ar": "إذا أمكن بيع أجزاء العقار منفصلة أو تأجيرها تمويليًا منفصلة، حاسب عنها منفصلة؛ وإلا فلا يعد العقار كله استثماريًا إلا إذا كان استخدام المالك غير جوهري.",
        "en": "If portions can be sold separately or separately finance-leased, account separately; otherwise whole property qualifies only if owner use insignificant."
      },
      "rules": [
        {
          "title": {
            "ar": "الأجزاء القابلة للفصل",
            "en": "Separable parts"
          },
          "detail": {
            "ar": "الجزء للتأجير أو ارتفاع القيمة IAS 40، والجزء المشغول ذاتيًا المعيار المناسب إذا كانا قابلين للبيع منفصلين أو التأجير التمويلي منفصلين.",
            "en": "Rental/appreciation portion IAS 40 and owner-used portion applicable standard if separately saleable or separately finance-leasable."
          },
          "ref": "IAS 40:10"
        },
        {
          "title": {
            "ar": "الأجزاء غير القابلة للفصل",
            "en": "Inseparable parts"
          },
          "detail": {
            "ar": "تصنف كلها IAS 40 فقط إذا كان الجزء المشغول ذاتيًا غير جوهري. المعيار لا يحدد نسبة آلية.",
            "en": "Classify entire property IAS 40 only if owner-used portion insignificant. No mechanical threshold prescribed."
          },
          "ref": "IAS 40:10"
        },
        {
          "title": {
            "ar": "الخدمات المساندة",
            "en": "Ancillary services"
          },
          "detail": {
            "ar": "خدمات غير جوهرية للمستأجرين مثل الأمن والصيانة لا تمنع التصنيف. إدارة فندق والخدمات الجوهرية للنزلاء تعني عادة عقارًا مشغولًا ذاتيًا. الحكم حسب الوقائع.",
            "en": "Insignificant services to occupants e.g. security/maintenance do not prevent classification. Hotel operated with significant guest services is typically owner-occupied. Apply judgement."
          },
          "ref": "IAS 40:11–14"
        }
      ],
      "flow": [
        {
          "ar": "اختبر إمكانية الفصل.",
          "en": "Assess separability."
        },
        {
          "ar": "للجزء غير القابل للفصل قيّم جوهرية استخدام المالك.",
          "en": "For inseparable property assess significance of owner use."
        },
        {
          "ar": "قيّم جوهرية الخدمات.",
          "en": "Assess significance of services."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مبنى وحداته تباع منفصلة",
            "en": "Individually saleable units"
          },
          "treatment": {
            "ar": "قسّم وفق الاستخدام.",
            "en": "Split according to use."
          },
          "ref": "IAS 40:10"
        },
        {
          "item": {
            "ar": "فندق تديره المنشأة",
            "en": "Owner-operated hotel"
          },
          "treatment": {
            "ar": "الخدمات الجوهرية تؤدي لاستخدام ذاتي.",
            "en": "Significant services make owner-occupied."
          },
          "ref": "IAS 40:12"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ثلاثة مبانٍ بخصائص مختلفة",
            "en": "Three buildings with different features"
          },
          "prompt": {
            "ar": "مبنى A بقيمة دفترية 1,000,000 ريال؛ جزء قابل للبيع مستقلًا يؤجر للغير بقيمة مخصصة 700,000 والباقي إدارة. B غير قابل للفصل قيمته 800,000، مساحة 35% تستخدمها الإدارة واستخدام جوهري حسب الوقائع. C مكتب مؤجر 600,000 وتقدم المنشأة أمنًا وصيانة غير جوهريين فقط. D فندق تديره المنشأة بخدمات نزلاء جوهرية 900,000. حدد التصنيف الحالي فقط.",
            "en": "A carries SAR 1,000,000; separately saleable let portion assigned 700,000, remainder administration. B inseparable carrying 800,000 with 35% administration space, significant on facts. C let office 600,000 with insignificant security/maintenance only. D owner-operated hotel 900,000 with substantial guest services. Classify current balances only."
          },
          "calculation": [
            {
              "math": "1,000,000 − 700,000 = 300,000"
            },
            {
              "math": "700,000 + 600,000 = 1,300,000"
            },
            {
              "math": "300,000 + 800,000 + 900,000 = 2,000,000"
            }
          ],
          "journals": [],
          "ref": "IAS 40:10–14"
        }
      ],
      "takeaways": [
        {
          "ar": "الجوهرية حكم لا نسبة ثابتة.",
          "en": "Significance is judgement, not a fixed percentage."
        },
        {
          "ar": "الإيجار مع خدمات غير جوهرية قد يبقى IAS 40.",
          "en": "Rental with insignificant services may remain IAS 40."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التصنيف يعكس مصدر العوائد الحقيقي.",
          "en": "Classification reflects real source of returns."
        },
        "trap": {
          "ar": "لا تصنف الفندق استثماريًا فقط لأنه يقبض أجر الغرف.",
          "en": "Do not classify hotel as investment merely because it charges rooms."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "A مستخدم ذاتيًا",
              "en": "A owner-occupied"
            },
            {
              "ar": "إجمالي العقار الاستثماري",
              "en": "Total investment property"
            },
            {
              "ar": "إجمالي المشغول ذاتيًا",
              "en": "Total owner-occupied"
            }
          ],
          "why": {
            "ar": "A يقسم لإمكانية البيع المنفصل. B كله مشغول ذاتيًا لأن الاستخدام جوهري لا لأن 35% حد قانوني؛ C استثماري لخدمات هامشية وD تشغيل فندقي جوهري. لا قيود قبل تحديد الحاجة لإعادة تصنيف/قياس.",
            "en": "A split because separately saleable; B all owner-occupied because significant use, not a 35% bright line; C investment due to ancillary services and D owner-operated hotel. No entry before establishing reclassification/measurement."
          }
        }
      ],
      "exam": {
        "ar": "SHOW إمكانية الفصل والخدمات ثم التصنيف والقيم.",
        "en": "SHOW separability/services then category and balances."
      }
    }
  },
  {
    "sheet": {
      "id": "ias40-intragroup-rou",
      "title": {
        "ar": "التأجير داخل المجموعة وحق الاستخدام",
        "en": "Intragroup letting and lessee right-of-use"
      },
      "summary": {
        "ar": "العقار المؤجر لمنشأة في المجموعة قد يكون استثماريًا في القوائم المنفصلة ولكنه مشغول ذاتيًا من منظور المجموعة. حق استخدام المستأجر قد يستوفي IAS 40.",
        "en": "Property let within group may qualify in separate statements but owner-occupied from group perspective. Lessee's right-of-use may qualify for IAS 40."
      },
      "rules": [
        {
          "title": {
            "ar": "منظور التقرير",
            "en": "Reporting perspective"
          },
          "detail": {
            "ar": "في القوائم المجمعة العقار المؤجر للأم أو التابعة المشغولة ذاتيًا ليس عقارًا استثماريًا. في القوائم المنفصلة للمالك قد يستوفي التعريف إذا كان محتفظًا للإيجار.",
            "en": "In consolidated statements property let to parent/subsidiary occupying it is owner-occupied. Owner's separate statements may qualify if held for rental."
          },
          "ref": "IAS 40:15"
        },
        {
          "title": {
            "ar": "المستأجر",
            "en": "Lessee"
          },
          "detail": {
            "ar": "يمكن أن يكون أصل حق الاستخدام عقارًا استثماريًا إذا استوفى التعريف؛ يقاس أولًا طبق IFRS 16. في نموذج FV يقاس حق الاستخدام نفسه بالقيمة العادلة، لا العقار المملوك للغير.",
            "en": "Lessee ROU asset can qualify if definition met; initially measured under IFRS 16. Under FV model measure ROU asset itself at FV, not property owned by another."
          },
          "ref": "IAS 40:5,29A,40A"
        },
        {
          "title": {
            "ar": "التمويل والقياس",
            "en": "Lease liability and measurement"
          },
          "detail": {
            "ar": "خصم الإيجار يبقى وفق IFRS 16؛ عند الحصول على تقييم صافي كل دفعات الإيجار يجب مراعاة إضافة خصم الإيجار المثبت للوصول لقياس أصل حق الاستخدام قبل الخصم ومنع ازدواج الخصم.",
            "en": "Lease liability remains under IFRS 16; if valuation is net of all lease payments, add recognised lease liability as required to determine gross ROU asset and avoid double counting."
          },
          "ref": "IAS 40:50(d); IFRS 16:26–28"
        }
      ],
      "flow": [
        {
          "ar": "حدد منظور منفصل أم مجموعة.",
          "en": "Determine separate or group perspective."
        },
        {
          "ar": "افحص غرض أصل حق الاستخدام.",
          "en": "Assess purpose of ROU asset."
        },
        {
          "ar": "افصل قياس الأصل عن خصم الإيجار.",
          "en": "Separate measurement of asset from lease liability."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إيجار لآخر بالمجموعة",
            "en": "Lease to group entity"
          },
          "treatment": {
            "ar": "IAS 40 منفصلًا إذا استوفى التعريف، IAS 16 مجمعًا إذا مشغول.",
            "en": "IAS 40 separately if qualified, IAS 16 consolidated if owner-occupied."
          },
          "ref": "IAS 40:15"
        },
        {
          "item": {
            "ar": "ROU للتأجير الخارجي",
            "en": "ROU for external rental"
          },
          "treatment": {
            "ar": "قد يستوفي IAS 40، مع IFRS 16 للخصم.",
            "en": "May qualify IAS 40, IFRS 16 for liability."
          },
          "ref": "IAS 40:29A,40A"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "عقار مؤجر للأم المستخدمة إداريًا",
            "en": "Property let to parent for administration"
          },
          "prompt": {
            "ar": "تابعة 100% تملك مبنى تكلفته الدفترية الحالية 600,000 ريال بنموذج تكلفة، وتؤجره للأم التي تستعمله كله مقرًا إداريًا. خلال السنة أثبتت التابعة إيراد إيجار تشغيلي 60,000 والأم مصروف إيجار 60,000 مفترضًا إعفاء IFRS 16 لإيجار مؤهل قصير الأجل في هذه الحالة (لا أصول أو خصوم إيجار أخرى). لا أرصدة غير مسددة. القيمة الدفترية 600,000 توافق قياس IAS 16 في التجميع. سجل تسوية التجميع فقط.",
            "en": "Wholly owned subsidiary owns building with current cost-model carrying amount SAR 600,000, lets to parent using all as administration headquarters. Subsidiary posted operating rental income 60,000 and parent rental expense 60,000 assuming a qualifying elected IFRS 16 short-term lease exemption (no other lease assets/liabilities). No unpaid balances. Carrying 600,000 equals IAS 16 group measurement. Journal consolidation worksheet adjustments only."
          },
          "calculation": [
            {
              "math": "60,000"
            },
            {
              "math": "600,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "تسوية: إيراد الإيجار",
                "en": "Worksheet: rental income"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تسوية: مصروف الإيجار",
                "en": "Worksheet: rental expense"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "تسوية: PPE – مبنى",
                "en": "Worksheet: PPE building"
              },
              "debit": 600000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تسوية: عقار استثماري",
                "en": "Worksheet: investment property"
              },
              "debit": 0,
              "credit": 600000
            }
          ],
          "ref": "IAS 40:15; IFRS 10:B86(c)"
        },
        {
          "title": {
            "ar": "حق استخدام بنموذج FV وتقييم صافٍ",
            "en": "FV ROU and net valuation"
          },
          "prompt": {
            "ar": "مستأجر يدفع إيجار مبنى ويستخدم كامل حقه لتأجير تشغيلي للغير؛ افترض استيفاء IAS 40 ونموذج FV. أصل ROU مثبت 300,000 ريال، وخصم الإيجار المثبت وفق IFRS 16 يساوي 240,000. تقييم السوق للحق صافٍ من كل دفعات الإيجار 100,000. لا حركات أخرى. احسب FV الإجمالي للأصل وقيد التحديث فقط؛ لا تغيير للخصم.",
            "en": "Lessee rents building and uses entire right for operating sublease to outsiders; assume IAS 40 qualifies and FV model. Recognised ROU asset 300,000, IFRS 16 recognised lease liability 240,000. Market appraisal of leasehold right net of all lease payments 100,000. No other movements. Compute gross asset FV and journal update only; no change to liability."
          },
          "calculation": [
            {
              "math": "100,000 + 240,000 = 340,000"
            },
            {
              "math": "340,000 − 300,000 = 40,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "عقار استثماري – حق استخدام",
                "en": "Investment property – ROU"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب قيمة عادلة P/L",
                "en": "FV gain (P/L)"
              },
              "debit": 0,
              "credit": 40000
            }
          ],
          "ref": "IAS 40:35,40A,50(d); IFRS 16"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تخلط دفاتر التابعة بالقوائم المجمعة.",
          "en": "Distinguish subsidiary ledger and group statements."
        },
        {
          "ar": "حق الاستخدام والخصم عنصران منفصلان.",
          "en": "ROU and lease liability are separate items."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الغرض من منظور وحدة التقرير هو الحاكم.",
          "en": "Purpose from reporting entity perspective governs."
        },
        "trap": {
          "ar": "لا تقيس الأصل صافيًا وتطرح الخصم مرة أخرى.",
          "en": "Do not measure asset net then deduct liability again."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إلغاء الإيجار",
              "en": "Rental elimination"
            },
            {
              "ar": "إعادة تصنيف العقار",
              "en": "Property reclassification"
            }
          ],
          "why": {
            "ar": "العقار استثماري في دفاتر التابعة ولكن المجموعة تستخدمه، فتزيل الإيجار الداخلي وتعيد تصنيف المبنى عند نفس القيمة المفترضة. هذه تسوية مجمعة فقط وليست قيدًا جديدًا في دفاتر الطرفين.",
            "en": "Investment property in subsidiary but occupied by group. Eliminate internal rental and reclassify at same assumed carrying amount. Consolidation only, not new entries in either ledger."
          }
        },
        {
          "steps": [
            {
              "ar": "FV حق الاستخدام الإجمالي",
              "en": "Gross ROU FV"
            },
            {
              "ar": "مكسب FV",
              "en": "FV gain"
            }
          ],
          "why": {
            "ar": "إضافة الخصم المثبت تمنع خصمه مرتين؛ يقاس حق الاستخدام لا القيمة المطلقة لمبنى المؤجر. يستمر الخصم 240,000 وفق IFRS 16 ومكسب FV في P/L.",
            "en": "Add recognised liability to avoid deducting twice; measure ROU, not full underlying owner's building value. Liability remains 240,000 under IFRS 16; FV gain in P/L."
          }
        }
      ],
      "exam": {
        "ar": "SHOW المنظور والحقوق والخصم والعقار ثم القيد.",
        "en": "SHOW perspective, rights, liability and asset, then entry."
      }
    }
  },
  {
    "sheet": {
      "id": "ias40-initial-cost",
      "title": {
        "ar": "الاعتراف الأولي والتكلفة",
        "en": "Initial recognition and cost"
      },
      "summary": {
        "ar": "العقار المملوك يثبت عند احتمال المنافع وإمكان القياس الموثوق؛ التكلفة تشمل تكاليف المعاملة المباشرة.",
        "en": "Owned property recognised when benefits probable and cost measurable reliably; initial cost includes direct transaction costs."
      },
      "rules": [
        {
          "title": {
            "ar": "التكلفة الأولية",
            "en": "Initial cost"
          },
          "detail": {
            "ar": "تتضمن سعر الشراء والتكاليف المباشرة مثل الرسوم القانونية وضريبة نقل العقار غير المستردة. تستبعد تكاليف بدء التشغيل غير اللازمة لتهيئته، وخسائر التشغيل قبل الإشغال المخطط، والهدر غير العادي.",
            "en": "Includes purchase price and directly attributable costs such as legal fees and non-refundable transfer taxes. Excludes start-up costs not necessary to ready property, pre-occupancy operating losses and abnormal waste."
          },
          "ref": "IAS 40:16,20–23"
        },
        {
          "title": {
            "ar": "الشراء المؤجل",
            "en": "Deferred payment"
          },
          "detail": {
            "ar": "إذا أجل الدفع بعد شروط الائتمان المعتادة، التكلفة معادل السعر النقدي؛ الفرق مصروف فائدة خلال فترة الائتمان ما لم تنطبق رسملة IAS 23.",
            "en": "If payment deferred beyond normal credit terms, cost is cash price equivalent; difference interest expense over credit period unless IAS 23 capitalisation applies."
          },
          "ref": "IAS 40:24; IAS 23"
        },
        {
          "title": {
            "ar": "لاحقًا",
            "en": "Subsequent cost"
          },
          "detail": {
            "ar": "النفقات اليومية للصيانة والإصلاح مصروف؛ الاستبدال يثبت إن استوفى شروط الاعتراف، ويلغى الجزء المستبدل وفق أحكام المعيار.",
            "en": "Day-to-day servicing expensed; replacement recognised when criteria met, derecognise replaced part per standard."
          },
          "ref": "IAS 40:17–19"
        }
      ],
      "flow": [
        {
          "ar": "تحقق من شروط الاعتراف.",
          "en": "Check recognition criteria."
        },
        {
          "ar": "أضف التكاليف اللازمة مباشرة.",
          "en": "Add directly attributable costs."
        },
        {
          "ar": "استبعد المصروفات اليومية والتمويل غير المؤهل.",
          "en": "Exclude routine expenses and non-qualifying financing."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "رسوم شراء قانونية",
            "en": "Legal purchase fees"
          },
          "treatment": {
            "ar": "تدخل التكلفة المباشرة.",
            "en": "Include as direct costs."
          },
          "ref": "IAS 40:21"
        },
        {
          "item": {
            "ar": "خسارة تشغيل عند الشغور",
            "en": "Vacancy operating loss"
          },
          "treatment": {
            "ar": "مصروف لا تكلفة اقتناء.",
            "en": "Expense not acquisition cost."
          },
          "ref": "IAS 40:23"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "اقتناء عقار للتأجير نقدًا",
            "en": "Cash purchase for rental"
          },
          "prompt": {
            "ar": "اشترت منشأة مبنى جاهزًا للتأجير بسعر 800,000 ريال؛ رسوم قانونية مرتبطة مباشرة 15,000، ضريبة نقل غير مستردة 25,000، حملة افتتاح وتسويق 8,000، خسارة تشغيل بسبب شغور قبل الإشغال المخطط 12,000، هدر غير عادي 5,000. كلها مدفوعة نقدًا. احسب التكلفة وسجل القيد الإجمالي.",
            "en": "Entity buys building ready to let for SAR 800,000; direct legal fees 15,000, non-recoverable transfer tax 25,000, opening/marketing campaign 8,000, operating loss during vacancy before planned occupancy 12,000, abnormal waste 5,000. All paid in cash. Compute cost and compound journal."
          },
          "calculation": [
            {
              "math": "800,000 + 15,000 + 25,000 = 840,000"
            },
            {
              "math": "8,000 + 12,000 + 5,000 = 25,000"
            },
            {
              "math": "840,000 + 25,000 = 865,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "عقار استثماري",
                "en": "Investment property"
              },
              "debit": 840000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف افتتاح وتسويق",
                "en": "Opening and marketing expense"
              },
              "debit": 8000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف تشغيل شغور",
                "en": "Vacancy operating expense"
              },
              "debit": 12000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف هدر غير عادي",
                "en": "Abnormal waste expense"
              },
              "debit": 5000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 865000
            }
          ],
          "ref": "IAS 40:20–23"
        },
        {
          "title": {
            "ar": "شراء بالدفع المؤجل",
            "en": "Deferred property payment"
          },
          "prompt": {
            "ar": "اشترت منشأة عقارًا استثماريًا جاهزًا بتاريخ بداية السنة. سعره النقدي 500,000 ريال، والمبلغ المؤجل بعد سنة 550,000، لا دفعة مقدمة ولا رسوم أخرى، معدل تمويل مناسب 10% ولا أصل مؤهل IAS 23. سجل الاعتراف ثم الفائدة والسداد نهاية السنة؛ تجاهل نموذج القياس اللاحق.",
            "en": "Entity buys ready investment property at year start. Cash-equivalent price SAR 500,000, deferred payment after one year 550,000, no upfront amount or other fees, appropriate financing rate 10%, not IAS 23 qualifying asset. Record acquisition then interest and settlement at year end; ignore subsequent property measurement."
          },
          "calculation": [
            {
              "math": "550,000 ÷ 1.10 = 500,000"
            },
            {
              "math": "500,000 × 10% = 50,000"
            },
            {
              "math": "500,000 + 50,000 = 550,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "عقار استثماري",
                "en": "Investment property"
              },
              "debit": 500000,
              "credit": 0
            },
            {
              "account": {
                "ar": "ذمة شراء مؤجلة",
                "en": "Deferred purchase payable"
              },
              "debit": 0,
              "credit": 500000
            },
            {
              "account": {
                "ar": "مصروف فائدة",
                "en": "Interest expense"
              },
              "debit": 50000,
              "credit": 0
            },
            {
              "account": {
                "ar": "ذمة شراء مؤجلة",
                "en": "Deferred purchase payable"
              },
              "debit": 0,
              "credit": 50000
            },
            {
              "account": {
                "ar": "ذمة شراء مؤجلة – سداد",
                "en": "Deferred payable settlement"
              },
              "debit": 550000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 550000
            }
          ],
          "ref": "IAS 40:24; IAS 23"
        }
      ],
      "takeaways": [
        {
          "ar": "البدء بالتكلفة في كلا النموذجين.",
          "en": "Initial cost under both subsequent models."
        },
        {
          "ar": "لا ترسمل تكلفة ائتمان غير مؤهلة.",
          "en": "Do not capitalise ineligible credit cost."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التكلفة تعكس الأصل لا التشغيل والتمويل غير المؤهل.",
          "en": "Cost reflects asset, not operation/ineligible financing."
        },
        "trap": {
          "ar": "لا تساوي سعر مؤجل طويل بالتكلفة تلقائيًا.",
          "en": "Do not equate long-deferred price to cost automatically."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "تكلفة العقار",
              "en": "Property cost"
            },
            {
              "ar": "المصروفات",
              "en": "Expenses"
            },
            {
              "ar": "النقد",
              "en": "Cash"
            }
          ],
          "why": {
            "ar": "العقار جاهز أصلًا؛ تكاليف الإيجاد المباشرة مؤهلة أما التسويق والخسائر والهدر فمصروفات. لا تعترف بالتكلفة الكاملة للنقد كأصل.",
            "en": "Property already ready; direct purchase costs qualify, marketing/loss/waste expensed. Do not capitalise all cash paid."
          }
        },
        {
          "steps": [
            {
              "ar": "التكلفة",
              "en": "Cost"
            },
            {
              "ar": "الفائدة",
              "en": "Interest"
            },
            {
              "ar": "السداد",
              "en": "Settlement"
            }
          ],
          "why": {
            "ar": "السعر النقدي 500,000 هو التكلفة؛ الفرق 50,000 تمويل لا يدخل الأصل عند عدم انطباق IAS 23. الذمة تسوى بالكامل.",
            "en": "Cash equivalent 500,000 is cost; extra 50,000 financing not part of asset where IAS 23 inapplicable. Payable fully settled."
          }
        }
      ],
      "exam": {
        "ar": "SHOW تكلفة الأصل والمصروفات والخصم إن لزم.",
        "en": "SHOW asset cost, expenses and discount where needed."
      }
    }
  },
  {
    "sheet": {
      "id": "ias40-subsequent-models",
      "title": {
        "ar": "نموذج القيمة العادلة ونموذج التكلفة",
        "en": "Fair value model and cost model"
      },
      "summary": {
        "ar": "بعد الاعتراف الأولي تتبع المنشأة سياسة FV أو التكلفة لكل العقارات الاستثمارية مع الاستثناءات المحددة؛ نموذج FV لا إهلاك وكل تغير القيمة في P/L، لا OCI.",
        "en": "After initial recognition entity chooses FV or cost model for investment properties subject to specified exceptions; FV model no depreciation and all FV changes in P/L, not OCI."
      },
      "rules": [
        {
          "title": {
            "ar": "السياسة والقياس",
            "en": "Policy and measurement"
          },
          "detail": {
            "ar": "تختار المنشأة أساسًا موحدًا مع استثناء فئات عقار تدعم خصومًا تدفع عائدًا مرتبطًا مباشرة بالقيمة العادلة أو العوائد من أصول محددة وفق شروط الفقرة 32A. الإفصاح عن FV مطلوب حتى في التكلفة إلا تعذر موثوقية الحالات الاستثنائية.",
            "en": "Choose policy consistently, subject to specified classes backing liabilities paying returns linked directly to FV/returns from specified assets under paragraph 32A. FV disclosed even under cost model, subject to exceptional reliability cases."
          },
          "ref": "IAS 40:30–32A,79(e)"
        },
        {
          "title": {
            "ar": "FV وIAS 36",
            "en": "FV and IAS 36"
          },
          "detail": {
            "ar": "يقاس العقار بالقيمة العادلة وفق IFRS 13 ويثبت المكسب أو الخسارة في P/L دون إهلاك؛ IAS 36 لا ينطبق على عقار الاستثمار المقاس FV. لا تتجاهل التغيرات السلبية.",
            "en": "Measure under IFRS 13 and recognise gains/losses in P/L without depreciation; IAS 36 does not apply to FV investment property. Do not ignore decreases."
          },
          "ref": "IAS 40:33–35; IAS 36:2(f)"
        },
        {
          "title": {
            "ar": "التكلفة والاستثناء",
            "en": "Cost and exception"
          },
          "detail": {
            "ar": "نموذج التكلفة: IAS 16 للأصول المملوكة وIFRS 16 لحق الاستخدام، مع IFRS 5 عندما تنطبق شروط المحتفظ للبيع؛ IAS 36 لانخفاض القيمة. إذا تعذر قياس FV بشكل موثوق ومستمر عند الاقتناء أو أول تصنيف في ظرف استثنائي، تطبق القواعد الخاصة؛ للعقار قيد الإنشاء التكلفة حتى تصبح FV قابلة للقياس أو اكتمال البناء أيهما أسبق، ولغيره تكلفة IAS 16 أو IFRS 16 حسب الحالة حتى الاستبعاد مع افتراض متبقٍ صفر للمملوك.",
            "en": "Cost model uses IAS 16 for owned assets, IFRS 16 for ROU and IFRS 5 where held-for-sale criteria met; IAS 36 impairment. If reliable ongoing FV exceptionally unavailable at first acquisition/classification, special rules apply: construction at cost until FV reliably measurable or completion, whichever earlier; others IAS 16 or IFRS 16 cost as relevant until disposal, nil residual assumed for owned property."
          },
          "ref": "IAS 40:53–55,56"
        }
      ],
      "flow": [
        {
          "ar": "حدد السياسة والاستثناءات.",
          "en": "Identify policy and exceptions."
        },
        {
          "ar": "FV: فرق القياس إلى P/L دون إهلاك.",
          "en": "FV: change in P/L without depreciation."
        },
        {
          "ar": "التكلفة: الإهلاك والانخفاض والإفصاح عن FV.",
          "en": "Cost: depreciation, impairment and FV disclosure."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "FV",
            "en": "Fair value"
          },
          "treatment": {
            "ar": "لا إهلاك؛ تغيرات P/L.",
            "en": "No depreciation; P/L movements."
          },
          "ref": "IAS 40:35"
        },
        {
          "item": {
            "ar": "التكلفة",
            "en": "Cost"
          },
          "treatment": {
            "ar": "إهلاك عند الانطباق وانخفاض IAS 36.",
            "en": "Depreciation where applicable and IAS 36 impairment."
          },
          "ref": "IAS 40:56"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ارتفاع ثم انخفاض القيمة العادلة",
            "en": "Increase and decrease in FV"
          },
          "prompt": {
            "ar": "عقار استثماري وفق FV رصيده أول الفترة 700,000 ريال. FV في تاريخ تقرير وسيط 760,000، وفي نهاية الفترة 730,000. إيجار خارجي نقدي مستحق ومحقق 50,000؛ لا مصروفات أخرى. سجل تغيرات FV والإيجار؛ لا إهلاك.",
            "en": "FV investment property opening SAR 700,000. FV at interim reporting date 760,000, end period 730,000. Earned external rental cash 50,000; no other expenses. Journal FV movements and rental; no depreciation."
          },
          "calculation": [
            {
              "math": "760,000 − 700,000 = 60,000"
            },
            {
              "math": "760,000 − 730,000 = 30,000"
            },
            {
              "math": "60,000 − 30,000 = 30,000"
            },
            {
              "math": "30,000 + 50,000 = 80,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "عقار استثماري",
                "en": "Investment property"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب FV",
                "en": "FV gain (P/L)"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "خسارة FV",
                "en": "FV loss (P/L)"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "عقار استثماري",
                "en": "Investment property"
              },
              "debit": 0,
              "credit": 30000
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 50000,
              "credit": 0
            },
            {
              "account": {
                "ar": "إيراد إيجار",
                "en": "Rental income"
              },
              "debit": 0,
              "credit": 50000
            }
          ],
          "ref": "IAS 40:33–35"
        },
        {
          "title": {
            "ar": "إهلاك وانخفاض في نموذج التكلفة",
            "en": "Depreciation and impairment under cost"
          },
          "prompt": {
            "ar": "مبنى استثماري مملوك وفق التكلفة دون مكوّن أرض، قيمة افتتاح 400,000 ريال، عمر متبق 10 سنوات ومتـبقٍ صفر. في نهاية السنة بعد الإهلاك المبلغ القابل للاسترداد IAS 36 يساوي 330,000 ويتكون من الأعلى بين FV ناقص تكاليف الاستبعاد 325,000 وVIU 330,000. FV قبل تكاليف الاستبعاد 340,000 للإفصاح. سجل الإهلاك والانخفاض فقط.",
            "en": "Owned cost-model investment building with no land component, opening SAR 400,000, ten-year remaining life and nil residual. Year-end recoverable amount under IAS 36 after depreciation 330,000, higher of FV less costs disposal 325,000 and VIU 330,000. FV before disposal cost 340,000 for disclosure. Journal depreciation and impairment only."
          },
          "calculation": [
            {
              "math": "400,000 ÷ 10 = 40,000"
            },
            {
              "math": "400,000 − 40,000 = 360,000"
            },
            {
              "math": "360,000 − 330,000 = 30,000"
            },
            {
              "math": "330,000 ÷ 9 ≈ 36,667"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف إهلاك",
                "en": "Depreciation expense"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع إهلاك عقار استثماري",
                "en": "Accumulated depreciation – IP"
              },
              "debit": 0,
              "credit": 40000
            },
            {
              "account": {
                "ar": "خسارة انخفاض",
                "en": "Impairment loss (P/L)"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع انخفاض العقار",
                "en": "Accumulated impairment"
              },
              "debit": 0,
              "credit": 30000
            }
          ],
          "ref": "IAS 40:56,79(e); IAS 36:59–63"
        }
      ],
      "takeaways": [
        {
          "ar": "FV لا إهلاك ولا احتياطي إعادة تقييم.",
          "en": "FV no depreciation or revaluation reserve."
        },
        {
          "ar": "راجع IAS 12 للآثار الضريبية حسب ظروف الاسترداد.",
          "en": "Consider IAS 12 tax effects based on recovery circumstances."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "السياسة تحدد طريقة انعكاس تغير القيمة في النتائج.",
          "en": "Policy determines how value changes affect results."
        },
        "trap": {
          "ar": "لا تجمع FV والإهلاك أو OCI دون سند.",
          "en": "Do not combine FV and depreciation or OCI without basis."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الزيادة الوسيطة",
              "en": "Interim increase"
            },
            {
              "ar": "الانخفاض اللاحق",
              "en": "Subsequent decrease"
            },
            {
              "ar": "صافي أثر FV",
              "en": "Net FV effect"
            },
            {
              "ar": "الأثر الكلي P/L",
              "en": "Total P/L impact"
            }
          ],
          "why": {
            "ar": "كل تغيرات FV في P/L سواء صعودًا أو هبوطًا. الإيجار إيراد مستقل ولا إهلاك إضافي. الختامي 730,000.",
            "en": "All FV changes in P/L both up and down. Rental independent; no additional depreciation. Closing 730,000."
          }
        },
        {
          "steps": [
            {
              "ar": "الإهلاك",
              "en": "Depreciation"
            },
            {
              "ar": "القيمة بعد الإهلاك",
              "en": "Post-depreciation carrying"
            },
            {
              "ar": "الانخفاض",
              "en": "Impairment"
            },
            {
              "ar": "الإهلاك السنوي بعده",
              "en": "Prospective annual depreciation"
            }
          ],
          "why": {
            "ar": "IAS 36 ينطبق على التكلفة وFV 340,000 للإفصاح وليس إعادة تقييم. القيمة الختامية 330,000 ويعاد حساب الإهلاك مستقبلًا تقريبًا 36,667.",
            "en": "IAS 36 applies to cost model; FV 340,000 disclosure only, not revaluation. Closing 330,000; prospective depreciation approximately 36,667."
          }
        }
      ],
      "exam": {
        "ar": "SHOW السياسة وقيمة الختام وأثر P/L والإفصاح.",
        "en": "SHOW policy, closing amount, P/L impact and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias40-transfers-into-fv",
      "title": {
        "ar": "التحويل إلى عقار استثماري FV",
        "en": "Transfers into fair-value investment property"
      },
      "summary": {
        "ar": "التحويل فقط عند تغير الاستخدام المثبت، ومع FV تختلف معالجة الفرق حسب مصدر العقار: IAS 16 إعادة تقييم حتى تاريخ التغير، IAS 2 وتمام الإنشاء الذاتي فرق P/L.",
        "en": "Transfer only on evidenced change of use, with FV treatment depending on origin: IAS 16 revaluation up to change date, IAS 2 and self-construction completion difference in P/L."
      },
      "rules": [
        {
          "title": {
            "ar": "دليل الاستخدام",
            "en": "Evidence of use"
          },
          "detail": {
            "ar": "لا يكفي تغير نية الإدارة وحدها؛ يلزم تحقق أو انتفاء تعريف العقار الاستثماري مع دليل تغير الاستخدام. انتهاء الإشغال الذاتي أو بدء إيجار تشغيلي للغير من أمثلة الأدلة، وليس قائمة حصرية.",
            "en": "Management intention alone insufficient; definition must become met/not met with evidence of change. End of owner occupation or inception of operating lease to another are examples, not exhaustive."
          },
          "ref": "IAS 40:57"
        },
        {
          "title": {
            "ar": "من المشغول ذاتيًا",
            "en": "From owner-occupied"
          },
          "detail": {
            "ar": "طبق IAS 16 أو IFRS 16 حتى تاريخ التغير (بما في ذلك الإهلاك والانخفاض)، وعالج الفرق بين الدفترية وFV وقت التغير وفق منطق إعادة التقييم IAS 16: زيادة OCI إلا عكس خسارة سابقة P/L ضمن السقف؛ نقصان P/L إلا رصيد فائض الأصل.",
            "en": "Apply IAS 16 or IFRS 16 until change (including depreciation/impairment), treat carrying-to-FV difference like IAS 16 revaluation: increase OCI except reversal of previous P/L loss subject to cap; decrease P/L except existing same-asset surplus."
          },
          "ref": "IAS 40:61–62"
        },
        {
          "title": {
            "ar": "من المخزون والإنشاء",
            "en": "From inventory and construction"
          },
          "detail": {
            "ar": "من المخزون إلى FV: الفرق بين FV والدفترية عند التحويل P/L. عند اكتمال عقار استثماري مشيد ذاتيًا يقاس FV، الفرق عن الدفترية السابقة P/L؛ العقار قيد الإنشاء للاستخدام الاستثماري أصلًا ضمن IAS 40 ولا يعني اكتماله تغيير استخدام تلقائيًا.",
            "en": "Inventory to FV: difference at transfer in P/L. At completion of self-constructed FV investment property, difference against previous carrying amount in P/L; future-investment construction already IAS 40 and completion does not itself imply use change."
          },
          "ref": "IAS 40:8(e),63–65"
        }
      ],
      "flow": [
        {
          "ar": "أثبت تغير الاستخدام أو اكتمال قياس الإنشاء.",
          "en": "Establish use-change evidence or construction measurement event."
        },
        {
          "ar": "حدد المعيار حتى تاريخ التغير.",
          "en": "Identify applicable standard until change date."
        },
        {
          "ar": "وزع الفرق حسب منشأ العقار.",
          "en": "Allocate difference by property's origin."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "IAS 16 → IAS 40 FV",
            "en": "IAS 16 → IAS 40 FV"
          },
          "treatment": {
            "ar": "منطق إعادة التقييم في تاريخ التغير.",
            "en": "Revaluation logic at change date."
          },
          "ref": "IAS 40:61–62"
        },
        {
          "item": {
            "ar": "IAS 2 → IAS 40 FV",
            "en": "IAS 2 → IAS 40 FV"
          },
          "treatment": {
            "ar": "الفرق P/L.",
            "en": "Difference in P/L."
          },
          "ref": "IAS 40:63"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "نهاية الإشغال الذاتي وزيادة مع عكس خسارة سابقة",
            "en": "End owner occupation and reversal of prior loss"
          },
          "prompt": {
            "ar": "أوقفت المنشأة إشغال مبنى ذاتيًا وبدأت تأجيره للغير بعقد تشغيلي مثبت. القيمة الدفترية بعد إهلاك تاريخ التغير 500,000 ريال وFV 590,000؛ سبق إثبات انخفاض في P/L، ومقدار العكس المؤهل المحسوب حتى القيمة التي كانت ستوجد بعد الإهلاك دون ذلك الانخفاض 30,000. لا فائض قائم. ستطبق FV IAS 40؛ لا ضرائب. سجل التحويل.",
            "en": "Entity ends owner occupation and starts evidenced external operating lease. Carrying amount after depreciation to change date SAR 500,000, FV 590,000; prior P/L impairment, eligible reversal computed up to depreciated no-loss carrying amount 30,000; no existing surplus. IAS 40 FV model to apply; ignore tax. Journal transfer."
          },
          "calculation": [
            {
              "math": "590,000 − 500,000 = 90,000"
            },
            {
              "math": "min(90,000, 30,000) = 30,000"
            },
            {
              "math": "90,000 − 30,000 = 60,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "عقار استثماري FV",
                "en": "FV investment property"
              },
              "debit": 590000,
              "credit": 0
            },
            {
              "account": {
                "ar": "PPE – المبنى صافيًا",
                "en": "PPE building (net)"
              },
              "debit": 0,
              "credit": 500000
            },
            {
              "account": {
                "ar": "عكس خسارة سابقة P/L",
                "en": "Prior loss reversal (P/L)"
              },
              "debit": 0,
              "credit": 30000
            },
            {
              "account": {
                "ar": "زيادة إعادة تقييم OCI",
                "en": "Revaluation increase (OCI)"
              },
              "debit": 0,
              "credit": 60000
            }
          ],
          "ref": "IAS 40:61–62; IAS 16:39"
        },
        {
          "title": {
            "ar": "تحويل مخزون إلى تأجير استثماري",
            "en": "Transfer inventory to investment letting"
          },
          "prompt": {
            "ar": "مطور يحتفظ بوحدة للبيع المعتاد بقيمة دفترية IAS 2 تبلغ 420,000 ريال. توقف تسويقها للبيع وبدأ إيجار خارجي تشغيلي طويل مثبت، وتغير الاستخدام بالفعل للاحتفاظ للإيجار لا بيع اعتيادي. FV عند التغير 480,000؛ سياسة FV IAS 40. سجل التحويل فقط.",
            "en": "Developer held unit for ordinary sale with IAS 2 carrying SAR 420,000. Stops marketing for sale and starts evidenced long-term external operating lease; actual use changed to rental holding, not ordinary sale. FV at change 480,000; IAS 40 FV policy. Journal transfer only."
          },
          "calculation": [
            {
              "math": "480,000 − 420,000 = 60,000"
            },
            {
              "math": "480,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "عقار استثماري",
                "en": "Investment property"
              },
              "debit": 480000,
              "credit": 0
            },
            {
              "account": {
                "ar": "المخزون",
                "en": "Inventory"
              },
              "debit": 0,
              "credit": 420000
            },
            {
              "account": {
                "ar": "مكسب التحويل P/L",
                "en": "Transfer gain (P/L)"
              },
              "debit": 0,
              "credit": 60000
            }
          ],
          "ref": "IAS 40:57,63–64"
        },
        {
          "title": {
            "ar": "اكتمال بناء عقار استثماري ذاتيًا",
            "en": "Completion of self-constructed investment property"
          },
          "prompt": {
            "ar": "عقار قيد الإنشاء للاحتفاظ للإيجار، مصنف استثماريًا من البداية وفق IAS 40 وسياسة FV. تعذر قياس FV موثوقًا أثناء الإنشاء ضمن الاستثناء المؤقت، فتراكمت تكاليف مؤهلة 600,000 ريال. عند اكتماله أصبح FV موثوقًا 680,000. سجل فرق القياس وإعادة تبويب تحت الإنشاء إلى جاهز فقط.",
            "en": "Property under construction for rental investment, classified IAS 40 from inception under FV policy. Reliable FV exceptionally unavailable during construction so qualifying accumulated cost 600,000. At completion reliable FV 680,000. Journal remeasurement and reclassification from under construction to ready only."
          },
          "calculation": [
            {
              "math": "680,000 − 600,000 = 80,000"
            },
            {
              "math": "680,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "عقار استثماري جاهز FV",
                "en": "Ready FV investment property"
              },
              "debit": 680000,
              "credit": 0
            },
            {
              "account": {
                "ar": "عقار استثماري تحت الإنشاء",
                "en": "Investment property under construction"
              },
              "debit": 0,
              "credit": 600000
            },
            {
              "account": {
                "ar": "مكسب FV P/L",
                "en": "FV gain (P/L)"
              },
              "debit": 0,
              "credit": 80000
            }
          ],
          "ref": "IAS 40:53,65"
        }
      ],
      "takeaways": [
        {
          "ar": "مكسب التحويل من IAS 16 ليس دائمًا P/L.",
          "en": "IAS 16 transfer gain is not always P/L."
        },
        {
          "ar": "مجرد نية الإدارة لا تنشئ تحويلًا.",
          "en": "Management intention alone does not trigger transfer."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الفرق يعتمد على نقطة الانطلاق قبل تغير الاستخدام.",
          "en": "Difference depends on origin before changed use."
        },
        "trap": {
          "ar": "لا تفترض أن الإنشاء المستقبلي يبدأ IAS 16.",
          "en": "Do not assume future-investment construction begins in IAS 16."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "فرق FV",
              "en": "FV difference"
            },
            {
              "ar": "عكس P/L",
              "en": "P/L reversal"
            },
            {
              "ar": "OCI المتبقي",
              "en": "Remaining OCI"
            }
          ],
          "why": {
            "ar": "هذا فرق تاريخ الانتقال من مشغول ذاتيًا، لذا منطق IAS 16 وليس كل الفرق P/L. بعد الانتقال تغيرات FV اللاحقة كلها P/L. لا ترفع عكس الخسارة فوق السقف.",
            "en": "Difference at switch from owner-occupied uses IAS 16 logic, not all P/L. Subsequent FV movements after transfer all P/L. Do not reverse prior loss beyond ceiling."
          }
        },
        {
          "steps": [
            {
              "ar": "فرق FV",
              "en": "FV difference"
            },
            {
              "ar": "القيمة المثبتة",
              "en": "Recognised investment property"
            }
          ],
          "why": {
            "ar": "من المخزون إلى FV يثبت الفرق في P/L لا OCI. بدء إيجار فعلي مع توقف البيع دليل تغير الاستخدام في هذه الوقائع.",
            "en": "Inventory to FV difference in P/L, not OCI. Actual lease commencement plus ceased selling evidences use change on these facts."
          }
        },
        {
          "steps": [
            {
              "ar": "فرق الاكتمال",
              "en": "Completion difference"
            },
            {
              "ar": "الرصيد الجديد",
              "en": "New balance"
            }
          ],
          "why": {
            "ar": "فرق الاكتمال P/L؛ العقار كان أصلًا IAS 40 لا تحويلًا من IAS 16. الاستثناء المؤقت ينتهي بمجرد قياس موثوق أو اكتمال وفق القواعد.",
            "en": "Completion difference in P/L; already IAS 40, not transfer from IAS 16. Temporary exception ends at reliable measurement or completion per rules."
          }
        }
      ],
      "exam": {
        "ar": "SHOW القيمة قبل التغير وFV ثم توزيع P/L وOCI عند الانطباق.",
        "en": "SHOW carrying before change and FV then appropriate P/L/OCI split."
      }
    }
  },
  {
    "sheet": {
      "id": "ias40-transfers-out",
      "title": {
        "ar": "الخروج من العقار الاستثماري وتغير الاستخدام",
        "en": "Transfers out and evidenced change"
      },
      "summary": {
        "ar": "من عقار استثماري FV إلى استخدام ذاتي أو مخزون: FV بتاريخ تغير الاستخدام يصبح التكلفة المفترضة. مجرد نية بيع دون تطوير يبقي التصنيف إلى الاستبعاد.",
        "en": "From FV investment property to owner use or inventory: FV at change date becomes deemed cost. Intent to sell without development keeps classification until derecognition."
      },
      "rules": [
        {
          "title": {
            "ar": "دليل التغير",
            "en": "Evidence of change"
          },
          "detail": {
            "ar": "بدء إشغال ذاتي أو تطوير بغرض البيع مثالان للدليل. قرار البيع دون تطوير لا ينقل العقار إلى المخزون؛ تطوير لإعادة الاستخدام الاستثماري يبقى IAS 40.",
            "en": "Commencement of owner occupation or development with view to sale are examples. Decision to sell without development does not transfer to inventory; redevelopment for future investment use stays IAS 40."
          },
          "ref": "IAS 40:57–58"
        },
        {
          "title": {
            "ar": "FV إلى IAS 16 أو IAS 2",
            "en": "FV to IAS 16 or IAS 2"
          },
          "detail": {
            "ar": "أعد قياس FV حتى تاريخ تغير الاستخدام وفق IAS 40 (فرق P/L)، ويكون FV في ذلك التاريخ تكلفة مفترضة للمعالجة اللاحقة وفق IAS 16 أو IFRS 16 أو IAS 2.",
            "en": "Remeasure FV until date of use change under IAS 40 (difference P/L); date-of-change FV becomes deemed cost for subsequent IAS 16, IFRS 16 or IAS 2 accounting."
          },
          "ref": "IAS 40:35,60"
        },
        {
          "title": {
            "ar": "نموذج التكلفة",
            "en": "Cost model"
          },
          "detail": {
            "ar": "عند استخدام نموذج التكلفة لا يغير التحويل بين IAS 40 والمشغول ذاتيًا والمخزون القيمة الدفترية أو التكلفة لأغراض القياس والإفصاح.",
            "en": "Under cost model transfers between investment, owner-occupied and inventory do not change carrying amount or cost for measurement/disclosure."
          },
          "ref": "IAS 40:59"
        }
      ],
      "flow": [
        {
          "ar": "اختبر تغير الاستخدام الفعلي.",
          "en": "Assess actual use change."
        },
        {
          "ar": "FV أو التكلفة حسب السياسة السابقة.",
          "en": "Apply prior model FV or cost."
        },
        {
          "ar": "حدد التكلفة المفترضة وابدأ المعيار الجديد.",
          "en": "Determine deemed cost then apply new standard."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "بدء تطوير للبيع",
            "en": "Start development for sale"
          },
          "treatment": {
            "ar": "تحويل إلى IAS 2 عند تحقق التغير.",
            "en": "Transfer IAS 2 on evidenced change."
          },
          "ref": "IAS 40:57(b)"
        },
        {
          "item": {
            "ar": "نية بيع دون تطوير",
            "en": "Sale intention without development"
          },
          "treatment": {
            "ar": "يبقى IAS 40 حتى الاستبعاد.",
            "en": "Remain IAS 40 until derecognition."
          },
          "ref": "IAS 40:58"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "نقل إلى مخزون عند بدء التطوير",
            "en": "Transfer to inventory at development start"
          },
          "prompt": {
            "ar": "عقار FV قيمته السابقة 700,000 ريال. في 1 يوليو بدأت فعليًا أعمال تطويره بغرض البيع في النشاط العادي، وكان FV في ذلك التاريخ 750,000. عقار استثماري آخر قيمته 300,000 تقرر بيعه كما هو دون تطوير وهو يظل محتفظًا به حتى البيع؛ لا تغير FV مفترض. سجل قيد العقار الأول ووضح الثاني؛ لا تكاليف تطوير لاحقة بعد.",
            "en": "FV property previously carried SAR 700,000. On 1 July actual development commences for sale in ordinary business, date FV 750,000. Another investment property carrying 300,000 decided to sell as-is without development and held until sale; no FV change assumed. Journal first property, explain second; no later development costs yet."
          },
          "calculation": [
            {
              "math": "750,000 − 700,000 = 50,000"
            },
            {
              "math": "750,000"
            },
            {
              "math": "300,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "عقار استثماري",
                "en": "Investment property"
              },
              "debit": 50000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب FV P/L",
                "en": "FV gain (P/L)"
              },
              "debit": 0,
              "credit": 50000
            },
            {
              "account": {
                "ar": "مخزون تطوير",
                "en": "Development inventory"
              },
              "debit": 750000,
              "credit": 0
            },
            {
              "account": {
                "ar": "عقار استثماري",
                "en": "Investment property"
              },
              "debit": 0,
              "credit": 750000
            }
          ],
          "ref": "IAS 40:35,57–60"
        }
      ],
      "takeaways": [
        {
          "ar": "التكلفة المفترضة ليست سعر شراء تاريخيًا.",
          "en": "Deemed cost is not original purchase price."
        },
        {
          "ar": "العقار المعد للبيع دون تطوير لا يصبح مخزونًا تلقائيًا.",
          "en": "Property sold as-is does not automatically become inventory."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "القياس السابق يستمر حتى لحظة تغير الاستخدام المثبت.",
          "en": "Previous measurement continues to evidenced change date."
        },
        "trap": {
          "ar": "لا تُحول من مجرد خطة مستقبلية.",
          "en": "Do not transfer on future plan alone."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "مكسب FV حتى التغير",
              "en": "FV gain to change"
            },
            {
              "ar": "تكلفة المخزون المفترضة",
              "en": "Deemed inventory cost"
            },
            {
              "ar": "العقار الآخر المحتفظ",
              "en": "Other retained investment property"
            }
          ],
          "why": {
            "ar": "في 1 يوليو يتحقق التغير المثبت: يقاس FV أولًا ثم يصبح تكلفة IAS 2. العقار الآخر لا ينتقل للمخزون بمجرد قرار البيع دون تطوير؛ لا قيد له الآن مع عدم تغير FV.",
            "en": "Evidenced change on 1 July: measure FV first then deemed IAS 2 cost. Other property not transferred to inventory merely on decision to sell without development; no entry with unchanged FV."
          }
        }
      ],
      "exam": {
        "ar": "SHOW فرق القياس حتى التاريخ ثم رصيد التحويل.",
        "en": "SHOW FV change to date then transfer balance."
      }
    }
  },
  {
    "sheet": {
      "id": "ias40-disposal-disclosure",
      "title": {
        "ar": "الاستبعاد والإفصاح",
        "en": "Disposal and disclosure"
      },
      "summary": {
        "ar": "يلغى الاعتراف عند البيع أو السحب الدائم مع عدم توقع منافع من التصرف. الفرق بين صافي المتحصل والدفترية يعترف به في P/L مع تطبيق القواعد ذات الصلة.",
        "en": "Derecognise on disposal or permanent withdrawal with no expected future disposal benefits. Net proceeds less carrying amount recognised in P/L subject to applicable requirements."
      },
      "rules": [
        {
          "title": {
            "ar": "الاستبعاد والربح",
            "en": "Disposal and gain"
          },
          "detail": {
            "ar": "حدد تاريخ البيع وفق انتقال السيطرة IFRS 15، وفرق صافي المتحصل والقيمة الدفترية P/L؛ تعامل مع بيع وإعادة استئجار IFRS 16 وفق قواعده. التعويض من طرف ثالث عند استحقاقه في P/L.",
            "en": "Determine disposal date by IFRS 15 transfer of control; net proceeds less carrying amount in P/L, subject to IFRS 16 sale-leaseback. Third-party compensation recognised P/L when receivable."
          },
          "ref": "IAS 40:66–73"
        },
        {
          "title": {
            "ar": "إفصاحات عامة",
            "en": "General disclosures"
          },
          "detail": {
            "ar": "السياسة ومعايير التصنيف عند الصعوبة، الإيراد الإيجاري ونفقات التشغيل المباشرة للعقار الذي يولد إيجارًا والذي لا يولد، القيود على الاسترداد والتحويل والتزامات شراء وإنشاء وصيانة. بيان مدى الاستناد لمقيم مستقل مؤهل.",
            "en": "Disclose policy, classification criteria where difficult, rental income and direct operating expenses for rental-generating and non-generating property, restrictions on realisation/remittance and contractual purchase/construction/repair obligations; extent of independent qualified valuer involvement."
          },
          "ref": "IAS 40:75"
        },
        {
          "title": {
            "ar": "مصالحة النموذجين",
            "en": "Model reconciliations"
          },
          "detail": {
            "ar": "FV يتطلب مصالحة الافتتاح والختام تشمل الإضافات والاستبعادات والتغيرات الصافية في FV والتحويلات وغيرها والإفصاحات IFRS 13. التكلفة: طرق الإهلاك والأعمار وإجمالي القيم ومجمع الإهلاك والانخفاض ومصالحة القيم وFV للإفصاح وفق الشروط.",
            "en": "FV model reconciles opening/closing including additions, disposals, net FV movements, transfers and others plus IFRS 13 disclosures. Cost: depreciation methods/lives, gross and accumulated depreciation/impairment, carrying reconciliation and FV disclosure subject to rules."
          },
          "ref": "IAS 40:76–79; IFRS 13"
        }
      ],
      "flow": [
        {
          "ar": "حدد تاريخ التخلص والسيطرة.",
          "en": "Identify disposal/control transfer date."
        },
        {
          "ar": "احسب صافي المتحصل والقيمة الدفترية.",
          "en": "Calculate net proceeds and carrying amount."
        },
        {
          "ar": "صالح رصيد العقار والإفصاحات.",
          "en": "Reconcile property balance and disclosures."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "المتحصل الصافي",
            "en": "Net proceeds"
          },
          "treatment": {
            "ar": "سعر التصرف بعد تكاليفه ذات العلاقة.",
            "en": "Disposal proceeds net of relevant disposal costs."
          },
          "ref": "IAS 40:69"
        },
        {
          "item": {
            "ar": "نموذج التكلفة",
            "en": "Cost model"
          },
          "treatment": {
            "ar": "FV للإفصاح لا رفع الدفترية تلقائيًا.",
            "en": "FV disclosed, not automatic uplift."
          },
          "ref": "IAS 40:79(e)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "بيع عقار FV ومصالحة الإفصاح",
            "en": "FV property sale and note reconciliation"
          },
          "prompt": {
            "ar": "افتتاح محفظة FV 1,000,000 ريال، خلال الفترة اقتناء مؤهل 200,000 نقدًا مثبت بالفعل، مكسب FV 40,000 مثبت بالفعل بعد كل قياسات التاريخ اللازمة. بيع عقار من المحفظة قيمته عند البيع 300,000 بمبلغ نقدي 330,000 وتكاليف استبعاد نقدية 10,000، انتقلت السيطرة. لا حركات أخرى. احسب صافي مكسب البيع ومصالحة المحفظة؛ سجل البيع فقط.",
            "en": "FV portfolio opening SAR 1,000,000; qualifying cash acquisition 200,000 already posted; FV gain 40,000 already posted after all required date measurements. A property with disposal-date carrying 300,000 sold for cash 330,000, cash disposal costs 10,000; control transferred. No other movements. Compute net disposal gain and portfolio roll-forward; journal sale only."
          },
          "calculation": [
            {
              "math": "330,000 − 10,000 = 320,000"
            },
            {
              "math": "320,000 − 300,000 = 20,000"
            },
            {
              "math": "1,000,000 + 200,000 + 40,000 − 300,000 = 940,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "النقد (صافي)",
                "en": "Cash net"
              },
              "debit": 320000,
              "credit": 0
            },
            {
              "account": {
                "ar": "عقار استثماري",
                "en": "Investment property"
              },
              "debit": 0,
              "credit": 300000
            },
            {
              "account": {
                "ar": "مكسب الاستبعاد P/L",
                "en": "Disposal gain (P/L)"
              },
              "debit": 0,
              "credit": 20000
            }
          ],
          "ref": "IAS 40:66–69,75–76"
        }
      ],
      "takeaways": [
        {
          "ar": "مكسب البيع لا يمثل حركة القيمة الدفترية المستبعدة.",
          "en": "Disposal gain is not derecognised carrying amount."
        },
        {
          "ar": "FV المفصح عنه تحت التكلفة لا يعني قيدًا.",
          "en": "FV disclosure under cost does not imply journal."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الاستبعاد يفصل العائد النقدي عن المصالحة الدفترية.",
          "en": "Disposal separates cash outcome from carrying reconciliation."
        },
        "trap": {
          "ar": "لا تستخدم سعر البيع بدل القيمة المستبعدة في المصالحة.",
          "en": "Do not use proceeds instead of carrying amount in roll-forward."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي المتحصل",
              "en": "Net proceeds"
            },
            {
              "ar": "مكسب البيع",
              "en": "Disposal gain"
            },
            {
              "ar": "المحفظة الختامية",
              "en": "Closing portfolio"
            }
          ],
          "why": {
            "ar": "المصالحة تطرح القيمة الدفترية المستبعدة 300,000 لا سعر البيع. مكسب الاستبعاد 20,000 مستقل عن مكسب FV المثبت 40,000. لا تكرر الاقتناء أو القياس السابق. تضاف معلومات الإيجار والنفقات والقيود والالتزامات حسب الانطباق.",
            "en": "Reconciliation deducts carrying 300,000, not sale proceeds. Disposal gain 20,000 separate from posted FV gain 40,000. Do not duplicate acquisition or earlier remeasurement. Add applicable rental, expense, restriction and commitment disclosures."
          }
        }
      ],
      "exam": {
        "ar": "SHOW صافي المتحصل والربح ثم مصالحة القيمة.",
        "en": "SHOW net proceeds, gain and carrying roll-forward."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
