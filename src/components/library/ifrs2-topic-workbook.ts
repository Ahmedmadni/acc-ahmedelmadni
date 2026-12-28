import type { IfrsTopic } from "./ifrs-topic-workbooks";
/** Original bilingual DipIFR B13 study cases. */
export const ifrs2Topics = [
  {
    "sheet": {
      "id": "ifrs2-scope-classification",
      "title": {
        "ar": "النطاق ونوع التسوية",
        "en": "Scope and settlement classification"
      },
      "summary": {
        "ar": "عندما تحصل المنشأة على سلع أو خدمات مقابل أدوات ملكية أو مبلغ مبني على سعرها، يحدد IFRS 2 قياس المقابل وإثبات حقوق الملكية أو الالتزام.",
        "en": "When goods/services obtained for equity instruments or an amount based on their price, IFRS 2 governs measurement and equity or liability recognition."
      },
      "rules": [
        {
          "title": {
            "ar": "المعاملة",
            "en": "Transaction"
          },
          "detail": {
            "ar": "تشمل السلع والخدمات من الموظفين وغيرهم مقابل أدوات ملكية أو نقد/أصول أخرى تعتمد على سعر أدوات حقوق الملكية، وتشمل خيارات التسوية المحددة بالمعيار.",
            "en": "Includes goods/services from employees and others for equity instruments or cash/other assets whose amount depends on equity prices, including specified settlement choices."
          },
          "ref": "IFRS 2:2"
        },
        {
          "title": {
            "ar": "استثناءات",
            "en": "Exclusions"
          },
          "detail": {
            "ar": "لا يشمل المعاملة مع الطرف بصفته حاملًا لأدوات الملكية فقط، أو إصدار أدوات مقابل السيطرة ضمن اندماج أعمال IFRS 3؛ ولا العقود التي تقع ضمن أحكام الأدوات المالية المحددة في IFRS 9/IAS 32.",
            "en": "Excludes transactions with counterparties acting solely as owners, equity issued for control in IFRS 3 business combination, and contracts within specified IFRS 9/IAS 32 requirements."
          },
          "ref": "IFRS 2:4–6"
        },
        {
          "title": {
            "ar": "الاعتراف",
            "en": "Recognition"
          },
          "detail": {
            "ar": "أثبت السلع عند الحصول عليها والخدمات أثناء تلقيها؛ مقابل حقوق ملكية إذا التسوية ملكية أو التزام إذا النقد. إذا لم تتأهل السلعة/الخدمة كأصل ثبت المصروف.",
            "en": "Recognise goods when obtained and services as received, against equity for equity-settled or liability for cash-settled. Expense unless goods/services qualify as asset."
          },
          "ref": "IFRS 2:7–9"
        }
      ],
      "flow": [
        {
          "ar": "حدد السلعة/الخدمة والمقابل.",
          "en": "Identify goods/services and consideration."
        },
        {
          "ar": "اختبر الاستثناءات وطريقة التسوية.",
          "en": "Assess exceptions and settlement."
        },
        {
          "ar": "حدد الأصل أو المصروف ومقابله.",
          "en": "Determine asset/expense and counterpart."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تسوية ملكية",
            "en": "Equity settled"
          },
          "treatment": {
            "ar": "حقوق ملكية مقابل السلع والخدمات.",
            "en": "Equity for goods/services."
          },
          "ref": "IFRS 2:7"
        },
        {
          "item": {
            "ar": "تسوية نقدية مرتبطة بسعر السهم",
            "en": "Share-linked cash settlement"
          },
          "treatment": {
            "ar": "التزام يعاد قياسه.",
            "en": "Remeasured liability."
          },
          "ref": "IFRS 2:30"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "فرز المعاملات حسب النطاق",
            "en": "Screen transactions by scope"
          },
          "prompt": {
            "ar": "منشأة توافق على مكافأة موظفين نقدًا مرتبطًا بسعر السهم مقدرة 40,000 ريال، وأسهم مقابل خدمة استشارية 30,000، وإصدار أسهم مقابل السيطرة على نشاط تجاري مستقل قدره 400,000، وتوزيع حقوق على كل الملاك بصفتهم ملاكًا فقط بقيمة 10,000. حدد النطاق والتصنيف، لا قيود أو تواريخ تحقق معطاة.",
            "en": "Entity agrees share-price-linked cash staff awards estimated SAR 40,000, shares for consultancy service 30,000, shares issued to acquire control of independent business 400,000, and rights distribution to all owners solely as owners worth 10,000. Classify scope/settlement; no transaction timing or entries given."
          },
          "calculation": [
            {
              "math": "40,000 + 30,000 = 70,000"
            },
            {
              "math": "400,000 → IFRS 3"
            },
            {
              "math": "10,000 outside IFRS 2"
            }
          ],
          "journals": [],
          "ref": "IFRS 2:2,4–7"
        }
      ],
      "takeaways": [
        {
          "ar": "لا يعني كل إصدار سهم IFRS 2.",
          "en": "Not every share issuance is IFRS 2."
        },
        {
          "ar": "السلع والخدمات هي أساس الاعتراف.",
          "en": "Goods/services drive recognition."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المقابل المشترك بالسهم لا يغير طبيعة الخدمة المستلمة.",
          "en": "Share-linked consideration does not change nature of services received."
        },
        "trap": {
          "ar": "لا تسجل المصروف عند وعد غير مكتسب تلقائيًا.",
          "en": "Do not expense an unearned promise automatically."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "معاملات IFRS 2 الاسمية",
              "en": "Indicative IFRS 2 arrangements"
            },
            {
              "ar": "اندماج الأعمال",
              "en": "Business combination"
            },
            {
              "ar": "التوزيع للملاك",
              "en": "Owner distribution"
            }
          ],
          "why": {
            "ar": "مبالغ التسويات تقديرية للتصنيف وليست مصروفًا مثبتًا الآن. الأولى نقدية والثانية ملكية؛ إصدار السيطرة والتوزيع بصفة المالك خارج النطاق.",
            "en": "Amounts indicative for classification, not expense recognised now. First cash-settled, second equity-settled; issue for control and owner distribution outside scope."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN النطاق والتصنيف والأصل أو المصروف قبل الحساب.",
        "en": "EXPLAIN scope, settlement and asset/expense before arithmetic."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs2-equity-measurement",
      "title": {
        "ar": "قياس التسوية بالملكية",
        "en": "Equity-settled measurement"
      },
      "summary": {
        "ar": "الموظفون: يقاس مقابل الخدمة بالقيمة العادلة لأدوات الملكية في تاريخ المنح. غير الموظفين: الأصل قياس القيمة العادلة للسلع أو الخدمات عند استلامها إذا أمكن قياسها بموثوقية.",
        "en": "Employees: measure service using grant-date FV of equity instruments. Non-employees: normally directly measure FV of goods/services when received if reliably estimable."
      },
      "rules": [
        {
          "title": {
            "ar": "الموظفون",
            "en": "Employees"
          },
          "detail": {
            "ar": "لصعوبة قياس خدمات الموظفين مباشرة عادة، استخدم FV أدوات الملكية في تاريخ المنح؛ إذا استحقت فورًا أثبت الخدمة فورًا، وإلا على فترة الاكتساب.",
            "en": "As employee services usually not directly measurable, use grant-date FV of equity instruments; if immediately vested recognise immediately, otherwise over vesting period."
          },
          "ref": "IFRS 2:11–15"
        },
        {
          "title": {
            "ar": "غير الموظفين",
            "en": "Non-employees"
          },
          "detail": {
            "ar": "يفترض أن FV السلع والخدمات يمكن تقديرها بموثوقية، ويقاس بتاريخ الحصول على السلعة أو الخدمة. إذا تعذر نادرًا استخدم FV الأدوات في ذلك التاريخ. راع حالات المقابل غير المحدد.",
            "en": "Presume goods/services FV reliably measurable and measure at date received. If rarely rebutted, use instrument FV at that date. Consider unidentified consideration under specific rules."
          },
          "ref": "IFRS 2:13,13A"
        },
        {
          "title": {
            "ar": "تاريخ المنح",
            "en": "Grant date"
          },
          "detail": {
            "ar": "عندما يوجد فهم مشترك للشروط واتفاق بين الأطراف، وإذا كانت الموافقة لازمة مثل موافقة المساهمين فلا تاريخ منح قبلها. لا تعاد قياس القيمة العادلة للأسهم المكتسبة بالملكية لاحقًا عدا المعالجات المحددة.",
            "en": "When parties agree and share understanding of terms; if required approval such as shareholder approval, grant date not before approval. Grant-date FV not remeasured subsequently except specified treatments."
          },
          "ref": "IFRS 2:Appendix A,23"
        }
      ],
      "flow": [
        {
          "ar": "حدد نوع الطرف وتاريخ القياس.",
          "en": "Identify counterparty and measurement date."
        },
        {
          "ar": "حدد FV الملائمة.",
          "en": "Use applicable FV."
        },
        {
          "ar": "أثبت الخدمة على الفترة أو الأصل عند استلامه.",
          "en": "Recognise service over period or asset on receipt."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "موظف",
            "en": "Employee"
          },
          "treatment": {
            "ar": "FV الأدوات بتاريخ المنح.",
            "en": "Instrument FV at grant date."
          },
          "ref": "IFRS 2:11"
        },
        {
          "item": {
            "ar": "مورد خارجي",
            "en": "External supplier"
          },
          "treatment": {
            "ar": "FV السلع/الخدمات بتاريخ الاستلام عادة.",
            "en": "Goods/services FV on receipt normally."
          },
          "ref": "IFRS 2:13"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "أسهم موظفين مكتسبة فورًا",
            "en": "Immediately vested employee shares"
          },
          "prompt": {
            "ar": "منحت منشأة 100 موظف كل منهم 200 سهم مكتسب فورًا تقديرًا لخدماتهم السابقة. FV السهم في تاريخ المنح 12 ريالًا، وبعد شهر 15 ريالًا. لا شروط أخرى. سجل المصروف في تاريخ المنح فقط.",
            "en": "Entity grants 100 employees 200 immediately vested shares each for past services. Grant-date FV per share SAR 12, one month later 15. No other conditions. Journal grant-date expense only."
          },
          "calculation": [
            {
              "math": "100 × 200 = 20,000"
            },
            {
              "math": "20,000 × 12 = 240,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف تعويض العاملين",
                "en": "Employee compensation expense"
              },
              "debit": 240000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية – مدفوعات بالأسهم",
                "en": "Equity – share-based payment"
              },
              "debit": 0,
              "credit": 240000
            }
          ],
          "ref": "IFRS 2:11,14"
        },
        {
          "title": {
            "ar": "معدات مقابل أسهم لمورد خارجي",
            "en": "Equipment for shares to external supplier"
          },
          "prompt": {
            "ar": "حصلت المنشأة على معدات جاهزة للاستعمال من مورد غير موظف مقابل 5,000 سهم. القيمة المعلنة للأسهم عند تفاوض سابق 85,000 ريال، لكن بتاريخ الاستلام تساوي القيمة العادلة الإجمالية للأسهم والقيمة العادلة المستقلة الموثوقة للمعدات 80,000 ريال. لا سلع أو خدمات أخرى أو مقابل آخر، والمعدات تستوفي IAS 16. سجل الاستلام.",
            "en": "Entity receives ready-to-use equipment from non-employee supplier for 5,000 shares. Quoted value of shares at earlier negotiation was SAR 85,000, but on receipt their total fair value and independently reliable equipment fair value both equal SAR 80,000. No other goods/services or consideration; the equipment qualifies under IAS 16. Journal receipt."
          },
          "calculation": [
            {
              "math": "80,000"
            },
            {
              "math": "80,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "معدات PPE",
                "en": "Equipment"
              },
              "debit": 80000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية – إصدار مقابل معدات",
                "en": "Equity – issue for equipment"
              },
              "debit": 0,
              "credit": 80000
            }
          ],
          "ref": "IFRS 2:7–8,13,13A; IAS 16"
        }
      ],
      "takeaways": [
        {
          "ar": "تاريخ المنح ليس تاريخ الدفع.",
          "en": "Grant date is not settlement date."
        },
        {
          "ar": "الأصل المؤهل لا يصبح مصروفًا بسبب المقابل بالأسهم.",
          "en": "Qualifying asset does not become an expense merely because shares issued."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "القياس يتبع نوع المقابل والخدمة.",
          "en": "Measurement follows nature of consideration/services."
        },
        "trap": {
          "ar": "لا تعيد قياس المنح للموظف بسعر لاحق.",
          "en": "Do not remeasure employee equity award at later price."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "عدد الأسهم",
              "en": "Share count"
            },
            {
              "ar": "المقابل المثبت",
              "en": "Recognised amount"
            }
          ],
          "why": {
            "ar": "المنح مكتسبة فورًا، فلا فترة خدمة مستقبلية. FV اللاحقة 15 لا تعيد قياس مصروف منح ملكية.",
            "en": "Immediately vested; no future service period. Later FV 15 does not remeasure equity award expense."
          }
        },
        {
          "steps": [
            {
              "ar": "قيمة المعدات الموثوقة",
              "en": "Reliable equipment value"
            },
            {
              "ar": "مقابل حقوق الملكية",
              "en": "Equity consideration"
            }
          ],
          "why": {
            "ar": "الأصل غير الموظف يقاس مباشرة بقيمة السلع عند استلامها إذا موثوقة. لو دلت الوقائع على خدمات غير محددة إضافية يلزم IFRS 2:13A؛ لا يفترض ذلك هنا، ولا مصروف فوري لمعدات تستوفي IAS 16.",
            "en": "Non-employee transaction normally directly measures goods FV at receipt if reliable. Evidence of additional unidentified services would trigger IFRS 2:13A; not assumed here. Equipment qualifying under IAS 16 is not immediate expense."
          }
        }
      ],
      "exam": {
        "ar": "SHOW تاريخ القياس والمبلغ، EXPLAIN سبب الأصل أو المصروف.",
        "en": "SHOW measurement date/amount, EXPLAIN asset or expense."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs2-vesting-conditions",
      "title": {
        "ar": "شروط الاكتساب والسوق",
        "en": "Vesting and market conditions"
      },
      "summary": {
        "ar": "شروط الخدمة والأداء غير السوقي تدخل عدد الأدوات المتوقع اكتسابها؛ شروط السوق وغير الاكتساب تدخل FV عند المنح، ولا تعدل لمجرد فشلها إذا تحققت باقي الشروط.",
        "en": "Service and non-market performance conditions affect expected vesting quantity; market and non-vesting conditions enter grant-date FV; no adjustment solely for failure if other vesting conditions fulfilled."
      },
      "rules": [
        {
          "title": {
            "ar": "شرط الخدمة وغير السوقي",
            "en": "Service and non-market performance"
          },
          "detail": {
            "ar": "شرط الخدمة يتطلب فترة عمل؛ شرط الأداء يتضمن خدمة وهدف أداء أثناء الخدمة. غير السوقي مثل هدف أرباح التشغيل يعدل العدد المتوقع ثم العدد المكتسب فعليًا عند النهاية.",
            "en": "Service condition requires service period; performance includes service and target during service. Non-market target such as operating profit adjusts expected count and actual vested count at vesting date."
          },
          "ref": "IFRS 2:19–20, Appendix A"
        },
        {
          "title": {
            "ar": "شرط السوق",
            "en": "Market condition"
          },
          "detail": {
            "ar": "مثل هدف سعر السهم مع شرط الخدمة: يدخل أثره FV عند المنح، فلا يعكس المصروف عند فشله إذا حققت شروط الاكتساب الأخرى غير السوقية.",
            "en": "Share price target with service: included in grant FV; no reversal on failure if other non-market vesting conditions met."
          },
          "ref": "IFRS 2:21"
        },
        {
          "title": {
            "ar": "غير الاكتساب",
            "en": "Non-vesting conditions"
          },
          "detail": {
            "ar": "الشروط التي ليست شروط اكتساب تدخل FV عند المنح؛ إذا اختار الطرف عدم استيفاء شرط غير اكتساب يستطيع التحكم فيه خلال فترة الاكتساب يعالج كإلغاء وفق 28A.",
            "en": "Conditions not vesting conditions enter grant FV; party's choice not to meet controllable non-vesting condition during vesting is cancellation under 28A."
          },
          "ref": "IFRS 2:21A,28A"
        }
      ],
      "flow": [
        {
          "ar": "صنّف الشرط قبل الحساب.",
          "en": "Classify condition first."
        },
        {
          "ar": "حدد مدخل FV أو العدد المتوقع.",
          "en": "Determine FV input versus expected count."
        },
        {
          "ar": "طبق النتائج عند تحقق الخدمة والأداء.",
          "en": "Apply outcome upon service/performance."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "هدف أرباح مع خدمة",
            "en": "Profit target with service"
          },
          "treatment": {
            "ar": "غير سوقي؛ تعديل العدد.",
            "en": "Non-market; adjust count."
          },
          "ref": "IFRS 2:19–20"
        },
        {
          "item": {
            "ar": "هدف سعر سهم مع خدمة",
            "en": "Share-price target with service"
          },
          "treatment": {
            "ar": "سوقي؛ داخل FV المنح.",
            "en": "Market; in grant FV."
          },
          "ref": "IFRS 2:21"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "فشل هدفين بنتيجتين مختلفتين",
            "en": "Two failed targets, two accounting outcomes"
          },
          "prompt": {
            "ar": "خطتان مستقلتان ملكية لكل منهما 10 موظفين ×100 خيار، خدمة سنة واحدة أتمها الجميع. خطة A هدف سعر سهم (سوقي) لم يتحقق، Grant FV محسوبة 6 ريالات لكل خيار بعد الشرط السوقي. خطة B هدف أرباح تشغيلية غير سوقي لم يتحقق، Grant FV 8 ريالات للخيار. في بداية السنة لا أرصدة. سجل المطلوب في نهاية السنة.",
            "en": "Independent equity plans each 10 employees ×100 options, one-year service completed by all. A share-price market target fails, grant FV SAR 6/option reflecting market target. B non-market operating profit target fails, grant FV 8/option. No opening balances. Journal end-year requirement."
          },
          "calculation": [
            {
              "math": "10 × 100 × 6 = 6,000"
            },
            {
              "math": "0 × 100 × 8 = 0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف العاملين – A",
                "en": "Employee expense – A"
              },
              "debit": 6000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية – A",
                "en": "Equity – A"
              },
              "debit": 0,
              "credit": 6000
            }
          ],
          "ref": "IFRS 2:19–21"
        }
      ],
      "takeaways": [
        {
          "ar": "فشل السوقي لا يعني صفر مصروف.",
          "en": "Market failure does not mean zero expense."
        },
        {
          "ar": "فشل شرط خدمة أو غير سوقي يغير العدد.",
          "en": "Failure of service or non-market condition changes count."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يفصل المعيار شروط التسعير عن شروط استحقاق العدد.",
          "en": "Standard separates pricing conditions from quantity vesting conditions."
        },
        "trap": {
          "ar": "لا تضرب FV السوقية باحتمال فشل السوق مرة ثانية.",
          "en": "Do not double adjust market FV for market failure."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "خطة A مصروف",
              "en": "Plan A expense"
            },
            {
              "ar": "خطة B عدد مكتسب فعلي",
              "en": "Plan B actual vested quantity"
            }
          ],
          "why": {
            "ar": "السوقي في FV المنح، وخدمة A متحققة فلا عكس لمجرد عدم بلوغ السعر. غير السوقي B يحدد العدد الذي أصبح صفرًا؛ لا مصروف مع عدم تحقق الشرط في نهاية السنة.",
            "en": "Market target built into grant FV; A completed service so no reversal merely due target failure. B non-market determines count now zero; no expense on failed vesting at year end."
          }
        }
      ],
      "exam": {
        "ar": "SHOW العدد والقيمة والشرط، ثم EXPLAIN الفرق.",
        "en": "SHOW count, FV and condition; EXPLAIN difference."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs2-cumulative-trueup",
      "title": {
        "ar": "المصروف التراكمي والتسوية السنوية",
        "en": "Cumulative expense and annual true-up"
      },
      "summary": {
        "ar": "احسب المطلوب تراكميًا حتى تاريخ التقرير = عدد المتوقع اكتسابه × قيمة المنح × الخدمة المنقضية؛ مصروف الفترة هو الفرق عن المثبت سابقًا.",
        "en": "Required cumulative amount = expected vested count × grant FV × elapsed service; current-period expense is change from amount previously recognised."
      },
      "rules": [
        {
          "title": {
            "ar": "توقعات العدد",
            "en": "Expected vesting count"
          },
          "detail": {
            "ar": "حدّث التقديرات لشروط الخدمة وغير السوقية في كل تقرير؛ عند تاريخ الاكتساب استخدم العدد الفعلي المكتسب. لا تعاد قياس FV المنح.",
            "en": "Update estimates of service/non-market conditions at each reporting date; at vesting use actual vested count. Grant FV unchanged."
          },
          "ref": "IFRS 2:19–20"
        },
        {
          "title": {
            "ar": "الاعتراف على الفترة",
            "en": "Over vesting period"
          },
          "detail": {
            "ar": "إذا قدمت الخدمات خلال فترة اكتساب، أثبتها كلما تلقيتها مع الزيادة المقابلة في حقوق الملكية؛ يمكن أن يكون تعديل المصروف اللاحق عكسيًا عند انخفاض المتوقع.",
            "en": "If service rendered over vesting period, recognise as provided with equity increase; subsequent expense adjustment may reverse when expected count drops."
          },
          "ref": "IFRS 2:15,20"
        },
        {
          "title": {
            "ar": "بعد الاكتساب",
            "en": "After vesting"
          },
          "detail": {
            "ar": "بعد تاريخ اكتساب أدوات الملكية لا تعدل إجمالي حقوق الملكية بسبب عدم ممارسة الخيارات أو مصادرتها بعد الاكتساب، وإن أمكن تحويل داخل حقوق الملكية.",
            "en": "After equity instruments vest, no adjustment to total equity for unexercised options or post-vesting forfeiture, although transfers within equity permitted."
          },
          "ref": "IFRS 2:23"
        }
      ],
      "flow": [
        {
          "ar": "حدد العدد المتوقع والفترة المنقضية.",
          "en": "Identify expected count and elapsed service."
        },
        {
          "ar": "احسب الرصيد التراكمي.",
          "en": "Compute cumulative balance."
        },
        {
          "ar": "اطرح رصيد الفترة السابقة.",
          "en": "Subtract previous cumulative amount."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تغير عدد متوقع",
            "en": "Expected count change"
          },
          "treatment": {
            "ar": "True-up تراكمي.",
            "en": "Cumulative true-up."
          },
          "ref": "IFRS 2:20"
        },
        {
          "item": {
            "ar": "خيار مكتسب لم يمارس",
            "en": "Vested option unexercised"
          },
          "treatment": {
            "ar": "لا عكس لإجمالي حقوق الملكية.",
            "en": "No reversal of total equity."
          },
          "ref": "IFRS 2:23"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "منحة 3 سنوات وتغير التوقعات",
            "en": "Three-year award with changing estimates"
          },
          "prompt": {
            "ar": "منحت 100 موظف 100 خيار لكل منهم مقابل خدمة 3 سنوات، FV خيار المنح 9 ريالات. نهاية سنة1 توقع بقاء 90، سنة2 توقع 80، نهاية سنة3 بقي فعليًا 75 واكتسبوا. بعد الاكتساب انقضت بعض الخيارات بلا ممارسة. احسب المصروف والرصيد لكل سنة ثم وضح أثر الانقضاء.",
            "en": "Granted 100 staff 100 options each for three-year service, grant FV SAR 9. Year1 expected 90 employees, year2 expected 80, year3 actual 75 vest. After vesting some options expire unexercised. Compute annual expense/cumulative balances and explain expiry."
          },
          "calculation": [
            {
              "math": "90 × 100 × 9 × 1/3 = 27,000"
            },
            {
              "math": "80 × 100 × 9 × 2/3 = 48,000"
            },
            {
              "math": "48,000 − 27,000 = 21,000"
            },
            {
              "math": "75 × 100 × 9 = 67,500"
            },
            {
              "math": "67,500 − 48,000 = 19,500"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف سنة1",
                "en": "Year 1 expense"
              },
              "debit": 27000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية",
                "en": "Equity"
              },
              "debit": 0,
              "credit": 27000
            },
            {
              "account": {
                "ar": "مصروف سنة2",
                "en": "Year 2 expense"
              },
              "debit": 21000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية",
                "en": "Equity"
              },
              "debit": 0,
              "credit": 21000
            },
            {
              "account": {
                "ar": "مصروف سنة3",
                "en": "Year 3 expense"
              },
              "debit": 19500,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية",
                "en": "Equity"
              },
              "debit": 0,
              "credit": 19500
            }
          ],
          "ref": "IFRS 2:15,19–20,23"
        }
      ],
      "takeaways": [
        {
          "ar": "احسب تراكميًا لا كل سنة بمعزل.",
          "en": "Compute cumulatively, not each year independently."
        },
        {
          "ar": "لا عكس بعد الاكتساب لمجرد الانقضاء.",
          "en": "No reversal merely for expiry after vesting."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التراكمي يتبع الخدمة المستلمة حتى التاريخ.",
          "en": "Cumulative measurement follows service received to date."
        },
        "trap": {
          "ar": "لا تستخدم FV لاحقة للمنحة الملكية.",
          "en": "Do not use later FV in equity award."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "التراكمي سنة1",
              "en": "Year 1 cumulative"
            },
            {
              "ar": "التراكمي سنة2",
              "en": "Year 2 cumulative"
            },
            {
              "ar": "مصروف سنة2",
              "en": "Year 2 expense"
            },
            {
              "ar": "التراكمي سنة3",
              "en": "Year 3 cumulative"
            },
            {
              "ar": "مصروف سنة3",
              "en": "Year 3 expense"
            }
          ],
          "why": {
            "ar": "المصروف السنوي هو التغير في التراكمي. لا يعكس 67,500 أو أي جزء منه بعد الاكتساب لمجرد عدم الممارسة؛ تحويل داخلي اختياري فقط.",
            "en": "Annual expense is cumulative change. Do not reverse 67,500 or part solely for non-exercise after vesting; optional internal equity transfer only."
          }
        }
      ],
      "exam": {
        "ar": "SHOW تراكمي كل سنة والفارق.",
        "en": "SHOW each cumulative and movement."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs2-cash-settlement",
      "title": {
        "ar": "التسوية النقدية وإعادة القياس",
        "en": "Cash settlement and remeasurement"
      },
      "summary": {
        "ar": "أثبت الالتزام بالقيمة العادلة له وأعد قياسه في كل تقرير وحتى السداد، مع أثر التغير في P/L.",
        "en": "Recognise liability at its FV and remeasure each reporting date and settlement, changes in P/L."
      },
      "rules": [
        {
          "title": {
            "ar": "قياس الالتزام",
            "en": "Liability measurement"
          },
          "detail": {
            "ar": "مع الحقوق النقدية المبنية على سعر السهم استخدم FV للالتزام في كل تاريخ تقرير حتى التسوية، وتأخذ الخدمة المكتسبة حتى التاريخ في الاعتبار.",
            "en": "For share-linked cash rights use liability FV each reporting date until settlement, taking services received to date into account."
          },
          "ref": "IFRS 2:30–33"
        },
        {
          "title": {
            "ar": "الشروط",
            "en": "Conditions"
          },
          "detail": {
            "ar": "شروط الخدمة وغير السوقية تعدل عدد الحقوق المتوقع اكتسابها، والسوقية وغير الاكتساب تدخل FV لكل إعادة قياس وفق قواعده.",
            "en": "Service/non-market conditions adjust expected vesting count; market/non-vesting conditions incorporated in FV at each remeasurement per rules."
          },
          "ref": "IFRS 2:33A–33D"
        },
        {
          "title": {
            "ar": "التسوية",
            "en": "Settlement"
          },
          "detail": {
            "ar": "أعد القياس عند السداد حتى مبلغ النقد الفعلي، ثم ألغ الالتزام؛ إجمالي المصروف التراكمي للحقوق المسددة يساوي النقد عندما تكون خدمات مصروفة.",
            "en": "Remeasure at settlement to actual cash paid, then derecognise liability; aggregate expense for settled rights equals cash where services expensed."
          },
          "ref": "IFRS 2:30,33D"
        }
      ],
      "flow": [
        {
          "ar": "حدد FV الالتزام في التاريخ الحالي.",
          "en": "Determine current liability FV."
        },
        {
          "ar": "طبق العدد والخدمة المنقضية.",
          "en": "Apply count and service elapsed."
        },
        {
          "ar": "سجل الفرق ثم السداد في تاريخه.",
          "en": "Post movement then settlement on date."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "ملكية",
            "en": "Equity"
          },
          "treatment": {
            "ar": "FV تاريخ المنح لا إعادة قياس.",
            "en": "Grant FV, no remeasurement."
          },
          "ref": "IFRS 2:11"
        },
        {
          "item": {
            "ar": "نقدي",
            "en": "Cash"
          },
          "treatment": {
            "ar": "FV في كل تقرير وتسوية.",
            "en": "FV at each report and settlement."
          },
          "ref": "IFRS 2:30"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حقوق نقدية لمدة سنتين ثم تسوية",
            "en": "Two-year cash rights then settlement"
          },
          "prompt": {
            "ar": "منحت 50 موظفًا كل منهم 100 حق ارتفاع سهم نقدي مقابل خدمة سنتين. نهاية سنة1 المتوقع 48 وFV الحق 10 ريالات. نهاية سنة2 بقي 45 واكتسبوا، FV الحق 14. سددت الحقوق كلها بعد الاكتساب عند قيمة 16 ريالًا للحق. لا رصيد سابق. سجل الأقساط والقياس عند السداد والقيد.",
            "en": "Granted 50 employees 100 cash share appreciation rights each over two-year service. Year1 expected 48, FV SAR 10; year2 actual vested 45, FV 14. All settled after vesting at 16 per right. No prior balance. Journal expenses, settlement remeasurement and payment."
          },
          "calculation": [
            {
              "math": "48 × 100 × 10 × 1/2 = 24,000"
            },
            {
              "math": "45 × 100 × 14 = 63,000"
            },
            {
              "math": "63,000 − 24,000 = 39,000"
            },
            {
              "math": "45 × 100 × 16 = 72,000"
            },
            {
              "math": "72,000 − 63,000 = 9,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف سنة1",
                "en": "Year1 expense"
              },
              "debit": 24000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام مدفوعات بالأسهم",
                "en": "Share-based liability"
              },
              "debit": 0,
              "credit": 24000
            },
            {
              "account": {
                "ar": "مصروف سنة2",
                "en": "Year2 expense"
              },
              "debit": 39000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام مدفوعات بالأسهم",
                "en": "Share-based liability"
              },
              "debit": 0,
              "credit": 39000
            },
            {
              "account": {
                "ar": "مصروف إعادة القياس",
                "en": "Remeasurement expense"
              },
              "debit": 9000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام مدفوعات بالأسهم",
                "en": "Share-based liability"
              },
              "debit": 0,
              "credit": 9000
            },
            {
              "account": {
                "ar": "التزام مدفوعات بالأسهم",
                "en": "Share-based liability"
              },
              "debit": 72000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 72000
            }
          ],
          "ref": "IFRS 2:30–33D"
        }
      ],
      "takeaways": [
        {
          "ar": "FV النقدية متغيرة حتى السداد.",
          "en": "Cash FV changes until settlement."
        },
        {
          "ar": "التزام مكتسب ليس حقوق ملكية.",
          "en": "Vested cash liability is not equity."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "القيمة النقدية المستقبلية تتغير مع مؤشرات السهم.",
          "en": "Future cash amount moves with equity-linked metrics."
        },
        "trap": {
          "ar": "لا تثبت قيمة المنح للنقدي دون إعادة قياس.",
          "en": "Do not freeze grant-date FV for cash awards."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "التزام سنة1",
              "en": "Year1 liability"
            },
            {
              "ar": "التزام سنة2",
              "en": "Year2 liability"
            },
            {
              "ar": "مصروف سنة2",
              "en": "Year2 expense"
            },
            {
              "ar": "مبلغ السداد",
              "en": "Settlement cash"
            },
            {
              "ar": "مصروف إعادة القياس",
              "en": "Remeasurement expense"
            }
          ],
          "why": {
            "ar": "التزام نقدي يعاد قياسه حتى بعد الاكتساب في تاريخ الدفع؛ مجموع مصروف 72,000 يوافق النقد ويصبح الالتزام صفرًا.",
            "en": "Cash liability remeasured even after vesting at payment date; total expense 72,000 equals cash and liability closes nil."
          }
        }
      ],
      "exam": {
        "ar": "SHOW رصيد التزام كل تاريخ ثم الفارق والسداد.",
        "en": "SHOW liability each date then movement and payment."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs2-choice-arrangements",
      "title": {
        "ar": "بدائل التسوية واختيار الطرف",
        "en": "Settlement alternatives and party choice"
      },
      "summary": {
        "ar": "إذا اختار الطرف المقابل النقد أو الأسهم، يكون الترتيب أداة مركبة غالبًا؛ وإن اختارت المنشأة فاختبر هل عليها واجب حالي بالتسوية النقدية.",
        "en": "Counterparty choice of cash/equity generally creates compound instrument; entity choice requires assessment of present cash-settlement obligation."
      },
      "rules": [
        {
          "title": {
            "ar": "اختيار الطرف المقابل",
            "en": "Counterparty choice"
          },
          "detail": {
            "ar": "حق المطالبة بالنقد مكون التزام، وحق اختيار أدوات ملكية مكون ملكية. في الموظفين يقاس مكون الدين أولًا ثم الملكية بالفرق في FV المركبة بتاريخ المنح، مع إعادة قياس الالتزام؛ وقد يكون مكون الملكية صفرًا.",
            "en": "Right to demand cash is debt component, equity choice equity component. For employees measure debt component first then equity component as residual of compound FV at grant; debt remeasured; equity component may be nil."
          },
          "ref": "IFRS 2:35–38"
        },
        {
          "title": {
            "ar": "تسوية الأداة المركبة",
            "en": "Settlement of compound arrangement"
          },
          "detail": {
            "ar": "أعد قياس الالتزام قبل التسوية؛ إذا اختار الأسهم انقل الالتزام مباشرة إلى الملكية، وإذا اختار النقد أطفئ الالتزام مع بقاء مكون الملكية المثبت (يمكن تحويله داخل الملكية).",
            "en": "Remeasure liability before settlement. If shares selected transfer liability directly to equity; if cash selected extinguish liability and retain recognised equity component (within-equity transfer permitted)."
          },
          "ref": "IFRS 2:39–40"
        },
        {
          "title": {
            "ar": "اختيار المنشأة",
            "en": "Entity choice"
          },
          "detail": {
            "ar": "إذا كان للبديل النقدي واجب حالي (بديل الملكية لا مضمون تجاري أو ممارسة/سياسة معلنة نقدية أو عادة الاستجابة لطلب النقد) تعامل كنقدي. وإلا تعامل كملكية. عند التسوية نقدًا في الحالة الملكية عالج الدفع كإعادة شراء أدوات ملكية باستثناء دفع قيمة بديل أعلى، يثبت الفرق الإضافي مصروفًا وفق المتطلبات.",
            "en": "If present obligation to settle cash (equity choice lacks commercial substance or established cash practice/stated policy or generally settles cash when asked), cash-settled; otherwise equity-settled. If cash chosen for equity-settled case treat payment as equity repurchase except extra value of higher alternative expensed per requirements."
          },
          "ref": "IFRS 2:41–43"
        }
      ],
      "flow": [
        {
          "ar": "حدد صاحب الخيار.",
          "en": "Identify who holds choice."
        },
        {
          "ar": "الطرف المقابل: افصل الالتزام والملكية.",
          "en": "Counterparty: split debt and equity."
        },
        {
          "ar": "المنشأة: اختبر واجبًا حاليًا ثم التسوية.",
          "en": "Entity: assess present obligation then settlement."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "اختيار الموظف",
            "en": "Employee choice"
          },
          "treatment": {
            "ar": "أداة مركبة.",
            "en": "Compound instrument."
          },
          "ref": "IFRS 2:35"
        },
        {
          "item": {
            "ar": "اختيار المنشأة ولا واجب نقدي",
            "en": "Entity choice, no cash obligation"
          },
          "treatment": {
            "ar": "ملكية عادة.",
            "en": "Equity normally."
          },
          "ref": "IFRS 2:41–43"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "اختيار الموظف أداة مركبة",
            "en": "Employee choice compound award"
          },
          "prompt": {
            "ar": "موظف يمكنه الاختيار بعد سنة خدمة مكتملة بين نقد مرتبط بالسهم أو أسهم. في تاريخ المنح FV المركبة 70,000 ريال، منها بديل نقدي 50,000 ومكون ملكية متبقٍ 20,000. في نهاية سنة الخدمة FV الالتزام 60,000؛ اختار النقد وسدد فورًا. لا رصيد أولي أو شروط أخرى. سجل الخدمة والسداد.",
            "en": "Employee may choose after one year completed service between share-linked cash or shares. Grant-date compound FV SAR 70,000, of which cash alternative 50,000 and residual equity 20,000. End service-year liability FV 60,000; elects cash paid immediately. No opening balance or other conditions. Journal service and payment."
          },
          "calculation": [
            {
              "math": "70,000 − 50,000 = 20,000"
            },
            {
              "math": "60,000"
            },
            {
              "math": "60,000 + 20,000 = 80,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف الموظف",
                "en": "Employee expense"
              },
              "debit": 80000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام نقدي",
                "en": "Cash liability"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "مكون ملكية",
                "en": "Equity component"
              },
              "debit": 0,
              "credit": 20000
            },
            {
              "account": {
                "ar": "التزام نقدي",
                "en": "Cash liability"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 60000
            }
          ],
          "ref": "IFRS 2:35–40"
        },
        {
          "title": {
            "ar": "اختيار المنشأة مع واجب نقدي وبدونه",
            "en": "Entity choice with and without cash obligation"
          },
          "prompt": {
            "ar": "خطتان مستقلتان بخدمة سنة مكتملة. في A المنشأة تختار ولكن لها سياسة معلنة وملزمة بالتسوية النقدية عادة؛ FV الالتزام في نهاية السنة 45,000 ريال. في B المنشأة تختار نقدًا أو أسهمًا ذات مضمون تجاري ولا سياسة أو ممارسة نقدية ولا واجب حالي. Grant FV الأسهم 40,000؛ في نهاية السنة بديل الأسهم FV 48,000 والنقد 47,000، اختارت النقد ودفعته. لا أرصدة سابقة. سجل A قياس الالتزام فقط وB المصروف والتسوية.",
            "en": "Independent one-year completed plans. A entity chooses but stated policy creates present cash settlement obligation; year-end liability FV SAR 45,000. B entity chooses cash or commercially substantive shares without policy/practice or present cash obligation. Grant-date equity FV 40,000; end-year equity alternative FV 48,000 and cash 47,000, entity elects cash paid. No opening balances. Journal A liability measurement only, B expense and settlement."
          },
          "calculation": [
            {
              "math": "45,000"
            },
            {
              "math": "40,000"
            },
            {
              "math": "47,000 < 48,000"
            },
            {
              "math": "47,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "A مصروف",
                "en": "A expense"
              },
              "debit": 45000,
              "credit": 0
            },
            {
              "account": {
                "ar": "A التزام",
                "en": "A liability"
              },
              "debit": 0,
              "credit": 45000
            },
            {
              "account": {
                "ar": "B مصروف",
                "en": "B expense"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "B حقوق ملكية",
                "en": "B equity"
              },
              "debit": 0,
              "credit": 40000
            },
            {
              "account": {
                "ar": "B خصم حقوق ملكية",
                "en": "B equity deduction"
              },
              "debit": 47000,
              "credit": 0
            },
            {
              "account": {
                "ar": "B نقد",
                "en": "B cash"
              },
              "debit": 0,
              "credit": 47000
            }
          ],
          "ref": "IFRS 2:41–43"
        }
      ],
      "takeaways": [
        {
          "ar": "صاحب الخيار هو أول سؤال.",
          "en": "Choice-holder is the first question."
        },
        {
          "ar": "الواجب النقدي الحالي يتجاوز التسمية التعاقدية.",
          "en": "Present cash obligation overrides label."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الاختيار قد ينشئ التزامًا أو مكونًا إضافيًا بالملكية.",
          "en": "Choice can create debt or additional equity component."
        },
        "trap": {
          "ar": "لا تفترض كل خيار منشأة ملكية.",
          "en": "Do not assume all entity choices are equity."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "مكون الملكية",
              "en": "Equity component"
            },
            {
              "ar": "التزام نهاية السنة",
              "en": "Year-end liability"
            },
            {
              "ar": "إجمالي المصروف",
              "en": "Total expense"
            }
          ],
          "why": {
            "ar": "الالتزام يعاد قياسه، الملكية مثبتة على أساس تاريخ المنح. اختيار النقد لا يعكس الملكية 20,000؛ وإن اختار الأسهم لنُقل الالتزام إلى الملكية بعد إعادة القياس.",
            "en": "Debt remeasured, equity fixed at grant. Cash election does not reverse equity 20,000; equity election would transfer remeasured liability to equity."
          }
        },
        {
          "steps": [
            {
              "ar": "A مصروف والتزام",
              "en": "A expense and liability"
            },
            {
              "ar": "B مصروف",
              "en": "B expense"
            },
            {
              "ar": "بديل النقد الأقل",
              "en": "Lower cash alternative"
            },
            {
              "ar": "B الدفع من الملكية",
              "en": "B payment against equity"
            }
          ],
          "why": {
            "ar": "A نقدي بسبب الواجب الحالي. B ملكية حتى التسوية؛ دفع النقد ليس إعادة قياس مصروف المنح، بل خصم من حقوق الملكية. البديل المختار أقل قيمة من بديل الأسهم فلا مصروف إضافي؛ خصم الملكية قد يتجاوز مبلغ احتياطي المنح نفسه.",
            "en": "A cash-settled due present obligation. B equity-settled until settlement; cash payment is equity deduction, not remeasurement of grant expense. Chosen alternative lower than share value, so no additional expense; equity deduction may exceed the particular award reserve."
          }
        }
      ],
      "exam": {
        "ar": "SHOW المكونات ومبلغ التسوية وEXPLAIN الواجب الحالي.",
        "en": "SHOW components/settlement and EXPLAIN present obligation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs2-modification-cancellation",
      "title": {
        "ar": "التعديلات والإلغاء",
        "en": "Modifications and cancellation"
      },
      "summary": {
        "ar": "التعديل لا ينقص الحد الأدنى لمصروف منحة الملكية الأصلية إذا تحققت شروطها الأصلية غير السوقية؛ التعديل المفيد يضيف FV الإضافية. الإلغاء خلال الاكتساب يعجل المصروف المتبقي.",
        "en": "Modification does not reduce minimum original equity-award expense if original non-market vesting conditions satisfied; beneficial modification adds incremental FV. Cancellation during vesting accelerates remaining expense."
      },
      "rules": [
        {
          "title": {
            "ar": "التعديل المفيد",
            "en": "Beneficial modification"
          },
          "detail": {
            "ar": "قيمة المنح الأصلية تستمر؛ الزيادة الإضافية في FV تقاس بالفرق بين الأدوات المعدلة والأصلية مباشرة قبل التعديل في تاريخ التعديل وتثبت على الفترة اللازمة اللاحقة للاكتساب. التعديل السلبي لا يخفض المبلغ الأصلي إلا قواعد محددة لإلغاء العدد.",
            "en": "Continue original grant FV; incremental FV measured as difference between modified and original instruments immediately before modification at modification date, recognised over applicable remaining vesting period. Unfavourable modification does not reduce original amount except specified cancellation of quantity rules."
          },
          "ref": "IFRS 2:27, B42–B44"
        },
        {
          "title": {
            "ar": "الإلغاء",
            "en": "Cancellation"
          },
          "detail": {
            "ar": "عند إلغاء منحة الملكية أثناء فترة الاكتساب تعجل المنشأة الاعتراف بالمبلغ الذي كان سيعترف به في الفترة المتبقية؛ لا ينطبق على مصادرة بسبب فشل شرط خدمة/غير سوقي.",
            "en": "Cancellation of equity grant during vesting accelerates recognition of amount otherwise recognised over remaining period; not forfeiture from failed service/non-market vesting condition."
          },
          "ref": "IFRS 2:28(a)"
        },
        {
          "title": {
            "ar": "دفع الإلغاء",
            "en": "Cancellation payment"
          },
          "detail": {
            "ar": "الدفع للموظف عند الإلغاء خصم من حقوق الملكية حتى FV الأدوات المعاد شراؤها بتاريخ الشراء؛ أي زيادة مصروف. إذا كانت مكونات التزام سدادها تخفض الالتزام بعد إعادة القياس.",
            "en": "Payment upon cancellation deduct from equity up to repurchased equity-instrument FV at repurchase date; excess expense. Liability component payments extinguish liability after remeasurement."
          },
          "ref": "IFRS 2:28(b)"
        }
      ],
      "flow": [
        {
          "ar": "افصل المبلغ الأصلي عن الزيادة.",
          "en": "Separate original and incremental FV."
        },
        {
          "ar": "احسب بقية فترة الخدمة للاعتراف.",
          "en": "Compute remaining service period."
        },
        {
          "ar": "تميّز الإلغاء عن المصادرة.",
          "en": "Distinguish cancellation and forfeiture."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تعديل يخفض سعر الممارسة",
            "en": "Exercise price reduction"
          },
          "treatment": {
            "ar": "زيادة FV مفيدة للممنوح له.",
            "en": "Beneficial incremental FV."
          },
          "ref": "IFRS 2:B43"
        },
        {
          "item": {
            "ar": "إلغاء خلال الاكتساب",
            "en": "Cancellation during vesting"
          },
          "treatment": {
            "ar": "تعجيل المبلغ المتبقي.",
            "en": "Accelerate remaining amount."
          },
          "ref": "IFRS 2:28"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "خفض سعر الممارسة بعد سنة",
            "en": "Repricing after one year"
          },
          "prompt": {
            "ar": "منحت المنشأة 1,000 خيار ملكية FV المنح 12 ريالًا، فترة الخدمة 3 سنوات، متوقع ومكتسب فعليًا كامل العدد. نهاية سنة1 أثبتت 4,000 مصروفًا ثم عدلت لتخفيض سعر الممارسة دون تغيير الخدمة؛ مباشرة قبل التعديل FV الخيار 8 وبعده 11. احسب قيد السنتين المتبقيتين فقط.",
            "en": "Entity grants 1,000 equity options with grant FV SAR 12, three-year service; all expected and actually vest. Year1 expense 4,000 already posted, then exercise price reduced with no service change; immediately before modification FV 8, after 11. Journal remaining two years only."
          },
          "calculation": [
            {
              "math": "1,000 × 12 = 12,000"
            },
            {
              "math": "1,000 × (11 − 8) = 3,000"
            },
            {
              "math": "12,000 ÷ 3 = 4,000"
            },
            {
              "math": "3,000 ÷ 2 = 1,500"
            },
            {
              "math": "4,000 + 1,500 = 5,500"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف سنة2",
                "en": "Year2 expense"
              },
              "debit": 5500,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية",
                "en": "Equity"
              },
              "debit": 0,
              "credit": 5500
            },
            {
              "account": {
                "ar": "مصروف سنة3",
                "en": "Year3 expense"
              },
              "debit": 5500,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية",
                "en": "Equity"
              },
              "debit": 0,
              "credit": 5500
            }
          ],
          "ref": "IFRS 2:27,B43"
        },
        {
          "title": {
            "ar": "إلغاء خلال فترة الاكتساب وتسوية نقدية",
            "en": "Cancellation during vesting with cash"
          },
          "prompt": {
            "ar": "منحة ملكية إجمالي FV المطلوب عند تحقق الخدمة 90,000 ريال موزعة 3 سنوات؛ بعد سنة واحدة أثبت 30,000. تتوقع المنشأة استمرار كل الموظفين وتحقيق الشروط غير السوقية، لكنها تلغي المنحة بإرادتها في نهاية السنة الأولى (ليست مصادرة خدمة)، وتدفع 25,000 نقدًا؛ FV الأدوات عند إعادة الشراء 20,000. سجل القيد الإضافي للإلغاء والدفع فقط.",
            "en": "Equity award grant total required FV SAR 90,000 over three years; after year1 30,000 posted. All employees expected to remain and meet non-market conditions, but entity voluntarily cancels at end year1 (not service forfeiture), paying cash 25,000; repurchase-date FV of instruments 20,000. Journal additional cancellation and cash only."
          },
          "calculation": [
            {
              "math": "90,000 − 30,000 = 60,000"
            },
            {
              "math": "min(25,000, 20,000) = 20,000"
            },
            {
              "math": "25,000 − 20,000 = 5,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف تعجيل",
                "en": "Accelerated expense"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية",
                "en": "Equity"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "خصم حقوق ملكية",
                "en": "Equity repurchase deduction"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف دفع زائد",
                "en": "Excess payment expense"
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
              "credit": 25000
            }
          ],
          "ref": "IFRS 2:28(a)–(b)"
        }
      ],
      "takeaways": [
        {
          "ar": "التعديل المفيد يزيد القيمة ولا يستبدل القيمة الأصلية.",
          "en": "Beneficial modification adds to original FV."
        },
        {
          "ar": "الإلغاء ليس فشل شرط خدمة.",
          "en": "Cancellation is not service-condition failure."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المعالجة تحافظ على الاعتراف بالخدمات المقدمة والمقابل المحسن.",
          "en": "Treatment retains compensation for service and enhanced consideration."
        },
        "trap": {
          "ar": "لا تستخدم FV المنح الأصلية لحساب الفرق الإضافي.",
          "en": "Do not use original grant-date FV to compute incremental difference."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الإجمالي الأصلي",
              "en": "Original total"
            },
            {
              "ar": "FV الإضافية",
              "en": "Incremental FV"
            },
            {
              "ar": "مصروف أصلي سنوي",
              "en": "Original annual expense"
            },
            {
              "ar": "إضافة سنوية",
              "en": "Incremental annual expense"
            },
            {
              "ar": "مصروف كل سنة متبقية",
              "en": "Each remaining year expense"
            }
          ],
          "why": {
            "ar": "فرق 3 ريال يقاس قبل/بعد التعديل في تاريخه، لا فرق 11−12. يستمر إجمالي الأصل 12,000 ويضاف 3,000؛ إجمالي المنحة 15,000 بعد انتهاء الخدمة.",
            "en": "Incremental 3 measured before/after at modification, not 11−12. Original 12,000 continues plus 3,000; total 15,000 after service."
          }
        },
        {
          "steps": [
            {
              "ar": "تعجيل المصروف",
              "en": "Acceleration"
            },
            {
              "ar": "خصم الملكية",
              "en": "Equity deduction"
            },
            {
              "ar": "المصروف الإضافي للدفع",
              "en": "Extra payment expense"
            }
          ],
          "why": {
            "ar": "الإلغاء يعجل 60,000 لا يعكس 30,000. الدفع 25,000 يخصم 20,000 من الملكية و5,000 مصروفًا إضافيًا. إجمالي المصروف منذ البداية 95,000.",
            "en": "Cancellation accelerates 60,000, does not reverse 30,000. Payment 25,000 deducts equity 20,000 and expenses excess 5,000. Total expense since inception 95,000."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الأصل والفرق الإضافي أو التعجيل.",
        "en": "SHOW original and incremental FV or acceleration."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs2-cash-equity-withholding",
      "title": {
        "ar": "تعديل النقد إلى ملكية واحتجاز الضريبة",
        "en": "Cash-to-equity modification and tax withholding"
      },
      "summary": {
        "ar": "التعديل من نقدي إلى ملكية يتطلب إلغاء الالتزام وإثبات ملكية وفق FV التعديل والخدمة المستلمة، والفرق فوري في P/L. استثناء احتجاز الضريبة محدد.",
        "en": "Cash-to-equity modification derecognises liability and recognises equity measured at modification-date FV for services received, difference immediate P/L. Tax-withholding exception is narrow."
      },
      "rules": [
        {
          "title": {
            "ar": "تعديل النقد إلى الملكية",
            "en": "Cash-to-equity modification"
          },
          "detail": {
            "ar": "في تاريخ التعديل قس أدوات الملكية الممنوحة بقيمتها العادلة في هذا التاريخ، وثبت حقوق الملكية بنسبة الخدمات المستلمة حتى التعديل؛ ألغ الالتزام النقدي المثبت، والفرق بين المبلغين P/L فورًا. أثبت ما بقي من الخدمات وفق FV التعديل.",
            "en": "At modification measure new equity at modification-date FV, recognise equity to extent service received; derecognise recorded cash liability and recognise difference immediately in P/L. Recognise remaining service using modification-date FV."
          },
          "ref": "IFRS 2:B44A–B44C"
        },
        {
          "title": {
            "ar": "استثناء التسوية الصافية للضريبة",
            "en": "Net tax settlement exception"
          },
          "detail": {
            "ar": "إذا أوجب القانون اقتطاع ضريبة الموظف المرتبطة بالمنحة ونقلها للسلطة، وكان الترتيب في الأصل ملكية دون ميزة الاحتجاز، يبقى كله ملكية إذا استوفى شروط الفقرات. دفع الضريبة المقتطعة يخصم من الملكية في حدود FV الأسهم المحتجزة بتاريخ التسوية.",
            "en": "Where law obliges employer to withhold employee award-related tax and remit to authority, and entire award otherwise equity-settled without net feature, retain equity classification if paragraphs met. Tax payment deducted from equity up to FV of withheld shares at settlement."
          },
          "ref": "IFRS 2:33E–33G"
        },
        {
          "title": {
            "ar": "خارج الاستثناء",
            "en": "Outside exception"
          },
          "detail": {
            "ar": "الاحتجاز الزائد عن الالتزام الضريبي للموظف لا يطبق عليه الاستثناء؛ يعالج نقديًا إذا سدد للموظف نقدًا أو أصولًا. إذا لا التزام قانوني فلا استثناء 33F.",
            "en": "Withheld shares exceeding employee tax obligation are outside exception; cash-settled where excess paid in cash/other assets to employee. No 33F exception without statutory withholding requirement."
          },
          "ref": "IFRS 2:33H"
        }
      ],
      "flow": [
        {
          "ar": "حدد إن كان تعديلًا من النقد إلى الملكية.",
          "en": "Identify cash-to-equity modification."
        },
        {
          "ar": "قس حقوق الملكية وألغ الالتزام والفرق.",
          "en": "Measure equity, derecognise liability and difference."
        },
        {
          "ar": "اختبر شروط احتجاز الضريبة وحدودها.",
          "en": "Assess tax withholding conditions and limits."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تعديل فعلي",
            "en": "Actual modification"
          },
          "treatment": {
            "ar": "FV تاريخ التعديل للخدمة حتى التاريخ.",
            "en": "Modification-date FV for services to date."
          },
          "ref": "IFRS 2:B44A"
        },
        {
          "item": {
            "ar": "احتجاز ضريبة مؤهل",
            "en": "Eligible tax withholding"
          },
          "treatment": {
            "ar": "يبقى ملكية، مع خصم دفع الضريبة من الملكية.",
            "en": "Remain equity; tax payment equity deduction."
          },
          "ref": "IFRS 2:33F–33G"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "استبدال المنحة النقدية بملكية",
            "en": "Cash award replaced with equity"
          },
          "prompt": {
            "ar": "منحة نقدية بفترة خدمة سنتين؛ في نهاية سنة1 بعد إعادة القياس المطلوبة مباشرة قبل التعديل بلغ الالتزام المثبت 36,000 ريال. استبدلت المنحة فعليًا بمنحة ملكية بقيمة عادلة كلية في تاريخ التعديل 80,000 ريال، وفترة الخدمة الأصلية تبقى دون تغيير، وكل الحقوق متوقع ومكتسبة بالفعل بنهاية سنة2. سجل التعديل وسنة2؛ لا قيود قبل التعديل مطلوبـة.",
            "en": "Cash award scheduled to vest after two years of service; end year1 after required remeasurement immediately before modification recognised liability SAR 36,000. Actually replaced with equity award total modification-date FV 80,000, same service period, all expected and actually vest at year2 end. Journal modification and year2; no preceding entries requested."
          },
          "calculation": [
            {
              "math": "80,000 × 1/2 = 40,000"
            },
            {
              "math": "40,000 − 36,000 = 4,000"
            },
            {
              "math": "80,000 − 40,000 = 40,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "إلغاء التزام نقدي",
                "en": "Derecognise cash liability"
              },
              "debit": 36000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف فرق التعديل",
                "en": "Modification difference expense"
              },
              "debit": 4000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية",
                "en": "Equity"
              },
              "debit": 0,
              "credit": 40000
            },
            {
              "account": {
                "ar": "مصروف سنة2",
                "en": "Year2 expense"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية",
                "en": "Equity"
              },
              "debit": 0,
              "credit": 40000
            }
          ],
          "ref": "IFRS 2:B44A–B44C"
        },
        {
          "title": {
            "ar": "اقتطاع ضريبة الموظف وفق القانون",
            "en": "Statutory employee tax withholding"
          },
          "prompt": {
            "ar": "منحة ملكية 2,000 سهم مكتسبة بالكامل، مصروف وحقوق ملكية 100,000 ريال مثبتان بالفعل وفق FV المنح 50 ريالًا. القانون يلزم المنشأة باحتجاز ضريبة موظف 24,000 ونقلها فورًا للسلطة؛ FV السهم في تاريخ التسوية 60 ريالًا، فاحتجزت 400 سهم بالضبط وسلمت 1,600 للموظف. لولا ميزة الاحتجاز لكانت المنحة كلها ملكية، لا اقتطاع زائد. سجل دفع الضريبة فقط (لا إعادة تبويب رأس المال المطلوبة).",
            "en": "Equity award 2,000 fully vested shares, expense and equity SAR 100,000 already posted at grant FV 50. Law requires employee tax withholding 24,000 and immediate remittance; settlement share FV 60, exactly 400 shares withheld and 1,600 delivered. Award otherwise entirely equity, no excess withholding. Journal tax payment only (no capital reclassification requested)."
          },
          "calculation": [
            {
              "math": "24,000 ÷ 60 = 400"
            },
            {
              "math": "2,000 − 400 = 1,600"
            },
            {
              "math": "400 × 60 = 24,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خصم من حقوق الملكية",
                "en": "Equity deduction"
              },
              "debit": 24000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 24000
            }
          ],
          "ref": "IFRS 2:33E–33H"
        }
      ],
      "takeaways": [
        {
          "ar": "FV التعديل لا FV المنح النقدية الأصلية.",
          "en": "Modification FV, not original cash grant FV."
        },
        {
          "ar": "الاستثناء الضريبي مشروط ومحدود.",
          "en": "Tax exception conditional and limited."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "نوع التسوية يحدد المقابل، والتعديل يغيّر التصنيف عند وقوعه.",
          "en": "Settlement type determines counterpart; modification changes classification when effected."
        },
        "trap": {
          "ar": "لا تطبق احتجاز الضريبة على كل تسوية نقدية جزئية.",
          "en": "Do not apply tax exception to every partly cash settlement."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "ملكية للخدمة المستلمة",
              "en": "Equity for service received"
            },
            {
              "ar": "فرق التعديل",
              "en": "Modification difference"
            },
            {
              "ar": "الخدمة المتبقية",
              "en": "Remaining service"
            }
          ],
          "why": {
            "ar": "لا تحتفظ بالتزام نقدي بعد التعديل. الملكية 40,000 للخدمة المنقضية، الفرق 4,000 مصروف فوري، ثم 40,000 على الخدمة المتبقية دون إعادة قياس FV.",
            "en": "No cash liability remains after modification. Equity 40,000 for elapsed service, difference 4,000 immediate expense, then 40,000 over remaining service without FV remeasurement."
          }
        },
        {
          "steps": [
            {
              "ar": "الأسهم المحتجزة",
              "en": "Shares withheld"
            },
            {
              "ar": "الأسهم المسلمة",
              "en": "Shares delivered"
            },
            {
              "ar": "دفع السلطة",
              "en": "Authority payment"
            }
          ],
          "why": {
            "ar": "الاحتجاز القانوني يطابق ضريبة الموظف بدقة ومنحة لولا ذلك ملكية؛ استثناء 33F يبقيها كلها ملكية. الدفع خصم لا مصروف تعويض إضافي. لا تعيد قياس مبلغ المنح الأصلي.",
            "en": "Statutory withholding exactly matches employee tax obligation and award otherwise equity: 33F exception retains equity classification. Payment equity deduction, not extra compensation expense. Do not remeasure grant amount."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الالتزام والملكية والفرق أو عدد الأسهم المحتجزة.",
        "en": "SHOW liability/equity/difference or withheld share count."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs2-disclosures",
      "title": {
        "ar": "الإفصاح ومصالحة الخيارات",
        "en": "Disclosure and option reconciliation"
      },
      "summary": {
        "ar": "توضح الإفصاحات طبيعة الترتيبات ومدى استخدامها، كيفية تحديد FV وأثر المدفوعات بالأسهم على الربح أو الخسارة والمركز المالي.",
        "en": "Disclosures explain nature/extent of arrangements, how FV determined and effects on P/L and financial position."
      },
      "rules": [
        {
          "title": {
            "ar": "طبيعة المنح والحركة",
            "en": "Nature and movements"
          },
          "detail": {
            "ar": "صف أنواع الترتيبات وشروطها العامة وفترة الاكتساب وطريقة التسوية. للخيارات افصح عن العدد والمتوسط المرجح لسعر الممارسة لمجموعات الافتتاح والمنح والمصادرة والممارسة والانقضاء والختام والقابل للممارسة وفق المتطلبات.",
            "en": "Describe arrangements, vesting and settlement. For options disclose counts and weighted average exercise prices for opening, grants, forfeitures, exercises, expiries, closing and exercisable groups as required."
          },
          "ref": "IFRS 2:44–45"
        },
        {
          "title": {
            "ar": "قياس FV والتعديلات",
            "en": "FV and modifications"
          },
          "detail": {
            "ar": "وضح طريقة التقييم والمدخلات وكيف تم إدراج الشروط المناسبة؛ إذا عدلت المنح أفصح عن التعديلات والقيمة العادلة الإضافية وكيف قيسَت وفق المتطلبات.",
            "en": "Describe valuation methods, inputs and relevant conditions; for modifications disclose terms, incremental FV and how measured as required."
          },
          "ref": "IFRS 2:46–49"
        },
        {
          "title": {
            "ar": "الأثر المالي",
            "en": "Financial effect"
          },
          "detail": {
            "ar": "افصح عن إجمالي مصروف الفترة للسلع والخدمات التي لم تتأهل كأصل، مع الجزء المتعلق بالتسوية بالملكية؛ وخصوم المدفوعات القائمة، والقيمة الداخلية للخصوم المكتسبة بنهاية الفترة.",
            "en": "Disclose total period expense for goods/services not qualifying as assets, including equity-settled portion; outstanding liabilities carrying amount and intrinsic value of vested liabilities at year end."
          },
          "ref": "IFRS 2:50–51"
        }
      ],
      "flow": [
        {
          "ar": "صف الترتيب والشروط.",
          "en": "Describe arrangement and terms."
        },
        {
          "ar": "صالح حركة الخيارات.",
          "en": "Reconcile options movement."
        },
        {
          "ar": "أظهر القياس والأثر المالي الإفصاحي.",
          "en": "Show measurement and financial disclosure effects."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "خيارات قائمة",
            "en": "Options outstanding"
          },
          "treatment": {
            "ar": "مصالحة العدد والمتوسط المرجح للسعر.",
            "en": "Count and weighted-average exercise price roll-forward."
          },
          "ref": "IFRS 2:45"
        },
        {
          "item": {
            "ar": "خصوم نقدية",
            "en": "Cash liabilities"
          },
          "treatment": {
            "ar": "المبلغ الدفتري والقيمة الداخلية للمكتسب.",
            "en": "Carrying amount and vested intrinsic value."
          },
          "ref": "IFRS 2:51"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مصالحة عدد الخيارات والأثر المثبت",
            "en": "Option roll-forward and posted effects"
          },
          "prompt": {
            "ar": "خيارات قائمة أول السنة 10,000 بسعر ممارسة 10 ريالات؛ منح جديد 4,000 بسعر 12، ومصادرة 1,000 من القديمة، وممارسة 2,000 من القديمة، وانقضاء 500 من القديمة. لا تعديلات أخرى. مصروف ملكية مثبت 42,000 ريال ومصروف نقدي مثبت 18,000، والتزام نقدي ختامي 28,000 منه حقوق مكتسبة ذات قيمة داخلية 23,000، والقابل للممارسة من الخيارات الختامية 5,000 كلها قديمة بسعر 10. احسب مصالحة الإفصاح فقط.",
            "en": "Opening 10,000 options exercise price SAR 10; granted 4,000 at 12; forfeited 1,000 old, exercised 2,000 old, expired 500 old. No other changes. Posted equity expense 42,000 and cash expense 18,000; closing cash liability 28,000, vested liabilities intrinsic value 23,000. Exercisable closing options 5,000 all old at price 10. Compute disclosure roll-forward only."
          },
          "calculation": [
            {
              "math": "10,000 + 4,000 − 1,000 − 2,000 − 500 = 10,500"
            },
            {
              "math": "10,000 − 1,000 − 2,000 − 500 = 6,500"
            },
            {
              "math": "(6,500 × 10 + 4,000 × 12) ÷ 10,500 ≈ 10.76"
            },
            {
              "math": "42,000 + 18,000 = 60,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 2:44–51"
        }
      ],
      "takeaways": [
        {
          "ar": "الإفصاح لا يكرر القيد.",
          "en": "Disclosure does not duplicate journal."
        },
        {
          "ar": "المتوسط المرجح ليس متوسطًا حسابيًا للسعرين.",
          "en": "Weighted average is not simple average of prices."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المصالحة تظهر حجم الالتزامات والتخفيف المحتمل.",
          "en": "Roll-forward shows scale and potential dilution."
        },
        "trap": {
          "ar": "لا تضف القيمة الداخلية إلى الالتزام الدفتري.",
          "en": "Do not add intrinsic value to carrying liability."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "عدد الخيارات المتبقية",
              "en": "Closing option count"
            },
            {
              "ar": "القديمة المتبقية",
              "en": "Old options remaining"
            },
            {
              "ar": "متوسط سعر ممارسة الختام",
              "en": "Closing average exercise price"
            },
            {
              "ar": "إجمالي المصروف",
              "en": "Total expense"
            }
          ],
          "why": {
            "ar": "افصح عن الحركة ومجموعات الأسعار كل على حدة، الختام 10,500 ومتوسط 10.76، القابل للممارسة 5,000 بسعر10، المصروف الكلي 60,000 منه 42,000 ملكية، الالتزام 28,000 والقيمة الداخلية 23,000. لا قيد لأن الأثر مثبت بالفعل.",
            "en": "Disclose movements and respective exercise prices separately; closing 10,500 average 10.76; exercisable 5,000 at 10; total expense 60,000 of which 42,000 equity; liability 28,000 and vested intrinsic value 23,000. No entries because effects already posted."
          }
        }
      ],
      "exam": {
        "ar": "SHOW العدد والمصالحة ومتوسط السعر والأثر المثبت.",
        "en": "SHOW count, reconciliation, average price and recorded effect."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
