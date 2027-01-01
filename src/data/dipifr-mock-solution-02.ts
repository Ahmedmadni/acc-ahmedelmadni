import type { MockQuestionSolution } from "../lib/dipifr-mock-types";

/** Original worked answer and self-marking rubric, loaded after submission. */
export const paper02Solutions: MockQuestionSolution[] = [
  {
    "questionId": "q1",
    "parts": [
      {
        "partId": "q1a",
        "show": [
          {
            "ar": "1. مدة السيطرة 9 أشهر من 1 أبريل؛ اجمع 100% من إيرادات ومصروفات Bracken بعد الاستحواذ واضرب البنود المنتظمة في 9/12.",
            "en": "1. Control lasted nine months from 1 April; consolidate 100% of post-acquisition Bracken results, multiplying even flows by 9/12."
          },
          {
            "ar": "2. الإيراد 12,800 × 9/12 = 9,600؛ تكلفة المبيعات 8,000 × 9/12 = 6,000؛ المصروفات التشغيلية 1,600 × 9/12 = 1,200؛ التمويل 240 × 9/12 = 180؛ الضريبة 740 × 9/12 = 555. ربح البيع الداخلي للأصل 240 وقع في 31 ديسمبر فيدخل بالكامل قبل الإلغاء.",
            "en": "2. Revenue 12,800 × 9/12 = 9,600; cost of sales 8,000 × 9/12 = 6,000; operating expenses 1,600 × 9/12 = 1,200; finance 240 × 9/12 = 180; tax 740 × 9/12 = 555. Internal plant gain 240 occurred on 31 December and is included in full before elimination."
          },
          {
            "ar": "3. ربح التابعة بعد الاستحواذ قبل التعديلات = 9,600 − 6,000 − 1,200 + 240 − 180 − 555 = 1,905.",
            "en": "3. Subsidiary post-acquisition profit before adjustments = 9,600 − 6,000 − 1,200 + 240 − 180 − 555 = 1,905."
          },
          {
            "ar": "4. إهلاك فرق القيمة العادلة = 800 ÷ 5 × 9/12 = 120؛ زيادة تكلفة مبيعات المجموعة 120.",
            "en": "4. Additional fair-value depreciation = 800 ÷ 5 × 9/12 = 120; add 120 to group cost of sales."
          },
          {
            "ar": "5. إلغاء البيع الداخلي 900 من الإيراد والتكلفة؛ الربح على التكلفة = 900 × 20/120 = 150، نصفه غير محقق 75؛ زد تكلفة المبيعات 75. لأن البائع الأم فالربح غير المحقق يخصها.",
            "en": "5. Eliminate internal sales of 900 from revenue and cost; mark-up profit = 900 × 20/120 = 150, of which half, 75, is unrealised; add 75 to cost of sales. The parent was seller, so it bears this adjustment."
          },
          {
            "ar": "6. ربح نقل الأصل = 960 − 720 = 240؛ ألغِ الربح التشغيلي للتابعة بالكامل. لا إهلاك إضافي بين النقل وتاريخ التقرير.",
            "en": "6. Plant transfer gain = 960 − 720 = 240; eliminate the subsidiary's entire operating gain. No excess depreciation elapsed."
          },
          {
            "ar": "7. الربح المعدل للتابعة = 1,905 − 120 − 240 = 1,545؛ حصة غير المسيطرين = 25% × 1,545 = 386.25.",
            "en": "7. Adjusted subsidiary profit = 1,905 − 120 − 240 = 1,545; NCI share = 25% × 1,545 = 386.25."
          },
          {
            "ar": "8. حصة المجموعة من ربح الزميلة = 30% × 1,000 = 300 في فئة الاستثمار؛ يُلغى دخل توزيعات 120، لأنها تخفض قيمة الاستثمار وفق طريقة حقوق الملكية.",
            "en": "8. Group share of associate profit = 30% × 1,000 = 300 in investing category; remove dividend income 120, because equity accounting reduces the investment for distributions."
          },
          {
            "ar": "9. إيراد المجموعة = 24,000 + 9,600 − 900 = 32,700. تكلفة المبيعات = 15,000 + 6,000 − 900 + 75 + 120 = 20,295. مجمل الربح 12,405؛ المصروفات التشغيلية 2,700 + 1,200 = 3,900؛ الربح التشغيلي 8,505.",
            "en": "9. Group revenue = 24,000 + 9,600 − 900 = 32,700. Cost of sales = 15,000 + 6,000 − 900 + 75 + 120 = 20,295. Gross profit 12,405; operating expenses 2,700 + 1,200 = 3,900; operating profit 8,505."
          },
          {
            "ar": "10. الربح قبل التمويل وضريبة الدخل = 8,505 + 300 = 8,805؛ التمويل 580؛ الربح قبل الضريبة 8,225؛ الضريبة 2,055؛ الربح 6,170.",
            "en": "10. Profit before financing and income taxes = 8,505 + 300 = 8,805; financing 580; profit before tax 8,225; tax 2,055; profit 6,170."
          },
          {
            "ar": "11. حصة مالكي الأم = 6,170 − 386.25 = 5,783.75. تحقق مستقل: 4,520 + 1,905 − 120 − 240 − 75 − 120 + 300 = 6,170؛ والحصتان مجموعهما 6,170.",
            "en": "11. Owners of parent = 6,170 − 386.25 = 5,783.75. Independent reconciliation: 4,520 + 1,905 − 120 − 240 − 75 − 120 + 300 = 6,170; attributed profit also totals 6,170."
          }
        ],
        "explain": [
          {
            "ar": "وفق IFRS 10:20 وB88، يبدأ التجميع من تاريخ الحصول على السيطرة. لا تُوزع البنود الخاصة زمنياً إذا كان تاريخ حدوثها معروفاً.",
            "en": "Under IFRS 10:20 and B88 consolidation begins at control. Do not time-apportion specific transactions with known dates."
          },
          {
            "ar": "IFRS 3:18 وIAS 16:50–55: تعديل القيمة العادلة عند الاستحواذ يؤثر على الإهلاك اللاحق. IFRS 10:B86(c) يلغي الإيراد والتكلفة والربح غير المحقق الداخلي؛ تخفيض ربح التابعة في بيع الأصل يؤثر في حصة غير المسيطرين (B94).",
            "en": "IFRS 3:18 and IAS 16:50–55: acquisition fair value affects subsequent depreciation. IFRS 10:B86(c) eliminates internal income, cost and unrealised profit; the subsidiary's asset-sale gain adjustment affects NCI (B94)."
          },
          {
            "ar": "IAS 28:10: زيادة الاستثمار بحصة أرباح الزميلة، وخفضه بالتوزيعات؛ لا تجميع سطري للزميلة. تصنف حصة أرباحها في الاستثمار بموجب IFRS 18:53–55، ولا تُكرر التوزيعات. IFRS 18:47،69 يحدد الفئات والإجماليين المطلوبين.",
            "en": "IAS 28:10: increase the investment by share of associate profit and reduce it by distributions; do not line-consolidate the associate. IFRS 18:53–55 classifies equity-accounted results as investing; no double dividend recognition. IFRS 18:47,69 require categories and subtotals."
          }
        ],
        "marking": [
          {
            "id": "q1a-1",
            "marks": 2,
            "text": {
              "ar": "مدة التجميع وبنود الإيراد والتكلفة 9/12.",
              "en": "Consolidation period and revenue/cost at 9/12."
            }
          },
          {
            "id": "q1a-2",
            "marks": 2,
            "text": {
              "ar": "المصروفات والتمويل والضريبة النسبية.",
              "en": "Time-apportioned operating expenses, financing and tax."
            }
          },
          {
            "id": "q1a-3",
            "marks": 2,
            "text": {
              "ar": "إدراج ربح الأصل 240 كاملاً قبل إلغائه وربح التابعة 1,905.",
              "en": "Full plant gain 240 before elimination and subsidiary profit 1,905."
            }
          },
          {
            "id": "q1a-4",
            "marks": 2,
            "text": {
              "ar": "الإهلاك الإضافي 120 في تكلفة المبيعات.",
              "en": "Additional depreciation 120 in cost of sales."
            }
          },
          {
            "id": "q1a-5",
            "marks": 2,
            "text": {
              "ar": "إلغاء 900 من الإيرادات والتكلفة.",
              "en": "Eliminate 900 from sales and cost."
            }
          },
          {
            "id": "q1a-6",
            "marks": 2,
            "text": {
              "ar": "هامش التكلفة والربح غير المحقق 75.",
              "en": "Mark-up conversion and unrealised profit 75."
            }
          },
          {
            "id": "q1a-7",
            "marks": 2,
            "text": {
              "ar": "إلغاء كامل ربح الأصل 240.",
              "en": "Full elimination of plant gain 240."
            }
          },
          {
            "id": "q1a-8",
            "marks": 2,
            "text": {
              "ar": "الربح المعدل 1,545 وحصة NCI 386.25.",
              "en": "Adjusted profit 1,545 and NCI 386.25."
            }
          },
          {
            "id": "q1a-9",
            "marks": 2,
            "text": {
              "ar": "حصة الزميلة 300 وإلغاء التوزيعات 120.",
              "en": "Associate share 300 and dividend removal 120."
            }
          },
          {
            "id": "q1a-10",
            "marks": 2,
            "text": {
              "ar": "إيراد المجموعة 32,700 والتكلفة 20,295 ومجمل 12,405.",
              "en": "Group revenue 32,700, cost 20,295 and gross profit 12,405."
            }
          },
          {
            "id": "q1a-11",
            "marks": 2,
            "text": {
              "ar": "الربح التشغيلي 8,505 والربح قبل التمويل والضريبة 8,805.",
              "en": "Operating profit 8,505 and profit before financing and tax 8,805."
            }
          },
          {
            "id": "q1a-12",
            "marks": 2,
            "text": {
              "ar": "التمويل والضريبة والربح 6,170.",
              "en": "Financing, tax and profit 6,170."
            }
          },
          {
            "id": "q1a-13",
            "marks": 1,
            "text": {
              "ar": "نسبة مالكي الأم 5,783.75 واتساق الإجماليات.",
              "en": "Parent profit 5,783.75 and consistent totals."
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تجمع 75% من الإيرادات؛ اجمع 100% بعد السيطرة ثم خصص NCI.",
            "en": "Do not consolidate 75% of revenue; include 100% post-control then attribute NCI."
          },
          {
            "ar": "لا تضرب الربح الاستثنائي في 9/12؛ حدث كله بعد السيطرة.",
            "en": "Do not time-apportion the exceptional gain: it all arose post-control."
          },
          {
            "ar": "20% زيادة على التكلفة تعني 20/120 من سعر البيع، لا 20/100.",
            "en": "A 20% mark-up means 20/120 of selling price, not 20/100."
          },
          {
            "ar": "لا تخصم ربح المخزون من أرباح التابعة لأنها المشتري هنا.",
            "en": "Do not deduct inventory unrealised profit from subsidiary earnings: it is the buyer."
          },
          {
            "ar": "لا تجمع إيراد الزميلة أو تكرر التوزيعات.",
            "en": "Do not consolidate associate revenue or duplicate dividends."
          }
        ],
        "tables": [
          {
            "title": {
              "ar": "قائمة الربح أو الخسارة المجمعة — ألف وحدة",
              "en": "Consolidated statement of profit or loss — CU'000"
            },
            "headers": [
              {
                "ar": "البند",
                "en": "Line item"
              },
              {
                "ar": "القيمة",
                "en": "Amount"
              }
            ],
            "rows": [
              [
                {
                  "ar": "الإيراد",
                  "en": "Revenue"
                },
                {
                  "ar": "32,700",
                  "en": "32,700"
                }
              ],
              [
                {
                  "ar": "تكلفة المبيعات",
                  "en": "Cost of sales"
                },
                {
                  "ar": "(20,295)",
                  "en": "(20,295)"
                }
              ],
              [
                {
                  "ar": "مجمل الربح",
                  "en": "Gross profit"
                },
                {
                  "ar": "12,405",
                  "en": "12,405"
                }
              ],
              [
                {
                  "ar": "المصروفات التشغيلية",
                  "en": "Operating expenses"
                },
                {
                  "ar": "(3,900)",
                  "en": "(3,900)"
                }
              ],
              [
                {
                  "ar": "الربح التشغيلي",
                  "en": "Operating profit"
                },
                {
                  "ar": "8,505",
                  "en": "8,505"
                }
              ],
              [
                {
                  "ar": "الاستثمار: حصة أرباح الزميلة",
                  "en": "Investing: share of associate profit"
                },
                {
                  "ar": "300",
                  "en": "300"
                }
              ],
              [
                {
                  "ar": "الربح قبل التمويل وضريبة الدخل",
                  "en": "Profit before financing and income taxes"
                },
                {
                  "ar": "8,805",
                  "en": "8,805"
                }
              ],
              [
                {
                  "ar": "التمويل: تكاليف التمويل",
                  "en": "Financing: finance costs"
                },
                {
                  "ar": "(580)",
                  "en": "(580)"
                }
              ],
              [
                {
                  "ar": "الربح قبل الضريبة",
                  "en": "Profit before tax"
                },
                {
                  "ar": "8,225",
                  "en": "8,225"
                }
              ],
              [
                {
                  "ar": "ضريبة الدخل",
                  "en": "Income tax expense"
                },
                {
                  "ar": "(2,055)",
                  "en": "(2,055)"
                }
              ],
              [
                {
                  "ar": "ربح السنة",
                  "en": "Profit for the year"
                },
                {
                  "ar": "6,170",
                  "en": "6,170"
                }
              ],
              [
                {
                  "ar": "مالكو الأم",
                  "en": "Owners of the parent"
                },
                {
                  "ar": "5,783.75",
                  "en": "5,783.75"
                }
              ],
              [
                {
                  "ar": "الحصص غير المسيطرة",
                  "en": "Non-controlling interests"
                },
                {
                  "ar": "386.25",
                  "en": "386.25"
                }
              ],
              [
                {
                  "ar": "فرق التوزيع",
                  "en": "Attribution difference"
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
        "standard": "IFRS 10",
        "href": "/library/standards/ifrs-10",
        "title": {
          "ar": "القوائم المالية المجمعة",
          "en": "Consolidated statements"
        }
      },
      {
        "standard": "IFRS 3",
        "href": "/library/standards/ifrs-3",
        "title": {
          "ar": "تجميع الأعمال",
          "en": "Business combinations"
        }
      },
      {
        "standard": "IAS 28",
        "href": "/library/standards/ias-28",
        "title": {
          "ar": "الاستثمارات في الشركات الزميلة",
          "en": "Associates"
        }
      },
      {
        "standard": "IAS 16",
        "href": "/library/standards/ias-16",
        "title": {
          "ar": "العقارات والآلات والمعدات",
          "en": "PPE"
        }
      },
      {
        "standard": "IFRS 18",
        "href": "/library/standards/ifrs-18",
        "title": {
          "ar": "العرض والإفصاح",
          "en": "Presentation and disclosure"
        }
      },
      {
        "standard": "Glossary",
        "href": "/library/glossary",
        "title": {
          "ar": "فهرس المصطلحات",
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
            "ar": "1. 20X7: 100 − 5 − 7 = 88 موظفاً متوقعاً؛ تكلفة خيارات الأسهم التراكمية 88 × 500 × 6 × 1/3 ÷ 1,000 = 88.",
            "en": "1. 20X7: 100 − 5 − 7 = 88 expected employees; cumulative equity option cost 88 × 500 × 6 × 1/3 ÷ 1,000 = 88."
          },
          {
            "ar": "2. 20X8: 100 − 5 − 4 − 3 = 88؛ الرصيد التراكمي 88 × 500 × 6 × 2/3 ÷ 1,000 = 176. مصروف السنة 176 − 88 = 88؛ مدين تكلفة الموظفين 88، دائن حقوق الملكية 88.",
            "en": "2. 20X8: 100 − 5 − 4 − 3 = 88; cumulative balance 88 × 500 × 6 × 2/3 ÷ 1,000 = 176. Annual expense 176 − 88 = 88; Dr staff cost 88, Cr equity 88."
          },
          {
            "ar": "3. حقوق النقد: التزام 20X7 = 36 × 200 × 4.50 × 1/2 ÷ 1,000 = 16.2. التزام قبل التسوية 20X8 = 35 × 200 × 6.20 ÷ 1,000 = 43.4. مصروف 20X8 = 27.2.",
            "en": "3. Cash rights: 20X7 liability = 36 × 200 × 4.50 × 1/2 ÷ 1,000 = 16.2. Pre-settlement 20X8 liability = 35 × 200 × 6.20 ÷ 1,000 = 43.4. 20X8 expense = 27.2."
          },
          {
            "ar": "4. الدفع = 15 × 200 × 6.20 ÷ 1,000 = 18.6؛ الالتزام المتبقي = 43.4 − 18.6 = 24.8 (20 موظفاً). مدين المصروف 27.2، دائن الالتزام 27.2؛ مدين الالتزام 18.6، دائن النقدية 18.6.",
            "en": "4. Payment = 15 × 200 × 6.20 ÷ 1,000 = 18.6; closing liability = 43.4 − 18.6 = 24.8 (20 employees). Dr expense 27.2, Cr liability 27.2; Dr liability 18.6, Cr cash 18.6."
          },
          {
            "ar": "5. إجمالي مصروف الجوائز لعام 20X8 = 88 + 27.2 = 115.2؛ حقوق الملكية التراكمية 176، الالتزام 24.8.",
            "en": "5. Total 20X8 award expense = 88 + 27.2 = 115.2; cumulative equity 176 and liability 24.8."
          }
        ],
        "explain": [
          {
            "ar": "جوائز التسوية بحقوق الملكية تُقاس بالقيمة العادلة في تاريخ المنح للموظفين، مع تحديث عدد المستوفين لشرط الخدمة غير السوقي، وتوزع على فترة الاستحقاق (IFRS 2:10–15،19–20). سعر 9 الحالي لا يحل محل سعر المنح 6.",
            "en": "Employee equity-settled awards use grant-date fair value, revise expected non-market service vesting and recognise over vesting (IFRS 2:10–15,19–20). The current 9 does not replace grant-date 6."
          },
          {
            "ar": "جوائز النقد التزام يقاس بالقيمة العادلة في كل تاريخ تقرير وعند السداد، ويظهر التغير في الربح أو الخسارة (IFRS 2:30–33). السداد يخفض الالتزام، لا مصروفاً جديداً.",
            "en": "Cash awards are liabilities remeasured at reporting dates and settlement, with changes in profit or loss (IFRS 2:30–33). Payment reduces the liability, not a second expense."
          }
        ],
        "marking": [
          {
            "id": "q2a-1",
            "marks": 2,
            "text": {
              "ar": "قاعدة قياس حقوق الملكية وشرط الخدمة.",
              "en": "Equity measurement and service condition."
            }
          },
          {
            "id": "q2a-2",
            "marks": 2,
            "text": {
              "ar": "رصيد 88 و176 ومصروف 88.",
              "en": "Balances 88 and 176 and expense 88."
            }
          },
          {
            "id": "q2a-3",
            "marks": 2,
            "text": {
              "ar": "قاعدة إعادة قياس النقد والتزام 16.2.",
              "en": "Cash remeasurement rule and opening 16.2."
            }
          },
          {
            "id": "q2a-4",
            "marks": 2,
            "text": {
              "ar": "التزام 43.4 ومصروف 27.2.",
              "en": "Liability 43.4 and expense 27.2."
            }
          },
          {
            "id": "q2a-5",
            "marks": 2,
            "text": {
              "ar": "دفع 18.6 ورصيد 24.8 والقيود.",
              "en": "Payment 18.6, closing 24.8 and entries."
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تستخدم 9 لجوائز الأسهم أو 4.50 كقيمة ثابتة لحقوق النقد.",
            "en": "Do not use 9 for equity awards or freeze cash rights at 4.50."
          },
          {
            "ar": "اقسم قيم الحقوق على 1,000 لأن القوائم بالألف.",
            "en": "Divide rights values by 1,000 because the accounts are in thousands."
          }
        ]
      },
      {
        "partId": "q2b",
        "show": [
          {
            "ar": "1. مصروف البحث 180 والتطوير السابق لاستيفاء شروط الاعتراف 120؛ لا إعادة رسملة لاحقة.",
            "en": "1. Expense research 180 and pre-criteria development 120; no subsequent reinstatement."
          },
          {
            "ar": "2. رسملة 360 من 1 أبريل لأن الشروط الستة مثبتة: الجدوى الفنية، نية الإكمال، القدرة على الاستخدام، المنافع المحتملة، الموارد، القياس الموثوق.",
            "en": "2. Capitalise 360 from 1 April because all six criteria are established: technical feasibility, intention to complete, ability to use, probable benefits, resources and reliable measurement."
          },
          {
            "ar": "3. مصروف الإعلانات 75 والتدريب 45. الإطفاء من 1 أكتوبر = 360 ÷ 3 × 3/12 = 30.",
            "en": "3. Expense publicity 75 and training 45. Amortisation from 1 October = 360 ÷ 3 × 3/12 = 30."
          },
          {
            "ar": "4. الأصل الختامي 330؛ إجمالي مصروف 180 + 120 + 75 + 45 + 30 = 450. المسودة 780: مدين مصاريف البحث والتطوير والتسويق والتدريب 420، دائن الأصل 420؛ مدين مصروف إطفاء 30، دائن مجمع إطفاء 30.",
            "en": "4. Closing asset 330; total expense 180 + 120 + 75 + 45 + 30 = 450. Draft 780: Dr research/development/publicity/training expenses 420, Cr asset 420; Dr amortisation 30, Cr accumulated amortisation 30."
          }
        ],
        "explain": [
          {
            "ar": "IAS 38:54،57،65،71: مصروف البحث، ورسملة التطوير بعد تحقق جميع الشروط فقط؛ لا يُعاد إثبات المبالغ السابقة.",
            "en": "IAS 38:54,57,65,71: expense research, capitalise development only from satisfaction of all conditions; prior expenditure is not reinstated."
          },
          {
            "ar": "IAS 38:69 و97: التدريب والترويج مصروفات، والإطفاء يبدأ عندما يكون الأصل متاحاً للاستخدام المقصود.",
            "en": "IAS 38:69 and 97: training and promotion are expenses, amortisation starts when available for intended use."
          }
        ],
        "marking": [
          {
            "id": "q2b-1",
            "marks": 2,
            "text": {
              "ar": "معالجة البحث والتطوير المبكر 300.",
              "en": "Treatment of research and early development 300."
            }
          },
          {
            "id": "q2b-2",
            "marks": 3,
            "text": {
              "ar": "تطبيق الشروط الستة وتاريخ الرسملة.",
              "en": "Apply six criteria and capitalisation date."
            }
          },
          {
            "id": "q2b-3",
            "marks": 1,
            "text": {
              "ar": "رسملة 360 دون إعلانات أو تدريب.",
              "en": "Capitalise 360 excluding publicity and training."
            }
          },
          {
            "id": "q2b-4",
            "marks": 2,
            "text": {
              "ar": "الإطفاء 30 ورصيد الأصل 330.",
              "en": "Amortisation 30 and carrying amount 330."
            }
          },
          {
            "id": "q2b-5",
            "marks": 2,
            "text": {
              "ar": "المصروف 450 وقيد التصحيح.",
              "en": "Expense 450 and correction entry."
            }
          }
        ],
        "traps": [
          {
            "ar": "لا ترسمل من أول المشروع لمجرد نجاحه في النهاية.",
            "en": "Do not capitalise from project inception merely because it ultimately succeeds."
          },
          {
            "ar": "الإطفاء من تاريخ الجاهزية وليس تاريخ البحث أو أول بيع.",
            "en": "Amortise from availability, not research date or first sale."
          }
        ]
      },
      {
        "partId": "q2c",
        "show": [
          {
            "ar": "1. الخطر: مصلحة مالية ذاتية للمدير بسبب المكافأة، وترهيبك وتهديد موضوعيتك بفرصة القيادة؛ النزاهة والكفاءة والعناية المهنية مهددة من الأرقام المضللة.",
            "en": "1. Threats: director's bonus creates self-interest; leadership pressure creates intimidation and threatens objectivity; misleading reporting threatens integrity and professional competence and due care."
          },
          {
            "ar": "2. اعرض التصحيحات المكتوبة مع مراجع IFRS 2 وIAS 38، ووضح أثرها على الربح للمستثمر؛ ناقش الأمر مهنياً مع المدير فوراً ولا توقع الأرقام الخاطئة.",
            "en": "2. Prepare written IFRS 2/IAS 38 adjustments and quantify the impact on investor reporting; raise them promptly with the director and do not certify incorrect figures."
          },
          {
            "ar": "3. إن استمر الضغط، ارفع الموضوع للجنة التدقيق أو الجهة المستقلة حسب سياسة المنشأة، وثق الوقائع والمراسلات واحصل على مشورة مهنية أو قانونية بسرية. اطلب تأجيل إرسال الحزمة أو تصحيحها قبل الموعد؛ إذا تعذر حل المشكلة، ارفض الارتباط بالمعلومات وفكر في الانسحاب والالتزامات القانونية المناسبة.",
            "en": "3. If pressure persists, escalate to audit committee or independent governance in line with policy, document facts and communications, and seek confidential professional/legal advice. Request delay or correction before release; if unresolved, refuse association with misleading information and consider withdrawal and applicable legal duties."
          }
        ],
        "explain": [
          {
            "ar": "إطار IESBA يقتضي تحديد التهديدات وتقييمها ومعالجتها؛ إعداد المعلومات وعرضها لا يجوز أن يتضمن تضليلاً متعمداً (القسمان 220 و270). الإفصاح الخارجي ليس تلقائياً، ويجب مراعاة السرية والقانون.",
            "en": "IESBA's conceptual framework requires identification, evaluation and addressing threats; preparation and presentation must not intentionally mislead (sections 220 and 270). External disclosure is not automatic; respect confidentiality and applicable law."
          }
        ],
        "marking": [
          {
            "id": "q2c-1",
            "marks": 1,
            "text": {
              "ar": "مصلحة ذاتية وترهيب مرتبطان بالوقائع.",
              "en": "Self-interest and intimidation linked to facts."
            }
          },
          {
            "id": "q2c-2",
            "marks": 1,
            "text": {
              "ar": "النزاهة والموضوعية والكفاءة.",
              "en": "Integrity, objectivity and competence."
            }
          },
          {
            "id": "q2c-3",
            "marks": 1,
            "text": {
              "ar": "تصحيح موثق ورفض الاعتماد المضلل.",
              "en": "Documented corrections and refusal to certify."
            }
          },
          {
            "id": "q2c-4",
            "marks": 1,
            "text": {
              "ar": "تصعيد مستقل قبل الإرسال.",
              "en": "Independent escalation before release."
            }
          },
          {
            "id": "q2c-5",
            "marks": 1,
            "text": {
              "ar": "توثيق ومشورة وانسحاب وفق الظروف.",
              "en": "Documentation, advice and withdrawal as appropriate."
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تكتف بتسمية المبادئ دون إجراء واقعي قبل موعد المستثمر.",
            "en": "Do not merely name principles without action before the investor deadline."
          },
          {
            "ar": "لا تلجأ لإفشاء المعلومات دون تقييم الواجبات والسرية.",
            "en": "Do not disclose externally without evaluating duties and confidentiality."
          }
        ]
      }
    ],
    "links": [
      {
        "standard": "IFRS 2",
        "href": "/library/standards/ifrs-2",
        "title": {
          "ar": "الدفع على أساس الأسهم",
          "en": "Share-based payment"
        }
      },
      {
        "standard": "IAS 38",
        "href": "/library/standards/ias-38",
        "title": {
          "ar": "الأصول غير الملموسة",
          "en": "Intangible assets"
        }
      },
      {
        "standard": "Glossary",
        "href": "/library/glossary",
        "title": {
          "ar": "فهرس المصطلحات",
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
            "ar": "1. 1 سبتمبر: أصل 100 × 1.20 = 120 والتزام بالمبلغ نفسه. مدين الآلة 120، دائن المورد 120.",
            "en": "1. 1 September: asset 100 × 1.20 = 120 and payable of same amount. Dr machine 120, Cr supplier 120."
          },
          {
            "ar": "2. 30 نوفمبر: تسوية 40 FC بسعر 1.25 = 50 نقداً مقابل رصيد 48؛ خسارة صرف 2. مدين المورد 48، مدين خسارة صرف 2، دائن النقدية 50.",
            "en": "2. 30 November: settle FC40 at 1.25 = cash 50 versus carrying 48; FX loss 2. Dr payable 48, Dr FX loss 2, Cr cash 50."
          },
          {
            "ar": "3. 31 ديسمبر: الالتزام المتبقي 60 × 1.35 = 81 مقابل 60 × 1.20 = 72؛ خسارة إضافية 9. مدين خسارة صرف 9، دائن المورد 9.",
            "en": "3. 31 December: remaining payable 60 × 1.35 = 81 versus 60 × 1.20 = 72; extra loss 9. Dr FX loss 9, Cr supplier 9."
          },
          {
            "ar": "4. الإهلاك 120 ÷ 5 × 4/12 = 8؛ قيمة الآلة 112؛ إجمالي خسارة الصرف 11 في الربح أو الخسارة. حركة المورد: 120 − 48 + 9 = 81.",
            "en": "4. Depreciation 120 ÷ 5 × 4/12 = 8; plant carrying amount 112; total FX loss 11 in profit or loss. Payable movement: 120 − 48 + 9 = 81."
          }
        ],
        "explain": [
          {
            "ar": "IAS 21:21–23 و28: الاعتراف الأولي بسعر الصرف الفوري؛ البنود النقدية بسعر الإقفال وتظهر فروق التسوية وإعادة الترجمة في الربح أو الخسارة، بينما الأصل غير النقدي بالتكلفة التاريخية لا يعاد ترجمته.",
            "en": "IAS 21:21–23 and 28: initial spot rate; monetary items use closing rate and settlement/retranslation differences go to profit or loss, while non-monetary historical-cost assets are not retranslated."
          },
          {
            "ar": "IAS 16:55 يبدأ الإهلاك من الجاهزية في 1 سبتمبر، وليس من سداد المورد.",
            "en": "IAS 16:55 starts depreciation when available on 1 September, not when supplier is paid."
          }
        ],
        "marking": [
          {
            "id": "q3a-1",
            "marks": 2,
            "text": {
              "ar": "قواعد الاعتراف الأولي و120.",
              "en": "Initial recognition rule and 120."
            }
          },
          {
            "id": "q3a-2",
            "marks": 2,
            "text": {
              "ar": "التسوية 50 وخسارة 2.",
              "en": "Settlement 50 and loss 2."
            }
          },
          {
            "id": "q3a-3",
            "marks": 2,
            "text": {
              "ar": "التزام 81 وخسارة 9.",
              "en": "Payable 81 and loss 9."
            }
          },
          {
            "id": "q3a-4",
            "marks": 2,
            "text": {
              "ar": "الإهلاك 8 والقيمة 112.",
              "en": "Depreciation 8 and carrying value 112."
            }
          },
          {
            "id": "q3a-5",
            "marks": 1,
            "text": {
              "ar": "إجمالي خسارة 11 وتصنيفها.",
              "en": "Total loss 11 and classification."
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تعد ترجمة تكلفة الأصل بسعر الإقفال.",
            "en": "Do not retranslate historical plant cost at closing rate."
          },
          {
            "ar": "لا تستخدم سعر الإقفال للجزء المدفوع في نوفمبر.",
            "en": "Do not use closing rate for amount paid in November."
          }
        ]
      },
      {
        "partId": "q3b",
        "show": [
          {
            "ar": "1. صافي الأصول المفتتح مترجماً 2,000 × 1.20 = 2,400 CU؛ الربح 500 × 1.30 = 650؛ التوزيعات 100 × 1.35 = 135.",
            "en": "1. Opening net assets translated 2,000 × 1.20 = CU2,400; profit 500 × 1.30 = 650; dividends 100 × 1.35 = 135."
          },
          {
            "ar": "2. صافي الأصول الختامي = 2,400 NC × 1.40 = 3,360 CU. فرق ترجمة صافي الأصول = 3,360 − (2,400 + 650 − 135) = 445.",
            "en": "2. Closing net assets = NC2,400 × 1.40 = CU3,360. Net asset translation difference = 3,360 − (2,400 + 650 − 135) = 445."
          },
          {
            "ar": "3. الشهرة: الافتتاح 300 × 1.20 = 360، الإقفال 300 × 1.40 = 420، مكسب الترجمة 60.",
            "en": "3. Goodwill: opening 300 × 1.20 = 360, closing 300 × 1.40 = 420, translation gain 60."
          },
          {
            "ar": "4. إجمالي الدخل الشامل الآخر 445 + 60 = 505؛ للأم 80% = 404؛ NCI 20% = 101. فحص: صافي الأصول والشهرة 3,360 + 420 = 3,780؛ الافتتاح 2,400 + 360 = 2,760؛ زائد 650 ناقص 135 زائد 505 = 3,780.",
            "en": "4. Total OCI 445 + 60 = 505; parent 80% = 404; NCI 20% = 101. Check: closing net assets and goodwill 3,360 + 420 = 3,780; opening 2,400 + 360 = 2,760; plus 650 less 135 plus 505 = 3,780."
          }
        ],
        "explain": [
          {
            "ar": "IAS 21:39–41: تترجم الأصول والالتزامات بسعر الإقفال؛ الإيرادات والمصروفات بأسعار تاريخ المعاملات، ويجوز المتوسط إذا كان تقريباً مناسباً. الفروق في OCI، وليست إيراداً تشغيلياً.",
            "en": "IAS 21:39–41: assets/liabilities use closing rate; income/expenses use transaction dates, and average is permissible when representative. Differences go to OCI, not operating income."
          },
          {
            "ar": "IAS 21:47 يعامل الشهرة وتعديلات القيمة العادلة كأصول والتزامات للعملية الأجنبية، لذلك تترجم بالسعر الختامي. تُنسب فروق الترجمة للحصتين طبقاً لـIAS 21:41 وIFRS 10:B94؛ التوزيعات تُترجم بتاريخها في حركة حقوق الملكية.",
            "en": "IAS 21:47 treats goodwill and fair-value adjustments as foreign-operation assets/liabilities, so use closing rate. Attribute translation differences to both interests under IAS 21:41 and IFRS 10:B94; dividends translate at their date in the equity movement."
          }
        ],
        "marking": [
          {
            "id": "q3b-1",
            "marks": 2,
            "text": {
              "ar": "سعر الإقفال والمتوسط المناسب وتاريخ التوزيع.",
              "en": "Closing and representative average rates, dividend date."
            }
          },
          {
            "id": "q3b-2",
            "marks": 2,
            "text": {
              "ar": "الأرقام 2,400 و650 و135.",
              "en": "Figures 2,400, 650 and 135."
            }
          },
          {
            "id": "q3b-3",
            "marks": 2,
            "text": {
              "ar": "صافي الأصول 3,360 والفرق 445.",
              "en": "Closing net assets 3,360 and difference 445."
            }
          },
          {
            "id": "q3b-4",
            "marks": 2,
            "text": {
              "ar": "ترجمة الشهرة 420 والفرق 60.",
              "en": "Goodwill 420 and difference 60."
            }
          },
          {
            "id": "q3b-5",
            "marks": 2,
            "text": {
              "ar": "OCI 505 والحصتان 404 و101.",
              "en": "OCI 505 and allocations 404/101."
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تترجم الشهرة بالسعر التاريخي ولا الربح بسعر الإقفال.",
            "en": "Do not translate goodwill at historical rate or profit at closing rate."
          },
          {
            "ar": "لا تعتبر 505 ربحاً أو خسارة تشغيلية؛ هو فرق ترجمة في OCI.",
            "en": "Do not treat 505 as operating profit: translation difference in OCI."
          }
        ]
      },
      {
        "partId": "q3c",
        "show": [
          {
            "ar": "1. الأسعار والأجور والمواد المقومة بـNC تشير إلى أنها العملة الرئيسية المؤثرة في بيئة Nacre الاقتصادية. التمويل وكيفية الاحتفاظ بالمتحصلات مؤشرات ثانوية؛ استقلالية النشاط تؤيد ذلك.",
            "en": "1. NC prices, wages and materials point to the currency primarily influencing Nacre's economic environment. Financing and retention of receipts are secondary indicators; autonomy supports that result."
          },
          {
            "ar": "2. عملة العرض اختيار للعرض وليست بالضرورة العملة الوظيفية. تُقاس معاملات الكيان أولاً بعملته الوظيفية ثم تترجم القوائم لعملة العرض.",
            "en": "2. Presentation currency is a reporting choice and need not be functional currency. Measure transactions in functional currency first, then translate statements to presentation currency."
          },
          {
            "ar": "3. قرض FC100 في السيناريو المستقل: 120 CU أولاً، 140 CU في الإقفال؛ مكسب صرف 20 في دفاتر الأم المنفصلة. مدين القرض 20، دائن مكسب صرف 20.",
            "en": "3. FC100 loan in independent scenario: CU120 initially, CU140 at closing; exchange gain 20 in parent's separate accounts. Dr loan 20, Cr exchange gain 20."
          },
          {
            "ar": "4. في المجموعة، ألغ أصل القرض والتزامه، لكن فرق الصرف النقدي لا يختفي تلقائياً. لأنه جزء من صافي الاستثمار، يحول المكسب 20 إلى OCI ويُراكم ضمن حقوق الملكية حتى التخلص وفق IAS 21.",
            "en": "4. In the group eliminate loan asset and liability, but monetary FX difference does not automatically disappear. As part of net investment, transfer the 20 gain to OCI, accumulated in equity until disposal under IAS 21."
          }
        ],
        "explain": [
          {
            "ar": "IAS 21:8–12 و17–19: العملة الوظيفية تستند إلى الوقائع. IAS 21:15 و32–33 و45: بند نقدي لا يتوقع تسويته في المستقبل المنظور قد يكون جزءاً من صافي الاستثمار؛ فرق الصرف في القوائم المنفصلة يذهب للربح أو الخسارة وفي المجمعة إلى OCI.",
            "en": "IAS 21:8–12 and 17–19: functional currency depends on facts. IAS 21:15,32–33,45: a monetary item not expected to settle in foreseeable future may form part of net investment; exchange difference is profit or loss in separate statements and OCI in consolidated statements."
          }
        ],
        "marking": [
          {
            "id": "q3c-1",
            "marks": 2,
            "text": {
              "ar": "مؤشرات العملة الوظيفية والفرق عن العرض.",
              "en": "Functional currency indicators and presentation distinction."
            }
          },
          {
            "id": "q3c-2",
            "marks": 2,
            "text": {
              "ar": "مكسب 20 في القوائم المنفصلة.",
              "en": "Separate gain 20."
            }
          },
          {
            "id": "q3c-3",
            "marks": 2,
            "text": {
              "ar": "شرط صافي الاستثمار وOCI وعدم الإلغاء الصامت.",
              "en": "Net investment condition, OCI and no silent elimination."
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تستنتج أن عملة العرض تحدد العملة الوظيفية.",
            "en": "Do not assume presentation currency determines functional currency."
          },
          {
            "ar": "لا تلغِ فرق صرف البند النقدي لمجرد إلغاء أصل والتزام القرض.",
            "en": "Do not cancel a monetary FX difference merely because loan asset/liability are eliminated."
          }
        ]
      }
    ],
    "links": [
      {
        "standard": "IAS 21",
        "href": "/library/standards/ias-21",
        "title": {
          "ar": "آثار التغيرات في أسعار صرف العملات الأجنبية",
          "en": "Foreign exchange"
        }
      },
      {
        "standard": "IAS 16",
        "href": "/library/standards/ias-16",
        "title": {
          "ar": "العقارات والآلات والمعدات",
          "en": "PPE"
        }
      },
      {
        "standard": "IFRS 10",
        "href": "/library/standards/ifrs-10",
        "title": {
          "ar": "القوائم المالية المجمعة",
          "en": "Consolidated statements"
        }
      },
      {
        "standard": "Glossary",
        "href": "/library/glossary",
        "title": {
          "ar": "فهرس المصطلحات",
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
            "ar": "1. تتوفر شروط القطاعات التشغيلية في A–E: نشاط يحقق إيرادات ويتكبد مصروفات، معلومات منفصلة ومراجعة دورية من متخذ القرار التشغيلي الرئيس (CODM).",
            "en": "1. A–E meet operating segment criteria: business activities generate revenue/expenses, discrete information and regular CODM review."
          },
          {
            "ar": "2. إيرادات القطاعات (خارجية + داخلية) = 500 + 260 + 100 + 90 + 50 = 1,000؛ حد 10% = 100؛ A وB وC تستوفي.",
            "en": "2. Segment revenues (external + internal) = 500 + 260 + 100 + 90 + 50 = 1,000; 10% threshold = 100; A, B and C qualify."
          },
          {
            "ar": "3. مجموع أرباح القطاعات المربحة = 65 + 30 + 8 + 7 = 110؛ القيمة المطلقة لخسائر القطاعات الخاسرة 22؛ الأكبر 110، حد 11؛ A وB وD تستوفي (خسارة D بالقيمة المطلقة).",
            "en": "3. Total profitable-segment profit = 65 + 30 + 8 + 7 = 110; absolute total loss of loss-making segments 22; greater 110 and threshold 11; A, B and D qualify (absolute loss D)."
          },
          {
            "ar": "4. مجموع الأصول 1,000؛ حد 100؛ A وB وD تستوفي. يكفي أي اختبار واحد: القطاعات المفصح عنها A وB وC وD.",
            "en": "4. Total assets 1,000; threshold 100; A, B and D qualify. Any one test suffices: report A, B, C and D."
          },
          {
            "ar": "5. الإيراد الخارجي للقطاعات الأربعة = 420 + 200 + 70 + 80 = 770؛ إجمالي الخارجي 810؛ التغطية = 770/810 = 95.06% ≥ 75%، فلا حاجة لإضافة E، ويعرض في «القطاعات الأخرى» مع وصف مصادر الإيراد.",
            "en": "5. External revenue of four segments = 420 + 200 + 70 + 80 = 770; total external 810; coverage 770/810 = 95.06% ≥75%, no need to add E; present it in other segments with description of revenue sources."
          }
        ],
        "explain": [
          {
            "ar": "IFRS 8:5 و7–10 يستخدم منظور الإدارة، وليس تقسيم الشركة المحاسبي تلقائياً؛ IFRS 8:13 يضع اختبارات 10% الثلاثة، و15–16 يفرضان تغطية 75% وإظهار القطاعات الأخرى.",
            "en": "IFRS 8:5 and 7–10 uses the management approach, not automatic legal-entity divisions; IFRS 8:13 specifies the three 10% tests, and 15–16 require 75% coverage and disclosure of other segments."
          }
        ],
        "marking": [
          {
            "id": "q4a-1",
            "marks": 1,
            "text": {
              "ar": "تعريف القطاع التشغيلي وتطبيقه.",
              "en": "Operating segment criteria and application."
            }
          },
          {
            "id": "q4a-2",
            "marks": 2,
            "text": {
              "ar": "اختبار الإيراد 100 والقطاعات A/B/C.",
              "en": "Revenue threshold 100 and A/B/C."
            }
          },
          {
            "id": "q4a-3",
            "marks": 2,
            "text": {
              "ar": "اختبار الربح أو الخسارة 11 والقطاعات A/B/D.",
              "en": "Profit/loss threshold 11 and A/B/D."
            }
          },
          {
            "id": "q4a-4",
            "marks": 1,
            "text": {
              "ar": "اختبار الأصول 100 ونتيجة A/B/D.",
              "en": "Asset threshold 100 and A/B/D."
            }
          },
          {
            "id": "q4a-5",
            "marks": 2,
            "text": {
              "ar": "النتيجة النهائية والتغطية 95.06%.",
              "en": "Final reportable segments and coverage 95.06%."
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تستخدم صافي الربح 88 أساساً لاختبار 10%؛ قارن مجموع الأرباح ومطلق الخسائر.",
            "en": "Do not use net profit 88 as the 10% base; compare total profits and absolute losses."
          },
          {
            "ar": "اختبار 75% يستخدم الخارجي فقط، لكن اختبار 10% الإيرادي يشمل الداخلي.",
            "en": "The 75% test uses external revenue only; the 10% revenue test includes internal."
          }
        ]
      },
      {
        "partId": "q4b",
        "show": [
          {
            "ar": "1. السوق X هو السوق الرئيسي لأنه الأكبر حجماً ونشاطاً ويمكن الوصول إليه. لو لم يوجد سوق رئيسي، تُقارن الأسواق من حيث صافي المتحصل بعد التكاليف؛ X = 48 − 2 − 3 = 43؛ Y = 52 − 1 − 4 = 47. لكن Y ليس بديلاً مع وجود X.",
            "en": "1. X is the accessible principal market by volume/activity. Only absent a principal market compare net proceeds: X = 48 − 2 − 3 = 43; Y = 52 − 1 − 4 = 47. Y does not override an existing X."
          },
          {
            "ar": "2. القيمة العادلة للوحدة = سعر X 48 ناقص نقل 3 = 45؛ لا نخصم رسوم المعاملة 2 من القيمة العادلة.",
            "en": "2. Unit fair value = X price 48 less transport 3 = 45; do not deduct transaction fees 2 from fair value."
          },
          {
            "ar": "3. (i) المستوى 1 للسعر غير المعدل لأصل مطابق في سوق نشط متاح. (ii) المستوى 2 لمدخلات قابلة للملاحظة مع تعديلات قابلة للملاحظة. (iii) المستوى 3 لمدخل جوهري غير قابل للملاحظة.",
            "en": "3. (i) Level 1 unadjusted active-market quoted price for identical accessible asset. (ii) Level 2 observable inputs with observable adjustments. (iii) Level 3 significant unobservable input."
          }
        ],
        "explain": [
          {
            "ar": "IFRS 13:9،16–19،24–26 يقيس سعر خروج في السوق الرئيسي، أو الأكثر منفعة عند غيابه؛ رسوم المعاملة ليست خاصية للأصل، لكن النقل يعدل إذا كان الموقع خاصية للأصل. IFRS 13:72–90 يصنف القياس حسب أدنى مستوى مدخل جوهري.",
            "en": "IFRS 13:9,16–19,24–26 measures exit price in the principal market, or most advantageous only if absent; transaction fees are not asset characteristics, but transport adjusts when location is a characteristic. IFRS 13:72–90 classifies by lowest-level significant input."
          }
        ],
        "marking": [
          {
            "id": "q4b-1",
            "marks": 2,
            "text": {
              "ar": "اختيار X ومفهوم السوق الرئيسي.",
              "en": "Choose X and explain principal market."
            }
          },
          {
            "id": "q4b-2",
            "marks": 1,
            "text": {
              "ar": "مقارنة صافي X وY عند غياب السوق الرئيسي.",
              "en": "Net X/Y comparison if no principal market."
            }
          },
          {
            "id": "q4b-3",
            "marks": 2,
            "text": {
              "ar": "القيمة العادلة 45 ومعالجة النقل والرسوم.",
              "en": "Fair value 45; transport and fee treatment."
            }
          },
          {
            "id": "q4b-4",
            "marks": 3,
            "text": {
              "ar": "المستويات الثلاثة 1/2/3 وسبب كل منها.",
              "en": "Three levels 1/2/3 with reasons."
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تختار Y بسبب أعلى صافي متحصل رغم وجود سوق رئيسي.",
            "en": "Do not choose Y merely for higher net proceeds when principal market exists."
          },
          {
            "ar": "لا تخصم رسوم المعاملات من قياس القيمة العادلة.",
            "en": "Do not deduct transaction fees from fair value measurement."
          }
        ]
      },
      {
        "partId": "q4c",
        "show": [
          {
            "ar": "1. المستودع مؤجر لطرف مستقل لتحقيق إيجار، فيصنف عقاراً استثمارياً. التكلفة الأولية 2,000 + 80 = 2,080. مدين عقار استثماري 2,080، دائن نقدية 2,080.",
            "en": "1. Warehouse earns rent from an independent tenant and is investment property. Initial cost 2,000 + 80 = 2,080. Dr investment property 2,080, Cr cash 2,080."
          },
          {
            "ar": "2. 31 ديسمبر 20X8: زيادة القيمة العادلة 2,300 − 2,080 = 220 في الربح أو الخسارة؛ القيمة 2,300؛ لا إهلاك تحت نموذج القيمة العادلة.",
            "en": "2. 31 December 20X8: fair-value gain 2,300 − 2,080 = 220 in profit or loss; carrying amount 2,300; no depreciation under fair value model."
          },
          {
            "ar": "3. 1 يوليو 20X9: ارتفاع إضافي 2,450 − 2,300 = 150 في الربح أو الخسارة. بدء إشغال المالك يثبت تغيير الاستخدام، وينقل الأصل إلى PPE بتكلفة مفترضة 2,450.",
            "en": "3. 1 July 20X9: further gain 2,450 − 2,300 = 150 in profit or loss. Owner occupation evidences change of use; transfer to PPE at deemed cost 2,450."
          },
          {
            "ar": "4. إهلاك النصف الثاني = 2,450 ÷ 20 × 6/12 = 61.25؛ القيمة الختامية 2,388.75. أثر تغير القيمة والإهلاك في 20X9 (باستبعاد أي دخل إيجاري) = +88.75.",
            "en": "4. Second-half depreciation = 2,450 ÷ 20 × 6/12 = 61.25; closing carrying amount 2,388.75. 20X9 fair value/depreciation net impact (excluding rental income) = +88.75."
          },
          {
            "ar": "5. المبنى المنفصل: طابق مؤجر لأطراف خارجية وفق IAS 40؛ الطابق المستخدم إدارياً وفق IAS 16 لأن الجزأين قابلان للبيع بصورة منفصلة.",
            "en": "5. Separate building: externally let floor under IAS 40; owner administration floor under IAS 16 because portions are separately saleable."
          }
        ],
        "explain": [
          {
            "ar": "IAS 40:5،10،16،20 يعرف العقار الاستثماري ويفصل الاستخدام المختلط القابل للبيع منفصلاً ويقيسه أولياً بالتكلفة شاملة تكاليف المعاملة. IAS 40:33–35 يوجب الاعتراف بتغير القيمة العادلة في الربح أو الخسارة.",
            "en": "IAS 40:5,10,16,20 defines investment property, separates separately saleable mixed-use portions and initially measures cost including transaction costs. IAS 40:33–35 recognises fair-value movements in profit or loss."
          },
          {
            "ar": "IAS 40:57 و60 يسمح بالنقل عند تغيير الاستخدام المثبت، ويفرض القيمة العادلة بتاريخ التغيير كتكلفة مفترضة عند الانتقال من نموذج القيمة العادلة إلى عقار مشغول من المالك؛ IAS 16:50–55 يحكم الإهلاك اللاحق.",
            "en": "IAS 40:57 and 60 requires evidenced use change and fair value at change date as deemed cost when transferring from fair-value investment property to owner occupation; IAS 16:50–55 governs subsequent depreciation."
          }
        ],
        "marking": [
          {
            "id": "q4c-1",
            "marks": 2,
            "text": {
              "ar": "التصنيف والتكلفة 2,080.",
              "en": "Classification and initial cost 2,080."
            }
          },
          {
            "id": "q4c-2",
            "marks": 2,
            "text": {
              "ar": "ربح القيمة العادلة 220 وعدم الإهلاك.",
              "en": "FV gain 220 and no depreciation."
            }
          },
          {
            "id": "q4c-3",
            "marks": 2,
            "text": {
              "ar": "ربح 150 وتغيير الاستخدام وتكلفة 2,450.",
              "en": "Gain 150, change of use and deemed cost 2,450."
            }
          },
          {
            "id": "q4c-4",
            "marks": 2,
            "text": {
              "ar": "الإهلاك 61.25 والرصيد 2,388.75.",
              "en": "Depreciation 61.25 and closing 2,388.75."
            }
          },
          {
            "id": "q4c-5",
            "marks": 1,
            "text": {
              "ar": "تقسيم المبنى ذي الطابقين.",
              "en": "Separate classification of two-floor building."
            }
          }
        ],
        "traps": [
          {
            "ar": "لا تخلط نموذج القيمة العادلة في IAS 40 مع فائض إعادة تقييم IAS 16؛ الربح هنا في الربح أو الخسارة.",
            "en": "Do not confuse IAS 40 fair-value model with IAS 16 revaluation surplus: gains here are profit or loss."
          },
          {
            "ar": "لا تنقل بناء على نية الإدارة وحدها؛ اعتمد على بدء إشغال فعلي.",
            "en": "Do not transfer based on intention alone; use actual commencement of occupation."
          }
        ]
      }
    ],
    "links": [
      {
        "standard": "IFRS 8",
        "href": "/library/standards/ifrs-8",
        "title": {
          "ar": "القطاعات التشغيلية",
          "en": "Operating segments"
        }
      },
      {
        "standard": "IFRS 13",
        "href": "/library/standards/ifrs-13",
        "title": {
          "ar": "قياس القيمة العادلة",
          "en": "Fair value measurement"
        }
      },
      {
        "standard": "IAS 40",
        "href": "/library/standards/ias-40",
        "title": {
          "ar": "العقارات الاستثمارية",
          "en": "Investment property"
        }
      },
      {
        "standard": "IAS 16",
        "href": "/library/standards/ias-16",
        "title": {
          "ar": "العقارات والآلات والمعدات",
          "en": "PPE"
        }
      },
      {
        "standard": "Glossary",
        "href": "/library/glossary",
        "title": {
          "ar": "فهرس المصطلحات",
          "en": "Terminology index"
        }
      }
    ]
  }
];

