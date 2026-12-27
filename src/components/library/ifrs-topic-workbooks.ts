import type { BilingualSheetText as Bi, Ias16StudySheet } from "./dipifr-ias16-sheet-schema";

export type IfrsTopicCode = "IFRS 15" | "IFRS 16";
export type IfrsTopicReview = Readonly<{
  lens: Readonly<{why: Bi; trap: Bi}>;
  working: ReadonlyArray<Readonly<{steps: readonly Bi[]; why: Bi; extra?: readonly string[]}>>;
  exam: Bi;
}>;
export type IfrsTopic = Readonly<{sheet: Ias16StudySheet; review: IfrsTopicReview}>;

/** Original bilingual study examples. No DipIFR mock-paper data is imported or changed. */
export const ifrsTopicWorkbooks = {
  "IFRS 15": [
    {
      "sheet": {
        "id": "ifrs15-contract-five-steps",
        "title": {
          "ar": "العقد وخطوات الاعتراف الخمس",
          "en": "Contract and the five revenue steps"
        },
        "summary": {
          "ar": "ابدأ بالعقد المؤهل ثم حدد ما وعدت بنقله للعميل، لا الفواتير أو التحصيل وحدهما.",
          "en": "Start with an eligible contract and identify what is promised to the customer, not invoices or cash alone."
        },
        "rules": [
          {
            "title": {
              "ar": "شروط العقد",
              "en": "Contract criteria"
            },
            "detail": {
              "ar": "موافقة والتزام الأطراف، حقوق وشروط دفع محددة، جوهر تجاري، ورجحان تحصيل المقابل الذي تستحقه المنشأة. أعد تقييم العقد غير المؤهل عند تغير الوقائع.",
              "en": "Approval and commitment, identifiable rights and payment terms, commercial substance, and probable collection of consideration to which the entity is entitled. Reassess ineligible contracts as facts change."
            },
            "ref": "IFRS 15:9–16"
          },
          {
            "title": {
              "ar": "التزام أداء مستقل",
              "en": "Distinct performance obligation"
            },
            "detail": {
              "ar": "يستفيد العميل من السلعة أو الخدمة منفردة أو مع موارد متاحة، والوعد قابل للتحديد منفصلًا في سياق العقد؛ السلسلة المتجانسة التي تحقق شروطها التزام واحد.",
              "en": "The customer can benefit from the good or service alone or with available resources, and the promise is separately identifiable within the contract. A qualifying series of substantially similar services is one obligation."
            },
            "ref": "IFRS 15:22–30"
          },
          {
            "title": {
              "ar": "التخصيص والاعتراف",
              "en": "Allocate and recognise"
            },
            "detail": {
              "ar": "حدد سعر المعاملة وخصصه بنسبة أسعار البيع المستقلة عند البداية، مع مراعاة الاستثناءات المحددة للخصم والمقابل المتغير؛ اعترف عند انتقال السيطرة.",
              "en": "Determine transaction price and allocate by relative stand-alone selling prices at inception, subject to the specific discount and variable-consideration exceptions; recognise when control transfers."
            },
            "ref": "IFRS 15:47, 73–86, 31"
          }
        ],
        "flow": [
          {
            "ar": "تحقق من العقد وأطرافه وحقوقه.",
            "en": "Validate the contract, parties and rights."
          },
          {
            "ar": "حدد كل وعد مستقل وقِس سعر المعاملة.",
            "en": "Identify distinct promises and measure the transaction price."
          },
          {
            "ar": "خصص السعر وحدد توقيت انتقال السيطرة لكل التزام.",
            "en": "Allocate the price and determine when each obligation transfers."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "دفعة مقدمة",
              "en": "Advance payment"
            },
            "treatment": {
              "ar": "التزام عقد حتى أداء الوعد؛ ليست إيرادًا تلقائيًا.",
              "en": "Contract liability until the promise is performed; not automatic revenue."
            },
            "ref": "IFRS 15:106"
          },
          {
            "item": {
              "ar": "سلعة وخدمة مستقلتان",
              "en": "Distinct good and service"
            },
            "treatment": {
              "ar": "خصص نسبيًا واعترف بكل التزام على حدة.",
              "en": "Allocate relatively and recognise each obligation separately."
            },
            "ref": "IFRS 15:22, 73–74"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "آلة وخدمة صيانة",
              "en": "Machine plus maintenance"
            },
            "prompt": {
              "ar": "عقد مستوفٍ للشروط: آلة وصيانة سنة مستقلة. سعر البيع المستقل للآلة 90,000 وللصيانة 30,000 ريال؛ المقابل 108,000 يُقبض مقدمًا. سلّمت الآلة الآن، ولم تبدأ الصيانة؛ لا ضريبة في المثال. احسب التخصيص وسجل القبض والتسليم.",
              "en": "An eligible contract includes a machine and distinct one-year maintenance. Stand-alone prices are SAR 90,000 and 30,000; SAR 108,000 is received in advance. The machine is delivered now and maintenance has not started; ignore tax. Allocate and record receipt and delivery."
            },
            "calculation": [
              {
                "math": "90,000 + 30,000 = 120,000"
              },
              {
                "math": "108,000 × 90,000 ÷ 120,000 = 81,000"
              },
              {
                "math": "108,000 × 30,000 ÷ 120,000 = 27,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "النقدية — القبض",
                  "en": "Cash — receipt"
                },
                "debit": 108000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "التزام العقد — القبض",
                  "en": "Contract liability — receipt"
                },
                "debit": 0,
                "credit": 108000
              },
              {
                "account": {
                  "ar": "التزام العقد — التسليم",
                  "en": "Contract liability — delivery"
                },
                "debit": 81000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "إيراد الآلة",
                  "en": "Machine revenue"
                },
                "debit": 0,
                "credit": 81000
              }
            ],
            "ref": "IFRS 15:31, 73–74, 106"
          }
        ],
        "takeaways": [
          {
            "ar": "قد تُدمج عقود مترابطة وفق شروط الفقرة 17.",
            "en": "Combine related contracts only when paragraph 17 criteria apply."
          },
          {
            "ar": "لا تخلط الوعد المميز مع نشاط داخلي للتجهيز.",
            "en": "Do not treat an internal setup activity as a distinct promise."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "تقسيم الوعد يمنع ربط الإيراد بمواعيد الفوترة.",
            "en": "Separating promises prevents revenue being driven by billing dates."
          },
          "trap": {
            "ar": "لا تستخدم سعر البيع المستقل كإيراد إذا كان إجمالي مقابل العقد أقل من الإجمالي.",
            "en": "Do not use stand-alone selling price as revenue when total consideration is smaller."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "إجمالي أسعار البيع المستقلة",
                "en": "Total stand-alone selling prices"
              },
              {
                "ar": "تخصيص الآلة",
                "en": "Machine allocation"
              },
              {
                "ar": "تخصيص الصيانة المؤجلة",
                "en": "Deferred maintenance allocation"
              }
            ],
            "why": {
              "ar": "السيطرة على الآلة انتقلت؛ 81,000 إيراد الآن. يبقى 27,000 التزام عقد ويُعترف به خلال تقديم الصيانة. لم نفترض اعترافًا بالمجموع عند القبض.",
              "en": "Control of the machine transferred, so recognise 81,000 now. The remaining 27,000 is a contract liability released during maintenance. Receipt does not justify recognising the whole amount."
            }
          }
        ],
        "exam": {
          "ar": "اكتب الشروط، سمِّ الالتزامين، اعرض نسب التخصيص ثم علل الإيراد والالتزام الباقي.",
          "en": "State the contract criteria, name both obligations, show allocation percentages, then justify revenue and the residual liability."
        }
      }
    },
    {
      "sheet": {
        "id": "ifrs15-variable-returns",
        "title": {
          "ar": "المقابل المتغير والمرتجعات",
          "en": "Variable consideration and returns"
        },
        "summary": {
          "ar": "قدّر المقابل المتوقع ثم طبّق قيد عدم الانعكاس الجوهري.",
          "en": "Estimate consideration, then apply the significant-reversal constraint."
        },
        "rules": [
          {
            "title": {
              "ar": "أفضل طريقة للتقدير",
              "en": "Estimation method"
            },
            "detail": {
              "ar": "القيمة المتوقعة لمجموعة نتائج أو المبلغ الأكثر احتمالًا إذا كان أفضل تنبؤ، واستخدم الطريقة باستمرار.",
              "en": "Use expected value for multiple outcomes or the most likely amount when it best predicts consideration; apply consistently."
            },
            "ref": "IFRS 15:50–54"
          },
          {
            "title": {
              "ar": "قيد المقابل المتغير",
              "en": "Constraint"
            },
            "detail": {
              "ar": "أدرج فقط المقدار الذي يُرجّح بدرجة عالية ألا يؤدي حسم عدم التأكد إلى انعكاس جوهري للإيراد التراكمي.",
              "en": "Include only the amount for which it is highly probable that resolving uncertainty will not cause a significant cumulative revenue reversal."
            },
            "ref": "IFRS 15:56–59"
          },
          {
            "title": {
              "ar": "حق الرد",
              "en": "Right of return"
            },
            "detail": {
              "ar": "إيراد للمنتجات المتوقع ألا تُرد؛ التزام رد المقابل، وأصل لاسترداد المخزون بعد مراعاة تكاليف الاسترداد والانخفاض.",
              "en": "Revenue for goods expected not to be returned, a refund liability, and an asset for recovery of goods after recovery costs and impairment."
            },
            "ref": "IFRS 15:B20–B27"
          }
        ],
        "flow": [
          {
            "ar": "حدد المصدر: خصم أو غرامة أو مكافأة أو رد.",
            "en": "Identify discount, penalty, bonus or return."
          },
          {
            "ar": "قدّر المقابل ثم اختبر قيد الانعكاس.",
            "en": "Estimate consideration and test the constraint."
          },
          {
            "ar": "أعد القياس عند كل تاريخ تقرير.",
            "en": "Update the estimate each reporting date."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "مكافأة ثنائية",
              "en": "Binary bonus"
            },
            "treatment": {
              "ar": "قد يكون المبلغ الأكثر احتمالًا أفضل تقدير؛ طبّق القيد أيضًا.",
              "en": "Most likely amount may be more predictive; still apply the constraint."
            },
            "ref": "IFRS 15:53, 56"
          },
          {
            "item": {
              "ar": "رد متوقع",
              "en": "Expected return"
            },
            "treatment": {
              "ar": "لا تعترف بكل المقبوض؛ افصل التزام الرد وأصل الاسترداد.",
              "en": "Do not recognise all proceeds; separate refund liability and recovery asset."
            },
            "ref": "IFRS 15:B21"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "مبيعات مع حق رد",
              "en": "Sales with a return right"
            },
            "prompt": {
              "ar": "بيع 100 وحدة نقدًا بسعر 1,000 وتكلفة 600 ريال للوحدة. يتوقع رد 5 وحدات وفق بيانات موثوقة، واستوفى تقدير الإيراد قيد عدم الانعكاس؛ لا توجد تكاليف استرداد أو انخفاض. ما الإيراد والتزام الرد وأصل الاسترداد والتكلفة؟",
              "en": "100 units sell for cash at SAR 1,000 each and cost SAR 600 each. Reliable evidence supports five expected returns, and the revenue estimate satisfies the reversal constraint; no recovery cost or impairment. Calculate revenue, refund liability, recovery asset and cost."
            },
            "calculation": [
              {
                "math": "(100 − 5) × 1,000 = 95,000"
              },
              {
                "math": "5 × 1,000 = 5,000"
              },
              {
                "math": "5 × 600 = 3,000"
              },
              {
                "math": "(100 − 5) × 600 = 57,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "النقدية",
                  "en": "Cash"
                },
                "debit": 100000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "إيراد",
                  "en": "Revenue"
                },
                "debit": 0,
                "credit": 95000
              },
              {
                "account": {
                  "ar": "التزام رد المقابل",
                  "en": "Refund liability"
                },
                "debit": 0,
                "credit": 5000
              },
              {
                "account": {
                  "ar": "أصل استرداد",
                  "en": "Recovery asset"
                },
                "debit": 3000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "تكلفة المبيعات",
                  "en": "Cost of sales"
                },
                "debit": 57000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "المخزون",
                  "en": "Inventory"
                },
                "debit": 0,
                "credit": 60000
              }
            ],
            "ref": "IFRS 15:56–59, B20–B27"
          }
        ],
        "takeaways": [
          {
            "ar": "راجع تقدير المقابل في نهاية كل فترة تقرير.",
            "en": "Update estimated consideration at each reporting date."
          },
          {
            "ar": "الخصم أو الحافز المدفوع للعميل يخفض السعر عادةً إلا مقابل سلعة/خدمة مستقلة.",
            "en": "Consideration paid to a customer generally reduces price unless for a distinct good or service. IFRS 15:70–72."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "عدم التأكد لا يبرر الاعتراف بمقابل لا يرجح استحقاقه.",
            "en": "Uncertainty does not justify recognising consideration unlikely to be retained."
          },
          "trap": {
            "ar": "القيد ليس اختبار الاحتمال العادي؛ ولا تخصم تكلفة الرد من الإيراد مرة أخرى.",
            "en": "The constraint is not an ordinary probability test; do not deduct the return cost from revenue again."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "الإيراد المتوقع",
                "en": "Expected revenue"
              },
              {
                "ar": "التزام الرد",
                "en": "Refund liability"
              },
              {
                "ar": "أصل استرداد البضاعة",
                "en": "Recovery asset"
              },
              {
                "ar": "تكلفة المبيعات",
                "en": "Cost of sales"
              }
            ],
            "why": {
              "ar": "المقبوض 100,000 لكن المتوقع استحقاقه 95,000. أصل 3,000 يمثل حق استرداد وحدات لا تكلفة بيع نهائية، ويعاد تقدير الأرصدة لاحقًا.",
              "en": "Cash received is 100,000 but expected entitlement is 95,000. The 3,000 asset represents recoverable inventory rather than final cost of sales; update balances subsequently."
            }
          }
        ],
        "exam": {
          "ar": "اعرض تقدير الإيراد منفصلًا عن قيد الاعتراف، ثم التزام الرد وأصل الاسترداد والقيود.",
          "en": "Show the revenue estimate separately from the recognition constraint, then refund liability, recovery asset and journals."
        }
      }
    },
    {
      "sheet": {
        "id": "ifrs15-financing",
        "title": {
          "ar": "مكوّن التمويل الجوهري",
          "en": "Significant financing component"
        },
        "summary": {
          "ar": "اعزل سعر البيع النقدي عن عنصر التمويل عندما يمنح التوقيت منفعة تمويل جوهرية.",
          "en": "Separate cash selling price from financing where timing provides a significant financing benefit."
        },
        "rules": [
          {
            "title": {
              "ar": "تقييم التمويل",
              "en": "Assess financing"
            },
            "detail": {
              "ar": "راعِ فرق السعر النقدي عن المقابل الموعود وطول الفترة ومعدل السوق؛ لا يعتبر كل تأخير تمويلًا إذا كان لسبب آخر متناسب.",
              "en": "Consider the cash price difference, length of time and market rate; not every timing gap represents financing if proportionate to another reason."
            },
            "ref": "IFRS 15:60–62"
          },
          {
            "title": {
              "ar": "الوسيلة العملية",
              "en": "Practical expedient"
            },
            "detail": {
              "ar": "يجوز عدم التعديل إذا توقعت المنشأة عند البداية سنة أو أقل بين نقل السلعة/الخدمة والدفع.",
              "en": "No adjustment is required under the optional expedient when transfer-to-payment interval is expected to be one year or less."
            },
            "ref": "IFRS 15:63"
          },
          {
            "title": {
              "ar": "سعر الخصم والعرض",
              "en": "Discount rate and display"
            },
            "detail": {
              "ar": "حدد المعدل عند بداية العقد على أساس معاملة تمويل منفصلة مع العميل، ولا تعدله للتغير اللاحق؛ اعرض أثر التمويل منفصلًا عن إيراد العقد.",
              "en": "Set the rate at inception as for a separate financing transaction with the customer, do not update it subsequently, and show financing effects separately from contract revenue."
            },
            "ref": "IFRS 15:64–65"
          }
        ],
        "flow": [
          {
            "ar": "قارن النقدي بالمؤجل وحدد وجود التمويل.",
            "en": "Compare cash and deferred prices; determine financing."
          },
          {
            "ar": "احسب القيمة الحالية عند نقل السيطرة.",
            "en": "Calculate present value when control transfers."
          },
          {
            "ar": "افصل الفائدة وارفع رصيد المدين حتى التحصيل.",
            "en": "Separate interest and accrete the receivable until receipt."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "مقابل مؤجل جوهري",
              "en": "Significant deferred consideration"
            },
            "treatment": {
              "ar": "إيراد بالقيمة النقدية، وفائدة لاحقة.",
              "en": "Revenue at cash price and subsequent finance income."
            },
            "ref": "IFRS 15:60, 65"
          },
          {
            "item": {
              "ar": "الفترة سنة أو أقل",
              "en": "One year or less"
            },
            "treatment": {
              "ar": "الوسيلة العملية اختيارية عند تحقق توقع البداية.",
              "en": "Optional practical expedient when inception expectation qualifies."
            },
            "ref": "IFRS 15:63"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "بيع مؤجل لعامين",
              "en": "Two-year deferred sale"
            },
            "prompt": {
              "ar": "انتقلت السيطرة اليوم. سعر البيع النقدي 100,000 ريال، والمبلغ غير المشروط المستحق بعد سنتين 121,000، ومعدل تمويل العميل 10% سنويًا. لا دفعات وسيطة أو اضمحلال. احسب إيراد البيع وفائدة كل سنة وسجل القيود حتى التحصيل.",
              "en": "Control transfers today. Cash selling price SAR 100,000; unconditional amount due in two years SAR 121,000; customer financing rate 10% annually. No interim payments or impairment. Calculate sales revenue and each year's interest, then record through receipt."
            },
            "calculation": [
              {
                "math": "121,000 ÷ 1.10² = 100,000"
              },
              {
                "math": "100,000 × 10% = 10,000"
              },
              {
                "math": "110,000 × 10% = 11,000"
              },
              {
                "math": "100,000 + 10,000 + 11,000 = 121,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "المدينون — عند البيع",
                  "en": "Receivable — sale"
                },
                "debit": 100000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "الإيراد",
                  "en": "Revenue"
                },
                "debit": 0,
                "credit": 100000
              },
              {
                "account": {
                  "ar": "المدينون — سنة 1",
                  "en": "Receivable — year 1"
                },
                "debit": 10000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "دخل التمويل — سنة 1",
                  "en": "Finance income — year 1"
                },
                "debit": 0,
                "credit": 10000
              },
              {
                "account": {
                  "ar": "المدينون — سنة 2",
                  "en": "Receivable — year 2"
                },
                "debit": 11000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "دخل التمويل — سنة 2",
                  "en": "Finance income — year 2"
                },
                "debit": 0,
                "credit": 11000
              },
              {
                "account": {
                  "ar": "النقدية",
                  "en": "Cash"
                },
                "debit": 121000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "المدينون — التحصيل",
                  "en": "Receivable — collection"
                },
                "debit": 0,
                "credit": 121000
              }
            ],
            "ref": "IFRS 15:60–65"
          }
        ],
        "takeaways": [
          {
            "ar": "التقييم عند البداية؛ لا تعديل لاحق للمعدل بسبب تغير المخاطر.",
            "en": "Assess at inception; do not reset the rate for subsequent risk changes."
          },
          {
            "ar": "اتبع IFRS 9 لاضمحلال المدينون عند انطباقه.",
            "en": "Apply IFRS 9 impairment to the receivable where applicable."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "قيمة تمويل العميل منفصلة عن قيمة السلعة.",
            "en": "Customer financing value is separate from the good's value."
          },
          "trap": {
            "ar": "لا تثبت 121,000 إيرادًا فورًا؛ ولا تغيّر معدل الخصم بتغير الفائدة السوقية لاحقًا.",
            "en": "Do not record 121,000 as immediate revenue or reset the rate for later market movements."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "إيراد البيع اليوم",
                "en": "Revenue today"
              },
              {
                "ar": "فائدة السنة الأولى",
                "en": "Year 1 interest"
              },
              {
                "ar": "فائدة السنة الثانية",
                "en": "Year 2 interest"
              },
              {
                "ar": "رصيد التحصيل",
                "en": "Collection balance"
              }
            ],
            "why": {
              "ar": "التأجيل يمنح العميل تمويلًا. يُعترف بالإيراد 100,000 عند انتقال السيطرة، والباقي 21,000 دخل تمويل على السنتين، وليس إيراد مبيعات عند البداية.",
              "en": "The deferral finances the customer. Recognise revenue of 100,000 at transfer and 21,000 finance income over two years, not sales revenue at inception."
            }
          }
        ],
        "exam": {
          "ar": "أظهر PV ثم جدول نمو الذمة وفصل التمويل، واذكر متى تتطبق الوسيلة العملية.",
          "en": "Show present value, receivable accretion and separate finance income, then state when the expedient applies."
        }
      }
    },
    {
      "sheet": {
        "id": "ifrs15-progress",
        "title": {
          "ar": "توقيت الإيراد وقياس التقدم",
          "en": "Revenue timing and measuring progress"
        },
        "summary": {
          "ar": "لا تستخدم مدة العقد أو إصدار الفاتورة كبديل عن انتقال السيطرة.",
          "en": "Do not substitute contract duration or invoicing for transfer of control."
        },
        "rules": [
          {
            "title": {
              "ar": "على مدى الزمن",
              "en": "Over time"
            },
            "detail": {
              "ar": "أحد الشروط: يتلقى العميل ويستهلك المنافع بالتزامن؛ أو ينشئ الأداء أصلًا يسيطر عليه العميل؛ أو لا استخدام بديل للأصل وللمنشأة حق واجب النفاذ في مقابل الأداء المنجز.",
              "en": "One criterion: customer simultaneously receives/consumes benefits; or performance creates an asset controlled by customer; or no alternative use and enforceable right to payment for performance to date."
            },
            "ref": "IFRS 15:35"
          },
          {
            "title": {
              "ar": "في نقطة زمنية",
              "en": "Point in time"
            },
            "detail": {
              "ar": "إذا لم يتحقق أي شرط، اعترف عند انتقال السيطرة؛ القرائن تشمل الحق في الدفع والملكية والحيازة والمخاطر والقبول.",
              "en": "If none applies, recognise when control transfers; indicators include payment right, title, possession, risks and rewards, and acceptance."
            },
            "ref": "IFRS 15:38"
          },
          {
            "title": {
              "ar": "قياس التقدم",
              "en": "Measure progress"
            },
            "detail": {
              "ar": "اختر طريقة مخرجات أو مدخلات تعكس الأداء بصدق وطبقها باستمرار. استبعد المدخلات التي لا تعكس التقدم؛ عند تعذر قياسه مع قابلية استرداد التكلفة، اعترف بقدر التكلفة حتى يمكن القياس.",
              "en": "Choose a faithful output or input method and apply consistently. Exclude inputs not depicting progress; if progress cannot be measured reasonably but cost is recoverable, recognise revenue only to cost until measurable."
            },
            "ref": "IFRS 15:39–45, B18–B19"
          }
        ],
        "flow": [
          {
            "ar": "اختبر المعايير الثلاثة أولًا.",
            "en": "Test the three over-time criteria first."
          },
          {
            "ar": "حدد الطريقة التي تعكس نقل السيطرة.",
            "en": "Choose a method depicting control transfer."
          },
          {
            "ar": "احسب تراكميًا واطرح المعترف سابقًا ثم صالح الفوترة.",
            "en": "Calculate cumulatively, deduct prior revenue, reconcile billing."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "مخرجات",
              "en": "Output"
            },
            "treatment": {
              "ar": "وحدات أو مراحل تحقق نقل الخدمة بشكل موثوق.",
              "en": "Units or milestones faithfully depicting transfer."
            },
            "ref": "IFRS 15:B14–B17"
          },
          {
            "item": {
              "ar": "مدخلات",
              "en": "Input"
            },
            "treatment": {
              "ar": "التكلفة المؤهلة إلى إجمالي التكلفة المتوقعة، بعد تعديلات التقدم.",
              "en": "Eligible cost relative to total expected cost, adjusted for progress."
            },
            "ref": "IFRS 15:B18–B19"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "مقاولة على أصل يسيطر عليه العميل",
              "en": "Construction on customer-controlled asset"
            },
            "prompt": {
              "ar": "سعر عقد 900,000 ريال يحقق شرط الفقرة 35(b). التكلفة المتوقعة 600,000، والتكلفة المنجزة المؤهلة 240,000، والفاتورة غير المشروطة 300,000. بداية العقد هذا العام، لا هدر أو مواد غير مركبة. احسب الإيراد والربح وأصل العقد والقيد.",
              "en": "SAR 900,000 contract meets paragraph 35(b). Expected cost 600,000; eligible cost performed 240,000; unconditional billing 300,000. First year, no waste or uninstalled materials. Calculate revenue, profit, contract asset and entries."
            },
            "calculation": [
              {
                "math": "240,000 ÷ 600,000 = 40%"
              },
              {
                "math": "900,000 × 40% = 360,000"
              },
              {
                "math": "360,000 − 240,000 = 120,000"
              },
              {
                "math": "360,000 − 300,000 = 60,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "المدينون",
                  "en": "Receivable"
                },
                "debit": 300000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "أصل العقد",
                  "en": "Contract asset"
                },
                "debit": 60000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "إيراد العقد",
                  "en": "Contract revenue"
                },
                "debit": 0,
                "credit": 360000
              },
              {
                "account": {
                  "ar": "تكلفة التنفيذ",
                  "en": "Cost of performance"
                },
                "debit": 240000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "النقدية/الموردون",
                  "en": "Cash / payables"
                },
                "debit": 0,
                "credit": 240000
              }
            ],
            "ref": "IFRS 15:35(b), 39–45, 105–108"
          }
        ],
        "takeaways": [
          {
            "ar": "راجع التقدم والمقابل عند كل تاريخ تقرير.",
            "en": "Update progress and transaction price at each reporting date."
          },
          {
            "ar": "الحق في دفع مقابل الأداء المنجز يجب أن يكون واجب النفاذ، لا مجرد جدول دفعات.",
            "en": "The right to payment for performance to date must be enforceable, not merely a payment schedule."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "الاعتراف يقيس الأداء المنقول لا دفعات العميل.",
            "en": "Revenue measures transferred performance rather than customer payments."
          },
          "trap": {
            "ar": "لا تدخل الهدر غير العادي في نسبة التقدم، وافحص معالجة المواد غير المركبة.",
            "en": "Do not include abnormal waste in progress and assess uninstalled materials."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "نسبة التقدم",
                "en": "Progress percentage"
              },
              {
                "ar": "الإيراد التراكمي",
                "en": "Cumulative revenue"
              },
              {
                "ar": "الربح",
                "en": "Profit"
              },
              {
                "ar": "أصل العقد",
                "en": "Contract asset"
              }
            ],
            "why": {
              "ar": "العميل يسيطر على الأصل أثناء الإنشاء؛ التكلفة المؤهلة تعكس الأداء. حق 300,000 غير مشروط فيُعرض ذمة، و60,000 مشروط بالأداء/الفوترة اللاحقة فيبقى أصل عقد.",
              "en": "The customer controls the asset during construction; eligible cost depicts performance. The unconditional right of 300,000 is a receivable, while the remaining 60,000 conditional on later performance/billing is a contract asset."
            }
          }
        ],
        "exam": {
          "ar": "اذكر أي شرط تحقق وكيف، ثم طريقة التقدم والحساب التراكمي والفرق مع الفاتورة.",
          "en": "State which criterion is met and why, then progress method, cumulative calculation and difference from billing."
        }
      }
    },
    {
      "sheet": {
        "id": "ifrs15-control-special",
        "title": {
          "ar": "الأصيل والوكيل وحالات انتقال السيطرة",
          "en": "Principal/agent and control transfer issues"
        },
        "summary": {
          "ar": "حدد من يسيطر على السلعة أو الخدمة قبل انتقالها، وافحص شروط العقود الخاصة.",
          "en": "Identify who controls the good or service before transfer and assess special contractual terms."
        },
        "rules": [
          {
            "title": {
              "ar": "الأصيل أم الوكيل",
              "en": "Principal or agent"
            },
            "detail": {
              "ar": "الأصيل يسيطر على السلعة أو الخدمة المحددة قبل التحويل؛ يعترف بالإجمالي. الوكيل يرتب تقديمها ويعترف بأجره الصافي. المسؤولية ومخاطر المخزون وحرية التسعير قرائن للسيطرة لا اختبارات مستقلة.",
              "en": "Principal controls the specified good/service before transfer and recognises gross revenue. An agent arranges provision and recognises its net fee. Responsibility, inventory risk and pricing discretion are indicators, not standalone tests."
            },
            "ref": "IFRS 15:B34–B38"
          },
          {
            "title": {
              "ar": "الأمانة والفاتورة مع الاحتفاظ",
              "en": "Consignment and bill-and-hold"
            },
            "detail": {
              "ar": "في الأمانة لا يثبت إيراد التسليم للوسيط إذا بقيت السيطرة. في bill-and-hold يمكن الاعتراف إذا كان السبب جوهريًا، والمنتج محددًا للعميل وجاهزًا فعليًا، ولا يستطيع البائع استخدامه أو توجيهه لغيره، مع تحقق انتقال السيطرة.",
              "en": "No revenue on consignment delivery when control is retained. Bill-and-hold can qualify with a substantive reason, separately identified and ready goods, and no ability for seller to use or redirect them, when control transfers."
            },
            "ref": "IFRS 15:B77–B82"
          },
          {
            "title": {
              "ar": "إعادة الشراء",
              "en": "Repurchase"
            },
            "detail": {
              "ar": "الالتزام أو الحق للبائع في إعادة الشراء (forward/call) يمنع عادةً السيطرة للعميل: سعر إعادة الشراء الأقل من سعر البيع بعد مراعاة القيمة الزمنية يقود عادةً لإيجار (مع استثناء البيع وإعادة الاستئجار)، والمساوي/الأعلى لتمويل. خيار البيع للعميل (put) يتطلب تقييم الحافز الاقتصادي.",
              "en": "A seller forward/call generally prevents customer control: a lower repurchase price after time-value consideration normally implies a lease (subject to sale-and-leaseback exception); equal/higher implies financing. Customer puts require assessment of economic incentive."
            },
            "ref": "IFRS 15:B64–B76"
          }
        ],
        "flow": [
          {
            "ar": "حدد السلعة/الخدمة المحددة ومن يسيطر عليها.",
            "en": "Identify the specified good/service and who controls it."
          },
          {
            "ar": "اختبر بنود الاسترداد وإعادة الشراء والتخزين.",
            "en": "Test return, repurchase and holding terms."
          },
          {
            "ar": "حدد توقيت الإيراد وإجماليه أو صافيه.",
            "en": "Determine timing and gross or net revenue."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "أصيل",
              "en": "Principal"
            },
            "treatment": {
              "ar": "إيراد إجمالي ومقابل المورد تكلفة وفق المعايير المنطبقة.",
              "en": "Gross revenue and supplier cost under applicable standards."
            },
            "ref": "IFRS 15:B35–B35B"
          },
          {
            "item": {
              "ar": "وكيل",
              "en": "Agent"
            },
            "treatment": {
              "ar": "إيراد العمولة فقط؛ مبلغ المورد التزام لا إيراد.",
              "en": "Commission only; supplier amount is a liability, not revenue."
            },
            "ref": "IFRS 15:B36"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "منصة حجز بصفتها وكيلًا",
              "en": "Booking platform as agent"
            },
            "prompt": {
              "ar": "تجمع منصة 100,000 ريال من العملاء عند إتمام حجوزات يسيطر على خدماتها المورد. المنصة لا تسيطر على الخدمة قبل تحويلها، وتستحق 15,000 عمولة، والباقي للمورد. احسب الإيراد والقيد.",
              "en": "A platform collects SAR 100,000 at completion of bookings whose services are controlled by the supplier. The platform does not control the service before transfer and earns a fee of 15,000, remainder due to supplier. Calculate revenue and entry."
            },
            "calculation": [
              {
                "math": "100,000 − 85,000 = 15,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "النقدية",
                  "en": "Cash"
                },
                "debit": 100000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "مستحق للمورد",
                  "en": "Supplier payable"
                },
                "debit": 0,
                "credit": 85000
              },
              {
                "account": {
                  "ar": "إيراد عمولة",
                  "en": "Commission revenue"
                },
                "debit": 0,
                "credit": 15000
              }
            ],
            "ref": "IFRS 15:B34–B38"
          }
        ],
        "takeaways": [
          {
            "ar": "الأمانة لا تعني نقل السيطرة لمجرد الحيازة.",
            "en": "Consignment possession does not itself transfer control."
          },
          {
            "ar": "في bill-and-hold افحص أيضًا أي خدمة حفظ متبقية مستقلة.",
            "en": "In bill-and-hold also assess any remaining distinct custodial service."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "المبالغ المحصلة لحساب الغير ليست كلها استحقاق المنشأة.",
            "en": "Amounts collected for another party are not all the entity's entitlement."
          },
          "trap": {
            "ar": "لا تعتمد على من يصدر الفاتورة أو يقبض القيمة وحده.",
            "en": "Do not rely solely on who invoices or collects cash."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "العمولة الصافية",
                "en": "Net commission"
              }
            ],
            "why": {
              "ar": "المنصة ترتب الخدمة ولا تسيطر عليها؛ الإيراد 15,000 فقط، والمبلغ 85,000 مستحق للمورد.",
              "en": "The platform arranges rather than controls the service. Revenue is only 15,000 and 85,000 remains payable to the supplier."
            }
          }
        ],
        "exam": {
          "ar": "اذكر السلعة المحددة، طبّق السيطرة من واقع العقد ثم اكتب الإجمالي أو الصافي وسبب المعالجة.",
          "en": "Identify the specified item, apply the control assessment from contract facts, then state gross or net and justify."
        }
      }
    },
    {
      "sheet": {
        "id": "ifrs15-costs-modifications",
        "title": {
          "ar": "تكاليف العقد والتعديلات",
          "en": "Contract costs and modifications"
        },
        "summary": {
          "ar": "افصل تكلفة الحصول على العقد من الوفاء ومن تعديل الحقوق والالتزامات.",
          "en": "Separate obtaining costs, fulfilment costs and changes in rights and obligations."
        },
        "rules": [
          {
            "title": {
              "ar": "تكاليف الحصول",
              "en": "Obtaining costs"
            },
            "detail": {
              "ar": "رسمل التكلفة الإضافية للحصول على العقد إذا توقعت استردادها؛ التكلفة التي ستتكبد على أي حال مصروف عادةً. يجوز المصروف إذا كانت فترة الإطفاء سنة أو أقل.",
              "en": "Capitalise incremental costs of obtaining a contract when recoverable; costs incurred regardless are generally expensed. Optional expense expedient if amortisation period is one year or less."
            },
            "ref": "IFRS 15:91–94"
          },
          {
            "title": {
              "ar": "تكاليف الوفاء",
              "en": "Fulfilment costs"
            },
            "detail": {
              "ar": "إذا لم تدخل في معيار آخر، يلزم ارتباط مباشر بعقد محدد/متوقع، وإنشاء أو تحسين موارد ستستخدم للوفاء مستقبلًا، وتوقع استردادها. أطفئ بصورة منهجية بما يوافق نقل السلع/الخدمات، واختبر الانخفاض.",
              "en": "If outside another Standard, costs must relate directly to a specific/anticipated contract, generate/enhance resources for future performance and be recoverable. Amortise in line with transfer and test impairment."
            },
            "ref": "IFRS 15:95–104"
          },
          {
            "title": {
              "ar": "تعديل العقد",
              "en": "Contract modification"
            },
            "detail": {
              "ar": "عقد منفصل عند إضافة سلع/خدمات مستقلة بسعر يعكس أسعار بيعها المستقلة وفق الشروط. إن لم يكن منفصلًا والباقي مستقلًا: معالجة مستقبلية كإنهاء وإنشاء عقد؛ وإن لم يكن مستقلًا: تعديل تراكمي للإيراد.",
              "en": "Separate contract for added distinct goods/services at a price reflecting stand-alone selling prices. Otherwise if remaining items are distinct, account prospectively as termination/new contract; if not distinct, make a cumulative revenue catch-up."
            },
            "ref": "IFRS 15:18–21"
          }
        ],
        "flow": [
          {
            "ar": "اختبر هل تكلفة إضافية أم تكلفة وفاء أو معيار آخر.",
            "en": "Identify incremental cost, fulfilment or another Standard."
          },
          {
            "ar": "حدد قابلية الاسترداد ونمط الإطفاء.",
            "en": "Assess recoverability and amortisation pattern."
          },
          {
            "ar": "عند تعديل العقد حدد استقلال المتبقي وسعر الإضافة.",
            "en": "On modification determine distinctness of remaining items and added price."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "عمولة نجاح مستردة",
              "en": "Recoverable success commission"
            },
            "treatment": {
              "ar": "أصل تكلفة عقد إذا لم تكن ستدفع بدون العقد.",
              "en": "Contract-cost asset if it would not have arisen without the contract."
            },
            "ref": "IFRS 15:91–92"
          },
          {
            "item": {
              "ar": "رواتب عرض السعر",
              "en": "Bid preparation salaries"
            },
            "treatment": {
              "ar": "مصروف إن كانت ستتكبد ولو لم يحصل العقد، ما لم تُحمّل صراحة للعميل.",
              "en": "Expense if incurred regardless of contract award, unless explicitly chargeable to customer."
            },
            "ref": "IFRS 15:93"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "عمولة عقد خدمة سنتين",
              "en": "Two-year service commission"
            },
            "prompt": {
              "ar": "عمولة نجاح 12,000 ريال لا تدفع إلا عند الفوز بعقد خدمة لمدة 24 شهرًا، قابلة للاسترداد. تنتقل الخدمة بانتظام، مضى 6 أشهر؛ لا انخفاض. احسب الإطفاء والرصيد والقيود.",
              "en": "SAR 12,000 success commission is payable only on winning a 24-month service contract and is recoverable. Service transfers evenly; six months passed, no impairment. Calculate amortisation, balance and entries."
            },
            "calculation": [
              {
                "math": "12,000 ÷ 24 × 6 = 3,000"
              },
              {
                "math": "12,000 − 3,000 = 9,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "أصل تكلفة العقد",
                  "en": "Contract-cost asset"
                },
                "debit": 12000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "النقدية",
                  "en": "Cash"
                },
                "debit": 0,
                "credit": 12000
              },
              {
                "account": {
                  "ar": "مصروف الإطفاء",
                  "en": "Amortisation expense"
                },
                "debit": 3000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "أصل تكلفة العقد",
                  "en": "Contract-cost asset"
                },
                "debit": 0,
                "credit": 3000
              }
            ],
            "ref": "IFRS 15:91–94, 99"
          }
        ],
        "takeaways": [
          {
            "ar": "تكلفة الخدمة السابقة مصروف؛ لا أصل لمورد استُهلك بالفعل.",
            "en": "Past performance costs are expensed; no asset for already-consumed resource."
          },
          {
            "ar": "التعديل التراكمي ليس هو توزيع سعر جديد على خدمات متميزة مستقبلية.",
            "en": "A cumulative catch-up differs from reallocating price to future distinct services."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "توقيت التكلفة يتبع المنفعة المستقبلية المؤهلة لا تاريخ الدفع.",
            "en": "Cost timing follows qualified future benefits, not payment date."
          },
          "trap": {
            "ar": "لا ترسمل كل التكاليف؛ لا تعامل كل تعديل كعقد منفصل.",
            "en": "Do not capitalise all costs or treat every modification as a separate contract."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "إطفاء ستة أشهر",
                "en": "Six-month amortisation"
              },
              {
                "ar": "رصيد أصل تكلفة العقد",
                "en": "Contract-cost asset balance"
              }
            ],
            "why": {
              "ar": "العمولة إضافية ومتوقع استردادها؛ فترة إطفائها تتجاوز سنة فلا تنطبق الوسيلة العملية. الإطفاء يتبع نقل الخدمة.",
              "en": "The commission is incremental and recoverable. Its amortisation period exceeds one year, so the expedient does not apply; amortisation follows service transfer."
            }
          }
        ],
        "exam": {
          "ar": "اكتب شرط الرسملة والاسترداد، اعرض الإطفاء والرصيد، وحدد أثر التعديل إن وجد.",
          "en": "State capitalisation and recoverability criteria, show amortisation and balance, and classify any modification."
        }
      }
    },
    {
      "sheet": {
        "id": "ifrs15-presentation-disclosure",
        "title": {
          "ar": "أرصدة العقود والضمانات والإفصاح",
          "en": "Contract balances, warranties and disclosure"
        },
        "summary": {
          "ar": "اربط الإيراد بحق المطالبة بالمقابل واكشف طبيعة وتوقيت وعدم تأكد التدفقات.",
          "en": "Connect revenue to entitlement and disclose nature, timing and uncertainty of cash flows."
        },
        "rules": [
          {
            "title": {
              "ar": "أصل عقد أو مدين أو التزام",
              "en": "Contract asset, receivable or liability"
            },
            "detail": {
              "ar": "المدين حق غير مشروط سوى مرور الزمن؛ أصل العقد حق مشروط بشيء آخر. التزام العقد مقابل مقبوض أو مستحق قبل نقل الوعد.",
              "en": "A receivable is unconditional except for passage of time; contract asset is conditional on something else. Contract liability addresses consideration received or due before transferring a promise."
            },
            "ref": "IFRS 15:105–108"
          },
          {
            "title": {
              "ar": "الضمان",
              "en": "Warranty"
            },
            "detail": {
              "ar": "إذا أمكن شراء الضمان بشكل منفصل فهو خدمة مستقلة؛ وإلا فالضمان التأكيدي عادةً IAS 37، والجزء الخدمي الإضافي التزام أداء؛ إن تعذر الفصل المعقول اجمع الضمانين كالتزام أداء واحد.",
              "en": "Separately purchasable warranty is a distinct service; otherwise assurance warranty normally follows IAS 37 and additional service is a performance obligation. If not reasonably separable, account for both as a single performance obligation."
            },
            "ref": "IFRS 15:B28–B33; IAS 37:14"
          },
          {
            "title": {
              "ar": "الإفصاحات",
              "en": "Disclosures"
            },
            "detail": {
              "ar": "فكك الإيراد، اشرح أرصدة العقد والتزامات الأداء والأحكام الجوهرية وطريقة التقدم وأصول تكاليف العقد؛ راعِ استثناءات الإفصاح المحددة.",
              "en": "Disaggregate revenue, explain contract balances, obligations, significant judgments, progress methods and contract-cost assets; consider specific disclosure relief."
            },
            "ref": "IFRS 15:110–129"
          }
        ],
        "flow": [
          {
            "ar": "ابدأ بالإيراد التراكمي المعترف به.",
            "en": "Start with cumulative recognised revenue."
          },
          {
            "ar": "افصل الحقوق غير المشروطة والمقابل المقبوض.",
            "en": "Separate unconditional rights and consideration received."
          },
          {
            "ar": "صالح الأرصدة ولا تنسَ الإفصاح عن الأحكام.",
            "en": "Reconcile balances and disclose judgments."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "مدين",
              "en": "Receivable"
            },
            "treatment": {
              "ar": "حق غير مشروط سوى الوقت؛ IFRS 9 عند انطباقه.",
              "en": "Unconditional apart from time; IFRS 9 applies where relevant."
            },
            "ref": "IFRS 15:108"
          },
          {
            "item": {
              "ar": "أصل العقد",
              "en": "Contract asset"
            },
            "treatment": {
              "ar": "حق مشروط بغير مرور الزمن، ويخضع لاختبار انخفاض IFRS 9.",
              "en": "A conditional right beyond passage of time; IFRS 9 impairment applies."
            },
            "ref": "IFRS 15:107"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "مصالحة الإيراد والفوترة والتحصيل",
              "en": "Revenue, billing and collection reconciliation"
            },
            "prompt": {
              "ar": "أُديت خدمة معترف بإيرادها 50,000 ريال. الفاتورة غير المشروطة 30,000، والباقي مشروط بإتمام مرحلة إضافية. قبضت المنشأة 10,000 من الفاتورة. لا أرصدة افتتاحية. ما الأرصدة والقيود؟",
              "en": "Service revenue recognised is SAR 50,000. Unconditional billing is 30,000; the remainder is conditional on completing an additional milestone. The entity receives 10,000 on the invoice. No opening balances. Calculate balances and entries."
            },
            "calculation": [
              {
                "math": "50,000 − 30,000 = 20,000"
              },
              {
                "math": "30,000 − 10,000 = 20,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "المدينون",
                  "en": "Receivable"
                },
                "debit": 30000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "أصل العقد",
                  "en": "Contract asset"
                },
                "debit": 20000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "الإيراد",
                  "en": "Revenue"
                },
                "debit": 0,
                "credit": 50000
              },
              {
                "account": {
                  "ar": "النقدية",
                  "en": "Cash"
                },
                "debit": 10000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "المدينون",
                  "en": "Receivable"
                },
                "debit": 0,
                "credit": 10000
              }
            ],
            "ref": "IFRS 15:105–108"
          }
        ],
        "takeaways": [
          {
            "ar": "لا يساوي الإيراد بالضرورة الفاتورة أو التحصيل.",
            "en": "Revenue does not necessarily equal billing or collection."
          },
          {
            "ar": "اختبر انخفاض أصول العقد والذمم طبقًا لـIFRS 9.",
            "en": "Test contract assets and receivables for impairment under IFRS 9."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "حالة استحقاق المقابل تحدد مكان العرض لا قيمة الإيراد نفسه.",
            "en": "Entitlement determines presentation, not the revenue amount itself."
          },
          "trap": {
            "ar": "لا تخلط أصل العقد بتكلفة العقد المرسملة أو المدين غير المشروط.",
            "en": "Do not confuse a contract asset with capitalised contract costs or an unconditional receivable."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "أصل العقد",
                "en": "Contract asset"
              },
              {
                "ar": "المدينون",
                "en": "Receivables"
              }
            ],
            "why": {
              "ar": "التحصيل يقلل المدينون ولا يغير الإيراد. أصل العقد 20,000 وذمة 20,000، ونقدية 10,000؛ مجموع الأصول المرتبطة 50,000 مع عدم وجود تكاليف في المثال.",
              "en": "Collection reduces receivables rather than revenue. Contract asset 20,000, receivable 20,000, cash 10,000; associated assets total 50,000, with no costs in this illustration."
            }
          }
        ],
        "exam": {
          "ar": "اذكر الإيراد، ثم صنف الأرصدة حسب شروط الحق، وأضف إفصاحًا مرتبطًا بالوقائع.",
          "en": "State revenue, classify balances by entitlement conditions and add a case-specific disclosure."
        }
      }
    }
  ],
  "IFRS 16": [
    {
      "sheet": {
        "id": "ifrs16-scope-exemptions",
        "title": {
          "ar": "هل العقد إيجار؟ والنطاق والإعفاءات",
          "en": "Is the contract a lease? Scope and exemptions"
        },
        "summary": {
          "ar": "التسمية لا تحكم؛ الاختبار هو السيطرة على استخدام أصل محدد خلال فترة مقابل عوض.",
          "en": "The label is not decisive; test control of use of an identified asset over a period for consideration."
        },
        "rules": [
          {
            "title": {
              "ar": "الأصل المحدد",
              "en": "Identified asset"
            },
            "detail": {
              "ar": "قد يكون محددًا صراحة أو ضمنًا. لا أصل محدد إن كان للمورد حق استبدال جوهري طوال الفترة: قدرة عملية ومنفعة اقتصادية من الاستبدال.",
              "en": "An asset may be explicitly or implicitly specified. No identified asset if the supplier has a substantive substitution right throughout: practical ability and economic benefit from substitution."
            },
            "ref": "IFRS 16:9, B13–B19"
          },
          {
            "title": {
              "ar": "حق السيطرة",
              "en": "Right to control"
            },
            "detail": {
              "ar": "يلزم حق الحصول على معظم المنافع الاقتصادية وحق توجيه كيفية ولأي غرض يستخدم الأصل، وفق الوقائع. افصل مكونات الإيجار وغير الإيجار ما لم يختر المستأجر الوسيلة العملية للفئة.",
              "en": "Customer must obtain substantially all economic benefits and direct how and for what purpose asset is used, based on facts. Separate lease and non-lease components unless lessee elects the class-level expedient."
            },
            "ref": "IFRS 16:12–15, B21–B30"
          },
          {
            "title": {
              "ar": "إعفاءات الاعتراف",
              "en": "Recognition exemptions"
            },
            "detail": {
              "ar": "يجوز اختيار عدم رسملة إيجار قصير الأجل (12 شهرًا أو أقل عند البدء، دون خيار شراء) حسب فئة الأصل، وإيجار أصل منخفض القيمة عند كونه جديدًا على أساس كل إيجار؛ يُثبت المصروف بصورة منتظمة مناسبة.",
              "en": "Optional non-capitalisation for short-term leases (12 months or less at commencement, no purchase option) by asset class, and low-value assets when new lease by lease; expense systematically as appropriate."
            },
            "ref": "IFRS 16:5–8, B3–B8, Appendix A"
          }
        ],
        "flow": [
          {
            "ar": "هل هناك أصل محدد وحق الاستبدال غير جوهري؟",
            "en": "Is there an identified asset without substantive substitution?"
          },
          {
            "ar": "هل يحصل العميل على المنافع ويوجه الاستخدام؟",
            "en": "Does customer obtain benefits and direct use?"
          },
          {
            "ar": "حدد مدة الإيجار وخياراته ثم الإعفاء إن اختير.",
            "en": "Determine lease term/options then any elected exemption."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "إيجار",
              "en": "Lease"
            },
            "treatment": {
              "ar": "يُعترف بأصل حق استخدام والتزام عادةً عند بدء الإيجار.",
              "en": "Normally recognise right-of-use asset and liability at commencement."
            },
            "ref": "IFRS 16:22"
          },
          {
            "item": {
              "ar": "خدمة",
              "en": "Service"
            },
            "treatment": {
              "ar": "لا حق سيطرة على أصل محدد؛ عالج الخدمة وفق المعيار المنطبق.",
              "en": "No right to control an identified asset; account for service under applicable Standard."
            },
            "ref": "IFRS 16:9"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "إيجار قصير اختير له الإعفاء",
              "en": "Elected short-term exemption"
            },
            "prompt": {
              "ar": "استأجرت منشأة مكتبًا محددًا لمدة 12 شهرًا فقط دون تمديد أو خيار شراء، وتوجه استخدامه. الإيجار 2,000 ريال شهريًا، وقد اختارت إعفاء الإيجار القصير لهذه الفئة. دُفعت جميع أشهر السنة. احسب المصروف والقيد المجمع.",
              "en": "Entity leases an identified office for only 12 months with no extension or purchase option and directs its use. Rent SAR 2,000 monthly; it elected the short-term exemption for this asset class. All twelve months paid. Calculate expense and aggregate entry."
            },
            "calculation": [
              {
                "math": "2,000 × 12 = 24,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "مصروف إيجار",
                  "en": "Rent expense"
                },
                "debit": 24000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "النقدية",
                  "en": "Cash"
                },
                "debit": 0,
                "credit": 24000
              }
            ],
            "ref": "IFRS 16:5–8, Appendix A"
          }
        ],
        "takeaways": [
          {
            "ar": "المدة تشمل خيارات التجديد الراجح بدرجة معقولة ممارستها، والإنهاء الراجح بدرجة معقولة عدم ممارسته.",
            "en": "Lease term includes extensions reasonably certain to be exercised and termination periods reasonably certain not to be exercised."
          },
          {
            "ar": "حقوق المورد الوقائية لا تمنع حق توجيه الاستخدام وحدها.",
            "en": "Protective rights alone do not prevent the customer directing use."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "السيطرة هي سبب اعتبار العقد إيجارًا؛ والإعفاء اختيار محاسبي بعد التصنيف.",
            "en": "Control makes the contract a lease; the exemption is an accounting election after classification."
          },
          "trap": {
            "ar": "لا تعتبر عقد 12 شهرًا مع خيار شراء إيجارًا قصيرًا؛ ومنخفض القيمة يُقيّم عندما يكون جديدًا لا حسب قيمة العقد.",
            "en": "A 12-month lease with purchase option is not short-term; low value is assessed when new, not by contract value."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "مصروف الإيجار السنوي",
                "en": "Annual lease expense"
              }
            ],
            "why": {
              "ar": "العقد إيجار لكنه يلبي شروط الإعفاء المختار؛ تسجل 24,000 مصروفًا ولا يثبت أصل حق استخدام أو التزام لهذه الحالة.",
              "en": "The contract is a lease but meets the elected exemption; record 24,000 expense without a right-of-use asset or liability for this case."
            }
          }
        ],
        "exam": {
          "ar": "اذكر الأصل وحق الاستبدال والمنافع وتوجيه الاستخدام، ثم تصنيف العقد والإعفاء إن انطبق.",
          "en": "State asset, substitution rights, benefits and direction of use, then classify and assess exemption."
        }
      }
    },
    {
      "sheet": {
        "id": "ifrs16-initial-measurement",
        "title": {
          "ar": "القياس الأولي للمستأجر",
          "en": "Lessee initial measurement"
        },
        "summary": {
          "ar": "افصل القيمة الحالية للدفعات غير المسددة عن تكلفة أصل حق الاستخدام.",
          "en": "Separate present value of unpaid lease payments from the cost of the right-of-use asset."
        },
        "rules": [
          {
            "title": {
              "ar": "التزام الإيجار",
              "en": "Lease liability"
            },
            "detail": {
              "ar": "القيمة الحالية للدفعات غير المسددة عند البدء: الثابتة وشبه الثابتة صافي الحوافز المستحقة، والمتغيرة المرتبطة بمؤشر/معدل عند البدء، وضمان القيمة المتبقية المتوقع دفعه، وخيار الشراء أو جزاء الإنهاء حسب مدة العقد وشروطه.",
              "en": "PV of unpaid commencement-date payments: fixed/in-substance fixed net of receivable incentives, index/rate-based payments at commencement, expected residual-value guarantee, purchase option or termination penalty when applicable to term and criteria."
            },
            "ref": "IFRS 16:26–28"
          },
          {
            "title": {
              "ar": "معدل الخصم",
              "en": "Discount rate"
            },
            "detail": {
              "ar": "استخدم المعدل الضمني إذا أمكن تحديده بسهولة؛ وإلا معدل الاقتراض الإضافي للمستأجر.",
              "en": "Use the implicit rate if readily determinable; otherwise lessee incremental borrowing rate."
            },
            "ref": "IFRS 16:26"
          },
          {
            "title": {
              "ar": "أصل حق الاستخدام",
              "en": "Right-of-use asset"
            },
            "detail": {
              "ar": "التزام الإيجار + مدفوعات قبل/عند البدء صافي الحوافز المقبوضة + تكاليف مباشرة أولية إضافية + تقدير التزام التفكيك/الإعادة المؤهل؛ راعِ IAS 37.",
              "en": "Lease liability plus pre/commencement payments net of incentives received, incremental initial direct costs and qualifying restoration/dismantling obligation estimate; consider IAS 37."
            },
            "ref": "IFRS 16:23–25; IAS 37:14"
          }
        ],
        "flow": [
          {
            "ar": "حدد الدفعات الداخلة في الالتزام والمعدل.",
            "en": "Identify included payments and rate."
          },
          {
            "ar": "اخصم الدفعات غير المسددة بتاريخ البدء.",
            "en": "Discount unpaid payments to commencement."
          },
          {
            "ar": "أضف البنود المؤهلة إلى أصل الاستخدام دون تكرار.",
            "en": "Add qualifying costs to ROU asset without double counting."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "دفعة مسددة عند البدء",
              "en": "Payment made at commencement"
            },
            "treatment": {
              "ar": "تدخل الأصل لا الالتزام غير المسدد.",
              "en": "Included in asset, not unpaid liability."
            },
            "ref": "IFRS 16:24(b), 26"
          },
          {
            "item": {
              "ar": "تكلفة إزالة مؤهلة",
              "en": "Qualifying restoration cost"
            },
            "treatment": {
              "ar": "تدخل الأصل مقابل مخصص منفصل، لا التزام إيجار.",
              "en": "Included in asset against separate provision, not lease liability."
            },
            "ref": "IFRS 16:24(d), 25"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "التزام وأصل حق الاستخدام",
              "en": "Liability and ROU asset"
            },
            "prompt": {
              "ar": "بدء إيجار لمدة سنتين، دفعتان غير مسددتين في نهاية السنتين 110,000 و121,000 ريال، معدل ضمني 10%. دُفع 5,000 عند البدء منفصلًا، وتكلفة مباشرة أولية إضافية 3,000 نقدًا، ومخصص إعادة الموقع بقيمة حالية 2,000. لا حوافز. احسب الأصل والالتزام والقيد.",
              "en": "Two-year lease starts with unpaid year-end payments of SAR 110,000 and 121,000, implicit rate 10%. A separate 5,000 paid at commencement, incremental direct cost 3,000 paid in cash, restoration provision present value 2,000. No incentives. Calculate asset, liability and entry."
            },
            "calculation": [
              {
                "math": "110,000 ÷ 1.10 = 100,000"
              },
              {
                "math": "121,000 ÷ 1.10² = 100,000"
              },
              {
                "math": "100,000 + 100,000 = 200,000"
              },
              {
                "math": "200,000 + 5,000 + 3,000 + 2,000 = 210,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "أصل حق الاستخدام",
                  "en": "Right-of-use asset"
                },
                "debit": 210000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "التزام الإيجار",
                  "en": "Lease liability"
                },
                "debit": 0,
                "credit": 200000
              },
              {
                "account": {
                  "ar": "النقدية",
                  "en": "Cash"
                },
                "debit": 0,
                "credit": 8000
              },
              {
                "account": {
                  "ar": "مخصص إعادة الموقع",
                  "en": "Restoration provision"
                },
                "debit": 0,
                "credit": 2000
              }
            ],
            "ref": "IFRS 16:23–28"
          }
        ],
        "takeaways": [
          {
            "ar": "التكاليف المباشرة الأولية إضافية لم تكن ستنشأ لولا الحصول على الإيجار.",
            "en": "Initial direct costs are incremental costs that would not have arisen without obtaining the lease."
          },
          {
            "ar": "دفعات الاستخدام أو المبيعات المتغيرة غير المرتبطة بمؤشر/معدل لا تدخل القياس الأولي ما لم تكن ثابتة في جوهرها.",
            "en": "Usage/sales-based variable payments not dependent on index/rate do not enter initial measurement unless in-substance fixed."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "الأصل يمثل تكلفة الحق، أما الالتزام فيمثل تمويل الدفعات المستقبلية.",
            "en": "Asset represents cost of use; liability represents financing of future payments."
          },
          "trap": {
            "ar": "لا تضف الدفعة المسددة عند البدء إلى القيمة الحالية مرة ثانية.",
            "en": "Do not add the commencement payment into discounted unpaid payments again."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "القيمة الحالية للدفعة الأولى",
                "en": "PV of first payment"
              },
              {
                "ar": "القيمة الحالية للدفعة الثانية",
                "en": "PV of second payment"
              },
              {
                "ar": "التزام الإيجار",
                "en": "Lease liability"
              },
              {
                "ar": "أصل حق الاستخدام",
                "en": "Right-of-use asset"
              }
            ],
            "why": {
              "ar": "الالتزام يضم الدفعات غير المسددة فقط. دفعة البدء والتكلفة المباشرة والمخصص المؤهل تزيد الأصل لا الالتزام؛ النقدية 8,000 والمخصص منفصل 2,000.",
              "en": "The liability includes only unpaid payments. Commencement payment, direct cost and qualifying restoration increase the asset, not liability; cash is 8,000 and separate provision 2,000."
            }
          }
        ],
        "exam": {
          "ar": "اعرض جدول PV أولًا، ثم جسر تكلفة الأصل والقيد، واذكر مصدر معدل الخصم.",
          "en": "Show the PV schedule first, then ROU cost bridge and journal, stating the discount-rate source."
        }
      }
    },
    {
      "sheet": {
        "id": "ifrs16-subsequent-measurement",
        "title": {
          "ar": "القياس اللاحق والإهلاك وجدول الالتزام",
          "en": "Subsequent measurement, depreciation and liability roll-forward"
        },
        "summary": {
          "ar": "افصل مصروف الفائدة وتخفيض أصل الالتزام وإهلاك الحق.",
          "en": "Separate interest expense, principal reduction and ROU depreciation."
        },
        "rules": [
          {
            "title": {
              "ar": "حركة الالتزام",
              "en": "Liability roll-forward"
            },
            "detail": {
              "ar": "زِد الالتزام بمصروف الفائدة بالمعدل الدوري الثابت، اخفضه بالدفعات، وأعد قياسه عند الحالات المحددة.",
              "en": "Increase by interest at a constant periodic rate, reduce by payments, and remeasure in specified cases."
            },
            "ref": "IFRS 16:36–37"
          },
          {
            "title": {
              "ar": "حركة الأصل",
              "en": "ROU roll-forward"
            },
            "detail": {
              "ar": "نموذج التكلفة: التكلفة ناقص مجمع الإهلاك وخسارة الانخفاض، ومع تعديل إعادة قياس الالتزام. طبّق IAS 36 عند الانخفاض؛ راعِ IAS 40 أو خيار إعادة التقييم عند الانطباق.",
              "en": "Cost model: cost less accumulated depreciation and impairment, adjusted for liability remeasurement. Apply IAS 36; consider IAS 40 or revaluation choice where applicable."
            },
            "ref": "IFRS 16:29–35"
          },
          {
            "title": {
              "ar": "مدة الإهلاك",
              "en": "Depreciation period"
            },
            "detail": {
              "ar": "إذا انتقلت الملكية أو عكست التكلفة ممارسة شراء مرجحة بدرجة معقولة، استخدم العمر النافع؛ وإلا الأقصر من العمر النافع ومدة الإيجار بدءًا من تاريخ بدء الإيجار.",
              "en": "When ownership transfers or cost reflects reasonably certain exercise of purchase option, use useful life; otherwise depreciate to earlier of useful-life end and lease-term end from commencement."
            },
            "ref": "IFRS 16:32"
          }
        ],
        "flow": [
          {
            "ar": "رصيد افتتاحي × معدل = فائدة.",
            "en": "Opening balance × rate = interest."
          },
          {
            "ar": "افتتاحي + فائدة − دفعة = إقفال.",
            "en": "Opening + interest − payment = closing."
          },
          {
            "ar": "احسب الإهلاك مستقلًا واختبر الانخفاض إن وجد.",
            "en": "Calculate depreciation separately and assess impairment if applicable."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "الفائدة",
              "en": "Interest"
            },
            "treatment": {
              "ar": "مصروف تمويل عادةً، يزيد الالتزام قبل الدفع.",
              "en": "Usually finance expense, increasing liability before payment."
            },
            "ref": "IFRS 16:36(a), 38"
          },
          {
            "item": {
              "ar": "دفعة الإيجار",
              "en": "Lease payment"
            },
            "treatment": {
              "ar": "تخفض الالتزام ولا تُحمّل كلها مصروف إيجار.",
              "en": "Reduces liability; not all rent expense."
            },
            "ref": "IFRS 16:36(b)"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "جدول السنة الأولى",
              "en": "Year-one schedule"
            },
            "prompt": {
              "ar": "حالة مستقلة: أصل استخدام والتزام افتتاحيان 200,000 ريال، مدة سنتين، أول دفعة نهاية السنة 110,000، معدل 10%، لا ملكية تنتقل أو شراء، العمر النافع أطول من المدة، ولا انخفاض أو إعادة قياس. احسب الفائدة ورصيد الالتزام والإهلاك والقيمة الدفترية.",
              "en": "Independent scenario: opening ROU asset and liability SAR 200,000, two-year term, first year-end payment 110,000, rate 10%, no transfer/purchase, useful life longer than term, no impairment or remeasurement. Calculate interest, liability balance, depreciation and carrying amount."
            },
            "calculation": [
              {
                "math": "200,000 × 10% = 20,000"
              },
              {
                "math": "200,000 + 20,000 − 110,000 = 110,000"
              },
              {
                "math": "200,000 ÷ 2 = 100,000"
              },
              {
                "math": "200,000 − 100,000 = 100,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "مصروف فائدة",
                  "en": "Interest expense"
                },
                "debit": 20000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "التزام الإيجار",
                  "en": "Lease liability"
                },
                "debit": 0,
                "credit": 20000
              },
              {
                "account": {
                  "ar": "التزام الإيجار",
                  "en": "Lease liability"
                },
                "debit": 110000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "النقدية",
                  "en": "Cash"
                },
                "debit": 0,
                "credit": 110000
              },
              {
                "account": {
                  "ar": "مصروف إهلاك",
                  "en": "Depreciation expense"
                },
                "debit": 100000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "مجمع إهلاك حق الاستخدام",
                  "en": "Accumulated ROU depreciation"
                },
                "debit": 0,
                "credit": 100000
              }
            ],
            "ref": "IFRS 16:29–38"
          }
        ],
        "takeaways": [
          {
            "ar": "العمر النافع ليس دائمًا مدة الإيجار.",
            "en": "Useful life is not always the lease term."
          },
          {
            "ar": "تفرقة الفائدة والإهلاك مهمة للربح أو الخسارة.",
            "en": "Separating interest and depreciation matters for profit or loss."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "نقل الحق واستهلاك الحق والتمويل عمليات مختلفة.",
            "en": "Acquisition, consumption of the right and financing are different processes."
          },
          "trap": {
            "ar": "لا تقسم إجمالي الدفعات على مدة العقد كبديل للفائدة والإهلاك.",
            "en": "Do not divide gross payments over term instead of calculating interest and depreciation."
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
                "ar": "التزام الإقفال",
                "en": "Closing liability"
              },
              {
                "ar": "الإهلاك",
                "en": "Depreciation"
              },
              {
                "ar": "القيمة الدفترية للأصل",
                "en": "ROU carrying amount"
              }
            ],
            "why": {
              "ar": "طريقة الفائدة الفعلية ترفع الالتزام قبل الدفع. الحق يُهلك على مدة السنتين لأنها الأقصر ولا انتقال للملكية؛ الإهلاك لا يخفض الالتزام.",
              "en": "Effective interest increases liability before payment. Depreciate ROU over the shorter two-year term because ownership does not transfer; depreciation does not reduce liability."
            }
          }
        ],
        "exam": {
          "ar": "اكتب جدول الالتزام: افتتاحي، فائدة، دفع، إقفال. ثم جسر أصل الاستخدام والإهلاك وقيد كل خطوة.",
          "en": "Show opening, interest, payment, closing liability; then ROU depreciation bridge and the journals."
        }
      }
    },
    {
      "sheet": {
        "id": "ifrs16-remeasurement-modification",
        "title": {
          "ar": "إعادة القياس وتعديل الإيجار",
          "en": "Remeasurement and lease modifications"
        },
        "summary": {
          "ar": "ميز إعادة تقييم الالتزام بسبب شروط قائمة من تعديل نطاق أو مقابل خارج الشروط الأصلية.",
          "en": "Distinguish reassessment under existing terms from changes in scope or consideration outside original terms."
        },
        "rules": [
          {
            "title": {
              "ar": "إعادة تقييم المدة أو الشراء",
              "en": "Term or purchase-option reassessment"
            },
            "detail": {
              "ar": "أعد قياس الالتزام بالدفعات المعدلة ومعدل خصم معدل عند تغير المدة أو تقييم خيار الشراء؛ عدل أصل الاستخدام، وأي تخفيض يزيد رصيده عن الصفر اعترف بالمتبقي في الربح أو الخسارة.",
              "en": "Remeasure with revised payments and revised rate for term or purchase-option changes; adjust ROU, recognising any excess reduction beyond zero ROU in profit or loss."
            },
            "ref": "IFRS 16:39–41"
          },
          {
            "title": {
              "ar": "تغير مؤشر أو ضمان",
              "en": "Index/guarantee changes"
            },
            "detail": {
              "ar": "أعد القياس عند تغير الدفعات المستقبلية بسبب مؤشر/معدل أو الضمان المتبقي، عادةً بالمعدل الأصلي؛ عدل معدل الخصم إذا كان التغير من معدل فائدة متغير.",
              "en": "Remeasure when future payments change due to index/rate or residual guarantee, normally using original rate; revise discount rate for changes caused by floating interest rates."
            },
            "ref": "IFRS 16:42–43"
          },
          {
            "title": {
              "ar": "تعديل العقد",
              "en": "Modification"
            },
            "detail": {
              "ar": "إيجار منفصل إذا أضاف حق استخدام أصل/أصول وكان المقابل متناسبًا مع السعر المستقل المعدل لظروف العقد. غير المنفصل: أعد تخصيص المقابل وتحديد المدة وإعادة القياس بمعدل معدل؛ نقص النطاق يستلزم تخفيض الحق والالتزام وإثبات فرق الربح أو الخسارة.",
              "en": "Separate lease when additional right(s) of use and consideration commensurate with stand-alone price adjusted for circumstances. Otherwise reallocate consideration, determine term and remeasure at revised rate; scope decreases require proportionate derecognition and resulting gain/loss."
            },
            "ref": "IFRS 16:44–46"
          }
        ],
        "flow": [
          {
            "ar": "حدد هل الحدث من الشروط الأصلية أم تعديل.",
            "en": "Identify original-term reassessment or modification."
          },
          {
            "ar": "حدد المعدل الصحيح ونطاق التغير.",
            "en": "Identify correct discount rate and scope change."
          },
          {
            "ar": "احسب الفرق وعدّل الحق أو أثبت أثر النطاق.",
            "en": "Calculate difference and adjust ROU or recognise scope effect."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "مؤشر إيجار",
              "en": "Lease index change"
            },
            "treatment": {
              "ar": "المعدل الأصلي عادةً؛ عدل الالتزام والحق.",
              "en": "Usually original rate; adjust liability and ROU."
            },
            "ref": "IFRS 16:42"
          },
          {
            "item": {
              "ar": "زيادة حق مستقل بسعر مناسب",
              "en": "Additional right at appropriate price"
            },
            "treatment": {
              "ar": "إيجار منفصل عند تحقق الشرطين.",
              "en": "Separate lease when both criteria are met."
            },
            "ref": "IFRS 16:44"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "تغير المؤشر",
              "en": "Index-based rent changes"
            },
            "prompt": {
              "ar": "بعد دفعة السنة الأولى بقيت دفعة نهائية 110,000 ريال بعد سنة، والتزام 100,000 بمعدل 10%. تسبب تغير مؤشر منصوص عليه في العقد في رفع الدفعة إلى 121,000؛ المعدل ثابت وليس متغيرًا. لا تغيير نطاق، وأصل الاستخدام لا يزال موجبًا. احسب إعادة القياس والقيد.",
              "en": "After year-one payment, one payment of SAR 110,000 remains in a year; liability 100,000 at 10%. A contractual index change increases the payment to 121,000; the discount rate is fixed, not floating. No scope change and positive ROU remains. Calculate remeasurement and entry."
            },
            "calculation": [
              {
                "math": "121,000 ÷ 1.10 = 110,000"
              },
              {
                "math": "110,000 − 100,000 = 10,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "أصل حق الاستخدام",
                  "en": "Right-of-use asset"
                },
                "debit": 10000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "التزام الإيجار",
                  "en": "Lease liability"
                },
                "debit": 0,
                "credit": 10000
              }
            ],
            "ref": "IFRS 16:39, 42–43"
          }
        ],
        "takeaways": [
          {
            "ar": "يرتبط تغير مدة الإيجار بإعادة تقييم الخيارات ضمن الشروط المنطبقة.",
            "en": "Lease-term change depends on option reassessment under applicable conditions."
          },
          {
            "ar": "النقص في النطاق يحتاج إثبات أثر الإنهاء الجزئي قبل إعادة القياس.",
            "en": "Scope decrease requires partial-termination effect before remeasurement."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "نوع التغير يحدد مصدر معدل الخصم وأثره على الأصل.",
            "en": "Type of change determines discount rate and asset effect."
          },
          "trap": {
            "ar": "لا تستخدم معدلًا جديدًا لمجرد تغير مؤشر إيجار ثابت المعدل، ولا تعالج تقليص النطاق كتعديل عادي للأصل.",
            "en": "Do not use a new rate solely for fixed-rate index change, or treat scope decrease as an ordinary asset adjustment."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "الالتزام المعدل",
                "en": "Remeasured liability"
              },
              {
                "ar": "زيادة الالتزام والأصل",
                "en": "Increase in liability and ROU"
              }
            ],
            "why": {
              "ar": "تغير مؤشر ضمن العقد وليس تعديل نطاق. أعيد القياس عند سريان الدفعة الجديدة بالمعدل الأصلي وأضيف الفرق إلى أصل الاستخدام.",
              "en": "A contractual index change, not a scope modification. Remeasure when the new payment takes effect at the original discount rate and add the difference to ROU."
            }
          }
        ],
        "exam": {
          "ar": "صنّف الحدث، اذكر المدة والمعدل، اعرض PV الجديد والفرق وأين يعترف به.",
          "en": "Classify event, state term and rate, show new PV and difference, and where it is recognised."
        }
      }
    },
    {
      "sheet": {
        "id": "ifrs16-lessor-classification",
        "title": {
          "ar": "المؤجر: تمويلي أم تشغيلي؟",
          "en": "Lessor: finance or operating lease?"
        },
        "summary": {
          "ar": "المؤجر يحتفظ بتصنيف إيجار تمويلي/تشغيلي وفق جوهر انتقال المخاطر والمنافع.",
          "en": "Lessors retain finance/operating classification based on transfer of risks and rewards."
        },
        "rules": [
          {
            "title": {
              "ar": "التصنيف",
              "en": "Classification"
            },
            "detail": {
              "ar": "إيجار تمويلي إذا نقل تقريبًا جميع مخاطر ومنافع الملكية، وإلا تشغيلي؛ القرائن تشمل انتقال الملكية أو خيار شراء مرجحًا، مدة لجزء رئيسي من العمر، PV للدفعات لمعظم القيمة العادلة، أو أصل متخصص. لا نسب رقمية إلزامية.",
              "en": "Finance lease transfers substantially all ownership risks/rewards; otherwise operating. Indicators include ownership or reasonably certain purchase option, lease term covering major useful life, PV covering substantially all fair value, or specialised asset. No mandatory numerical bright lines."
            },
            "ref": "IFRS 16:61–66"
          },
          {
            "title": {
              "ar": "التمويلي",
              "en": "Finance lease"
            },
            "detail": {
              "ar": "أثبت صافي الاستثمار كذمة عند البدء؛ اعترف بدخل التمويل بمعدل دوري ثابت على صافي الاستثمار. للمصنع/التاجر معالجة بيع خاصة.",
              "en": "Recognise net investment as receivable at commencement; recognise finance income at constant periodic rate on net investment. Manufacturer/dealer lessors have special selling treatment."
            },
            "ref": "IFRS 16:67–80"
          },
          {
            "title": {
              "ar": "التشغيلي",
              "en": "Operating lease"
            },
            "detail": {
              "ar": "يبقى الأصل ويعالج وفق المعيار المنطبق؛ الإيراد على أساس القسط الثابت أو أساس منتظم آخر أكثر تمثيلًا، وتضاف التكلفة المباشرة الأولية لقيمة الأصل وتُحمّل على مدة الإيجار بنفس أساس الإيراد.",
              "en": "Keep the underlying asset under applicable Standard; recognise lease income straight-line or a more representative systematic basis, and add initial direct costs to the asset and expense over term on same basis as income."
            },
            "ref": "IFRS 16:81–88"
          }
        ],
        "flow": [
          {
            "ar": "اختبر انتقال المخاطر والمنافع بحسب الجوهر.",
            "en": "Test transfer of substantive risks and rewards."
          },
          {
            "ar": "حدد تمويليًا أم تشغيليًا واذكر القرائن.",
            "en": "Classify finance or operating, stating indicators."
          },
          {
            "ar": "احسب صافي الاستثمار ودخل التمويل، أو إيراد الإيجار والإهلاك.",
            "en": "Compute net investment and finance income, or lease income and depreciation."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "تمويلي",
              "en": "Finance"
            },
            "treatment": {
              "ar": "استبدل الأصل بصافي الاستثمار وأثبت دخل التمويل.",
              "en": "Replace asset with net investment and recognise finance income."
            },
            "ref": "IFRS 16:67, 75"
          },
          {
            "item": {
              "ar": "تشغيلي",
              "en": "Operating"
            },
            "treatment": {
              "ar": "الأصل والإهلاك باقيان وإيراد الإيجار مستقل.",
              "en": "Underlying asset and depreciation remain; lease income separately."
            },
            "ref": "IFRS 16:81–84"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "صافي استثمار مؤجر تمويلي",
              "en": "Finance lessor net investment"
            },
            "prompt": {
              "ar": "مؤجر غير مصنع/تاجر، ينقل تقريبًا كل المخاطر والمنافع. قيمة الأصل الدفترية والعادلة 200,000 ريال. دفعتان نهاية سنتين 110,000 و121,000 بمعدل ضمني 10%، لا قيمة متبقية أو تكاليف مباشرة. احسب صافي الاستثمار الأولي وحركته في السنة الأولى.",
              "en": "Non-manufacturer/dealer lessor transfers substantially all risks/rewards. Asset carrying and fair value both SAR 200,000. Two year-end payments 110,000 and 121,000 at 10% implicit rate; no residual value or direct costs. Calculate initial net investment and year-one movement."
            },
            "calculation": [
              {
                "math": "110,000 ÷ 1.10 + 121,000 ÷ 1.10² = 200,000"
              },
              {
                "math": "200,000 × 10% = 20,000"
              },
              {
                "math": "200,000 + 20,000 − 110,000 = 110,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "صافي الاستثمار",
                  "en": "Net investment"
                },
                "debit": 200000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "الأصل",
                  "en": "Underlying asset"
                },
                "debit": 0,
                "credit": 200000
              },
              {
                "account": {
                  "ar": "صافي الاستثمار",
                  "en": "Net investment"
                },
                "debit": 20000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "دخل التمويل",
                  "en": "Finance income"
                },
                "debit": 0,
                "credit": 20000
              },
              {
                "account": {
                  "ar": "النقدية",
                  "en": "Cash"
                },
                "debit": 110000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "صافي الاستثمار",
                  "en": "Net investment"
                },
                "debit": 0,
                "credit": 110000
              }
            ],
            "ref": "IFRS 16:61–67, 75–76"
          }
        ],
        "takeaways": [
          {
            "ar": "تصنيف المؤجر مستقل عن اختيار المستأجر للإعفاء.",
            "en": "Lessor classification is independent of lessee exemption."
          },
          {
            "ar": "طبق متطلبات انخفاض IFRS 9 على صافي الاستثمار.",
            "en": "Apply IFRS 9 impairment requirements to net investment."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "تصنيف المؤجر يغيّر ما يبقى في قائمة المركز المالي وطبيعة الدخل.",
            "en": "Lessor classification changes the balance-sheet asset and nature of income."
          },
          "trap": {
            "ar": "لا تطبق نموذج المستأجر على المؤجر، ولا تستخدم حدود 75% أو 90% كقواعد IFRS إلزامية.",
            "en": "Do not apply the lessee model to lessors or use 75%/90% as mandatory IFRS rules."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "صافي الاستثمار الأولي",
                "en": "Initial net investment"
              },
              {
                "ar": "دخل التمويل",
                "en": "Finance income"
              },
              {
                "ar": "رصيد نهاية السنة",
                "en": "Year-end balance"
              }
            ],
            "why": {
              "ar": "انتقلت تقريبًا كل المخاطر والمنافع، فيثبت المؤجر صافي الاستثمار بدل الأصل؛ لا مكسب أولي في هذا المثال لتساوي القيمة الدفترية وصافي الاستثمار. الفائدة بمعدل ثابت على الرصيد.",
              "en": "Substantially all risks/rewards transfer, so lessor recognises net investment instead of underlying asset; no inception gain in this illustration because carrying amount equals net investment. Interest follows a constant rate on the balance."
            }
          }
        ],
        "exam": {
          "ar": "اذكر انتقال المخاطر والمنافع، البرهان من الوقائع، ثم صافي الاستثمار وجدول التمويل أو دخل التشغيلي.",
          "en": "State transfer of risks/rewards, evidence from facts, then net investment and finance schedule or operating income."
        }
      }
    },
    {
      "sheet": {
        "id": "ifrs16-sale-leaseback",
        "title": {
          "ar": "البيع وإعادة الاستئجار",
          "en": "Sale and leaseback"
        },
        "summary": {
          "ar": "اختبر البيع وفق IFRS 15 أولًا ثم احسب حق الاستخدام المحتفظ به والجزء المباع فقط.",
          "en": "Test sale under IFRS 15 first, then calculate retained right of use and transferred portion only."
        },
        "rules": [
          {
            "title": {
              "ar": "هل تحقق البيع؟",
              "en": "Does a sale occur?"
            },
            "detail": {
              "ar": "يحدد الطرفان تحقق نقل الأصل كبيع وفق متطلبات انتقال السيطرة في IFRS 15؛ لا يكفي اسم العقد أو القبض.",
              "en": "Both parties determine whether asset transfer qualifies as a sale using IFRS 15 control-transfer requirements; label or receipt is insufficient."
            },
            "ref": "IFRS 16:99; IFRS 15:31"
          },
          {
            "title": {
              "ar": "إذا تحقق البيع بالقيمة العادلة",
              "en": "Qualifying sale at fair value"
            },
            "detail": {
              "ar": "يقيس البائع-المستأجر حق الاستخدام بنسبة القيمة الدفترية السابقة المتعلقة بالحق المحتفظ به؛ يعترف بربح/خسارة الحقوق المحولة فقط. إذا لم تكن الشروط بسعر السوق فعدّل الدفعة المقدمة أو التمويل الإضافي.",
              "en": "Seller-lessee measures retained ROU at proportion of previous carrying amount relating to retained right; recognises only gain/loss on rights transferred. For off-market terms adjust for prepayment or additional financing."
            },
            "ref": "IFRS 16:100–102"
          },
          {
            "title": {
              "ar": "إذا لم يتحقق البيع",
              "en": "If no sale"
            },
            "detail": {
              "ar": "يستمر البائع-المستأجر في الاعتراف بالأصل ويثبت التزامًا ماليًا بمتحصلات التحويل وفق IFRS 9؛ المشتري-المؤجر لا يثبت الأصل بل أصلًا ماليًا. وبعد البيع المؤهل تُقاس دفعات التزام إعادة الاستئجار بما لا ينتج اعتراف بربح/خسارة الحق المحتفظ به، مع مراعاة الإنهاء الجزئي.",
              "en": "Seller-lessee continues recognising asset and recognises financial liability equal to proceeds under IFRS 9; buyer-lessor recognises financial asset, not underlying asset. After a qualifying sale leaseback, measure lease payments without recognising gain/loss on retained right, subject to partial termination."
            },
            "ref": "IFRS 16:102A–103; IFRS 9"
          }
        ],
        "flow": [
          {
            "ar": "اختبر البيع وفق IFRS 15.",
            "en": "Test IFRS 15 sale."
          },
          {
            "ar": "إذا تحقق، افصل نسبة الحق المحتفظ به والجزء المحول.",
            "en": "If sale qualifies, separate retained and transferred proportions."
          },
          {
            "ar": "احسب الأصل الجديد والمكسب المحول والتزام الإيجار وقيدها.",
            "en": "Calculate new ROU, transferred gain, liability and entry."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "بيع مؤهل",
              "en": "Qualifying sale"
            },
            "treatment": {
              "ar": "أصل حق استخدام على الجزء المحتفظ به ومكسب الجزء المحول فقط.",
              "en": "ROU for retained part and gain only for transferred part."
            },
            "ref": "IFRS 16:100"
          },
          {
            "item": {
              "ar": "لا بيع",
              "en": "Not a sale"
            },
            "treatment": {
              "ar": "الأصل مستمر ومتحصلات التمويل التزام مالي.",
              "en": "Asset retained; proceeds are financial liability."
            },
            "ref": "IFRS 16:103"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "بيع وإعادة استئجار بسعر عادل",
              "en": "Fair-value sale and leaseback"
            },
            "prompt": {
              "ar": "قيمة مبنى دفترية 600,000 ريال، وقيمته العادلة 1,000,000. بيع نقدًا بالقيمة العادلة ونقلت السيطرة وفق IFRS 15، وإعادة استئجار بسعر السوق وقيمة حالية للدفعات 400,000. احسب الحق المحتفظ به وأصل الاستخدام ومكسب الجزء المحول والقيد.",
              "en": "Building carrying amount SAR 600,000, fair value 1,000,000. Sold for cash at fair value and control transfers under IFRS 15; leaseback on market terms with payment PV 400,000. Calculate retained proportion, ROU, transferred gain and journal."
            },
            "calculation": [
              {
                "math": "400,000 ÷ 1,000,000 = 40%"
              },
              {
                "math": "600,000 × 40% = 240,000"
              },
              {
                "math": "(1,000,000 − 600,000) × 60% = 240,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "النقدية",
                  "en": "Cash"
                },
                "debit": 1000000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "أصل حق الاستخدام",
                  "en": "Right-of-use asset"
                },
                "debit": 240000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "المبنى",
                  "en": "Building"
                },
                "debit": 0,
                "credit": 600000
              },
              {
                "account": {
                  "ar": "التزام الإيجار",
                  "en": "Lease liability"
                },
                "debit": 0,
                "credit": 400000
              },
              {
                "account": {
                  "ar": "مكسب الحقوق المحولة",
                  "en": "Gain on rights transferred"
                },
                "debit": 0,
                "credit": 240000
              }
            ],
            "ref": "IFRS 16:99–102A"
          }
        ],
        "takeaways": [
          {
            "ar": "إن لم يتحقق البيع فالمعاملة تمويل لا استبعاد للأصل.",
            "en": "If sale does not qualify, treat as financing rather than derecognition."
          },
          {
            "ar": "التعديل اللاحق في إعادة الاستئجار له قاعدة 102A لضمان عدم الاعتراف بالربح على الحق المحتفظ به.",
            "en": "Subsequent leaseback measurement follows paragraph 102A to avoid recognising gain on retained rights."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "الجزء الذي استمر استعماله لم يبع اقتصاديًا بالكامل.",
            "en": "The retained use has not been fully transferred economically."
          },
          "trap": {
            "ar": "لا تثبت كامل الفرق بين سعر البيع والقيمة الدفترية؛ افحص الشروط غير السوقية وتحقق البيع أولًا.",
            "en": "Do not recognise the entire sale-price less carrying amount; test off-market terms and sale qualification first."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "نسبة الحق المحتفظ به",
                "en": "Retained right percentage"
              },
              {
                "ar": "أصل حق الاستخدام",
                "en": "ROU asset"
              },
              {
                "ar": "مكسب الحقوق المحولة",
                "en": "Gain on rights transferred"
              }
            ],
            "why": {
              "ar": "تبقى 40% من الحقوق في حق الاستخدام؛ ينقل 60% فقط، لذلك لا يثبت المكسب الكامل 400,000 بل 240,000. التزام إعادة الاستئجار 400,000.",
              "en": "Retain 40% through the ROU and transfer only 60%, so recognise 240,000 rather than the full 400,000 gain. Leaseback liability is 400,000."
            }
          }
        ],
        "exam": {
          "ar": "ابدأ بقرار البيع، ثم نسبة الاحتفاظ والأصل، ثم المكسب المحول والالتزام والقيد المتوازن.",
          "en": "Lead with the sale conclusion, then retained percentage/ROU, transferred gain, liability and balanced entry."
        }
      }
    },
    {
      "sheet": {
        "id": "ifrs16-presentation-disclosure",
        "title": {
          "ar": "العرض والإفصاح والدفعات المتغيرة",
          "en": "Presentation, disclosure and variable payments"
        },
        "summary": {
          "ar": "فرّق بين ما يدخل الالتزام وما يثبت مصروفًا عند وقوع الحدث، وصالح الأرصدة والتدفقات.",
          "en": "Separate included liability payments from event-triggered expenses; reconcile balances and cash flows."
        },
        "rules": [
          {
            "title": {
              "ar": "دفعات متغيرة",
              "en": "Variable payments"
            },
            "detail": {
              "ar": "الدفعات المرتبطة بمؤشر/معدل تدخل القياس بمؤشر البدء، بينما المتغيرة المستبعدة من الالتزام تُثبت في الربح أو الخسارة عند وقوع الحدث أو الشرط المنشئ لها ما لم تدخل تكلفة أصل وفق معيار آخر.",
              "en": "Index/rate-based payments enter measurement using inception index/rate; excluded variable payments are recognised in profit or loss when the triggering event occurs unless another Standard requires asset cost."
            },
            "ref": "IFRS 16:27(b), 38(b)"
          },
          {
            "title": {
              "ar": "العرض",
              "en": "Presentation"
            },
            "detail": {
              "ar": "اعرض أصول حقوق الاستخدام والتزامات الإيجار منفصلة أو أفصح عن البنود التي أدرجت ضمنها؛ افصل مصروف فائدة الالتزام عن إهلاك أصل الحق.",
              "en": "Present ROU assets and lease liabilities separately or disclose relevant line items; present lease-liability interest separately from ROU depreciation."
            },
            "ref": "IFRS 16:47–49"
          },
          {
            "title": {
              "ar": "التدفقات والإفصاح",
              "en": "Cash flows and disclosures"
            },
            "detail": {
              "ar": "أصل دفعة الالتزام تدفق تمويلي، والفائدة وفق متطلبات IAS 7 المنطبقة؛ دفعات الإعفاءات والمتغيرة المستبعدة تشغيلية. أفصح عن الإهلاك والفائدة والمصروفات المستبعدة والتدفق النقدي الإجمالي وتحليل الاستحقاق والمعلومات الجوهرية.",
              "en": "Principal portion is financing cash flow; interest follows applicable IAS 7 requirements. Exempt and excluded variable payments are operating. Disclose depreciation, interest, excluded expenses, total cash outflow, maturity analysis and material information."
            },
            "ref": "IFRS 16:50, 53–60; IAS 7"
          }
        ],
        "flow": [
          {
            "ar": "صنف الدفعة بحسب علاقتها بالالتزام.",
            "en": "Classify each payment by liability relationship."
          },
          {
            "ar": "حدد أثر الربح أو الخسارة والأرصدة.",
            "en": "Determine profit/loss and balance effects."
          },
          {
            "ar": "صالح التدفقات وأفصح عن المخاطر والالتزامات.",
            "en": "Reconcile cash flows and disclose relevant risks/obligations."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "متغير حسب المبيعات",
              "en": "Sales-based variable rent"
            },
            "treatment": {
              "ar": "مصروف عند تحقق المبيعات؛ ليس ضمن الالتزام الأولي.",
              "en": "Expense when sales occur; not in initial liability."
            },
            "ref": "IFRS 16:38(b)"
          },
          {
            "item": {
              "ar": "متغير حسب المؤشر",
              "en": "Index-based rent"
            },
            "treatment": {
              "ar": "ضمّن مؤشر البدء وأعد القياس عند تغير الدفعات.",
              "en": "Include inception index and remeasure when payments change."
            },
            "ref": "IFRS 16:27(b), 42"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "إيجار متغير مرتبط بالمبيعات",
              "en": "Sales-based variable rent"
            },
            "prompt": {
              "ar": "عقد متجر فيه دفعات ثابتة سبق احتساب الالتزام عنها. إضافة إليها إيجار متغير 5% من المبيعات غير مرتبط بمؤشر أو معدل. مبيعات الفترة 200,000 ريال ودُفع المتغير نقدًا. احسب المصروف والقيد وأثر التدفق.",
              "en": "Shop lease has fixed payments already measured in liability. In addition, variable rent is 5% of sales, unrelated to index or rate. Period sales SAR 200,000 and variable amount paid in cash. Calculate expense, entry and cash-flow effect."
            },
            "calculation": [
              {
                "math": "200,000 × 5% = 10,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "مصروف إيجار متغير",
                  "en": "Variable lease expense"
                },
                "debit": 10000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "النقدية",
                  "en": "Cash"
                },
                "debit": 0,
                "credit": 10000
              }
            ],
            "ref": "IFRS 16:38(b), 50(c), 53(e)"
          }
        ],
        "takeaways": [
          {
            "ar": "اذكر إجمالي التدفقات النقدية للإيجارات ولو كانت بعض الدفعات خارج الالتزام.",
            "en": "Disclose total lease cash outflow even where some payments are outside the liability."
          },
          {
            "ar": "افصل مصروف التمويل والإهلاك عن دفعات الإيجار المتغيرة.",
            "en": "Separate finance and depreciation expense from variable lease payments."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "تكلفة استخدام متغيرة ليست دائمًا تمويلًا للحق.",
            "en": "Variable usage cost is not always financing of a right."
          },
          "trap": {
            "ar": "لا تضف الإيجار القائم على المبيعات إلى القيمة الحالية لمجرد توقع المبيعات.",
            "en": "Do not add sales-based rent to present value merely because sales are forecast."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "مصروف الإيجار المتغير",
                "en": "Variable lease expense"
              }
            ],
            "why": {
              "ar": "الإيجار المتغير يتوقف على المبيعات؛ لا يدخل الالتزام ولا يعاد قياس الثابت بسببه. مصروف 10,000 عند تحقق المبيعات وتدفق تشغيلي عند الدفع.",
              "en": "Sales-dependent variable rent does not enter the liability and does not remeasure fixed liability. Expense 10,000 when sales occur and classify cash payment as operating."
            }
          }
        ],
        "exam": {
          "ar": "حدد ما دخل القياس وما استُبعد، ثم اكتب المصروف والتدفق والإفصاح المرتبط.",
          "en": "Identify included and excluded payments, then state expense, cash-flow effect and related disclosure."
        }
      }
    }
  ]
} as const satisfies Readonly<Record<IfrsTopicCode, readonly IfrsTopic[]>>;
