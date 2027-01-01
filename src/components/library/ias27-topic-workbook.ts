import type { IfrsTopic } from "./ifrs-topic-workbooks";
/** Original bilingual IAS 27 study cases. ACCA DipIFR December 2026–June 2027. */
export const ias27Topics = [
  {
    "sheet": {
      "id": "ias27-separate-statements",
      "title": {
        "ar": "القوائم المنفصلة مقابل الموحدة",
        "en": "Separate versus consolidated statements"
      },
      "summary": {
        "ar": "تظهر الاستثمارات في دفاتر المستثمر في القوائم المنفصلة؛ تعرض الموحدة المجموعة كوحدة اقتصادية واحدة.",
        "en": "Separate statements show investments of the investor; consolidated statements present the group as a single economic entity."
      },
      "rules": [
        {
          "title": {
            "ar": "النطاق",
            "en": "Scope"
          },
          "detail": {
            "ar": "يحدد IAS 27 المحاسبة والإفصاح عندما تعد المنشأة قوائم منفصلة باختيارها أو بموجب متطلبات محلية؛ لا يقرر إلزام إعدادها.",
            "en": "IAS 27 governs accounting and disclosures when an entity prepares separate statements by choice or local requirement; it does not mandate preparation."
          },
          "ref": "IAS 27:1–3"
        },
        {
          "title": {
            "ar": "الفرق",
            "en": "Distinction"
          },
          "detail": {
            "ar": "القوائم المنفصلة تضاف عادة للموحدة أو لقوائم المستثمر الذي يطبق IAS 28، مع استثناءات محددة؛ منشأة بلا تابعة أو زميلة أو مشروع مشترك لا تعد قوائمها منفصلة بهذا المعنى.",
            "en": "Separate statements are generally additional to consolidated or equity-accounted investor statements, subject to specified exemptions; statements of an entity with no subsidiaries, associates or joint ventures are not separate in this sense."
          },
          "ref": "IAS 27:4–8A"
        },
        {
          "title": {
            "ar": "لا تلغِّ الاستثمار",
            "en": "No elimination"
          },
          "detail": {
            "ar": "الإلغاءات وأصل الشهرة وحصة غير المسيطرين تخص التوحيد وفق IFRS 10 وIFRS 3؛ لا تنشأ تلقائيًا في دفاتر الأم.",
            "en": "Eliminations, goodwill and NCI belong to consolidation under IFRS 10 and IFRS 3; do not automatically post them in the parent's books."
          },
          "ref": "IAS 27:4, 9–10; IFRS 10:B86"
        }
      ],
      "flow": [
        {
          "ar": "حدد نوع القوائم المطلوبة.",
          "en": "Identify which statements are required."
        },
        {
          "ar": "حدد العلاقة: تابعة أو زميلة أو مشروع مشترك.",
          "en": "Identify the relationship: subsidiary, associate or joint venture."
        },
        {
          "ar": "افصل قيد المنشأة عن تعديل التجميع.",
          "en": "Separate entity entries from consolidation adjustments."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "دفاتر الأم",
            "en": "Parent records"
          },
          "treatment": {
            "ar": "استثمار واحد وفق السياسة المختارة.",
            "en": "One investment under selected policy."
          },
          "ref": "IAS 27:10"
        },
        {
          "item": {
            "ar": "الموحدة",
            "en": "Consolidated"
          },
          "treatment": {
            "ar": "الأصول والالتزامات والإيرادات والمصروفات مدمجة والإلغاءات لازمة.",
            "en": "Assets, liabilities, income and expenses combined and eliminations required."
          },
          "ref": "IFRS 10:B86"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "شراء تابعة: منظور الأم",
            "en": "Acquiring a subsidiary: parent perspective"
          },
          "prompt": {
            "ar": "اشترت أم 80% من تابعة بمبلغ 640,000 ريال نقدًا. صافي أصول التابعة المحددة بالقيمة العادلة 700,000. سياسة الأم في المنفصلة التكلفة. احسب الاستثمار وقيده، وبيّن لماذا لا يثبت صافي الأصول أو الشهرة أو حصة غير المسيطرين في دفاتر الأم.",
            "en": "A parent buys 80% of a subsidiary for SAR 640,000 cash; acquisition-date identifiable net assets at fair value are SAR 700,000. Separate-statements policy is cost. Calculate and record the investment; explain why net assets, goodwill and NCI are not posted in the parent's books."
          },
          "calculation": [
            {
              "math": "Investment at cost = 640,000"
            },
            {
              "math": "80% × 700,000 = 560,000 (consolidation information only)"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "استثمار في تابعة",
                "en": "Investment in subsidiary"
              },
              "debit": 640000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 640000
            }
          ],
          "ref": "IAS 27:4, 10; IFRS 3"
        }
      ],
      "takeaways": [
        {
          "ar": "القوائم الفردية ليست بالضرورة منفصلة وفق تعريف IAS 27.",
          "en": "Individual statements are not necessarily separate under IAS 27."
        },
        {
          "ar": "لا ترحل قيود التوحيد إلى دفاتر الأم.",
          "en": "Do not post consolidation eliminations in parent books."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تظهر الاستثمارات في دفاتر المستثمر في القوائم المنفصلة؛ تعرض الموحدة المجموعة كوحدة اقتصادية واحدة.",
          "en": "Separate statements show investments of the investor; consolidated statements present the group as a single economic entity."
        },
        "trap": {
          "ar": "لا تحسب الشهرة في دفاتر الأم لمجرد توفر صافي الأصول.",
          "en": "Do not calculate parent-book goodwill simply because net assets are available."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "تكلفة دفاتر الأم",
              "en": "Parent-book investment cost"
            },
            {
              "ar": "نصيب صافي الأصول ليس قيدًا إضافيًا",
              "en": "Share of net assets is not an additional entry"
            }
          ],
          "why": {
            "ar": "تظهر الأم 640,000 استثمارًا؛ المعلومات الأخرى تخص التجميع ولا تُستخدم لتكرار القيد أو انشاء شهرة منفصلة.",
            "en": "Parent shows investment 640,000; other data are consolidation information, not an additional parent entry or separate goodwill."
          }
        }
      ],
      "exam": {
        "ar": "ابدأ بنوع القوائم، ثم اعرض قيد التكلفة أو السياسة المختارة.",
        "en": "Start with the reporting perspective, then show cost or the selected policy."
      }
    }
  },
  {
    "sheet": {
      "id": "ias27-policy-by-category",
      "title": {
        "ar": "اختيار السياسة لكل فئة",
        "en": "Policy choice by category"
      },
      "summary": {
        "ar": "يسمح IAS 27 بالتكلفة أو IFRS 9 أو طريقة حقوق الملكية، مع تطبيق الاختيار ذاته على جميع الاستثمارات ضمن الفئة الواحدة.",
        "en": "IAS 27 allows cost, IFRS 9 or the equity method, with consistent selection within each investment category."
      },
      "rules": [
        {
          "title": {
            "ar": "البدائل الثلاثة",
            "en": "Three choices"
          },
          "detail": {
            "ar": "في القوائم المنفصلة، تحاسب الاستثمارات في التابعة والزميلة والمشروع المشترك بالتكلفة أو وفق IFRS 9 أو بطريقة حقوق الملكية وفق IAS 28.",
            "en": "In separate statements account for subsidiary, associate and joint venture investments at cost, under IFRS 9, or using the IAS 28 equity method."
          },
          "ref": "IAS 27:10"
        },
        {
          "title": {
            "ar": "الاتساق داخل الفئة",
            "en": "Consistency within category"
          },
          "detail": {
            "ar": "يجوز اختلاف السياسة بين فئات التابعة والزميلة والمشروع المشترك، لا الانتقاء بين استثمارات الفئة الواحدة لمجرد تحسين النتيجة.",
            "en": "Policies may differ between subsidiary, associate and joint venture categories; cherry-picking investments within a category is not allowed."
          },
          "ref": "IAS 27:10"
        },
        {
          "title": {
            "ar": "الاختيار الملزم",
            "en": "Required alignment"
          },
          "detail": {
            "ar": "إذا اختارت منشأة مؤهلة وفق IAS 28:18 قياس الزميلة أو المشروع المشترك بالقيمة العادلة عبر الربح أو الخسارة، وجب نفس المعالجة في المنفصلة.",
            "en": "If an eligible entity elects IAS 28:18 FVTPL for an associate or joint venture, use the same treatment in separate statements."
          },
          "ref": "IAS 27:11; IAS 28:18"
        }
      ],
      "flow": [
        {
          "ar": "حدد فئة كل استثمار.",
          "en": "Identify each investment category."
        },
        {
          "ar": "حدد سياسة كل فئة.",
          "en": "Determine each category's policy."
        },
        {
          "ar": "اختبر الاتساق والاستثناء الملزم.",
          "en": "Check consistency and required alignment."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تابعتان",
            "en": "Two subsidiaries"
          },
          "treatment": {
            "ar": "لا تقِس واحدة بالتكلفة والأخرى بطريقة حقوق الملكية اختيارًا.",
            "en": "Do not elect cost for one and equity method for the other."
          },
          "ref": "IAS 27:10"
        },
        {
          "item": {
            "ar": "تابعة وزميلة",
            "en": "Subsidiary and associate"
          },
          "treatment": {
            "ar": "قد تختلف السياسة بين الفئتين، مع مراعاة المعالجة الملزمة.",
            "en": "Different policies across categories may be used, subject to mandatory treatments."
          },
          "ref": "IAS 27:10–11A"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "اختبار سياسة مقترحة دون قيد",
            "en": "Proposed policy check — no entry"
          },
          "prompt": {
            "ar": "تملك منشأة تابعتين بتكلفة 300,000 و450,000 ريال وزميلة بتكلفة 180,000 ومشروعًا مشتركًا بتكلفة 120,000. اقترحت تكلفة للأولى وحقوق الملكية للثانية، وIFRS 9 للزميلة، والتكلفة للمشروع المشترك. هل السياسة مقبولة؟ اذكر إجمالي تكلفة التابعة إذا اختارت التكلفة للفئة. هذه مسألة اختيار سياسة فقط؛ لا معاملات جديدة.",
            "en": "Entity owns two subsidiaries costing SAR 300,000 and 450,000, an associate costing 180,000 and a joint venture costing 120,000. It proposes cost for the first subsidiary and equity method for the second, IFRS 9 for the associate, cost for the joint venture. Is this permissible? Show total subsidiary cost if cost is selected for that category. This is a policy question, not a new transaction."
          },
          "calculation": [
            {
              "math": "Subsidiary category cost = 300,000 + 450,000 = 750,000"
            },
            {
              "math": "Associate category cost reference = 180,000; JV category cost = 120,000"
            }
          ],
          "journals": [],
          "ref": "IAS 27:10–11"
        }
      ],
      "takeaways": [
        {
          "ar": "الاتساق داخل الفئة وليس توحيد سياسة كل الفئات.",
          "en": "Consistency within categories, not necessarily across categories."
        },
        {
          "ar": "لا تستخدم IAS 28:18 لعقد استثمار عادي غير مؤهل.",
          "en": "Do not use IAS 28:18 for an ordinary ineligible investor."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يسمح IAS 27 بالتكلفة أو IFRS 9 أو طريقة حقوق الملكية، مع تطبيق الاختيار ذاته على جميع الاستثمارات ضمن الفئة الواحدة.",
          "en": "IAS 27 allows cost, IFRS 9 or the equity method, with consistent selection within each investment category."
        },
        "trap": {
          "ar": "لا تختر لكل تابعة الطريقة التي تعطي أكبر ربح.",
          "en": "Do not choose the most favourable method for each subsidiary."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "جمع تكلفة الفئة الواحدة",
              "en": "Aggregate same category cost"
            },
            {
              "ar": "الفئتان الأخريان مستقلتان",
              "en": "Other categories are separate"
            }
          ],
          "why": {
            "ar": "الاقتراح غير مقبول للتابعتين؛ يمكن اختيار التكلفة لكلتيهما أو IFRS 9 لكلتيهما أو حقوق الملكية لكلتيهما. اختلاف سياسة الفئات الأخرى جائز. لا قيد لهذه المراجعة النظرية.",
            "en": "The proposed mix within subsidiaries is invalid; select a single method for both. Other categories may use different policies. No journal is needed for the theoretical review."
          }
        }
      ],
      "exam": {
        "ar": "اذكر الفئة ثم البدائل واستثناء IFRS 9 المطلوب، وصرح بنتيجة عدم الاتساق.",
        "en": "Identify category, alternatives and required IFRS 9 alignment; conclude on inconsistency."
      }
    }
  },
  {
    "sheet": {
      "id": "ias27-dividends",
      "title": {
        "ar": "توزيعات الأرباح — الاعتراف والتوقيت",
        "en": "Dividends — recognition and timing"
      },
      "summary": {
        "ar": "يثبت التوزيع عند نشوء حق الاستلام، في الربح أو الخسارة عدا طريقة حقوق الملكية التي تخفض الاستثمار.",
        "en": "Recognise dividends when the right to receive is established, in profit or loss except under the equity method when they reduce investment carrying amount."
      },
      "rules": [
        {
          "title": {
            "ar": "التوقيت",
            "en": "Recognition date"
          },
          "detail": {
            "ar": "لا يثبت عند مجرد اقتراح غير ملزم، بل عند ثبوت حق المنشأة في الاستلام؛ التحصيل لاحقًا يسوي الذمة.",
            "en": "Do not recognise a non-binding proposal; recognise when the right to receive is established. Later cash receipt settles the receivable."
          },
          "ref": "IAS 27:12"
        },
        {
          "title": {
            "ar": "طريقة التكلفة",
            "en": "Cost method"
          },
          "detail": {
            "ar": "يدخل التوزيع في الربح أو الخسارة؛ لا تخصم التوزيعات تلقائيًا من تكلفة الاستثمار، لكن قد تستدعي اختبار انخفاض.",
            "en": "Dividend enters profit or loss; do not automatically deduct it from investment cost, though it may trigger impairment review."
          },
          "ref": "IAS 27:12; IAS 36:12(h)"
        },
        {
          "title": {
            "ar": "حقوق الملكية",
            "en": "Equity method"
          },
          "detail": {
            "ar": "نصيب الربح سبق الاعتراف به؛ التوزيع تخفيض للقيمة الدفترية للاستثمار وليس ربحًا ثانيًا.",
            "en": "Share of profit has already been recognised; dividend reduces investment carrying amount rather than creating a second profit."
          },
          "ref": "IAS 27:12; IAS 28:10"
        }
      ],
      "flow": [
        {
          "ar": "تحقق من نشوء الحق.",
          "en": "Check when the enforceable right arises."
        },
        {
          "ar": "حدد السياسة.",
          "en": "Identify the policy."
        },
        {
          "ar": "سجل الذمة ثم سددها عند القبض.",
          "en": "Record receivable then settle on receipt."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تكلفة",
            "en": "Cost"
          },
          "treatment": {
            "ar": "الذمة مقابل دخل التوزيعات.",
            "en": "Receivable against dividend income."
          },
          "ref": "IAS 27:12"
        },
        {
          "item": {
            "ar": "حقوق الملكية",
            "en": "Equity method"
          },
          "treatment": {
            "ar": "الذمة مقابل تخفيض الاستثمار.",
            "en": "Receivable against reduction of investment."
          },
          "ref": "IAS 27:12"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "توزيعان مستقلان",
            "en": "Two independent dividends"
          },
          "prompt": {
            "ar": "في دفاتر منفصلة، تابعة مملوكة 80% (التكلفة) أقرت توزيعًا إجماليًا 50,000 ريال. زميلة مملوكة 30% (حقوق الملكية) أقرت توزيعًا إجماليًا 60,000؛ ثبت حق الاستلام لكليهما الآن، والقبض لاحق. سجل الاعتراف ثم القبض.",
            "en": "In separate statements, an 80%-owned subsidiary (cost method) declares total dividends SAR 50,000. A 30%-owned associate (equity method) declares SAR 60,000. Rights are established now; cash received later. Record recognition and receipt."
          },
          "calculation": [
            {
              "math": "50,000 × 80% = 40,000"
            },
            {
              "math": "60,000 × 30% = 18,000"
            },
            {
              "math": "40,000 + 18,000 = 58,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "ذمم توزيعات — التابعة",
                "en": "Dividend receivable — subsidiary"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل توزيعات",
                "en": "Dividend income"
              },
              "debit": 0,
              "credit": 40000
            },
            {
              "account": {
                "ar": "ذمم توزيعات — الزميلة",
                "en": "Dividend receivable — associate"
              },
              "debit": 18000,
              "credit": 0
            },
            {
              "account": {
                "ar": "استثمار في زميلة",
                "en": "Investment in associate"
              },
              "debit": 0,
              "credit": 18000
            },
            {
              "account": {
                "ar": "نقدية — القبض",
                "en": "Cash — receipt"
              },
              "debit": 58000,
              "credit": 0
            },
            {
              "account": {
                "ar": "ذمم توزيعات — القبض",
                "en": "Dividend receivables — settlement"
              },
              "debit": 0,
              "credit": 58000
            }
          ],
          "ref": "IAS 27:12; IAS 28:10"
        }
      ],
      "takeaways": [
        {
          "ar": "الحق هو الأساس وليس تاريخ الدفع.",
          "en": "Right to receive, not payment date."
        },
        {
          "ar": "التوزيع في حقوق الملكية ليس دخلًا مكررًا.",
          "en": "Equity-method dividends are not additional income."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يثبت التوزيع عند نشوء حق الاستلام، في الربح أو الخسارة عدا طريقة حقوق الملكية التي تخفض الاستثمار.",
          "en": "Recognise dividends when the right to receive is established, in profit or loss except under the equity method when they reduce investment carrying amount."
        },
        "trap": {
          "ar": "لا تسجل إيراد التوزيع مرة أخرى عند التحصيل.",
          "en": "Do not recognise dividend income again on receipt."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "توزيع التابعة: دخل",
              "en": "Subsidiary dividend: income"
            },
            {
              "ar": "توزيع الزميلة: تخفيض الاستثمار",
              "en": "Associate dividend: reduction of investment"
            },
            {
              "ar": "تحصيل الذمم",
              "en": "Receivable settlement"
            }
          ],
          "why": {
            "ar": "الدخل في المنفصلة 40,000 فقط؛ تخفيض استثمار الزميلة 18,000؛ القبض 58,000 لا ينشئ دخلًا إضافيًا.",
            "en": "Separate income is 40,000 only; associate carrying amount falls 18,000; receipt of 58,000 creates no additional income."
          }
        }
      ],
      "exam": {
        "ar": "اعرض النسبة والمبلغ وتوقيت الاعتراف ثم وجه القيد حسب السياسة.",
        "en": "Show ownership percentage, amount and recognition date, then apply policy."
      }
    }
  },
  {
    "sheet": {
      "id": "ias27-ifrs9-measurement",
      "title": {
        "ar": "قياس الاستثمارات وفق IFRS 9",
        "en": "Investment measurement under IFRS 9"
      },
      "summary": {
        "ar": "تطبيق IFRS 9 يتضمن القيمة العادلة مع التغييرات في الربح أو الخسارة افتراضيًا؛ يجوز اختيار OCI لأسهم مؤهلة غير محتفظ بها للمتاجرة عند الاعتراف الأولي.",
        "en": "Applying IFRS 9 to equity investments gives default FVTPL; qualifying non-trading equity investments may have an irrevocable OCI election at initial recognition."
      },
      "rules": [
        {
          "title": {
            "ar": "التصنيف والقياس",
            "en": "Classification and measurement"
          },
          "detail": {
            "ar": "بعد اختيار IFRS 9 للفئة، يطبق تصنيف أدوات حقوق الملكية حسب IFRS 9. القياس الافتراضي FVTPL؛ الاختيار غير القابل للإلغاء لـFVOCI عند الاعتراف الأولي لأداة مؤهلة غير متاجرة.",
            "en": "After electing IFRS 9 for the category, apply its equity classification. FVTPL by default; irrevocable FVOCI election at initial recognition for qualifying non-trading equity."
          },
          "ref": "IAS 27:10; IFRS 9:4.1.4, 5.7.5"
        },
        {
          "title": {
            "ar": "تكلفة المعاملة",
            "en": "Transaction costs"
          },
          "detail": {
            "ar": "تكلفة المعاملة المباشرة مصروف عند FVTPL؛ تضاف إلى القيمة العادلة عند الاعتراف الأولي باستثمار FVOCI.",
            "en": "Direct transaction costs are expensed for FVTPL; add them to fair value at initial recognition for FVOCI."
          },
          "ref": "IFRS 9:5.1.1"
        },
        {
          "title": {
            "ar": "توزيعات وبيع",
            "en": "Dividends and sale"
          },
          "detail": {
            "ar": "توزيعات الأسهم FVOCI في الربح أو الخسارة عند تحقق شروط الاعتراف ما لم تمثل بوضوح استرداد جزء من التكلفة؛ لا يعاد تدوير مكسب OCI عند البيع إلى الربح أو الخسارة.",
            "en": "FVOCI equity dividends enter P/L when recognition criteria are met unless clearly recovering part of cost; do not recycle cumulative OCI gain to P/L on disposal."
          },
          "ref": "IFRS 9:5.7.1A, 5.7.5–6, B5.7.1; IAS 27:12"
        }
      ],
      "flow": [
        {
          "ar": "تحقق من اختيار IFRS 9 للفئة.",
          "en": "Confirm IFRS 9 is selected for the category."
        },
        {
          "ar": "حدد FVTPL أو انتخاب FVOCI المؤهل.",
          "en": "Determine default FVTPL or eligible FVOCI election."
        },
        {
          "ar": "اعترف بالتغير في الموضع الصحيح.",
          "en": "Recognise the change in the correct location."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "FVTPL",
            "en": "FVTPL"
          },
          "treatment": {
            "ar": "التغير في الربح أو الخسارة.",
            "en": "Changes go to profit or loss."
          },
          "ref": "IFRS 9:5.7.1"
        },
        {
          "item": {
            "ar": "FVOCI لحقوق الملكية",
            "en": "Equity FVOCI"
          },
          "treatment": {
            "ar": "التغير في OCI بلا إعادة تدوير عند البيع.",
            "en": "Changes in OCI with no recycling on disposal."
          },
          "ref": "IFRS 9:5.7.5; B5.7.1"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "زميلة بقيمة عادلة عبر الربح",
            "en": "Associate at FVTPL"
          },
          "prompt": {
            "ar": "تستعمل منشأة IFRS 9 في القوائم المنفصلة لفئة الزميلات. دفعت 210,000 ريال لأسهم زميلة بالقيمة العادلة، و2,000 رسوم معاملة مباشرة. لم تنتخب FVOCI. القيمة العادلة بعد سنة 235,000، دون توزيعات. سجل الشراء والقياس.",
            "en": "An entity applies IFRS 9 to associates in separate statements. It buys associate equity at SAR 210,000 fair value, paying SAR 2,000 direct transaction costs. No FVOCI election. Year-end fair value is SAR 235,000, no dividends. Record purchase and remeasurement."
          },
          "calculation": [
            {
              "math": "210,000 + 2,000 = 212,000 cash"
            },
            {
              "math": "235,000 − 210,000 = 25,000 gain"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "استثمار في زميلة — FVTPL",
                "en": "Associate investment — FVTPL"
              },
              "debit": 210000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف معاملة",
                "en": "Transaction expense"
              },
              "debit": 2000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 212000
            },
            {
              "account": {
                "ar": "استثمار في زميلة — زيادة القيمة",
                "en": "Associate investment — fair-value increase"
              },
              "debit": 25000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب قيمة عادلة — الربح أو الخسارة",
                "en": "Fair-value gain — P/L"
              },
              "debit": 0,
              "credit": 25000
            }
          ],
          "ref": "IAS 27:10; IFRS 9:5.1.1, 5.7.1"
        },
        {
          "title": {
            "ar": "انتخاب OCI لأسهم غير متاجرة",
            "en": "OCI election for non-trading equity"
          },
          "prompt": {
            "ar": "اختارت منشأة IFRS 9 لفئة المشاريع المشتركة في قوائمها المنفصلة. استثمار أسهم مؤهل غير متاجرة، قيمته العادلة 160,000 ريال مع رسوم مباشرة 4,000، وانتخبت نهائيًا FVOCI عند الاقتناء. القيمة العادلة في الإقفال 188,000؛ ثم بيع في اليوم نفسه نقدًا بالقيمة نفسها. لا توزيعات ولا رسوم بيع. سجل الشراء والقياس والبيع؛ لا تحويل اختياري داخل حقوق الملكية.",
            "en": "An entity selects IFRS 9 for its joint venture category in separate statements. A qualifying non-trading equity investment has fair value SAR 160,000 and direct costs 4,000, with an irrevocable FVOCI election at acquisition. Closing fair value is 188,000 and it is sold for the same cash price that day. No dividends or selling costs. Record acquisition, remeasurement and disposal; assume no optional within-equity transfer."
          },
          "calculation": [
            {
              "math": "160,000 + 4,000 = 164,000"
            },
            {
              "math": "188,000 − 164,000 = 24,000 OCI"
            },
            {
              "math": "188,000 − 188,000 = 0 P/L gain on sale"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "استثمار FVOCI",
                "en": "FVOCI investment"
              },
              "debit": 164000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية — شراء",
                "en": "Cash — purchase"
              },
              "debit": 0,
              "credit": 164000
            },
            {
              "account": {
                "ar": "استثمار FVOCI — إعادة قياس",
                "en": "FVOCI investment — remeasurement"
              },
              "debit": 24000,
              "credit": 0
            },
            {
              "account": {
                "ar": "OCI — مكسب القيمة العادلة",
                "en": "OCI — fair-value gain"
              },
              "debit": 0,
              "credit": 24000
            },
            {
              "account": {
                "ar": "نقدية — بيع",
                "en": "Cash — sale"
              },
              "debit": 188000,
              "credit": 0
            },
            {
              "account": {
                "ar": "استثمار FVOCI — استبعاد",
                "en": "FVOCI investment — derecognition"
              },
              "debit": 0,
              "credit": 188000
            }
          ],
          "ref": "IAS 27:10; IFRS 9:5.1.1, 5.7.5; B5.7.1"
        }
      ],
      "takeaways": [
        {
          "ar": "FVOCI اختيار عند الاعتراف الأولي لا بعد معرفة ارتفاع السعر.",
          "en": "FVOCI is elected at initial recognition, not after a price rise."
        },
        {
          "ar": "لا يضاف نصيب الربح وفق IAS 28 إلى استثمار يقاس بالقيمة العادلة.",
          "en": "Do not add IAS 28 profit share to a fair-value investment."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تطبيق IFRS 9 يتضمن القيمة العادلة مع التغييرات في الربح أو الخسارة افتراضيًا؛ يجوز اختيار OCI لأسهم مؤهلة غير محتفظ بها للمتاجرة عند الاعتراف الأولي.",
          "en": "Applying IFRS 9 to equity investments gives default FVTPL; qualifying non-trading equity investments may have an irrevocable OCI election at initial recognition."
        },
        "trap": {
          "ar": "لا تعِد تدوير OCI لأسهم منتخبة إلى الربح عند التخلص.",
          "en": "Do not recycle OCI for elected equity instruments into P/L on sale."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "قياس أولي ومصروف الرسوم",
              "en": "Initial measurement and expense of fees"
            },
            {
              "ar": "مكسب إعادة القياس",
              "en": "Remeasurement gain"
            }
          ],
          "why": {
            "ar": "القيمة الدفترية 235,000؛ مصروف المعاملة 2,000 ومكسب القيمة 25,000 في الربح أو الخسارة؛ لا تضف حصة من أرباح الزميلة فوق القيمة العادلة.",
            "en": "Closing amount is 235,000; expense 2,000 and gain 25,000 in P/L. Do not add a separate share of associate profit to fair value."
          }
        },
        {
          "steps": [
            {
              "ar": "التكلفة الأولية تشمل الرسوم",
              "en": "Initial amount includes direct fees"
            },
            {
              "ar": "التغير في OCI",
              "en": "Change in OCI"
            },
            {
              "ar": "القيمة المستبعدة تساوي المتحصلات",
              "en": "Derecognised carrying amount equals proceeds"
            }
          ],
          "why": {
            "ar": "يظل المكسب التراكمي 24,000 في حقوق الملكية ولا يعاد تدويره إلى الربح أو الخسارة عند البيع.",
            "en": "Cumulative gain 24,000 stays within equity and is not recycled to profit or loss on disposal."
          }
        }
      ],
      "exam": {
        "ar": "حدد القياس الأولي واللاحق ومكان المكسب أو الخسارة، وبيّن قاعدة الرسوم.",
        "en": "Show initial and subsequent measurement, gain/loss location and fee treatment."
      }
    }
  },
  {
    "sheet": {
      "id": "ias27-equity-method",
      "title": {
        "ar": "طريقة حقوق الملكية في المنفصلة",
        "en": "Equity method in separate statements"
      },
      "summary": {
        "ar": "عند اختيارها للفئة، يتغير الاستثمار بنصيب المستثمر من الربح أو الخسارة وOCI، ويخفض بالتوزيعات؛ تطبق IAS 28.",
        "en": "When elected for the category, the investment changes by investor share of P/L and OCI, less distributions; apply IAS 28."
      },
      "rules": [
        {
          "title": {
            "ar": "الاعتراف الأولي",
            "en": "Initial recognition"
          },
          "detail": {
            "ar": "الاستثمار يبدأ بالتكلفة؛ الشهرة الضمنية ضمن الاستثمار لا أصل مستقل.",
            "en": "Recognise investment at cost; implicit goodwill forms part of investment rather than a separate asset."
          },
          "ref": "IAS 27:10(c); IAS 28:10,32"
        },
        {
          "title": {
            "ar": "الحركة بعد الاقتناء",
            "en": "Post-acquisition movement"
          },
          "detail": {
            "ar": "زد أو اخفض القيمة الدفترية بنصيب نتائج ما بعد الاقتناء، وافصل الربح أو الخسارة عن OCI. التوزيعات تخفض الاستثمار.",
            "en": "Increase or decrease carrying amount by share of post-acquisition results, distinguishing P/L and OCI. Distributions reduce investment."
          },
          "ref": "IAS 28:10; IAS 27:12"
        },
        {
          "title": {
            "ar": "تطبيق IAS 28",
            "en": "Applying IAS 28"
          },
          "detail": {
            "ar": "طبّق قواعد IAS 28 الملائمة مثل فروق القيمة العادلة والسياسات المتسقة والأرباح غير المحققة مع المستثمر، بدل افتراض أن مجرد نسبة الربح تكفي دائمًا.",
            "en": "Apply relevant IAS 28 rules such as fair-value differentials, consistent policies and unrealised gains with the investor rather than assuming that a simple share of profit always suffices."
          },
          "ref": "IAS 27:10(c); IAS 28:28,32,35–36"
        }
      ],
      "flow": [
        {
          "ar": "ابدأ بالتكلفة.",
          "en": "Start with cost."
        },
        {
          "ar": "احسب نصيب النتيجة المعدل وOCI.",
          "en": "Compute adjusted result and OCI shares."
        },
        {
          "ar": "اطرح التوزيع وافحص القيمة الدفترية.",
          "en": "Deduct dividend and check carrying amount."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "نصيب الربح",
            "en": "Profit share"
          },
          "treatment": {
            "ar": "يزيد الاستثمار ويظهر في الربح أو الخسارة.",
            "en": "Increases investment and appears in P/L."
          },
          "ref": "IAS 28:10"
        },
        {
          "item": {
            "ar": "نصيب OCI",
            "en": "OCI share"
          },
          "treatment": {
            "ar": "يزيد أو ينقص الاستثمار ويظهر في OCI.",
            "en": "Changes investment and appears in OCI."
          },
          "ref": "IAS 28:10"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حركة استثمار بحقوق الملكية",
            "en": "Equity-method investment movement"
          },
          "prompt": {
            "ar": "استثمرت منشأة في 25% من زميلة بمبلغ 200,000 ريال نقدًا بداية العام، واختارت حقوق الملكية لفئة الزميلات في المنفصلة. الربح المعدل لما بعد الاقتناء 96,000، وOCI مكسب 16,000، وتوزيع معلن ومقبوض 40,000. لا فروق أخرى أو انخفاض. سجل القيود واحسب الإقفال.",
            "en": "At year start an entity acquires a 25% associate for SAR 200,000 cash and elects the equity method for associates in separate statements. Adjusted post-acquisition profit 96,000, OCI gain 16,000, dividends declared and received 40,000. No other differences or impairment. Record entries and closing amount."
          },
          "calculation": [
            {
              "math": "96,000 × 25% = 24,000"
            },
            {
              "math": "16,000 × 25% = 4,000"
            },
            {
              "math": "40,000 × 25% = 10,000"
            },
            {
              "math": "200,000 + 24,000 + 4,000 − 10,000 = 218,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "استثمار في زميلة — شراء",
                "en": "Associate investment — purchase"
              },
              "debit": 200000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية — شراء",
                "en": "Cash — purchase"
              },
              "debit": 0,
              "credit": 200000
            },
            {
              "account": {
                "ar": "استثمار — نصيب الربح",
                "en": "Investment — profit share"
              },
              "debit": 24000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نصيب ربح الزميلة",
                "en": "Share of associate profit"
              },
              "debit": 0,
              "credit": 24000
            },
            {
              "account": {
                "ar": "استثمار — نصيب OCI",
                "en": "Investment — OCI share"
              },
              "debit": 4000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نصيب OCI الزميلة",
                "en": "Share of associate OCI"
              },
              "debit": 0,
              "credit": 4000
            },
            {
              "account": {
                "ar": "نقدية — توزيع",
                "en": "Cash — dividend"
              },
              "debit": 10000,
              "credit": 0
            },
            {
              "account": {
                "ar": "استثمار — توزيع",
                "en": "Investment — dividend"
              },
              "debit": 0,
              "credit": 10000
            }
          ],
          "ref": "IAS 27:10(c),12; IAS 28:10"
        }
      ],
      "takeaways": [
        {
          "ar": "طبّق حقوق الملكية أو IFRS 9 أو التكلفة لكل فئة وفق الاختيار.",
          "en": "Apply the elected method consistently per category."
        },
        {
          "ar": "لا تضاعف الربح بإثبات التوزيع دخلًا أيضًا.",
          "en": "Do not double count dividend income."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "عند اختيارها للفئة، يتغير الاستثمار بنصيب المستثمر من الربح أو الخسارة وOCI، ويخفض بالتوزيعات؛ تطبق IAS 28.",
          "en": "When elected for the category, the investment changes by investor share of P/L and OCI, less distributions; apply IAS 28."
        },
        "trap": {
          "ar": "الـOCI لا يصبح ربحًا لمجرد استخدام طريقة حقوق الملكية.",
          "en": "OCI does not become P/L just because the equity method is elected."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "نصيب الربح",
              "en": "Profit share"
            },
            {
              "ar": "نصيب OCI",
              "en": "OCI share"
            },
            {
              "ar": "التوزيع",
              "en": "Dividend share"
            },
            {
              "ar": "قيمة الإقفال",
              "en": "Closing carrying amount"
            }
          ],
          "why": {
            "ar": "الربح 24,000 وOCI 4,000، والتوزيع يخفض الاستثمار 10,000؛ الإقفال 218,000. لا يعرض استثمار الزميلة بندًا ببند مثل تابعة موحدة.",
            "en": "P/L 24,000, OCI 4,000, dividend reduces investment 10,000; closing 218,000. Do not present associate line-by-line like a consolidated subsidiary."
          }
        }
      ],
      "exam": {
        "ar": "اكتب حركة من التكلفة إلى الإقفال مع فصل ربح/OCI/التوزيع.",
        "en": "Write movement from cost to close, separating P/L, OCI and dividends."
      }
    }
  },
  {
    "sheet": {
      "id": "ias27-impairment-held-sale",
      "title": {
        "ar": "الانخفاض والتصنيف محتفظًا به للبيع",
        "en": "Impairment and held-for-sale classification"
      },
      "summary": {
        "ar": "يخضع الاستثمار بالتكلفة لاختبار IAS 36 عند وجود مؤشر؛ وعند تحقق IFRS 5 يطبق على استثمارات التكلفة وحقوق الملكية بخلاف قياس IFRS 9.",
        "en": "Cost investments are tested under IAS 36 when indicators arise; IFRS 5 applies to cost and equity-accounted investments classified as held for sale, unlike IFRS 9 measurement."
      },
      "rules": [
        {
          "title": {
            "ar": "انخفاض التكلفة",
            "en": "Impairment under cost"
          },
          "detail": {
            "ar": "اختبار IAS 36 عند المؤشرات؛ القيمة القابلة للاسترداد هي الأكبر من القيمة العادلة ناقص تكاليف الاستبعاد والقيمة الاستخدامية. المصروف عندما تتجاوز القيمة الدفترية القيمة القابلة للاسترداد.",
            "en": "Test under IAS 36 when indicators exist; recoverable amount is the higher of fair value less costs of disposal and value in use. Recognise loss if carrying amount exceeds recoverable amount."
          },
          "ref": "IAS 36:9,18,59; IAS 27:10"
        },
        {
          "title": {
            "ar": "مؤشر من التوزيعات",
            "en": "Dividend indicator"
          },
          "detail": {
            "ar": "قد يدل توزيع كبير أو تجاوز القيمة الدفترية في المنفصلة صافي الأصول الموحدة للتابعة بما فيها الشهرة ذات الصلة على انخفاض؛ لا تسجل انخفاضًا آليًا دون اختبار.",
            "en": "High dividends or separate carrying amount exceeding the subsidiary's consolidated net assets including related goodwill may be impairment indicators; test rather than automatically impair."
          },
          "ref": "IAS 36:12(h)"
        },
        {
          "title": {
            "ar": "المحتفظ به للبيع",
            "en": "Held for sale"
          },
          "detail": {
            "ar": "عند استيفاء IFRS 5: متاح للبيع الفوري بحالته الراهنة وبيع مرجح بدرجة كبيرة، يقاس الاستثمار بالتكلفة أو حقوق الملكية وفق IFRS 5 بالأقل من الدفترية والقيمة العادلة ناقص تكاليف البيع. أما استثمارات IFRS 9 فلا يتغير قياسها.",
            "en": "When IFRS 5 criteria are met (available for immediate sale in present condition, sale highly probable), cost/equity investments are measured under IFRS 5 at lower of carrying amount and fair value less costs to sell. IFRS 9 investment measurement is unchanged."
          },
          "ref": "IAS 27:10; IFRS 5:6–8,15,18"
        }
      ],
      "flow": [
        {
          "ar": "افحص مؤشر انخفاض.",
          "en": "Check impairment indicators."
        },
        {
          "ar": "حدد القابلة للاسترداد قبل أي تصنيف للبيع.",
          "en": "Determine recoverable amount before any held-for-sale classification."
        },
        {
          "ar": "اختبر IFRS 5 وحدد القياس المناسب.",
          "en": "Test IFRS 5 criteria and determine applicable measurement."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "استثمار بالتكلفة",
            "en": "Cost investment"
          },
          "treatment": {
            "ar": "IAS 36 ثم IFRS 5 إذا تأهل.",
            "en": "IAS 36 then IFRS 5 if eligible."
          },
          "ref": "IAS 36:9; IAS 27:10"
        },
        {
          "item": {
            "ar": "استثمار وفق IFRS 9",
            "en": "IFRS 9 investment"
          },
          "treatment": {
            "ar": "لا تغيير في قياس IFRS 9 لمجرد تصنيفه للبيع.",
            "en": "IFRS 9 measurement does not change just because classified held for sale."
          },
          "ref": "IAS 27:10; IFRS 5:5(c)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تراجع استثمار بالتكلفة",
            "en": "Cost investment impairment"
          },
          "prompt": {
            "ar": "استثمار تابعة في المنفصلة بالتكلفة وقيمته الدفترية 400,000 ريال. خسائر متواصلة مؤشر انخفاض. القيمة العادلة ناقص تكاليف الاستبعاد 310,000 والقيمة الاستخدامية 340,000. لا إعادة تقييم ولا انخفاض سابق. احسب القيد.",
            "en": "A cost-method subsidiary investment in separate statements carries SAR 400,000. Repeated losses indicate impairment. Fair value less disposal costs is SAR 310,000; value in use SAR 340,000. No revaluation or prior impairment. Calculate and record."
          },
          "calculation": [
            {
              "math": "max(310,000, 340,000) = 340,000"
            },
            {
              "math": "400,000 − 340,000 = 60,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة انخفاض — الربح أو الخسارة",
                "en": "Impairment loss — P/L"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "استثمار في تابعة",
                "en": "Investment in subsidiary"
              },
              "debit": 0,
              "credit": 60000
            }
          ],
          "ref": "IAS 27:10; IAS 36:18,59–60"
        },
        {
          "title": {
            "ar": "قرار بيع تابعة بالتكلفة",
            "en": "Decision to sell cost investment in subsidiary"
          },
          "prompt": {
            "ar": "استثمار تابعة بالتكلفة قيمته الدفترية 250,000 ريال بعد تطبيق IAS 36 حتى تاريخ التصنيف. استوفى الآن شروط IFRS 5 للبيع، وقيمته العادلة 240,000، وتكاليف البيع 12,000. أعد التصنيف في المنفصلة واحسب خسارة IFRS 5. لا بيع تم حتى الآن.",
            "en": "A cost-method subsidiary investment carries SAR 250,000 after applying IAS 36 up to the classification date. It now meets IFRS 5 held-for-sale criteria; fair value 240,000, selling costs 12,000. Reclassify in separate statements and calculate IFRS 5 loss. No actual sale yet."
          },
          "calculation": [
            {
              "math": "240,000 − 12,000 = 228,000"
            },
            {
              "math": "min(250,000, 228,000) = 228,000"
            },
            {
              "math": "250,000 − 228,000 = 22,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة قياس IFRS 5",
                "en": "IFRS 5 measurement loss"
              },
              "debit": 22000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل محتفظ به للبيع — استثمار",
                "en": "Asset held for sale — investment"
              },
              "debit": 228000,
              "credit": 0
            },
            {
              "account": {
                "ar": "استثمار في تابعة",
                "en": "Investment in subsidiary"
              },
              "debit": 0,
              "credit": 250000
            }
          ],
          "ref": "IAS 27:10; IFRS 5:6–8,15,18,38"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تخلط الأعلى في IAS 36 بالأقل في IFRS 5.",
          "en": "Distinguish higher amount under IAS 36 from lower amount under IFRS 5."
        },
        {
          "ar": "تحقق من شروط التصنيف دون الاعتماد على نية البيع فقط.",
          "en": "Check classification criteria beyond mere intention to sell."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يخضع الاستثمار بالتكلفة لاختبار IAS 36 عند وجود مؤشر؛ وعند تحقق IFRS 5 يطبق على استثمارات التكلفة وحقوق الملكية بخلاف قياس IFRS 9.",
          "en": "Cost investments are tested under IAS 36 when indicators arise; IFRS 5 applies to cost and equity-accounted investments classified as held for sale, unlike IFRS 9 measurement."
        },
        "trap": {
          "ar": "لا تستخدم القيمة العادلة ناقص تكاليف البيع وحدها لاختبار IAS 36.",
          "en": "Do not use only fair value less selling costs for an IAS 36 test."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القيمة القابلة للاسترداد",
              "en": "Recoverable amount"
            },
            {
              "ar": "خسارة الانخفاض",
              "en": "Impairment loss"
            }
          ],
          "why": {
            "ar": "اختبار IAS 36 على استثمار الأم كأصل واحد يعطي 60,000؛ لا تجزئه إلى أصول التابعة أو الشهرة في القوائم المنفصلة.",
            "en": "IAS 36 tests parent's investment as one asset and gives a 60,000 loss; do not split into subsidiary assets or goodwill in separate statements."
          }
        },
        {
          "steps": [
            {
              "ar": "القيمة العادلة ناقص تكاليف البيع",
              "en": "Fair value less costs to sell"
            },
            {
              "ar": "القياس بالأقل",
              "en": "Lower measurement"
            },
            {
              "ar": "خسارة القياس",
              "en": "Measurement loss"
            }
          ],
          "why": {
            "ar": "يظهر أصل محتفظ به للبيع 228,000 وخسارة 22,000؛ ليس قيد بيع نقدي. لو كان وفق IFRS 9 لا يعاد قياسه بالقاعدة نفسها لمجرد IFRS 5.",
            "en": "Present held-for-sale asset 228,000 and loss 22,000; not a sale entry. An IFRS 9 investment would not switch to this measurement solely because of IFRS 5 classification."
          }
        }
      ],
      "exam": {
        "ar": "بيّن توقيت اختبار IAS 36، شروط IFRS 5 والقياس والقيد دون استبعاد مبكر.",
        "en": "State timing of IAS 36, IFRS 5 criteria, measurement and journal without premature derecognition."
      }
    }
  },
  {
    "sheet": {
      "id": "ias27-investment-entity",
      "title": {
        "ar": "المنشأة الاستثمارية والإعفاءات",
        "en": "Investment entities and exemptions"
      },
      "summary": {
        "ar": "تتطلب بعض الحالات نفس المعالجة بالقيمة العادلة عبر الربح أو الخسارة في المنفصلة كما في IFRS 10 أو IAS 28، وقد تجيز الاستثناءات قوائم منفصلة وحدها.",
        "en": "Certain situations require matching FVTPL in separate statements as under IFRS 10 or IAS 28; specified exemptions may permit separate statements alone."
      },
      "rules": [
        {
          "title": {
            "ar": "منشأة استثمارية",
            "en": "Investment entity"
          },
          "detail": {
            "ar": "إذا وجب على الأم الاستثمارية قياس التابعة وفق IFRS 10:31 بالقيمة العادلة عبر الربح أو الخسارة، وجب نفس القياس في المنفصلة. لا يطبق تلقائيًا على تابعة تقدم خدمات استثمارية تستوجب توحيدها وفق IFRS 10:32.",
            "en": "If an investment entity must measure a subsidiary under IFRS 10:31 at FVTPL, apply same measurement in separate statements. Do not automatically extend to an investment-related service subsidiary requiring consolidation under IFRS 10:32."
          },
          "ref": "IAS 27:11A; IFRS 10:31–32"
        },
        {
          "title": {
            "ar": "القوائم الوحيدة",
            "en": "Only financial statements"
          },
          "detail": {
            "ar": "يجوز للمعفى من التوحيد وفق IFRS 10:4(a) أو من طريقة حقوق الملكية وفق IAS 28:17 أن يقدم المنفصلة وحدها. المنشأة الاستثمارية المطلوب منها طوال الفترة الحالية والمقارنة تطبيق استثناء التوحيد لكل التوابع تقدم المنفصلة وحدها.",
            "en": "An entity exempt from consolidation under IFRS 10:4(a) or equity accounting under IAS 28:17 may present separate statements alone. An investment entity required throughout current and comparative periods to apply the consolidation exception to all subsidiaries presents separate statements alone."
          },
          "ref": "IAS 27:8–8A"
        },
        {
          "title": {
            "ar": "ليست صفة اختيارية",
            "en": "Not a discretionary label"
          },
          "detail": {
            "ar": "صفة المنشأة الاستثمارية تستند لمعايير IFRS 10؛ لا تختارها لمجرد تجنب التوحيد. عند عدم تحقق الشروط لا تستند إلى الاستثناء.",
            "en": "Investment entity status depends on IFRS 10 criteria; it cannot be chosen merely to avoid consolidation. Do not invoke exemption if criteria are unmet."
          },
          "ref": "IFRS 10:27–30; IAS 27:8A,11A"
        }
      ],
      "flow": [
        {
          "ar": "اختبر صفة المنشأة الاستثمارية أو الإعفاء.",
          "en": "Test investment-entity status or exemption."
        },
        {
          "ar": "حدد التوابع الخاضعة للقيمة العادلة والخدمات المستثناة.",
          "en": "Identify FVTPL subsidiaries versus service exceptions."
        },
        {
          "ar": "طبّق نفس القياس في المنفصلة.",
          "en": "Use the same measurement in separate statements."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تابعة استثمارية تخضع IFRS 10:31",
            "en": "Subsidiary subject to IFRS 10:31"
          },
          "treatment": {
            "ar": "FVTPL إلزامي في المنفصلة.",
            "en": "FVTPL mandatory in separate statements."
          },
          "ref": "IAS 27:11A"
        },
        {
          "item": {
            "ar": "تابعة خدمات وفق IFRS 10:32",
            "en": "Service subsidiary under IFRS 10:32"
          },
          "treatment": {
            "ar": "تجمع وفق IFRS 10؛ لا يفرض IAS 27:11A عليها FVTPL لمجرد الصفة.",
            "en": "Consolidate under IFRS 10; IAS 27:11A does not impose FVTPL solely because of status."
          },
          "ref": "IFRS 10:32; IAS 27:10–11A"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تابعة تقاس بالقيمة العادلة إلزاميًا",
            "en": "Subsidiary mandatorily measured at fair value"
          },
          "prompt": {
            "ar": "تستوفي أم جميع شروط المنشأة الاستثمارية. تملك تابعة لا تقدم خدمات استثمارية وواجبة القياس FVTPL وفق IFRS 10:31. دفعت 500,000 ريال بالقيمة العادلة أول الفترة؛ القيمة العادلة 565,000 في الإقفال، لا رسوم أو توزيعات. سجل في قوائم الأم المنفصلة.",
            "en": "A parent meets all investment entity criteria. It owns a non-service subsidiary required to be measured at FVTPL under IFRS 10:31. It pays fair value SAR 500,000 at the start of the period; fair value 565,000 at close, no fees or dividends. Record in separate statements."
          },
          "calculation": [
            {
              "math": "Initial FV = 500,000"
            },
            {
              "math": "565,000 − 500,000 = 65,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "استثمار FVTPL",
                "en": "FVTPL investment"
              },
              "debit": 500000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 500000
            },
            {
              "account": {
                "ar": "استثمار — زيادة قيمة عادلة",
                "en": "Investment — fair value increase"
              },
              "debit": 65000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب قيمة عادلة — الربح أو الخسارة",
                "en": "Fair-value gain — P/L"
              },
              "debit": 0,
              "credit": 65000
            }
          ],
          "ref": "IAS 27:11A; IFRS 10:31; IFRS 9:5.7.1"
        }
      ],
      "takeaways": [
        {
          "ar": "إعفاء التوحيد مشروط لا تلقائي.",
          "en": "Consolidation exemption is conditional."
        },
        {
          "ar": "قواعد التوابع التي تقدم خدمات استثمارية مختلفة.",
          "en": "Investment-related service subsidiary rules differ."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تتطلب بعض الحالات نفس المعالجة بالقيمة العادلة عبر الربح أو الخسارة في المنفصلة كما في IFRS 10 أو IAS 28، وقد تجيز الاستثناءات قوائم منفصلة وحدها.",
          "en": "Certain situations require matching FVTPL in separate statements as under IFRS 10 or IAS 28; specified exemptions may permit separate statements alone."
        },
        "trap": {
          "ar": "لا تخلط أمًا استثمارية مع أم عادية لديها محفظة أسهم.",
          "en": "Do not confuse an investment entity parent with an ordinary parent holding shares."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القيمة العادلة الأولية",
              "en": "Initial fair value"
            },
            {
              "ar": "مكسب القيمة العادلة",
              "en": "Fair-value gain"
            }
          ],
          "why": {
            "ar": "FVTPL هنا متطلب لا بديل اختياري؛ لا تطبق تكلفة أو FVOCI على هذه التابعة في المنفصلة.",
            "en": "FVTPL here is required rather than an optional policy; neither cost nor FVOCI is permitted for this subsidiary in separate statements."
          }
        }
      ],
      "exam": {
        "ar": "ابدأ بصفة المنشأة، ثم اذكر سبب القياس المطلوب، واحسب مكسب FVTPL.",
        "en": "Identify entity status first, explain required measure and calculate FVTPL gain."
      }
    }
  },
  {
    "sheet": {
      "id": "ias27-disclosures",
      "title": {
        "ar": "الإفصاح وقراءة القوائم المنفصلة",
        "en": "Disclosures and reading separate statements"
      },
      "summary": {
        "ar": "توضح المنشأة أن القوائم منفصلة، والاستثمارات الجوهرية وبلدانها ونسب الملكية والتصويت وطريقة المحاسبة، وتربط بالقوائم الأخرى حيث يلزم.",
        "en": "Identify statements as separate, disclose significant investments, countries, ownership/voting interests and methods, and link related statements where required."
      },
      "rules": [
        {
          "title": {
            "ar": "إفصاح المنشأة غير المعفاة",
            "en": "Non-exempt entity disclosures"
          },
          "detail": {
            "ar": "اذكر أن القوائم منفصلة وسبب إعدادها إن لم يفرضه القانون، وحدد القوائم ذات الصلة المعدة وفق IFRS 10 أو IFRS 11 أو IAS 28. اعرض قائمة الاستثمارات الهامة وطريقة المحاسبة.",
            "en": "Identify statements as separate and reasons if not legally required, identify related financial statements prepared under IFRS 10, IFRS 11 or IAS 28, and provide list of significant investments and accounting method."
          },
          "ref": "IAS 27:17"
        },
        {
          "title": {
            "ar": "إفصاحات الإعفاء",
            "en": "Exemption disclosures"
          },
          "detail": {
            "ar": "الأم المعفاة من التوحيد تفصح عن استخدام الإعفاء وعن الأم التي أصدرت قوائم موحدة متاحة للجمهور وفق IFRS، وموقع الحصول عليها، والاستثمارات الهامة والسياسة. تطبق المنشأة الاستثمارية ذات القوائم المنفصلة الوحيدة الإفصاحات الخاصة بـIFRS 12.",
            "en": "Parent using consolidation exemption discloses the exemption, parent publishing IFRS consolidated statements for public use and where to obtain them, significant investments and method. Investment entity with separate statements as its only statements applies relevant IFRS 12 disclosures."
          },
          "ref": "IAS 27:16–16A"
        },
        {
          "title": {
            "ar": "بيانات الاستثمارات",
            "en": "Investment details"
          },
          "detail": {
            "ar": "اسم كل استثمار هام ومكان العمل الرئيس وبلد التأسيس إذا اختلف، ونسبة الملكية ونسبة التصويت إذا اختلفت؛ صف الطريقة لكل فئة.",
            "en": "Name of significant investment, principal place of business and country of incorporation if different, ownership and voting percentages if different; describe method by category."
          },
          "ref": "IAS 27:16(b)–(c),17(b)–(c)"
        }
      ],
      "flow": [
        {
          "ar": "حدد الوضع: قوائم إضافية أم الإعفاء.",
          "en": "Identify additional statements versus exemption."
        },
        {
          "ar": "استخرج الاستثمار الهام والنسب والموقع.",
          "en": "List significant investments, interests and locations."
        },
        {
          "ar": "وضح السياسة والقوائم المرتبطة.",
          "en": "State policy and related statements."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "ملكيات وحقوق تصويت مختلفة",
            "en": "Different ownership and votes"
          },
          "treatment": {
            "ar": "اعرض كلتا النسبتين لا واحدة فقط.",
            "en": "Disclose both percentages, not just one."
          },
          "ref": "IAS 27:17(b)"
        },
        {
          "item": {
            "ar": "أم معفاة",
            "en": "Exempt parent"
          },
          "treatment": {
            "ar": "أفصح عن الإعفاء والأم التي أصدرت القوائم ومكان الحصول عليها.",
            "en": "Disclose exemption, reporting parent and location of publicly available statements."
          },
          "ref": "IAS 27:16"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تجهيز إفصاح دون معاملات",
            "en": "Preparing disclosure — no transaction"
          },
          "prompt": {
            "ar": "تعد أم قوائم موحدة ومنفصلة طوعًا. استثماران هامان: تابعة باسم «مكونات الرياض» (نشاط رئيس الرياض وتأسيس المملكة العربية السعودية، تكلفة 500,000 ريال، ملكية 75% وحقوق تصويت 80%) وزميلة باسم «مواد النيل» (نشاط وتأسيس مصر، حقوق الملكية بقيمة دفترية 210,000 ريال، ملكية وتصويت 30%). اذكر البيانات الأساسية للإفصاح والسياسة وأي إجمالي مرجعي، ولا تسجل قيدًا لأن كل المبالغ مثبتة بالفعل.",
            "en": "A parent voluntarily prepares consolidated and separate statements. Significant investments: a subsidiary named Riyadh Components (principal business Riyadh and incorporated Saudi Arabia; cost SAR 500,000, ownership 75%, votes 80%) and an associate named Nile Materials (business and incorporation Egypt; equity method carrying amount SAR 210,000, ownership and votes 30%). State essential disclosure details, policy and a reference total. Do not post an entry; all balances are already recognised."
          },
          "calculation": [
            {
              "math": "500,000 + 210,000 = 710,000"
            },
            {
              "math": "80% − 75% = 5 percentage points"
            }
          ],
          "journals": [],
          "ref": "IAS 27:17"
        }
      ],
      "takeaways": [
        {
          "ar": "الإفصاح ليس قيدًا محاسبيًا جديدًا.",
          "en": "Disclosure is not a new accounting entry."
        },
        {
          "ar": "اذكر القوائم المرتبطة وسبب إعداد المنفصلة.",
          "en": "Identify related statements and reasons for separate preparation."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "توضح المنشأة أن القوائم منفصلة، والاستثمارات الجوهرية وبلدانها ونسب الملكية والتصويت وطريقة المحاسبة، وتربط بالقوائم الأخرى حيث يلزم.",
          "en": "Identify statements as separate, disclose significant investments, countries, ownership/voting interests and methods, and link related statements where required."
        },
        "trap": {
          "ar": "لا تكتفِ بإجمالي الاستثمارات إذا كان المطلوب إفصاح الاستثمارات الهامة.",
          "en": "Do not give only total investments if significant-investment disclosures are requested."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إجمالي دفتري مرجعي لا بديل عن الإفصاح الفردي",
              "en": "Reference carrying total, not a substitute for individual disclosure"
            },
            {
              "ar": "اختلاف حصة الملكية والتصويت للتابعة",
              "en": "Ownership versus votes for subsidiary"
            }
          ],
          "why": {
            "ar": "يذكر إعدادها طوعًا ووجود الموحدة المرتبطة؛ يدرج اسم كل استثمار وموقعه ونسبته والسياسة، ويذكر 75% و80% لمكونات الرياض و30% لمواد النيل. لا قيد جديد للإفصاح.",
            "en": "State voluntary preparation and related consolidated statements; list name, location, interests and accounting policy for each, including both 75% and 80% for Riyadh Components and 30% for Nile Materials. No new entry for disclosure."
          }
        }
      ],
      "exam": {
        "ar": "حدد نوع القوائم ثم المعلومات اللازمة لكل استثمار هام والطريقة.",
        "en": "Identify statement type, then required details and accounting method for each significant investment."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
