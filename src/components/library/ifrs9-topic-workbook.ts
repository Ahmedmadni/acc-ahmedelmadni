import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original synthetic learning examples for ACCA DipIFR B7, independent from exam-model data. */
export const ifrs9Topics = [
  {
    "sheet": {
      "id": "ifrs9-classification",
      "title": {
        "ar": "التصنيف والقياس عند الاعتراف",
        "en": "Classification and initial recognition"
      },
      "summary": {
        "ar": "ابدأ بحقوق التدفقات النقدية ونموذج الأعمال قبل اختيار فئة القياس.",
        "en": "Start with contractual cash flows and business model before selecting a measurement category."
      },
      "rules": [
        {
          "title": {
            "ar": "الاعتراف",
            "en": "Recognition"
          },
          "detail": {
            "ar": "أثبت الأصل أو الالتزام عندما تصبح المنشأة طرفًا في أحكام العقد. قِس مبدئيًا بالقيمة العادلة؛ ذمم IFRS 15 بلا مكون تمويل جوهري بسعر المعاملة.",
            "en": "Recognise when party to the contract. Initially measure at fair value; IFRS 15 trade receivables with no significant financing component use transaction price."
          },
          "ref": "IFRS 9:3.1.1, 5.1.1–5.1.3"
        },
        {
          "title": {
            "ar": "نموذج الأعمال وSPPI",
            "en": "Business model and SPPI"
          },
          "detail": {
            "ar": "للديون: تحقق هل يهدف النموذج إلى التحصيل فقط أو التحصيل والبيع أو غير ذلك، وهل التدفقات تمثل أصل الدين والفائدة فقط. الفائدة تعكس القيمة الزمنية ومخاطر الائتمان ومخاطر وتكاليف الإقراض الأساسية وهامش الربح.",
            "en": "For debt, assess whether the business model is hold to collect, collect and sell, or other, and whether cash flows are solely payments of principal and interest. Interest reflects time value, credit risk, other basic lending risks/costs and margin."
          },
          "ref": "IFRS 9:4.1.1–4.1.4, B4.1.7A"
        },
        {
          "title": {
            "ar": "تكاليف المعاملة",
            "en": "Transaction costs"
          },
          "detail": {
            "ar": "أضف التكاليف المباشرة الإضافية للأصل غير FVTPL واخصمها من الالتزام غير FVTPL؛ حمّلها على الربح أو الخسارة عند FVTPL.",
            "en": "Add incremental directly attributable costs to a non-FVTPL asset and deduct them from a non-FVTPL liability; expense for FVTPL."
          },
          "ref": "IFRS 9:5.1.1, Appendix A"
        },
        {
          "title": {
            "ar": "إعادة التصنيف",
            "en": "Reclassification"
          },
          "detail": {
            "ar": "يعاد تصنيف الأصول الماليّة عند تغير حقيقي في نموذج الأعمال فقط، بأثر مستقبلي؛ لا يعاد تصنيف الالتزامات المالية. اختيار FVTPL لتقليل عدم التطابق متاح عند الاعتراف وفق شروطه.",
            "en": "Reclassify financial assets prospectively only when business model genuinely changes; never reclassify financial liabilities. FVTPL designation to reduce an accounting mismatch is available at recognition subject to its criteria."
          },
          "ref": "IFRS 9:4.1.5, 4.4.1–4.4.2, 5.6.1"
        }
      ],
      "flow": [
        {
          "ar": "حدد الأداة: دين أم حقوق ملكية أم مشتق.",
          "en": "Identify debt, equity or derivative."
        },
        {
          "ar": "للديون اختبر SPPI ثم نموذج الأعمال.",
          "en": "For debt test SPPI and business model."
        },
        {
          "ar": "قِس أوليًا وحدد تكاليف المعاملة والفئة اللاحقة.",
          "en": "Measure initially and determine costs and subsequent category."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تحصيل + SPPI",
            "en": "Collect + SPPI"
          },
          "treatment": {
            "ar": "التكلفة المطفأة ما لم يطبق اختيار FVTPL.",
            "en": "Amortised cost unless FVTPL designation applies."
          },
          "ref": "IFRS 9:4.1.2"
        },
        {
          "item": {
            "ar": "تحصيل وبيع + SPPI",
            "en": "Collect and sell + SPPI"
          },
          "treatment": {
            "ar": "FVOCI للدين؛ الفائدة والاضمحلال في الربح أو الخسارة.",
            "en": "Debt FVOCI; interest and impairment in profit or loss."
          },
          "ref": "IFRS 9:4.1.2A"
        },
        {
          "item": {
            "ar": "SPPI غير متحقق أو التداول",
            "en": "Fails SPPI or trading"
          },
          "treatment": {
            "ar": "FVTPL مهما كان قصد الاحتفاظ عند فشل SPPI.",
            "en": "FVTPL regardless of hold intention when SPPI fails."
          },
          "ref": "IFRS 9:4.1.4"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ثلاثة استثمارات في يوم الشراء",
            "en": "Three investments on purchase day"
          },
          "prompt": {
            "ar": "حالة مستقلة: اشترت المنشأة قرضًا عاديًا بالقيمة العادلة 100,000 وتكاليف مباشرة 2,000 لتحصيل التدفقات (SPPI). واشترت سندًا عاديًا 80,000 وتكاليف 1,000 ضمن محفظة تحصيل وبيع (SPPI). واشترت أداة دين 50,000 يرتبط عائدها بسعر سهم وتكاليف 500. دفعت كل المبالغ نقدًا؛ تجاهل ECL يوم الاعتراف في هذا السؤال فقط واحسب الفئات والقيد.",
            "en": "Independent case: the entity buys a plain loan at fair value 100,000 plus direct costs 2,000 to collect SPPI cash flows. It buys a plain bond 80,000 plus costs 1,000 in a collect-and-sell SPPI portfolio. It buys debt 50,000 with return linked to an equity price plus costs 500. All paid in cash; ignore day-one ECL solely for this question. Classify and journal."
          },
          "calculation": [
            {
              "math": "100,000 + 2,000 = 102,000"
            },
            {
              "math": "80,000 + 1,000 = 81,000"
            },
            {
              "math": "50,000 + 500 expense = 50,500 cash"
            },
            {
              "math": "102,000 + 81,000 + 50,500 = 233,500"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "قرض بالتكلفة المطفأة",
                "en": "AC loan"
              },
              "debit": 102000,
              "credit": 0
            },
            {
              "account": {
                "ar": "سند FVOCI",
                "en": "FVOCI debt"
              },
              "debit": 81000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أداة FVTPL",
                "en": "FVTPL asset"
              },
              "debit": 50000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف تكاليف المعاملة",
                "en": "Transaction cost expense"
              },
              "debit": 500,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 233500
            }
          ],
          "ref": "IFRS 9:4.1.2–4.1.4, 5.1.1"
        }
      ],
      "takeaways": [
        {
          "ar": "نموذج الأعمال يُقيّم على مستوى إدارة مجموعة الأصول لا نية لحالة مفردة.",
          "en": "Assess business model at portfolio management level, not individual intention."
        },
        {
          "ar": "لا تختلط FVOCI للدين باختيار FVOCI للأسهم.",
          "en": "Do not confuse debt FVOCI with equity FVOCI election."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التصنيف يحدد أين يظهر العائد وكيف تقاس الخسائر.",
          "en": "Classification determines where returns appear and how losses are measured."
        },
        "trap": {
          "ar": "لا تبدأ بالقيمة العادلة اللاحقة قبل تحديد الأصل والفئة؛ لا تحمل كل التكاليف على المصروف.",
          "en": "Do not jump to fair value before identifying asset and category; not all costs are expensed."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "قرض بالتكلفة المطفأة",
              "en": "AC loan"
            },
            {
              "ar": "سند FVOCI",
              "en": "FVOCI bond"
            },
            {
              "ar": "أداة FVTPL",
              "en": "FVTPL instrument"
            },
            {
              "ar": "إجمالي النقد",
              "en": "Total cash"
            }
          ],
          "why": {
            "ar": "الأداة المرتبطة بالسهم تفشل SPPI؛ المصروف 500 لا يزيد قيمتها. القرض والسند يحققان SPPI لكن تختلف الفئة بسبب اختلاف النموذج.",
            "en": "Equity-linked debt fails SPPI; expense 500 does not increase the asset. Loan and bond pass SPPI but have different business models."
          }
        }
      ],
      "exam": {
        "ar": "اكتب SPPI + نموذج الأعمال لكل أداة ثم اسم الفئة ومبلغ الاعتراف؛ اذكر سبب أي FVTPL.",
        "en": "Write SPPI and business model for each instrument, then category and amount; justify FVTPL."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs9-amortised-cost",
      "title": {
        "ar": "التكلفة المطفأة ومعدل الفائدة الفعلي",
        "en": "Amortised cost and effective interest"
      },
      "summary": {
        "ar": "افصل الكوبون النقدي عن دخل معدل الفائدة الفعلي؛ جدول الحركة هو دليل الإجابة.",
        "en": "Separate cash coupon from effective-interest income; the roll-forward is your evidence."
      },
      "rules": [
        {
          "title": {
            "ar": "معدل الفائدة الفعلي",
            "en": "Effective interest rate"
          },
          "detail": {
            "ar": "هو المعدل الذي يخصم التدفقات المتوقعة وفق العقد إلى القيمة الدفترية الإجمالية عند الاعتراف (مع الرسوم والتكاليف المؤهلة والخصم أو العلاوة).",
            "en": "The rate discounting estimated contractual cash flows to initial gross carrying amount, including qualifying fees, costs, premium or discount."
          },
          "ref": "IFRS 9:Appendix A"
        },
        {
          "title": {
            "ar": "القياس اللاحق",
            "en": "Subsequent measurement"
          },
          "detail": {
            "ar": "إجمالي التكلفة المطفأة للأصل = افتتاحي + دخل الفائدة الفعلية − التحصيلات؛ اطرح مخصص الخسارة لعرض صافي الأصل.",
            "en": "Gross amortised cost = opening + effective interest income − cash collections; deduct loss allowance for net carrying amount."
          },
          "ref": "IFRS 9:5.4.1, Appendix A"
        },
        {
          "title": {
            "ar": "الدخل عند الائتمان المتعثر",
            "en": "Credit-impaired interest"
          },
          "detail": {
            "ar": "في المرحلة 1 و2 يُحسب الدخل على الإجمالي؛ الأصل غير المُشترى أو المُنشأ متعثرًا إذا أصبح متعثرًا لاحقًا يُحسب الدخل على صافي التكلفة المطفأة في الفترات اللاحقة.",
            "en": "Stages 1 and 2 interest on gross amount; for non-POCI assets becoming credit impaired, apply interest to net amortised cost in subsequent periods."
          },
          "ref": "IFRS 9:5.4.1–5.4.2"
        }
      ],
      "flow": [
        {
          "ar": "ابدأ بالقيمة المبدئية بعد التكاليف.",
          "en": "Start with initial amount including costs."
        },
        {
          "ar": "اضرب رصيد الافتتاح في EIR.",
          "en": "Multiply opening balance by EIR."
        },
        {
          "ar": "اطرح الكوبون والتحصيلات ثم صالح القيمة.",
          "en": "Deduct coupon and receipts; reconcile carrying amount."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الكوبون",
            "en": "Coupon"
          },
          "treatment": {
            "ar": "تدفق نقدي تعاقدي، لا يساوي دائمًا الإيراد المحاسبي.",
            "en": "Contractual cash flow, not always accounting income."
          },
          "ref": "IFRS 9:5.4.1"
        },
        {
          "item": {
            "ar": "EIR",
            "en": "EIR"
          },
          "treatment": {
            "ar": "الدخل المحاسبي الذي يراعي الخصم والتكاليف المؤهلة.",
            "en": "Accounting yield reflecting discount and eligible costs."
          },
          "ref": "IFRS 9:Appendix A"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "سند بخصم لمدة سنة",
            "en": "One-year discounted bond"
          },
          "prompt": {
            "ar": "حالة مستقلة: اشترِ سندًا بسيطًا بالتكلفة المطفأة بمبلغ 90,000، يستحق 94,000 بعد سنة واحدة بالإضافة إلى كوبون نقدي 5,000 في نهاية السنة؛ لا تكاليف ولا خسائر ائتمانية في المثال. احسب EIR والقيد عند الاستحقاق.",
            "en": "Independent case: purchase a plain AC bond for 90,000, redeemable for 94,000 after one year plus a cash coupon of 5,000 at year end; no costs or credit losses for this example. Calculate EIR and maturity entries."
          },
          "calculation": [
            {
              "math": "94,000 + 5,000 = 99,000"
            },
            {
              "math": "99,000 ÷ 90,000 − 1 = 10%"
            },
            {
              "math": "90,000 × 10% = 9,000"
            },
            {
              "math": "90,000 + 9,000 − 5,000 = 94,000"
            },
            {
              "math": "94,000 − 94,000 = 0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "النقدية (الكوبون)",
                "en": "Cash (coupon)"
              },
              "debit": 5000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل السند",
                "en": "Bond asset"
              },
              "debit": 4000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل الفائدة",
                "en": "Interest income"
              },
              "debit": 0,
              "credit": 9000
            },
            {
              "account": {
                "ar": "النقدية (الاستحقاق)",
                "en": "Cash (redemption)"
              },
              "debit": 94000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل السند",
                "en": "Bond asset"
              },
              "debit": 0,
              "credit": 94000
            }
          ],
          "ref": "IFRS 9:5.4.1, Appendix A"
        }
      ],
      "takeaways": [
        {
          "ar": "جدول حركة القيمة الدفترية يسبق القيد.",
          "en": "Carrying amount schedule precedes journals."
        },
        {
          "ar": "لا تغير EIR الأصلي لمجرد تغير القيمة العادلة السوقية.",
          "en": "Do not change original EIR just because market fair value changes."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "EIR يعكس العائد الاقتصادي عبر العمر، لا مجرد الكوبون.",
          "en": "EIR reflects economic yield over life, not just coupon."
        },
        "trap": {
          "ar": "لا تعتبر 5,000 كل الدخل إذا اشتريت بخصم.",
          "en": "Do not treat 5,000 as all interest when acquired at discount."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إجمالي المقبوض",
              "en": "Total cash receipts"
            },
            {
              "ar": "EIR",
              "en": "EIR"
            },
            {
              "ar": "دخل الفائدة",
              "en": "Interest income"
            },
            {
              "ar": "القيمة بعد الكوبون",
              "en": "Carrying amount after coupon"
            },
            {
              "ar": "الرصيد عند الاستحقاق",
              "en": "Balance at maturity"
            }
          ],
          "why": {
            "ar": "الدخل 9,000 يتضمن فك الخصم 4,000 والكوبون 5,000؛ يحمل رصيد الأصل إلى قيمة الاستحقاق قبل تحصيلها.",
            "en": "Income 9,000 includes discount accretion 4,000 and coupon 5,000; carrying amount reaches redemption value before collection."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الافتتاحي × EIR ثم النقد ثم الرصيد، ثم EXPLAIN سبب اختلاف الكوبون عن الإيراد.",
        "en": "SHOW opening × EIR, then cash and closing; EXPLAIN coupon versus income."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs9-debt-fvoci",
      "title": {
        "ar": "الدين بالقيمة العادلة عبر OCI",
        "en": "Debt at fair value through OCI"
      },
      "summary": {
        "ar": "التكلفة المطفأة أساس دخل الفائدة والخسارة، بينما المركز المالي بالقيمة العادلة.",
        "en": "Amortised-cost basis determines interest and impairment; SFP carries fair value."
      },
      "rules": [
        {
          "title": {
            "ar": "الفئة",
            "en": "Category"
          },
          "detail": {
            "ar": "تطبق على دين SPPI ضمن نموذج التحصيل والبيع؛ يثبت الأصل بالقيمة العادلة.",
            "en": "Applies to SPPI debt in collect-and-sell business model; asset measured at fair value."
          },
          "ref": "IFRS 9:4.1.2A, 5.2.1"
        },
        {
          "title": {
            "ar": "العائد والاضمحلال",
            "en": "Income and impairment"
          },
          "detail": {
            "ar": "الفائدة بطريقة EIR والخسائر الائتمانية وفروق العملات على أساس التكلفة المطفأة في الربح أو الخسارة؛ باقي تغير القيمة العادلة في OCI. مخصص ECL في OCI لا يخصم من القيمة العادلة المعروضة.",
            "en": "EIR interest, credit losses and exchange effects on amortised-cost basis in profit or loss; remaining fair-value changes in OCI. ECL allowance recognised in OCI, not deducted from displayed fair value."
          },
          "ref": "IFRS 9:5.5.2, 5.7.10–5.7.11"
        },
        {
          "title": {
            "ar": "البيع",
            "en": "Disposal"
          },
          "detail": {
            "ar": "عند إلغاء الاعتراف يُعاد تصنيف الرصيد التراكمي OCI للدين إلى الربح أو الخسارة.",
            "en": "At derecognition recycle cumulative debt OCI balance to profit or loss."
          },
          "ref": "IFRS 9:5.7.10"
        }
      ],
      "flow": [
        {
          "ar": "احسب فائدة EIR والرصيد على أساس AC.",
          "en": "Calculate EIR and AC basis."
        },
        {
          "ar": "قارن القيمة العادلة بالرصيد، وسجل ECL منفصلًا.",
          "en": "Compare FV to AC; record ECL separately."
        },
        {
          "ar": "عند البيع ألغ الأصل وأعد تصنيف OCI التراكمي.",
          "en": "On sale derecognise asset and recycle cumulative OCI."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الدين FVOCI",
            "en": "Debt FVOCI"
          },
          "treatment": {
            "ar": "ECL وEIR في P/L، وOCI يعاد تصنيفه عند البيع.",
            "en": "ECL and EIR in P/L; OCI recycled on sale."
          },
          "ref": "IFRS 9:5.7.10"
        },
        {
          "item": {
            "ar": "السهم FVOCI",
            "en": "Equity FVOCI"
          },
          "treatment": {
            "ar": "لا ECL منفصل ولا إعادة تصنيف لربح البيع.",
            "en": "No separate ECL or recycling of sale gain."
          },
          "ref": "IFRS 9:5.7.5–5.7.6, B5.7.1"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "سند FVOCI وخسارة ائتمانية ثم بيع",
            "en": "FVOCI bond with credit loss then sale"
          },
          "prompt": {
            "ar": "حالة مستقلة: سند SPPI ضمن محفظة تحصيل وبيع، افتتاحي 100,000، EIR خمسة بالمائة والكوبون 4,000. في نهاية الفترة القيمة العادلة 97,000 ومخصص ECL المطلوب 1,000 (لا رصيد افتتاحي في هذه الحالة التعليمية). بيع فورًا بسعر 97,000 دون تغير آخر. احسب القيد والأثر.",
            "en": "Independent case: SPPI bond in collect-and-sell portfolio, opening 100,000, EIR 5%, coupon 4,000. Closing FV 97,000 and required ECL allowance 1,000 (zero opening allowance in this teaching case). Immediately sell for 97,000 without further change. Calculate entries and impact."
          },
          "calculation": [
            {
              "math": "100,000 × 5% = 5,000"
            },
            {
              "math": "100,000 + 5,000 − 4,000 = 101,000"
            },
            {
              "math": "97,000 − 101,000 = −4,000"
            },
            {
              "math": "−4,000 + 1,000 = −3,000"
            },
            {
              "math": "5,000 − 1,000 − 3,000 = 1,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "النقدية (كوبون)",
                "en": "Cash (coupon)"
              },
              "debit": 4000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل السند (فك الخصم)",
                "en": "Bond (accretion)"
              },
              "debit": 1000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل الفائدة",
                "en": "Interest income"
              },
              "debit": 0,
              "credit": 5000
            },
            {
              "account": {
                "ar": "OCI — خسارة FV",
                "en": "OCI — FV loss"
              },
              "debit": 4000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل السند — تعديل FV",
                "en": "Bond — FV adjustment"
              },
              "debit": 0,
              "credit": 4000
            },
            {
              "account": {
                "ar": "خسارة ائتمانية P/L",
                "en": "Impairment loss P/L"
              },
              "debit": 1000,
              "credit": 0
            },
            {
              "account": {
                "ar": "OCI — مخصص الخسارة",
                "en": "OCI — loss allowance"
              },
              "debit": 0,
              "credit": 1000
            },
            {
              "account": {
                "ar": "النقدية (بيع)",
                "en": "Cash (sale)"
              },
              "debit": 97000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل السند",
                "en": "Bond"
              },
              "debit": 0,
              "credit": 97000
            },
            {
              "account": {
                "ar": "خسارة إعادة التصنيف P/L",
                "en": "Reclassification loss P/L"
              },
              "debit": 3000,
              "credit": 0
            },
            {
              "account": {
                "ar": "OCI — إعادة التصنيف",
                "en": "OCI — recycle"
              },
              "debit": 0,
              "credit": 3000
            }
          ],
          "ref": "IFRS 9:5.5.2, 5.7.10–5.7.11"
        }
      ],
      "takeaways": [
        {
          "ar": "اربط الفائدة بأساس AC وليس FV.",
          "en": "Use AC basis for interest rather than FV."
        },
        {
          "ar": "إعادة تدوير OCI للدين لا للسهم المختار.",
          "en": "Debt OCI recycles; elected equity OCI does not."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "FVOCI يجمع معلومات التحصيل والبيع مع أداء ائتماني ظاهر في الربح أو الخسارة.",
          "en": "Debt FVOCI combines collection and sale information with credit performance in P/L."
        },
        "trap": {
          "ar": "لا تخصم ECL من القيمة العادلة مرة ثانية.",
          "en": "Do not deduct ECL from fair value again."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الفائدة",
              "en": "Interest"
            },
            {
              "ar": "أساس AC",
              "en": "AC basis"
            },
            {
              "ar": "تغير القيمة العادلة",
              "en": "Fair value movement"
            },
            {
              "ar": "صافي OCI بعد ECL",
              "en": "Net OCI after ECL"
            },
            {
              "ar": "P/L عبر الفترتين",
              "en": "P/L over both events"
            }
          ],
          "why": {
            "ar": "يعرض السند بالقيمة العادلة 97,000 لا 96,000. OCI خسارة صافية 3,000 قبل البيع ثم صفر بعد إعادة التصنيف؛ صافي P/L عبر الأحداث 1,000 يساوي النقد الكلي 101,000 ناقص تكلفة 100,000.",
            "en": "Bond shown at FV 97,000 not 96,000. OCI net loss is 3,000 before sale then zero after recycling; cumulative P/L 1,000 equals total cash 101,000 less cost 100,000."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الرصيد على أساس AC ثم FV ومخصص OCI ثم البيع؛ EXPLAIN لماذا لا يخصم المخصص من FV.",
        "en": "SHOW AC basis, FV, OCI allowance and sale; EXPLAIN why allowance is not deducted from FV."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs9-equity-fvtpl",
      "title": {
        "ar": "استثمارات الأسهم وFVTPL",
        "en": "Equity investments and FVTPL"
      },
      "summary": {
        "ar": "القاعدة للأسهم FVTPL، مع اختيار نهائي محدد للأسهم غير المحتفظ بها للمتاجرة عند الاعتراف.",
        "en": "Equity defaults to FVTPL, with a specific irrevocable election for non-trading equities at recognition."
      },
      "rules": [
        {
          "title": {
            "ar": "القاعدة والاستثناء",
            "en": "Default and election"
          },
          "detail": {
            "ar": "تقاس استثمارات حقوق الملكية ضمن نطاق IFRS 9 بالقيمة العادلة عبر P/L؛ يجوز اختيار FVOCI غير القابل للرجوع عند الاعتراف لاستثمار بعينه غير محتفظ به للمتاجرة وغير مقابل محتمل معترف به من المستحوذ في اندماج أعمال.",
            "en": "Equity investments in IFRS 9 scope default to FVTPL; irrevocable FVOCI election at initial recognition by instrument for non-trading equity not contingent consideration recognised by an acquirer in a business combination."
          },
          "ref": "IFRS 9:4.1.4, 5.7.5"
        },
        {
          "title": {
            "ar": "التوزيعات",
            "en": "Dividends"
          },
          "detail": {
            "ar": "تثبت توزيعات FVOCI في P/L عند نشوء حق الاستلام واحتمال التدفق وإمكان القياس الموثوق، ما لم تمثل بوضوح استرداد جزء من التكلفة.",
            "en": "Credit equity FVOCI dividends to P/L once right, probable inflow and reliable measurement criteria met, unless clearly recovery of part of investment cost."
          },
          "ref": "IFRS 9:5.7.1A, 5.7.6"
        },
        {
          "title": {
            "ar": "البيع والاضمحلال",
            "en": "Sale and impairment"
          },
          "detail": {
            "ar": "لا يعاد تصنيف OCI للأسهم المختارة إلى P/L عند البيع؛ يمكن التحويل داخل حقوق الملكية، ولا نموذج ECL منفصل للأسهم.",
            "en": "No recycling of elected equity OCI to P/L on sale; transfer within equity permitted; no separate ECL model for equities."
          },
          "ref": "IFRS 9:5.7.5, B5.7.1, 5.5.1"
        }
      ],
      "flow": [
        {
          "ar": "حدد هل الاستثمار أداة حقوق ملكية حقًا.",
          "en": "Identify genuine equity investment."
        },
        {
          "ar": "اختبر التداول وتوثيق الاختيار عند الاعتراف.",
          "en": "Check trading and initial election."
        },
        {
          "ar": "افصل تغير FV عن التوزيعات والبيع.",
          "en": "Separate FV change, dividends and disposal."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "FVTPL",
            "en": "FVTPL"
          },
          "treatment": {
            "ar": "تغير القيمة العادلة في P/L والتكلفة المباشرة مصروف.",
            "en": "FV movements in P/L; direct costs expensed."
          },
          "ref": "IFRS 9:5.1.1, 5.7.1"
        },
        {
          "item": {
            "ar": "اختيار FVOCI للسهم",
            "en": "Equity FVOCI election"
          },
          "treatment": {
            "ar": "تكاليف مباشرة ضمن أصل الاستثمار؛ FV في OCI بلا إعادة تدوير.",
            "en": "Direct costs capitalised; FV in OCI without recycling."
          },
          "ref": "IFRS 9:5.1.1, 5.7.5, B5.7.1"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "سهم محتفظ به للمتاجرة",
            "en": "Trading equity"
          },
          "prompt": {
            "ar": "حالة مستقلة: اشترت منشأة أسهمًا للمتاجرة بسعر 40,000 وعمولة 500 نقدًا، القيمة العادلة عند الإقفال 45,000، وتوزيعات 1,000 مستحقة ومقبوضة في العام. لا ضرائب. احسب الأثر.",
            "en": "Independent case: entity buys trading shares for 40,000 plus commission 500 cash. Closing FV 45,000; ordinary dividend 1,000 due and received during year. No tax. Calculate effects."
          },
          "calculation": [
            {
              "math": "40,000"
            },
            {
              "math": "45,000 − 40,000 = 5,000"
            },
            {
              "math": "5,000 + 1,000 − 500 = 5,500"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "استثمار FVTPL",
                "en": "FVTPL investment"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف العمولة",
                "en": "Commission expense"
              },
              "debit": 500,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 40500
            },
            {
              "account": {
                "ar": "استثمار FVTPL",
                "en": "FVTPL investment"
              },
              "debit": 5000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب FV — P/L",
                "en": "FV gain — P/L"
              },
              "debit": 0,
              "credit": 5000
            },
            {
              "account": {
                "ar": "النقدية",
                "en": "Cash"
              },
              "debit": 1000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل التوزيعات",
                "en": "Dividend income"
              },
              "debit": 0,
              "credit": 1000
            }
          ],
          "ref": "IFRS 9:4.1.4, 5.1.1, 5.7.1"
        },
        {
          "title": {
            "ar": "اختيار FVOCI لسهم غير متداول ثم بيعه",
            "en": "Non-trading equity FVOCI election then sale"
          },
          "prompt": {
            "ar": "حالة مستقلة: اشترت منشأة سهمًا غير متداول بتاريخ الاعتراف 100,000 وعمولة مباشرة 2,000، واختارت FVOCI اختيارًا نهائيًا. القيمة العادلة عند نهاية العام 114,000 ثم بيع فورًا بتلك القيمة. توزيعات عادية نقدية 3,000 لا تمثل استرداد تكلفة. قررت تحويل الاحتياطي المحقق إلى الأرباح المحتجزة. لا ضرائب.",
            "en": "Independent case: entity buys non-trading equity for 100,000 plus direct fee 2,000, makes irrevocable FVOCI election at recognition. Closing FV 114,000, immediately sold at that amount. Ordinary cash dividend 3,000 not recovery of cost. Entity elects to transfer realised reserve to retained earnings. No tax."
          },
          "calculation": [
            {
              "math": "100,000 + 2,000 = 102,000"
            },
            {
              "math": "114,000 − 102,000 = 12,000"
            },
            {
              "math": "3,000 dividends only"
            },
            {
              "math": "0"
            },
            {
              "math": "12,000 OCI reserve to retained earnings"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "استثمار FVOCI",
                "en": "FVOCI investment"
              },
              "debit": 102000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 102000
            },
            {
              "account": {
                "ar": "استثمار FVOCI",
                "en": "FVOCI investment"
              },
              "debit": 12000,
              "credit": 0
            },
            {
              "account": {
                "ar": "OCI — مكسب القيمة العادلة",
                "en": "OCI — FV gain"
              },
              "debit": 0,
              "credit": 12000
            },
            {
              "account": {
                "ar": "النقدية",
                "en": "Cash"
              },
              "debit": 3000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل التوزيعات",
                "en": "Dividend income"
              },
              "debit": 0,
              "credit": 3000
            },
            {
              "account": {
                "ar": "النقدية (بيع)",
                "en": "Cash (sale)"
              },
              "debit": 114000,
              "credit": 0
            },
            {
              "account": {
                "ar": "استثمار FVOCI",
                "en": "FVOCI investment"
              },
              "debit": 0,
              "credit": 114000
            },
            {
              "account": {
                "ar": "احتياطي FVOCI",
                "en": "FVOCI reserve"
              },
              "debit": 12000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أرباح محتجزة",
                "en": "Retained earnings"
              },
              "debit": 0,
              "credit": 12000
            }
          ],
          "ref": "IFRS 9:5.7.5–5.7.6, B5.7.1"
        }
      ],
      "takeaways": [
        {
          "ar": "الاختيار عند الاعتراف وليس عند الربح أو الخسارة.",
          "en": "Election at recognition, not after seeing gain or loss."
        },
        {
          "ar": "التوزيعات العادية ليست جزءًا من مكسب FVOCI المعاد تدويره.",
          "en": "Ordinary dividends are not recycled FVOCI gains."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الاختيار يغير مكان عرض الأداء لا قيمة الأصل السوقية.",
          "en": "Election changes presentation of performance, not fair value."
        },
        "trap": {
          "ar": "ربح بيع سهم FVOCI ليس P/L؛ التوزيع العادي قد يكون.",
          "en": "Sale gain on equity FVOCI is not P/L; ordinary dividend can be."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأصل عند الاعتراف",
              "en": "Asset at recognition"
            },
            {
              "ar": "مكسب القيمة العادلة",
              "en": "FV gain"
            },
            {
              "ar": "صافي P/L",
              "en": "Net P/L"
            }
          ],
          "why": {
            "ar": "المتاجرة تمنع اختيار FVOCI. العمولة مصروف بينما ارتفاع السعر والتوزيعات دخل P/L.",
            "en": "Trading precludes FVOCI election; commission is expensed, and price gain and dividends enter P/L."
          }
        },
        {
          "steps": [
            {
              "ar": "تكلفة الأصل",
              "en": "Initial asset"
            },
            {
              "ar": "OCI",
              "en": "OCI"
            },
            {
              "ar": "P/L",
              "en": "P/L"
            },
            {
              "ar": "إعادة التصنيف إلى P/L",
              "en": "P/L recycling"
            },
            {
              "ar": "التحويل داخل حقوق الملكية",
              "en": "Within-equity transfer"
            }
          ],
          "why": {
            "ar": "اختيار السهم لا يعاد تدوير مكسب 12,000 إلى P/L. التحويل الداخلي اختياري ولا يغير إجمالي حقوق الملكية. التوزيع العادي دخل منفصل.",
            "en": "Equity election never recycles gain 12,000 to P/L. Internal transfer is optional and does not alter total equity. Ordinary dividend is separate income."
          }
        }
      ],
      "exam": {
        "ar": "اذكر أهلية الاختيار ثم احسب قيمة الأصل والمكسب والتوزيع وأثر البيع؛ قارن بالدين.",
        "en": "State eligibility, then asset, gain, dividend and sale consequence; contrast with debt."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs9-financial-liabilities",
      "title": {
        "ar": "الالتزامات المالية: التكلفة المطفأة وFVTPL",
        "en": "Financial liabilities: amortised cost and FVTPL"
      },
      "summary": {
        "ar": "صنّف الالتزام بعد IAS 32 ثم اعرض تكلفة التمويل والمبلغ المستحق لا المتحصل وحده.",
        "en": "Classify the liability after IAS 32 and show financing cost and amount payable, not only proceeds."
      },
      "rules": [
        {
          "title": {
            "ar": "القاعدة",
            "en": "Default"
          },
          "detail": {
            "ar": "معظم الالتزامات المالية بالتكلفة المطفأة بطريقة EIR، باستثناء فئات IFRS 9 مثل التداول والمشتقات الالتزامية والتعيين المؤهل FVTPL.",
            "en": "Most financial liabilities use amortised cost with EIR, except IFRS 9 categories such as trading, derivative liabilities and qualifying FVTPL designation."
          },
          "ref": "IFRS 9:4.2.1–4.2.2"
        },
        {
          "title": {
            "ar": "الرسوم والخصم",
            "en": "Fees and discount"
          },
          "detail": {
            "ar": "تخفض تكاليف الإصدار المباشرة القياس الأولي للالتزام غير FVTPL ثم تدخل ضمن EIR؛ ليست مصروفًا فوريًا عادة.",
            "en": "Direct issuance costs reduce initial non-FVTPL liability and enter EIR; generally not an immediate expense."
          },
          "ref": "IFRS 9:5.1.1, Appendix A"
        },
        {
          "title": {
            "ar": "مخاطر الائتمان الذاتية",
            "en": "Own credit risk"
          },
          "detail": {
            "ar": "التغير بسبب المخاطر الائتمانية الذاتية لالتزام معين FVTPL يعرض عادة في OCI، والباقي P/L، إلا إذا أوجد أو زاد عدم تطابق P/L؛ لا يعاد تدوير OCI لاحقًا. هذا لا ينطبق على الالتزامات المحتفظ بها للمتاجرة بنفس الطريقة.",
            "en": "For designated FVTPL liability, own-credit portion generally in OCI and remaining change in P/L unless this creates/enlarges P/L mismatch; no subsequent recycling. Trading liabilities do not follow that presentation rule."
          },
          "ref": "IFRS 9:5.7.7–5.7.9"
        }
      ],
      "flow": [
        {
          "ar": "صنّف وفق IAS 32 قبل IFRS 9.",
          "en": "Classify under IAS 32 before IFRS 9."
        },
        {
          "ar": "حدد طريقة القياس المبدئي واللاحق.",
          "en": "Identify initial and subsequent measurement."
        },
        {
          "ar": "صالح الرصيد أو افصل تغير القيمة العادلة.",
          "en": "Reconcile liability or separate FV changes."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "التكلفة المطفأة",
            "en": "Amortised cost"
          },
          "treatment": {
            "ar": "رصيد افتتاحي + تكلفة EIR − المدفوعات.",
            "en": "Opening + EIR expense − payments."
          },
          "ref": "IFRS 9:4.2.1"
        },
        {
          "item": {
            "ar": "التعيين FVTPL",
            "en": "Designated FVTPL"
          },
          "treatment": {
            "ar": "فصل أثر الائتمان الذاتي وفق شروط المعيار.",
            "en": "Separate own-credit effect subject to conditions."
          },
          "ref": "IFRS 9:5.7.7"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "قرض بإصدار صافٍ أقل من القيمة الاسمية",
            "en": "Loan with net issue below nominal"
          },
          "prompt": {
            "ar": "حالة مستقلة: اقترضت منشأة 100,000 وسددت 4,000 تكاليف إصدار مباشرة فورًا. تسدد 100,000 أصلًا و5,600 فائدة نقدية بعد سنة واحدة؛ لا رسوم أخرى. قِس بالتكلفة المطفأة واعرض حركة الالتزام.",
            "en": "Independent case: entity borrowed 100,000 and paid direct issuance costs 4,000 immediately. Repays principal 100,000 and cash interest 5,600 after one year. No other charges. Measure at AC and show liability roll-forward."
          },
          "calculation": [
            {
              "math": "100,000 − 4,000 = 96,000"
            },
            {
              "math": "105,600 ÷ 96,000 − 1 = 10%"
            },
            {
              "math": "96,000 × 10% = 9,600"
            },
            {
              "math": "96,000 + 9,600 − 105,600 = 0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "النقدية الصافية",
                "en": "Cash net"
              },
              "debit": 96000,
              "credit": 0
            },
            {
              "account": {
                "ar": "القرض",
                "en": "Loan"
              },
              "debit": 0,
              "credit": 96000
            },
            {
              "account": {
                "ar": "تكلفة تمويل",
                "en": "Finance cost"
              },
              "debit": 9600,
              "credit": 0
            },
            {
              "account": {
                "ar": "القرض (فك الخصم)",
                "en": "Loan (accretion)"
              },
              "debit": 0,
              "credit": 9600
            },
            {
              "account": {
                "ar": "القرض (تسوية)",
                "en": "Loan (settlement)"
              },
              "debit": 105600,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 105600
            }
          ],
          "ref": "IFRS 9:4.2.1, 5.1.1, Appendix A"
        },
        {
          "title": {
            "ar": "التزام معين FVTPL وتغير الائتمان الذاتي",
            "en": "Designated FVTPL liability and own credit"
          },
          "prompt": {
            "ar": "حالة مستقلة: التزام معين وفق شروط FVTPL بقيمة دفترية افتتاحية 100,000، انخفضت قيمته العادلة إلى 91,000: مكسب 6,000 بسبب تدهور الائتمان الذاتي ومكسب 3,000 بسبب عوامل أخرى. لا عدم تطابق في P/L ولا مدفوعات أخرى. اعرض الأثر.",
            "en": "Independent case: qualifying designated FVTPL liability opening 100,000, FV falls to 91,000: gain 6,000 from deterioration of own credit and gain 3,000 other factors. No P/L mismatch or other payments. Present effect."
          },
          "calculation": [
            {
              "math": "100,000 − 91,000 = 9,000"
            },
            {
              "math": "6,000"
            },
            {
              "math": "9,000 − 6,000 = 3,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "الالتزام المالي",
                "en": "Financial liability"
              },
              "debit": 9000,
              "credit": 0
            },
            {
              "account": {
                "ar": "OCI — ائتمان ذاتي",
                "en": "OCI — own credit"
              },
              "debit": 0,
              "credit": 6000
            },
            {
              "account": {
                "ar": "مكسب FV — P/L",
                "en": "FV gain — P/L"
              },
              "debit": 0,
              "credit": 3000
            }
          ],
          "ref": "IFRS 9:5.7.7–5.7.9"
        }
      ],
      "takeaways": [
        {
          "ar": "الالتزام المطفأ يزداد بالفائدة الفعلية وينخفض بالنقد.",
          "en": "AC liability increases by effective interest and decreases by payments."
        },
        {
          "ar": "انخفاض قيمة الالتزام قد ينتج مكسبًا؛ انتبه للإشارة.",
          "en": "A fall in liability value may generate gain; watch sign."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تمييز التزامات التداول والتعيين يمنع خطأ الائتمان الذاتي.",
          "en": "Distinguishing trading and designation prevents own-credit mistakes."
        },
        "trap": {
          "ar": "لا تستخدم نموذج OCI للائتمان الذاتي لكل التزامات FVTPL.",
          "en": "Do not apply own-credit OCI to all FVTPL liabilities."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي القياس الأولي",
              "en": "Net initial carrying amount"
            },
            {
              "ar": "EIR",
              "en": "EIR"
            },
            {
              "ar": "تكلفة التمويل",
              "en": "Finance cost"
            },
            {
              "ar": "الرصيد بعد الدفع",
              "en": "Closing liability after payments"
            }
          ],
          "why": {
            "ar": "الرسوم تقلل الالتزام عند البداية وترفع تكلفة التمويل الفعلية إلى 9,600 بدل 5,600؛ الرصيد يسوى تمامًا.",
            "en": "Fees reduce initial liability and increase effective finance cost to 9,600 rather than 5,600; balance settles fully."
          }
        },
        {
          "steps": [
            {
              "ar": "انخفاض الالتزام",
              "en": "Liability reduction"
            },
            {
              "ar": "OCI",
              "en": "OCI"
            },
            {
              "ar": "P/L",
              "en": "P/L"
            }
          ],
          "why": {
            "ar": "انخفاض القيمة العادلة للالتزام مكسب، لكن المعيار يفصل 6,000 الائتمان الذاتي في OCI في هذه الوقائع. لا إعادة تدوير لهذا الرصيد.",
            "en": "Liability FV decrease is gain, but IFRS 9 separates own-credit 6,000 in OCI on these facts. No recycling of that reserve."
          }
        }
      ],
      "exam": {
        "ar": "SHOW صافي متحصلات الإصدار وجدول EIR، أو فصل تغير FV وفق الوقائع؛ EXPLAIN الفرق بين شكل الأداة وقياسها.",
        "en": "SHOW net proceeds and EIR roll-forward, or split FV movement; EXPLAIN instrument classification versus measurement."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs9-ecl",
      "title": {
        "ar": "الخسائر الائتمانية المتوقعة",
        "en": "Expected credit losses (ECL)"
      },
      "summary": {
        "ar": "الخسارة المتوقعة ليست انتظار التعثر؛ تتغير بحسب زيادة مخاطر التعثر والتدفقات المخصومة.",
        "en": "Expected loss does not wait for default; measurement changes with credit-risk increases and discounted cash shortfalls."
      },
      "rules": [
        {
          "title": {
            "ar": "المراحل الثلاث",
            "en": "Three stages"
          },
          "detail": {
            "ar": "12 شهرًا عند عدم زيادة المخاطر الجوهرية منذ الاعتراف (Stage 1)، مدى العمر عند زيادتها الجوهرية (Stage 2)، مدى العمر مع أصل متعثر ائتمانيًا (Stage 3). دخل الفائدة عادة على الإجمالي في 1/2 والصافي في 3 للفترات اللاحقة.",
            "en": "12-month ECL without significant credit-risk increase since recognition (Stage 1), lifetime ECL on significant increase (Stage 2), lifetime for credit-impaired assets (Stage 3). Interest generally gross in 1/2 and net in 3 for subsequent periods."
          },
          "ref": "IFRS 9:5.5.3–5.5.5, 5.4.1"
        },
        {
          "title": {
            "ar": "القياس",
            "en": "Measurement"
          },
          "detail": {
            "ar": "تقدر الخسارة المتوقعة كمبالغ مرجحة باحتمالات نتائج معقولة وتراعي القيمة الزمنية ومعلومات تاريخية وحالية ومستقبلية داعمة. خسارة 12 شهرًا هي جزء خسارة العمر من أحداث تعثر محتملة خلال 12 شهرًا لا النقد الناقص خلال 12 شهرًا فقط.",
            "en": "Estimate probability-weighted outcomes, time value and reasonable supportable past, current and forecast information. 12-month ECL is lifetime losses from defaults possible in next 12 months, not only next-12-month cash shortfalls."
          },
          "ref": "IFRS 9:5.5.17, Appendix A"
        },
        {
          "title": {
            "ar": "النموذج المبسط",
            "en": "Simplified approach"
          },
          "detail": {
            "ar": "خسائر مدى العمر دائمًا لذمم التجارة أو أصول العقود بلا تمويل جوهري؛ توجد انتخابات سياسة لبعض الأرصدة الأخرى المؤهلة. يجوز استخدام مصفوفة مخصص معدّلة للتوقعات.",
            "en": "Always lifetime ECL for trade receivables/contract assets with no significant financing component; policy elections for some other qualifying balances. A forecast-adjusted provision matrix may be used."
          },
          "ref": "IFRS 9:5.5.15, B5.5.35"
        },
        {
          "title": {
            "ar": "النطاق والاسترداد",
            "en": "Scope and reversal"
          },
          "detail": {
            "ar": "يشمل AC وFVOCI الدين وبعض الالتزامات/الضمانات وغيرها وفق شروط النطاق؛ تغير المخصص في P/L. لا ECL منفصل لـFVTPL أو السهم FVOCI؛ شطب عند عدم وجود توقع معقول بالاسترداد.",
            "en": "Includes AC, debt FVOCI and certain commitments/guarantees and other scoped items; allowance changes in P/L. No separate ECL for FVTPL/equity FVOCI; write off when no reasonable recovery expectation."
          },
          "ref": "IFRS 9:5.5.1, 5.5.8, 5.4.4"
        }
      ],
      "flow": [
        {
          "ar": "حدد الفئة ونموذج ECL الملائم.",
          "en": "Determine category and applicable ECL model."
        },
        {
          "ar": "حدد تغير مخاطر التعثر منذ الاعتراف.",
          "en": "Assess change in default risk since recognition."
        },
        {
          "ar": "احسب المخصص المطلوب ناقص القائم ثم اعرض الأصل.",
          "en": "Compute required less existing allowance then present asset."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "Stage 1 / Stage 2",
            "en": "Stage 1 / Stage 2"
          },
          "treatment": {
            "ar": "12 شهرًا أو العمر؛ فائدة على الإجمالي.",
            "en": "12-month or lifetime; gross interest."
          },
          "ref": "IFRS 9:5.5.3–5.5.5"
        },
        {
          "item": {
            "ar": "Stage 3",
            "en": "Stage 3"
          },
          "treatment": {
            "ar": "مدى العمر؛ فائدة لاحقة على الصافي في الحالات العادية.",
            "en": "Lifetime; subsequent net-basis interest in ordinary cases."
          },
          "ref": "IFRS 9:5.4.1"
        },
        {
          "item": {
            "ar": "Trade simplified",
            "en": "Trade simplified"
          },
          "treatment": {
            "ar": "مدى العمر دون تتبع انتقال المراحل.",
            "en": "Lifetime without tracking stage transitions."
          },
          "ref": "IFRS 9:5.5.15"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ثلاث مراحل في محفظة قروض",
            "en": "Three loan stages"
          },
          "prompt": {
            "ar": "حالة مستقلة: ثلاثة قروض AC غير POCI، إجمالي كل قرض 100,000 وEIR أصلي 10%. A لم تزد المخاطر، 12-month ECL 2,000 ومدى العمر 7,000. B زادت مخاطره جوهريًا وغير متعثر، 12-month ECL 4,000 والعمر 9,000. C متعثر ائتمانيًا والعمر 30,000. القيم ECL مخصومة مرجحة ومبنية على توقعات؛ المخصص الإجمالي القائم 15,000. احسب المخصص والفائدة السنوية التوضيحية التالية بافتراض ثبات الأرصدة عند بدايتها وعدم التعافي.",
            "en": "Independent case: three non-POCI AC loans, gross 100,000 each, original EIR 10%. A no significant increase in risk, 12-month ECL 2,000/lifetime 7,000. B significant rise not impaired, 12-month 4,000/lifetime 9,000. C credit-impaired, lifetime 30,000. ECL amounts are discounted probability-weighted forecast estimates; existing aggregate allowance 15,000. Calculate allowance and illustrative next-year interest on these opening balances assuming no recovery."
          },
          "calculation": [
            {
              "math": "2,000"
            },
            {
              "math": "9,000"
            },
            {
              "math": "30,000"
            },
            {
              "math": "2,000 + 9,000 + 30,000 − 15,000 = 26,000 increase"
            },
            {
              "math": "300,000 − 41,000 = 259,000"
            },
            {
              "math": "100,000×10% + 100,000×10% + 70,000×10% = 27,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسائر ائتمانية متوقعة P/L",
                "en": "ECL loss P/L"
              },
              "debit": 26000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص ECL",
                "en": "ECL allowance"
              },
              "debit": 0,
              "credit": 26000
            }
          ],
          "ref": "IFRS 9:5.4.1, 5.5.3–5.5.5, 5.5.8"
        },
        {
          "title": {
            "ar": "مصفوفة مخصص التجارة",
            "en": "Trade provision matrix"
          },
          "prompt": {
            "ar": "حالة مستقلة: ذمم تجارة بلا مكون تمويل جوهري: 120,000 غير متأخرة بمعدل خسارة مدى العمر 2%، و50,000 متأخرة 8%، و10,000 متأخرة بشدة 40%. المعدلات مخصومة ومعدلة للظروف المستقبلية. المخصص السابق 8,000. احسب الحركة وصافي الذمم.",
            "en": "Independent case: trade receivables without significant financing component: current 120,000 at 2% lifetime loss rate, overdue 50,000 at 8%, severely overdue 10,000 at 40%. Rates discounted and forecast-adjusted. Existing allowance 8,000. Calculate movement and net receivable."
          },
          "calculation": [
            {
              "math": "120,000 × 2% = 2,400"
            },
            {
              "math": "50,000 × 8% = 4,000"
            },
            {
              "math": "10,000 × 40% = 4,000"
            },
            {
              "math": "2,400 + 4,000 + 4,000 = 10,400"
            },
            {
              "math": "10,400 − 8,000 = 2,400"
            },
            {
              "math": "180,000 − 10,400 = 169,600"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة ECL",
                "en": "ECL expense"
              },
              "debit": 2400,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص الذمم",
                "en": "Receivable allowance"
              },
              "debit": 0,
              "credit": 2400
            }
          ],
          "ref": "IFRS 9:5.5.15, B5.5.35"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تنتظر الخسارة المحققة أو التأخر وحده.",
          "en": "Do not wait for incurred loss or rely only on overdue status."
        },
        {
          "ar": "المخصص المطلوب ليس دائمًا مصروف الفترة؛ استخدم الفرق.",
          "en": "Required allowance is not always period expense; use movement."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "ECL يلتقط خطر الائتمان قبل التعثر ويمنع تضخيم الأصل.",
          "en": "ECL captures credit risk before default and avoids overstating assets."
        },
        "trap": {
          "ar": "12-month ECL ليست تدفقات الـ12 شهرًا فقط، ولا تستخدم 12 شهرًا في النموذج المبسط.",
          "en": "12-month ECL is not just 12 months of cash shortfalls; do not use it for simplified lifetime approach."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المخصص A",
              "en": "A allowance"
            },
            {
              "ar": "المخصص B",
              "en": "B allowance"
            },
            {
              "ar": "المخصص C",
              "en": "C allowance"
            },
            {
              "ar": "المخصص المطلوب والحركة",
              "en": "Required and movement"
            },
            {
              "ar": "صافي المحفظة",
              "en": "Net portfolio"
            },
            {
              "ar": "فائدة الفترة التالية",
              "en": "Next-period interest"
            }
          ],
          "why": {
            "ar": "A المرحلة 1، B المرحلة 2، C المرحلة 3. الفائدة التوضيحية A/B على الإجمالي وC على صافي 70,000؛ القيد للحركة الحالية لا لكل مخصص مطلوب.",
            "en": "A Stage 1, B Stage 2, C Stage 3. Illustrative interest A/B gross, C on net 70,000; journal is current movement, not full required allowance."
          }
        },
        {
          "steps": [
            {
              "ar": "المجموعة الأولى",
              "en": "Current band"
            },
            {
              "ar": "المجموعة الثانية",
              "en": "Overdue band"
            },
            {
              "ar": "المجموعة الثالثة",
              "en": "Severe band"
            },
            {
              "ar": "المخصص المطلوب",
              "en": "Required allowance"
            },
            {
              "ar": "الزيادة",
              "en": "Increase"
            },
            {
              "ar": "صافي الذمم",
              "en": "Net receivables"
            }
          ],
          "why": {
            "ar": "النموذج المبسط يستخدم خسائر العمر لكل مجموعة؛ لا نحتاج دليل انتقال Stage 1 إلى 2. المعدلات تعكس معلومات مستقبلية.",
            "en": "Simplified approach uses lifetime losses for every band; no stage migration test. Rates incorporate forward-looking information."
          }
        }
      ],
      "exam": {
        "ar": "اعرض جدول كل أصل أو فئة، المخصص المطلوب والقائم والفرق، ثم EXPLAIN سبب المرحلة وأساس الفائدة.",
        "en": "Show each asset/band, required and prior allowance and movement, then explain stage and interest basis."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs9-derecognition",
      "title": {
        "ar": "إلغاء الاعتراف بالأصول والالتزامات المالية",
        "en": "Derecognition of financial assets and liabilities"
      },
      "summary": {
        "ar": "ابدأ بانتهاء الحقوق أو الوفاء بالالتزام؛ نقل النقد وحده لا يثبت بيع الأصل.",
        "en": "Start with expiry of rights or extinguishment of obligation; cash transfer alone does not prove asset sale."
      },
      "rules": [
        {
          "title": {
            "ar": "الأصل المالي",
            "en": "Financial asset"
          },
          "detail": {
            "ar": "ألغ الأصل عند انتهاء الحقوق التعاقدية أو نقل مؤهل. عند النقل افحص انتقال معظم المخاطر والمنافع؛ إذا احتفظت بمعظمها يستمر الأصل. إذا لم تنقل أو تحتفظ بمعظمها افحص السيطرة، ومع الاحتفاظ بها أثبت استمرار المشاركة حسب المعيار.",
            "en": "Derecognise on expiry of contractual rights or qualifying transfer. Test substantially all risks and rewards. If substantially retained, continue asset. If neither transferred nor retained, assess control; retained control leads to continuing involvement accounting."
          },
          "ref": "IFRS 9:3.2.3–3.2.6, 3.2.16"
        },
        {
          "title": {
            "ar": "الأثر",
            "en": "Result"
          },
          "detail": {
            "ar": "عند إلغاء الأصل بالكامل الفرق بين القيمة الدفترية والمقابل المستلم (مع أي أصل جديد ناقص التزام جديد) يدخل P/L مع معالجة OCI بحسب الفئة.",
            "en": "On full asset derecognition difference between carrying amount and consideration received (including new asset less new liability) enters P/L, with OCI treated according to category."
          },
          "ref": "IFRS 9:3.2.12, 5.7.10"
        },
        {
          "title": {
            "ar": "الالتزام المالي",
            "en": "Financial liability"
          },
          "detail": {
            "ar": "ألغ الالتزام عندما ينقضي تعاقديًا (وفاء أو إلغاء أو انتهاء). تبادل أدوات دين بشروط مختلفة جوهريًا أو تعديل جوهري يعامل كإطفاء القديم وإثبات الجديد؛ فرق القيمة الدفترية والمقابل في P/L.",
            "en": "Derecognise liability when contract extinguished (discharged, cancelled or expires). Exchange on substantially different terms or substantial modification extinguishes old and recognises new; carrying-versus-consideration difference in P/L."
          },
          "ref": "IFRS 9:3.3.1–3.3.3"
        },
        {
          "title": {
            "ar": "اختبار التعديل",
            "en": "Modification test"
          },
          "detail": {
            "ar": "للالتزام تشمل الشروط المختلفة جوهريًا فرق PV لا يقل عن 10% باستخدام EIR الأصلي، مع الرسوم المؤهلة بين المقرض والمقترض؛ افحص أيضًا العوامل النوعية. تعديل غير جوهري لا يُلغي الالتزام ويعاد قياس التدفقات وفق EIR الأصلي.",
            "en": "Substantially different liability terms include at least 10% PV difference discounted at original EIR, including qualifying lender-borrower fees; assess qualitative factors too. Non-substantial modification does not derecognise and modified cash flows are remeasured using original EIR."
          },
          "ref": "IFRS 9:B3.3.6, B5.4.6"
        }
      ],
      "flow": [
        {
          "ar": "للأصل افحص الحقوق ثم مخاطر ومنافع وسيطرة.",
          "en": "For asset assess rights, risks/rewards and control."
        },
        {
          "ar": "للالتزام افحص الإطفاء أو التعديل الجوهري.",
          "en": "For liability assess extinguishment or substantial modification."
        },
        {
          "ar": "صالح القيمة الدفترية مع المقابل والأرصدة الجديدة.",
          "en": "Reconcile carrying amount with consideration and any new balances."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "بيع حقيقي",
            "en": "True sale"
          },
          "treatment": {
            "ar": "إلغاء الأصل ومقارنة المقابل بالصافي.",
            "en": "Derecognise asset and compare consideration to net carrying amount."
          },
          "ref": "IFRS 9:3.2.12"
        },
        {
          "item": {
            "ar": "تمويل بضمان الذمم",
            "en": "Receivable-backed borrowing"
          },
          "treatment": {
            "ar": "إذا احتفظت بمعظم المخاطر والمنافع يبقى الأصل ويثبت التزام بقيمة المتحصل.",
            "en": "If substantially all risks/rewards retained, keep asset and recognise liability for proceeds."
          },
          "ref": "IFRS 9:3.2.15"
        },
        {
          "item": {
            "ar": "سداد الالتزام",
            "en": "Liability settlement"
          },
          "treatment": {
            "ar": "ألغ القيمة الدفترية وأثبت فرق التسوية P/L.",
            "en": "Derecognise carrying amount and recognise settlement difference in P/L."
          },
          "ref": "IFRS 9:3.3.3"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تحويل ذمم دون رجوع",
            "en": "Non-recourse transfer of receivables"
          },
          "prompt": {
            "ar": "حالة مستقلة: ذمم إجمالية 100,000 ومخصص ECL 2,000، نقلت بالكامل إلى طرف مستقل مقابل 96,000 نقدًا. ثبت انتقال جميع المخاطر والمنافع الجوهرية والحقوق، ولا خدمة محتفظ بها أو بنود أخرى. احسب القيد.",
            "en": "Independent case: gross receivables 100,000 with ECL allowance 2,000 transferred in full to independent party for 96,000 cash. Substantially all risks, rewards and rights transferred, no servicing retained or other items. Calculate journal."
          },
          "calculation": [
            {
              "math": "100,000 − 2,000 = 98,000"
            },
            {
              "math": "98,000 − 96,000 = 2,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "النقدية",
                "en": "Cash"
              },
              "debit": 96000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص الذمم",
                "en": "Receivable allowance"
              },
              "debit": 2000,
              "credit": 0
            },
            {
              "account": {
                "ar": "خسارة إلغاء الاعتراف",
                "en": "Derecognition loss"
              },
              "debit": 2000,
              "credit": 0
            },
            {
              "account": {
                "ar": "الذمم الإجمالية",
                "en": "Gross receivables"
              },
              "debit": 0,
              "credit": 100000
            }
          ],
          "ref": "IFRS 9:3.2.6, 3.2.12"
        },
        {
          "title": {
            "ar": "تحويل ذمم مع احتفاظ فعلي بالمخاطر",
            "en": "Transfer with substantial risk retention"
          },
          "prompt": {
            "ar": "حالة مستقلة: ذمم 80,000 بلا مخصص في هذه الوقائع، حصلت المنشأة على 70,000 نقدًا من ممول، لكنها ضمنت كل خسائر الائتمان وظلت معرضة لمعظم المخاطر والمنافع. لا رسوم مقدمة. عالج عند التحويل.",
            "en": "Independent case: receivables 80,000, no allowance on these facts, cash proceeds 70,000 from financier, but seller guarantees all defaults and retains substantially all risks and rewards. No upfront fees. Account at transfer."
          },
          "calculation": [
            {
              "math": "80,000"
            },
            {
              "math": "70,000"
            },
            {
              "math": "0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "النقدية",
                "en": "Cash"
              },
              "debit": 70000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام التمويل",
                "en": "Financing liability"
              },
              "debit": 0,
              "credit": 70000
            }
          ],
          "ref": "IFRS 9:3.2.6, 3.2.15"
        },
        {
          "title": {
            "ar": "تسوية نهائية لقرض",
            "en": "Final debt extinguishment"
          },
          "prompt": {
            "ar": "حالة مستقلة: القيمة الدفترية لقرض 102,000. وافق الدائن على قبول 99,000 نقدًا تسوية نهائية، وتم دفع المبلغ وانقضى الحق القانوني للدائن في الباقي. لا بنود أخرى. احسب القيد.",
            "en": "Independent case: loan carrying amount 102,000. Creditor accepts 99,000 cash as final settlement, payment made and legal right to remainder extinguished. No other items. Calculate journal."
          },
          "calculation": [
            {
              "math": "99,000"
            },
            {
              "math": "102,000 − 99,000 = 3,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "القرض",
                "en": "Loan liability"
              },
              "debit": 102000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 99000
            },
            {
              "account": {
                "ar": "مكسب إطفاء P/L",
                "en": "Extinguishment gain P/L"
              },
              "debit": 0,
              "credit": 3000
            }
          ],
          "ref": "IFRS 9:3.3.1, 3.3.3"
        }
      ],
      "takeaways": [
        {
          "ar": "اختبر الجوهر لا اسم عقد التخصيم.",
          "en": "Test substance rather than factoring label."
        },
        {
          "ar": "لا تسقط الالتزام لمجرد تغير شروطه دون اختبار.",
          "en": "Do not derecognise liability solely because terms changed without assessment."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "إلغاء الاعتراف يمنع إخراج مخاطر اقتصادية ما زالت تتحملها المنشأة.",
          "en": "Derecognition avoids removing risks still borne by entity."
        },
        "trap": {
          "ar": "المتحصل النقدي ≠ بيع تلقائي؛ قارن بالقيمة الدفترية الصافية.",
          "en": "Cash proceeds do not equal automatic sale; compare to net carrying amount."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القيمة الدفترية الصافية",
              "en": "Net carrying amount"
            },
            {
              "ar": "خسارة البيع",
              "en": "Disposal loss"
            }
          ],
          "why": {
            "ar": "استوفي اختبار انتقال معظم المخاطر والمنافع؛ لا يبقى أصل أو التزام تمويلي، والخسارة مقارنة بصافي 98,000 لا الإجمالي.",
            "en": "Substantially all risks and rewards transferred; no retained asset or financing liability; compare proceeds with net 98,000, not gross."
          }
        },
        {
          "steps": [
            {
              "ar": "الذمم المستمرة",
              "en": "Receivable retained"
            },
            {
              "ar": "الالتزام التمويلي",
              "en": "Financing liability"
            },
            {
              "ar": "ربح أو خسارة بيع",
              "en": "Sale gain or loss"
            }
          ],
          "why": {
            "ar": "المتحصل تمويل لا حصيلة بيع محاسبي؛ تبقى الذمم 80,000 ويضاف الالتزام. تقيّم خسائر الائتمان لاحقًا وفق IFRS 9.",
            "en": "Proceeds are financing, not accounting sale; receivables remain and liability recognised. Credit losses continue under IFRS 9."
          }
        },
        {
          "steps": [
            {
              "ar": "المقابل المدفوع",
              "en": "Consideration paid"
            },
            {
              "ar": "مكسب الإطفاء",
              "en": "Extinguishment gain"
            }
          ],
          "why": {
            "ar": "الالتزام انقضى بالكامل؛ لا يُحتفظ بالباقي 3,000. الفرق مكسب في P/L.",
            "en": "Obligation fully extinguished; remaining 3,000 is not retained. Difference is P/L gain."
          }
        }
      ],
      "exam": {
        "ar": "اكتب قرار الاعتراف أولًا مع السبب، ثم SHOW المقابل والقيمة الصافية والفرق؛ EXPLAIN أثر استمرار المخاطر.",
        "en": "State derecognition decision with reason, then SHOW consideration, net balance and difference; EXPLAIN retained risks."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs9-fair-value-hedge",
      "title": {
        "ar": "محاسبة التحوط وتحوط القيمة العادلة",
        "en": "Hedge accounting and fair value hedge"
      },
      "summary": {
        "ar": "التحوط المؤهل يعكس إدارة المخاطر؛ ليس مجرد شراء مشتق.",
        "en": "Qualifying hedge accounting reflects risk management, not merely buying a derivative."
      },
      "rules": [
        {
          "title": {
            "ar": "شروط الأهلية",
            "en": "Eligibility"
          },
          "detail": {
            "ar": "أداة وبند مؤهلان، تعيين وتوثيق رسمي عند بدء العلاقة يحدد الأداة والبند والخطر والاستراتيجية وكيفية تقييم الفعالية. العلاقة الاقتصادية قائمة، مخاطر الائتمان لا تهيمن على التغيرات، ونسبة التحوط تعكس الكميات الفعلية دون اختلال متعمد.",
            "en": "Eligible instrument and item, formal designation and documentation at inception identifying both, risk, strategy and effectiveness approach. Economic relationship exists, credit risk does not dominate value changes, hedge ratio reflects actual quantities without deliberate imbalance."
          },
          "ref": "IFRS 9:6.2–6.4.1"
        },
        {
          "title": {
            "ar": "نوع التحوط",
            "en": "Hedge type"
          },
          "detail": {
            "ar": "تحوط القيمة العادلة يعالج تغير قيمة بند معترف به أو ارتباط مؤكد غير معترف به بسبب خطر محدد؛ تحوط التدفق يعالج تقلب تدفقات محددة قد تؤثر على P/L.",
            "en": "FV hedge addresses changes in fair value of a recognised item or unrecognised firm commitment attributable to designated risk; cash-flow hedge addresses variability of designated cash flows that could affect P/L."
          },
          "ref": "IFRS 9:6.5.2"
        },
        {
          "title": {
            "ar": "القيمة العادلة — القيود",
            "en": "FV hedge accounting"
          },
          "detail": {
            "ar": "في حالة التحوط الاعتيادي لبند AC يثبت تغير الأداة في P/L وتغير البند المنسوب للخطر المحوط يعدل قيمته الدفترية ويثبت في P/L؛ الفرق عدم فعالية. توجد معالجة خاصة لأسهم FVOCI المؤهلة.",
            "en": "For an ordinary FV hedge of an AC item, instrument change in P/L and hedged-item change attributable to designated risk adjusts carrying amount and P/L; difference is ineffectiveness. Special treatment exists for qualifying elected FVOCI equity."
          },
          "ref": "IFRS 9:6.5.8"
        },
        {
          "title": {
            "ar": "الاستمرار والتوقف",
            "en": "Continuing/discontinuing"
          },
          "detail": {
            "ar": "إذا تغيرت النسبة مع بقاء هدف إدارة المخاطر قد يلزم إعادة التوازن؛ التوقف مستقبليًا فقط عند عدم استيفاء الأهلية بعد أي إعادة توازن لازمة. تعديل أساس AC يتحول إلى P/L بالإطفاء بطريقة EIR وفق المعيار.",
            "en": "If hedge ratio changes while objective remains, rebalancing may be needed; discontinue prospectively only if eligibility ceases after any required rebalancing. AC basis adjustment is amortised to P/L via EIR under the standard."
          },
          "ref": "IFRS 9:6.5.5–6.5.6, 6.5.10"
        }
      ],
      "flow": [
        {
          "ar": "حدد الخطر والعلاقة والتوثيق قبل القيد.",
          "en": "Identify risk, relationship and documentation before entries."
        },
        {
          "ar": "احسب تغير المشتق وتغير البند من الخطر المعين فقط.",
          "en": "Calculate derivative change and item change from designated risk only."
        },
        {
          "ar": "سجل الطرفين وقارن صافي P/L.",
          "en": "Record both and compare net P/L."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تحوط FV لبند AC",
            "en": "FV hedge of AC item"
          },
          "treatment": {
            "ar": "التغير في المشتق والبند بسبب الخطر في P/L؛ عدّل البند.",
            "en": "Derivative and item risk changes in P/L; adjust item."
          },
          "ref": "IFRS 9:6.5.8"
        },
        {
          "item": {
            "ar": "مشتق غير معين",
            "en": "Undesignated derivative"
          },
          "treatment": {
            "ar": "القياس عادة FVTPL، ولا تعديل للبند بمجرد المشتق.",
            "en": "Generally FVTPL, without item adjustment merely because of derivative."
          },
          "ref": "IFRS 9:4.1.4, 4.2.1"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تحوط خطر معدل الفائدة على سند ثابت",
            "en": "Interest-rate FV hedge of fixed-rate bond"
          },
          "prompt": {
            "ar": "حالة مستقلة: أصل سند ثابت بالتكلفة المطفأة رصيده قبل التحوط 200,000. عينت المنشأة مشتقًا مؤهلًا، ووثقت الخطر ونسبة التحوط والعلاقة الاقتصادية عند البداية؛ تحققت شروط الفعالية. بدأ المشتق بقيمة صفر. في الإقفال زاد المشتق 7,500، وانخفضت القيمة العادلة للسند بسبب الخطر المعين 8,000. تجاهل الفائدة العادية وECL والضرائب في هذه الحالة. اعرض القيد.",
            "en": "Independent case: fixed-rate AC bond carrying amount immediately before hedge adjustments 200,000. Entity designates eligible derivative and documents risk, ratio and economic relationship at inception; hedge criteria satisfied. Initial derivative FV zero. Closing derivative gains 7,500; bond FV attributable to designated risk falls 8,000. Ignore ordinary interest, ECL, tax for this case. Journal."
          },
          "calculation": [
            {
              "math": "0 + 7,500 = 7,500 asset"
            },
            {
              "math": "200,000 − 8,000 = 192,000"
            },
            {
              "math": "7,500 − 8,000 = −500 P/L"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل المشتق",
                "en": "Derivative asset"
              },
              "debit": 7500,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب أداة التحوط P/L",
                "en": "Hedging instrument gain P/L"
              },
              "debit": 0,
              "credit": 7500
            },
            {
              "account": {
                "ar": "خسارة البند المحوط P/L",
                "en": "Hedged-item loss P/L"
              },
              "debit": 8000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل السند — تعديل التحوط",
                "en": "Bond — hedge adjustment"
              },
              "debit": 0,
              "credit": 8000
            }
          ],
          "ref": "IFRS 9:6.4.1, 6.5.8"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تقارن القيمة العادلة الكلية للبند إذا كان المحوط خطرًا محددًا منها.",
          "en": "Do not use total item FV if only a specified risk designated."
        },
        {
          "ar": "وجود مشتق وحده لا يكفي لمحاسبة التحوط.",
          "en": "Having a derivative alone does not qualify for hedge accounting."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التعديل يعكس المقابلة المحاسبية لأثر الخطر المعين.",
          "en": "Adjustment matches the designated risk effects."
        },
        "trap": {
          "ar": "لا تضع المكسب الفعال في OCI تلقائيًا في تحوط FV.",
          "en": "Do not automatically place effective gain in OCI for FV hedge."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "أداة التحوط",
              "en": "Hedging instrument"
            },
            {
              "ar": "تعديل البند",
              "en": "Hedged-item adjustment"
            },
            {
              "ar": "صافي عدم الفعالية",
              "en": "Net ineffectiveness"
            }
          ],
          "why": {
            "ar": "الطرفان في P/L لحالة تحوط FV هذه، ويسجل انخفاض 8,000 كتعديل للبند AC؛ الفرق 500 خسارة عدم فعالية. لا OCI بهذا المثال.",
            "en": "Both changes go to P/L in this FV hedge; 8,000 loss adjusts AC item. Difference 500 is ineffectiveness loss. No OCI in this case."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN شروط التعيين والتوثيق من الوقائع، ثم SHOW طرفي التغير ومبلغ عدم الفعالية؛ اذكر أثر المركز المالي.",
        "en": "Explain designation/documentation from facts, SHOW both changes and ineffectiveness; state SFP effect."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs9-cash-flow-hedge",
      "title": {
        "ar": "تحوط التدفقات النقدية والإفصاح",
        "en": "Cash flow hedge and disclosure"
      },
      "summary": {
        "ar": "الجزء الفعال في احتياطي OCI؛ المعالجة التالية تعتمد هل التدفق يؤثر P/L أم ينشئ أصلًا أو التزامًا غير مالي.",
        "en": "Effective portion enters OCI reserve; later treatment depends on P/L impact versus recognition of non-financial asset/liability."
      },
      "rules": [
        {
          "title": {
            "ar": "الحد الأدنى",
            "en": "Lower-of test"
          },
          "detail": {
            "ar": "اضبط احتياطي التحوط إلى الأقل بالقيمة المطلقة من المكسب/الخسارة التراكمية على أداة التحوط والتغير التراكمي في القيمة الحالية للتدفقات المحوطة؛ الفعال OCI والباقي عدم فعالية P/L.",
            "en": "Cash-flow hedge reserve is lesser in absolute terms of cumulative instrument gain/loss and cumulative present-value change in hedged cash flows; effective portion OCI, remainder P/L ineffectiveness."
          },
          "ref": "IFRS 9:6.5.11"
        },
        {
          "title": {
            "ar": "عنصر غير مالي",
            "en": "Non-financial item"
          },
          "detail": {
            "ar": "عند تحقق معاملة متوقعة تؤدي إلى أصل أو التزام غير مالي، أزل مبلغ الاحتياطي المرتبط وأدرجه مباشرة في التكلفة/القيمة الدفترية الأولية، وليس إعادة تصنيف إلى P/L.",
            "en": "When forecast transaction results in non-financial asset/liability, remove related reserve and include directly in initial cost/carrying amount, not P/L reclassification."
          },
          "ref": "IFRS 9:6.5.11(d)(i)"
        },
        {
          "title": {
            "ar": "عنصر يؤثر على P/L",
            "en": "Item affecting P/L"
          },
          "detail": {
            "ar": "في الحالات الأخرى أعد تصنيف الاحتياطي إلى P/L عندما تؤثر التدفقات المحوطة عليه. إذا لم تعد التدفقات المتوقعة متوقعة الحدوث أصلاً، أعد تصنيف الاحتياطي فورًا؛ إذا بقيت متوقعة رغم توقف العلاقة احتفظ به وفق المعيار.",
            "en": "Otherwise recycle reserve to P/L when hedged cash flows affect P/L. If forecast cash flows no longer expected to occur, recycle immediately; if still expected despite discontinuation, keep reserve as required."
          },
          "ref": "IFRS 9:6.5.11(d)(ii), 6.5.12"
        },
        {
          "title": {
            "ar": "الإفصاح",
            "en": "Disclosure"
          },
          "detail": {
            "ar": "اشرح استراتيجية إدارة المخاطر، كيفية تأثير التحوط في توقيت ومبلغ وعدم يقين التدفقات المستقبلية وأثره على القوائم؛ اربط بأحكام IFRS 7 ومخاطر الائتمان والسيولة والسوق.",
            "en": "Explain risk-management strategy, how hedging affects amount, timing and uncertainty of future cash flows, and financial statement impact; link to IFRS 7 credit, liquidity and market risks."
          },
          "ref": "IFRS 7:21A–24G, 31–42"
        }
      ],
      "flow": [
        {
          "ar": "حدد معاملة مستقبلية محتملة بدرجة عالية وعلاقة مؤهلة.",
          "en": "Identify highly probable forecast transaction and eligible relationship."
        },
        {
          "ar": "احسب الحد الأدنى التراكمي والجزء غير الفعال.",
          "en": "Compute cumulative lower-of and ineffective part."
        },
        {
          "ar": "حدد إعادة التصنيف أم تعديل أساس الأصل.",
          "en": "Decide recycling or basis adjustment."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "شراء مخزون مستقبلي",
            "en": "Forecast inventory purchase"
          },
          "treatment": {
            "ar": "تعديل أساس المخزون مباشرة من الاحتياطي.",
            "en": "Direct inventory basis adjustment from reserve."
          },
          "ref": "IFRS 9:6.5.11(d)(i)"
        },
        {
          "item": {
            "ar": "فوائد متغيرة",
            "en": "Variable interest"
          },
          "treatment": {
            "ar": "أعد التصنيف عندما يؤثر مصروف الفائدة على P/L.",
            "en": "Recycle when interest expense affects P/L."
          },
          "ref": "IFRS 9:6.5.11(d)(ii)"
        },
        {
          "item": {
            "ar": "عدم الفعالية",
            "en": "Ineffectiveness"
          },
          "treatment": {
            "ar": "الجزء الزائد من تغير الأداة على الفعال في P/L.",
            "en": "Instrument change in excess of effective portion in P/L."
          },
          "ref": "IFRS 9:6.5.11(c)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تحوط شراء مخزون — تعديل أساس",
            "en": "Forecast inventory hedge — basis adjustment"
          },
          "prompt": {
            "ar": "حالة مستقلة: تعاقدت منشأة على مشتق عملة لتحوط شراء مخزون متوقع بدرجة عالية؛ وثقت علاقة مؤهلة منذ البداية، قيمة المشتق صفر. عند تاريخ الشراء مكسب المشتق التراكمي 12,000، وخسارة القيمة الحالية للتدفق المحوط بسبب العملة 10,000، وتكلفة الشراء الفعلية 110,000 نقدًا. يسوى المشتق نقدًا في التاريخ نفسه، لا قيمة زمنية مستبعدة ولا أثر ضريبي. احسب القيود.",
            "en": "Independent case: FX derivative hedges highly probable forecast inventory purchase; qualifying relationship documented from inception, initial derivative zero. At purchase cumulative derivative gain 12,000, cumulative PV loss of hedged cash flow from FX 10,000; actual cash purchase cost 110,000. Derivative cash-settled same date; no excluded time value or tax effect. Journal."
          },
          "calculation": [
            {
              "math": "min(12,000, 10,000) = 10,000 OCI"
            },
            {
              "math": "12,000 − 10,000 = 2,000 P/L gain"
            },
            {
              "math": "110,000 − 10,000 = 100,000"
            },
            {
              "math": "110,000 − 12,000 = 98,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل المشتق",
                "en": "Derivative asset"
              },
              "debit": 12000,
              "credit": 0
            },
            {
              "account": {
                "ar": "OCI — احتياطي تحوط التدفق",
                "en": "OCI — cash flow hedge reserve"
              },
              "debit": 0,
              "credit": 10000
            },
            {
              "account": {
                "ar": "مكسب عدم الفعالية P/L",
                "en": "Ineffectiveness gain P/L"
              },
              "debit": 0,
              "credit": 2000
            },
            {
              "account": {
                "ar": "النقدية (تسوية المشتق)",
                "en": "Cash (derivative settlement)"
              },
              "debit": 12000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل المشتق",
                "en": "Derivative asset"
              },
              "debit": 0,
              "credit": 12000
            },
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
                "ar": "النقدية (شراء)",
                "en": "Cash (purchase)"
              },
              "debit": 0,
              "credit": 110000
            },
            {
              "account": {
                "ar": "احتياطي تحوط التدفق",
                "en": "Cash flow hedge reserve"
              },
              "debit": 10000,
              "credit": 0
            },
            {
              "account": {
                "ar": "المخزون — تعديل الأساس",
                "en": "Inventory — basis adjustment"
              },
              "debit": 0,
              "credit": 10000
            }
          ],
          "ref": "IFRS 9:6.5.11"
        },
        {
          "title": {
            "ar": "تحوط فوائد متغيرة — إعادة تصنيف",
            "en": "Variable-interest hedge — recycling"
          },
          "prompt": {
            "ar": "حالة مستقلة: علاقة تحوط تدفق مؤهلة موثقة لفائدة قرض متغيرة، أداة أولية صفر. عند التسوية مكسب الأداة التراكمي 8,000 وخسارة التدفقات المحوطة بالقيمة الحالية 9,000. تدفع فوائد الفترة 19,000 وتقبض 8,000 من المشتق في التاريخ نفسه؛ الاحتياطي الافتتاحي صفر، لا ضريبة. احسب الأثر.",
            "en": "Independent case: documented qualifying cash-flow hedge of variable loan interest, initial instrument zero. At settlement cumulative instrument gain 8,000 and hedged cash-flow PV loss 9,000. Pay period interest 19,000 and receive derivative cash 8,000 same date; opening reserve zero, no tax. Calculate effect."
          },
          "calculation": [
            {
              "math": "min(8,000, 9,000) = 8,000 OCI"
            },
            {
              "math": "8,000 − 8,000 = 0"
            },
            {
              "math": "19,000 − 8,000 = 11,000"
            },
            {
              "math": "8,000 − 8,000 = 0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل المشتق",
                "en": "Derivative asset"
              },
              "debit": 8000,
              "credit": 0
            },
            {
              "account": {
                "ar": "OCI — احتياطي تحوط التدفق",
                "en": "OCI — cash flow hedge reserve"
              },
              "debit": 0,
              "credit": 8000
            },
            {
              "account": {
                "ar": "النقدية (تسوية المشتق)",
                "en": "Cash (derivative settlement)"
              },
              "debit": 8000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل المشتق",
                "en": "Derivative asset"
              },
              "debit": 0,
              "credit": 8000
            },
            {
              "account": {
                "ar": "مصروف الفوائد",
                "en": "Interest expense"
              },
              "debit": 19000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 19000
            },
            {
              "account": {
                "ar": "احتياطي تحوط التدفق",
                "en": "Cash flow hedge reserve"
              },
              "debit": 8000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف الفوائد — إعادة تصنيف",
                "en": "Interest expense — recycle"
              },
              "debit": 0,
              "credit": 8000
            }
          ],
          "ref": "IFRS 9:6.5.11"
        }
      ],
      "takeaways": [
        {
          "ar": "الحد الأدنى تراكمي، لا مقارنة تغيرات الفترة منفصلة إذا سبقها احتياطي.",
          "en": "Lower-of test is cumulative; do not compare isolated period changes when a reserve already exists."
        },
        {
          "ar": "لا تعالج تحوط المخزون كما تعالج تحوط الفائدة.",
          "en": "Do not treat inventory hedge like interest hedge."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الفكرة ربط الأداة بالتدفق الحقيقي دون إخفاء عدم الفعالية.",
          "en": "Purpose is to align hedging instrument with actual cash flow without hiding ineffectiveness."
        },
        "trap": {
          "ar": "المخزون: basis adjustment؛ الفائدة: recycling؛ لا تخلط النوعين.",
          "en": "Inventory: basis adjustment; interest: recycling; do not confuse them."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الجزء الفعال",
              "en": "Effective portion"
            },
            {
              "ar": "عدم الفعالية",
              "en": "Ineffectiveness"
            },
            {
              "ar": "تكلفة المخزون بعد تعديل الأساس",
              "en": "Inventory after basis adjustment"
            },
            {
              "ar": "صافي الدفع",
              "en": "Net cash paid"
            }
          ],
          "why": {
            "ar": "الاحتياطي 10,000 يزيل مباشرة من حقوق الملكية ويخفض تكلفة المخزون؛ لا يعاد تصنيفه إلى P/L عند الشراء. 2,000 عدم فعالية مكسب P/L منفصل.",
            "en": "Reserve 10,000 removed directly from equity and reduces inventory cost; no P/L recycling at purchase. 2,000 ineffectiveness remains a separate P/L gain."
          }
        },
        {
          "steps": [
            {
              "ar": "الفعال",
              "en": "Effective portion"
            },
            {
              "ar": "عدم فعالية الأداة",
              "en": "Instrument ineffectiveness"
            },
            {
              "ar": "صافي مصروف الفائدة",
              "en": "Net interest expense"
            },
            {
              "ar": "الاحتياطي بعد إعادة التصنيف",
              "en": "Reserve after recycling"
            }
          ],
          "why": {
            "ar": "المشتق أقل من الخسارة المحوطة، فلا زيادة في الأداة تذهب إلى P/L كعدم فعالية. عندما يظهر مصروف الفوائد يعاد تصنيف 8,000 إلى P/L لتخفيض المصروف.",
            "en": "Instrument gain below hedged loss, so no excess instrument gain recognised as ineffectiveness. When interest expense affects P/L, recycle 8,000 to reduce it."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الحد الأدنى والجزء الزائد ثم القيد بعد تحقق التدفق؛ EXPLAIN متى ينتقل الاحتياطي ولماذا، واذكر إفصاح IFRS 7 المناسب.",
        "en": "SHOW lower-of, excess and subsequent entry; EXPLAIN when and why reserve moves; mention relevant IFRS 7 disclosure."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
