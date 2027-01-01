import type { MockQuestionSolution } from "../lib/dipifr-mock-types";

/** Original explanatory solutions; dynamically load only after submission. */
export const paper03Solutions: MockQuestionSolution[] = [
  {
    "questionId": "q1",
    "parts": [
      {
        "partId": "q1a",
        "show": [
          {
            "ar": "١. حصة الأم 20% + 55% = 75%؛ غير المسيطرة 25%. تاريخ السيطرة 1 يوليو 20X7.",
            "en": "1. Parent ownership = 20% + 55% = 75%; NCI = 25%. Control date is 1 July 20X7."
          },
          {
            "ar": "٢. إعادة قياس الحصة السابقة: 1,500 − 1,000 = 500 مكسب في الربح أو الخسارة. المقابل الجديد عند الاستحواذ = 5,000 نقداً + 800 مقابل محتمل = 5,800.",
            "en": "2. Remeasure old interest: 1,500 − 1,000 = 500 gain in profit or loss. New acquisition consideration = 5,000 cash + 800 contingent consideration = 5,800."
          },
          {
            "ar": "٣. صافي الأصول المحددة عند السيطرة = 4,000 + 3,000 + 1,000 − (1,000 × 25%) = 7,750. الالتزام الضريبي المؤجل الأولي = 250.",
            "en": "3. Acquisition-date identifiable net assets = 4,000 + 3,000 + 1,000 − (1,000 × 25%) = 7,750. Initial deferred tax liability = 250."
          },
          {
            "ar": "٤. الشهرة الكاملة = 5,800 + 1,500 + 2,200 − 7,750 = 1,750. لا اضمحلال.",
            "en": "4. Full goodwill = 5,800 + 1,500 + 2,200 − 7,750 = 1,750. No impairment."
          },
          {
            "ar": "٥. الإهلاك الإضافي = 1,000 ÷ 5 × 6/12 = 100. زيادة القيمة العادلة المتبقية 900. الضريبة المؤجلة في نهاية السنة = 900 × 25% = 225؛ انعكاس ضريبي 25.",
            "en": "5. Extra depreciation = 1,000 ÷ 5 × 6/12 = 100. Remaining uplift 900. Closing deferred tax = 900 × 25% = 225; tax reversal 25."
          },
          {
            "ar": "٦. أرباح التابعة المعدلة بعد الاستحواذ = 4,500 − 3,000 − 100 + 25 = 1,425؛ حصة الأم 1,068.75، وحصة غير المسيطرة 356.25.",
            "en": "6. Adjusted subsidiary post-acquisition profit = 4,500 − 3,000 − 100 + 25 = 1,425; parent share 1,068.75 and NCI share 356.25."
          },
          {
            "ar": "٧. تغير القيمة العادلة للمقابل المحتمل بعد السيطرة = 950 − 800 = 150 خسارة في الربح أو الخسارة تخص الأم. الالتزام 950.",
            "en": "7. Post-acquisition contingent consideration increase = 950 − 800 = 150 loss in profit or loss attributable to parent. Closing liability 950."
          },
          {
            "ar": "٨. أرباح المجموعة المحتجزة = 15,000 + 500 − 150 + 1,068.75 = 16,418.75؛ غير المسيطرة = 2,200 + 356.25 = 2,556.25؛ حقوق الملكية = 10,000 + 16,418.75 + 2,556.25 = 28,975.",
            "en": "8. Group retained earnings = 15,000 + 500 − 150 + 1,068.75 = 16,418.75; NCI = 2,200 + 356.25 = 2,556.25; total equity = 10,000 + 16,418.75 + 2,556.25 = 28,975."
          },
          {
            "ar": "٩. الأصول غير المتداولة = 18,000 + 7,600 + 900 + 1,750 = 28,250. يُلغى الاستثمار 6,800 بعد تسوية إعادة القياس. الأصول المتداولة = 6,000 + 4,800 + 1,800 = 12,600.",
            "en": "9. Non-current assets = 18,000 + 7,600 + 900 + 1,750 = 28,250. Eliminate the 6,800 investment after the remeasurement adjustment. Current assets = 6,000 + 4,800 + 1,800 = 12,600."
          },
          {
            "ar": "١٠. الالتزامات = 6,300 قروض + 950 مقابل محتمل + 225 ضريبة مؤجلة + 4,400 دائنون = 11,875. إجمالي الأصول 40,850 = 28,975 + 11,875. الفرق صفر.",
            "en": "10. Liabilities = 6,300 borrowings + 950 contingent consideration + 225 deferred tax + 4,400 trade payables = 11,875. Total assets 40,850 = 28,975 + 11,875. Difference nil."
          }
        ],
        "explain": [
          {
            "ar": "في الاستحواذ المرحلي (step acquisition)، تُقاس الحصة السابقة بالقيمة العادلة عند السيطرة ويثبت فرقها وفق IFRS 3:42. كانت الحصة السابقة FVTPL، إذ لا نفوذ مهم رغم الملكية 20%؛ لذا المكسب في الربح أو الخسارة لا OCI.",
            "en": "In a step acquisition remeasure the old interest at acquisition-date fair value under IFRS 3:42. The old interest was FVTPL, with no significant influence despite 20% ownership; the gain goes to profit or loss, not OCI."
          },
          {
            "ar": "المقابل المحتمل (contingent consideration) يدخل تكلفة الاستحواذ بالقيمة العادلة الأولية (IFRS 3:39–40)؛ التغير بسبب حدث لاحق لا يعدل الشهرة بل يؤثر في الربح أو الخسارة لأن المقابل التزام مالي (IFRS 3:58).",
            "en": "Contingent consideration forms part of acquisition consideration at initial fair value (IFRS 3:39–40); the post-acquisition event changes a financial liability through profit or loss, not goodwill (IFRS 3:58)."
          },
          {
            "ar": "الضريبة المؤجلة على الفرق الخاضع للضريبة للأصل المحدد تعترف بها المجموعة عند الاستحواذ وتخفض صافي الأصول المحددة (IAS 12:15،19،66). استثناء الاعتراف الأولي بالشهرة نفسها لا يمتد إلى الآلة.",
            "en": "Recognise acquisition-date deferred tax on the identifiable asset's taxable temporary difference (IAS 12:15,19,66), reducing acquired net assets. The goodwill initial recognition exception does not extend to the machine."
          },
          {
            "ar": "تؤخذ الأرباح بعد السيطرة فقط وتحتفظ المجموعة برأس مال الأم وحده. القياس بالقيمة العادلة للحصص غير المسيطرة ينتج الشهرة الكاملة، ثم تضاف حصة غير المسيطرة من الأرباح المعدلة (IFRS 3:19،32؛ IFRS 10:B86–B94).",
            "en": "Only post-control profit enters group retained earnings; only parent share capital remains. Fair-value NCI creates full goodwill, then NCI receives its share of adjusted profit (IFRS 3:19,32; IFRS 10:B86–B94)."
          },
          {
            "ar": "الضريبة المؤجلة غير متداولة؛ العرض يفصل الأصول والالتزامات المتداولة عن غير المتداولة، وتعرض غير المسيطرة في حقوق الملكية (IFRS 18:96–100؛ IFRS 10:22).",
            "en": "Deferred tax is non-current; present current and non-current assets and liabilities separately and NCI within equity (IFRS 18:96–100; IFRS 10:22)."
          }
        ],
        "marking": [
          {
            "id": "q1a-1",
            "marks": 2,
            "text": {
              "ar": "تحديد السيطرة والنسبة والتاريخ والحصة السابقة",
              "en": "Control date, ownership and old interest"
            }
          },
          {
            "id": "q1a-2",
            "marks": 3,
            "text": {
              "ar": "إعادة القياس 500 والمقابل الأولي 5,800",
              "en": "Remeasurement 500 and consideration 5,800"
            }
          },
          {
            "id": "q1a-3",
            "marks": 4,
            "text": {
              "ar": "صافي الأصول والضريبة عند الاستحواذ",
              "en": "Acquisition net assets and tax"
            }
          },
          {
            "id": "q1a-4",
            "marks": 3,
            "text": {
              "ar": "الشهرة والحصص بالقيمة العادلة",
              "en": "Goodwill and fair-value NCI"
            }
          },
          {
            "id": "q1a-5",
            "marks": 3,
            "text": {
              "ar": "الإهلاك والضريبة المؤجلة الختامية",
              "en": "Extra depreciation and closing deferred tax"
            }
          },
          {
            "id": "q1a-6",
            "marks": 2,
            "text": {
              "ar": "الأرباح المعدلة بعد الاستحواذ",
              "en": "Adjusted post-acquisition profits"
            }
          },
          {
            "id": "q1a-7",
            "marks": 2,
            "text": {
              "ar": "تغير المقابل المحتمل",
              "en": "Contingent liability remeasurement"
            }
          },
          {
            "id": "q1a-8",
            "marks": 2,
            "text": {
              "ar": "الأرباح المحتجزة وغير المسيطرة",
              "en": "Group retained earnings and NCI"
            }
          },
          {
            "id": "q1a-9",
            "marks": 4,
            "text": {
              "ar": "القائمة كاملة وتصنيفها وإلغاؤها وتوازنها",
              "en": "Complete SOFP, classification, eliminations and balance"
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تستخدم القيمة الدفترية 1,000 للحصة السابقة في حساب الشهرة.",
            "en": "Do not use the old interest's carrying amount of 1,000 in goodwill."
          },
          {
            "ar": "لا تعتبر ارتفاع المقابل بعد الاستحواذ جزءاً من الشهرة، ولا تهمل أثر الضريبة عند الاستحواذ أو انعكاسها.",
            "en": "Do not include the post-acquisition contingent increase in goodwill or omit acquisition deferred tax or its reversal."
          },
          {
            "ar": "لا تضاعف الاستثمار أو رأس مال التابعة عند الجمع.",
            "en": "Do not double-count the investment or subsidiary share capital."
          }
        ],
        "tables": [
          {
            "title": {
              "ar": "قائمة المركز المالي المجمعة — 31 ديسمبر",
              "en": "Consolidated financial position — 31 December"
            },
            "headers": [
              {
                "ar": "البند",
                "en": "Item"
              },
              {
                "ar": "القيمة بالألف",
                "en": "Amount CU'000"
              }
            ],
            "rows": [
              [
                {
                  "ar": "العقارات والآلات والمعدات",
                  "en": "PPE"
                },
                {
                  "ar": "26,500",
                  "en": "26,500"
                }
              ],
              [
                {
                  "ar": "الشهرة",
                  "en": "Goodwill"
                },
                {
                  "ar": "1,750",
                  "en": "1,750"
                }
              ],
              [
                {
                  "ar": "إجمالي الأصول غير المتداولة",
                  "en": "Total non-current assets"
                },
                {
                  "ar": "28,250",
                  "en": "28,250"
                }
              ],
              [
                {
                  "ar": "المخزون",
                  "en": "Inventory"
                },
                {
                  "ar": "6,000",
                  "en": "6,000"
                }
              ],
              [
                {
                  "ar": "المدينون التجاريون",
                  "en": "Trade receivables"
                },
                {
                  "ar": "4,800",
                  "en": "4,800"
                }
              ],
              [
                {
                  "ar": "النقد وما في حكمه",
                  "en": "Cash and equivalents"
                },
                {
                  "ar": "1,800",
                  "en": "1,800"
                }
              ],
              [
                {
                  "ar": "إجمالي الأصول المتداولة",
                  "en": "Total current assets"
                },
                {
                  "ar": "12,600",
                  "en": "12,600"
                }
              ],
              [
                {
                  "ar": "إجمالي الأصول",
                  "en": "Total assets"
                },
                {
                  "ar": "40,850",
                  "en": "40,850"
                }
              ],
              [
                {
                  "ar": "رأس مال الأم",
                  "en": "Parent share capital"
                },
                {
                  "ar": "10,000",
                  "en": "10,000"
                }
              ],
              [
                {
                  "ar": "الأرباح المحتجزة",
                  "en": "Group retained earnings"
                },
                {
                  "ar": "16,418.75",
                  "en": "16,418.75"
                }
              ],
              [
                {
                  "ar": "حقوق غير المسيطرة",
                  "en": "NCI"
                },
                {
                  "ar": "2,556.25",
                  "en": "2,556.25"
                }
              ],
              [
                {
                  "ar": "إجمالي حقوق الملكية",
                  "en": "Total equity"
                },
                {
                  "ar": "28,975",
                  "en": "28,975"
                }
              ],
              [
                {
                  "ar": "قروض طويلة الأجل",
                  "en": "Long-term borrowings"
                },
                {
                  "ar": "6,300",
                  "en": "6,300"
                }
              ],
              [
                {
                  "ar": "المقابل المحتمل",
                  "en": "Contingent consideration"
                },
                {
                  "ar": "950",
                  "en": "950"
                }
              ],
              [
                {
                  "ar": "ضريبة مؤجلة",
                  "en": "Deferred tax"
                },
                {
                  "ar": "225",
                  "en": "225"
                }
              ],
              [
                {
                  "ar": "إجمالي الالتزامات غير المتداولة",
                  "en": "Non-current liabilities"
                },
                {
                  "ar": "7,475",
                  "en": "7,475"
                }
              ],
              [
                {
                  "ar": "دائنون تجاريون (متداول)",
                  "en": "Trade payables (current)"
                },
                {
                  "ar": "4,400",
                  "en": "4,400"
                }
              ],
              [
                {
                  "ar": "إجمالي حقوق الملكية والالتزامات",
                  "en": "Total equity and liabilities"
                },
                {
                  "ar": "40,850",
                  "en": "40,850"
                }
              ],
              [
                {
                  "ar": "فرق التوازن",
                  "en": "Balance difference"
                },
                {
                  "ar": "0",
                  "en": "0"
                }
              ]
            ]
          }
        ]
      }
    ],
    "links": [
      {
        "standard": "IFRS 3",
        "href": "/library/standards/ifrs-3",
        "title": {
          "ar": "تجميع الأعمال",
          "en": "Business combinations"
        }
      },
      {
        "standard": "IFRS 10",
        "href": "/library/standards/ifrs-10",
        "title": {
          "ar": "القوائم المالية المجمعة",
          "en": "Consolidated financial statements"
        }
      },
      {
        "standard": "IAS 12",
        "href": "/library/standards/ias-12",
        "title": {
          "ar": "ضرائب الدخل",
          "en": "Income taxes"
        }
      },
      {
        "standard": "IAS 16",
        "href": "/library/standards/ias-16",
        "title": {
          "ar": "العقارات والآلات والمعدات",
          "en": "Property, plant and equipment"
        }
      },
      {
        "standard": "Glossary",
        "href": "/library/glossary",
        "title": {
          "ar": "فهرس المصطلحات المحاسبية",
          "en": "Terminology index"
        }
      }
    ]
  },
  {
    "questionId": "q2",
    "parts": [
      {
        "partId": "q2a",
        "show": [
          {
            "ar": "١. صافي الالتزام أول المدة = 6,000 − 4,800 = 1,200. تكلفة فائدة الالتزام 300؛ فائدة أصول الخطة 240؛ صافي الفائدة 60.",
            "en": "1. Opening net liability = 6,000 − 4,800 = 1,200. Obligation interest 300; plan asset interest 240; net interest 60."
          },
          {
            "ar": "٢. الالتزام المتوقع = 6,000 + 300 + 500 − 250 = 6,550؛ خسارة اكتوارية = 6,800 − 6,550 = 250.",
            "en": "2. Expected obligation = 6,000 + 300 + 500 − 250 = 6,550; actuarial loss = 6,800 − 6,550 = 250."
          },
          {
            "ar": "٣. أصول الخطة المتوقعة = 4,800 + 240 + 300 − 250 = 5,090؛ عائد إعادة القياس = 5,100 − 5,090 = 10 مكسب.",
            "en": "3. Expected plan assets = 4,800 + 240 + 300 − 250 = 5,090; remeasurement return = 5,100 − 5,090 = 10 gain."
          },
          {
            "ar": "٤. الربح أو الخسارة: تكلفة خدمة 500 + صافي فائدة 60 = 560؛ OCI خسارة 250 − 10 = 240. صافي الالتزام الختامي = 6,800 − 5,100 = 1,700.",
            "en": "4. P&L: service cost 500 + net interest 60 = 560; OCI loss 250 − 10 = 240. Closing net liability = 6,800 − 5,100 = 1,700."
          },
          {
            "ar": "٥. تسوية الالتزام: 1,200 + 560 + 240 − 300 = 1,700. بدل مصروف 300، اعكس تحميل المساهمة إلى المصروف (مدين الالتزام 300، دائن المصروف 300)، ثم أثبت مدين مصروف 560 ومدين OCI 240 ودائن الالتزام 800؛ يرتفع مصروف الربح أو الخسارة 260 عن المسودة.",
            "en": "5. Liability bridge: 1,200 + 560 + 240 − 300 = 1,700. Reverse the contribution expense (Dr liability 300, Cr expense 300), then Dr expense 560, Dr OCI 240, Cr liability 800; P&L expense increases 260 versus draft."
          }
        ],
        "explain": [
          {
            "ar": "في خطة المنافع المحددة يتحمل صاحب العمل المخاطر الاكتوارية والاستثمارية؛ يعرض صافي الالتزام وليس مجرد المساهمة النقدية (IAS 19:57،63).",
            "en": "Under a defined benefit plan the employer bears actuarial and investment risks; report the net liability, not just the cash contribution (IAS 19:57,63)."
          },
          {
            "ar": "تكلفة الخدمة وصافي الفائدة في الربح أو الخسارة؛ إعادة القياس (remeasurements) في OCI ولا يعاد تصنيفها لاحقاً إلى الربح أو الخسارة (IAS 19:120–122،123،127–130).",
            "en": "Service cost and net interest go to profit or loss; remeasurements go to OCI and are not subsequently recycled (IAS 19:120–122,123,127–130)."
          },
          {
            "ar": "المساهمة تخفض صافي الالتزام؛ الأقساط المدفوعة من أصول الخطة تخفض الالتزام والأصول بنفس القيمة، فلا تغير الصافي. لأن الحركات النقدية في آخر لحظة فلا أثر لتوقيتها على الفائدة.",
            "en": "Contribution reduces the net liability; benefits paid from plan assets reduce obligation and assets equally with no net change. End-of-period cash movements do not affect the interest calculation."
          }
        ],
        "marking": [
          {
            "id": "q2a-1",
            "marks": 2,
            "text": {
              "ar": "صافي الالتزام والفائدة",
              "en": "Opening net liability and interest"
            }
          },
          {
            "id": "q2a-2",
            "marks": 2,
            "text": {
              "ar": "الالتزام وإعادة القياس",
              "en": "Obligation and remeasurement"
            }
          },
          {
            "id": "q2a-3",
            "marks": 2,
            "text": {
              "ar": "أصول الخطة وإعادة القياس",
              "en": "Plan assets and remeasurement"
            }
          },
          {
            "id": "q2a-4",
            "marks": 2,
            "text": {
              "ar": "الربح أو الخسارة وOCI",
              "en": "P&L and OCI"
            }
          },
          {
            "id": "q2a-5",
            "marks": 2,
            "text": {
              "ar": "الرصيد الختامي وتصحيح المسودة",
              "en": "Closing balance and draft correction"
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تسجل مساهمات صاحب العمل كمصروف مستقل إضافي.",
            "en": "Do not expense employer contributions in addition to service cost."
          },
          {
            "ar": "لا تعيد تصنيف إعادة القياس إلى الربح أو الخسارة.",
            "en": "Do not recycle remeasurements to profit or loss."
          }
        ]
      },
      {
        "partId": "q2b",
        "show": [
          {
            "ar": "١. حق الإرجاع: إيراد 95 × 120 = 11,400؛ التزام رد المبالغ 5 × 120 = 600؛ أصل حق استرداد البضائع 5 × 70 = 350؛ تكلفة مبيعات 95 × 70 = 6,650.",
            "en": "1. Returns: revenue 95 × 120 = 11,400; refund liability 5 × 120 = 600; right-to-recover asset 5 × 70 = 350; cost of sales 95 × 70 = 6,650."
          },
          {
            "ar": "٢. تصحيح المسودة: مدين إيراد 600 ودائن التزام رد 600؛ مدين أصل استرداد 350 ودائن تكلفة مبيعات 350. ينخفض الربح 250.",
            "en": "2. Correct draft: Dr revenue 600 Cr refund liability 600; Dr right-to-recover asset 350 Cr cost of sales 350. Profit decreases 250."
          },
          {
            "ar": "٣. عقد التأجيل: القيمة الحالية 1,210 ÷ 1.1² = 1,000؛ إيراد التسليم 1,000. فائدة السنة الأولى 1,000 × 10% = 100؛ رصيد المدين 1,100. فائدة السنة التالية 110 ثم سداد 1,210.",
            "en": "3. Deferred contract: present value 1,210 ÷ 1.1² = 1,000; delivery revenue 1,000. Year-one interest 1,000 × 10% = 100; closing receivable 1,100. Next year's interest 110, then payment 1,210."
          },
          {
            "ar": "٤. التصحيح: مدين الإيراد 210 ودائن المدين 210، ثم مدين المدين 100 ودائن دخل الفائدة 100؛ ينخفض صافي الربح 110 عن المسودة.",
            "en": "4. Correct draft: Dr revenue 210 Cr receivable 210, then Dr receivable 100 Cr interest income 100; profit declines 110 versus draft."
          }
        ],
        "explain": [
          {
            "ar": "عند البيع مع حق الإرجاع، يمثل الإيراد ما تتوقع المنشأة أن تستحقه فقط؛ يطبق قيد المقابل المتغير ويعاد تقييمه في كل تاريخ تقرير. يعرض التزام الرد وأصل الاسترداد منفصلين لا بالصافي (IFRS 15:50–59،B20–B27).",
            "en": "For sale with right of return, revenue represents only the consideration expected to be retained. Apply the variable consideration constraint, reassessing at each reporting date. Present the refund liability and recovery asset separately (IFRS 15:50–59,B20–B27)."
          },
          {
            "ar": "تأجيل السداد عامين لغرض التمويل وحده يجعل مكون التمويل جوهرياً (significant financing component). لا ينطبق إعفاء السنة الواحدة؛ يستخدم معدل العقد عند البداية ولا يغير لاحقاً (IFRS 15:60–65).",
            "en": "Two years of payment deferral solely for financing creates a significant financing component; the one-year expedient does not apply. Use the inception rate without later replacement (IFRS 15:60–65)."
          },
          {
            "ar": "الدخل التمويلي مستقل عن إيراد العقد. الحق في المدين غير مشروط سوى مرور الوقت؛ يقاس الرصيد اللاحق وفق IFRS 9 (IFRS 15:65،108).",
            "en": "Interest income is distinct from contract revenue. The right to payment is unconditional except for time; subsequently measure the receivable under IFRS 9 (IFRS 15:65,108)."
          }
        ],
        "marking": [
          {
            "id": "q2b-1",
            "marks": 2,
            "text": {
              "ar": "قيد المقابل المتغير وحساب الإيراد",
              "en": "Variable consideration constraint and revenue"
            }
          },
          {
            "id": "q2b-2",
            "marks": 2,
            "text": {
              "ar": "التزام الرد وأصل الاسترداد",
              "en": "Refund liability and recovery asset"
            }
          },
          {
            "id": "q2b-3",
            "marks": 1,
            "text": {
              "ar": "تكلفة المبيعات والتصحيح",
              "en": "Cost of sales and correction"
            }
          },
          {
            "id": "q2b-4",
            "marks": 2,
            "text": {
              "ar": "مكون التمويل والقيمة الحالية",
              "en": "Financing component and present value"
            }
          },
          {
            "id": "q2b-5",
            "marks": 2,
            "text": {
              "ar": "الفائدة والمدين الختامي",
              "en": "Interest and closing receivable"
            }
          },
          {
            "id": "q2b-6",
            "marks": 1,
            "text": {
              "ar": "قيود التصحيح والعرض المنفصل",
              "en": "Corrections and separate presentation"
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تخفض الإيراد بالمبلغ المرتجع وتترك تكلفة جميع الآلات مصروفاً.",
            "en": "Do not reduce revenue for returns while expensing all machines."
          },
          {
            "ar": "لا تسجل كامل 1,210 إيراداً من بيع الآلة.",
            "en": "Do not record all 1,210 as machine revenue."
          }
        ]
      },
      {
        "partId": "q2c",
        "show": [
          {
            "ar": "١. حدد التهديد: المكافأة المشروطة مصلحة شخصية، والضغط على موظف جديد تهديد ترهيب.",
            "en": "1. Identify threats: a conditional bonus creates self-interest; pressure on a newly qualified employee is intimidation."
          },
          {
            "ar": "٢. ارفض تحريف الأرقام ووضح بالأدلة الآثار الصحيحة؛ ارفض المكافأة المرتبطة بالسكوت.",
            "en": "2. Refuse misstatement, demonstrate correct effects with supporting evidence; decline the bonus tied to silence."
          },
          {
            "ar": "٣. دوّن الوقائع والمحادثات والقيود؛ صعّد للرئيس المستقل للجنة المراجعة بسبب مشاركة CFO، واطلب استشارة مهنية سرية إن لزم.",
            "en": "3. Document facts, discussions and entries; escalate to the independent audit committee chair because CFO is implicated; obtain confidential professional advice if needed."
          },
          {
            "ar": "٤. إن لم تصحح القوائم، لا ترتبط بالمعلومات المضللة؛ قيّم الانسحاب والالتزامات القانونية المتعلقة بالإبلاغ مع مراعاة السرية.",
            "en": "4. If statements remain uncorrected, do not associate with misleading information; consider withdrawal and any legal reporting duties, respecting confidentiality."
          }
        ],
        "explain": [
          {
            "ar": "النزاهة والموضوعية والكفاءة المهنية والعناية الواجبة والسلوك المهني تتطلب مقاومة عرض متحيز لأغراض المناقصة. لا تكفي موافقة الإدارة لتبرير الخطأ (IESBA Code: الأقسام 110،120،220،270).",
            "en": "Integrity, objectivity, professional competence and due care, and professional behaviour require resisting biased tender reporting. Management approval does not excuse errors (IESBA Code: sections 110,120,220,270)."
          },
          {
            "ar": "يخفض التصعيد المستقل خطر الترهيب؛ إن لم تتوافر ضمانات كافية، يلزم رفض المشاركة في التحريف.",
            "en": "Independent escalation reduces intimidation risk; if safeguards are inadequate, refuse participation in the misstatement."
          }
        ],
        "marking": [
          {
            "id": "q2c-1",
            "marks": 1,
            "text": {
              "ar": "تحديد مصلحة شخصية وترهيب",
              "en": "Identify self-interest and intimidation"
            }
          },
          {
            "id": "q2c-2",
            "marks": 1,
            "text": {
              "ar": "ربط المبادئ والضرر بالمناقصة",
              "en": "Link principles and tender impact"
            }
          },
          {
            "id": "q2c-3",
            "marks": 1,
            "text": {
              "ar": "رفض وإيضاح التصحيحات",
              "en": "Refuse and explain corrections"
            }
          },
          {
            "id": "q2c-4",
            "marks": 1,
            "text": {
              "ar": "التوثيق والتصعيد المستقل",
              "en": "Document and independent escalation"
            }
          },
          {
            "id": "q2c-5",
            "marks": 1,
            "text": {
              "ar": "الإجراء الأخير والسرية",
              "en": "Final action and confidentiality"
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تكتف بذكر المبادئ دون إجراء يناسب التهديد.",
            "en": "Do not merely list principles without practical action."
          },
          {
            "ar": "لا تنشر المعلومات أو تبلغ طرفاً خارجياً دون فحص الالتزام النظامي.",
            "en": "Do not disclose externally without assessing reporting duties."
          }
        ]
      }
    ],
    "links": [
      {
        "standard": "IAS 19",
        "href": "/library/standards/ias-19",
        "title": {
          "ar": "منافع الموظفين",
          "en": "Employee benefits"
        }
      },
      {
        "standard": "IFRS 15",
        "href": "/library/standards/ifrs-15",
        "title": {
          "ar": "الإيراد من العقود مع العملاء",
          "en": "Revenue from contracts with customers"
        }
      },
      {
        "standard": "Glossary",
        "href": "/library/glossary",
        "title": {
          "ar": "فهرس المصطلحات المحاسبية",
          "en": "Terminology index"
        }
      }
    ]
  },
  {
    "questionId": "q3",
    "parts": [
      {
        "partId": "q3a",
        "show": [
          {
            "ar": "١. بيع 1,000 مضخة بضمان قائم هو حدث ملزم، واحتمال تدفق خارج للمجموعة مرجح والتقدير موثوق.",
            "en": "1. Selling 1,000 warranted pumps is the obligating event; an outflow across the population is probable and reliably measurable."
          },
          {
            "ar": "٢. التكلفة المرجحة لكل مضخة = 70% × 0 + 25% × 4 + 5% × 20 = 2 ألف؛ المخصص = 1,000 × 2 = 2,000 ألف.",
            "en": "2. Expected cost per pump = 70% × 0 + 25% × 4 + 5% × 20 = 2 thousand; provision = 1,000 × 2 = 2,000 thousand."
          },
          {
            "ar": "٣. قيد السنة: مدين مصروف ضمان 2,000 ودائن مخصص الضمان 2,000. لا أثر نقدي عند الاعتراف.",
            "en": "3. Entry: Dr warranty expense 2,000 Cr warranty provision 2,000. No cash flow on recognition."
          },
          {
            "ar": "٤. عند تنفيذ إصلاح يخص الالتزام: مدين المخصص ودائن النقد/الدائن؛ يراجع المخصص كل تاريخ تقرير.",
            "en": "4. When qualifying repairs occur: Dr provision Cr cash/payable; reassess provision at each reporting date."
          }
        ],
        "explain": [
          {
            "ar": "شروط المخصص الثلاثة: التزام حالي قانوني أو ضمني من حدث سابق، تدفق محتمل بدرجة مرجحة، وتقدير موثوق (IAS 37:14). احتمال الالتزامات المتشابهة يقاس للمجموعة وليس لكل حالة على حدة (24).",
            "en": "Three provision criteria: a present legal or constructive obligation from a past event, probable outflow and reliable estimate (IAS 37:14). Assess a population of similar obligations collectively (24)."
          },
          {
            "ar": "القيمة المتوقعة مناسبة لمجموعة التزامات كبيرة (IAS 37:36–39). لا يؤجل الاعتراف إلى وقوع ضرر فعلي لكل مضخة. الضمان هنا ضمان جودة وليس خدمة منفصلة.",
            "en": "Expected value suits a large population (IAS 37:36–39). Recognition is not delayed until individual failure. This is an assurance warranty, not a separate service."
          },
          {
            "ar": "الإفصاح: رصيد أول وآخر الفترة والإضافات والمبالغ المستخدمة والمبالغ المعكوسة، طبيعة الالتزام والتوقيت المتوقع والمخاطر والافتراضات ذات الأثر (IAS 37:84–85).",
            "en": "Disclose opening and closing balances, additions, usage and reversals, obligation nature, expected timing and important uncertainties/assumptions (IAS 37:84–85)."
          }
        ],
        "marking": [
          {
            "id": "q3a-1",
            "marks": 2,
            "text": {
              "ar": "شروط الاعتراف وتطبيقها",
              "en": "Recognition criteria and application"
            }
          },
          {
            "id": "q3a-2",
            "marks": 2,
            "text": {
              "ar": "القيمة المرجحة 2,000",
              "en": "Expected value 2,000"
            }
          },
          {
            "id": "q3a-3",
            "marks": 1,
            "text": {
              "ar": "القيد والمراجعة",
              "en": "Entry and reassessment"
            }
          },
          {
            "id": "q3a-4",
            "marks": 2,
            "text": {
              "ar": "الإفصاحات",
              "en": "Disclosures"
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تستخدم 75% من إجمالي المبيعات ولا تنتظر الإخفاق الفعلي.",
            "en": "Do not use an arbitrary sales percentage or wait for actual failures."
          }
        ]
      },
      {
        "partId": "q3b",
        "show": [
          {
            "ar": "١. إثبات مخصص 900: مدين مصروف التقاضي ودائن المخصص.",
            "en": "1. Recognise provision 900: Dr litigation expense Cr provision."
          },
          {
            "ar": "٢. إثبات أصل تعويض مستقل 300: مدين أصل تعويض ودائن دخل تعويض 300.",
            "en": "2. Recognise separate reimbursement asset 300: Dr reimbursement asset Cr reimbursement income 300."
          },
          {
            "ar": "٣. في المركز المالي يعرض أصل 300 والتزام 900 منفصلين. يجوز عرض مصروف صاف قدره 600 في الربح أو الخسارة.",
            "en": "3. Present separate asset 300 and liability 900 in the SOFP. Net expense 600 may be presented in profit or loss."
          }
        ],
        "explain": [
          {
            "ar": "75% تدفق مرجح مع التزام حالي؛ 900 أفضل تقدير مقدم من المحامي وليس حاصل ضربه في 75% (IAS 37:14،36–40)، لأن المسألة التزام منفرد وقد أخذ التقدير جميع النتائج في الحسبان.",
            "en": "75% is a probable outflow with present obligation; 900 is counsel's best estimate, not multiplied by 75% (IAS 37:14,36–40), because this is a single obligation and the supplied estimate considers outcomes."
          },
          {
            "ar": "التعويض (reimbursement) يعترف به فقط عند التأكد شبه التام من استلامه إذا تم تسوية الالتزام، وبحد لا يتجاوز المخصص (IAS 37:53–54).",
            "en": "Reimbursement is recognised only when virtually certain if the obligation is settled, and capped at the provision (IAS 37:53–54)."
          },
          {
            "ar": "يفصح عن طبيعة الدعوى وعدم التأكد وتوقيت التسوية والتعويض المتوقع ومبلغ الأصل المثبت (IAS 37:85).",
            "en": "Disclose claim nature, uncertainties, timing and expected reimbursement including recognised asset (IAS 37:85)."
          }
        ],
        "marking": [
          {
            "id": "q3b-1",
            "marks": 2,
            "text": {
              "ar": "تطبيق الشروط والمبلغ 900",
              "en": "Recognition and 900"
            }
          },
          {
            "id": "q3b-2",
            "marks": 2,
            "text": {
              "ar": "أصل التعويض 300 وشروطه",
              "en": "Reimbursement asset 300 and criteria"
            }
          },
          {
            "id": "q3b-3",
            "marks": 1,
            "text": {
              "ar": "عرض المركز والربح منفصلاً/صافياً",
              "en": "Gross SOFP and optional net P&L"
            }
          },
          {
            "id": "q3b-4",
            "marks": 1,
            "text": {
              "ar": "الإفصاح",
              "en": "Disclosure"
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تقاص أصل التعويض مع المخصص في المركز المالي.",
            "en": "Do not offset reimbursement asset against provision in SOFP."
          }
        ]
      },
      {
        "partId": "q3c",
        "show": [
          {
            "ar": "١. تكلفة الوفاء = 950 + 200 = 1,150؛ الخسارة الصافية إذا نفذ العقد = 150.",
            "en": "1. Fulfilment cost = 950 + 200 = 1,150; net loss on fulfilment = 150."
          },
          {
            "ar": "٢. تكلفة الخروج 120؛ الأقل من 150 و120 = 120. مدين مصروف عقد مرهق 120، دائن مخصص 120.",
            "en": "2. Exit cost 120; lower of 150 and 120 = 120. Dr onerous contract expense 120 Cr provision 120."
          }
        ],
        "explain": [
          {
            "ar": "العقد مرهق (onerous contract) عندما تتجاوز التكاليف التي لا يمكن تجنبها المنافع المتوقع تحصيلها. تقاس التكلفة التي لا يمكن تجنبها بالأقل من صافي تكلفة الوفاء والتعويض أو غرامة الخروج (IAS 37:66،68).",
            "en": "A contract is onerous when unavoidable costs exceed expected benefits. Unavoidable cost is the lower of net fulfilment cost and exit compensation/penalties (IAS 37:66,68)."
          },
          {
            "ar": "تكلفة الوفاء تشمل التكاليف الإضافية وتخصيص التكاليف الأخرى المتعلقة مباشرة بالعقد (68A). إذا وجدت أصول مخصصة لتنفيذ العقد يثبت اضمحلالها أولاً قبل المخصص؛ هنا لا يوجد اضمحلال مطلوب (69).",
            "en": "Fulfilment cost includes incremental costs and allocated other directly related costs (68A). Recognise impairment of assets used in fulfilling the contract before recognising a separate provision; none is needed here (69)."
          }
        ],
        "marking": [
          {
            "id": "q3c-1",
            "marks": 1,
            "text": {
              "ar": "تعريف العقد المرهق",
              "en": "Onerous contract principle"
            }
          },
          {
            "id": "q3c-2",
            "marks": 2,
            "text": {
              "ar": "تكلفة الوفاء 1,150 وصافي الخسارة 150",
              "en": "Fulfilment cost 1,150 and net loss 150"
            }
          },
          {
            "id": "q3c-3",
            "marks": 1,
            "text": {
              "ar": "الأقل 120 والقيد",
              "en": "Lower amount 120 and entry"
            }
          },
          {
            "id": "q3c-4",
            "marks": 1,
            "text": {
              "ar": "معالجة اضمحلال الأصول أولاً",
              "en": "Impair related assets first"
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تستبعد التكاليف المباشرة المخصصة، ولا تستخدم 1,150 كمخصص.",
            "en": "Do not exclude allocated direct costs or provision 1,150."
          }
        ]
      },
      {
        "partId": "q3d",
        "show": [
          {
            "ar": "١. مطالبة المورد CU400: أصل محتمل فقط؛ لا أصل أو إيراد، إفصاح لأن التدفق مرجح لكنه غير مؤكد شبه تماماً.",
            "en": "1. Supplier claim CU400: contingent asset only; no asset/income, disclose because inflow is probable but not virtually certain."
          },
          {
            "ar": "٢. الدعوى الأخرى CU180: التزام محتمل، لا مخصص؛ إفصاح بالطبيعة والتقدير وعدم التأكد لأن احتمال التدفق ليس بعيداً.",
            "en": "2. Other claim CU180: contingent liability, no provision; disclose nature, estimate and uncertainty because outflow is not remote."
          },
          {
            "ar": "٣. الترميم: القيمة الحالية 1,210 ÷ 1.10² = 1,000؛ مدين مصروف ترميم ودائن مخصص 1,000 بتاريخ 31 ديسمبر 20X7.",
            "en": "3. Restoration present value = 1,210 ÷ 1.10² = 1,000; Dr restoration expense Cr provision 1,000 at 31 December 20X7."
          },
          {
            "ar": "٤. في 20X8 فك الخصم 1,000 × 10% = 100؛ مدين تكلفة تمويل ودائن المخصص 100. الرصيد 1,100؛ في السنة التالية 110 ليصل 1,210 عند التسوية.",
            "en": "4. In 20X8 unwind 1,000 × 10% = 100; Dr financing cost Cr provision 100. Closing 1,100; next year 110 reaches 1,210 on settlement."
          }
        ],
        "explain": [
          {
            "ar": "الأصل المحتمل (contingent asset) لا يعترف به إلا عند التأكد شبه التام؛ يفصح إذا رجح التدفق (IAS 37:31–35،89). الالتزام المحتمل يفصح ما لم يكن احتمال التدفق بعيداً (27–30،86).",
            "en": "Contingent asset is not recognised until inflow is virtually certain; disclose when probable (IAS 37:31–35,89). Disclose a contingent liability unless outflow is remote (27–30,86)."
          },
          {
            "ar": "إذا كان أثر الزمن هاماً يستخدم مخصص بالقيمة الحالية بمعدل قبل الضريبة بدون ازدواج المخاطر، وتثبت زيادة مرور الزمن كتكلفة اقتراض (IAS 37:45–47،60) في الربح أو الخسارة هنا فلا أصل مؤهل.",
            "en": "Where time value is material, use present value with pre-tax rate and no double-counting risk; passage-of-time increase is recognised as borrowing cost (IAS 37:45–47,60), in profit or loss here because no qualifying asset."
          },
          {
            "ar": "يفصح عن حركة المخصص بما فيها فك الخصم وتوقيت ومخاطر الترميم (IAS 37:84–85).",
            "en": "Disclose provision reconciliation including unwinding, and restoration timing and risks (IAS 37:84–85)."
          }
        ],
        "marking": [
          {
            "id": "q3d-1",
            "marks": 2,
            "text": {
              "ar": "الأصل المحتمل والحكم والإفصاح",
              "en": "Contingent asset and disclosure"
            }
          },
          {
            "id": "q3d-2",
            "marks": 2,
            "text": {
              "ar": "الالتزام المحتمل والحكم والإفصاح",
              "en": "Contingent liability and disclosure"
            }
          },
          {
            "id": "q3d-3",
            "marks": 2,
            "text": {
              "ar": "القيمة الحالية 1,000 والقيد",
              "en": "Present value 1,000 and entry"
            }
          },
          {
            "id": "q3d-4",
            "marks": 1,
            "text": {
              "ar": "فك الخصم 100 والرصيد والإفصاح",
              "en": "Unwinding 100, balance and disclosure"
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تعترف بمكسب لمجرد أنه مرجح، ولا تسجل 1,210 من البداية.",
            "en": "Do not recognise a gain merely because it is probable or book undiscounted 1,210 initially."
          }
        ]
      }
    ],
    "links": [
      {
        "standard": "IAS 37",
        "href": "/library/standards/ias-37",
        "title": {
          "ar": "المخصصات والالتزامات والأصول المحتملة",
          "en": "Provisions and contingencies"
        }
      },
      {
        "standard": "Glossary",
        "href": "/library/glossary",
        "title": {
          "ar": "فهرس المصطلحات المحاسبية",
          "en": "Terminology index"
        }
      }
    ]
  },
  {
    "questionId": "q4",
    "parts": [
      {
        "partId": "q4a",
        "show": [
          {
            "ar": "١. الترتيب الأول عملية مشتركة: الحقوق والالتزامات مباشرة، وليس حقاً في صافي الأصول فقط.",
            "en": "1. First arrangement is a joint operation: direct rights and obligations, not merely rights to net assets."
          },
          {
            "ar": "٢. الآلات = 80 المملوك مباشرة + 500 × 40% = 280؛ التزامات مشتركة 200 × 40% = 80؛ إيراد 300 × 40% = 120؛ مصروف = 25 + 180 × 40% = 97؛ الصافي 23.",
            "en": "2. Machinery = 80 own + 500 × 40% = 280; joint liabilities 200 × 40% = 80; revenue 300 × 40% = 120; expenses = 25 + 180 × 40% = 97; net 23."
          },
          {
            "ar": "٣. الترتيب الثاني مشروع مشترك (joint venture): استثمار أولي 240، حصة الربح 100 × 30% = 30؛ توزيعات 20 × 30% = 6؛ رصيد الاستثمار 264.",
            "en": "3. Second arrangement is a joint venture: initial investment 240, profit share 100 × 30% = 30; dividends 20 × 30% = 6; closing investment 264."
          }
        ],
        "explain": [
          {
            "ar": "السيطرة المشتركة تقتضي موافقة بالإجماع على الأنشطة ذات الصلة. يحدد التصنيف وفق الحقوق والالتزامات لا وفق النسبة وحدها (IFRS 11:7،14–19).",
            "en": "Joint control requires unanimous consent on relevant activities. Classify using rights and obligations, not ownership percentages alone (IFRS 11:7,14–19)."
          },
          {
            "ar": "العملية المشتركة تظهر الأصول والالتزامات والإيرادات والمصروفات الخاصة والمشتركة حسب حقوق والتزامات المشغل (IFRS 11:20–21).",
            "en": "A joint operator recognises its own and its share of joint assets, liabilities, revenue and expenses according to its rights and obligations (IFRS 11:20–21)."
          },
          {
            "ar": "المشروع المشترك له حق في صافي الأصول؛ يستخدم طريقة حقوق الملكية (IFRS 11:24؛ IAS 28:10). التوزيع النقدي يخفض الاستثمار ولا يكرر الربح.",
            "en": "A joint venture gives rights to net assets; use the equity method (IFRS 11:24; IAS 28:10). Dividends reduce the investment rather than duplicate profit."
          }
        ],
        "marking": [
          {
            "id": "q4a-1",
            "marks": 2,
            "text": {
              "ar": "السيطرة والتصنيف الأول",
              "en": "Joint control and first classification"
            }
          },
          {
            "id": "q4a-2",
            "marks": 3,
            "text": {
              "ar": "الأصول والالتزامات والإيرادات والمصروفات",
              "en": "Assets, liabilities, revenue and expenses"
            }
          },
          {
            "id": "q4a-3",
            "marks": 1,
            "text": {
              "ar": "تصنيف المشروع المشترك",
              "en": "Joint venture classification"
            }
          },
          {
            "id": "q4a-4",
            "marks": 2,
            "text": {
              "ar": "طريقة حقوق الملكية والرصيد 264",
              "en": "Equity method and 264 closing balance"
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تستخدم التوحيد النسبي للمشروع المشترك ولا تسجل توزيعاته كربح إضافي.",
            "en": "Do not proportionately consolidate a joint venture or recognise dividends as additional profit."
          }
        ]
      },
      {
        "partId": "q4b",
        "show": [
          {
            "ar": "١. بسط EPS الأساسي = 1,800 − 100 = 1,700 ألف.",
            "en": "1. Basic EPS numerator = 1,800 − 100 = 1,700 thousand."
          },
          {
            "ar": "٢. المتوسط المرجح للأسهم = 800 × 6/12 + 1,000 × 6/12 = 900 ألف. EPS الأساسي = 1,700 ÷ 900 = 1.889 وحدة نقدية.",
            "en": "2. Weighted-average shares = 800 × 6/12 + 1,000 × 6/12 = 900 thousand. Basic EPS = 1,700 ÷ 900 = CU1.889."
          },
          {
            "ar": "٣. الفائدة بعد الضريبة = 60 × (1 − 25%) = 45؛ الزيادة في الأسهم 100 ألف لسنة كاملة. معدل الزيادة = 45 ÷ 100 = 0.45 أقل من الأساسي 1.889، فهي مخففة.",
            "en": "3. After-tax interest = 60 × (1 − 25%) = 45; 100 thousand incremental shares for full year. Incremental EPS = 45 ÷ 100 = CU0.45, below basic EPS 1.889, so dilutive."
          },
          {
            "ar": "٤. EPS المخفض = (1,700 + 45) ÷ (900 + 100) = 1.745 وحدة نقدية. يعرض الرقمان دون دمج.",
            "en": "4. Diluted EPS = (1,700 + 45) ÷ (900 + 100) = CU1.745. Present both figures separately."
          }
        ],
        "explain": [
          {
            "ar": "يخصم استحقاق الأسهم الممتازة التراكمية سواء أعلن التوزيع أم لا (IAS 33:12–14). المتوسط المرجح يراعي المدة الفعلية للأسهم القائمة؛ لا تعديل بأثر رجعي لإصدار بالسعر السوقي (19–21).",
            "en": "Deduct the cumulative preference entitlement whether declared or not (IAS 33:12–14). Weight shares for actual time outstanding; no retrospective adjustment for full-market-price issue (19–21)."
          },
          {
            "ar": "يفترض تحويل السند من بداية السنة عند حساب الربحية المخفضة وتضاف الفائدة بعد الضريبة إلى الربح (IAS 33:31–36). تستبعد الأدوات المضادة للتخفيف (41–44)؛ هنا يخفض التحويل الربحية.",
            "en": "Assume conversion from start of period for diluted EPS, adding after-tax interest (IAS 33:31–36). Exclude antidilutive instruments (41–44); conversion decreases EPS here."
          },
          {
            "ar": "يعرض الأساسي والمخفض لأرباح العمليات المستمرة وللربح المنسوب للعاديين بنفس الأهمية؛ لا توجد عمليات غير مستمرة هنا، لذلك المبلغان لكل منهما متطابقان (IAS 33:66).",
            "en": "Present basic and diluted EPS for continuing operations and profit attributable to ordinary holders with equal prominence; no discontinued operation here, so both bases coincide (IAS 33:66)."
          }
        ],
        "marking": [
          {
            "id": "q4b-1",
            "marks": 2,
            "text": {
              "ar": "بسط الأساسي 1,700",
              "en": "Basic numerator 1,700"
            }
          },
          {
            "id": "q4b-2",
            "marks": 2,
            "text": {
              "ar": "الوزن 900",
              "en": "Weighted shares 900"
            }
          },
          {
            "id": "q4b-3",
            "marks": 1,
            "text": {
              "ar": "EPS الأساسي 1.889",
              "en": "Basic EPS 1.889"
            }
          },
          {
            "id": "q4b-4",
            "marks": 2,
            "text": {
              "ar": "فائدة بعد الضريبة وأسهم التحويل",
              "en": "After-tax interest and conversion shares"
            }
          },
          {
            "id": "q4b-5",
            "marks": 1,
            "text": {
              "ar": "اختبار التخفيف",
              "en": "Dilution test"
            }
          },
          {
            "id": "q4b-6",
            "marks": 1,
            "text": {
              "ar": "EPS المخفض والعرض",
              "en": "Diluted EPS and presentation"
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تستخدم عدد أسهم آخر السنة لجميع أشهرها، ولا تضف الفائدة قبل الضريبة.",
            "en": "Do not use year-end shares for the full year or add pre-tax interest."
          }
        ]
      },
      {
        "partId": "q4c",
        "show": [
          {
            "ar": "١. التشغيل: الإيراد 5,000 − تكلفة 3,000 − إداري 600 + مكسب آلة 80 = ربح تشغيلي 1,480.",
            "en": "1. Operating: revenue 5,000 − cost 3,000 − administration 600 + machinery gain 80 = operating profit 1,480."
          },
          {
            "ar": "٢. الاستثمار: فائدة الودائع 40 + حصة ربح الزميلة 90 = 130. الربح قبل التمويل وضرائب الدخل = 1,480 + 130 = 1,610.",
            "en": "2. Investing: deposit interest 40 + associate profit share 90 = 130. Profit before financing and income taxes = 1,480 + 130 = 1,610."
          },
          {
            "ar": "٣. التمويل: مصروف الفائدة 120. الربح قبل الضريبة 1,490؛ ضريبة العمليات المستمرة 300؛ ربح العمليات المستمرة 1,190.",
            "en": "3. Financing: interest expense 120. Profit before tax 1,490; continuing income tax 300; continuing profit 1,190."
          },
          {
            "ar": "٤. العمليات غير المستمرة بعد الضريبة 75؛ ربح السنة 1,190 + 75 = 1,265.",
            "en": "4. Discontinued operations after tax 75; profit for year = 1,190 + 75 = 1,265."
          }
        ],
        "explain": [
          {
            "ar": "يحدد IFRS 18 فئات التشغيل والاستثمار والتمويل وضريبة الدخل والعمليات غير المستمرة (47). المنشأة غير مالية ولا تستثمر كعمل رئيسي؛ إيرادات ومصروفات الأصول التشغيلية المستخدمة معاً، بما فيها مكسب بيع الآلة، تشغيلية (52،B48–B49).",
            "en": "IFRS 18 sets operating, investing, financing, income tax and discontinued operations categories (47). The entity neither invests nor provides financing as its main business; income/expenses from operating assets used together, including machine disposal gain, are operating (52,B48–B49)."
          },
          {
            "ar": "دخل النقد وما في حكمه وحصة ربح استثمار بطريقة حقوق الملكية يدخلان الاستثمار هنا (IFRS 18:53–54)؛ فائدة قرض رفع التمويل تدخل التمويل (59–60).",
            "en": "Income on cash and equivalents and equity-accounted investment profit are investing here (IFRS 18:53–54); interest on a financing-only loan is financing (59–60)."
          },
          {
            "ar": "الإجماليات المطلوبة هنا هي الربح التشغيلي، الربح قبل التمويل وضرائب الدخل، والربح أو الخسارة (IFRS 18:69). يبين الحل أيضاً الربح قبل الضريبة وربح العمليات المستمرة لتوضيح الانتقال، وتعرض العمليات غير المستمرة بصافي الضريبة.",
            "en": "Required totals here are operating profit, profit before financing and income taxes, and profit or loss (IFRS 18:69). The answer also shows profit before tax and continuing profit to reconcile the bridge, with discontinued result net of tax."
          }
        ],
        "marking": [
          {
            "id": "q4c-1",
            "marks": 2,
            "text": {
              "ar": "التشغيل ومكسب الآلة 1,480",
              "en": "Operating and machine gain 1,480"
            }
          },
          {
            "id": "q4c-2",
            "marks": 2,
            "text": {
              "ar": "الاستثمار والمجموع 1,610",
              "en": "Investing and subtotal 1,610"
            }
          },
          {
            "id": "q4c-3",
            "marks": 1,
            "text": {
              "ar": "التمويل 120",
              "en": "Financing 120"
            }
          },
          {
            "id": "q4c-4",
            "marks": 1,
            "text": {
              "ar": "الضريبة والعمليات غير المستمرة منفصلتين",
              "en": "Separate tax and discontinued categories"
            }
          },
          {
            "id": "q4c-5",
            "marks": 2,
            "text": {
              "ar": "الإجماليات المطلوبة وربح السنة 1,265",
              "en": "Required totals and profit 1,265"
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تصنف كل مكاسب بيع الأصول استثمارية؛ حدد طبيعة الأصل والنشاط.",
            "en": "Do not classify every disposal gain as investing; identify the asset and business activity."
          },
          {
            "ar": "لا تدرج ربح العمليات غير المستمرة في التشغيل.",
            "en": "Do not include discontinued profit in operating profit."
          }
        ],
        "tables": [
          {
            "title": {
              "ar": "قائمة الربح أو الخسارة",
              "en": "Statement of profit or loss"
            },
            "headers": [
              {
                "ar": "البند",
                "en": "Item"
              },
              {
                "ar": "القيمة بالألف",
                "en": "Amount CU'000"
              }
            ],
            "rows": [
              [
                {
                  "ar": "إيراد",
                  "en": "Revenue"
                },
                {
                  "ar": "5,000",
                  "en": "5,000"
                }
              ],
              [
                {
                  "ar": "تكلفة المبيعات",
                  "en": "Cost of sales"
                },
                {
                  "ar": "(3,000)",
                  "en": "(3,000)"
                }
              ],
              [
                {
                  "ar": "إداري",
                  "en": "Administration"
                },
                {
                  "ar": "(600)",
                  "en": "(600)"
                }
              ],
              [
                {
                  "ar": "مكسب بيع آلة",
                  "en": "Machinery disposal gain"
                },
                {
                  "ar": "80",
                  "en": "80"
                }
              ],
              [
                {
                  "ar": "الربح التشغيلي",
                  "en": "Operating profit"
                },
                {
                  "ar": "1,480",
                  "en": "1,480"
                }
              ],
              [
                {
                  "ar": "فائدة الودائع",
                  "en": "Deposit interest"
                },
                {
                  "ar": "40",
                  "en": "40"
                }
              ],
              [
                {
                  "ar": "حصة ربح الشركة الزميلة",
                  "en": "Share of associate profit"
                },
                {
                  "ar": "90",
                  "en": "90"
                }
              ],
              [
                {
                  "ar": "الربح قبل التمويل وضرائب الدخل",
                  "en": "Profit before financing and income taxes"
                },
                {
                  "ar": "1,610",
                  "en": "1,610"
                }
              ],
              [
                {
                  "ar": "فائدة التمويل",
                  "en": "Financing interest"
                },
                {
                  "ar": "(120)",
                  "en": "(120)"
                }
              ],
              [
                {
                  "ar": "الربح قبل الضريبة",
                  "en": "Profit before tax"
                },
                {
                  "ar": "1,490",
                  "en": "1,490"
                }
              ],
              [
                {
                  "ar": "ضريبة دخل العمليات المستمرة",
                  "en": "Continuing income tax"
                },
                {
                  "ar": "(300)",
                  "en": "(300)"
                }
              ],
              [
                {
                  "ar": "ربح العمليات المستمرة",
                  "en": "Continuing profit"
                },
                {
                  "ar": "1,190",
                  "en": "1,190"
                }
              ],
              [
                {
                  "ar": "ربح العمليات غير المستمرة بعد الضريبة",
                  "en": "Discontinued profit after tax"
                },
                {
                  "ar": "75",
                  "en": "75"
                }
              ],
              [
                {
                  "ar": "ربح السنة",
                  "en": "Profit or loss"
                },
                {
                  "ar": "1,265",
                  "en": "1,265"
                }
              ]
            ]
          }
        ]
      }
    ],
    "links": [
      {
        "standard": "IFRS 11",
        "href": "/library/standards/ifrs-11",
        "title": {
          "ar": "الترتيبات المشتركة",
          "en": "Joint arrangements"
        }
      },
      {
        "standard": "IAS 28",
        "href": "/library/standards/ias-28",
        "title": {
          "ar": "الاستثمارات في المنشآت الزميلة والمشروعات المشتركة",
          "en": "Associates and joint ventures"
        }
      },
      {
        "standard": "IAS 33",
        "href": "/library/standards/ias-33",
        "title": {
          "ar": "ربحية السهم",
          "en": "Earnings per share"
        }
      },
      {
        "standard": "IFRS 18",
        "href": "/library/standards/ifrs-18",
        "title": {
          "ar": "عرض القوائم المالية والإفصاح فيها",
          "en": "Presentation and disclosure"
        }
      },
      {
        "standard": "Glossary",
        "href": "/library/glossary",
        "title": {
          "ar": "فهرس المصطلحات المحاسبية",
          "en": "Terminology index"
        }
      }
    ]
  }
];
