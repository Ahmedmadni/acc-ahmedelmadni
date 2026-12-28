import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IAS 41 agriculture cases, ACCA DipIFR Dec 2026–Jun 2027; IAS41, IAS16, IAS2, IAS20, IFRS13. No past/mock paper data. */
export const ias41Topics = [
  {
    "sheet": {
      "id": "ias41-scope-classification",
      "title": {
        "ar": "نطاق الزراعة وتصنيف الأصول",
        "en": "Agriculture scope and asset classification"
      },
      "summary": {
        "ar": "يفصل IAS41 النشاط الزراعي المدار والتحول الحيوي والحصاد عن الأرض والنباتات الحاملة والمعالجة بعد الحصاد.",
        "en": "IAS41 separates managed agricultural transformation/harvest from land, bearer plants and post-harvest processing."
      },
      "rules": [
        {
          "title": {
            "ar": "النشاط الزراعي",
            "en": "Agricultural activity"
          },
          "detail": {
            "ar": "إدارة التحول الحيوي للأصول الحية وحصادها للبيع أو التحويل إلى منتج زراعي أو أصول جديدة. تشمل التحول النمو والتدهور والتكاثر والإنتاج؛ لا تشمل مجرد الصيد أو استغلال مصادر غير مدارة.",
            "en": "Management of biological transformation/harvest of living assets for sale, produce or additional biological assets. Transformation includes growth, degeneration, procreation and production; mere harvesting from unmanaged sources is excluded."
          },
          "ref": "IAS 41:5–7"
        },
        {
          "title": {
            "ar": "الأصول والمنتج",
            "en": "Assets and produce"
          },
          "detail": {
            "ar": "الأصل الحيوي حيوان أو نبات حي. المنتج الزراعي هو الناتج المحصود من أصول المنشأة عند نقطة الحصاد؛ بعد ذلك IAS2 أو معيار آخر. النباتات الحاملة IAS16 لكن الثمار النامية IAS41.",
            "en": "Biological asset living animal/plant; produce harvested from entity's biological assets at harvest point, then IAS2 or other IFRS. Bearer plants IAS16 but growing produce IAS41."
          },
          "ref": "IAS 41:1–5"
        },
        {
          "title": {
            "ar": "الحدود",
            "en": "Boundaries"
          },
          "detail": {
            "ar": "الأرض وفق IAS16 أو IAS40 أو IFRS16 حسب الحق والاستخدام، والأصول غير الملموسة IAS38. الحيوان الحامل كالبقرة المنتجة للحليب ليس نباتًا حاملًا ويبقى IAS41.",
            "en": "Land under IAS16/IAS40/IFRS16 as appropriate; intangible assets IAS38. Bearer animal such as dairy cow is not bearer plant; remains IAS41."
          },
          "ref": "IAS 41:2; IAS 16"
        }
      ],
      "flow": [
        {
          "ar": "حدد هل النشاط تحول حيوي مُدار.",
          "en": "Identify managed biological transformation."
        },
        {
          "ar": "ميز الأصل الحي والنبات الحامل والأرض.",
          "en": "Distinguish living asset, bearer plant and land."
        },
        {
          "ar": "حدد المنتج عند الحصاد وما بعده.",
          "en": "Identify produce at harvest and after."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "نبات حامل مؤهل",
            "en": "Qualifying bearer plant"
          },
          "treatment": {
            "ar": "IAS16.",
            "en": "IAS16."
          },
          "ref": "IAS 41:2"
        },
        {
          "item": {
            "ar": "حيوان منتج للحليب",
            "en": "Milk-producing animal"
          },
          "treatment": {
            "ar": "IAS41.",
            "en": "IAS41."
          },
          "ref": "IAS 41:5"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مزرعة متعددة الأنشطة",
            "en": "Mixed farm classification"
          },
          "prompt": {
            "ar": "تمتلك مزرعة أرضًا تشغيلية قيمتها 500,000 ريال، أشجار زيتون حاملة مؤهلة CA 200,000، ثمارًا نامية FVLCtS 60,000، أغنام تربية حية FVLCtS 140,000، وزيتًا معالجًا بعد الحصاد IAS2 CA 90,000. المبالغ مثبتة صحيحة. صنف كل بند وحدد مجموع الأصول الحيوية IAS41 المعطاة فقط.",
            "en": "Farm owns operating land SAR500,000, qualifying bearer olive trees CA200,000, growing fruit FVLCtS60,000, live breeding sheep FVLCtS140,000 and processed post-harvest oil IAS2 CA90,000. Amounts already measured correctly. Classify and total given IAS41 biological assets only."
          },
          "calculation": [
            {
              "math": "60,000 + 140,000 = 200,000"
            },
            {
              "math": "500,000 + 200,000 = 700,000"
            },
            {
              "math": "90,000"
            }
          ],
          "journals": [],
          "ref": "IAS 41:1–5; IAS 16; IAS 2"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد هل النشاط تحول حيوي مُدار.",
          "en": "Identify managed biological transformation."
        },
        {
          "ar": "حدد المنتج عند الحصاد وما بعده.",
          "en": "Identify produce at harvest and after."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يفصل IAS41 النشاط الزراعي المدار والتحول الحيوي والحصاد عن الأرض والنباتات الحاملة والمعالجة بعد الحصاد.",
          "en": "IAS41 separates managed agricultural transformation/harvest from land, bearer plants and post-harvest processing."
        },
        "trap": {
          "ar": "لا تعامل كل مورد في المزرعة كأصل IAS41 ولا كل حيوان منتج كـIAS16.",
          "en": "Do not classify every farm resource IAS41 or productive animals IAS16."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأصول الحيوية",
              "en": "IAS41 biological assets"
            },
            {
              "ar": "الأرض والنباتات الحاملة IAS16",
              "en": "IAS16 land and plants"
            },
            {
              "ar": "المخزون بعد المعالجة",
              "en": "Processed inventory"
            }
          ],
          "why": {
            "ar": "الأشجار والأرض IAS16 في الوقائع، الثمار النامية والأغنام IAS41، الزيت بعد الحصاد IAS2. الحيوان الحامل ليس نباتًا حاملًا؛ لا قيد لأن القيم مثبتة.",
            "en": "Trees/land IAS16 on facts; growing fruit and sheep IAS41, processed oil IAS2. Bearer animal is not bearer plant; no journal already recorded."
          }
        }
      ],
      "exam": {
        "ar": "حدد نطاق المعيار وشروط القياس، واعرض FVLCtS والحركة والقيد إن لزم دون عد مزدوج.",
        "en": "Identify scope/measurement criteria and show FVLCtS, movement and journal if required without double-counting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias41-recognition",
      "title": {
        "ar": "الاعتراف الأولي وأرباح وخسائر البداية",
        "en": "Initial recognition and day-one gains/losses"
      },
      "summary": {
        "ar": "يلزم السيطرة نتيجة أحداث سابقة والمنافع المرجحة وإمكان قياس القيمة العادلة أو التكلفة موثوقًا؛ المقياس الأساسي FVLCtS.",
        "en": "Require control from past events, probable benefits and reliably measurable FV or cost; default measure FVLCtS."
      },
      "rules": [
        {
          "title": {
            "ar": "شروط الاعتراف",
            "en": "Recognition conditions"
          },
          "detail": {
            "ar": "تثبت المنشأة أصلًا حيويًا أو منتجًا زراعيًا إذا تسيطر عليه بنتيجة حدث سابق، ومرجح تدفق المنافع، والقيمة العادلة أو التكلفة قابلة للقياس الموثوق.",
            "en": "Recognise biological asset or agricultural produce if controlled from past event, probable benefits and FV or cost reliably measurable."
          },
          "ref": "IAS 41:10–11"
        },
        {
          "title": {
            "ar": "المقياس الأولي واللاحق",
            "en": "Initial and subsequent"
          },
          "detail": {
            "ar": "FV ناقص تكاليف البيع عند الاعتراف الأولي وفي نهاية كل فترة، عدا استثناء عدم إمكان القياس الموثوق عند البداية فقط للأصل الحيوي؛ قد تختلف القيمة عن النقد المدفوع.",
            "en": "FV less costs to sell at initial recognition and each reporting end, except narrow initial-only reliability exception for biological assets; value may differ from cash paid."
          },
          "ref": "IAS 41:12,30"
        },
        {
          "title": {
            "ar": "ربح أو خسارة",
            "en": "Gain or loss"
          },
          "detail": {
            "ar": "ربح/خسارة الاعتراف الأولي والتغير في FVLCtS في الربح أو الخسارة. قد ينتج خسارة فورية من تكاليف البيع أو مكسب من ولادة حيوان.",
            "en": "Initial recognition and FVLCtS changes in P/L. Initial loss may arise from costs to sell; gain may arise on animal birth."
          },
          "ref": "IAS 41:26–27"
        }
      ],
      "flow": [
        {
          "ar": "اختبر السيطرة والمنافع والقياس.",
          "en": "Test control, benefits and measurement."
        },
        {
          "ar": "احسب FVLCtS عند الاعتراف.",
          "en": "Calculate FVLCtS on recognition."
        },
        {
          "ar": "سجل الفرق عن النقد أو قيمة الأصل السابق في الربح.",
          "en": "Recognise difference from cash/prior basis in P/L."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "شراء أصل حيوي",
            "en": "Biological asset purchase"
          },
          "treatment": {
            "ar": "FVLCtS؛ الفرق من المقابل في الربح.",
            "en": "FVLCtS; difference from consideration in P/L."
          },
          "ref": "IAS 41:12,26"
        },
        {
          "item": {
            "ar": "ولادة أصل حيوي",
            "en": "Biological asset birth"
          },
          "treatment": {
            "ar": "مكسب اعتراف أولي عند تحقق الشروط.",
            "en": "Initial gain when criteria met."
          },
          "ref": "IAS 41:26–27"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "شراء ماشية مع تكلفة بيع",
            "en": "Livestock purchase and cost to sell"
          },
          "prompt": {
            "ar": "مزرعة اشترت 20 عجلاً نقدًا 100,000 ريال وانتقلت السيطرة، تحقق الشروط. FV عند موقع المزرعة 100,000، عمولة بيع مباشرة متوقعة 4,000، لا تكاليف أخرى. احسب الاعتراف الأولي.",
            "en": "Farm buys20 calves cash SAR100,000 and control transfers; criteria met. Farm-location FV100,000, direct selling commission4,000, no other selling costs. Compute initial recognition."
          },
          "calculation": [
            {
              "math": "100,000"
            },
            {
              "math": "100,000 − 4,000 = 96,000"
            },
            {
              "math": "100,000 − 96,000 = 4,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصول حيوية — عجول",
                "en": "Biological assets — calves"
              },
              "debit": 96000,
              "credit": 0
            },
            {
              "account": {
                "ar": "خسارة اعتراف أولي",
                "en": "Initial recognition loss"
              },
              "debit": 4000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 100000
            }
          ],
          "ref": "IAS 41:10,12,26"
        },
        {
          "title": {
            "ar": "ولادة حيوانات تحت السيطرة",
            "en": "Birth of controlled animals"
          },
          "prompt": {
            "ar": "ولدت 12 حملًا في تاريخ واحد، سيطرة المنشأة ومنافعها مرجحة. FV للمولود 600 ريال وتكلفة البيع المباشرة30 لكل واحد، موثوقة؛ لم يدفع نقد لاقتناء المواليد. احسب الاعتراف الأولي للمواليد فقط.",
            "en": "12 lambs born, controlled with probable benefits. Reliable FV SAR600 each, direct selling cost30 each, no cash paid to acquire births. Calculate initial recognition of newborn animals only."
          },
          "calculation": [
            {
              "math": "12 × 600 = 7,200"
            },
            {
              "math": "12 × 30 = 360"
            },
            {
              "math": "7,200 − 360 = 6,840"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصول حيوية — مواليد",
                "en": "Biological assets — newborns"
              },
              "debit": 6840,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب اعتراف أولي",
                "en": "Initial recognition gain"
              },
              "debit": 0,
              "credit": 6840
            }
          ],
          "ref": "IAS 41:10–12,26–27"
        }
      ],
      "takeaways": [
        {
          "ar": "اختبر السيطرة والمنافع والقياس.",
          "en": "Test control, benefits and measurement."
        },
        {
          "ar": "سجل الفرق عن النقد أو قيمة الأصل السابق في الربح.",
          "en": "Recognise difference from cash/prior basis in P/L."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يلزم السيطرة نتيجة أحداث سابقة والمنافع المرجحة وإمكان قياس القيمة العادلة أو التكلفة موثوقًا؛ المقياس الأساسي FVLCtS.",
          "en": "Require control from past events, probable benefits and reliably measurable FV or cost; default measure FVLCtS."
        },
        "trap": {
          "ar": "لا تنتظر البيع لاعتراف مكاسب التحول الحيوي.",
          "en": "Do not wait for sale to recognise biological-transformation gains."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القيمة العادلة",
              "en": "Fair value"
            },
            {
              "ar": "FVLCtS",
              "en": "Fair value less costs"
            },
            {
              "ar": "خسارة البداية",
              "en": "Initial loss"
            }
          ],
          "why": {
            "ar": "لا يثبت الأصل بكلفة100,000 إذا FVLCtS موثوقة96,000؛ الفرق في الربح أو الخسارة، وليس مصروفًا نقديًا منفصلًا للعمولة غير المدفوعة.",
            "en": "Asset not recorded at 100,000 cost when reliable FVLCtS96,000; difference P/L, not a separate cash commission not yet paid."
          }
        },
        {
          "steps": [
            {
              "ar": "FV الكلية",
              "en": "Total FV"
            },
            {
              "ar": "تكلفة البيع",
              "en": "Selling cost"
            },
            {
              "ar": "قيمة المواليد",
              "en": "Newborn carrying amount"
            }
          ],
          "why": {
            "ar": "الولادة تحول حيوي ينتج أصلًا جديدًا قابلًا للقياس؛ مكسب الاعتراف الأولي 6,840 في الربح وليس إيراد بيع أو نقدًا مقبوضًا.",
            "en": "Birth generates new measurable asset; initial gain 6,840 in P/L, not sales revenue or cash receipt."
          }
        }
      ],
      "exam": {
        "ar": "حدد نطاق المعيار وشروط القياس، واعرض FVLCtS والحركة والقيد إن لزم دون عد مزدوج.",
        "en": "Identify scope/measurement criteria and show FVLCtS, movement and journal if required without double-counting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias41-fair-value-measurement",
      "title": {
        "ar": "القيمة العادلة ناقص تكاليف البيع",
        "en": "Fair value less costs to sell"
      },
      "summary": {
        "ar": "افصل تحديد FV وفق IFRS13 بما فيه الموقع والحالة عن التكاليف الإضافية المباشرة للبيع وفق IAS41.",
        "en": "Separate IFRS13 FV including location/condition from incremental direct disposal costs under IAS41."
      },
      "rules": [
        {
          "title": {
            "ar": "السوق والموقع",
            "en": "Market and location"
          },
          "detail": {
            "ar": "FV سعر خروج في معاملة منظمة بين مشاركين بالسوق في تاريخ القياس؛ إذا كان سعر السوق في موقع مختلف، عدّل تكاليف النقل إلى السوق عند كون الموقع خاصية للأصل. النقل هنا تعديل FV لا يدخل مجددًا في تكاليف البيع.",
            "en": "FV is exit price in orderly transaction between market participants at measurement date; if market quote at different location, adjust transport when location is an asset characteristic. Transport here adjusts FV, not duplicated in selling costs."
          },
          "ref": "IFRS 13:16,24–26; IAS 41:8,12"
        },
        {
          "title": {
            "ar": "تكاليف البيع",
            "en": "Costs to sell"
          },
          "detail": {
            "ar": "التكاليف الإضافية المنسوبة مباشرة للاستبعاد، مثل العمولة والرسوم التنظيمية المؤهلة، باستثناء التمويل وضرائب الدخل. لا تخصم تكاليف إنتاج عامة من FV مرة أخرى.",
            "en": "Incremental costs directly attributable to disposal, e.g. commission/qualifying levies, excluding finance costs and income taxes. Do not deduct general production costs again from FV."
          },
          "ref": "IAS 41:5"
        },
        {
          "title": {
            "ar": "العقود والتصنيف",
            "en": "Contracts and grouping"
          },
          "detail": {
            "ar": "السعر التعاقدي لبيع الأصل مستقبلًا لا يحدد FV تلقائيًا لأن القياس يعكس السوق الحالي. يمكن تجميع الأصول المتشابهة حسب سمات مهمة للسوق مثل العمر أو الجودة لتسهيل القياس.",
            "en": "Future contracted sale price does not automatically determine FV, which reflects current market. Group by market-relevant attributes such as age/quality for measurement."
          },
          "ref": "IAS 41:15–16; IFRS 13"
        }
      ],
      "flow": [
        {
          "ar": "حدد سعر السوق وخصائص الموقع والحالة.",
          "en": "Identify market rate and location/condition."
        },
        {
          "ar": "افصل نقل السوق من تكاليف البيع.",
          "en": "Separate market transport from costs to sell."
        },
        {
          "ar": "احسب FVLCtS والفرق من القيمة الدفترية.",
          "en": "Calculate FVLCtS and movement from CA."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "نقل للوصول للسوق",
            "en": "Transport to market"
          },
          "treatment": {
            "ar": "تعديل FV للموقع عند الانطباق.",
            "en": "FV location adjustment when applicable."
          },
          "ref": "IFRS 13:26"
        },
        {
          "item": {
            "ar": "عمولة بيع",
            "en": "Selling commission"
          },
          "treatment": {
            "ar": "تكلفة بيع إضافية مباشرة.",
            "en": "Incremental direct cost to sell."
          },
          "ref": "IAS 41:5"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "سعر السوق والنقل والعمولة",
            "en": "Market quote, transport and selling commission"
          },
          "prompt": {
            "ar": "قطيع قائم 50 رأسًا. سعر السوق الرئيسية في موقع آخر 2,200 ريال للرأس في معاملة منظمة، النقل 100 ريال للرأس للوصول من الموقع الحالي؛ عمولة البيع50 ورسوم مباشرة20 للرأس، مصروف تمويل 1,000 وضريبة دخل 700 غير مؤهلين. CA قبل التقييم93,000. احسب FVLCtS والمكسب.",
            "en": "Existing herd50 heads. Principal market quote SAR2,200/head in orderly transaction at different location; transport100/head from current location; selling commission50 and direct levies20/head. Finance cost1,000 and income tax700 excluded. Prevaluation CA93,000. Calculate FVLCtS and gain."
          },
          "calculation": [
            {
              "math": "50 × 2,200 = 110,000"
            },
            {
              "math": "110,000 − 50 × 100 = 105,000"
            },
            {
              "math": "50 × (50 + 20) = 3,500"
            },
            {
              "math": "105,000 − 3,500 = 101,500"
            },
            {
              "math": "101,500 − 93,000 = 8,500"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل حيوي",
                "en": "Biological asset"
              },
              "debit": 8500,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب تغير FVLCtS",
                "en": "FVLCtS change gain"
              },
              "debit": 0,
              "credit": 8500
            }
          ],
          "ref": "IAS 41:5,12,26; IFRS 13:26"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد سعر السوق وخصائص الموقع والحالة.",
          "en": "Identify market rate and location/condition."
        },
        {
          "ar": "احسب FVLCtS والفرق من القيمة الدفترية.",
          "en": "Calculate FVLCtS and movement from CA."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "افصل تحديد FV وفق IFRS13 بما فيه الموقع والحالة عن التكاليف الإضافية المباشرة للبيع وفق IAS41.",
          "en": "Separate IFRS13 FV including location/condition from incremental direct disposal costs under IAS41."
        },
        "trap": {
          "ar": "لا تخصم النقل مرتين ولا التمويل أو ضريبة الدخل ضمن تكاليف البيع.",
          "en": "Do not double deduct transport or include finance/income tax in costs to sell."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "سعر السوق الإجمالي",
              "en": "Gross market quote"
            },
            {
              "ar": "FV في موقع الأصل",
              "en": "Location-adjusted FV"
            },
            {
              "ar": "تكاليف البيع",
              "en": "Costs to sell"
            },
            {
              "ar": "FVLCtS",
              "en": "FVLCtS"
            },
            {
              "ar": "مكسب التقييم",
              "en": "Measurement gain"
            }
          ],
          "why": {
            "ar": "النقل تعديل موقع FV لا تكلفة بيع مكررة؛ العمولة والرسوم فقط تخصم لتكاليف البيع. المكسب 8,500 في الربح، لا OCI.",
            "en": "Transport adjusts FV location, not duplicate selling cost; commission/levies reduce FV. Gain8,500 in P/L, not OCI."
          }
        }
      ],
      "exam": {
        "ar": "حدد نطاق المعيار وشروط القياس، واعرض FVLCtS والحركة والقيد إن لزم دون عد مزدوج.",
        "en": "Identify scope/measurement criteria and show FVLCtS, movement and journal if required without double-counting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias41-bearer-plants",
      "title": {
        "ar": "النبات الحامل IAS16 والمنتج النامي IAS41",
        "en": "Bearer plants IAS16 and growing produce IAS41"
      },
      "summary": {
        "ar": "النبات الذي يستخدم لإنتاج المحصول خلال أكثر من فترة واحتمال بيعه ذاته كمنتج بعيد (إلا خردة عرضية) يعالج IAS16، لا ثماره.",
        "en": "A plant used to produce crops over more than one period with remote likelihood of sale as produce itself (except incidental scrap) follows IAS16, not its fruit."
      },
      "rules": [
        {
          "title": {
            "ar": "التعريف",
            "en": "Definition"
          },
          "detail": {
            "ar": "نبات حي يستخدم في إنتاج أو توريد منتج زراعي، يتوقع إنتاجه لأكثر من فترة، واحتمال بيع النبات كمنتج بعيد بخلاف خردة عرضية. النباتات المحصودة بذاتها أو ثنائية الغرض للبيع الجوهري ليست حاملة.",
            "en": "Living plant used in production/supply of agricultural produce, expected to bear more than one period, and remote likelihood of sale as produce itself except incidental scrap. Harvested plant itself or genuine dual-purpose plant is not bearer plant."
          },
          "ref": "IAS 41:5,5A–5C"
        },
        {
          "title": {
            "ar": "IAS16",
            "en": "Bearer-plant accounting"
          },
          "detail": {
            "ar": "قبل بلوغ النضج يعالج كأصل منشأ ذاتيًا وفق IAS16، ثم تكلفة أو إعادة تقييم وإهلاك عند الجاهزية للاستخدام، مع اختبار الانخفاض. افصل نفقات التشغيل بعد الجاهزية حسب المعيار.",
            "en": "Before maturity treat as self-constructed PPE under IAS16; then cost/revaluation, depreciation from availability and impairment. Distinguish post-readiness operating costs."
          },
          "ref": "IAS 16:15–22A,43–55"
        },
        {
          "title": {
            "ar": "الثمار",
            "en": "Produce"
          },
          "detail": {
            "ar": "المنتج النامي على النباتات الحاملة يبقى IAS41 FVLCtS عند الاعتراف/التقرير، ومكاسب التغير في الربح أو الخسارة؛ لا يدمج مع تكلفة الأشجار.",
            "en": "Produce growing on bearer plants remains IAS41 FVLCtS at recognition/reporting, changes in P/L; not merged with plant cost."
          },
          "ref": "IAS 41:1(b),12,26"
        }
      ],
      "flow": [
        {
          "ar": "اختبر شروط النبات الحامل الثلاثة.",
          "en": "Test three bearer plant criteria."
        },
        {
          "ar": "طبق IAS16 حسب مرحلة الجاهزية.",
          "en": "Apply IAS16 by readiness stage."
        },
        {
          "ar": "قس المنتج النامي منفصلًا IAS41.",
          "en": "Measure growing produce separately under IAS41."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "نبات حامل قبل الجاهزية",
            "en": "Immature bearer plant"
          },
          "treatment": {
            "ar": "أصل منشأ ذاتيًا وفق IAS16.",
            "en": "Self-constructed PPE under IAS16."
          },
          "ref": "IAS 16:22A"
        },
        {
          "item": {
            "ar": "ثمار نامية على النبات",
            "en": "Growing fruit on plant"
          },
          "treatment": {
            "ar": "FVLCtS تحت IAS41.",
            "en": "FVLCtS under IAS41."
          },
          "ref": "IAS 41:1(b),12"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "أشجار عنب جاهزة جزئيًا وثمار نامية",
            "en": "Vines available for use and growing fruit"
          },
          "prompt": {
            "ar": "كروم مؤهلة كنبات حامل ناضجة وجاهزة 1 يوليو، تكلفة إنشاء مثبتة قبل الجاهزية120,000 ريال، ونقل إداري من قيد الإنشاء إلى PPE مطلوب، عمر10 سنوات مستقيم بلا متبقي؛ تقرير31 ديسمبر. ثمار نامية FVLCtS سابق0 وأصبحت18,000 نهاية الفترة وتحقق الاعتراف؛ لا تكاليف أخرى. سجل نقل الأصل والإهلاك والثمار.",
            "en": "Qualifying bearer vines mature/available 1 July, pre-readiness construction cost SAR120,000 already posted as CIP, transfer to mature PPE needed, straight-line life10 years nil residual; reporting Dec31. Fruit growing FVLCtS previously nil, now18,000 at reporting and recognition criteria met. No other costs. Record transfer, depreciation, fruit."
          },
          "calculation": [
            {
              "math": "120,000"
            },
            {
              "math": "120,000 ÷ 10 × 6/12 = 6,000"
            },
            {
              "math": "120,000 − 6,000 = 114,000"
            },
            {
              "math": "18,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "PPE — نبات حامل ناضج",
                "en": "PPE — mature bearer plant"
              },
              "debit": 120000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نباتات قيد الإنشاء",
                "en": "Bearer plants CIP"
              },
              "debit": 0,
              "credit": 120000
            },
            {
              "account": {
                "ar": "مصروف إهلاك",
                "en": "Depreciation expense"
              },
              "debit": 6000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع إهلاك",
                "en": "Accumulated depreciation"
              },
              "debit": 0,
              "credit": 6000
            },
            {
              "account": {
                "ar": "أصل حيوي — ثمار",
                "en": "Biological asset — fruit"
              },
              "debit": 18000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب اعتراف/قياس IAS41",
                "en": "IAS41 initial/measurement gain"
              },
              "debit": 0,
              "credit": 18000
            }
          ],
          "ref": "IAS 41:1(b),5,12,26; IAS 16:22A,55"
        }
      ],
      "takeaways": [
        {
          "ar": "اختبر شروط النبات الحامل الثلاثة.",
          "en": "Test three bearer plant criteria."
        },
        {
          "ar": "قس المنتج النامي منفصلًا IAS41.",
          "en": "Measure growing produce separately under IAS41."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "النبات الذي يستخدم لإنتاج المحصول خلال أكثر من فترة واحتمال بيعه ذاته كمنتج بعيد (إلا خردة عرضية) يعالج IAS16، لا ثماره.",
          "en": "A plant used to produce crops over more than one period with remote likelihood of sale as produce itself (except incidental scrap) follows IAS16, not its fruit."
        },
        "trap": {
          "ar": "لا تستخدم FVLCtS للكروم المؤهلة نفسها ولا تكلفة IAS16 للثمار النامية.",
          "en": "Do not apply FVLCtS to qualifying vines themselves or IAS16 cost to growing fruit."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "تكلفة الكروم",
              "en": "Bearer plant cost"
            },
            {
              "ar": "إهلاك 6 أشهر",
              "en": "Six-month depreciation"
            },
            {
              "ar": "CA النبات",
              "en": "Plant carrying amount"
            },
            {
              "ar": "المنتج الحيوي المنفصل",
              "en": "Separate biological produce"
            }
          ],
          "why": {
            "ar": "الكروم IAS16، تبدأ إهلاكها عند الجاهزية لا أول بيع؛ الثمار أصل IAS41 منفصل 18,000. لا ترفع تكلفة النبات بقيمة المنتج.",
            "en": "Vines IAS16, depreciate from availability not first sale; fruit separate IAS41 asset18,000. Do not increase plant cost by produce FV."
          }
        }
      ],
      "exam": {
        "ar": "حدد نطاق المعيار وشروط القياس، واعرض FVLCtS والحركة والقيد إن لزم دون عد مزدوج.",
        "en": "Identify scope/measurement criteria and show FVLCtS, movement and journal if required without double-counting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias41-harvest-inventory",
      "title": {
        "ar": "نقطة الحصاد ثم تكلفة المخزون IAS2",
        "en": "Harvest point and IAS2 inventory cost"
      },
      "summary": {
        "ar": "المنتج الزراعي يقاس في الحصاد FVLCtS، ويصبح ذلك المبلغ تكلفته تحت IAS2 أو المعيار المناسب من هذه النقطة.",
        "en": "Agricultural produce measured FVLCtS at harvest; that amount becomes cost under IAS2/applicable IFRS from that point."
      },
      "rules": [
        {
          "title": {
            "ar": "الحصاد",
            "en": "Point of harvest"
          },
          "detail": {
            "ar": "الحصاد فصل المنتج عن الأصل الحيوي أو توقف عمليات حياته. عند هذه النقطة يقاس المنتج FVLCtS وتثبت مكاسب/خسائر الاعتراف الأولي أو إعادة القياس اللازمة في الربح.",
            "en": "Harvest separates produce from biological asset or ceases its life processes. At that point measure produce FVLCtS and resulting initial gain/loss or necessary remeasurement in P/L."
          },
          "ref": "IAS 41:5,13,28–29"
        },
        {
          "title": {
            "ar": "الانتقال لـIAS2",
            "en": "Transition to IAS2"
          },
          "detail": {
            "ar": "FVLCtS في الحصاد هي تكلفة المنتج المفترضة في IAS2؛ بعدها طبق تكلفة التحويل المؤهلة والأقل من التكلفة وNRV. لا تستمر في IAS41 بعد الحصاد.",
            "en": "FVLCtS at harvest is deemed inventory cost under IAS2; then apply qualifying conversion cost and lower of cost/NRV. Do not continue IAS41 after harvest."
          },
          "ref": "IAS 41:13; IAS 2:9–13,20"
        },
        {
          "title": {
            "ar": "المنتج النامي أو لحظة الحصاد",
            "en": "Growing produce or harvest recognition"
          },
          "detail": {
            "ar": "إذا سبق إثبات المنتج النامي مثل الثمار، أعد قياسه إلى FVLCtS عند الحصاد ثم حول القيمة للمخزون دون اعتراف مزدوج. المنتج الذي يعترف لأول مرة عند الحصاد يثبت بالقيمة المحددة في الربح وفق IAS41.",
            "en": "If growing produce previously recognised (fruit), remeasure to harvest FVLCtS then transfer to inventory without duplicate recognition. Produce first recognised at harvest measured with associated gain in P/L under IAS41."
          },
          "ref": "IAS 41:12–13,26–28"
        }
      ],
      "flow": [
        {
          "ar": "حدد نقطة الحصاد.",
          "en": "Identify harvest point."
        },
        {
          "ar": "قس FVLCtS قبل التحويل دون تكرار المكسب.",
          "en": "Measure FVLCtS before transfer, without duplicate gain."
        },
        {
          "ar": "استخدم تلك التكلفة في IAS2 ثم NRV.",
          "en": "Use deemed cost in IAS2, then NRV."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "نقطة الحصاد",
            "en": "Harvest point"
          },
          "treatment": {
            "ar": "FVLCtS كتكلفة المنتج.",
            "en": "FVLCtS as deemed produce cost."
          },
          "ref": "IAS 41:13"
        },
        {
          "item": {
            "ar": "بعد الحصاد",
            "en": "After harvest"
          },
          "treatment": {
            "ar": "IAS2 أو معيار آخر.",
            "en": "IAS2 or other standard."
          },
          "ref": "IAS 41:3,13"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حصاد ثمار ورفع تكلفة المعالجة",
            "en": "Fruit harvest and processing cost"
          },
          "prompt": {
            "ar": "ثمار نامية CA قبل الحصاد40,000 ريال. في الحصاد FV55,000 وتكاليف بيع مباشرة3,000. بعد الحصاد عولجت بإنفاق نقدي مباشر مؤهل وفق IAS2 مبلغ8,000، NRV عند الإقفال57,000. سجل إعادة القياس والتحويل والمعالجة والخفض فقط.",
            "en": "Growing fruit CA pre-harvest SAR40,000. Harvest FV55,000/costs to sell3,000. Post-harvest direct qualifying IAS2 processing paid8,000; closing NRV57,000. Record remeasurement, transfer, processing and write-down only."
          },
          "calculation": [
            {
              "math": "55,000 − 3,000 = 52,000"
            },
            {
              "math": "52,000 − 40,000 = 12,000"
            },
            {
              "math": "52,000 + 8,000 = 60,000"
            },
            {
              "math": "60,000 − 57,000 = 3,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل حيوي — ثمار",
                "en": "Biological asset — fruit"
              },
              "debit": 12000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب FVLCtS",
                "en": "FVLCtS gain"
              },
              "debit": 0,
              "credit": 12000
            },
            {
              "account": {
                "ar": "مخزون محصول",
                "en": "Harvest inventory"
              },
              "debit": 52000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل حيوي — تحويل",
                "en": "Biological asset — transfer"
              },
              "debit": 0,
              "credit": 52000
            },
            {
              "account": {
                "ar": "مخزون — معالجة",
                "en": "Inventory — processing"
              },
              "debit": 8000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 8000
            },
            {
              "account": {
                "ar": "خسارة خفض مخزون",
                "en": "Inventory write-down"
              },
              "debit": 3000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخزون",
                "en": "Inventory"
              },
              "debit": 0,
              "credit": 3000
            }
          ],
          "ref": "IAS 41:13,26–28; IAS 2:9–13,20"
        },
        {
          "title": {
            "ar": "حليب منتج لأول مرة ثم البيع",
            "en": "Milk first recognised at harvest then sale"
          },
          "prompt": {
            "ar": "تم حلب 2,000 لتر من أبقار حية؛ في نقطة الحصاد FV 4 ريال/لتر وتكاليف بيع متوقعة مباشرة0.25 ريال/لتر. لم يثبت الحليب كأصل منفصل سابقًا. ثم بيع الكمية كلها نقدًا بسعر5 ريال/لتر، لا تكاليف معالجة أو بيع فعلية إضافية في نطاق المطلوب. سجل الاعتراف بالمنتج والبيع وتكلفة المبيعات.",
            "en": "Milk 2,000 litres harvested from dairy cows; at harvest FV SAR4/litre and expected direct selling costs0.25/litre. Milk not previously recognised separately. Then all sold cash at SAR5/litre, no processing/additional actual selling costs in requested scope. Record produce recognition, sale and cost of sales."
          },
          "calculation": [
            {
              "math": "2,000 × (4 − 0.25) = 7,500"
            },
            {
              "math": "2,000 × 5 = 10,000"
            },
            {
              "math": "10,000 − 7,500 = 2,500"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مخزون حليب",
                "en": "Milk inventory"
              },
              "debit": 7500,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب اعتراف منتج زراعي",
                "en": "Gain on agricultural produce recognition"
              },
              "debit": 0,
              "credit": 7500
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 10000,
              "credit": 0
            },
            {
              "account": {
                "ar": "إيراد مبيعات",
                "en": "Sales revenue"
              },
              "debit": 0,
              "credit": 10000
            },
            {
              "account": {
                "ar": "تكلفة المبيعات",
                "en": "Cost of sales"
              },
              "debit": 7500,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخزون حليب",
                "en": "Milk inventory"
              },
              "debit": 0,
              "credit": 7500
            }
          ],
          "ref": "IAS 41:13,28; IAS 2:20,34; IFRS 15"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد نقطة الحصاد.",
          "en": "Identify harvest point."
        },
        {
          "ar": "استخدم تلك التكلفة في IAS2 ثم NRV.",
          "en": "Use deemed cost in IAS2, then NRV."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المنتج الزراعي يقاس في الحصاد FVLCtS، ويصبح ذلك المبلغ تكلفته تحت IAS2 أو المعيار المناسب من هذه النقطة.",
          "en": "Agricultural produce measured FVLCtS at harvest; that amount becomes cost under IAS2/applicable IFRS from that point."
        },
        "trap": {
          "ar": "لا تثبت مكسب الحصاد مرتين إذا سبق قياس المحصول؛ ولا تواصل إعادة قياس المخزون وفق IAS41.",
          "en": "Do not recognise harvest gain twice if produce previously measured or continue IAS41 inventory remeasurement."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "تكلفة الحصاد",
              "en": "Harvest deemed cost"
            },
            {
              "ar": "مكسب قبل التحويل",
              "en": "Pre-transfer gain"
            },
            {
              "ar": "تكلفة بعد المعالجة",
              "en": "Processed cost"
            },
            {
              "ar": "خفض IAS2",
              "en": "IAS2 write-down"
            }
          ],
          "why": {
            "ar": "الـ52,000 انتقلت دون مكسب مزدوج لأن الثمار كانت مثبتة؛ 12,000 فقط زيادة IAS41. بعد الحصاد IAS2: تكلفة60,000 وخفض3,000 إلى57,000.",
            "en": "52,000 transfers without duplicate gain because fruit already recognised; IAS41 gain12,000 only. Post-harvest IAS2 cost60,000 written down3,000 to57,000."
          }
        },
        {
          "steps": [
            {
              "ar": "FVLCtS عند الحصاد",
              "en": "Harvest FVLCtS"
            },
            {
              "ar": "الإيراد",
              "en": "Sales revenue"
            },
            {
              "ar": "هامش بيع مرحلة IAS2",
              "en": "Post-harvest gross margin"
            }
          ],
          "why": {
            "ar": "الحليب عند الحصاد يدخل المخزون بتكلفة7,500 ومكسب IAS41؛ البيع إيراد10,000 وتكلفة7,500. الأبقار أصل حيوي مستقل، لا يشطب الحيوان بسبب الحلب. تكاليف بيع التقدير ليست مدفوعًا مستقلًا ما لم يتحقق.",
            "en": "Milk enters inventory at7,500 and IAS41 gain; sale revenue10,000 and cost7,500. Cows remain separate biological assets. Expected selling costs in valuation are not a separate payment unless incurred."
          }
        }
      ],
      "exam": {
        "ar": "حدد نطاق المعيار وشروط القياس، واعرض FVLCtS والحركة والقيد إن لزم دون عد مزدوج.",
        "en": "Identify scope/measurement criteria and show FVLCtS, movement and journal if required without double-counting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias41-cost-exception",
      "title": {
        "ar": "استثناء عدم موثوقية القيمة العادلة عند البداية",
        "en": "Initial recognition fair-value reliability exception"
      },
      "summary": {
        "ar": "افتراض إمكانية قياس القيمة العادلة لا يدحض إلا عند الاعتراف الأولي للأصل الحيوي إذا الأسعار السوقية المعلنة غير متاحة وبدائل القياس غير موثوقة بوضوح.",
        "en": "Presumed fair value reliability rebuttable only at initial recognition of biological asset when quoted market prices unavailable and alternatives clearly unreliable."
      },
      "rules": [
        {
          "title": {
            "ar": "شروط ضيقة",
            "en": "Narrow conditions"
          },
          "detail": {
            "ar": "لا يكفي غياب سوق نشط أو صعوبة الحساب؛ يلزم عند البداية أن تكون الأسعار المعلنة غير متاحة وطرق قياس القيمة العادلة البديلة غير موثوقة بوضوح. يقاس بالتكلفة ناقص مجمع الإهلاك والانخفاض.",
            "en": "Lack of active market or calculation difficulty insufficient; at inception quoted prices unavailable and alternative FV measurements clearly unreliable. Use cost less accumulated depreciation and impairment."
          },
          "ref": "IAS 41:30–33"
        },
        {
          "title": {
            "ar": "الانتقال إلى FVLCtS",
            "en": "Switch to FVLCtS"
          },
          "detail": {
            "ar": "متى أصبحت القيمة العادلة قابلة للقياس الموثوق، ينتقل إلى FVLCtS في الربح؛ إذا سبَق القياس بهذا النموذج يستمر حتى الاستبعاد ولا يعود للاستثناء لاحقًا.",
            "en": "Once FV reliably measurable, switch to FVLCtS with gain/loss in P/L. If previously measured FVLCtS continue until disposal; do not revert later."
          },
          "ref": "IAS 41:30–31"
        },
        {
          "title": {
            "ar": "المنتج عند الحصاد",
            "en": "Produce at harvest"
          },
          "detail": {
            "ar": "يقاس دائمًا FVLCtS عند الحصاد؛ لا ينطبق استثناء التكلفة على المنتج الزراعي في نقطة الحصاد، إذ يفترض المعيار إمكانية قياسه موثوقًا.",
            "en": "Always measure FVLCtS at harvest; cost exception not for agricultural produce at harvest, presumed reliably measurable."
          },
          "ref": "IAS 41:13,32"
        }
      ],
      "flow": [
        {
          "ar": "اختبر استثناء البداية بدليل قوي على عدم الموثوقية.",
          "en": "Test initial exception with strong reliability evidence."
        },
        {
          "ar": "طبق تكلفة ناقص إهلاك وانخفاض مؤقتًا.",
          "en": "Apply cost less depreciation/impairment while exception applies."
        },
        {
          "ar": "تحول إلى FVLCtS عند الموثوقية ولا ترجع للتكلفة.",
          "en": "Switch to FVLCtS when reliable; no reversal to cost."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "قيمة غير موثوقة في البداية بشروطها",
            "en": "Unreliable FV at inception under criteria"
          },
          "treatment": {
            "ar": "استثناء التكلفة المؤقت.",
            "en": "Temporary cost exception."
          },
          "ref": "IAS 41:30"
        },
        {
          "item": {
            "ar": "أصبح FV موثوقًا",
            "en": "FV becomes reliable"
          },
          "treatment": {
            "ar": "FVLCtS ولا رجوع للتكلفة.",
            "en": "FVLCtS, no return to cost."
          },
          "ref": "IAS 41:30–31"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "أصل حيوي استثنائي ثم أصبح القياس موثوقًا",
            "en": "Exceptional cost asset becomes measurable"
          },
          "prompt": {
            "ar": "أصل حيوي في الاعتراف الأولي يحقق شروط الاستثناء الصارمة موثقة؛ تكلفة نقدية80,000 ريال، لا أسعار سوق معلنة متاحة وبدائل FV غير موثوقة بوضوح. عمر4 سنوات مستقيم وقيمة متبقية صفر؛ بعد سنة إهلاك20,000 وانخفاض لا يوجد. أصبح FV موثوقًا بعد تسجيل إهلاك السنة عند التقرير، FV75,000 وتكاليف بيع5,000. سجل البداية وإهلاك السنة ثم التحول.",
            "en": "Biological asset at inception documented strict exception: cash cost SAR80,000; quoted market prices unavailable and alternatives clearly unreliable. Four-year straight-line life nil residual; after one year depreciation20,000 and no impairment. FV becomes reliable at report after recording year's depreciation, FV75,000/costs to sell5,000. Record inception, year's depreciation then switch."
          },
          "calculation": [
            {
              "math": "80,000 ÷ 4 = 20,000"
            },
            {
              "math": "80,000 − 20,000 = 60,000"
            },
            {
              "math": "75,000 − 5,000 = 70,000"
            },
            {
              "math": "70,000 − 60,000 = 10,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل حيوي — تكلفة",
                "en": "Biological asset — cost"
              },
              "debit": 80000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 80000
            },
            {
              "account": {
                "ar": "مصروف إهلاك",
                "en": "Depreciation expense"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع إهلاك أصل حيوي",
                "en": "Accumulated biological asset depreciation"
              },
              "debit": 0,
              "credit": 20000
            },
            {
              "account": {
                "ar": "مجمع إهلاك — إلغاء عند الانتقال",
                "en": "Accumulated depreciation — eliminate on switch"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل حيوي — تعديل القيمة الإجمالية",
                "en": "Biological asset — adjust gross basis"
              },
              "debit": 0,
              "credit": 10000
            },
            {
              "account": {
                "ar": "مكسب انتقال FVLCtS",
                "en": "FVLCtS switch gain"
              },
              "debit": 0,
              "credit": 10000
            }
          ],
          "ref": "IAS 41:30–31,33"
        }
      ],
      "takeaways": [
        {
          "ar": "اختبر استثناء البداية بدليل قوي على عدم الموثوقية.",
          "en": "Test initial exception with strong reliability evidence."
        },
        {
          "ar": "تحول إلى FVLCtS عند الموثوقية ولا ترجع للتكلفة.",
          "en": "Switch to FVLCtS when reliable; no reversal to cost."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "افتراض إمكانية قياس القيمة العادلة لا يدحض إلا عند الاعتراف الأولي للأصل الحيوي إذا الأسعار السوقية المعلنة غير متاحة وبدائل القياس غير موثوقة بوضوح.",
          "en": "Presumed fair value reliability rebuttable only at initial recognition of biological asset when quoted market prices unavailable and alternatives clearly unreliable."
        },
        "trap": {
          "ar": "غياب السوق النشط وحده لا يبرر التكلفة، ولا تعُد إليها بعد نموذج FVLCtS.",
          "en": "Absence of active market alone does not justify cost; no reverting after FVLCtS."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إهلاك السنة",
              "en": "Annual depreciation"
            },
            {
              "ar": "CA قبل التحول",
              "en": "Pre-switch CA"
            },
            {
              "ar": "FVLCtS",
              "en": "FVLCtS"
            },
            {
              "ar": "المكسب",
              "en": "Switch gain"
            }
          ],
          "why": {
            "ar": "صافي60,000 تحت الاستثناء قبل التحول؛ إلغاء المجمع وتعديل الأصل الإجمالي من80,000 إلى70,000 يعطي مكسب10,000. بعد التحول FVLCtS حتى الاستبعاد. لا استثناء مماثل للمنتج عند الحصاد.",
            "en": "Net60,000 under exception before switch; eliminate accumulated depreciation and reduce gross asset80,000 to70,000 causing gain10,000. FVLCtS thereafter until disposal. No equivalent harvest-produce exception."
          }
        }
      ],
      "exam": {
        "ar": "حدد نطاق المعيار وشروط القياس، واعرض FVLCtS والحركة والقيد إن لزم دون عد مزدوج.",
        "en": "Identify scope/measurement criteria and show FVLCtS, movement and journal if required without double-counting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias41-government-grants",
      "title": {
        "ar": "المنح الحكومية في IAS41 مقابل IAS20",
        "en": "Government grants under IAS41 versus IAS20"
      },
      "summary": {
        "ar": "المنحة المتعلقة بأصل حيوي FVLCtS تخضع لقواعد IAS41 الخاصة؛ النبات الحامل وأصل الاستثناء بالتكلفة يخضعان IAS20.",
        "en": "Grant related to FVLCtS biological asset follows IAS41 specific rules; bearer plant and cost-exception asset grants follow IAS20."
      },
      "rules": [
        {
          "title": {
            "ar": "غير المشروطة",
            "en": "Unconditional grant"
          },
          "detail": {
            "ar": "منحة حكومية غير مشروطة لأصل حيوي يقاس FVLCtS تثبت في الربح أو الخسارة عندما تصبح المنحة مستحقة القبض، لا تؤجل تلقائيًا لتطابق المصروفات.",
            "en": "Unconditional government grant for biological asset measured FVLCtS recognised in P/L when receivable; not automatically deferred to match expenses."
          },
          "ref": "IAS 41:34"
        },
        {
          "title": {
            "ar": "المشروطة",
            "en": "Conditional grant"
          },
          "detail": {
            "ar": "تثبت في الربح عندما، وفقط عندما، تتحقق الشروط، بما في ذلك الامتناع عن نشاط محدد. إذا يشترط رد كامل المنحة عند الإخلال فلا دخل قبل تحقق الشرط؛ إذا تسمح الشروط بالاحتفاظ بجزء متناسب مع الزمن يعترف بذلك الجزء مع تحقق الحق.",
            "en": "Recognise in P/L only when conditions met, including restriction from specified activity. If all repayable upon breach no income until condition satisfied; if terms allow proportional retention over time recognise earned portion as entitlement arises."
          },
          "ref": "IAS 41:35–36"
        },
        {
          "title": {
            "ar": "الحد مع IAS20",
            "en": "Boundary with IAS20"
          },
          "detail": {
            "ar": "إذا المنحة تتعلق بأصل حيوي يقاس بالتكلفة وفق الاستثناء أو نبات حامل IAS16، طبق IAS20 (اعتراف مع تأكد معقول من الشروط والاستلام، وإثبات دخل منهجيًا مع التكاليف ذات الصلة).",
            "en": "For grant related to cost-exception biological asset or IAS16 bearer plant, apply IAS20 (reasonable assurance of conditions and receipt, systematic income with related costs)."
          },
          "ref": "IAS 41:2(c),37–38; IAS 20:7,12"
        }
      ],
      "flow": [
        {
          "ar": "حدد أصل المنحة ونموذج قياسه.",
          "en": "Identify grant-related asset and model."
        },
        {
          "ar": "اختبر الشرط وعدم القابلية للرد أو حق الاحتفاظ.",
          "en": "Test conditions and non-refundability/retention rights."
        },
        {
          "ar": "طبق IAS41 أو IAS20 واعزل المقبوض القابل للرد.",
          "en": "Apply IAS41/IAS20 and separate refundable receipt."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "منحة أصل حيوي FVLCtS",
            "en": "FVLCtS biological grant"
          },
          "treatment": {
            "ar": "IAS41 قواعد خاصة.",
            "en": "IAS41 special rules."
          },
          "ref": "IAS 41:34–36"
        },
        {
          "item": {
            "ar": "منحة نبات حامل",
            "en": "Bearer plant grant"
          },
          "treatment": {
            "ar": "IAS20.",
            "en": "IAS20."
          },
          "ref": "IAS 41:2(c)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "منحة غير مشروطة وأخرى مشروطة",
            "en": "Unconditional and conditional grants"
          },
          "prompt": {
            "ar": "منحة لأغنام FVLCtS غير مشروطة60,000 ريال أصبحت مستحقة القبض قبل التقرير ولم تقبض. منحة مستقلة لقطيع مماثل90,000 دفعت نقدًا أول السنة، يشترط الاحتفاظ بالنشاط3 سنوات ورد كامل المنحة إذا توقفت قبلها؛ بعد سنة لا تحقق نهائيًا ولا حق جزئي. سجل السنة الأولى فقط.",
            "en": "Unconditional FVLCtS sheep grant SAR60,000 became receivable before reporting, not received. Independent similar herd grant90,000 received cash at year's start, must maintain activity three years or repay all; after one year final condition not met and no partial retention. Post year one only."
          },
          "calculation": [
            {
              "math": "60,000"
            },
            {
              "math": "0"
            },
            {
              "math": "90,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "منحة مستحقة",
                "en": "Grant receivable"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل منحة IAS41",
                "en": "IAS41 grant income"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "نقدية — منحة مشروطة",
                "en": "Cash — conditional grant"
              },
              "debit": 90000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام منحة قابلة للرد",
                "en": "Refundable grant liability"
              },
              "debit": 0,
              "credit": 90000
            }
          ],
          "ref": "IAS 41:34–36"
        },
        {
          "title": {
            "ar": "حق احتفاظ تدريجي ومنحة نبات حامل",
            "en": "Proportional retention and bearer-plant grant"
          },
          "prompt": {
            "ar": "منحة كائن حيوي FVLCtS بقيمة120,000 ريال قبضت قبل السنة الحالية وثبتت التزامًا، الشروط تسمح بحق احتفاظ نهائي بربعها عن كل سنة مكتملة من نشاط4 سنوات، وهذا أول عام مكتمل. منحة مستقلة لنبات حامل IAS16 مقدارها40,000 قبضت الآن مع تأكد معقول من الوفاء؛ سياسة دخل مؤجل IAS20، النبات جاهز أول السنة وعمره4 سنوات مستقيم، لا متبقي. سجل حركة المنحتين للسنة دون قيود اقتناء النبات وإهلاكه المثبتة سلفًا.",
            "en": "FVLCtS biological-asset grant SAR120,000 received before current year/recorded liability; terms permit non-refundable retention of quarter for each completed year of four-year activity; first year completed. Separate IAS16 bearer plant grant40,000 cash now, reasonable assurance; IAS20 deferred income policy, plant available from start with four-year straight-line life, nil residual. Record both grant movements for year only, not already-posted plant acquisition/depreciation."
          },
          "calculation": [
            {
              "math": "120,000 ÷ 4 = 30,000"
            },
            {
              "math": "120,000 − 30,000 = 90,000"
            },
            {
              "math": "40,000 ÷ 4 = 10,000"
            },
            {
              "math": "40,000 − 10,000 = 30,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "التزام منحة IAS41",
                "en": "IAS41 grant liability"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل منحة IAS41",
                "en": "IAS41 grant income"
              },
              "debit": 0,
              "credit": 30000
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل منحة مؤجل IAS20",
                "en": "IAS20 deferred grant"
              },
              "debit": 0,
              "credit": 40000
            },
            {
              "account": {
                "ar": "دخل منحة مؤجل — إفراج",
                "en": "Deferred grant — release"
              },
              "debit": 10000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل منحة IAS20",
                "en": "IAS20 grant income"
              },
              "debit": 0,
              "credit": 10000
            }
          ],
          "ref": "IAS 41:35–38; IAS 20:7,12,24–26"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد أصل المنحة ونموذج قياسه.",
          "en": "Identify grant-related asset and model."
        },
        {
          "ar": "طبق IAS41 أو IAS20 واعزل المقبوض القابل للرد.",
          "en": "Apply IAS41/IAS20 and separate refundable receipt."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المنحة المتعلقة بأصل حيوي FVLCtS تخضع لقواعد IAS41 الخاصة؛ النبات الحامل وأصل الاستثناء بالتكلفة يخضعان IAS20.",
          "en": "Grant related to FVLCtS biological asset follows IAS41 specific rules; bearer plant and cost-exception asset grants follow IAS20."
        },
        "trap": {
          "ar": "لا تطبق سياسة تأجيل IAS20 تلقائيًا على منح FVLCtS ولا تعترف بالمشروطة قبل حقها.",
          "en": "Do not automatically defer FVLCtS grants under IAS20 or recognise conditional before entitlement."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "دخل غير مشروط",
              "en": "Unconditional income"
            },
            {
              "ar": "دخل المنحة المشروطة الآن",
              "en": "Conditional income now"
            },
            {
              "ar": "التزام المبلغ المقبوض القابل للرد",
              "en": "Refundable received amount liability"
            }
          ],
          "why": {
            "ar": "غير المشروطة تثبت عندما تستحق القبض؛ المشروطة المدفوعة لا تكون دخلًا بعد سنة إذا الرد الكامل واجب قبل3 سنوات. المبلغ المستلم يظل التزامًا حتى تحقق الشرط.",
            "en": "Unconditional recognised when receivable; paid conditional not income after one year if all refundable until3 years. Receipt remains liability until condition met."
          }
        },
        {
          "steps": [
            {
              "ar": "حصة الحق النهائي IAS41",
              "en": "IAS41 earned retention"
            },
            {
              "ar": "الالتزام المتبقي IAS41",
              "en": "IAS41 remaining liability"
            },
            {
              "ar": "دخل IAS20 المنهجي",
              "en": "IAS20 systematic income"
            },
            {
              "ar": "دخل IAS20 مؤجل متبقٍ",
              "en": "IAS20 deferred balance"
            }
          ],
          "why": {
            "ar": "IAS41 تسمح 30,000 لأن الشروط تمنح حق احتفاظ نهائيًا نسبيًا، وليس لمجرد مرور الزمن في أي منحة. منحة النبات الحامل IAS20 تُفرج 10,000 وفق سياسة الدخل المؤجل على العمر؛ لا تعمم IAS41.",
            "en": "IAS41 30,000 because terms earn non-refundable proportional entitlement, not merely time for every grant. Bearer-plant IAS20 grant release10,000 under deferred-income policy over life; do not generalise IAS41."
          }
        }
      ],
      "exam": {
        "ar": "حدد نطاق المعيار وشروط القياس، واعرض FVLCtS والحركة والقيد إن لزم دون عد مزدوج.",
        "en": "Identify scope/measurement criteria and show FVLCtS, movement and journal if required without double-counting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias41-biological-movements",
      "title": {
        "ar": "حركة الأصول الحيوية والنمو والبيع",
        "en": "Biological asset movements, growth and sale"
      },
      "summary": {
        "ar": "صالح الكمية والحركة بالقيمة؛ اعترف بالتغيرات في FVLCtS قبل الاستبعاد، وافصل الاعتراف بالبيع عن أصل محو القيمة.",
        "en": "Reconcile quantities and value movements; recognise FVLCtS changes before derecognition, separate sales recognition from depletion of carrying value."
      },
      "rules": [
        {
          "title": {
            "ar": "التغير الفيزيائي والسعري",
            "en": "Physical and price changes"
          },
          "detail": {
            "ar": "قد يتغير FVLCtS نتيجة نمو أو تدهور أو تكاثر ومن تغير السعر السوقي. يشجع إفصاح فصل الأثر الفيزيائي والسعري عند الفائدة خاصة دورة إنتاج طويلة؛ لا يخلط مع إيراد البيع.",
            "en": "FVLCtS changes with growth, degeneration, procreation and market price. Disclosure separating physical and price effects encouraged when useful, especially long cycles; distinct from sales revenue."
          },
          "ref": "IAS 41:26,51–52"
        },
        {
          "title": {
            "ar": "البيع والتسويات",
            "en": "Sales and recognition"
          },
          "detail": {
            "ar": "قبل التخلص قس الأصل بالقيمة الملائمة، واعترف بإيراد البيع وفق المعيار المناسب وإلغاء الأصل بقيمته الدفترية. لا تعترف بكامل النقد المقبوض على أنه مكسب إضافي IAS41.",
            "en": "Before disposal measure asset appropriately, recognise sales under relevant standard and derecognise carrying amount. Do not treat all proceeds as extra IAS41 gain."
          },
          "ref": "IAS 41:12,26,50; IFRS 15"
        },
        {
          "title": {
            "ar": "حركة القيمة",
            "en": "Value rollforward"
          },
          "detail": {
            "ar": "افصل الافتتاحي والمشتريات والمواليد أو تغير القيمة، والمبيعات والحصاد وغيرها إلى الإقفال. تجنب تكرار مكسب المواليد في إعادة تقييم الرصيد مرة أخرى.",
            "en": "Separate opening, purchases, birth/valuation gain, sales, harvest and other movements to close. Do not double count newborn gain in later remeasurement."
          },
          "ref": "IAS 41:40,50"
        }
      ],
      "flow": [
        {
          "ar": "صالح العدد والحركات من الافتتاح.",
          "en": "Reconcile quantities and movements from opening."
        },
        {
          "ar": "افصل الولادة والنفوق والشراء والبيع.",
          "en": "Separate births, deaths, purchases, sales."
        },
        {
          "ar": "أعد القياس للمتبقي وافصل هامش البيع.",
          "en": "Remeasure remainder and isolate sale margin."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تغير FVLCtS",
            "en": "FVLCtS movement"
          },
          "treatment": {
            "ar": "ربح أو خسارة.",
            "en": "P/L."
          },
          "ref": "IAS 41:26"
        },
        {
          "item": {
            "ar": "بيع أصل حيوي",
            "en": "Biological asset sale"
          },
          "treatment": {
            "ar": "إيراد ومحو القيمة عند البيع؛ لا تكرر المكاسب.",
            "en": "Revenue and carrying amount removal; no duplicate gains."
          },
          "ref": "IAS 41:50; IFRS 15"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "قطيع يتغير بالولادة والنفوق والبيع",
            "en": "Herd movement with births, deaths and sales"
          },
          "prompt": {
            "ar": "افتتاحي 100 رأس FVLCtS 100,000 ريال. شراء 10 رؤوس بتكلفة وقيمة أولية10,000 دون فرق. ولادة 5 مواليد FVLCtS2,000؛ نفوق 3 رؤوس CA3,000 ولا عائد؛ بيع 20 رأسًا CA22,000 بعد القياس الصحيح في تاريخ البيع مقابل نقد25,000، لا تكاليف بيع فعلية مطلوبة. FVLCtS للرصيد المتبقي نهاية السنة 95,000. سجل الحركات المطلوبة. لا يوجد تعديل قياس منفصل قبل البيع خارج الأرقام المعطاة.",
            "en": "Opening100 heads FVLCtS SAR100,000; buy10 heads cost and initial FVLCtS10,000 no difference; births5 FVLCtS2,000; deaths3 heads CA3,000 no recovery; sell20 heads CA22,000 after appropriate sale-date measurement for cash25,000, no actual selling costs in scope. Closing remaining herd FVLCtS95,000. Post relevant movements. No separate pre-sale valuation gain/loss outside the stated figures."
          },
          "calculation": [
            {
              "math": "100 + 10 + 5 − 3 − 20 = 92"
            },
            {
              "math": "100,000 + 10,000 + 2,000 − 3,000 − 22,000 = 87,000"
            },
            {
              "math": "95,000 − 87,000 = 8,000"
            },
            {
              "math": "25,000 − 22,000 = 3,000"
            },
            {
              "math": "2,000 − 3,000 + 8,000 = 7,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصول حيوية — شراء",
                "en": "Biological assets — purchase"
              },
              "debit": 10000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 10000
            },
            {
              "account": {
                "ar": "أصول حيوية — ولادة",
                "en": "Biological assets — birth"
              },
              "debit": 2000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب اعتراف",
                "en": "Initial gain"
              },
              "debit": 0,
              "credit": 2000
            },
            {
              "account": {
                "ar": "خسارة نفوق",
                "en": "Mortality loss"
              },
              "debit": 3000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصول حيوية — نفوق",
                "en": "Biological assets — mortality"
              },
              "debit": 0,
              "credit": 3000
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 25000,
              "credit": 0
            },
            {
              "account": {
                "ar": "إيراد بيع",
                "en": "Sales revenue"
              },
              "debit": 0,
              "credit": 25000
            },
            {
              "account": {
                "ar": "تكلفة مبيعات",
                "en": "Cost of sales"
              },
              "debit": 22000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصول حيوية — استبعاد",
                "en": "Biological assets — disposal"
              },
              "debit": 0,
              "credit": 22000
            },
            {
              "account": {
                "ar": "أصول حيوية — إعادة قياس",
                "en": "Biological assets — remeasurement"
              },
              "debit": 8000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب FVLCtS",
                "en": "FVLCtS gain"
              },
              "debit": 0,
              "credit": 8000
            }
          ],
          "ref": "IAS 41:12,26–27,50–52"
        }
      ],
      "takeaways": [
        {
          "ar": "صالح العدد والحركات من الافتتاح.",
          "en": "Reconcile quantities and movements from opening."
        },
        {
          "ar": "أعد القياس للمتبقي وافصل هامش البيع.",
          "en": "Remeasure remainder and isolate sale margin."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "صالح الكمية والحركة بالقيمة؛ اعترف بالتغيرات في FVLCtS قبل الاستبعاد، وافصل الاعتراف بالبيع عن أصل محو القيمة.",
          "en": "Reconcile quantities and value movements; recognise FVLCtS changes before derecognition, separate sales recognition from depletion of carrying value."
        },
        "trap": {
          "ar": "لا تعتبر كامل متحصلات بيع الأصل مكسب تحول، ولا تعيد إثبات الولادة مرتين.",
          "en": "Do not treat full sale proceeds as transformation gain or recognise birth twice."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "عدد الإقفال",
              "en": "Closing heads"
            },
            {
              "ar": "CA قبل تقييم الباقي",
              "en": "Pre-remeasurement remaining CA"
            },
            {
              "ar": "مكسب التقييم المتبقي",
              "en": "Remaining herd valuation gain"
            },
            {
              "ar": "هامش البيع",
              "en": "Sale gross margin"
            },
            {
              "ar": "أثر مكاسب وخسائر التحول الظاهرة",
              "en": "Illustrated transformation effect"
            }
          ],
          "why": {
            "ar": "92 رأسًا بقيمة95,000. مكسب التقييم الإضافي8,000 يخص الرصيد المتبقي بعد الحركات، فلا تكرر مكسب المواليد. هامش البيع3,000 منفصل عن صافي أثر التحول7,000 المبين.",
            "en": "92 heads CA95,000. Incremental remeasurement8,000 relates to remaining herd after movements; no duplicate birth gain. Sale margin3,000 distinct from illustrated net transformation7,000."
          }
        }
      ],
      "exam": {
        "ar": "حدد نطاق المعيار وشروط القياس، واعرض FVLCtS والحركة والقيد إن لزم دون عد مزدوج.",
        "en": "Identify scope/measurement criteria and show FVLCtS, movement and journal if required without double-counting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias41-disclosures",
      "title": {
        "ar": "الإفصاح والمصالحة حسب مجموعات الأصول",
        "en": "Group disclosures and reconciliation"
      },
      "summary": {
        "ar": "يعرض IAS41 طبيعة الأنشطة ومجموعات الأصول الحية والمخاطر والمكاسب وحركة القيم، مع معلومات كمية وفق الوقائع؛ لا قيود جديدة للإفصاحات.",
        "en": "IAS41 discloses activity nature, biological asset groups, risks, gains and value movements with quantitative information as applicable; no new journal for notes."
      },
      "rules": [
        {
          "title": {
            "ar": "المجموعات والمخاطر",
            "en": "Groups and risks"
          },
          "detail": {
            "ar": "افصح عن مجموع الربح/الخسارة من الاعتراف الأولي بالأصول والمنتجات والتغيرات في FVLCtS، وصف كل مجموعة وطبيعة الأنشطة والمقاييس غير المالية للكمية بنهاية الفترة والإنتاج. يشجع تمييز مستهلكة/حاملة أو ناضجة/غير ناضجة حسب الملاءمة، مع مراعاة أن النبات الحامل نفسه مستبعد.",
            "en": "Disclose aggregate gains/losses from initial biological asset/produce recognition and FVLCtS changes, describe each group/activity and nonfinancial quantities at year end/output. Encouraged distinction consumable/bearer or mature/immature as useful, noting bearer plants themselves excluded."
          },
          "ref": "IAS 41:40–46"
        },
        {
          "title": {
            "ar": "المصالحات",
            "en": "Reconciliation"
          },
          "detail": {
            "ar": "صالح الافتتاح إلى الإقفال بفصل FVLCtS، المشتريات، المبيعات/المحتفظ للبيع، الحصاد، تجميع الأعمال، الصرف والحركات الأخرى حسب الانطباق. افصح عن قيود الملكية والعهود والالتزامات والمخاطر والاستراتيجية.",
            "en": "Reconcile opening to closing with FVLCtS, purchases, sales/held-for-sale, harvest, combinations, FX and other movements as relevant. Disclose title restrictions/pledges, commitments and risk management."
          },
          "ref": "IAS 41:49–52"
        },
        {
          "title": {
            "ar": "استثناء التكلفة والمنح",
            "en": "Cost exception and grants"
          },
          "detail": {
            "ar": "للأصول المقاسة بالتكلفة استثناءً: وصف وأسباب تعذر FV ونطاق تقدير إن أمكن وإهلاك/انخفاض ومصالحة، وعند تحول القياس سبب وأثر. للمنح IAS41 افصح عن الطبيعة والمدى والشروط غير المستوفاة والالتزامات واحتمال انخفاض المنح جوهريًا.",
            "en": "For cost-exception assets describe and explain unreliability, range if possible, depreciation/impairment and reconciliation, and switching reason/effect. For IAS41 grants disclose nature/extent, unfulfilled conditions/contingencies and expected significant reductions."
          },
          "ref": "IAS 41:54–57"
        }
      ],
      "flow": [
        {
          "ar": "حدد المجموعات والبيانات الكمية ومخاطرها.",
          "en": "Identify groups, quantity data and risks."
        },
        {
          "ar": "صالح الحركة ومجموع المكاسب دون عد مزدوج.",
          "en": "Reconcile movements and aggregate gains without duplication."
        },
        {
          "ar": "أضف إفصاحات الرهن والالتزامات والمنح والاستثناء.",
          "en": "Add title, commitments, grants and exception disclosures."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إفصاح حركة الأصل الحيوي",
            "en": "Biological asset movement disclosure"
          },
          "treatment": {
            "ar": "مصالحة كل حركة.",
            "en": "Reconcile movements separately."
          },
          "ref": "IAS 41:50"
        },
        {
          "item": {
            "ar": "إفصاح السعر والتحول الفيزيائي منفصلًا",
            "en": "Separate price vs physical change disclosure"
          },
          "treatment": {
            "ar": "مشجع عند الفائدة.",
            "en": "Encouraged when useful."
          },
          "ref": "IAS 41:51"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مصالحة أصول حيوية وبيانات المخاطر",
            "en": "Biological asset reconciliation and risks"
          },
          "prompt": {
            "ar": "جميع الحركات مثبتة: افتتاحي أصول حيوية240,000 ريال، مشتريات40,000، مكاسب اعتراف وتغير FVLCtS على الأصول المتبقية المنسوبة للحركة55,000، بيع أصول CA60,000، انتقال محصول إلى المخزون بقيمة30,000، تجميع أعمال20,000، فرق صرف −5,000؛ لا غير ذلك. مكسب اعتراف أولي بمنتج لم يكن مثبتًا سابقًا10,000 مستقل لا يدخل حركة الأصول الحيوية المعطاة. أصول مرهونة CA75,000، التزام شراء حيوي25,000 ومنحة مشروطة قابلة للرد40,000 لم تحقق الشروط. اعرض المصالحة والإفصاح دون قيد.",
            "en": "All movements booked: opening biological assets SAR240,000, purchases40,000, initial/FVLCtS gains on biological assets relating to rollforward55,000, sale CA60,000, harvest transfer30,000, business combination20,000, FX −5,000; no other movement. Independent initial gain on produce not previously recognised10,000 outside provided biological-asset rollforward. Pledged assets CA75,000, biological acquisition commitment25,000, refundable conditional grant40,000 unfulfilled. Draft reconciliation and disclosure only."
          },
          "calculation": [
            {
              "math": "40,000 + 55,000 + 20,000 = 115,000"
            },
            {
              "math": "60,000 + 30,000 + 5,000 = 95,000"
            },
            {
              "math": "240,000 + 115,000 − 95,000 = 260,000"
            },
            {
              "math": "55,000 + 10,000 = 65,000"
            }
          ],
          "journals": [],
          "ref": "IAS 41:40–50,57"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد المجموعات والبيانات الكمية ومخاطرها.",
          "en": "Identify groups, quantity data and risks."
        },
        {
          "ar": "أضف إفصاحات الرهن والالتزامات والمنح والاستثناء.",
          "en": "Add title, commitments, grants and exception disclosures."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يعرض IAS41 طبيعة الأنشطة ومجموعات الأصول الحية والمخاطر والمكاسب وحركة القيم، مع معلومات كمية وفق الوقائع؛ لا قيود جديدة للإفصاحات.",
          "en": "IAS41 discloses activity nature, biological asset groups, risks, gains and value movements with quantitative information as applicable; no new journal for notes."
        },
        "trap": {
          "ar": "لا تضف مكسب المنتج المستقل إلى حركة أصل حيوي غير متعلق به، ولا تكتف بصافي الإقفال وحده.",
          "en": "Do not add independent produce gain to unrelated biological-asset rollforward or disclose only net closing."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إضافات قبل تقييمات أخرى",
              "en": "Additions excl FX/disposals"
            },
            {
              "ar": "نقص وحركة الصرف",
              "en": "Reductions and FX"
            },
            {
              "ar": "إقفال الأصول الحيوية",
              "en": "Closing biological assets"
            },
            {
              "ar": "إجمالي مكاسب IAS41 المُعطاة",
              "en": "Aggregate IAS41 gains provided"
            }
          ],
          "why": {
            "ar": "اعرض كل حركة منفصلة والإقفال260,000، ومجموع مكاسب IAS41 65,000 بما فيها المنتج المستقل10,000 دون إضافته لمصالحة الأصول مرة أخرى. اذكر الرهن75,000 والتزام الشراء25,000 وشروط المنحة غير المستوفاة40,000، وطبيعة المجموعات والكميات والمخاطر بحسب البيانات. لا قيد.",
            "en": "Present each movement separately, closing260,000, and aggregate IAS41 gains65,000 incl independent produce10,000 without adding it again to asset rollforward. Disclose pledge75,000, commitment25,000 and unfulfilled grant40,000, group nature/quantities/risks as data allow. No journal."
          }
        }
      ],
      "exam": {
        "ar": "حدد نطاق المعيار وشروط القياس، واعرض FVLCtS والحركة والقيد إن لزم دون عد مزدوج.",
        "en": "Identify scope/measurement criteria and show FVLCtS, movement and journal if required without double-counting."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
