import type { BilingualSheetText as Bi, Ias16StudySheet } from "./dipifr-ias16-sheet-schema";
import type { IfrsTopicReview } from "./ifrs-topic-workbooks";

export type IfrsGroupCode = "IFRS 3" | "IFRS 10";
export type GroupEntryMode = "transaction" | "adjustment" | "reconciliation";
export type GroupReport = Readonly<{ title: Bi; unit: Bi; columns: readonly Bi[]; rows: readonly Readonly<{label: Bi; values: readonly number[]; total?: boolean}>[] }>;
export type IfrsGroupReview = IfrsTopicReview & Readonly<{entryModes: readonly GroupEntryMode[]; entryUnits: readonly ("sar" | "thousands")[]; reports: readonly (GroupReport | null)[]}>;
export type IfrsGroupTopic = Readonly<{sheet: Ias16StudySheet; review: IfrsGroupReview}>;

/** Independently authored group-accounting study cases for the current ACCA DipIFR section D. No mock-paper data is imported. */
export const ifrsGroupTopicWorkbooks = {
  "IFRS 3": [
    {
      "sheet": {
        "id": "ifrs3-business-or-assets",
        "title": {
          "ar": "اندماج أعمال أم اقتناء أصول؟",
          "en": "Business combination or asset acquisition?"
        },
        "summary": {
          "ar": "قرار النطاق يسبق حساب الشهرة: شراء مجموعة أصول لا يكفي لإثبات وجود أعمال.",
          "en": "Scope precedes goodwill: buying a group of assets does not itself establish a business."
        },
        "rules": [
          {
            "title": {
              "ar": "النطاق",
              "en": "Scope"
            },
            "detail": {
              "ar": "يطبق المعيار إذا حصل مستحوذ على السيطرة على أعمال؛ يستبعد اقتناء أصل أو مجموعة لا تُعد أعمالًا، وتأسيس ترتيب مشترك في قوائمه، واندماج تحت سيطرة مشتركة.",
              "en": "Applies when an acquirer obtains control of a business; excludes non-business asset acquisitions, formation of a joint arrangement in its own financial statements, and common-control combinations."
            },
            "ref": "IFRS 3:2–3"
          },
          {
            "title": {
              "ar": "اختبار الأعمال",
              "en": "Business test"
            },
            "detail": {
              "ar": "يلزم على الأقل مدخل وعملية جوهرية تسهم معًا بشكل مهم في القدرة على إنتاج مخرجات؛ المخرجات الفعلية ليست شرطًا دائمًا. افحص جوهرية العملية وفق وجود مخرجات أو عدمها.",
              "en": "At minimum, an input and substantive process together contribute significantly to the ability to create outputs; existing outputs are not always necessary. Assess the process based on whether outputs exist."
            },
            "ref": "IFRS 3:B7–B12D"
          },
          {
            "title": {
              "ar": "اختبار التركّز الاختياري",
              "en": "Optional concentration test"
            },
            "detail": {
              "ar": "إذا تركزت تقريبًا كل القيمة العادلة لإجمالي الأصول المكتسبة في أصل محدد واحد أو مجموعة أصول محددة متماثلة، فالمجموعة ليست أعمالًا؛ عند الفشل أو عدم الاختيار اختبر الأعمال.",
              "en": "If substantially all fair value of gross assets acquired is concentrated in one identifiable asset or a group of similar identifiable assets, the set is not a business; otherwise apply the business test."
            },
            "ref": "IFRS 3:B7A–B7B"
          }
        ],
        "flow": [
          {
            "ar": "افحص هل توجد أعمال لا مجرد أصول.",
            "en": "Assess whether a business exists rather than assets only."
          },
          {
            "ar": "اختبر السيطرة واستثناءات النطاق عند وجود أعمال.",
            "en": "If a business, assess control and scope exceptions."
          },
          {
            "ar": "استخدم طريقة الاقتناء أو تخصيص تكلفة الأصول وفق النتيجة.",
            "en": "Use acquisition method or allocate asset cost according to conclusion."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "اقتناء أعمال",
              "en": "Business acquisition"
            },
            "treatment": {
              "ar": "أثبت الأصول والالتزامات المحددة وNCI والشهرة أو مكسب الشراء بسعر صفقة.",
              "en": "Recognise identifiable assets/liabilities, NCI and goodwill or bargain gain."
            },
            "ref": "IFRS 3:4–5, 32"
          },
          {
            "item": {
              "ar": "اقتناء أصول",
              "en": "Asset acquisition"
            },
            "treatment": {
              "ar": "خصص تكلفة المجموعة على الأصول والالتزامات المحددة على أساس قيمها العادلة النسبية وفق المعايير المنطبقة؛ لا شهرة.",
              "en": "Allocate group cost to identifiable assets/liabilities on relative fair values under applicable Standards; no goodwill."
            },
            "ref": "IFRS 3:2(b)"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "أرض ومعدة دون عملية جوهرية",
              "en": "Land and machine without substantive process"
            },
            "prompt": {
              "ar": "حالة مستقلة: دفعت منشأة 1,000,000 ريال لشراء أرض ومعدة دون موظفين أو عملية جوهرية، و50,000 تكاليف شراء مؤهلة؛ القيم العادلة النسبية 600,000 و400,000 على التوالي. لا ضرائب أو التزامات، وكلاهما وفق نموذج التكلفة. حدد النطاق وخصص التكلفة.",
              "en": "Independent case: entity paid SAR 1,000,000 for land and machine, without employees or substantive process, plus 50,000 qualifying purchase costs; relative fair values 600,000 and 400,000. No taxes/liabilities, both under cost model. Classify and allocate cost."
            },
            "calculation": [
              {
                "math": "1,000,000 + 50,000 = 1,050,000"
              },
              {
                "math": "1,050,000 × 600,000 ÷ 1,000,000 = 630,000"
              },
              {
                "math": "1,050,000 × 400,000 ÷ 1,000,000 = 420,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "الأرض",
                  "en": "Land"
                },
                "debit": 630000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "المعدة",
                  "en": "Machine"
                },
                "debit": 420000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "النقدية",
                  "en": "Cash"
                },
                "debit": 0,
                "credit": 1050000
              }
            ],
            "ref": "IFRS 3:2(b), B7–B12D; IAS 16:15–17"
          }
        ],
        "takeaways": [
          {
            "ar": "اندماج تحت سيطرة مشتركة خارج نطاق IFRS 3.",
            "en": "Common-control combinations are outside IFRS 3."
          },
          {
            "ar": "عدم وجود مخرجات لا يمنع وجود أعمال إذا تحققت شروط العملية الجوهرية.",
            "en": "No existing outputs does not preclude a business if substantive process criteria are met."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "قرار الأعمال يحدد نموذج القياس من البداية.",
            "en": "Business classification determines the accounting model from inception."
          },
          "trap": {
            "ar": "لا تستنتج وجود أعمال من وجود مبنى أو إيراد فقط ولا تفترض نسبة رقمية لاختبار التركّز.",
            "en": "Do not infer a business from building or revenue alone or impose a numerical concentration threshold."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "تكلفة المجموعة",
                "en": "Group asset cost"
              },
              {
                "ar": "تكلفة الأرض",
                "en": "Land cost"
              },
              {
                "ar": "تكلفة المعدة",
                "en": "Machine cost"
              }
            ],
            "why": {
              "ar": "لا توجد عملية جوهرية مكتسبة؛ لذا ليس اندماج أعمال. تخصص التكلفة المؤهلة وفق القيم النسبية ولا يثبت فرق كشـهرة.",
              "en": "No acquired substantive process, so no business combination. Allocate qualified cost on relative fair values; no goodwill."
            }
          }
        ],
        "exam": {
          "ar": "اذكر المدخل والعملية الجوهرية والسيطرة أو الاستثناء، ثم طريقة القياس. لا تبدأ بمعادلة الشهرة قبل قرار النطاق.",
          "en": "State input, substantive process and control/exclusion, then measurement method. Do not start goodwill before scope conclusion."
        },
        "entryModes": [
          "transaction"
        ],
        "reports": [
          null
        ],
        "entryUnits": [
          "sar"
        ]
      }
    },
    {
      "sheet": {
        "id": "ifrs3-acquisition-method",
        "title": {
          "ar": "طريقة الاقتناء وتاريخ السيطرة",
          "en": "Acquisition method and control date"
        },
        "summary": {
          "ar": "حدد المستحوذ وتاريخ السيطرة قبل تثبيت قيم الأصول والالتزامات وNCI والشهرة.",
          "en": "Identify acquirer and control date before measuring assets, liabilities, NCI and goodwill."
        },
        "rules": [
          {
            "title": {
              "ar": "المستحوذ",
              "en": "Acquirer"
            },
            "detail": {
              "ar": "حدد الطرف الذي حصل على السيطرة وفق IFRS 10؛ الشكل القانوني أو حجم الدفع وحده ليس حاسمًا.",
              "en": "Identify the party obtaining control under IFRS 10; legal form or payment size alone is not decisive."
            },
            "ref": "IFRS 3:6–7; IFRS 10:7"
          },
          {
            "title": {
              "ar": "تاريخ الاقتناء",
              "en": "Acquisition date"
            },
            "detail": {
              "ar": "هو تاريخ الحصول على السيطرة، غالبًا الإقفال وقد يختلف عنه إذا أثبتت الوقائع انتقال السيطرة قبل الإقفال أو بعده.",
              "en": "Date control is obtained, usually closing but may be earlier or later based on facts."
            },
            "ref": "IFRS 3:8–9"
          },
          {
            "title": {
              "ar": "القياس والاستبعاد",
              "en": "Measure and eliminate"
            },
            "detail": {
              "ar": "اعترف بالأصول والالتزامات المحددة وNCI في تاريخ الاقتناء، ثم الشهرة أو مكسب الصفقة. لا تجمع رصيد حقوق ملكية التابع السابق للاقتناء مع حقوق مالكي الأم.",
              "en": "Recognise identifiable assets/liabilities and NCI at acquisition, then goodwill/bargain gain. Do not add subsidiary's pre-acquisition equity to owners' group equity."
            },
            "ref": "IFRS 3:10–19, 32; IFRS 10:B86"
          }
        ],
        "flow": [
          {
            "ar": "حدد المستحوذ والسيطرة وتاريخها.",
            "en": "Identify acquirer, control and date."
          },
          {
            "ar": "احسب صافي الأصول بالقيمة المناسبة وNCI في التاريخ نفسه.",
            "en": "Calculate net assets and NCI at the same date."
          },
          {
            "ar": "احسب الشهرة ثم استبعد الاستثمار مقابل حقوق التابع عند إعداد التجميع.",
            "en": "Compute goodwill then eliminate investment against subsidiary equity in consolidation."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "قبل الاقتناء",
              "en": "Pre-acquisition"
            },
            "treatment": {
              "ar": "يدخل ضمن صافي الأصول في معادلة الشهرة؛ ليس ربحًا للمجموعة.",
              "en": "Part of net assets in goodwill, not group earnings."
            },
            "ref": "IFRS 3:32"
          },
          {
            "item": {
              "ar": "من تاريخ السيطرة",
              "en": "From control date"
            },
            "treatment": {
              "ar": "تدخل نتائج التابع بعد ذلك التاريخ وفق IFRS 10.",
              "en": "Subsidiary results are included from that date under IFRS 10."
            },
            "ref": "IFRS 10:20, B88"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "اقتناء 80% عند تاريخ السيطرة",
              "en": "80% acquisition at control date"
            },
            "prompt": {
              "ar": "حالة مستقلة: اشترت الأم 80% من أعمال التابع بمبلغ نقدي 780,000 ريال عند السيطرة. في التاريخ نفسه رأسمال التابع 500,000 وأرباحه المحتجزة 400,000، مساوية لصافي أصوله المحددة بالقيمة العادلة؛ لا فروق أخرى. اختير قياس NCI بالجزء النسبي. احسب الشهرة واكتب ورقة استبعاد الاستثمار.",
              "en": "Independent case: parent acquires 80% of a business for cash 780,000 on control date. Subsidiary share capital 500,000 and retained earnings 400,000 equal identifiable fair-value net assets; no other adjustments. NCI measured proportionately. Calculate goodwill and consolidation elimination worksheet."
            },
            "calculation": [
              {
                "math": "500,000 + 400,000 = 900,000"
              },
              {
                "math": "900,000 × 20% = 180,000"
              },
              {
                "math": "780,000 + 180,000 − 900,000 = 60,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "رأسمال التابع",
                  "en": "Subsidiary share capital"
                },
                "debit": 500000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "أرباح التابع عند الاقتناء",
                  "en": "Subsidiary retained earnings at acquisition"
                },
                "debit": 400000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "الشهرة",
                  "en": "Goodwill"
                },
                "debit": 60000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "الاستثمار في التابع",
                  "en": "Investment in subsidiary"
                },
                "debit": 0,
                "credit": 780000
              },
              {
                "account": {
                  "ar": "NCI",
                  "en": "NCI"
                },
                "debit": 0,
                "credit": 180000
              }
            ],
            "ref": "IFRS 3:19, 32; IFRS 10:B86"
          }
        ],
        "takeaways": [
          {
            "ar": "تبدأ نتائج التجميع من تاريخ السيطرة لا من تاريخ توقيع العقد إذا اختلفا.",
            "en": "Consolidation starts at control date, not contract signature if different."
          },
          {
            "ar": "راعي التوقيت الفعلي لصافي الأصول والأرباح ولا تخمّن توزيعًا زمنيًا إذا توفرت الأرقام الفعلية.",
            "en": "Use actual timing of net assets and profit rather than time apportionment if actual figures exist."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "جميع مكونات معادلة الشهرة تخص تاريخًا واحدًا.",
            "en": "All elements of goodwill use the same measurement date."
          },
          "trap": {
            "ar": "لا تستخدم صافي أصول نهاية السنة في الشهرة، ولا تجمع رأس مال التابع مع الأم.",
            "en": "Do not use closing net assets for goodwill or add subsidiary share capital to parent's."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "صافي الأصول عند الاقتناء",
                "en": "Acquisition-date net assets"
              },
              {
                "ar": "NCI عند الاقتناء",
                "en": "Acquisition NCI"
              },
              {
                "ar": "الشهرة",
                "en": "Goodwill"
              }
            ],
            "why": {
              "ar": "تكلفة الاستثمار في دفاتر الأم تُستبعد في ورقة التجميع مقابل حقوق التابع السابقة للاقتناء. NCI يظهر ضمن حقوق المجموعة، والشهرة 60,000. ليست هذه قيد شراء آخر في دفاتر الأم.",
              "en": "Parent's investment is eliminated against pre-acquisition subsidiary equity in the consolidation worksheet. NCI is group equity and goodwill is 60,000. This is not another purchase entry in the parent's books."
            }
          }
        ],
        "exam": {
          "ar": "ابدأ بورقة هيكل المجموعة وتاريخ السيطرة، ثم صافي الأصول في ذلك التاريخ وNCI والشهرة.",
          "en": "Start with group structure and control date, then acquisition-date net assets, NCI and goodwill."
        },
        "entryModes": [
          "adjustment"
        ],
        "reports": [
          null
        ],
        "entryUnits": [
          "sar"
        ]
      }
    },
    {
      "sheet": {
        "id": "ifrs3-consideration",
        "title": {
          "ar": "المقابل: النقد والأسهم والمؤجل والمشروط",
          "en": "Consideration: cash, shares, deferred and contingent"
        },
        "summary": {
          "ar": "قِس ما نُقل للبائع بالقيمة العادلة في تاريخ الاقتناء، لا القيمة الاسمية أو مجموع الدفعات المستقبلية.",
          "en": "Measure acquisition-date fair values of what is transferred, not par values or total future cash."
        },
        "rules": [
          {
            "title": {
              "ar": "النقد والأسهم",
              "en": "Cash and shares"
            },
            "detail": {
              "ar": "المقابل مجموع القيم العادلة للأصول المنقولة والالتزامات للبائع وأدوات الملكية الصادرة؛ قيمة السهم السوقية في التاريخ لا قيمته الاسمية.",
              "en": "Consideration comprises acquisition-date fair values of assets transferred, liabilities to former owners and equity issued; use share fair value, not nominal value."
            },
            "ref": "IFRS 3:37–38"
          },
          {
            "title": {
              "ar": "المؤجل",
              "en": "Deferred payment"
            },
            "detail": {
              "ar": "إذا كان التمويل جوهريًا، احسب القيمة الحالية للمبلغ الثابت المؤجل في المقابل، ثم فك الخصم مصروف تمويل لاحقًا وفق IFRS 9.",
              "en": "If financing is material, include PV of fixed deferred amount in consideration, then unwind discount as subsequent finance cost under IFRS 9."
            },
            "ref": "IFRS 3:37; IFRS 9:5.4.1"
          },
          {
            "title": {
              "ar": "المشروط",
              "en": "Contingent consideration"
            },
            "detail": {
              "ar": "يدخل بقيمته العادلة عند الاقتناء ويصنف التزامًا أو ملكية وفق IAS 32/معايير منطبقة. تغيرات لاحقة نتيجة أحداث جديدة: الملكية لا يعاد قياسها؛ غير الملكية يعاد قياسها وفق IFRS 3:58 والمعيار المنطبق.",
              "en": "Include acquisition-date fair value, classify as liability or equity under IAS 32/applicable requirements. Subsequent changes due to new events: equity not remeasured; non-equity remeasured under IFRS 3:58 and applicable Standard."
            },
            "ref": "IFRS 3:39–40, 58; IAS 32"
          }
        ],
        "flow": [
          {
            "ar": "حدد كل مكوّن ومَن يستحقه.",
            "en": "Identify each component and recipient."
          },
          {
            "ar": "اعرض FV/PV عند الاقتناء ثم اجمعها.",
            "en": "Show acquisition-date FV/PV then sum."
          },
          {
            "ar": "افصل فك الخصم وإعادة القياس اللاحقة عن الشهرة.",
            "en": "Separate subsequent unwinding/remeasurement from goodwill."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "قيمة اسمية للأسهم",
              "en": "Share nominal value"
            },
            "treatment": {
              "ar": "توزع القيمة العادلة بين رأس المال والعلاوة وفق الوقائع.",
              "en": "Allocate fair value to share capital and premium as appropriate."
            },
            "ref": "IFRS 3:37; IAS 32"
          },
          {
            "item": {
              "ar": "مدفوعات مؤجلة ثابتة",
              "en": "Fixed deferred payments"
            },
            "treatment": {
              "ar": "PV عند الاقتناء؛ فك الخصم تمويل لاحق.",
              "en": "PV at acquisition; subsequent discount unwind is finance expense."
            },
            "ref": "IFRS 3:37; IFRS 9:5.4.1"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "أربعة مكونات للمقابل",
              "en": "Four consideration components"
            },
            "prompt": {
              "ar": "حالة مستقلة: الأم تستخدم التكلفة للاستثمار في قوائمها المنفصلة. تقتني أعمالًا نقدًا 300,000 ريال، وتصدر 100,000 سهم اسمي 1 وقيمة عادلة 4 للسهم، وتدفع مبلغًا ثابتًا 242,000 بعد سنتين بمعدل 10%، ومقابلًا مشروطًا التزاميًا بقيمة عادلة 50,000. لا رسوم إصدار أو تكاليف أخرى. احسب المقابل والقيد المنفصل للأم وفك الخصم بعد سنة (لا إعادة قياس المشروط في هذه الحالة).",
              "en": "Independent case: parent accounts for investments at cost in separate statements. Acquires business for SAR 300,000 cash, issues 100,000 shares with nominal 1 and FV 4, fixed 242,000 due in two years at 10%, and liability-classified contingent consideration FV 50,000. No issue fees or other costs. Calculate consideration, parent's separate entry and first-year unwind (no contingent remeasurement in this case)."
            },
            "calculation": [
              {
                "math": "100,000 × 4 = 400,000"
              },
              {
                "math": "242,000 ÷ 1.10² = 200,000"
              },
              {
                "math": "300,000 + 400,000 + 200,000 + 50,000 = 950,000"
              },
              {
                "math": "200,000 × 10% = 20,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "استثمار في التابع",
                  "en": "Investment in subsidiary"
                },
                "debit": 950000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "نقدية",
                  "en": "Cash"
                },
                "debit": 0,
                "credit": 300000
              },
              {
                "account": {
                  "ar": "رأس المال",
                  "en": "Share capital"
                },
                "debit": 0,
                "credit": 100000
              },
              {
                "account": {
                  "ar": "علاوة الإصدار",
                  "en": "Share premium"
                },
                "debit": 0,
                "credit": 300000
              },
              {
                "account": {
                  "ar": "مقابل مؤجل",
                  "en": "Deferred consideration liability"
                },
                "debit": 0,
                "credit": 200000
              },
              {
                "account": {
                  "ar": "مقابل مشروط",
                  "en": "Contingent liability"
                },
                "debit": 0,
                "credit": 50000
              },
              {
                "account": {
                  "ar": "مصروف تمويل",
                  "en": "Finance cost"
                },
                "debit": 20000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "مقابل مؤجل",
                  "en": "Deferred consideration liability"
                },
                "debit": 0,
                "credit": 20000
              }
            ],
            "ref": "IFRS 3:37–40; IFRS 9:5.4.1; IAS 27:10; IAS 32"
          }
        ],
        "takeaways": [
          {
            "ar": "فك الخصم للمقابل المؤجل ليس تكلفة اقتناء جديدة.",
            "en": "Unwinding a deferred consideration discount is not new acquisition cost."
          },
          {
            "ar": "المقابل المشروط المصنف ملكية لا يعاد قياسه لاحقًا.",
            "en": "Equity-classified contingent consideration is not subsequently remeasured."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "الشهرة تعتمد على سعر الاقتناء النقدي المكافئ لا تكلفة التمويل اللاحقة.",
            "en": "Goodwill depends on acquisition-date economic consideration, not later financing costs."
          },
          "trap": {
            "ar": "لا تجمع القيمة الاسمية للأسهم والمبلغ المؤجل دون خصم؛ ولا تعدل الشهرة تلقائيًا عند كل تغير للمشروط.",
            "en": "Do not add nominal share value and undiscounted deferred amount or automatically alter goodwill for every contingent change."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "القيمة العادلة للأسهم",
                "en": "Share fair value"
              },
              {
                "ar": "القيمة الحالية للمؤجل",
                "en": "Deferred present value"
              },
              {
                "ar": "مقابل الاقتناء",
                "en": "Acquisition consideration"
              },
              {
                "ar": "فك خصم السنة الأولى",
                "en": "Year-one unwind"
              }
            ],
            "why": {
              "ar": "تثبت الأم الاستثمار 950,000 على أساس التكلفة المفترض هنا؛ علاوة الإصدار 300,000. التمويل اللاحق 20,000 يرفع التزام المؤجل إلى 220,000 ولا يغير مقابل تاريخ الاقتناء.",
              "en": "Parent recognises investment at 950,000 on assumed cost basis; share premium 300,000. Subsequent financing 20,000 raises fixed deferred liability to 220,000 and does not change acquisition-date consideration."
            }
          }
        ],
        "exam": {
          "ar": "اعرض جدول cash/share/PV/contingent مع القيمة العادلة المناسبة، ثم افصل مصروف الفترة.",
          "en": "Set out cash/share/PV/contingent schedule at relevant fair values, then separate period finance expense."
        },
        "entryModes": [
          "transaction"
        ],
        "reports": [
          null
        ],
        "entryUnits": [
          "sar"
        ]
      }
    },
    {
      "sheet": {
        "id": "ifrs3-fair-value-tax",
        "title": {
          "ar": "صافي الأصول المحددة والقيمة العادلة والضريبة",
          "en": "Identifiable net assets, fair value and deferred tax"
        },
        "summary": {
          "ar": "حوّل صافي الأصول الدفترية إلى صافي أصول الاقتناء؛ اعزل أثر الضريبة ثم فروق ما بعد الاقتناء.",
          "en": "Bridge book net assets to acquisition-date net assets, accounting for tax and subsequent fair-value effects."
        },
        "rules": [
          {
            "title": {
              "ar": "التحديد والقياس",
              "en": "Identifiable items and measurement"
            },
            "detail": {
              "ar": "اعترف منفصلًا بأصل أو التزام يحقق شروط IFRS 3 حتى لو لم يسجل سابقًا (مثل براءة قابلة للتحديد). قِس عادة بالقيمة العادلة عند الاقتناء مع استثناءات المعيار.",
              "en": "Recognise separately identifiable assets/liabilities meeting IFRS 3 requirements even if not previously booked (e.g., identifiable patent). Normally measure at acquisition-date FV subject to specified exceptions."
            },
            "ref": "IFRS 3:10–18, 22–31; IAS 38:12"
          },
          {
            "title": {
              "ar": "الالتزام المحتمل والضريبة",
              "en": "Contingent liability and tax"
            },
            "detail": {
              "ar": "يعترف بالتزام محتمل مفترض إذا كان التزامًا حاليًا من أحداث سابقة ويمكن قياس قيمته العادلة بموثوقية حتى إن كان الخروج غير مرجح. التسويات الضريبية المؤجلة وفق IAS 12 وتؤثر في صافي الأصول والشهرة.",
              "en": "An assumed contingent liability that is a present obligation from past events and reliably measurable at FV is recognised even if outflow is not probable. Account for deferred tax under IAS 12, affecting net assets and goodwill."
            },
            "ref": "IFRS 3:23–24; IAS 12:19"
          },
          {
            "title": {
              "ar": "ما بعد الاقتناء",
              "en": "Post-acquisition effect"
            },
            "detail": {
              "ar": "تؤثر فروق القيمة العادلة للأصول القابلة للإهلاك والمخزون المباع في أرباح ما بعد الاقتناء؛ عدل الضريبة المؤجلة بحسب انعكاس الفرق. لا تعيد حساب الشهرة بسبب الاستهلاك اللاحق.",
              "en": "Fair-value uplifts on depreciable assets and sold inventory affect post-acquisition profits; release deferred tax as differences reverse. Do not recompute goodwill for subsequent consumption."
            },
            "ref": "IFRS 10:B88; IAS 12:15, 58; IAS 16:50; IAS 2:34"
          }
        ],
        "flow": [
          {
            "ar": "ابدأ بصافي الأصول الدفترية عند الاقتناء.",
            "en": "Start with acquisition-date book net assets."
          },
          {
            "ar": "أضف فروق FV والأصول/الالتزامات غير المثبتة ثم الضريبة.",
            "en": "Add FV changes and unrecorded items, then deferred tax."
          },
          {
            "ar": "احسب استهلاك/بيع الفروق بعد الاقتناء وأثر الضريبة على الأرباح.",
            "en": "Calculate post-acquisition consumption/sale and tax effect on profits."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "فرق FV أصل قابل للإهلاك",
              "en": "Depreciable FV uplift"
            },
            "treatment": {
              "ar": "يزيد صافي أصول الاقتناء؛ الإهلاك الإضافي يخفض ربح ما بعد الاقتناء.",
              "en": "Increases acquisition net assets; extra depreciation reduces post-acquisition profit."
            },
            "ref": "IFRS 3:18; IFRS 10:B88"
          },
          {
            "item": {
              "ar": "DTL",
              "en": "Deferred tax liability"
            },
            "treatment": {
              "ar": "يخفض صافي الأصول عند الاقتناء وقد يزيد الشهرة؛ ينعكس مع الفرق الضريبي.",
              "en": "Reduces acquisition net assets and can increase goodwill; reverses with temporary difference."
            },
            "ref": "IFRS 3:24; IAS 12:19"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "جسر FV وصافي الضريبة والأرباح",
              "en": "Fair-value, tax and profit bridge"
            },
            "prompt": {
              "ar": "حالة مستقلة: صافي الأصول الدفتري عند الاقتناء 700,000 ريال. زيادة مبنى 200,000 (عمر متبق 10 سنوات)، مخزون 50,000 (بيع بالكامل بعد الاقتناء)، براءة غير مثبتة 100,000 (عمر متبق 5 سنوات)، التزام حالي مفترض قيمته العادلة 40,000 غير مثبت وغير قابل للخصم الضريبي (أساسه الضريبي=قيمته الدفترية). لا تغير للأسس الضريبية للأصول الثلاثة، معدل الضريبة 25%، سنة كاملة بعد الاقتناء، لا فروق أخرى. احسب صافي أصول الاقتناء وتعديل ربح السنة بعد الضريبة.",
              "en": "Independent case: book acquisition net assets SAR 700,000. Building uplift 200,000 (10-year remaining life), inventory uplift 50,000 (all sold after acquisition), unrecorded identifiable patent 100,000 (5-year life), assumed present obligation FV 40,000 unrecorded and non-deductible (tax base=carrying amount). Tax bases of three assets unchanged; tax rate 25%, one full year post-acquisition, no other items. Compute acquisition net assets and post-tax year-one profit adjustment."
            },
            "calculation": [
              {
                "math": "(200,000 + 50,000 + 100,000) × 25% = 87,500"
              },
              {
                "math": "700,000 + 200,000 + 50,000 + 100,000 − 40,000 − 87,500 = 922,500"
              },
              {
                "math": "200,000 ÷ 10 + 100,000 ÷ 5 + 50,000 = 90,000"
              },
              {
                "math": "90,000 × 25% = 22,500"
              },
              {
                "math": "−90,000 + 22,500 = −67,500"
              }
            ],
            "journals": [],
            "ref": "IFRS 3:18, 23–24; IAS 12:19, 58; IFRS 10:B88"
          }
        ],
        "takeaways": [
          {
            "ar": "الفروق المؤجلة على المخزون تنعكس عند بيعه.",
            "en": "Inventory temporary differences reverse on sale."
          },
          {
            "ar": "الالتزام غير القابل للخصم لا ينشئ DTA لمجرد الاعتراف به.",
            "en": "A non-deductible liability does not create DTA merely because it is recognised."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "ضريبة الاقتناء والاستهلاك اللاحق يؤثران في أوراق مختلفة.",
            "en": "Acquisition tax and subsequent consumption affect different workings."
          },
          "trap": {
            "ar": "لا تحسب الضريبة على القيمة الدفترية الإجمالية ولا تخلط مصروف ما بعد الاقتناء مع صافي أصول تاريخ السيطرة.",
            "en": "Do not compute tax on total book value or mix subsequent expenses with acquisition-date net assets."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "DTL الاقتناء",
                "en": "Acquisition DTL"
              },
              {
                "ar": "صافي الأصول بالقيمة العادلة",
                "en": "Fair-value net assets"
              },
              {
                "ar": "مصروفات فروق القيمة اللاحقة",
                "en": "Post-acquisition FV expenses"
              },
              {
                "ar": "انعكاس DTL",
                "en": "DTL release"
              },
              {
                "ar": "انخفاض ربح ما بعد الاقتناء بعد الضريبة",
                "en": "Post-tax reduction to post-acquisition profit"
              }
            ],
            "why": {
              "ar": "يزيد صافي الأصول 222,500 بعد الالتزام والضريبة؛ لا DTA للالتزام غير القابل للخصم. خفض الربح بعد الاقتناء 67,500 نتيجة 20,000 إهلاك و20,000 إطفاء و50,000 تكلفة مخزون مع انعكاس ضريبي 22,500. هذه ورقة صافي أصول وأرباح، وليست حسابًا مستقلًا يجبر على قيد؛ الشهرة تحسب باستخدام 922,500.",
              "en": "Net assets increase 222,500 after obligation and tax; no DTA for non-deductible obligation. Post-acquisition profit reduces by 67,500: 20,000 depreciation, 20,000 amortisation, 50,000 inventory cost, offset by 22,500 tax release. This is a net-assets/profit working, not an independent ledger entry. Use 922,500 in goodwill."
            }
          }
        ],
        "exam": {
          "ar": "اعرض book→FV→DTL→NA في تاريخ الاقتناء، ثم جسر الأرباح بعد الضريبة وصل أثره بـRE وNCI.",
          "en": "Show book→FV→DTL→NA at acquisition, then post-tax profit bridge into group RE and NCI."
        },
        "entryModes": [
          "reconciliation"
        ],
        "reports": [
          null
        ],
        "entryUnits": [
          "sar"
        ]
      }
    },
    {
      "sheet": {
        "id": "ifrs3-nci-methods",
        "title": {
          "ar": "NCI: الجزء النسبي أم القيمة العادلة؟",
          "en": "NCI: proportionate share or fair value?"
        },
        "summary": {
          "ar": "الاختيار عند الاقتناء يغيّر الشهرة ورصيد NCI؛ لا يغيّر نسبة السيطرة.",
          "en": "Acquisition-date measurement choice changes goodwill and NCI, not control percentage."
        },
        "rules": [
          {
            "title": {
              "ar": "نطاق الاختيار",
              "en": "Choice scope"
            },
            "detail": {
              "ar": "لكل اندماج، يمكن قياس مكونات NCI التي تمثل ملكية حالية تمنح حامليها حصة نسبية في صافي الأصول عند التصفية بالقيمة العادلة أو بالحصة النسبية في صافي الأصول المحددة؛ مكونات NCI الأخرى بالقيمة العادلة إلا إذا تطلب معيار أساسًا آخر.",
              "en": "For each combination, present ownership interests entitling holders to proportionate net assets on liquidation may be measured at FV or proportionate share of identifiable net assets; other NCI components at FV unless another Standard requires another basis."
            },
            "ref": "IFRS 3:19"
          },
          {
            "title": {
              "ar": "الجزء النسبي",
              "en": "Proportionate share"
            },
            "detail": {
              "ar": "نسبة NCI × صافي الأصول المحددة عند الاقتناء؛ تمثل الشهرة الناتجة حصة الأم.",
              "en": "NCI percentage × acquisition-date identifiable net assets; resulting goodwill represents parent's share."
            },
            "ref": "IFRS 3:19, 32"
          },
          {
            "title": {
              "ar": "القيمة العادلة",
              "en": "Fair value"
            },
            "detail": {
              "ar": "أدخل FV لحصة NCI في معادلة الشهرة؛ ينتج ذلك شهرة تشمل NCI، ولا تفترض أن سعر الحصة غير المسيطرة يساوي سعر سهم السيطرة.",
              "en": "Include NCI FV in goodwill equation; resulting goodwill includes NCI. Do not assume minority price equals per-share control price."
            },
            "ref": "IFRS 3:19, B44–B45"
          }
        ],
        "flow": [
          {
            "ar": "حدد النسبة ونوع حقوق NCI.",
            "en": "Identify percentage and type of NCI interests."
          },
          {
            "ar": "اقرأ الاختيار في السؤال؛ احسب NCI عند الاقتناء.",
            "en": "Read measurement election; calculate acquisition NCI."
          },
          {
            "ar": "احسب الشهرة بنفس الأساس ثم افتح ورقة حركة NCI.",
            "en": "Calculate goodwill consistently, then open NCI roll-forward."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "الجزء النسبي",
              "en": "Proportionate"
            },
            "treatment": {
              "ar": "يقاس من صافي الأصول؛ لا NCI goodwill مثبتة.",
              "en": "Measure from net assets; no recognised NCI goodwill."
            },
            "ref": "IFRS 3:19"
          },
          {
            "item": {
              "ar": "القيمة العادلة",
              "en": "Fair value"
            },
            "treatment": {
              "ar": "يستخدم FV المعطى/المقاس؛ يشمل نصيب NCI من الشهرة.",
              "en": "Use given/measured FV; includes NCI goodwill."
            },
            "ref": "IFRS 3:19, B44"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "مقارنة الطريقتين",
              "en": "Compare both methods"
            },
            "prompt": {
              "ar": "حالة مستقلة: الأم تقتني 80% مقابل 780,000 ريال، وصافي الأصول المحددة بالقيمة العادلة 900,000. القيمة العادلة لحصة 20% غير المسيطرة 240,000. الحقوق الحالية مؤهلة للاختيار. احسب NCI والشهرة بالطريقتين دون الجمع بينهما.",
              "en": "Independent case: parent buys 80% for SAR 780,000; FV identifiable net assets 900,000. FV of 20% NCI is 240,000. Present ownership interests qualify for choice. Compute NCI and goodwill under both methods without combining alternatives."
            },
            "calculation": [
              {
                "math": "900,000 × 20% = 180,000"
              },
              {
                "math": "780,000 + 180,000 − 900,000 = 60,000"
              },
              {
                "math": "780,000 + 240,000 − 900,000 = 120,000"
              },
              {
                "math": "120,000 − 60,000 = 60,000"
              }
            ],
            "journals": [],
            "ref": "IFRS 3:19, 32, B44–B45"
          }
        ],
        "takeaways": [
          {
            "ar": "يمكن أن تختلف القيمة لكل سهم للأم وغير المسيطرين بسبب علاوة السيطرة.",
            "en": "Per-share value can differ for controlling and non-controlling interests because of control premium."
          },
          {
            "ar": "الاختيار لكل اندماج مؤهل وليس قاعدة واحدة لكل المجموعات.",
            "en": "Election applies per eligible combination, not a single group-wide rule."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "اختيار NCI جزء من قياس الشهرة وليس قرارًا في نسبة التجميع.",
            "en": "NCI election affects goodwill measurement, not consolidation percentage."
          },
          "trap": {
            "ar": "لا تستخدم 20% من مقابل الأم لحساب NCI العادل بدل القيمة العادلة المعطاة.",
            "en": "Do not use 20% of parent's consideration instead of supplied FV NCI."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "NCI النسبي",
                "en": "Proportionate NCI"
              },
              {
                "ar": "الشهرة النسبية",
                "en": "Partial goodwill"
              },
              {
                "ar": "الشهرة بالقيمة العادلة",
                "en": "Full goodwill"
              },
              {
                "ar": "الفرق في الشهرة",
                "en": "Difference in goodwill"
              }
            ],
            "why": {
              "ar": "الفرق 60,000 في NCI والشهرة سببه أساس القياس، لا تغيير السيطرة أو المقابل. لا تُثبت الطريقتان معًا ولا يحسب NCI العادل من نسبة تكلفة شراء الأم إذا أعطيت قيمته.",
              "en": "The 60,000 difference in NCI and goodwill arises from measurement, not control or consideration. Do not record both methods together or infer FV NCI from parent's price when NCI FV is supplied."
            }
          }
        ],
        "exam": {
          "ar": "اذكر الطريقة أولًا، ثم NCI وصافي الأصول والشهرة؛ احفظ أساس الطريقة لحركة NCI والاضمحلال.",
          "en": "State method first, then NCI, net assets and goodwill; carry method into NCI movement and impairment."
        },
        "entryModes": [
          "reconciliation"
        ],
        "reports": [
          null
        ],
        "entryUnits": [
          "sar"
        ]
      }
    },
    {
      "sheet": {
        "id": "ifrs3-goodwill-bargain",
        "title": {
          "ar": "الشهرة أو مكسب شراء بسعر صفقة",
          "en": "Goodwill or bargain purchase gain"
        },
        "summary": {
          "ar": "الشهرة فرق الاقتناء؛ إذا كان الفرق سالبًا أعد فحص القياس قبل الاعتراف بالمكسب.",
          "en": "Goodwill is acquisition residual; if negative, reassess measurements before recognising a gain."
        },
        "rules": [
          {
            "title": {
              "ar": "معادلة الشهرة",
              "en": "Goodwill equation"
            },
            "detail": {
              "ar": "المقابل + NCI + FV لأي حصة سابقة عند انطباقها، ناقص صافي الأصول المحددة المقاسة عند الاقتناء. الاقتناء على مراحل خارج تدريب Q1 المبسط هنا.",
              "en": "Consideration + NCI + FV of any previously held interest where applicable, less acquisition-date identifiable net assets. Step acquisitions are outside this simple Q1 exercise."
            },
            "ref": "IFRS 3:32, 41–42"
          },
          {
            "title": {
              "ar": "مكسب الصفقة",
              "en": "Bargain purchase"
            },
            "detail": {
              "ar": "إذا زاد صافي الأصول المحددة على عناصر المقابل، أعد فحص تحديد وقياس الأصول والالتزامات وNCI والمقابل والحصة السابقة؛ إن بقي الفرق اعترف به فورًا بالربح أو الخسارة للمستحوذ.",
              "en": "If identifiable net assets exceed consideration components, reassess identification and measurement of assets/liabilities, NCI, consideration and prior interest; recognise any remaining excess immediately in acquirer's profit or loss."
            },
            "ref": "IFRS 3:34–36"
          },
          {
            "title": {
              "ar": "المتابعة",
              "en": "Subsequent treatment"
            },
            "detail": {
              "ar": "لا تُهلك الشهرة المكتسبة دوريًا تحت IFRS الكامل؛ تخضع لاختبار IAS 36 سنويًا وعند مؤشرات الانخفاض.",
              "en": "No periodic amortisation of acquired goodwill in full IFRS; test under IAS 36 annually and when impairment indicators exist."
            },
            "ref": "IFRS 3:B63(a); IAS 36:90"
          }
        ],
        "flow": [
          {
            "ar": "اجمع مكونات المعادلة بتاريخ الاقتناء.",
            "en": "Gather acquisition-date equation components."
          },
          {
            "ar": "احسب الفرق وأعد فحصه إن سالبًا.",
            "en": "Calculate residual and reassess if negative."
          },
          {
            "ar": "أثبت الشهرة أو المكسب وأصل أثرهما بورقة التجميع.",
            "en": "Recognise goodwill or gain and link to consolidation worksheet."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "فرق موجب",
              "en": "Positive residual"
            },
            "treatment": {
              "ar": "شهرة أصل ضمن المجموعة.",
              "en": "Goodwill asset in group statements."
            },
            "ref": "IFRS 3:32"
          },
          {
            "item": {
              "ar": "فرق سالب بعد المراجعة",
              "en": "Negative residual after reassessment"
            },
            "treatment": {
              "ar": "مكسب في الربح أو الخسارة، ليس أصلًا سالبًا.",
              "en": "Gain in profit or loss; not a negative asset."
            },
            "ref": "IFRS 3:34–36"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "شراء بسعر صفقة",
              "en": "Bargain purchase"
            },
            "prompt": {
              "ar": "حالة مستقلة: اشترت الأم 100% من أعمال التابع مقابل 800,000 ريال. صافي الأصول المحددة عند الاقتناء 900,000، عبارة عن رأس مال 500,000 وأرباح محتجزة 400,000، ولا فروق أخرى أو NCI. أُعيد فحص كل القيم والتحديد وظل الفرق. احسب المكسب وورقة التجميع عند الاقتناء.",
              "en": "Independent case: parent buys 100% of a business for SAR 800,000. Acquisition identifiable net assets 900,000 consist of share capital 500,000 and retained earnings 400,000; no other adjustments or NCI. All identification and measurement reassessed; difference remains. Compute gain and consolidation worksheet."
            },
            "calculation": [
              {
                "math": "500,000 + 400,000 = 900,000"
              },
              {
                "math": "900,000 − 800,000 = 100,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "رأسمال التابع",
                  "en": "Subsidiary share capital"
                },
                "debit": 500000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "أرباح التابع عند الاقتناء",
                  "en": "Subsidiary retained earnings at acquisition"
                },
                "debit": 400000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "الاستثمار في التابع",
                  "en": "Investment in subsidiary"
                },
                "debit": 0,
                "credit": 800000
              },
              {
                "account": {
                  "ar": "مكسب شراء بسعر صفقة",
                  "en": "Bargain purchase gain"
                },
                "debit": 0,
                "credit": 100000
              }
            ],
            "ref": "IFRS 3:34–36; IFRS 10:B86"
          }
        ],
        "takeaways": [
          {
            "ar": "الشهرة أصل في التجميع لا رصيد متولد ذاتيًا.",
            "en": "Goodwill is an acquired group asset, not internally generated goodwill."
          },
          {
            "ar": "اختبار IAS 36 يخصص الشهرة لوحدات توليد النقد المستفيدة.",
            "en": "IAS 36 allocates goodwill to CGUs benefiting from the combination."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "المكسب المتبقي بعد مراجعة القياس يمثل شراءً أقل من صافي القيمة المحددة.",
            "en": "Remaining gain after reassessment represents purchasing below identifiable net value."
          },
          "trap": {
            "ar": "لا تعرض شهرة سالبة ولا تتجاهل إعادة الفحص قبل الاعتراف بالمكسب.",
            "en": "Do not present negative goodwill or skip reassessment before gain recognition."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "صافي الأصول",
                "en": "Net assets"
              },
              {
                "ar": "مكسب شراء بسعر صفقة",
                "en": "Bargain purchase gain"
              }
            ],
            "why": {
              "ar": "بعد إعادة الفحص يثبت 100,000 مكسب اقتناء في ربح أو خسارة المجموعة عند الاقتناء. لا توجد شهرة سالبة، وتستبعد حقوق التابع قبل الاقتناء مقابل الاستثمار.",
              "en": "After reassessment recognise 100,000 acquisition gain in group profit or loss on acquisition. No negative goodwill; pre-acquisition subsidiary equity is eliminated against investment."
            }
          }
        ],
        "exam": {
          "ar": "أظهر المعادلة وأولوية إعادة الفحص، ثم أثر المكسب على الربح أو الخسارة لا OCI.",
          "en": "Show equation and reassessment requirement, then gain effect in profit or loss rather than OCI."
        },
        "entryModes": [
          "adjustment"
        ],
        "reports": [
          null
        ],
        "entryUnits": [
          "sar"
        ]
      }
    },
    {
      "sheet": {
        "id": "ifrs3-costs-subsequent",
        "title": {
          "ar": "تكاليف الاقتناء والمقابل المشروط بعد التاريخ",
          "en": "Acquisition costs and subsequent contingent consideration"
        },
        "summary": {
          "ar": "افصل تكلفة تنفيذ الصفقة عن المقابل المدفوع للبائع والتمويل اللاحق.",
          "en": "Separate deal-execution costs from consideration to the seller and subsequent financing."
        },
        "rules": [
          {
            "title": {
              "ar": "رسوم الاقتناء",
              "en": "Acquisition-related fees"
            },
            "detail": {
              "ar": "تكاليف الاستشارة والتقييم والإجراءات اللازمة لإتمام اندماج الأعمال مصروف عند التكبد وتلقي الخدمة؛ تكاليف إصدار أدوات الدين أو الملكية تخضع للمعايير الخاصة بها.",
              "en": "Advisory, valuation and execution costs of business combination are expenses when incurred and services received; costs of issuing debt/equity follow their own Standards."
            },
            "ref": "IFRS 3:53; IFRS 9; IAS 32:35–37"
          },
          {
            "title": {
              "ar": "مدفوعات منفصلة",
              "en": "Separate transactions"
            },
            "detail": {
              "ar": "افحص ما إذا كان الدفع مقابل الاستحواذ أم لتسوية علاقة قائمة أو مقابل خدمة مستمرة للموظف/البائع؛ عالج الدفع المنفصل وفق المعيار المناسب.",
              "en": "Assess whether payment is acquisition consideration or settlement of an existing relationship/ongoing employee or seller service; account separately under applicable Standards."
            },
            "ref": "IFRS 3:51–52, B50–B55"
          },
          {
            "title": {
              "ar": "تغير المشروط",
              "en": "Contingent change"
            },
            "detail": {
              "ar": "معلومات جديدة عن أوضاع تاريخ الاقتناء خلال فترة القياس قد تعدل المبالغ المؤقتة. تغير بسبب أحداث لاحقة يعالج لاحقًا: لا يعاد قياس الملكية، وFV المشروط غير المصنف ملكية يثبت وفق IFRS 3:58.",
              "en": "New information on acquisition-date conditions during measurement period may adjust provisional amounts. Changes from subsequent events are accounted for later: equity not remeasured, non-equity contingent consideration adjusted under IFRS 3:58."
            },
            "ref": "IFRS 3:45–50, 58"
          }
        ],
        "flow": [
          {
            "ar": "سمِّ المقابل والتكاليف المنفصلة.",
            "en": "Identify consideration versus separate costs."
          },
          {
            "ar": "صنف المشروط عند الاقتناء.",
            "en": "Classify contingent consideration at acquisition."
          },
          {
            "ar": "افحص سبب تغير FV والوقت ثم اختر الشهرة أو المعالجة اللاحقة.",
            "en": "Assess cause/time of FV change then goodwill or subsequent treatment."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "أتعاب مهنية",
              "en": "Professional fees"
            },
            "treatment": {
              "ar": "مصروف الفترة في اندماج أعمال وليس جزءًا من الشهرة.",
              "en": "Period expense in business combination, not goodwill."
            },
            "ref": "IFRS 3:53"
          },
          {
            "item": {
              "ar": "مشروط مصنف ملكية",
              "en": "Equity-classified contingent"
            },
            "treatment": {
              "ar": "لا إعادة قياس؛ التسوية في حقوق الملكية.",
              "en": "No remeasurement; settlement within equity."
            },
            "ref": "IFRS 3:58(a)"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "رسوم ومقابل مشروط التزامي",
              "en": "Fees and liability-classified contingent amount"
            },
            "prompt": {
              "ar": "حالة مستقلة: تكبدت المجموعة 20,000 ريال أتعاب تقييم لاندماج أعمال (دُفعت نقدًا) ولا رسوم إصدار. التزام مقابل مشروط مثبت عند الاقتناء 50,000، وارتفعت قيمته العادلة إلى70,000 بعد الاقتناء بسبب تحقيق نتيجة جديدة. ليس تصحيحًا لحالة سابقة. ما مصروف الفترة والقيود؟",
              "en": "Independent case: group incurs SAR 20,000 valuation fees for a business combination, paid cash; no issuance fees. Contingent consideration liability initially recognised at 50,000, FV rises to 70,000 after acquisition due to new performance. Not a correction of prior conditions. Calculate period expense and entries."
            },
            "calculation": [
              {
                "math": "70,000 − 50,000 = 20,000"
              },
              {
                "math": "20,000 + 20,000 = 40,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "مصروف تقييم",
                  "en": "Valuation expense"
                },
                "debit": 20000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "النقدية",
                  "en": "Cash"
                },
                "debit": 0,
                "credit": 20000
              },
              {
                "account": {
                  "ar": "خسارة إعادة قياس",
                  "en": "Remeasurement loss"
                },
                "debit": 20000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "التزام مقابل مشروط",
                  "en": "Contingent consideration liability"
                },
                "debit": 0,
                "credit": 20000
              }
            ],
            "ref": "IFRS 3:53, 58"
          }
        ],
        "takeaways": [
          {
            "ar": "تكاليف إصدار الملكية المؤهلة تخصم من حقوق الملكية وفق IAS 32؛ تكلفة الدين وفق IFRS 9.",
            "en": "Qualifying equity issue costs reduce equity under IAS 32; debt costs follow IFRS 9."
          },
          {
            "ar": "لا تخلط مكافآت الخدمة بعد الاقتناء بالمقابل المدفوع للبائع.",
            "en": "Do not treat post-acquisition service remuneration automatically as seller consideration."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "فرق سبب الدفع أو التغير أهم من اسمه التعاقدي.",
            "en": "The reason for payment or change matters more than its contractual label."
          },
          "trap": {
            "ar": "لا ترسمل أتعاب الاندماج أو تعيد حساب الشهرة من تغير أداء لاحق.",
            "en": "Do not capitalise deal fees or recalculate goodwill for subsequent performance changes."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "خسارة إعادة قياس المشروط",
                "en": "Contingent remeasurement loss"
              },
              {
                "ar": "إجمالي مصروف المجموعة",
                "en": "Total group expense"
              }
            ],
            "why": {
              "ar": "أتعاب الاقتناء 20,000 مصروف، وتغير مقابل مشروط التزامي من حدث لاحق 20,000 خسارة في ربح/خسارة المجموعة لهذه الحالة. لا تعديل للشهرة؛ ولو كان مصنفًا ملكية فلا إعادة قياس له.",
              "en": "Acquisition fees 20,000 are expensed and post-event liability-classified contingent remeasurement 20,000 is a group P/L loss in this case. No goodwill adjustment; equity-classified would not be remeasured."
            }
          }
        ],
        "exam": {
          "ar": "حدد سبب الدفع والتصنيف وتاريخ المعلومات؛ اعرض مصروف/التزام الفترة منفصلًا عن المقابل.",
          "en": "Identify reason, classification and information date; show period expense/liability separately from consideration."
        },
        "entryModes": [
          "transaction"
        ],
        "reports": [
          null
        ],
        "entryUnits": [
          "sar"
        ]
      }
    },
    {
      "sheet": {
        "id": "ifrs3-measurement-impairment",
        "title": {
          "ar": "فترة القياس واضمحلال الشهرة",
          "en": "Measurement period and goodwill impairment"
        },
        "summary": {
          "ar": "فرّق بين استكمال قياس تاريخ الاقتناء وخسارة نشأت بعده؛ لا تعكس انخفاض الشهرة.",
          "en": "Distinguish completing acquisition-date measurement from later impairment; never reverse goodwill impairment."
        },
        "rules": [
          {
            "title": {
              "ar": "فترة القياس",
              "en": "Measurement period"
            },
            "detail": {
              "ar": "إذا لم يكتمل الحساب، استخدم مبالغ مؤقتة؛ عدّلها بأثر رجعي لمعلومات جديدة عن ظروف قائمة بتاريخ الاقتناء، وعدّل المقارنات عند الضرورة. تنتهي عند اكتمال المعلومات أو أقصى سنة من تاريخ الاقتناء.",
              "en": "Use provisional amounts if incomplete; adjust retrospectively for new information about acquisition-date conditions, including comparatives where necessary. Ends when information is obtained or at most one year from acquisition."
            },
            "ref": "IFRS 3:45–50"
          },
          {
            "title": {
              "ar": "اختبار الشهرة",
              "en": "Goodwill impairment"
            },
            "detail": {
              "ar": "تخصص الشهرة لوحدات توليد النقد المستفيدة؛ يُختبر رصيدها سنويًا وعند مؤشر، ويخصص انخفاض الوحدة أولًا للشهرة ثم للأصول الأخرى وفق حدود IAS 36. لا يعكس انخفاض الشهرة.",
              "en": "Allocate goodwill to benefiting CGUs; test annually and at indicators, allocating CGU impairment to goodwill first and then other assets within IAS 36 limits. Goodwill impairment is never reversed."
            },
            "ref": "IAS 36:80, 90, 104, 124"
          },
          {
            "title": {
              "ar": "NCI والاضمحلال",
              "en": "NCI and impairment"
            },
            "detail": {
              "ar": "مع الشهرة الكاملة، يوزع الانخفاض المنسوب لشهرة التابع على الأم وNCI وفق أسس التخصيص المناسبة. مع الشهرة النسبية، أتمم الشهرة لأغراض اختبار الوحدة ثم أثبت فقط الجزء من خسارة الشهرة المنسوب للشهرة المثبتة، مع معالجة خسائر الأصول الأخرى حسب قواعدها.",
              "en": "For full goodwill, allocate impairment attributable to subsidiary goodwill to parent and NCI on the appropriate basis. For proportionate goodwill, gross up for CGU testing, then recognise only the goodwill loss relating to recognised goodwill; other asset losses follow their rules."
            },
            "ref": "IAS 36:C4–C8"
          }
        ],
        "flow": [
          {
            "ar": "حدد هل المعلومات تخص تاريخ الاقتناء أم حدثًا لاحقًا.",
            "en": "Determine whether information is acquisition-date or later event."
          },
          {
            "ar": "عدّل صافي الأصول والشهرة بأثر رجعي عند تحقق الشروط.",
            "en": "Adjust acquisition net assets/goodwill retrospectively when criteria met."
          },
          {
            "ar": "اختبر الوحدة وقارن القيمة الدفترية بالقابلة للاسترداد.",
            "en": "Test CGU and compare carrying and recoverable amounts."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "داخل الفترة: ظروف قائمة",
              "en": "Within period: existing conditions"
            },
            "treatment": {
              "ar": "تعديل مبالغ مؤقتة في تاريخ الاقتناء؛ أثر للشهرة.",
              "en": "Adjust acquisition-date provisional amounts; goodwill effect."
            },
            "ref": "IFRS 3:45–49"
          },
          {
            "item": {
              "ar": "حدث جديد/انخفاض لاحق",
              "en": "New event/later impairment"
            },
            "treatment": {
              "ar": "ليس تعديل فترة قياس؛ طبق المعالجة اللاحقة الملائمة.",
              "en": "Not a measurement-period adjustment; apply relevant subsequent accounting."
            },
            "ref": "IFRS 3:50, 58; IAS 36:104"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "المبلغ المؤقت وDTL",
              "en": "Provisional amount and DTL"
            },
            "prompt": {
              "ar": "حالة مستقلة: اقتناء 100%، شهرة مؤقتة 200,000 ريال. بعد ستة أشهر من الاقتناء استُكملت معلومات عن أصل موجود عند تاريخ الاقتناء، تزيد قيمته العادلة حينئذ 100,000، مع أساس ضريبي ثابت ومعدل 25%. لا فروق أخرى. احسب تصحيح الشهرة في تاريخ الاقتناء فقط.",
              "en": "Independent case: 100% acquisition, provisional goodwill SAR 200,000. Six months later new information about an asset present on acquisition date establishes a 100,000 FV increase at that date, unchanged tax base and 25% rate. No other adjustments. Compute acquisition-date goodwill correction only."
            },
            "calculation": [
              {
                "math": "100,000 × 25% = 25,000"
              },
              {
                "math": "100,000 − 25,000 = 75,000"
              },
              {
                "math": "200,000 − 75,000 = 125,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "الأصل المحدد",
                  "en": "Identifiable asset"
                },
                "debit": 100000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "DTL",
                  "en": "DTL"
                },
                "debit": 0,
                "credit": 25000
              },
              {
                "account": {
                  "ar": "الشهرة",
                  "en": "Goodwill"
                },
                "debit": 0,
                "credit": 75000
              }
            ],
            "ref": "IFRS 3:45–49; IAS 12:19"
          },
          {
            "title": {
              "ar": "انخفاض وحدة توليد نقد",
              "en": "CGU impairment"
            },
            "prompt": {
              "ar": "حالة مستقلة أخرى: وحدة توليد نقد مملوكة بالكامل للمجموعة، قيمة دفترية 500,000 ريال تشمل شهرة مثبتة 125,000. القابلة للاسترداد 460,000. لا انخفاض لأصل منفرد قبل اختبار الوحدة، ولا أثر ضريبي في المثال. احسب الخسارة والقيمة الدفترية للشهرة بعدها.",
              "en": "Separate independent case: wholly owned group CGU carrying amount SAR 500,000 including recognised goodwill 125,000. Recoverable amount 460,000. No individual-asset impairment before CGU test and tax omitted. Calculate impairment and goodwill carrying amount afterwards."
            },
            "calculation": [
              {
                "math": "500,000 − 460,000 = 40,000"
              },
              {
                "math": "125,000 − 40,000 = 85,000"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "خسارة انخفاض قيمة",
                  "en": "Impairment loss"
                },
                "debit": 40000,
                "credit": 0
              },
              {
                "account": {
                  "ar": "الشهرة",
                  "en": "Goodwill"
                },
                "debit": 0,
                "credit": 40000
              }
            ],
            "ref": "IAS 36:90, 104, 124; IFRS 3:B63(a)"
          }
        ],
        "takeaways": [
          {
            "ar": "بعد فترة القياس عالج الأخطاء وفق IAS 8 لا كتقديرات مؤقتة مفتوحة.",
            "en": "After measurement period correct errors under IAS 8 rather than keeping provisional amounts open."
          },
          {
            "ar": "مع NCI النسبي يختلف اختبار الشهرة عن توزيع الخسارة المثبتة؛ راجع IAS 36 Appendix C.",
            "en": "With proportionate NCI the goodwill testing base differs from allocation of recognised impairment; review IAS 36 Appendix C."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "زمن وسبب المعلومة يحددان مكان الأثر: الشهرة عند الاقتناء أو الربح اللاحق.",
            "en": "Timing and cause determine acquisition goodwill adjustment versus subsequent profit impact."
          },
          "trap": {
            "ar": "لا تعتبر كل واقعة خلال سنة تعديلًا لفترة القياس، ولا تعكس خسارة شهرة عند تحسن القيمة.",
            "en": "Do not treat every event within a year as measurement-period adjustment or reverse goodwill impairment."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "DTL",
                "en": "DTL"
              },
              {
                "ar": "زيادة صافي الأصول",
                "en": "Net-assets increase"
              },
              {
                "ar": "الشهرة المعدلة",
                "en": "Adjusted goodwill"
              }
            ],
            "why": {
              "ar": "معلومات تخص تاريخ الاقتناء خلال ستة أشهر؛ تعديل مؤقت بأثر رجعي يزيد الأصل وDTL ويخفض الشهرة 75,000. تُعدّل نتائج ما بعد الاقتناء/المقارنات المتأثرة إن وجدت؛ لا مكسب لاحق لمجرد استكمال القياس.",
              "en": "Acquisition-date information within six months; retrospectively adjust provisional asset and DTL, reducing goodwill by 75,000. Adjust affected post-acquisition results/comparatives where relevant; no later gain merely from completing measurement."
            }
          },
          {
            "steps": [
              {
                "ar": "خسارة انخفاض الوحدة",
                "en": "CGU impairment loss"
              },
              {
                "ar": "الشهرة بعد الانخفاض",
                "en": "Goodwill after impairment"
              }
            ],
            "why": {
              "ar": "يخصص انخفاض الوحدة للشهرة أولًا؛ 40,000 أقل من رصيد الشهرة، فتبقى 85,000. الخسارة لا تعكس لاحقًا. لا NCI في هذه الحالة لأنها مملوكة بالكامل.",
              "en": "Allocate CGU impairment to goodwill first; 40,000 is below goodwill carrying amount, leaving 85,000. Loss is not reversed later. No NCI in this case because CGU is wholly owned."
            }
          }
        ],
        "exam": {
          "ar": "اكتب تاريخ المعلومة والظرف الذي تثبته، ثم جسر الشهرة أو القابلة للاسترداد وتخصيص الخسارة.",
          "en": "State information date and condition evidenced, then goodwill bridge or recoverable amount and loss allocation."
        },
        "entryModes": [
          "adjustment",
          "transaction"
        ],
        "reports": [
          null,
          null
        ],
        "entryUnits": [
          "sar",
          "sar"
        ]
      }
    }
  ],
  "IFRS 10": [
    {
      "sheet": {
        "id": "ifrs10-control-timing",
        "title": {
          "ar": "السيطرة وهيكل المجموعة وتوقيت التجميع",
          "en": "Control, group structure and consolidation timing"
        },
        "summary": {
          "ar": "اختبر القدرة على توجيه الأنشطة والعوائد وعلاقة القدرة بالعوائد؛ ثم حدد تاريخ الدخول والخروج من المجموعة.",
          "en": "Test power, returns and the power-returns link, then identify entry and exit dates from the group."
        },
        "rules": [
          {
            "title": {
              "ar": "ثلاثة عناصر السيطرة",
              "en": "Three control elements"
            },
            "detail": {
              "ar": "يلزم حق حالي يتيح توجيه الأنشطة ذات الصلة، والتعرض لعوائد متغيرة أو حق فيها، والقدرة على استخدام السلطة للتأثير في العوائد؛ تُراجع عند تغير الوقائع.",
              "en": "Requires current power over relevant activities, exposure/right to variable returns, and ability to use power to affect returns; reassess when facts change."
            },
            "ref": "IFRS 10:5–8"
          },
          {
            "title": {
              "ar": "الحقوق الجوهرية والوقائية",
              "en": "Substantive and protective rights"
            },
            "detail": {
              "ar": "الحقوق الجوهرية القابلة للممارسة في الوقت الملائم تؤثر في السلطة؛ الحقوق الوقائية وحدها ليست سلطة، والوكيل لا يسيطر لمجرد صلاحية القرار المفوضة.",
              "en": "Substantive rights exercisable when decisions are needed affect power; protective rights alone do not. An agent does not control merely through delegated decision authority."
            },
            "ref": "IFRS 10:B22–B28, B58–B72"
          },
          {
            "title": {
              "ar": "وقت التجميع والسياسات",
              "en": "Consolidation timing and policies"
            },
            "detail": {
              "ar": "التجميع من اكتساب السيطرة حتى فقدها؛ استخدم سياسات موحدة للعمليات المتماثلة، وتواريخ تقرير متوافقة (وإذا تعذر تاريخ واحد طبّق شروط وفروق الفترة القصوى).",
              "en": "Consolidate from gaining until losing control; use uniform policies for like transactions and aligned reporting dates (if same date impracticable, apply specified adjustments and maximum difference)."
            },
            "ref": "IFRS 10:19–20, B87–B93"
          }
        ],
        "flow": [
          {
            "ar": "ارسم هيكل التصويت والحقوق والأنشطة ذات الصلة.",
            "en": "Map voting, rights and relevant activities."
          },
          {
            "ar": "اختبر العناصر الثلاثة وتاريخ السيطرة.",
            "en": "Test three elements and control date."
          },
          {
            "ar": "حدد نسبة الأم وNCI ونتائج ما قبل/بعد السيطرة.",
            "en": "Determine parent/NCI interests and pre/post-control results."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "تابع",
              "en": "Subsidiary"
            },
            "treatment": {
              "ar": "سيطرة؛ تجمع 100% من البنود وتعرض NCI منفصلة.",
              "en": "Control; consolidate 100% of line items and present NCI separately."
            },
            "ref": "IFRS 10:7, 22, B86"
          },
          {
            "item": {
              "ar": "زميل أو ترتيب مشترك",
              "en": "Associate or joint arrangement"
            },
            "treatment": {
              "ar": "التأثير الهام أو السيطرة المشتركة اختباران مختلفان؛ راجع IAS 28/IFRS 11.",
              "en": "Significant influence or joint control are different tests; see IAS 28/IFRS 11."
            },
            "ref": "IAS 28:3, 16; IFRS 11:7, 15–16"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "نسبة السيطرة وتوقيت النتائج",
              "en": "Control interest and timing of results"
            },
            "prompt": {
              "ar": "حالة مستقلة: في 1 يوليو اقتنت الأم 60% من حقوق تصويت فعلية توجه جميع الأنشطة ذات الصلة، ولا حقوق جوهرية لغيرها؛ تتعرض للعوائد وتوجه الأنشطة للتأثير فيها. ربح التابع الفعلي قبل يوليو 70,000 ريال وبعده 120,000. لا فروق FV أو توزيعات أو ضريبة إضافية. احسب الربح الذي يدخل التجميع ونصيب الأم وNCI.",
              "en": "Independent case: on 1 July parent acquires 60% substantive voting rights directing all relevant activities; no other substantive rights. It has returns exposure and uses power to affect them. Actual subsidiary profit before July 70,000 and after July 120,000. No FV adjustments, dividends or additional tax. Calculate included profit and parent/NCI shares."
            },
            "calculation": [
              {
                "math": "120,000 × 100% = 120,000"
              },
              {
                "math": "120,000 × 60% = 72,000"
              },
              {
                "math": "120,000 × 40% = 48,000"
              },
              {
                "math": "72,000 + 48,000 = 120,000"
              }
            ],
            "journals": [],
            "ref": "IFRS 10:7, 20, B86, B94"
          }
        ],
        "takeaways": [
          {
            "ar": "التغيّر في الوقائع قد يغيّر السيطرة؛ لا تعتمد فقط على رقم التصويت.",
            "en": "Changing facts can change control; do not rely solely on voting percentage."
          },
          {
            "ar": "حقوق السيطرة المشتركة والتأثير الهام ليستا سيطرة منفردة.",
            "en": "Joint control and significant influence are not unilateral control."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "السيطرة تحدد التجميع، ونسبة الملكية تحدد توزيع النتائج لا مقدار البنود الداخلة.",
            "en": "Control determines consolidation; ownership determines attribution, not proportion of included line items."
          },
          "trap": {
            "ar": "لا تجمع 60% من الإيرادات والمصروفات ولا تقسم الربح على الشهور إن توفرت الأرقام الفعلية.",
            "en": "Do not consolidate 60% of revenue/expenses or time-apportion profits when actual amounts exist."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "ربح التابع داخل التجميع",
                "en": "Subsidiary profit included"
              },
              {
                "ar": "المنسوب لمالكي الأم",
                "en": "Parent owners' attribution"
              },
              {
                "ar": "المنسوب لـNCI",
                "en": "NCI attribution"
              },
              {
                "ar": "اختبار التطابق",
                "en": "Attribution check"
              }
            ],
            "why": {
              "ar": "العناصر الثلاثة متحققة من 1 يوليو. أدرج كامل الربح اللاحق لا نسبة 60% فقط، ثم وزعه. الربح الفعلي قبل يوليو يدخل صافي أصول الاقتناء وليس نتيجة المجموعة اللاحقة. هذه ورقة تخصيص، لا قيد منفصل.",
              "en": "All three criteria are met from July 1. Include the full post-control profit, not only 60%, then allocate. Actual prior profit belongs to acquisition net assets, not subsequent group results. Allocation working, not separate journal."
            }
          }
        ],
        "exam": {
          "ar": "ابدأ بورقة النسبة والتاريخ، أكد السيطرة وNCI، ثم حدد النتائج السابقة واللاحقة والتسويات.",
          "en": "Start with group percentage/date, state control and NCI, then pre/post results and adjustments."
        },
        "entryModes": [
          "reconciliation"
        ],
        "reports": [
          null
        ],
        "entryUnits": [
          "sar"
        ]
      }
    },
    {
      "sheet": {
        "id": "ifrs10-consolidated-sfp",
        "title": {
          "ar": "قائمة المركز المالي المجمعة — Q1",
          "en": "Consolidated statement of financial position — Q1"
        },
        "summary": {
          "ar": "ورقة متوازنة: اجمع 100% من أصول والتزامات التابع، واستبعد الاستثمار والداخل، واعرض حقوق الأم وNCI.",
          "en": "Balanced worksheet: combine all subsidiary assets/liabilities, eliminate investment and intra-group balances, present parent equity and NCI."
        },
        "rules": [
          {
            "title": {
              "ar": "التجميع السطري",
              "en": "Line-by-line consolidation"
            },
            "detail": {
              "ar": "اجمع البنود المتماثلة للأصول والالتزامات وحقوق الملكية والإيراد والمصروف؛ استبعد استثمار الأم مقابل حصتها في حقوق التابع حسب IFRS 3 وأثبت الشهرة/NCI.",
              "en": "Combine like items line by line; eliminate parent's investment against related subsidiary equity applying IFRS 3 and recognise goodwill/NCI."
            },
            "ref": "IFRS 10:B86; IFRS 3:32"
          },
          {
            "title": {
              "ar": "حقوق الملكية",
              "en": "Group equity"
            },
            "detail": {
              "ar": "رأس المال من الأم فقط؛ أرباح المجموعة المحتجزة تبدأ من الأم وتضيف حصتها من نتائج التابع بعد الاقتناء بعد التسويات؛ NCI تظهر مستقلة ضمن حقوق الملكية.",
              "en": "Group share capital is parent's only; group retained earnings start with parent's and add its share of adjusted post-acquisition subsidiary results; NCI separately within equity."
            },
            "ref": "IFRS 10:22, B86, B94"
          },
          {
            "title": {
              "ar": "أرصدة داخلية",
              "en": "Intra-group balances"
            },
            "detail": {
              "ar": "استبعد المبالغ المتبادلة بالكامل وصالح الفروق أولًا، ثم اختبر إجمالي الأصول=الالتزامات+الملكية. افصل أثر ضريبة الفروق عند انطباق IAS 12.",
              "en": "Eliminate reciprocal balances in full after reconciliation; verify assets=liabilities+equity. Assess tax impact of differences under IAS 12 where applicable."
            },
            "ref": "IFRS 10:B86(c); IAS 12"
          }
        ],
        "flow": [
          {
            "ar": "W1 الهيكل والتاريخ؛ W2 صافي الأصول عند الاقتناء والإقفال.",
            "en": "W1 group structure/date; W2 net assets at acquisition and closing."
          },
          {
            "ar": "W3 الشهرة؛ W4 NCI؛ W5 الأرباح المحتجزة؛ W6 التسويات الداخلية.",
            "en": "W3 goodwill; W4 NCI; W5 group retained earnings; W6 intragroup adjustments."
          },
          {
            "ar": "انقل كل ورقة إلى سطر القائمة ووازن الإجماليات.",
            "en": "Reference each working to its statement line and balance totals."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "استثمار الأم في التابع",
              "en": "Parent investment in subsidiary"
            },
            "treatment": {
              "ar": "يستبعد في التجميع وتظهر الشهرة إن وجدت.",
              "en": "Eliminate in consolidation; show goodwill if any."
            },
            "ref": "IFRS 10:B86(b); IFRS 3:32"
          },
          {
            "item": {
              "ar": "أرباح التابع قبل الاقتناء",
              "en": "Pre-acquisition subsidiary earnings"
            },
            "treatment": {
              "ar": "جزء من صافي أصول الاقتناء لا حقوق مالكي الأم.",
              "en": "Acquisition net assets rather than parent-owners' group equity."
            },
            "ref": "IFRS 3:32; IFRS 10:B86"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "قائمة مركز مالي كاملة مستقلة",
              "en": "Independent full consolidated SFP"
            },
            "prompt": {
              "ar": "حالة مستقلة (بالألف ريال): الأم تملك 80% منذ بداية العام وتكلفة الاستثمار 780. عند الاقتناء رأسمال التابع500 وأرباحه المحتجزة400 تمثل صافي الأصول العادل900، وNCI نسبي. في نهاية العام قائمة الأم: PPE1500، أصول متداولة خارجية500، ذمة على التابع100، استثمار780؛ التزامات خارجية780، رأس مال1000، أرباح محتجزة1100. قائمة التابع: PPE800، أصول متداولة خارجية600؛ التزامات خارجية300، ذمة للأم100، رأس مال500، أرباح محتجزة500. ذمتان متساويتان؛ لا OCI أو توزيعات أو فروق FV/ضريبة/اضمحلال. المطلوب قائمة المركز المالي للمجموعة مع الأوراق.",
              "en": "Independent case (SAR thousands): parent holds 80% since start of year; investment cost 780. At acquisition subsidiary capital 500 and retained earnings 400 represent FV net assets 900; NCI proportionate. At year-end parent's SFP: PPE 1,500, external current assets 500, due from subsidiary 100, investment 780; external liabilities 780, capital 1,000, retained earnings 1,100. Subsidiary SFP: PPE 800, external current assets 600; external liabilities 300, due to parent 100, capital 500, retained earnings 500. Equal reciprocal balances; no OCI, dividends, FV differences, tax or impairment. Prepare group SFP with workings."
            },
            "calculation": [
              {
                "math": "1,500 + 500 + 100 + 780 = 2,880 = 780 + 1,000 + 1,100"
              },
              {
                "math": "800 + 600 = 1,400 = 300 + 100 + 500 + 500"
              },
              {
                "math": "500 + 400 = 900; 500 + 500 = 1,000; 1,000 − 900 = 100"
              },
              {
                "math": "780 + (900 × 20%) − 900 = 60"
              },
              {
                "math": "(900 × 20%) + (100 × 20%) = 200"
              },
              {
                "math": "1,100 + (100 × 80%) = 1,180"
              },
              {
                "math": "2,880 + 1,400 − 780 − 100 + 60 = 3,460"
              },
              {
                "math": "780 + 300 = 1,080; 1,000 + 1,180 + 200 = 2,380"
              },
              {
                "math": "1,080 + 2,380 = 3,460"
              }
            ],
            "journals": [],
            "ref": "IFRS 10:22, B86, B94; IFRS 3:32"
          }
        ],
        "takeaways": [
          {
            "ar": "توازن القائمة لا يكفي وحده؛ تحقق من تركيب كل سطر.",
            "en": "Balance alone is insufficient; verify every line composition."
          },
          {
            "ar": "NCI جزء من حقوق الملكية المجمعة وليس التزامًا.",
            "en": "NCI is consolidated equity, not a liability."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "تفصل أوراق Q1 القيم عند الاقتناء عن الأرصدة في نهاية الفترة.",
            "en": "Q1 workings separate acquisition values from year-end balances."
          },
          "trap": {
            "ar": "لا تترك الاستثمار أو الذمة الداخلية في القائمة؛ لا تجمع رأس مال التابع أو أرباحه السابقة مع حقوق الأم.",
            "en": "Do not retain investment/internal balance or add subsidiary capital/pre-acquisition profit to parent equity."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "تحقق توازن الأم منفردة (ألف)",
                "en": "Parent balance check (thousands)"
              },
              {
                "ar": "تحقق توازن التابع منفردًا (ألف)",
                "en": "Subsidiary balance check (thousands)"
              },
              {
                "ar": "صافي الأصول عند الاقتناء والإقفال والربح اللاحق",
                "en": "Acquisition/closing net assets and post-acquisition profit"
              },
              {
                "ar": "الشهرة",
                "en": "Goodwill"
              },
              {
                "ar": "NCI عند الإقفال",
                "en": "Closing NCI"
              },
              {
                "ar": "أرباح المجموعة المحتجزة",
                "en": "Group retained earnings"
              },
              {
                "ar": "إجمالي الأصول بعد الاستبعاد",
                "en": "Total assets after elimination"
              },
              {
                "ar": "التزامات وحقوق الملكية بعد التجميع",
                "en": "Consolidated liabilities/equity"
              },
              {
                "ar": "اختبار توازن القائمة",
                "en": "Balance check"
              }
            ],
            "why": {
              "ar": "تجمع 100% من PPE والأصول الخارجية، وتستبعد الاستثمار 780 والذمم الداخلية 100؛ الشهرة 60. حقوق التابع قبل الاقتناء دخلت الشهرة، والربح اللاحق 100 يوزع 80/20. رأس المال فقط للأم؛ NCI 200 ضمن الحقوق. هذه قائمة وورقة تسويات لا قيود جديدة في الدفاتر.",
              "en": "Combine all PPE and external current assets; eliminate investment 780 and reciprocal 100; goodwill 60. Pre-acquisition subsidiary equity enters goodwill and post-acquisition 100 splits 80/20. Parent capital only; NCI 200 within equity. Statement and worksheet, not new ledger entries."
            }
          }
        ],
        "exam": {
          "ar": "ابدأ بجداول W1–W6، انقل إلى القائمة مع مراجع الأوراق، واختبر الفرق النهائي صفرًا حتى لو تعذر إكمال سطر.",
          "en": "Start W1–W6, transfer referenced workings to the statement and reconcile final difference to zero."
        },
        "entryModes": [
          "reconciliation"
        ],
        "reports": [
          {
            "title": {
              "ar": "قائمة المركز المالي المجمعة (ألف ريال)",
              "en": "Consolidated statement of financial position (SAR thousands)"
            },
            "unit": {
              "ar": "ألف ريال",
              "en": "SAR thousands"
            },
            "rows": [
              {
                "label": {
                  "ar": "PPE",
                  "en": "PPE"
                },
                "total": false,
                "values": [
                  2300
                ]
              },
              {
                "label": {
                  "ar": "الأصول المتداولة الخارجية",
                  "en": "External current assets"
                },
                "total": false,
                "values": [
                  1100
                ]
              },
              {
                "label": {
                  "ar": "الشهرة",
                  "en": "Goodwill"
                },
                "total": false,
                "values": [
                  60
                ]
              },
              {
                "label": {
                  "ar": "إجمالي الأصول",
                  "en": "Total assets"
                },
                "total": true,
                "values": [
                  3460
                ]
              },
              {
                "label": {
                  "ar": "الالتزامات الخارجية",
                  "en": "External liabilities"
                },
                "total": false,
                "values": [
                  1080
                ]
              },
              {
                "label": {
                  "ar": "رأس مال الأم",
                  "en": "Parent share capital"
                },
                "total": false,
                "values": [
                  1000
                ]
              },
              {
                "label": {
                  "ar": "الأرباح المحتجزة",
                  "en": "Group retained earnings"
                },
                "total": false,
                "values": [
                  1180
                ]
              },
              {
                "label": {
                  "ar": "NCI",
                  "en": "NCI"
                },
                "total": false,
                "values": [
                  200
                ]
              },
              {
                "label": {
                  "ar": "إجمالي حقوق الملكية",
                  "en": "Total equity"
                },
                "total": true,
                "values": [
                  2380
                ]
              },
              {
                "label": {
                  "ar": "إجمالي الالتزامات وحقوق الملكية",
                  "en": "Total liabilities and equity"
                },
                "total": true,
                "values": [
                  3460
                ]
              }
            ],
            "columns": [
              {
                "ar": "المبلغ",
                "en": "Amount"
              }
            ]
          }
        ],
        "entryUnits": [
          "thousands"
        ]
      }
    },
    {
      "sheet": {
        "id": "ifrs10-consolidated-pl-oci",
        "title": {
          "ar": "قائمة الربح أو الخسارة وOCI المجمعة",
          "en": "Consolidated profit or loss and OCI"
        },
        "summary": {
          "ar": "أدرج نتائج التابع من السيطرة، استبعد التعاملات الداخلية ثم وزع الربح وOCI والربح الشامل.",
          "en": "Include subsidiary results from control, eliminate intragroup activity, then attribute profit, OCI and total comprehensive income."
        },
        "rules": [
          {
            "title": {
              "ar": "نتائج ما بعد الاقتناء",
              "en": "Post-acquisition results"
            },
            "detail": {
              "ar": "تجمع الإيرادات والمصروفات من تاريخ السيطرة حتى فقدها، بعد توحيد السياسات واستخدام قيم الاقتناء لحساب المصروفات مثل الإهلاك.",
              "en": "Include income/expenses from control until loss of control, after uniform policies and expense calculations using acquisition-date values such as depreciation."
            },
            "ref": "IFRS 10:20, B87–B88"
          },
          {
            "title": {
              "ar": "استبعاد الداخلية",
              "en": "Eliminate intragroup"
            },
            "detail": {
              "ar": "استبعد الإيراد/المصروف الداخلي بالكامل، حتى دون ربح غير محقق إذا بيعت البضاعة للخارج؛ الربح غير المحقق يتطلب تعديلًا إضافيًا.",
              "en": "Eliminate intragroup income/expense in full even without URP if goods were sold externally; unrealised profits require additional adjustment."
            },
            "ref": "IFRS 10:B86(c)"
          },
          {
            "title": {
              "ar": "التخصيص بعد التجميع",
              "en": "Attribution after consolidation"
            },
            "detail": {
              "ar": "خصص الربح أو الخسارة وكل مكوّن OCI إلى مالكي الأم وNCI حتى لو نتج عجز في NCI؛ قدم المجاميع الفرعية حسب متطلبات العرض.",
              "en": "Attribute profit/loss and every OCI component to parent owners and NCI even if NCI becomes deficit; show subtotals under applicable presentation requirements."
            },
            "ref": "IFRS 10:B94; IFRS 18"
          }
        ],
        "flow": [
          {
            "ar": "خذ أرقام الأم كاملة والتابع للفترة بعد السيطرة.",
            "en": "Take full parent figures and post-control subsidiary figures."
          },
          {
            "ar": "استبعد الداخلية وتسويات FV والربح غير المحقق والضريبة عند الانطباق.",
            "en": "Eliminate intragroup, FV, URP and tax effects where applicable."
          },
          {
            "ar": "احسب الربح وOCI الشامل ووزع على مالكي الأم وNCI.",
            "en": "Calculate profit/OCI/total and attribute to parent owners/NCI."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "استبعاد مبيعات داخلية",
              "en": "Intragroup sale elimination"
            },
            "treatment": {
              "ar": "أخفض الإيراد وتكلفة المبيعات بنفس القيمة إذا بيعت البضاعة كلها للخارج قبل الإقفال.",
              "en": "Reduce revenue and cost of sales equally where all goods are sold externally before closing."
            },
            "ref": "IFRS 10:B86(c)"
          },
          {
            "item": {
              "ar": "NCI",
              "en": "NCI"
            },
            "treatment": {
              "ar": "النسبة من الربح وOCI المعدلين للتابع بعد الاقتناء، لا من إيراد المجموعة.",
              "en": "Share of adjusted subsidiary post-acquisition profit and OCI, not group revenue."
            },
            "ref": "IFRS 10:B94"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "قائمة ربح وOCI كاملة مستقلة",
              "en": "Independent consolidated P/L and OCI"
            },
            "prompt": {
              "ar": "حالة مستقلة بالألف ريال: الأم تملك 80% من 1 يوليو. أرقام الأم السنوية: إيراد1000، تكلفة مبيعات600، مصروف تشغيل150، ضريبة50، OCI30 صافي الضريبة. أرقام التابع الفعلية من يوليو: إيراد400، تكلفة220، مصروف تشغيل100، ضريبة20، OCI10 صافي الضريبة. ضمن الأرقام مبيعات الأم للتابع50 خلال فترة السيطرة (تكلفتها30)، وباع التابع كل البضاعة للخارج قبل الإقفال، لذا لا URP. لا دخل استثمار/تمويل أو توزيعات أو فروق أخرى؛ لا أثر ضريبي إضافي من الاستبعاد. المطلوب القائمة المجمعة وتخصيص النتائج.",
              "en": "Independent case in SAR thousands: parent holds 80% from July 1. Parent annual figures: revenue 1,000, cost of sales 600, operating expenses 150, tax 50, OCI 30 net of tax. Actual subsidiary figures from July: revenue 400, cost 220, operating expenses 100, tax 20, OCI 10 net of tax. Includes parent sales to subsidiary 50 during control period (parent cost 30); all goods sold externally by year-end, no URP. No investing/financing income/expense, dividends or other adjustments; no extra tax from elimination. Prepare consolidated statement and attribution."
            },
            "calculation": [
              {
                "math": "1,000 + 400 − 50 = 1,350"
              },
              {
                "math": "600 + 220 − 50 = 770"
              },
              {
                "math": "150 + 100 = 250; 1,350 − 770 − 250 = 330"
              },
              {
                "math": "50 + 20 = 70; 330 − 70 = 260"
              },
              {
                "math": "(400 − 220 − 100 − 20) × 20% = 12; 260 − 12 = 248"
              },
              {
                "math": "30 + 10 = 40; 10 × 20% = 2; 40 − 2 = 38"
              },
              {
                "math": "260 + 40 = 300; 248 + 38 = 286; 12 + 2 = 14"
              }
            ],
            "journals": [],
            "ref": "IFRS 10:20, B86–B88, B94; IFRS 18"
          }
        ],
        "takeaways": [
          {
            "ar": "إذا بقي مخزون داخلي أضف تسوية الربح غير المحقق إلى استبعاد البيع.",
            "en": "If intra-group inventory remains, add URP adjustment to sale elimination."
          },
          {
            "ar": "العرض يفرق الربح عن OCI ولا يغير أساس تخصيص IFRS 10.",
            "en": "Presentation separates profit from OCI without changing IFRS 10 attribution."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "إزالة التداول الداخلي تمنع إظهار نشاط المجموعة مع نفسها.",
            "en": "Removing intragroup trading prevents the group reporting activity with itself."
          },
          "trap": {
            "ar": "لا تستبعد تكلفة البائع الأصلية بدل قيمة البيع الداخلي، ولا تُهمل تخصيص OCI.",
            "en": "Do not eliminate seller's original cost instead of intragroup selling price, or omit OCI attribution."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "إيراد المجموعة",
                "en": "Group revenue"
              },
              {
                "ar": "تكلفة المجموعة",
                "en": "Group cost of sales"
              },
              {
                "ar": "المصروف والربح التشغيلي/قبل الضريبة",
                "en": "Expenses and operating/profit before tax"
              },
              {
                "ar": "الضريبة والربح",
                "en": "Tax and profit"
              },
              {
                "ar": "تخصيص الربح: NCI ثم الأم",
                "en": "Profit attribution: NCI then parent"
              },
              {
                "ar": "OCI وتخصيصه",
                "en": "OCI and attribution"
              },
              {
                "ar": "إجمالي الدخل الشامل وتخصيصه",
                "en": "Total comprehensive income and attribution"
              }
            ],
            "why": {
              "ar": "يُستبعد 50 من الإيراد والتكلفة دون تأثير ربح صافٍ لأن البضاعة كلها خرجت للمجموعة. يخص NCI ربح التابع اللاحق 60×20%=12 وOCI 10×20%=2؛ لا نستخدم 20% من ربح المجموعة. لا أرقام للتابع قبل السيطرة تدخل القائمة. هذه ورقة قائمة مجمعة، لا قيد جديد.",
              "en": "Eliminate 50 from revenue and cost without net profit effect because all goods left group. NCI gets 20% of subsidiary post-control profit 60=12 and OCI 10=2, not 20% of group profit. No pre-control subsidiary figures enter. Consolidated statement worksheet, not a new journal."
            }
          }
        ],
        "exam": {
          "ar": "اعرض الأعمدة للأم والتابع بعد السيطرة والتسويات، ثم إجمالي الربح/OCI ونسب التخصيص.",
          "en": "Show parent, post-control subsidiary and adjustment columns, then profit/OCI totals and attribution."
        },
        "entryModes": [
          "reconciliation"
        ],
        "reports": [
          {
            "title": {
              "ar": "قائمة الربح أو الخسارة وOCI (ألف ريال)",
              "en": "Consolidated P/L and OCI (SAR thousands)"
            },
            "unit": {
              "ar": "ألف ريال",
              "en": "SAR thousands"
            },
            "rows": [
              {
                "label": {
                  "ar": "الإيراد",
                  "en": "Revenue"
                },
                "total": false,
                "values": [
                  1350
                ]
              },
              {
                "label": {
                  "ar": "تكلفة المبيعات",
                  "en": "Cost of sales"
                },
                "total": false,
                "values": [
                  -770
                ]
              },
              {
                "label": {
                  "ar": "مجمل الربح",
                  "en": "Gross profit"
                },
                "total": true,
                "values": [
                  580
                ]
              },
              {
                "label": {
                  "ar": "مصروف تشغيل",
                  "en": "Operating expenses"
                },
                "total": false,
                "values": [
                  -250
                ]
              },
              {
                "label": {
                  "ar": "الربح التشغيلي",
                  "en": "Operating profit"
                },
                "values": [
                  330
                ],
                "total": true
              },
              {
                "label": {
                  "ar": "الربح قبل التمويل وضريبة الدخل",
                  "en": "Profit before financing and income tax"
                },
                "values": [
                  330
                ],
                "total": true
              },
              {
                "label": {
                  "ar": "الربح قبل الضريبة",
                  "en": "Profit before income tax"
                },
                "values": [
                  330
                ],
                "total": true
              },
              {
                "label": {
                  "ar": "ضريبة الدخل",
                  "en": "Income tax"
                },
                "total": false,
                "values": [
                  -70
                ]
              },
              {
                "label": {
                  "ar": "الربح",
                  "en": "Profit"
                },
                "total": true,
                "values": [
                  260
                ]
              },
              {
                "label": {
                  "ar": "منسوب لمالكي الأم",
                  "en": "Attributable to parent owners"
                },
                "total": false,
                "values": [
                  248
                ]
              },
              {
                "label": {
                  "ar": "منسوب لـNCI",
                  "en": "Attributable to NCI"
                },
                "total": false,
                "values": [
                  12
                ]
              },
              {
                "label": {
                  "ar": "OCI صافي الضريبة",
                  "en": "Other comprehensive income net of tax"
                },
                "total": false,
                "values": [
                  40
                ]
              },
              {
                "label": {
                  "ar": "OCI مالكي الأم",
                  "en": "OCI attributable to parent owners"
                },
                "total": false,
                "values": [
                  38
                ]
              },
              {
                "label": {
                  "ar": "OCI NCI",
                  "en": "OCI attributable to NCI"
                },
                "total": false,
                "values": [
                  2
                ]
              },
              {
                "label": {
                  "ar": "إجمالي الدخل الشامل",
                  "en": "Total comprehensive income"
                },
                "total": true,
                "values": [
                  300
                ]
              },
              {
                "label": {
                  "ar": "منسوب لمالكي الأم",
                  "en": "TCI attributable to parent owners"
                },
                "total": false,
                "values": [
                  286
                ]
              },
              {
                "label": {
                  "ar": "منسوب لـNCI",
                  "en": "TCI attributable to NCI"
                },
                "total": false,
                "values": [
                  14
                ]
              }
            ],
            "columns": [
              {
                "ar": "المبلغ",
                "en": "Amount"
              }
            ]
          }
        ],
        "entryUnits": [
          "thousands"
        ]
      }
    },
    {
      "sheet": {
        "id": "ifrs10-intragroup-balances",
        "title": {
          "ar": "الذمم والقروض والفوائد والتوزيعات الداخلية",
          "en": "Intragroup balances, loans, interest and dividends"
        },
        "summary": {
          "ar": "صالح الأرصدة الداخلية أولًا، ثم استبعد المطالبات والمداخيل المتقابلة بالكامل؛ لا تلغِ حصة أطراف خارج المجموعة.",
          "en": "Reconcile internal balances, then eliminate reciprocal claims and income in full; do not eliminate external interests."
        },
        "rules": [
          {
            "title": {
              "ar": "الأرصدة والعمليات",
              "en": "Balances and transactions"
            },
            "detail": {
              "ar": "تُستبعد أصول والتزامات وإيرادات ومصروفات وتدفقات المجموعة مع نفسها بالكامل. إذا اختلفت الذمم بسبب نقد أو بضاعة بالطريق صحح توقيت الاعتراف أولًا.",
              "en": "Eliminate intragroup assets, liabilities, income, expenses and cash flows in full. Reconcile differing balances for cash/goods in transit before elimination."
            },
            "ref": "IFRS 10:B86(c)"
          },
          {
            "title": {
              "ar": "الفوائد والقروض",
              "en": "Loans and interest"
            },
            "detail": {
              "ar": "للداخل أزل أصل القرض والتزامه والفوائد المتقابلة والاستحقاقات الداخلية. افحص فرق القيم أو أي تسوية قبل الصافي؛ لا تمس تمويلًا لطرف خارجي.",
              "en": "Remove internal loan asset/liability, reciprocal interest income/expense and accruals. Reconcile valuation differences before elimination; leave third-party financing."
            },
            "ref": "IFRS 10:B86(c)"
          },
          {
            "title": {
              "ar": "التوزيعات",
              "en": "Dividends"
            },
            "detail": {
              "ar": "توزيعات التابع التي تتلقاها الأم داخلية؛ تلغى من دخل الأم ويُستعاد تخصيص التوزيع الداخلي في ورقة حقوق التابع. توزيعات NCI خارجية وتخفض NCI؛ لا تلغيها.",
              "en": "Subsidiary dividends received by parent are internal; eliminate parent dividend income and reverse corresponding internal distribution in subsidiary equity working. NCI dividends are external and reduce NCI; do not eliminate them."
            },
            "ref": "IFRS 10:B86(c), B94"
          }
        ],
        "flow": [
          {
            "ar": "صالح الطرفين وحدد فروق التوقيت.",
            "en": "Match parties and identify timing differences."
          },
          {
            "ar": "استبعد الأصول والالتزامات والإيرادات المتقابلة بالكامل.",
            "en": "Eliminate reciprocal assets/liabilities and income/expense in full."
          },
          {
            "ar": "افصل الأطراف الخارجية وأثر الضريبة والملكية عند انطباقها.",
            "en": "Separate external parties and tax/equity effects where relevant."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "توزيع للأم",
              "en": "Dividend to parent"
            },
            "treatment": {
              "ar": "يُستبعد دخل الأم والجزء المقابل الداخلي.",
              "en": "Eliminate parent income and matching internal distribution."
            },
            "ref": "IFRS 10:B86(c)"
          },
          {
            "item": {
              "ar": "توزيع لـNCI",
              "en": "Dividend to NCI"
            },
            "treatment": {
              "ar": "خارج المجموعة؛ يقلل NCI ولا يُلغى.",
              "en": "External; reduces NCI and is not eliminated."
            },
            "ref": "IFRS 10:B94"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "قرض وفائدة وتوزيع داخلي",
              "en": "Internal loan, interest and dividend"
            },
            "prompt": {
              "ar": "حالة مستقلة بالألف ريال: تقرض الأم التابع 100 لمدة سنة، فائدة 8% مستحقة غير مدفوعة؛ يسجل الطرفان 100 أصل/التزام و8 ذمة/التزام وفائدة. تملك الأم 80%؛ وزع التابع 20 خلال السنة، قبضت الأم 16 وسجلته دخلًا، و4 إلى NCI. لا فروق أو ضريبة في المثال. اكتب تسويات التجميع.",
              "en": "Independent case in SAR thousands: parent lends subsidiary 100 for a year at 8% interest accrued unpaid; both record 100 asset/liability and 8 accrual and interest income/expense. Parent owns 80%; subsidiary paid dividend 20, parent received 16 recorded as income and NCI received 4. No differences/tax in example. Show consolidation adjustments."
            },
            "calculation": [
              {
                "math": "100 × 8% = 8"
              },
              {
                "math": "20 × 80% = 16"
              },
              {
                "math": "20 × 20% = 4"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "التزام قرض داخلي",
                  "en": "Internal loan liability"
                },
                "debit": 100,
                "credit": 0
              },
              {
                "account": {
                  "ar": "أصل قرض داخلي",
                  "en": "Internal loan asset"
                },
                "debit": 0,
                "credit": 100
              },
              {
                "account": {
                  "ar": "فائدة داخلية مستحقة دفع",
                  "en": "Internal interest payable"
                },
                "debit": 8,
                "credit": 0
              },
              {
                "account": {
                  "ar": "فائدة داخلية مستحقة قبض",
                  "en": "Internal interest receivable"
                },
                "debit": 0,
                "credit": 8
              },
              {
                "account": {
                  "ar": "دخل فائدة داخلي",
                  "en": "Internal interest income"
                },
                "debit": 8,
                "credit": 0
              },
              {
                "account": {
                  "ar": "مصروف فائدة داخلي",
                  "en": "Internal interest expense"
                },
                "debit": 0,
                "credit": 8
              },
              {
                "account": {
                  "ar": "دخل توزيع في الأم",
                  "en": "Parent dividend income"
                },
                "debit": 16,
                "credit": 0
              },
              {
                "account": {
                  "ar": "توزيع داخلي على حقوق التابع",
                  "en": "Internal dividend distribution in subsidiary equity"
                },
                "debit": 0,
                "credit": 16
              }
            ],
            "ref": "IFRS 10:B86(c), B94"
          },
          {
            "title": {
              "ar": "نقد بالطريق ومصالحة الذمم",
              "en": "Cash in transit and balance reconciliation"
            },
            "prompt": {
              "ar": "حالة مستقلة بالألف ريال: ذمة الأم على التابع 60؛ ذمة التابع للأم 50 لأن التابع أرسل10 قبل نهاية السنة وسجلها لكن الأم لم تستلمها حتى بعد الإقفال. افترض تحقق شروط اعتبار النقد بالطريق أصل المجموعة وعدم وجود فروق أخرى. صالح واستبعد.",
              "en": "Separate case in SAR thousands: parent's trade receivable from subsidiary 60; subsidiary payable 50 because subsidiary sent 10 before year-end, recorded by subsidiary but not received by parent until after closing. Assume cash in transit meets group asset criteria and no other differences. Reconcile and eliminate."
            },
            "calculation": [
              {
                "math": "60 − 10 = 50"
              },
              {
                "math": "50 − 50 = 0"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "نقد بالطريق",
                  "en": "Cash in transit"
                },
                "debit": 10,
                "credit": 0
              },
              {
                "account": {
                  "ar": "ذمة الأم الداخلية",
                  "en": "Parent internal receivable"
                },
                "debit": 0,
                "credit": 10
              },
              {
                "account": {
                  "ar": "ذمة التابع الداخلية",
                  "en": "Subsidiary internal payable"
                },
                "debit": 50,
                "credit": 0
              },
              {
                "account": {
                  "ar": "ذمة الأم الداخلية",
                  "en": "Parent internal receivable"
                },
                "debit": 0,
                "credit": 50
              }
            ],
            "ref": "IFRS 10:B86(c)"
          }
        ],
        "takeaways": [
          {
            "ar": "استبعاد قرض وفائدة داخلي لا يلغي التزام المجموعة للممول الخارجي.",
            "en": "Eliminating internal loan/interest does not remove external lender liability."
          },
          {
            "ar": "أثر ضريبي من فروق مؤقتة داخلية يُفحص عند انطباق IAS 12؛ تجاهل الضريبة هنا افتراض المثال.",
            "en": "Assess tax effects of intragroup temporary differences under IAS 12 where applicable; tax omitted only in these facts."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "الكيان المجمع لا يطالب نفسه نقدًا أو دينًا.",
            "en": "The consolidated entity cannot owe itself cash or debt."
          },
          "trap": {
            "ar": "لا تستبعد توزيع NCI، ولا تفرض صفرًا على ذمم مختلفة قبل معرفة سبب الفرق.",
            "en": "Do not eliminate NCI dividend or force unmatched balances to zero before investigating differences."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "الفائدة الداخلية الواجب استبعادها",
                "en": "Internal interest to eliminate"
              },
              {
                "ar": "توزيع داخلي",
                "en": "Internal dividend"
              },
              {
                "ar": "توزيع خارجي باقٍ",
                "en": "External dividend retained"
              }
            ],
            "why": {
              "ar": "أزل القرض والفائدة المستحقة ونتيجتها المتقابلة؛ ألغِ دخل الأم 16 مقابل التوزيع الداخلي المسجل على حقوق التابع. الـ4 الخارجة إلى NCI تبقى تخفيضًا لـNCI. ورقة التسويات بالألف؛ لا ترحل إلى الدفاتر المنفصلة.",
              "en": "Eliminate loan, interest accrual and reciprocal income/expense; remove parent income 16 against subsidiary's corresponding internal distribution of equity. External 4 remains reduction of NCI. Worksheet in thousands; not posted to separate ledgers."
            }
          },
          {
            "steps": [
              {
                "ar": "الذمة بعد الاعتراف بالنقد بالطريق",
                "en": "Receivable after cash-in-transit adjustment"
              },
              {
                "ar": "الذمة الداخلية المتبقية",
                "en": "Remaining internal balance"
              }
            ],
            "why": {
              "ar": "في ورقة المجموعة، زِد النقد بالطريق وخفض ذمة الأم10 حتى تتطابق الذمتان50؛ ثم استبعدهما. ليس مقبولًا ترك فرق10 داخليًا غير مفسر؛ ولا تكرر قيد دفع التابع.",
              "en": "In group working recognise cash in transit and reduce parent receivable by 10 to reconcile both balances at 50; then eliminate. Do not leave an unexplained internal 10 or duplicate subsidiary payment entry."
            }
          }
        ],
        "exam": {
          "ar": "اعرض مطابقة الطرفين، تسوية النقد/البضاعة بالطريق، ثم الاستبعاد وأثر التوزيعات على NCI.",
          "en": "Show reciprocal reconciliation, transit adjustment, then elimination and NCI dividend impact."
        },
        "entryModes": [
          "adjustment",
          "adjustment"
        ],
        "reports": [
          null,
          null
        ],
        "entryUnits": [
          "thousands",
          "thousands"
        ]
      }
    },
    {
      "sheet": {
        "id": "ifrs10-inventory-urp",
        "title": {
          "ar": "الربح غير المحقق في المخزون — اتجاه البيع",
          "en": "Inventory URP — direction of sale"
        },
        "summary": {
          "ar": "استبعد البيع الداخلي كاملًا ثم الربح الموجود في مخزون لم يخرج للمجموعة؛ انسب الربح للبائع.",
          "en": "Eliminate internal sale in full and then profit remaining in unsold group inventory; attribute profit adjustment to seller."
        },
        "rules": [
          {
            "title": {
              "ar": "استبعاد البيع",
              "en": "Sale elimination"
            },
            "detail": {
              "ar": "أزل قيمة الإيراد الداخلي ومقابلها من تكلفة المبيعات أو المشتريات؛ لا تستبعد تكلفة البائع الأصلية وحدها.",
              "en": "Remove internal revenue and matching cost/purchases; do not use seller's original cost alone."
            },
            "ref": "IFRS 10:B86(c)"
          },
          {
            "title": {
              "ar": "الربح غير المحقق",
              "en": "Unrealised profit"
            },
            "detail": {
              "ar": "احسب الربح الداخلي في الجزء الموجود بالمخزون عند الإقفال، حسب أساس الربح المعطى (هامش من البيع أو نسبة على التكلفة)، واخفض المخزون وربح المجموعة.",
              "en": "Compute internal profit in inventory remaining at closing using stated basis (margin on sales or markup on cost); reduce inventory and group profit."
            },
            "ref": "IFRS 10:B86(c); IAS 2:9"
          },
          {
            "title": {
              "ar": "اتجاه الربح",
              "en": "Direction and NCI"
            },
            "detail": {
              "ar": "البيع من الأم للتابع يخفض أرباح الأم، ومن التابع للأم يخفض أرباح التابع المعدلة التي توزع على الأم وNCI؛ استبعد الربح بالكامل لا بنسبة الملكية. افحص أثر الضريبة المؤجلة.",
              "en": "Downstream sale reduces parent profit; upstream sale reduces adjusted subsidiary profit attributable to parent/NCI. Eliminate URP in full, not by ownership percentage. Assess deferred tax."
            },
            "ref": "IFRS 10:B86(c), B94; IAS 12"
          }
        ],
        "flow": [
          {
            "ar": "حدد البائع والربح الداخلي الكلي.",
            "en": "Identify seller and total intragroup profit."
          },
          {
            "ar": "احسب الجزء الباقي في المخزون والقيمة المنفذة.",
            "en": "Compute unsold portion and unrealised amount."
          },
          {
            "ar": "استبعد البيع والربح وصِله بأرباح الأم أو التابع.",
            "en": "Eliminate sale/profit and link to parent or subsidiary earnings."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "Downstream من الأم",
              "en": "Downstream from parent"
            },
            "treatment": {
              "ar": "كل URP يخفض ربح الأم؛ لا ينقص NCI بسبب هذا الربح.",
              "en": "All URP reduces parent profit; no NCI reduction from this profit."
            },
            "ref": "IFRS 10:B86(c), B94"
          },
          {
            "item": {
              "ar": "Upstream من التابع",
              "en": "Upstream from subsidiary"
            },
            "treatment": {
              "ar": "URP يخفض ربح التابع ثم النسبة المنسوبة لـNCI.",
              "en": "URP reduces subsidiary profit then NCI attribution."
            },
            "ref": "IFRS 10:B86(c), B94"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "بيعان متعاكسان ومخزون متبقٍ",
              "en": "Two directions with closing inventory"
            },
            "prompt": {
              "ar": "حالة مستقلة بالألف ريال: الأم تملك 80%. باعت الأم للتابع بضاعة بـ60 تكلفتها40، ربعها بقي بمخزون التابع. وباع التابع للأم بضاعة أخرى بـ80 تكلفتها60، ربعها بقي بمخزون الأم. العمليات بعد الاقتناء، لا ضريبة أو فروق أخرى في المثال. احسب تسويات المبيعات والتكلفة والمخزون وأثر NCI.",
              "en": "Independent case in SAR thousands: parent holds 80%. Parent sells goods to subsidiary for 60 costing 40, one-quarter remains in subsidiary inventory. Subsidiary sells other goods to parent for 80 costing 60, one-quarter remains in parent inventory. Post-acquisition transactions; tax and other effects omitted. Compute sales/cost/inventory adjustments and NCI impact."
            },
            "calculation": [
              {
                "math": "60 + 80 = 140"
              },
              {
                "math": "(60 − 40) × 25% = 5"
              },
              {
                "math": "(80 − 60) × 25% = 5"
              },
              {
                "math": "5 + 5 = 10"
              },
              {
                "math": "5 × 20% = 1"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "إيراد مبيعات داخلية",
                  "en": "Internal sales revenue"
                },
                "debit": 140,
                "credit": 0
              },
              {
                "account": {
                  "ar": "تكلفة المبيعات",
                  "en": "Cost of sales"
                },
                "debit": 0,
                "credit": 140
              },
              {
                "account": {
                  "ar": "تكلفة المبيعات — URP الأم",
                  "en": "Cost of sales — downstream URP"
                },
                "debit": 5,
                "credit": 0
              },
              {
                "account": {
                  "ar": "المخزون",
                  "en": "Inventory"
                },
                "debit": 0,
                "credit": 5
              },
              {
                "account": {
                  "ar": "تكلفة المبيعات — URP التابع",
                  "en": "Cost of sales — upstream URP"
                },
                "debit": 5,
                "credit": 0
              },
              {
                "account": {
                  "ar": "المخزون",
                  "en": "Inventory"
                },
                "debit": 0,
                "credit": 5
              }
            ],
            "ref": "IFRS 10:B86(c), B94; IAS 2:9; IAS 12"
          }
        ],
        "takeaways": [
          {
            "ar": "إذا بيعت البضاعة بالكامل للخارج فلا URP نهائي لكن البيع الداخلي يُستبعد.",
            "en": "All goods sold externally means no closing URP but internal sale still eliminated."
          },
          {
            "ar": "استبعاد الربح بالكامل يسبق تخصيص NCI.",
            "en": "Eliminate full profit before NCI attribution."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "المجموعة لم تكسب من نفسها؛ الربح يصبح محققًا عند البيع للخارج.",
            "en": "Group cannot profit from itself; profit is realised on external sale."
          },
          "trap": {
            "ar": "لا تخلط هامش الربح على سعر البيع بنسبة الربح على التكلفة، ولا تضرب الاستبعاد في 80%.",
            "en": "Do not confuse sales margin with markup on cost or multiply URP elimination by 80%."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "استبعاد الإيراد والتكلفة المقابلة",
                "en": "Sales and matching cost elimination"
              },
              {
                "ar": "URP بيع الأم",
                "en": "Downstream URP"
              },
              {
                "ar": "URP بيع التابع",
                "en": "Upstream URP"
              },
              {
                "ar": "خفض المخزون والربح",
                "en": "Inventory and profit reduction"
              },
              {
                "ar": "انخفاض NCI من الربح الداخلي للتابع",
                "en": "NCI reduction for upstream URP"
              }
            ],
            "why": {
              "ar": "استبعد البيع الداخلي 140، ثم URP10 يخفض المخزون والربح. الأول 5 من ربح الأم، والثاني 5 من ربح التابع ويخفض NCI بنسبة 20% أي1. الضريبة متجاهلة في هذه المسألة فقط؛ افحص DTA/DTL عند التطبيق الحقيقي.",
              "en": "Eliminate internal sales 140; URP 10 reduces inventory and group profit. First 5 affects parent profit, second 5 subsidiary profit and NCI 20%=1. Tax is omitted only in this case; assess DTA/DTL in practice."
            }
          }
        ],
        "exam": {
          "ar": "اعرض سعر البيع والتكلفة ونسبة غير المباع والـURP، ثم أثر NCI حسب البائع.",
          "en": "Show selling price, cost, unsold percentage, URP and NCI effect by seller."
        },
        "entryModes": [
          "adjustment"
        ],
        "reports": [
          null
        ],
        "entryUnits": [
          "thousands"
        ]
      }
    },
    {
      "sheet": {
        "id": "ifrs10-ppe-urp",
        "title": {
          "ar": "الربح غير المحقق في PPE والإهلاك الزائد",
          "en": "PPE URP and excess depreciation"
        },
        "summary": {
          "ar": "أعد الأصل إلى قيمته من منظور المجموعة واعكس الإهلاك الزائد على الربح الداخلي.",
          "en": "Restore the asset to group carrying amount and reverse excess depreciation on internal profit."
        },
        "rules": [
          {
            "title": {
              "ar": "البيع داخل المجموعة",
              "en": "Internal non-current asset sale"
            },
            "detail": {
              "ar": "أزل ربح أو خسارة البيع الداخلي وأعد الأصل إلى القيمة الدفترية من منظور المجموعة؛ قد يكشف بيع بخسارة انخفاضًا حقيقيًا يستوجب اختبارًا.",
              "en": "Eliminate internal gain/loss and restore group carrying basis; a loss sale may indicate genuine impairment requiring testing."
            },
            "ref": "IFRS 10:B86(c); IAS 36"
          },
          {
            "title": {
              "ar": "تسوية الإهلاك",
              "en": "Depreciation adjustment"
            },
            "detail": {
              "ar": "أعد حساب الإهلاك على القيمة الدفترية الأصلية للمجموعة خلال العمر المتبقي ونفس فترة ما بعد التحويل؛ اعكس الإهلاك الزائد ثم احسب الربح غير المحقق الباقي.",
              "en": "Recompute depreciation on original group carrying amount over remaining useful life and same post-transfer period; reverse excess depreciation, then calculate residual URP."
            },
            "ref": "IFRS 10:B86(c); IAS 16:50"
          },
          {
            "title": {
              "ar": "توزيع الأثر",
              "en": "Attribution"
            },
            "detail": {
              "ar": "عند البيع من التابع للأم، الربح الداخلي المؤجل من نصيب التابع، ويطلق الجزء المحقق تدريجيًا مع استخدام الأصل؛ راعِ تخصيص NCI للربح المتبقي واستشر أثر IAS 12.",
              "en": "Upstream deferred profit belongs to subsidiary and releases gradually through asset use; consider NCI attribution of remaining profit and IAS 12 effects."
            },
            "ref": "IFRS 10:B86(c), B94; IAS 12"
          }
        ],
        "flow": [
          {
            "ar": "احسب ربح البيع الداخلي بالكامل.",
            "en": "Compute total intragroup gain."
          },
          {
            "ar": "احسب فرق الإهلاك للفترة بعد البيع.",
            "en": "Calculate excess depreciation for post-sale period."
          },
          {
            "ar": "اطرح الفرق من الربح الداخلي وحدد اتجاه البيع وNCI.",
            "en": "Deduct excess depreciation from internal gain and identify direction/NCI."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "ربح داخلي أولي",
              "en": "Initial intragroup gain"
            },
            "treatment": {
              "ar": "يستبعد من الربح ومن أساس الأصل.",
              "en": "Eliminate from gain and asset basis."
            },
            "ref": "IFRS 10:B86(c)"
          },
          {
            "item": {
              "ar": "إهلاك زائد",
              "en": "Excess depreciation"
            },
            "treatment": {
              "ar": "يعكس لأن أساس تكلفة المجموعة أقل من أساس المشتري.",
              "en": "Reverse because group's carrying basis is lower than buyer's."
            },
            "ref": "IFRS 10:B86(c); IAS 16:50"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "بيع أصل من التابع للأم",
              "en": "Upstream PPE transfer"
            },
            "prompt": {
              "ar": "حالة مستقلة بالألف ريال: تملك الأم 80% من التابع. باع التابع آلة للأم بداية سنة كاملة بعد الاقتناء بـ150، وقيمتها الدفترية 100، والعمر المتبقي 5 سنوات، طريقة القسط الثابت بلا قيمة متبقية. أثبت التابع الربح50 وأهلكت الأم على150. لا ضريبة أو انخفاض في المثال. احسب تسويات المجموعة والربح المؤجل الباقي وNCI.",
              "en": "Independent case in SAR thousands: parent holds 80% of subsidiary. Subsidiary sells machine to parent at start of a full post-acquisition year for 150, carrying amount 100, remaining useful life 5 years, straight-line no residual. Subsidiary recorded gain 50 and parent depreciated 150. No tax or impairment in example. Calculate adjustments, remaining deferred profit and NCI."
            },
            "calculation": [
              {
                "math": "150 − 100 = 50"
              },
              {
                "math": "150 ÷ 5 − 100 ÷ 5 = 10"
              },
              {
                "math": "50 − 10 = 40"
              },
              {
                "math": "40 × 20% = 8"
              },
              {
                "math": "150 − (150 ÷ 5) − 40 = 80 = 100 − (100 ÷ 5)"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "ربح بيع داخلي",
                  "en": "Internal disposal gain"
                },
                "debit": 50,
                "credit": 0
              },
              {
                "account": {
                  "ar": "PPE — أساس التكلفة",
                  "en": "PPE — cost basis"
                },
                "debit": 0,
                "credit": 50
              },
              {
                "account": {
                  "ar": "مجمع إهلاك",
                  "en": "Accumulated depreciation"
                },
                "debit": 10,
                "credit": 0
              },
              {
                "account": {
                  "ar": "مصروف إهلاك",
                  "en": "Depreciation expense"
                },
                "debit": 0,
                "credit": 10
              }
            ],
            "ref": "IFRS 10:B86(c), B94; IAS 16:50; IAS 12"
          }
        ],
        "takeaways": [
          {
            "ar": "اختبر قيمة الأصل النهائية بإهلاكه على أساس المجموعة الأصلية.",
            "en": "Check closing asset carrying amount using original group depreciation basis."
          },
          {
            "ar": "عند بيع بخسارة قد تكون خسارة انخفاض حقيقية، فلا تعكسها بلا فحص.",
            "en": "A loss sale may reveal genuine impairment; do not reverse without assessment."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "ربح البيع الداخلي مؤجل حتى تتحقق منافع الأصل خارج المجموعة أو عبر استهلاكه.",
            "en": "Intragroup sale profit is deferred until realised externally or through asset use."
          },
          "trap": {
            "ar": "لا تلغِ الربح مرة ثم تخفض الأصل مجددًا بمبلغ الربح الباقي دون انعكاس الإهلاك؛ ينتج ازدواج.",
            "en": "Do not eliminate the gain and then reduce asset again by remaining URP without depreciation reversal, which double counts."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "ربح داخلي أولي",
                "en": "Initial internal gain"
              },
              {
                "ar": "إهلاك زائد السنة",
                "en": "Year excess depreciation"
              },
              {
                "ar": "ربح مؤجل باقٍ",
                "en": "Remaining deferred profit"
              },
              {
                "ar": "خفض NCI",
                "en": "NCI reduction"
              },
              {
                "ar": "تحقق القيمة الدفترية المجمعة للأصل",
                "en": "Group carrying amount check"
              }
            ],
            "why": {
              "ar": "أزل ربح التابع50 وأساس تكلفة الأصل50 ثم اعكس إهلاكًا زائدًا10؛ القيمة المجمعة80. الربح المؤجل المتبقي40 من بيع التابع، والجزء المطلق10 يخصه في ورقة تخصيص الربح؛ ينقص NCI 8. هذه تسوية تجميع لا إعادة كتابة دفاتر الأم أو التابع. افحص ضريبة الفروق عند التطبيق.",
              "en": "Eliminate subsidiary gain 50 and asset cost uplift 50, then reverse excess depreciation 10; group carrying amount 80. Remaining deferred profit 40 is subsidiary's upstream gain, and release 10 is attributed back to that gain in allocation; NCI reduces 8. Consolidation worksheet, not rewriting separate books. Consider temporary-difference tax in practice."
            }
          }
        ],
        "exam": {
          "ar": "احسب الربح والإهلاك الزائد والقيمة الدفترية الأصلية للمجموعة، ثم أثر NCI حسب البائع.",
          "en": "Calculate gain, excess depreciation and original group carrying amount, then NCI effect based on seller."
        },
        "entryModes": [
          "adjustment"
        ],
        "reports": [
          null
        ],
        "entryUnits": [
          "thousands"
        ]
      }
    },
    {
      "sheet": {
        "id": "ifrs10-changes-equity",
        "title": {
          "ar": "قائمة التغيرات في حقوق الملكية وNCI",
          "en": "Consolidated changes in equity and NCI"
        },
        "summary": {
          "ar": "صالح كل عمود من افتتاح إلى إقفال: ربح وOCI منسوبان، وتوزيعات خارجية فقط.",
          "en": "Reconcile each column opening to closing: attributed profit/OCI and external dividends only."
        },
        "rules": [
          {
            "title": {
              "ar": "أرصدة الافتتاح",
              "en": "Opening balances"
            },
            "detail": {
              "ar": "ابدأ بأرصدة المجموعة في بداية الفترة؛ افصل رأس المال وعلاوة الإصدار والاحتياطيات والأرباح المحتجزة وNCI حسب المطلوب.",
              "en": "Start with opening group balances; separate capital, premium, reserves, retained earnings and NCI as relevant."
            },
            "ref": "IFRS 18; IFRS 10:22, B94"
          },
          {
            "title": {
              "ar": "نتائج الفترة",
              "en": "Period results"
            },
            "detail": {
              "ar": "يخصّص الربح وOCI بعد التسويات على مالكي الأم وNCI؛ أضف الربح للعمود المناسب تبعًا لطبيعة الاحتياطي، وOCI حسب مكونه.",
              "en": "Allocate adjusted profit/OCI to parent owners and NCI; add profit to appropriate equity column and OCI according to component."
            },
            "ref": "IFRS 10:B94; IFRS 18"
          },
          {
            "title": {
              "ar": "التوزيعات",
              "en": "Distributions"
            },
            "detail": {
              "ar": "تخفض توزيعات الأم إلى مساهميها حقوق مالكي الأم، وتخفض توزيعات التابع إلى NCI حصتهم. لا يبقى توزيع داخلي للأم كحركة خارجية في القائمة.",
              "en": "Parent dividends to owners reduce parent equity; subsidiary dividends to NCI reduce their equity. Internal dividend to parent does not remain an external movement in group statement."
            },
            "ref": "IFRS 10:B86(c), B94"
          }
        ],
        "flow": [
          {
            "ar": "انقل الأرصدة الافتتاحية لكل عمود.",
            "en": "Bring each opening equity balance."
          },
          {
            "ar": "أضف الربح وOCI حسب التخصيص.",
            "en": "Add attributable profit and OCI."
          },
          {
            "ar": "اطرح التوزيعات للأطراف الخارجية فقط ووافق الإقفال مع SFP.",
            "en": "Deduct external dividends only and reconcile closing equity to SFP."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "أرباح محتجزة الأم",
              "en": "Parent retained earnings"
            },
            "treatment": {
              "ar": "ربح منسوب لمالكي الأم وتوزيعاتها الخارجية؛ لا تضف دخل توزيع داخلي مجددًا.",
              "en": "Parent-attributed profit and own external dividends; do not add internal dividend income again."
            },
            "ref": "IFRS 10:B86(c), B94"
          },
          {
            "item": {
              "ar": "NCI",
              "en": "NCI equity"
            },
            "treatment": {
              "ar": "افتتاحي + ربح/OCI منسوبان − توزيعات NCI خارجية.",
              "en": "Opening + attributed profit/OCI − external NCI dividends."
            },
            "ref": "IFRS 10:22, B94"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "قائمة تغيرات حقوق ملكية كاملة مستقلة",
              "en": "Independent full changes in equity"
            },
            "prompt": {
              "ar": "حالة مستقلة بالألف ريال: رأسمال الأم افتتاحي1000، الأرباح المحتجزة المجمعة لمالكيها900، احتياطي OCI لمالكيها50، وNCI180. الأم تملك 80% طوال الفترة. ربح الأم من الخارج بعد كل تسويات الداخلية200 وربح التابع المعدل100؛ OCI صافي الضريبة للأم30 وللتابع10. وزعت الأم على مساهميها40، والتابع وزع20 منها16 للأم و4 لـNCI. لا إصدار أسهم أو تحويلات احتياطيات أو تغير ملكية. أعد قائمة التغيرات في الحقوق (توزيع الأم الداخلي مستبعد من الربح المعطى).",
              "en": "Independent case in SAR thousands: opening parent capital 1,000, group parent-owner retained earnings 900, parent's OCI reserve 50, NCI 180. Parent holds 80% throughout. Parent external profit after all intragroup adjustments 200 and adjusted subsidiary profit 100; net-tax OCI parent 30/sub 10. Parent paid owners 40, subsidiary paid dividend 20 (16 to parent, 4 to NCI). No issues, reserve transfers or ownership changes. Prepare changes in equity (internal dividend already eliminated from supplied profit)."
            },
            "calculation": [
              {
                "math": "200 + 100 × 80% = 280; 100 × 20% = 20"
              },
              {
                "math": "30 + 10 × 80% = 38; 10 × 20% = 2"
              },
              {
                "math": "900 + 280 − 40 = 1,140"
              },
              {
                "math": "50 + 38 = 88"
              },
              {
                "math": "180 + 20 + 2 − 4 = 198"
              },
              {
                "math": "1,000 + 1,140 + 88 + 198 = 2,426"
              },
              {
                "math": "1,000 + 900 + 50 + 180 = 2,130; 2,130 + (300 + 40) − (40 + 4) = 2,426"
              }
            ],
            "journals": [],
            "ref": "IFRS 10:22, B86(c), B94; IFRS 18"
          }
        ],
        "takeaways": [
          {
            "ar": "NCI تتغير بالربح أو الخسارة وOCI والتوزيعات الخارجية حتى لو أصبحت سالبة.",
            "en": "NCI changes through profit/loss, OCI and external distributions even if deficit results."
          },
          {
            "ar": "قائمة تغيرات الحقوق قد تكون جزءًا من Q1 فلا تكتفِ بحساب الأرباح المحتجزة.",
            "en": "Changes in equity can form part of Q1; do not practise retained earnings alone."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "التغيرات في الحقوق تفسر حركة المجموعة بين تاريخين ولا تكرر معاملات الداخل.",
            "en": "Changes in equity explain movement between dates without duplicating internal transactions."
          },
          "trap": {
            "ar": "لا تطرح توزيعات التابع الكاملة 20 من حقوق المجموعة؛ فقط 4 الخارجة لـNCI.",
            "en": "Do not deduct all subsidiary dividend 20 from group equity; only external NCI 4."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "تخصيص ربح الفترة للأم / NCI",
                "en": "Profit attribution parent/NCI"
              },
              {
                "ar": "تخصيص OCI",
                "en": "OCI attribution"
              },
              {
                "ar": "الأرباح المحتجزة إقفال",
                "en": "Closing retained earnings"
              },
              {
                "ar": "احتياطي OCI إقفال",
                "en": "Closing OCI reserve"
              },
              {
                "ar": "NCI إقفال",
                "en": "Closing NCI"
              },
              {
                "ar": "إجمالي حقوق الملكية إقفال",
                "en": "Total closing equity"
              },
              {
                "ar": "اختبار حركة إجمالي الحقوق",
                "en": "Total equity roll-forward check"
              }
            ],
            "why": {
              "ar": "التوزيع16 إلى الأم داخل المجموعة وقد استبعد بالفعل من الربح؛ لا يظهر كتوزيع خارجي. الربح300 وOCI40، توزعا إلى مالكي الأم وNCI حسب الأرقام المعدلة. التوزيعات الخارجية40+4 فقط. كل عمود والإجمالي يتطابقان في الإقفال 2,426. لا قيد مستقل لهذه القائمة.",
              "en": "The 16 dividend to parent is internal and already removed from supplied profit; not an external distribution. Profit 300 and OCI 40 are allocated to parent owners/NCI on adjusted amounts. External dividends only 40+4. All columns and total reconcile to closing 2,426. Statement working, not separate journal."
            }
          }
        ],
        "exam": {
          "ar": "أنشئ أعمدة الحقوق، انقل الربح/OCI بعد التخصيص، استبعد التوزيع الداخلي، ووافق كل عمود والإجمالي مع المركز المالي.",
          "en": "Create equity columns, transfer attributed profit/OCI, eliminate internal dividends, reconcile each column and total with SFP."
        },
        "entryModes": [
          "reconciliation"
        ],
        "reports": [
          {
            "title": {
              "ar": "قائمة التغيرات في حقوق الملكية (ألف ريال)",
              "en": "Consolidated changes in equity (SAR thousands)"
            },
            "unit": {
              "ar": "ألف ريال",
              "en": "SAR thousands"
            },
            "columns": [
              {
                "ar": "رأس المال",
                "en": "Capital"
              },
              {
                "ar": "المحتجزة",
                "en": "Retained earnings"
              },
              {
                "ar": "احتياطي OCI",
                "en": "OCI reserve"
              },
              {
                "ar": "NCI",
                "en": "NCI"
              },
              {
                "ar": "الإجمالي",
                "en": "Total"
              }
            ],
            "rows": [
              {
                "label": {
                  "ar": "افتتاح",
                  "en": "Opening"
                },
                "values": [
                  1000,
                  900,
                  50,
                  180,
                  2130
                ]
              },
              {
                "label": {
                  "ar": "الربح",
                  "en": "Profit"
                },
                "values": [
                  0,
                  280,
                  0,
                  20,
                  300
                ]
              },
              {
                "label": {
                  "ar": "OCI",
                  "en": "OCI"
                },
                "values": [
                  0,
                  0,
                  38,
                  2,
                  40
                ]
              },
              {
                "label": {
                  "ar": "التوزيعات الخارجية",
                  "en": "External dividends"
                },
                "values": [
                  0,
                  -40,
                  0,
                  -4,
                  -44
                ]
              },
              {
                "label": {
                  "ar": "إقفال",
                  "en": "Closing"
                },
                "values": [
                  1000,
                  1140,
                  88,
                  198,
                  2426
                ],
                "total": true
              }
            ]
          }
        ],
        "entryUnits": [
          "thousands"
        ]
      }
    },
    {
      "sheet": {
        "id": "ifrs10-complete-disposal",
        "title": {
          "ar": "الاستبعاد الكامل وفقد السيطرة",
          "en": "Complete disposal and loss of control"
        },
        "summary": {
          "ar": "فرق بين ربح التخلص من الاستثمار في قوائم الأم وربح خروج صافي الأصول والشهرة وNCI من المجموعة.",
          "en": "Distinguish gain on disposal of parent's investment from group derecognition of net assets, goodwill and NCI."
        },
        "rules": [
          {
            "title": {
              "ar": "توقيت فقد السيطرة",
              "en": "Loss-of-control date"
            },
            "detail": {
              "ar": "تتوقف عملية التجميع في تاريخ فقد السيطرة؛ تشمل قائمة الربح أو الخسارة نتائج التابع حتى ذلك التاريخ. طبق معايير العرض للتوقف إذا استوفى شروط IFRS 5.",
              "en": "Consolidation ceases when control is lost; P/L includes subsidiary results until that date. Apply discontinued-operation presentation if IFRS 5 criteria are met."
            },
            "ref": "IFRS 10:20, 25, B97–B99; IFRS 5:32"
          },
          {
            "title": {
              "ar": "الأم منفردة",
              "en": "Parent separate statements"
            },
            "detail": {
              "ar": "في حالة طريقة التكلفة التي نفترضها هنا، اطرح القيمة الدفترية للاستثمار المباع من المقابل المستلم لاحتساب الربح أو الخسارة المنفردة.",
              "en": "Under the assumed cost method, deduct carrying amount of disposed investment from consideration received to calculate separate-statement gain/loss."
            },
            "ref": "IAS 27:10"
          },
          {
            "title": {
              "ar": "المجموعة",
              "en": "Group accounts"
            },
            "detail": {
              "ar": "عند التخلص الكامل ألغِ الاعتراف بأصول والتزامات التابع والشهرة وNCI، واعترف بالمقابل، وعالج OCI التراكمي حسب المعيار كما لو استبعدت البنود المباشرة. حالة تدريبنا لا حصة باقية ولا OCI؛ الاستبعادات الجزئية/المعقدة خارج النطاق.",
              "en": "On complete disposal derecognise subsidiary assets/liabilities, goodwill and NCI, recognise consideration, and treat accumulated OCI as required on direct disposal. Our training case has no retained interest or OCI; partial/complex disposals are outside scope."
            },
            "ref": "IFRS 10:25, B97–B99"
          }
        ],
        "flow": [
          {
            "ar": "حدد تاريخ فقد السيطرة وإيرادات/مصروفات التابع حتى ذلك التاريخ.",
            "en": "Identify control-loss date and subsidiary results up to it."
          },
          {
            "ar": "احسب نتيجة الأم منفردة ثم صافي أصول المجموعة وNCI والشهرة بتاريخ البيع.",
            "en": "Compute parent separate result, then disposal-date group NA, NCI and goodwill."
          },
          {
            "ar": "صالح الربح المجمّع ولا تضف ربح الأم إليه مرة ثانية.",
            "en": "Reconcile group disposal gain and do not add parent's gain a second time."
          }
        ],
        "compare": [
          {
            "item": {
              "ar": "قوائم الأم منفردة",
              "en": "Separate parent statements"
            },
            "treatment": {
              "ar": "المقابل − القيمة الدفترية للاستثمار (طريقة التكلفة المفترضة).",
              "en": "Consideration less investment carrying amount (assumed cost method)."
            },
            "ref": "IAS 27:10"
          },
          {
            "item": {
              "ar": "القوائم المجمعة",
              "en": "Consolidated statements"
            },
            "treatment": {
              "ar": "المقابل + NCI عند الاستبعاد − صافي الأصول − الشهرة ± أثر OCI حسب الوقائع.",
              "en": "Consideration + disposal NCI − net assets − goodwill ± OCI effect as applicable."
            },
            "ref": "IFRS 10:B98–B99"
          }
        ],
        "cases": [
          {
            "title": {
              "ar": "استبعاد كامل: ربح الأم والمنظور المجمع",
              "en": "Complete sale: parent separate and group gain"
            },
            "prompt": {
              "ar": "حالة مستقلة بالألف ريال: الأم تملك 80% واستثمارها بالتكلفة الدفترية780؛ تبيع كامل حصتها مقابل نقد1,050 وتفقد السيطرة. بتاريخ البيع صافي أصول التابع بالمجموعة1,100 وشهرة مثبتة60 وNCI220 (الجزء النسبي). لا حصة متبقية أو OCI أو رسوم/ضرائب في هذه الحالة. احسب ربح الأم منفردة وربح المجموعة؛ وضح لماذا تختلف النتيجتان.",
              "en": "Independent case in SAR thousands: parent holds 80%, investment at cost carrying amount 780; sells entire holding for cash 1,050 and loses control. At disposal group subsidiary net assets 1,100, recognised goodwill 60 and proportionate NCI 220. No retained interest, OCI, fees or tax in this case. Compute parent separate and group gain; explain difference."
            },
            "calculation": [
              {
                "math": "1,050 − 780 = 270"
              },
              {
                "math": "1,050 + 220 − 1,100 − 60 = 110"
              },
              {
                "math": "270 − 110 = 160"
              }
            ],
            "journals": [
              {
                "account": {
                  "ar": "مقابل نقدي مستلم",
                  "en": "Cash proceeds"
                },
                "debit": 1050,
                "credit": 0
              },
              {
                "account": {
                  "ar": "إلغاء NCI",
                  "en": "Derecognise NCI"
                },
                "debit": 220,
                "credit": 0
              },
              {
                "account": {
                  "ar": "إلغاء صافي الأصول (مجمع)",
                  "en": "Derecognise net assets (aggregate)"
                },
                "debit": 0,
                "credit": 1100
              },
              {
                "account": {
                  "ar": "إلغاء الشهرة",
                  "en": "Derecognise goodwill"
                },
                "debit": 0,
                "credit": 60
              },
              {
                "account": {
                  "ar": "مكسب المجموعة",
                  "en": "Group disposal gain"
                },
                "debit": 0,
                "credit": 110
              }
            ],
            "ref": "IFRS 10:25, B98–B99; IAS 27:10"
          }
        ],
        "takeaways": [
          {
            "ar": "التخلص الكامل ليس دائمًا عملية متوقفة؛ تحقق من شروط IFRS 5.",
            "en": "Complete disposal is not automatically a discontinued operation; test IFRS 5 criteria."
          },
          {
            "ar": "المكسب المجمع يستخدم NCI والشهرة وصافي الأصول بتاريخ الفقد؛ لا يكرر قيد تحصيل الأم.",
            "en": "Group gain uses disposal-date NCI, goodwill and net assets; do not duplicate parent's cash entry."
          }
        ]
      },
      "review": {
        "lens": {
          "why": {
            "ar": "الاستثمار في قوائم الأم يختلف عن صافي الأصول والشهرة وNCI في المجموعة.",
            "en": "Separate investment differs from group net assets, goodwill and NCI."
          },
          "trap": {
            "ar": "لا تجمع 270 و110، ولا تستخدم NCI عند الاقتناء بدل رصيد الاستبعاد، ولا تترك نتائج بعد فقد السيطرة.",
            "en": "Do not add 270 and 110, use acquisition NCI instead of disposal NCI, or retain results after control loss."
          }
        },
        "working": [
          {
            "steps": [
              {
                "ar": "مكسب قوائم الأم المنفردة",
                "en": "Separate-statement gain"
              },
              {
                "ar": "مكسب المجموعة",
                "en": "Consolidated gain"
              },
              {
                "ar": "فرق المكسبين",
                "en": "Difference in gains"
              }
            ],
            "why": {
              "ar": "ربح الأم 270 يستبعد/يعدل عند التجميع للوصول إلى ربح المجموعة110 بدل الجمع بينهما. المجموعة كانت تحمل صافي أصول التابع والشهرة وNCI، لا أصل الاستثمار 780. جدول حذف صافي الأصول تجميعي توضيحي لقائمة المجموعة؛ لا يُسجل النقد مرة ثانية بدفاتر الأم. نتائج التابع حتى فقد السيطرة فقط.",
              "en": "Parent gain 270 is replaced/adjusted on consolidation to group gain 110, never added to it. Group carried subsidiary net assets, goodwill and NCI rather than investment 780. Aggregate derecognition table illustrates group statement working; cash is not posted a second time to parent books. Include subsidiary results only until loss of control."
            }
          }
        ],
        "exam": {
          "ar": "اعرض ربح الأم منفصلًا ومصالحة المجموعة بتاريخ الاستبعاد، ثم أثر توقيت التجميع وأي OCI حسب الوقائع.",
          "en": "Show separate parent gain and group calculation at disposal date, then timing and OCI effects where factually relevant."
        },
        "entryModes": [
          "adjustment"
        ],
        "reports": [
          null
        ],
        "entryUnits": [
          "thousands"
        ]
      }
    }
  ]
} as const satisfies Readonly<Record<IfrsGroupCode, readonly IfrsGroupTopic[]>>;
