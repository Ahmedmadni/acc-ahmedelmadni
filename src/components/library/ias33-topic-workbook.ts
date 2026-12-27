import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IAS 33 EPS calculation/disclosure cases, ACCA DipIFR Dec 2026–Jun 2027. No recognition journals and no past/mock paper data. */
export const ias33Topics = [
  {
    "sheet": {
      "id": "ias33-scope-numerator",
      "title": {
        "ar": "نطاق IAS 33 وبسط الربحية الأساسية",
        "en": "IAS 33 scope and basic EPS numerator"
      },
      "summary": {
        "ar": "ربحية السهم الأساسية تربط أرباح حملة الأسهم العادية للأم بمتوسط الأسهم العادية القائمة المرجح، لا إجمالي أرباح المجموعة قبل NCI.",
        "en": "Basic EPS links earnings attributable to parent's ordinary equity holders to weighted-average outstanding ordinary shares, not group profit before NCI."
      },
      "rules": [
        {
          "title": {
            "ar": "النطاق",
            "en": "Scope"
          },
          "detail": {
            "ar": "المنشآت ذات الأسهم العادية أو المحتملة المتداولة علنًا، أو التي تقدم قوائم لجهة سوق مالية بغرض الإصدار العام؛ من يفصح طوعًا يتبع المعيار. إذا عرضت قوائم موحدة ومنفصلة معًا، يكفي EPS الموحد المطلوب.",
            "en": "Entities with publicly traded ordinary/potential ordinary shares or filing for public issuance; voluntary EPS follows IAS33. Where consolidated/separate presented together, required EPS is consolidated."
          },
          "ref": "IAS 33:2–4"
        },
        {
          "title": {
            "ar": "البسط",
            "en": "Numerator"
          },
          "detail": {
            "ar": "ابدأ بربح أو خسارة منسوبة للأم بعد استبعاد NCI، وعدل توزيعات الأسهم الممتازة المصنفة حقوق ملكية بعد الضريبة بحسب الحقوق. لا تخصم مرة أخرى عائد أداة مصنفة التزامًا وقد أُثبت في الربح.",
            "en": "Start with profit/loss attributable to parent after NCI, adjust equity-classified preference dividends after tax according to rights. Do not deduct liability-classified instrument return already expensed."
          },
          "ref": "IAS 33:10–14, A1"
        },
        {
          "title": {
            "ar": "الممتازة التراكمية وغير التراكمية",
            "en": "Cumulative and non-cumulative preference"
          },
          "detail": {
            "ar": "التراكمية: مبلغ السنة المطلوب سواء أعلن أم لا دون متأخرات السنوات السابقة. غير التراكمية: المبلغ المعلن للسنة. افصل البنود المخصصة لفئات المشاركة إن وجدت.",
            "en": "Cumulative: current-period required dividends whether declared or not, excluding previous-period arrears. Non-cumulative: dividends declared for period. Consider participating class allocations if relevant."
          },
          "ref": "IAS 33:14,A13–A14"
        }
      ],
      "flow": [
        {
          "ar": "حدد نطاق المعيار والربح المنسوب للأم.",
          "en": "Identify scope and profit attributable to parent."
        },
        {
          "ar": "اطرح حقوق الممتازة للسنة وفق التصنيف والاستحقاق.",
          "en": "Deduct current preference entitlements by classification."
        },
        {
          "ar": "اقسم الربح العادي على المتوسط المرجح.",
          "en": "Divide ordinary earnings by weighted shares."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "ربح المجموعة",
            "en": "Group profit"
          },
          "treatment": {
            "ar": "اطرح NCI.",
            "en": "Deduct NCI."
          },
          "ref": "IAS 33:A1"
        },
        {
          "item": {
            "ar": "ممتازة مصنفة التزامًا",
            "en": "Liability preference"
          },
          "treatment": {
            "ar": "لا تخصم تكلفة مثبتة مرة ثانية.",
            "en": "Do not double count recognised finance cost."
          },
          "ref": "IAS 33:12–14"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مجموعة وحقوق ممتازة",
            "en": "Group and preference rights"
          },
          "prompt": {
            "ar": "ربح المجموعة 600,000 ريال بعد ضريبة الدخل ومصروف عائد أسهم ممتازة مصنفة التزامًا 18,000. NCI من الربح 90,000. حقوق ممتازة تراكمية للسنة 30,000 لم تُعلن، ومتأخرات السنة السابقة 10,000 أعلنت الآن. غير تراكمية مصنفة حقوق ملكية أعلن عنها للسنة 12,000. الأسهم العادية المرجحة 200,000. لا أثر ضريبي إضافي على التعديلات. احسب EPS الأساسي.",
            "en": "Group profit SAR 600,000 after tax and liability-classified preference return expense 18,000. NCI profit 90,000. Current cumulative equity preference dividends 30,000 undeclared, prior arrears 10,000 declared now. Non-cumulative equity preference dividends declared for year 12,000. Weighted ordinary shares 200,000. No further tax effects. Compute basic EPS."
          },
          "calculation": [
            {
              "math": "600,000 − 90,000 = 510,000"
            },
            {
              "math": "510,000 − 30,000 − 12,000 = 468,000"
            },
            {
              "math": "468,000 ÷ 200,000 = SAR 2.34"
            }
          ],
          "journals": [],
          "ref": "IAS 33:10–14,A1"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد نطاق المعيار والربح المنسوب للأم.",
          "en": "Identify scope and profit attributable to parent."
        },
        {
          "ar": "اقسم الربح العادي على المتوسط المرجح.",
          "en": "Divide ordinary earnings by weighted shares."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "ربحية السهم الأساسية تربط أرباح حملة الأسهم العادية للأم بمتوسط الأسهم العادية القائمة المرجح، لا إجمالي أرباح المجموعة قبل NCI.",
          "en": "Basic EPS links earnings attributable to parent's ordinary equity holders to weighted-average outstanding ordinary shares, not group profit before NCI."
        },
        "trap": {
          "ar": "لا تقسم إجمالي ربح المجموعة أو تخصم كل التوزيعات تلقائيًا.",
          "en": "Do not divide total group profit or deduct all dividends mechanically."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "ربح الأم",
              "en": "Parent attributable"
            },
            {
              "ar": "ربح حملة العادية",
              "en": "Ordinary holders' earnings"
            },
            {
              "ar": "ربحية السهم",
              "en": "Basic EPS"
            }
          ],
          "why": {
            "ar": "لا تخصم 18,000 مرة ثانية لأنها في الربح، ولا متأخرات السنة السابقة. التراكمية للسنة تخصم حتى دون إعلان. EPS 2.34 ريال لكل سهم لا قيد جديد.",
            "en": "Do not deduct 18,000 again, already in P/L, nor prior arrears. Deduct current cumulative dividends despite nondeclaration. EPS SAR 2.34 per share; no new entry."
          }
        }
      ],
      "exam": {
        "ar": "حدد البسط والمقام، اعرض المتوسط المرجح وأثر التخفيف أو سبب الاستبعاد، ولا تخترع قيدًا.",
        "en": "Identify numerator and denominator, show weighting and dilution or exclusion, do not invent journal."
      }
    }
  },
  {
    "sheet": {
      "id": "ias33-weighted-shares",
      "title": {
        "ar": "المتوسط المرجح للأسهم العادية",
        "en": "Weighted-average ordinary shares"
      },
      "summary": {
        "ar": "أدخل الأسهم العادية القائمة من تاريخ تغير الموارد أو حق المقابل، مع وزن زمني؛ أسهم الخزينة لا تعد قائمة.",
        "en": "Include outstanding ordinary shares from date resources/consideration rights change, weighted by time; treasury shares not outstanding."
      },
      "rules": [
        {
          "title": {
            "ar": "الوزن الزمني",
            "en": "Time weighting"
          },
          "detail": {
            "ar": "عدد الأسهم الافتتاحي يعدل بالأسهم المصدرة أو المعاد شراؤها مضروبة في عامل الترجيح حسب الأيام؛ تقريب الأشهر جائز إذا مناسب. عدد الأسهم المصرح به لا يفيد وحده.",
            "en": "Opening outstanding shares adjusted by issues/repurchases times period weighting by days; reasonable monthly approximation permitted. Authorised shares alone irrelevant."
          },
          "ref": "IAS 33:19–20"
        },
        {
          "title": {
            "ar": "تاريخ الإصدار",
            "en": "Issue date"
          },
          "detail": {
            "ar": "الأسهم غالبًا تدخل من تاريخ استحقاق المقابل، عادة تاريخ الإصدار؛ في تجميع الأعمال من تاريخ الاستحواذ؛ عند تحويل دين من تاريخ توقف الفائدة. أسهم مقابل شروط محتملة من تاريخ تحقق جميع الشروط.",
            "en": "Generally include from when consideration receivable, usually issue; business combination from acquisition date; debt conversion from date interest ceases; contingently issuable shares when all conditions satisfied."
          },
          "ref": "IAS 33:21–24"
        },
        {
          "title": {
            "ar": "الخزينة",
            "en": "Treasury shares"
          },
          "detail": {
            "ar": "اطرح المعاد شراؤها من الأسهم القائمة من تاريخ حيازتها؛ إعادة الإصدار تدخل من التاريخ المناسب. EPS ليس على مجموع الأسهم المصدرة إذا كانت خزينة قائمة.",
            "en": "Exclude repurchased shares from acquisition date; reissued shares enter at appropriate date. EPS not based on gross issued shares when treasury held."
          },
          "ref": "IAS 33:19–21; IAS 32"
        }
      ],
      "flow": [
        {
          "ar": "حدد الأسهم القائمة الافتتاحية وتواريخ التغير.",
          "en": "Identify opening outstanding and change dates."
        },
        {
          "ar": "رجح كل فترة بعد الإصدار أو الشراء.",
          "en": "Weight each interval following issue/repurchase."
        },
        {
          "ar": "اجمع المتوسط واحسب الأساسي.",
          "en": "Aggregate weighted shares and compute basic EPS."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إصدار نقدي",
            "en": "Cash issue"
          },
          "treatment": {
            "ar": "رجح من تاريخ استحقاق المقابل.",
            "en": "Weight from when consideration receivable."
          },
          "ref": "IAS 33:21"
        },
        {
          "item": {
            "ar": "إعادة شراء",
            "en": "Repurchase"
          },
          "treatment": {
            "ar": "اطرح من العدد القائم.",
            "en": "Reduce outstanding shares."
          },
          "ref": "IAS 33:19–20"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إصدار ثم إعادة شراء",
            "en": "Issue then repurchase"
          },
          "prompt": {
            "ar": "بدأت السنة بـ120,000 سهم قائم. أصدرت 60,000 مقابل نقد بسعر السوق في 1 أبريل، ثم أعادت شراء 30,000 كسهم خزينة في 1 أكتوبر. السنة 12 شهرًا من يناير إلى ديسمبر وأرباح العادية 510,000 ريال. استخدم تقريب الأشهر المقبول واحسب المتوسط وEPS.",
            "en": "Opening 120,000 outstanding shares. Cash issue of 60,000 at market price on 1 April; repurchased 30,000 as treasury on 1 October. Jan–Dec 12 months and ordinary earnings SAR 510,000. Use appropriate monthly approximation and compute weighted average/EPS."
          },
          "calculation": [
            {
              "math": "120,000 × 3/12 = 30,000"
            },
            {
              "math": "180,000 × 6/12 = 90,000"
            },
            {
              "math": "150,000 × 3/12 = 37,500"
            },
            {
              "math": "30,000 + 90,000 + 37,500 = 157,500"
            },
            {
              "math": "510,000 ÷ 157,500 ≈ SAR 3.24"
            }
          ],
          "journals": [],
          "ref": "IAS 33:19–21"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد الأسهم القائمة الافتتاحية وتواريخ التغير.",
          "en": "Identify opening outstanding and change dates."
        },
        {
          "ar": "اجمع المتوسط واحسب الأساسي.",
          "en": "Aggregate weighted shares and compute basic EPS."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "أدخل الأسهم العادية القائمة من تاريخ تغير الموارد أو حق المقابل، مع وزن زمني؛ أسهم الخزينة لا تعد قائمة.",
          "en": "Include outstanding ordinary shares from date resources/consideration rights change, weighted by time; treasury shares not outstanding."
        },
        "trap": {
          "ar": "لا تستخدم رصيد نهاية السنة بدل المتوسط أو تعيد بيان إصدار نقدي عادي.",
          "en": "Do not substitute closing balance or retrospectively adjust ordinary cash issue."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "يناير–مارس",
              "en": "Jan–Mar"
            },
            {
              "ar": "أبريل–سبتمبر",
              "en": "Apr–Sep"
            },
            {
              "ar": "أكتوبر–ديسمبر",
              "en": "Oct–Dec"
            },
            {
              "ar": "المتوسط",
              "en": "Weighted average"
            },
            {
              "ar": "EPS",
              "en": "Basic EPS"
            }
          ],
          "why": {
            "ar": "الإقفال 150,000 لا يساوي المتوسط؛ إصدار نقدي عادي لا يحمل عامل منحة للتاريخ السابق، والخزينة تستبعد من أكتوبر. لا قيود للأسهم هنا لأنها وقائع قياس EPS.",
            "en": "Closing 150,000 not weighted average; ordinary cash issue has no bonus factor for prior period, treasury excluded from October. No share journals in EPS worksheet."
          }
        }
      ],
      "exam": {
        "ar": "حدد البسط والمقام، اعرض المتوسط المرجح وأثر التخفيف أو سبب الاستبعاد، ولا تخترع قيدًا.",
        "en": "Identify numerator and denominator, show weighting and dilution or exclusion, do not invent journal."
      }
    }
  },
  {
    "sheet": {
      "id": "ias33-bonus-split",
      "title": {
        "ar": "المنحة والتجزئة وإعادة البيان",
        "en": "Bonus issues, splits and restatement"
      },
      "summary": {
        "ar": "عندما يتغير عدد الأسهم دون تغير مقابل في الموارد، عدل المتوسط والأرقام المقارنة بأثر رجعي؛ يشمل بعض الأحداث بعد التقرير قبل اعتماد القوائم.",
        "en": "Where share number changes without corresponding resources, adjust averages and comparatives retrospectively, including some post-reporting pre-authorisation events."
      },
      "rules": [
        {
          "title": {
            "ar": "إصدار منحة",
            "en": "Bonus issue"
          },
          "detail": {
            "ar": "أسهم مجانية أو رسملة دون مقابل؛ تعامل كما لو حدثت في بداية أقدم فترة معروضة. لا تستخدم وزنًا زمنيًا لتاريخ المنحة نفسه.",
            "en": "Free/capitalisation issue without consideration treated as if at start of earliest period presented; do not time-weight bonus event itself."
          },
          "ref": "IAS 33:26–28"
        },
        {
          "title": {
            "ar": "تجزئة وعكس تجزئة",
            "en": "Split and reverse split"
          },
          "detail": {
            "ar": "تضاعف أو تخفض الأسهم دون تغيير الموارد في المعتاد؛ عدل كل الفترات. إذا صاحب الدمج استرداد خاص حقيقي للموارد فقد يلزم فصل عنصر الموارد بحسب الوقائع.",
            "en": "Increase/decrease share numbers without resource change normally; adjust all periods. Reverse split combined with special resource repayment may require separate resource element depending on facts."
          },
          "ref": "IAS 33:26–29,64"
        },
        {
          "title": {
            "ar": "الأحداث اللاحقة",
            "en": "Subsequent events"
          },
          "detail": {
            "ar": "إذا حدثت منحة أو تجزئة أو عكس تجزئة بعد التقرير وقبل اعتماد القوائم، استخدم الرقم الجديد في حسابات كل الفترات المعروضة مع الإفصاح. لا تعيد بيان EPS لتغير افتراضات تخفيف أو تحويل أدوات لاحقًا.",
            "en": "If bonus/split/reverse split occurs after reporting before authorisation, use new share count for presented periods, disclose. Do not restate diluted EPS for later changes in assumptions/conversions."
          },
          "ref": "IAS 33:64–65"
        }
      ],
      "flow": [
        {
          "ar": "حدد هل تغير العدد دون تغير الموارد.",
          "en": "Determine if share count changed without resources."
        },
        {
          "ar": "طبق عامل المنحة أو التجزئة على الفترات السابقة.",
          "en": "Apply bonus/split factor to preceding periods."
        },
        {
          "ar": "أعد حساب الحالي والمقارن دون تغيير الأرباح.",
          "en": "Recalculate current/comparative without altering earnings."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "منحة",
            "en": "Bonus issue"
          },
          "treatment": {
            "ar": "تعديل كل الفترات السابقة.",
            "en": "Adjust all prior periods presented."
          },
          "ref": "IAS 33:26–28"
        },
        {
          "item": {
            "ar": "تجزئة بعد التقرير",
            "en": "Post-report split"
          },
          "treatment": {
            "ar": "تعدل إذا قبل اعتماد القوائم.",
            "en": "Adjust if before authorisation."
          },
          "ref": "IAS 33:64"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إصدار منحة أثناء السنة",
            "en": "In-year bonus issue"
          },
          "prompt": {
            "ar": "افتتاحي 160,000 سهم قائم طوال السنة قبل منحة 1 مقابل 4 في 1 سبتمبر. لا تغيير نقدي أو آخر. ربح العادية الحالي 500,000 ريال ومقارنة 360,000 مع 160,000 سهم طوال السابقة وكان EPS السابق منشورًا 2.25 ريال. احسب الحالي والمقارن بعد المنحة.",
            "en": "Opening 160,000 outstanding before one-for-four bonus on 1 September, no cash/other changes. Current ordinary earnings SAR 500,000; comparative 360,000 and 160,000 shares throughout prior year with published EPS 2.25. Compute current and restated comparative."
          },
          "calculation": [
            {
              "math": "5 ÷ 4 = 1.25"
            },
            {
              "math": "160,000 × 1.25 = 200,000"
            },
            {
              "math": "500,000 ÷ 200,000 = SAR 2.50"
            },
            {
              "math": "360,000 ÷ 200,000 = SAR 1.80"
            }
          ],
          "journals": [],
          "ref": "IAS 33:26–28,64"
        },
        {
          "title": {
            "ar": "تجزئة بعد التقرير وقبل الاعتماد",
            "en": "Post-reporting split before authorisation"
          },
          "prompt": {
            "ar": "400,000 سهم قائم في كل من الحالية والمقارنة؛ في 15 يناير بعد التقرير وقبل اعتماد القوائم جُزئ كل سهم إلى سهمين بلا مقابل. ربح الحالية 640,000 ريال والمقارنة 560,000. لا أدوات محتملة. احسب EPS المعروض.",
            "en": "400,000 outstanding in both current and comparative years. On 15 January after report before authorisation each share split into two without resource change. Current earnings SAR 640,000 comparative 560,000. No potential shares. Compute presented EPS."
          },
          "calculation": [
            {
              "math": "400,000 × 2 = 800,000"
            },
            {
              "math": "640,000 ÷ 800,000 = SAR 0.80"
            },
            {
              "math": "560,000 ÷ 800,000 = SAR 0.70"
            }
          ],
          "journals": [],
          "ref": "IAS 33:64"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد هل تغير العدد دون تغير الموارد.",
          "en": "Determine if share count changed without resources."
        },
        {
          "ar": "أعد حساب الحالي والمقارن دون تغيير الأرباح.",
          "en": "Recalculate current/comparative without altering earnings."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "عندما يتغير عدد الأسهم دون تغير مقابل في الموارد، عدل المتوسط والأرقام المقارنة بأثر رجعي؛ يشمل بعض الأحداث بعد التقرير قبل اعتماد القوائم.",
          "en": "Where share number changes without corresponding resources, adjust averages and comparatives retrospectively, including some post-reporting pre-authorisation events."
        },
        "trap": {
          "ar": "المنحة لا تتبع الوزن الزمني كالإصدار النقدي؛ عدّل المقارنة.",
          "en": "Bonus differs from cash issue weighting; adjust comparatives."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "عامل المنحة",
              "en": "Bonus factor"
            },
            {
              "ar": "المقام لكل سنة",
              "en": "Adjusted denominator each year"
            },
            {
              "ar": "EPS الحالي",
              "en": "Current EPS"
            },
            {
              "ar": "EPS المقارن",
              "en": "Restated comparative"
            }
          ],
          "why": {
            "ar": "لا وزن من سبتمبر للمنحة لأنها لا تغير الموارد. مقارنة 2.25 تصبح 1.80 ويظل ربحها 360,000. لا قيد قياس EPS.",
            "en": "No September weighting because no resource change. Comparative 2.25 becomes 1.80 with profit 360,000 unchanged. No EPS journal."
          }
        },
        {
          "steps": [
            {
              "ar": "الأسهم المعدلة",
              "en": "Adjusted shares"
            },
            {
              "ar": "ربحية الحالية",
              "en": "Current EPS"
            },
            {
              "ar": "المقارنة",
              "en": "Comparative EPS"
            }
          ],
          "why": {
            "ar": "التجزئة اللاحقة قبل الاعتماد تعدل EPS المعروض بأثر رجعي مع الإفصاح؛ لا تعاد المعاملات الأساسية أو إجمالي الربح.",
            "en": "Post-reporting pre-authorisation split retrospectively adjusts presented EPS with disclosure; no rebooking underlying transactions/profit."
          }
        }
      ],
      "exam": {
        "ar": "حدد البسط والمقام، اعرض المتوسط المرجح وأثر التخفيف أو سبب الاستبعاد، ولا تخترع قيدًا.",
        "en": "Identify numerator and denominator, show weighting and dilution or exclusion, do not invent journal."
      }
    }
  },
  {
    "sheet": {
      "id": "ias33-rights-issue",
      "title": {
        "ar": "إصدار حقوق الأولوية وعنصر المنحة",
        "en": "Rights issue and bonus element"
      },
      "summary": {
        "ar": "إصدار الحقوق المخفض لجميع الملاك يجمع مقابلًا نقديًا وعنصر منحة؛ استخدم سعرًا نظريًا بعد الحقوق لحساب عامل المنحة.",
        "en": "Discounted pro-rata rights issue combines cash and bonus element; theoretical ex-rights price gives bonus factor."
      },
      "rules": [
        {
          "title": {
            "ar": "السعر النظري TERP",
            "en": "Theoretical ex-rights price"
          },
          "detail": {
            "ar": "اجمع القيمة السوقية للأسهم القديمة قبل ممارسة الحقوق مباشرة والمتحصل المتوقع من الحقوق، ثم اقسم على العدد بعد الإصدار. عندما يتداول الحق منفصلًا قبل تاريخ الممارسة، استخدم القيمة العادلة عند آخر يوم تداول مع الحقوق.",
            "en": "Add aggregate pre-exercise fair value of old shares and rights proceeds; divide by total shares after issue. If rights traded separately before exercise, use fair value at last day shares traded with rights."
          },
          "ref": "IAS 33:A2"
        },
        {
          "title": {
            "ar": "عامل المنحة",
            "en": "Bonus factor"
          },
          "detail": {
            "ar": "القيمة العادلة قبل ممارسة الحقوق مقسومة على السعر النظري بعد الحقوق؛ عدل الأسهم السابقة للإصدار والمقارنات بهذا العامل فقط؛ بعد الإصدار استخدم العدد الفعلي.",
            "en": "Pre-exercise fair value divided by theoretical ex-rights price; adjust pre-issue and comparative shares by factor, use actual count post-issue."
          },
          "ref": "IAS 33:26–27,A2"
        },
        {
          "title": {
            "ar": "الترجيح والمقارنة",
            "en": "Weighting and comparative"
          },
          "detail": {
            "ar": "الجزء النقدي لا يعاد بيان كامل الفترة به؛ رجح ما قبل وبعد الإصدار، وأعد بيان EPS السابق بقسمته على عامل المنحة إذا لم تتغير أرباح المقارنة.",
            "en": "Cash element not retrospectively applied to entire period; time-weight pre/post issue, and restate prior EPS by dividing by factor when comparative earnings unchanged."
          },
          "ref": "IAS 33:19,26–28,A2"
        }
      ],
      "flow": [
        {
          "ar": "احسب العدد الجديد والمتحصل وسعر TERP.",
          "en": "Compute new shares, proceeds and TERP."
        },
        {
          "ar": "احسب عامل المنحة وعدل قبل الإصدار والمقارن.",
          "en": "Compute bonus factor; adjust pre-issue and comparative."
        },
        {
          "ar": "رجح الفترات واستخدم الفعلي بعد الحقوق.",
          "en": "Weight intervals; actual count post-rights."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "قبل الحقوق",
            "en": "Before rights"
          },
          "treatment": {
            "ar": "عامل المنحة على العدد.",
            "en": "Bonus factor on share count."
          },
          "ref": "IAS 33:A2"
        },
        {
          "item": {
            "ar": "بعد الحقوق",
            "en": "After rights"
          },
          "treatment": {
            "ar": "العدد الفعلي المرجح.",
            "en": "Actual weighted count."
          },
          "ref": "IAS 33:19,A2"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حقوق مخفضة منتصف السنة",
            "en": "Discounted rights issue mid-year"
          },
          "prompt": {
            "ar": "افتتاحي 230,000 سهم عادي. في 1 يوليو حقوق سهم واحد لكل أربعة بسعر 3 ريال مقابل سعر عادل قبل الحقوق 5 ريال، جميع الحقوق مورست. ربح العادية الحالي 537,500 ريال والسابق 500,000، أسهم السابقة 230,000 طوالها. لا تغييرات أخرى. احسب TERP، العامل، المتوسط، EPS الحالي والمقارن.",
            "en": "Opening 230,000 ordinary shares. On 1 July one-for-four rights at SAR 3 versus pre-right fair value SAR 5, all exercised. Current ordinary earnings 537,500 and prior 500,000, prior shares 230,000 all year. No other changes. Calculate TERP, factor, weighted shares and EPS for both."
          },
          "calculation": [
            {
              "math": "230,000 ÷ 4 = 57,500"
            },
            {
              "math": "(4 × 5 + 1 × 3) ÷ 5 = SAR 4.60"
            },
            {
              "math": "5 ÷ 4.60 = 25/23 ≈ 1.086957"
            },
            {
              "math": "230,000 × 25/23 = 250,000"
            },
            {
              "math": "230,000 + 57,500 = 287,500"
            },
            {
              "math": "250,000 × 6/12 + 287,500 × 6/12 = 268,750"
            },
            {
              "math": "537,500 ÷ 268,750 = SAR 2.00"
            },
            {
              "math": "500,000 ÷ 250,000 = SAR 2.00"
            }
          ],
          "journals": [],
          "ref": "IAS 33:19,26–27,A2"
        }
      ],
      "takeaways": [
        {
          "ar": "احسب العدد الجديد والمتحصل وسعر TERP.",
          "en": "Compute new shares, proceeds and TERP."
        },
        {
          "ar": "رجح الفترات واستخدم الفعلي بعد الحقوق.",
          "en": "Weight intervals; actual count post-rights."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "إصدار الحقوق المخفض لجميع الملاك يجمع مقابلًا نقديًا وعنصر منحة؛ استخدم سعرًا نظريًا بعد الحقوق لحساب عامل المنحة.",
          "en": "Discounted pro-rata rights issue combines cash and bonus element; theoretical ex-rights price gives bonus factor."
        },
        "trap": {
          "ar": "لا تضرب عدد ما بعد الحقوق بعامل المنحة مرة أخرى.",
          "en": "Do not apply bonus factor again to post-right share count."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأسهم الجديدة",
              "en": "New shares"
            },
            {
              "ar": "السعر النظري",
              "en": "TERP"
            },
            {
              "ar": "عامل المنحة",
              "en": "Bonus factor"
            },
            {
              "ar": "قبل الحقوق بعد التعديل",
              "en": "Adjusted pre-right shares"
            },
            {
              "ar": "عدد ما بعد الحقوق",
              "en": "Post-right shares"
            },
            {
              "ar": "المتوسط المرجح",
              "en": "Weighted average"
            },
            {
              "ar": "EPS الحالي",
              "en": "Current EPS"
            },
            {
              "ar": "المقارن",
              "en": "Restated prior"
            }
          ],
          "why": {
            "ar": "أثر المنحة فقط على قبل يوليو والمقارن؛ بعد يوليو العدد الحقيقي 287,500. اضبط العامل بدقة قبل التقريب. لا قيد؛ EPS عرض.",
            "en": "Only bonus element adjusts before July and comparative; after July actual 287,500. Keep precise factor before rounding. EPS presentation only."
          }
        }
      ],
      "exam": {
        "ar": "حدد البسط والمقام، اعرض المتوسط المرجح وأثر التخفيف أو سبب الاستبعاد، ولا تخترع قيدًا.",
        "en": "Identify numerator and denominator, show weighting and dilution or exclusion, do not invent journal."
      }
    }
  },
  {
    "sheet": {
      "id": "ias33-dilution-principle",
      "title": {
        "ar": "مبدأ التخفيف والأسهم المحتملة",
        "en": "Dilution and potential ordinary shares"
      },
      "summary": {
        "ar": "EPS المخفض يوضح أثر الأسهم المحتملة التي تخفض الربحية أو تزيد خسارة السهم من العمليات المستمرة.",
        "en": "Diluted EPS reflects potential shares that decrease EPS or increase loss per share from continuing operations."
      },
      "rules": [
        {
          "title": {
            "ar": "البسط المعدل",
            "en": "Adjusted numerator"
          },
          "detail": {
            "ar": "عدل الربح المنسوب للعادية لآثار افتراض التحويل بعد الضريبة: فوائد أو توزيعات مرتبطة بالأدوات المخفضة وأي تغييرات أخرى في الدخل أو المصروف تنتج عنه.",
            "en": "Adjust ordinary earnings for after-tax effects of assumed conversion: related interest/dividends on dilutive instruments and other consequential income/expense changes."
          },
          "ref": "IAS 33:31–35"
        },
        {
          "title": {
            "ar": "المقام المعدل",
            "en": "Adjusted denominator"
          },
          "detail": {
            "ar": "أضف المتوسط المرجح للأسهم التي كانت ستصدر عند تحويل الأدوات المخفضة. افترض التحويل من بداية الفترة أو تاريخ الإصدار إن كان لاحقًا، واستخدم الأكثر تخفيفًا عند بدائل التحويل.",
            "en": "Add weighted ordinary shares assumed issued from conversion of dilutive instruments. Assume from beginning or issuance date if later, use most dilutive conversion alternative."
          },
          "ref": "IAS 33:36–39"
        },
        {
          "title": {
            "ar": "ضد التخفيف",
            "en": "Antidilution"
          },
          "detail": {
            "ar": "عدد التحكم هو الربح أو الخسارة من العمليات المستمرة المنسوب لحملة الأسهم العادية للأم، قبل المتوقفة. استبعد ما يزيد ربحية السهم أو يقلل خسارته من المستمرة.",
            "en": "Control number is profit/loss from continuing operations attributable to ordinary equity holders of parent, excluding discontinued. Exclude instruments increasing EPS or decreasing loss per share from continuing."
          },
          "ref": "IAS 33:41–43"
        }
      ],
      "flow": [
        {
          "ar": "حدد عدد التحكم للمستمرة.",
          "en": "Identify continuing-operations control number."
        },
        {
          "ar": "احسب أثر افتراض التحويل في البسط والمقام.",
          "en": "Compute assumed conversion impact on numerator/denominator."
        },
        {
          "ar": "استبعد ضد التخفيف وطبق المجموعة المختارة.",
          "en": "Exclude antidilutive and apply selected set."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "أداة تخفض ربحية المستمرة",
            "en": "Decreases continuing EPS"
          },
          "treatment": {
            "ar": "مخفضة.",
            "en": "Dilutive."
          },
          "ref": "IAS 33:41"
        },
        {
          "item": {
            "ar": "أداة تقلل خسارة المستمرة",
            "en": "Reduces continuing loss per share"
          },
          "treatment": {
            "ar": "ضد التخفيف.",
            "en": "Antidilutive."
          },
          "ref": "IAS 33:43"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "خسارة عمليات مستمرة",
            "en": "Continuing-operations loss"
          },
          "prompt": {
            "ar": "خسارة العادية من المستمرة 90,000 ريال، ربح المتوقفة 150,000 (الإجمالي ربح60,000)، متوسط 100,000 سهم. توجد خيارات داخل النقود تضيف 20,000 سهمًا محتملة بلا أثر في البسط. هل تدخل؟ احسب الأساسي والمخفض للمستمرة والإجمالي.",
            "en": "Ordinary continuing loss SAR 90,000, discontinued profit 150,000 (total profit60,000), weighted 100,000 shares. In-the-money options add 20,000 potential incremental shares without numerator effect. Include or exclude? Compute basic/diluted continuing and total."
          },
          "calculation": [
            {
              "math": "−90,000 ÷ 100,000 = −SAR 0.90"
            },
            {
              "math": "−90,000 ÷ 120,000 = −SAR 0.75"
            },
            {
              "math": "60,000 ÷ 100,000 = SAR 0.60"
            },
            {
              "math": "Continuing −0.90; total 0.60 SAR"
            }
          ],
          "journals": [],
          "ref": "IAS 33:41–43,A3"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد عدد التحكم للمستمرة.",
          "en": "Identify continuing-operations control number."
        },
        {
          "ar": "استبعد ضد التخفيف وطبق المجموعة المختارة.",
          "en": "Exclude antidilutive and apply selected set."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "EPS المخفض يوضح أثر الأسهم المحتملة التي تخفض الربحية أو تزيد خسارة السهم من العمليات المستمرة.",
          "en": "Diluted EPS reflects potential shares that decrease EPS or increase loss per share from continuing operations."
        },
        "trap": {
          "ar": "لا تدخل كل الأسهم المحتملة تلقائيًا؛ اختبر المستمرة أولًا.",
          "en": "Do not include every potential share automatically; test continuing operations."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "أساسي المستمرة",
              "en": "Continuing basic"
            },
            {
              "ar": "اختبار الخيارات",
              "en": "Option test"
            },
            {
              "ar": "أساسي الإجمالي",
              "en": "Total basic"
            },
            {
              "ar": "المخفض بعد الاستبعاد",
              "en": "Diluted after exclusion"
            }
          ],
          "why": {
            "ar": "انخفاض خسارة المستمرة إلى 0.75 ضد التخفيف رغم وجود ربح إجمالي؛ تستبعد الخيارات من كل مبالغ EPS. لا تحسب المخفض على أساس إجمالي الربح أولًا.",
            "en": "Smaller continuing loss at 0.75 is antidilutive despite total profit; exclude options from all EPS measures. Do not select using total profit first."
          }
        }
      ],
      "exam": {
        "ar": "حدد البسط والمقام، اعرض المتوسط المرجح وأثر التخفيف أو سبب الاستبعاد، ولا تخترع قيدًا.",
        "en": "Identify numerator and denominator, show weighting and dilution or exclusion, do not invent journal."
      }
    }
  },
  {
    "sheet": {
      "id": "ias33-convertibles",
      "title": {
        "ar": "الأدوات القابلة للتحويل",
        "en": "Convertible instruments"
      },
      "summary": {
        "ar": "افترض التحويل للمخفف، فاستبعد تكلفة التمويل بعد الضريبة أو توزيعات الممتازة ذات الصلة من البسط، وأضف الأسهم المحتملة بالوزن الصحيح.",
        "en": "For diluted EPS assume conversion, add back after-tax finance costs or relevant preference dividends, and weight potential shares appropriately."
      },
      "rules": [
        {
          "title": {
            "ar": "سند قابل للتحويل",
            "en": "Convertible debt"
          },
          "detail": {
            "ar": "يزاد بسط الربح بالفوائد والمصروفات الأخرى المتعلقة بالسند التي ستتجنب عند التحويل بعد الضريبة؛ استخدم مصروف الفائدة الفعلية المثبت لا الكوبون إذا اختلف.",
            "en": "Increase numerator by after-tax interest and other costs avoided upon conversion; use recorded effective interest expense, not coupon when different."
          },
          "ref": "IAS 33:31–35"
        },
        {
          "title": {
            "ar": "ممتازة قابلة للتحويل",
            "en": "Convertible preference"
          },
          "detail": {
            "ar": "إذا كانت حقوق ملكية، أضف توزيعاتها المعدلة في البسط التي ستتجنب بالتحويل؛ إذا التزامًا، عدل آثار التمويل المثبتة بعد الضريبة. اختبر التخفيف.",
            "en": "For equity preference add back relevant dividends deducted in basic numerator; if liability, adjust recorded after-tax finance effects. Test dilution."
          },
          "ref": "IAS 33:33–35,49–51"
        },
        {
          "title": {
            "ar": "توقيت التحويل المفترض",
            "en": "Assumed conversion date"
          },
          "detail": {
            "ar": "من بداية الفترة أو الإصدار إن كان لاحقًا. إذا تم تحويل فعلي أثناء السنة يدخل عدد الأسهم الفعلي من تاريخ التحويل في الأساسي؛ أضف المحتمل في المخفض لفترة قبل التحويل فقط.",
            "en": "From beginning or issue if later. If actual conversion during year, actual ordinary shares enter basic from conversion; potential incremental shares in diluted only for pre-conversion period."
          },
          "ref": "IAS 33:36,38"
        }
      ],
      "flow": [
        {
          "ar": "حدد الفائدة الفعلية أو التوزيعات المتجنبة بعد الضريبة.",
          "en": "Identify avoided actual interest/dividends after tax."
        },
        {
          "ar": "رجح الأسهم المحتملة قبل التحويل الفعلي فقط.",
          "en": "Weight potential shares for period preceding actual conversion."
        },
        {
          "ar": "احسب المخفض واختبر التخفيف.",
          "en": "Compute diluted and test dilution."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "سند قائم طوال السنة",
            "en": "Bond outstanding all year"
          },
          "treatment": {
            "ar": "أضف الأثر السنوي بعد الضريبة.",
            "en": "Add full-year after-tax effect."
          },
          "ref": "IAS 33:33"
        },
        {
          "item": {
            "ar": "تحويل فعلي منتصف السنة",
            "en": "Actual midyear conversion"
          },
          "treatment": {
            "ar": "المحتمل قبل التحويل والفعلي بعده.",
            "en": "Potential before and actual after."
          },
          "ref": "IAS 33:38"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "سند ومصروف فائدة فعلي",
            "en": "Convertible bond and effective interest"
          },
          "prompt": {
            "ar": "ربح للعادية من المستمرة والإجمالي 360,000 ريال، متوسط أسهم عادية 120,000. سند قابل للتحويل قائم السنة كلها؛ مصروف فائدة فعلية مثبت 30,000 ريال، الكوبون النقدي 25,000. معدل الضريبة 20% وأثر الضريبة كامل. يتحول إلى 20,000 سهم ثابت. لا تغييرات أخرى. احسب المخفض.",
            "en": "Ordinary continuing and total earnings SAR 360,000, weighted 120,000 ordinary shares. Convertible bond outstanding all year, recorded EIR expense 30,000, cash coupon 25,000. Tax rate 20%, full tax effect. Converts to 20,000 fixed shares. No other changes. Compute diluted."
          },
          "calculation": [
            {
              "math": "360,000 ÷ 120,000 = SAR 3.00"
            },
            {
              "math": "30,000 × (1 − 20%) = 24,000"
            },
            {
              "math": "384,000; 140,000"
            },
            {
              "math": "384,000 ÷ 140,000 ≈ SAR 2.74"
            }
          ],
          "journals": [],
          "ref": "IAS 33:31–38,41"
        },
        {
          "title": {
            "ar": "تحويل فعلي منتصف السنة",
            "en": "Actual conversion mid-year"
          },
          "prompt": {
            "ar": "في بداية السنة 100,000 سهم عادي وسند قابل للتحويل من سنوات سابقة إلى 40,000 سهم. حُول فعليًا في 1 يوليو وصدر العدد، وتوقفت الفائدة. الربح للعادية 288,000 ريال يشمل مصروف فائدة فعلي للنصف الأول 20,000 قبل ضريبة 20%، دون أدوات أخرى. احسب الأساسي والمخفض.",
            "en": "Opening 100,000 ordinary shares and previously issued bond convertible into 40,000. Actually converted 1 July and shares issued, interest ceased. Ordinary earnings SAR 288,000 include actual first-half EIR expense 20,000 before 20% tax, no other instruments. Compute basic/diluted."
          },
          "calculation": [
            {
              "math": "100,000 × 6/12 + 140,000 × 6/12 = 120,000"
            },
            {
              "math": "288,000 ÷ 120,000 = SAR 2.40"
            },
            {
              "math": "20,000 × 80% = 16,000"
            },
            {
              "math": "40,000 × 6/12 = 20,000"
            },
            {
              "math": "(288,000 + 16,000) ÷ (120,000 + 20,000) ≈ SAR 2.17"
            }
          ],
          "journals": [],
          "ref": "IAS 33:21,33–38"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد الفائدة الفعلية أو التوزيعات المتجنبة بعد الضريبة.",
          "en": "Identify avoided actual interest/dividends after tax."
        },
        {
          "ar": "احسب المخفض واختبر التخفيف.",
          "en": "Compute diluted and test dilution."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "افترض التحويل للمخفف، فاستبعد تكلفة التمويل بعد الضريبة أو توزيعات الممتازة ذات الصلة من البسط، وأضف الأسهم المحتملة بالوزن الصحيح.",
          "en": "For diluted EPS assume conversion, add back after-tax finance costs or relevant preference dividends, and weight potential shares appropriately."
        },
        "trap": {
          "ar": "لا تضف كل أسهم التحويل إلى المقام الأساسي إذا تحولت أثناء السنة بالفعل.",
          "en": "Do not add all conversion shares again when actual conversion already entered basic."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأساسي",
              "en": "Basic EPS"
            },
            {
              "ar": "الفائدة بعد الضريبة",
              "en": "After-tax interest"
            },
            {
              "ar": "البسط والمقام المخفض",
              "en": "Adjusted numerator and denominator"
            },
            {
              "ar": "EPS المخفض",
              "en": "Diluted EPS"
            }
          ],
          "why": {
            "ar": "أضف الفائدة الفعلية بعد الضريبة 24,000 لا الكوبون 25,000 قبل الضريبة؛ النتيجة هنا 2.74 أقل من 3 فهي مخفضة. لا قيد تحويل فعلي بسبب الافتراض.",
            "en": "Add actual effective expense after tax 24,000, not pretax coupon 25,000; result 2.74 below3 dilutive. No actual conversion journal for EPS assumption."
          }
        },
        {
          "steps": [
            {
              "ar": "المقام الأساسي",
              "en": "Basic denominator"
            },
            {
              "ar": "الأساسي",
              "en": "Basic EPS"
            },
            {
              "ar": "الفائدة المتجنبة",
              "en": "Avoided interest after tax"
            },
            {
              "ar": "الأسهم المحتملة قبل التحويل فقط",
              "en": "Pre-conversion incremental only"
            },
            {
              "ar": "المخفض",
              "en": "Diluted EPS"
            }
          ],
          "why": {
            "ar": "الأساسي يتضمن الأسهم الفعلية من يوليو؛ المخفض يضيف افتراضها قبل يوليو فقط، فلا تعدها مرتين. الفائدة المتجنبة هي المسجلة فعليًا للنصف الأول بعد الضريبة.",
            "en": "Basic includes actual shares from July; diluted adds assumed pre-July shares only. Avoid double counting. Interest avoided is actual first-half expense after tax."
          }
        }
      ],
      "exam": {
        "ar": "حدد البسط والمقام، اعرض المتوسط المرجح وأثر التخفيف أو سبب الاستبعاد، ولا تخترع قيدًا.",
        "en": "Identify numerator and denominator, show weighting and dilution or exclusion, do not invent journal."
      }
    }
  },
  {
    "sheet": {
      "id": "ias33-options-warrants",
      "title": {
        "ar": "الخيارات وأوامر الاكتتاب وطريقة أسهم الخزينة الافتراضية",
        "en": "Options/warrants and treasury-stock assumption"
      },
      "summary": {
        "ar": "يفترض المعيار ممارسة الأداة المخفضة واستعمال المتحصل لإصدار أسهم بالسعر السوقي المتوسط؛ الفرق وحده أسهم إضافية بلا مقابل.",
        "en": "Assume dilutive option exercise and proceeds buying equivalent shares at average market price; only residual is incremental shares for no consideration."
      },
      "rules": [
        {
          "title": {
            "ar": "الأسهم الإضافية",
            "en": "Incremental shares"
          },
          "detail": {
            "ar": "المتحصل المفترض = عدد الخيارات × سعر الممارسة؛ اقسمه على متوسط سعر السوق خلال الفترة لتحديد عدد الأسهم المقابلة. اطرحها من عدد الأسهم المفترضة المصدرة؛ البسط عادة لا يتغير.",
            "en": "Assumed proceeds = options × strike; divide by average market price over period to identify equivalent market-price shares. Subtract from assumed issued shares; normally numerator unchanged."
          },
          "ref": "IAS 33:45–46"
        },
        {
          "title": {
            "ar": "داخل أو خارج النقود",
            "en": "In/out of the money"
          },
          "detail": {
            "ar": "الخيارات المعتادة مخفضة إذا تجاوز متوسط سعر السوق سعر الممارسة (مع اختبار المستمرة). لا تستخدم السعر في نهاية السنة فقط؛ الخيارات خارج النقود ليست مخفضة.",
            "en": "Ordinary options dilutive if average market price exceeds strike, subject to continuing control test. Do not use closing market price only; out-of-money options not dilutive."
          },
          "ref": "IAS 33:41–46"
        },
        {
          "title": {
            "ar": "التوقيت والتعويض بالأسهم",
            "en": "Timing and share-based compensation"
          },
          "detail": {
            "ar": "زن الأسهم الإضافية للفترة التي كانت فيها الأداة قائمة. للأدوات المشمولة IFRS2 قد تشمل قيمة الإصدار/سعر الممارسة قيمة الخدمات المستقبلية وفق الفقرة47A؛ المثال خيارات عادية لا خدمة إضافية.",
            "en": "Weight incremental shares for time tool outstanding. For IFRS2 arrangements issue/exercise price may include fair value of future services under 47A; case is ordinary options without further service."
          },
          "ref": "IAS 33:36–38,47A"
        }
      ],
      "flow": [
        {
          "ar": "حدد العدد وسعر الممارسة ومتوسط السوق.",
          "en": "Identify options, strike and average market."
        },
        {
          "ar": "احسب المتحصل والمقابل بأسعار السوق والفرق.",
          "en": "Compute proceeds, market equivalent and difference."
        },
        {
          "ar": "رجح الفرق واختبر ضد التخفيف.",
          "en": "Weight difference and test antidilution."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "سعر ممارسة أقل من المتوسط",
            "en": "Strike below average"
          },
          "treatment": {
            "ar": "أسهم إضافية وفق المتحصل، ثم اختبار المستمرة.",
            "en": "Incremental shares based on proceeds, then continuing test."
          },
          "ref": "IAS 33:45–46"
        },
        {
          "item": {
            "ar": "خارج النقود",
            "en": "Out of money"
          },
          "treatment": {
            "ar": "لا تخفيف من الخيارات العادية.",
            "en": "No dilution from ordinary options."
          },
          "ref": "IAS 33:46"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "خيارات داخل وخارج النقود",
            "en": "In- and out-of-money options"
          },
          "prompt": {
            "ar": "أرباح عادية مستمرة وإجمالية 240,000 ريال، متوسط 100,000 سهم؛ 30,000 خيار عادي صدر في 1 يوليو بسعر ممارسة 4 ريالات ومتوسط السوق لفترة القائمة 10 ريالات. 10,000 خيار آخر قائم طوال السنة بسعر12 ومتوسط السوق10. لا خدمات مستقبلية أو أدوات أخرى. احسب المخفض.",
            "en": "Ordinary continuing and total earnings SAR 240,000, weighted 100,000 shares; 30,000 ordinary options issued 1 July at strike SAR4 and average market for outstanding period SAR10. Another 10,000 options all year strike12 and average market10. No future services or other instruments. Compute diluted."
          },
          "calculation": [
            {
              "math": "30,000 × 4 = 120,000"
            },
            {
              "math": "120,000 ÷ 10 = 12,000"
            },
            {
              "math": "30,000 − 12,000 = 18,000"
            },
            {
              "math": "18,000 × 6/12 = 9,000"
            },
            {
              "math": "12 > 10; incremental included = 0"
            },
            {
              "math": "240,000 ÷ 109,000 ≈ SAR 2.20"
            }
          ],
          "journals": [],
          "ref": "IAS 33:36–38,41–46"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد العدد وسعر الممارسة ومتوسط السوق.",
          "en": "Identify options, strike and average market."
        },
        {
          "ar": "رجح الفرق واختبر ضد التخفيف.",
          "en": "Weight difference and test antidilution."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يفترض المعيار ممارسة الأداة المخفضة واستعمال المتحصل لإصدار أسهم بالسعر السوقي المتوسط؛ الفرق وحده أسهم إضافية بلا مقابل.",
          "en": "Assume dilutive option exercise and proceeds buying equivalent shares at average market price; only residual is incremental shares for no consideration."
        },
        "trap": {
          "ar": "لا تستخدم كامل الأسهم تحت الخيارات أو سعر نهاية السنة وحده.",
          "en": "Do not use all option shares or ending price only."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "متحصل الخيارات الأولى",
              "en": "Assumed proceeds first options"
            },
            {
              "ar": "المقابل بأسعار السوق",
              "en": "Market-price equivalent"
            },
            {
              "ar": "أسهم إضافية غير مرجحة",
              "en": "Unweighted incremental"
            },
            {
              "ar": "الترجيح",
              "en": "Time weighting"
            },
            {
              "ar": "الثانية خارج النقود",
              "en": "Second out of money"
            },
            {
              "ar": "المخفض",
              "en": "Diluted EPS"
            }
          ],
          "why": {
            "ar": "الأسهم المفترضة بلا مقابل 9,000 بعد الترجيح لا 30,000؛ الثانية خارج النقود. الأساسي 2.40، والمخفض 2.20. لا تحسب تغير النقد فعليًا أو قيدًا من الافتراض.",
            "en": "Incremental weighted free shares 9,000 not 30,000; second out of money. Basic 2.40, diluted 2.20. No actual cash change/journal from assumption."
          }
        }
      ],
      "exam": {
        "ar": "حدد البسط والمقام، اعرض المتوسط المرجح وأثر التخفيف أو سبب الاستبعاد، ولا تخترع قيدًا.",
        "en": "Identify numerator and denominator, show weighting and dilution or exclusion, do not invent journal."
      }
    }
  },
  {
    "sheet": {
      "id": "ias33-antidilution-sequencing",
      "title": {
        "ar": "ترتيب الأدوات واختبار ضد التخفيف",
        "en": "Sequencing and antidilution test"
      },
      "summary": {
        "ar": "اختبر كل إصدار على حدة من الأكثر تخفيفًا للأقل (أدنى ربح لكل سهم إضافي)، مع تحديث EPS المستمرة بعد كل إضافة.",
        "en": "Test each series separately most-to-least dilutive (lowest earnings per incremental share), updating continuing EPS after each inclusion."
      },
      "rules": [
        {
          "title": {
            "ar": "الترتيب",
            "en": "Sequence"
          },
          "detail": {
            "ar": "كل إصدار/سلسلة يختبر منفصلًا. رتب بعد الضريبة أرباحًا إضافية لكل سهم إضافي من الأدنى للأعلى؛ الخيارات عادة لا تضيف بسطًا فتأتي أولًا عند التخفيف.",
            "en": "Each issue/series tested separately. Rank after-tax incremental earnings per incremental share lowest to highest; options generally no numerator effect and come first when dilutive."
          },
          "ref": "IAS 33:44"
        },
        {
          "title": {
            "ar": "الاختبار المرحلي",
            "en": "Sequential test"
          },
          "detail": {
            "ar": "بعد كل أداة مخفضة احسب EPS للمستمرة مجددًا. الأداة التالية تدخل فقط إذا خفضته أو زادت الخسارة؛ قد تكون مخفضة منفردة مقابل الأساسي ولكن ضد التخفيف مع الأدوات الأخرى.",
            "en": "Recompute continuing EPS after each dilutive instrument. Next included only if decreases EPS/increases loss; could be dilutive alone against basic but antidilutive after others."
          },
          "ref": "IAS 33:41–44"
        },
        {
          "title": {
            "ar": "تطبيق مجموعة واحدة",
            "en": "One inclusion set"
          },
          "detail": {
            "ar": "استخدم المستمرة عدد التحكم لا الإجمالي، ثم طبق نفس المجموعة المختارة على ربح الإجمالي والمتوقفة، حتى إذا أدى ذلك في أحدهما إلى أثر عكسي لمقارنته الأساسية.",
            "en": "Use continuing control, not total, then apply same selected instruments to total/discontinued EPS even if antidilutive effect compared with respective basic amount."
          },
          "ref": "IAS 33:42–43,A3"
        }
      ],
      "flow": [
        {
          "ar": "احسب ربح كل سهم إضافي ورتب الأدوات.",
          "en": "Compute incremental EPS and rank instruments."
        },
        {
          "ar": "اختبر الأدوات تدريجيًا على المستمرة.",
          "en": "Test instruments sequentially against continuing."
        },
        {
          "ar": "طبق نفس الأدوات على الإجمالي والمتوقفة.",
          "en": "Apply same set to total and discontinued."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "ربح إضافي منخفض للسهم",
            "en": "Low incremental earnings per share"
          },
          "treatment": {
            "ar": "يدخل أولًا إذا مخفض.",
            "en": "Include earlier if dilutive."
          },
          "ref": "IAS 33:44"
        },
        {
          "item": {
            "ar": "EPS بعد إضافة أداة يزيد",
            "en": "EPS rises after addition"
          },
          "treatment": {
            "ar": "استبعدها ضد التخفيف.",
            "en": "Exclude as antidilutive."
          },
          "ref": "IAS 33:42–44"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ثلاث أدوات بالتتابع",
            "en": "Three instruments in sequence"
          },
          "prompt": {
            "ar": "ربح العادية المستمر والإجمالي 300,000 ريال، المتوسط100,000. خيارات تضيف 20,000 بلا بسط؛ سند أ يضيف أرباح 20,000 بعد الضريبة و20,000 سهم؛ سند ب يضيف 72,000 بعد الضريبة و30,000 سهم. كل الأرقام مرجحة للسنة. حدد الترتيب والمخفض مع سبب الاستبعاد.",
            "en": "Ordinary continuing/total earnings SAR 300,000, weighted100,000. Options add20,000 shares no earnings; bond A adds after-tax earnings20,000 and20,000 shares; bond B adds after-tax earnings72,000 and30,000 shares. All already time-weighted. Determine sequence and diluted EPS with exclusion reason."
          },
          "calculation": [
            {
              "math": "300,000 ÷ 100,000 = SAR 3.00"
            },
            {
              "math": "Options 0; A 20,000/20,000=1.00; B 72,000/30,000=2.40"
            },
            {
              "math": "300,000 ÷ 120,000 = SAR 2.50"
            },
            {
              "math": "320,000 ÷ 140,000 ≈ SAR 2.286"
            },
            {
              "math": "392,000 ÷ 170,000 ≈ SAR 2.306"
            },
            {
              "math": "320,000 ÷ 140,000 ≈ SAR 2.29"
            }
          ],
          "journals": [],
          "ref": "IAS 33:41–44"
        },
        {
          "title": {
            "ar": "المستمرة ربح والإجمالي خسارة",
            "en": "Continuing profit but total loss"
          },
          "prompt": {
            "ar": "ربح مستمرة للعادية 120,000 ريال، خسارة متوقفة 180,000، الإجمالي خسارة60,000. متوسط 100,000 سهم؛ الخيارات المؤهلة المخفضة تضيف20,000 سهم بلا بسط. احسب EPS الأساسي والمخفض للمستمرة والمتوقفة والإجمالي.",
            "en": "Ordinary continuing profit SAR120,000, discontinued loss180,000, total loss60,000. Weighted100,000 shares; qualifying dilutive options add20,000 no numerator change. Compute basic and diluted continuing, discontinued and total."
          },
          "calculation": [
            {
              "math": "120,000 ÷ 100,000 = SAR 1.20"
            },
            {
              "math": "120,000 ÷ 120,000 = SAR 1.00"
            },
            {
              "math": "−180,000 ÷ 100,000 = −1.80; ÷120,000 = −1.50"
            },
            {
              "math": "−60,000 ÷ 100,000 = −0.60; ÷120,000 = −0.50"
            }
          ],
          "journals": [],
          "ref": "IAS 33:42–43,A3"
        }
      ],
      "takeaways": [
        {
          "ar": "احسب ربح كل سهم إضافي ورتب الأدوات.",
          "en": "Compute incremental EPS and rank instruments."
        },
        {
          "ar": "طبق نفس الأدوات على الإجمالي والمتوقفة.",
          "en": "Apply same set to total and discontinued."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اختبر كل إصدار على حدة من الأكثر تخفيفًا للأقل (أدنى ربح لكل سهم إضافي)، مع تحديث EPS المستمرة بعد كل إضافة.",
          "en": "Test each series separately most-to-least dilutive (lowest earnings per incremental share), updating continuing EPS after each inclusion."
        },
        "trap": {
          "ar": "لا تختبر كل أداة مقابل الأساسي فقط ولا تستخدم إجمالي الخسارة للقرار إن كانت المستمرة مربحة.",
          "en": "Do not test every instrument solely against basic or use total loss to select if continuing profitable."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "EPS الأساسي",
              "en": "Basic EPS"
            },
            {
              "ar": "ترتيب ربح لكل سهم إضافي",
              "en": "Incremental ranking"
            },
            {
              "ar": "بعد الخيارات",
              "en": "After options"
            },
            {
              "ar": "بعد أ",
              "en": "After A"
            },
            {
              "ar": "اختبار ب",
              "en": "B test"
            },
            {
              "ar": "المخفض النهائي",
              "en": "Final diluted"
            }
          ],
          "why": {
            "ar": "ب يخفض الأساسي إذا اختبر منفردًا (372,000/130,000≈2.862)، لكن بعد الخيارات وأ يزيد EPS من 2.286 إلى 2.306، يستبعد. اختبار تدريجي لا جمع آلي.",
            "en": "B alone reduces basic (372,000/130,000≈2.862), but after options/A increases EPS 2.286 to2.306; exclude. Sequential, not mechanical summation."
          }
        },
        {
          "steps": [
            {
              "ar": "أساسي مستمرة",
              "en": "Basic continuing"
            },
            {
              "ar": "مخفض مستمرة",
              "en": "Diluted continuing"
            },
            {
              "ar": "أساسي/مخفض متوقفة",
              "en": "Discontinued basic/diluted"
            },
            {
              "ar": "أساسي/مخفض إجمالي",
              "en": "Total basic/diluted"
            }
          ],
          "why": {
            "ar": "المستمرة تظهر تخفيف 1.20 إلى1.00؛ تدخل الخيارات في كل الحسابات رغم تقليل خسارة إجمالي EPS، فالتحكم بالمستمرة. لا تُعكس نتيجة هذه الحالة بسبب إجمالي الخسارة.",
            "en": "Continuing shows dilution 1.20→1.00, so include options in all calculations despite reducing total loss per share. Control is continuing. Total loss does not reverse conclusion."
          }
        }
      ],
      "exam": {
        "ar": "حدد البسط والمقام، اعرض المتوسط المرجح وأثر التخفيف أو سبب الاستبعاد، ولا تخترع قيدًا.",
        "en": "Identify numerator and denominator, show weighting and dilution or exclusion, do not invent journal."
      }
    }
  },
  {
    "sheet": {
      "id": "ias33-presentation-disclosure",
      "title": {
        "ar": "العرض والإفصاح والمقارنات",
        "en": "Presentation, disclosure and comparatives"
      },
      "summary": {
        "ar": "اعرض الأساسي والمخفض بنفس الأهمية للمستمرة والإجمالي حسب الفئة، حتى لو كانت القيم خسائر أو متساوية.",
        "en": "Present basic and diluted with equal prominence for continuing and total by relevant class, including losses or equal amounts."
      },
      "rules": [
        {
          "title": {
            "ar": "عرض القيم",
            "en": "Presentation"
          },
          "detail": {
            "ar": "في قائمة تعرض الربح أو الخسارة اعرض الأساسي والمخفض للمستمرة المنسوبة للعادية والإجمالي المنسوب للعادية لكل فئة تختلف حقوقها. EPS للمتوقفة يجوز في القائمة أو الإيضاحات. اعرض لكل الفترات حتى السالب أو المتساوي.",
            "en": "In statement presenting profit or loss present basic/diluted continuing and total attributable to ordinary holders for each class with differing profit rights. Discontinued EPS on face or notes. All periods, including negative or equal values."
          },
          "ref": "IAS 33:66–69"
        },
        {
          "title": {
            "ar": "المصالحات",
            "en": "Reconciliations"
          },
          "detail": {
            "ar": "افصح عن مبالغ البسط المستخدمة ومصالحتها إلى الربح المنسوب للأم، والمقامات المرجحة ومصالحتها، وأدوات قد تخفف مستقبلًا لكن استبعدت لكونها ضد التخفيف، ومعاملات أسهم بعد التقرير تؤثر جوهريًا لو حدثت قبله.",
            "en": "Disclose numerators and reconciliation to parent profit, weighted denominators and reconciliation, potential future diluters excluded as antidilutive, and post-report ordinary/potential share transactions that would materially affect counts if earlier."
          },
          "ref": "IAS 33:70–71"
        },
        {
          "title": {
            "ar": "مقاييس إضافية",
            "en": "Additional per-share amounts"
          },
          "detail": {
            "ar": "عند استخدام IFRS18، البسط لربحية سهم إضافية من إجمالي أو إجمالي فرعي محدد في IFRS18 أو MPM منسوب لحملة الأسهم العادية للأم؛ إفصاح إضافي في الإيضاحات لا بديلًا عن EPS المطلوب. MPM مستبعدة من امتحان DipIFR الحالي.",
            "en": "Under IFRS18, additional per-share numerator attributable to parent's ordinary holders from IFRS18 specified total/subtotal or MPM, disclosed in notes, not substitute required EPS. MPM excluded from current DipIFR exam."
          },
          "ref": "IAS 33:73–73A (as amended by IFRS 18); ACCA IFRS18 technical article"
        }
      ],
      "flow": [
        {
          "ar": "حدد القيم المعروضة للمستمرة والإجمالي والمتوقفة.",
          "en": "Identify continuing, total and discontinued amounts."
        },
        {
          "ar": "صالح البسط والمقام وأفصح عن الأدوات المستبعدة.",
          "en": "Reconcile numerator/denominator and disclose exclusions."
        },
        {
          "ar": "راجع الأحداث اللاحقة والتعديلات المقارنة.",
          "en": "Review subsequent events and comparative adjustments."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "EPS المتوقفة",
            "en": "Discontinued EPS"
          },
          "treatment": {
            "ar": "في القائمة أو الإيضاحات.",
            "en": "Statement or notes."
          },
          "ref": "IAS 33:68"
        },
        {
          "item": {
            "ar": "إصدار نقدي لاحق عادي",
            "en": "Later ordinary cash issue"
          },
          "treatment": {
            "ar": "إفصاح إذا جوهري، دون إعادة بيان.",
            "en": "Disclose if material, no restatement."
          },
          "ref": "IAS 33:70(d)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مقتطف عرض ومصالحة",
            "en": "Presentation and reconciliation extract"
          },
          "prompt": {
            "ar": "ربح منسوب للأم 420,000 ريال (مستمرة 390,000 ومتوقفة 30,000)، توزيعات ممتازة حقوق ملكية تخص المستمرة 20,000. المتوسط 200,000 سهم. أدوات مخفضة مؤكدة تضيف20,000 سهم و10,000 ربحًا بعد الضريبة يتعلق بالمستمرة؛ أدوات أخرى 8,000 سهم محتملة استبعدت ضد التخفيف باختبار مستقل. بعد التقرير قبل الاعتماد إصدار نقدي عادي 50,000 بسعر السوق لا عنصر منحة. أعد EPS الأساسي والمخفض والمصالحات والإفصاح.",
            "en": "Parent attributable profit SAR 420,000 (continuing 390,000, discontinued 30,000); equity preference dividends 20,000 relate to continuing. Weighted shares 200,000. Confirmed dilutive instruments add20,000 shares and after-tax earnings10,000 relating to continuing; other potential8,000 excluded as antidilutive in independent test. Post-report before authorisation ordinary cash issue 50,000 at market with no bonus. Present basic/diluted EPS and reconciliations/disclosure."
          },
          "calculation": [
            {
              "math": "390,000 − 20,000 = 370,000; 420,000 − 20,000 = 400,000"
            },
            {
              "math": "370,000/200,000 = 1.85; 400,000/200,000 = 2.00 SAR"
            },
            {
              "math": "380,000 continuing; 410,000 total; 220,000 shares"
            },
            {
              "math": "380,000/220,000 ≈ 1.73; 410,000/220,000 ≈ 1.86 SAR"
            },
            {
              "math": "30,000/200,000 = 0.15; 30,000/220,000 ≈ 0.14 SAR"
            }
          ],
          "journals": [],
          "ref": "IAS 33:66–71"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد القيم المعروضة للمستمرة والإجمالي والمتوقفة.",
          "en": "Identify continuing, total and discontinued amounts."
        },
        {
          "ar": "راجع الأحداث اللاحقة والتعديلات المقارنة.",
          "en": "Review subsequent events and comparative adjustments."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اعرض الأساسي والمخفض بنفس الأهمية للمستمرة والإجمالي حسب الفئة، حتى لو كانت القيم خسائر أو متساوية.",
          "en": "Present basic and diluted with equal prominence for continuing and total by relevant class, including losses or equal amounts."
        },
        "trap": {
          "ar": "لا تستبدل EPS المعياري بمقياس معدل للإدارة أو تخف المخفف إذا كان مساويًا للأساسي.",
          "en": "Do not substitute adjusted management EPS or omit diluted when equal to basic."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "البسط الأساسي مستمرة وإجمالي",
              "en": "Basic numerator continuing/total"
            },
            {
              "ar": "الأساسي مستمرة وإجمالي",
              "en": "Basic continuing/total"
            },
            {
              "ar": "المخفض: البسط والمقام",
              "en": "Diluted numerator and denominator"
            },
            {
              "ar": "المخفض مستمرة وإجمالي",
              "en": "Diluted continuing/total"
            },
            {
              "ar": "المتوقفة الأساسي والمخفض",
              "en": "Discontinued basic/diluted"
            }
          ],
          "why": {
            "ar": "اعرض 1.85 و1.73 للمستمرة،2.00 و1.86 للإجمالي، والمتوقفة 0.15 و0.14 في القائمة أو الإيضاح. صالح البسط والمقام كما في الحسابات؛ افصح عن 8,000 أداة مستبعدة قد تخفف لاحقًا، وعن إصدار نقدي لاحق 50,000 جوهري دون تعديل EPS الحالي. لا قيد.",
            "en": "Present 1.85/1.73 continuing and 2.00/1.86 total on the face; disclose 0.15/0.14 discontinued on the face or in the notes. Reconcile numerator/denominator as above, disclose excluded 8,000 potential future dilution and material post-report ordinary cash issue 50,000 without current EPS adjustment. No journal."
          }
        }
      ],
      "exam": {
        "ar": "حدد البسط والمقام، اعرض المتوسط المرجح وأثر التخفيف أو سبب الاستبعاد، ولا تخترع قيدًا.",
        "en": "Identify numerator and denominator, show weighting and dilution or exclusion, do not invent journal."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
