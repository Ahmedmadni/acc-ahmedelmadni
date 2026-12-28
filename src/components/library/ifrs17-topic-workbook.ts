import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual supplementary IFRS 17 workbook. ACCA DipIFR Dec2026–Jun2027 syllabus p6 excludes insurance entity accounting. References: IFRS 17 issued requirements including June 2020 amendments. No exam models imported. */
export const ifrs17Topics = [
  {
    "sheet": {
      "id": "ifrs17-scope-risk",
      "title": {
        "ar": "النطاق ومخاطر التأمين",
        "en": "Scope and insurance risk"
      },
      "summary": {
        "ar": "مراجعة تكميلية فقط: محاسبة منشآت التأمين مستبعدة من DipIFR ديسمبر 2026 ويونيو 2027. حدد العقد حسب جوهر المخاطر.",
        "en": "Supplementary only: insurance entity accounting is excluded from December 2026 and June 2027 DipIFR. Identify contract by substantive risk."
      },
      "rules": [
        {
          "title": {
            "ar": "خطر التأمين",
            "en": "Insurance risk"
          },
          "detail": {
            "ar": "يتحمل المصدر خطراً تأمينياً مهماً من حامل الوثيقة ويعوضه عن حدث مستقبلي غير مؤكد يضره.",
            "en": "Issuer accepts significant insurance risk and compensates policyholder for an uncertain future event adversely affecting them."
          },
          "ref": "IFRS 17 Appendix A; B17–B23"
        },
        {
          "title": {
            "ar": "الأهمية",
            "en": "Significance"
          },
          "detail": {
            "ar": "قيّم السيناريو التجاري الجوهري الذي قد يدفع مبالغ إضافية مهمة على أساس القيمة الحالية، لا مجرد احتمال الحدث.",
            "en": "Assess commercially substantive scenarios that may result in significant additional payments on a present-value basis, not probability alone."
          },
          "ref": "IFRS 17:B18–B19"
        },
        {
          "title": {
            "ar": "العقود المستبعدة",
            "en": "Scope exceptions"
          },
          "detail": {
            "ar": "بعض ضمانات المصنع وعقود الخدمة ورسومها تخضع لقواعد واستثناءات محددة؛ فصل المكونات المميزة عند استيفاء الشروط.",
            "en": "Certain manufacturer warranties and service arrangements have specific scope exceptions/options; separate distinct components when required."
          },
          "ref": "IFRS 17:7–13"
        }
      ],
      "flow": [
        {
          "ar": "حدد حدثاً غير مؤكد",
          "en": "Identify uncertain event"
        },
        {
          "ar": "حدد التعويض الإضافي",
          "en": "Identify additional compensation"
        },
        {
          "ar": "افحص الاستثناءات",
          "en": "Check exclusions"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "وثيقة حادث",
            "en": "Accident cover"
          },
          "treatment": {
            "ar": "قد تنقل خطر تأمين مهماً.",
            "en": "May transfer significant insurance risk."
          },
          "ref": "IFRS 17:B17–B23"
        },
        {
          "item": {
            "ar": "وديعة بعائد ثابت",
            "en": "Fixed-return deposit"
          },
          "treatment": {
            "ar": "لا تكفي مخاطر مالية وحدها.",
            "en": "Financial risk alone is insufficient."
          },
          "ref": "IFRS 17 Appendix A"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "اختبار تعويض",
            "en": "Compensation test"
          },
          "prompt": {
            "ar": "عقدان مستقلان. الأول يدفع 100,000 عند حادث ضار ذي جوهر تجاري أو 0 عند غيابه؛ الثاني يرد 100,000 دون تغير بسبب حدث تأميني، مع عائد مالي فقط. افترض عدم استثناءات أخرى وتوقيتاً متساوياً للدفع.",
            "en": "Two independent contracts. First pays 100,000 on a commercially substantive adverse accident, or zero otherwise; second returns 100,000 irrespective of insured event, with financial return only. Assume no other exceptions and identical payment timing."
          },
          "calculation": [
            {
              "math": "100,000 − 0 = 100,000"
            },
            {
              "math": "100,000 − 100,000 = 0"
            }
          ],
          "journals": [],
          "ref": "IFRS 17:B17–B23"
        }
      ],
      "takeaways": [
        {
          "ar": "اختبر جوهر التعويض قبل القياس",
          "en": "Test compensation substance before measurement"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التعريف يحدد المعيار المناسب.",
          "en": "Definition determines applicable standard."
        },
        "trap": {
          "ar": "لا تعد كل عقد مالي عقد تأمين.",
          "en": "Not every financial contract is insurance."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "التعويض الإضافي للعقد الأول",
              "en": "First additional compensation"
            },
            {
              "ar": "الثاني",
              "en": "Second additional compensation"
            }
          ],
          "why": {
            "ar": "تصنيف فقط، لا قيد. الأول ينقل خطراً تأمينياً مهماً وفق الحقائق والثاني لا يثبت ذلك.",
            "en": "Classification only, no entry. First transfers significant insurance risk on facts; second does not establish such risk."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة تكميلية: اذكر الحدث والأثر والاستثناء المحتمل.",
        "en": "Supplementary: identify event, effect and possible exclusion."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs17-groups-cohorts",
      "title": {
        "ar": "المحافظ والمجموعات السنوية",
        "en": "Portfolios and annual cohorts"
      },
      "summary": {
        "ar": "جمّع عقود المخاطر المتشابهة المدارة معاً، ثم افصل مجموعات الربحية والفترات السنوية.",
        "en": "Group similar risks managed together into portfolios, then separate profitability groups and annual cohorts."
      },
      "rules": [
        {
          "title": {
            "ar": "المحفظة",
            "en": "Portfolio"
          },
          "detail": {
            "ar": "عقود ذات مخاطر متشابهة تدار معاً.",
            "en": "Contracts with similar risks managed together."
          },
          "ref": "IFRS 17:14"
        },
        {
          "title": {
            "ar": "المجموعة",
            "en": "Group"
          },
          "detail": {
            "ar": "على الأقل عقود خاسرة عند البداية، وعقود لا احتمال مهم أن تصبح خاسرة، والباقي إن وجد؛ استثناء تسعير قانوني محدد.",
            "en": "At least onerous at initial recognition, no significant possibility of becoming onerous, and remaining contracts if any; specified regulatory pricing exception."
          },
          "ref": "IFRS 17:16–20"
        },
        {
          "title": {
            "ar": "الفوج",
            "en": "Cohort"
          },
          "detail": {
            "ar": "لا تضم عقوداً أصدرت بفارق يزيد على سنة في المجموعة نفسها؛ لا يعاد تقييم تركيبة المجموعة لاحقاً.",
            "en": "Do not include contracts issued more than one year apart in one group; group composition is not subsequently reassessed."
          },
          "ref": "IFRS 17:22–24"
        }
      ],
      "flow": [
        {
          "ar": "حدد المحفظة",
          "en": "Identify portfolio"
        },
        {
          "ar": "اعزل فئات الربحية",
          "en": "Separate profitability groups"
        },
        {
          "ar": "اختبر سنة الإصدار",
          "en": "Test issue-date span"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "عقود مربحة وأخرى خاسرة",
            "en": "Profitable and onerous contracts"
          },
          "treatment": {
            "ar": "افصلها ولا تخفِ الخسارة بالمقاصة.",
            "en": "Separate, do not mask loss by offsetting."
          },
          "ref": "IFRS 17:16"
        },
        {
          "item": {
            "ar": "إصدار متباعد لأكثر من سنة",
            "en": "Issues over a year apart"
          },
          "treatment": {
            "ar": "مجموعات مختلفة.",
            "en": "Separate groups."
          },
          "ref": "IFRS 17:22"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تقسيم فوجين",
            "en": "Two-cohort grouping"
          },
          "prompt": {
            "ar": "محفظة مخاطر متشابهة مدارة معاً. فبراير 2025: 8 خاسرة و12 بلا احتمال مهم للخسارة؛ أبريل 2026: 5 خاسرة و15 بلا احتمال مهم للخسارة. لا عقود أخرى ولا استثناء تسعير قانوني.",
            "en": "Portfolio of similar risks managed together. February 2025: 8 onerous and 12 with no significant possibility of becoming onerous; April 2026: 5 onerous and 15 with no significant possibility of becoming onerous. No others or regulatory pricing exception."
          },
          "calculation": [
            {
              "math": "8 | 12"
            },
            {
              "math": "5 | 15"
            },
            {
              "math": "2 + 2 = 4 groups; 8 + 12 + 5 + 15 = 40 contracts"
            }
          ],
          "journals": [],
          "ref": "IFRS 17:14–24"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تجمع الربحية المتعارضة ابتداء",
          "en": "Do not mix opposing profitability at inception"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يحمي التجميع من إخفاء خسائر العقود.",
          "en": "Grouping prevents masking contract losses."
        },
        "trap": {
          "ar": "لا تعدل التصنيف الجماعي لاحقاً بسبب تغير التوقعات.",
          "en": "Do not reassess group composition when expectations change."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "مجموعات فبراير",
              "en": "February groups"
            },
            {
              "ar": "مجموعات أبريل",
              "en": "April groups"
            },
            {
              "ar": "عدد المجموعات والعقود",
              "en": "Group and contract count"
            }
          ],
          "why": {
            "ar": "لا قيد، قرار تجميع؛ الفئتان في كل فوج لا تدمجان.",
            "en": "No entry, grouping decision; categories in each cohort are not combined."
          }
        }
      ],
      "exam": {
        "ar": "ارسم مصفوفة المحفظة والفوج والربحية.",
        "en": "Draw portfolio, cohort and profitability matrix."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs17-fulfilment-cashflows",
      "title": {
        "ar": "التدفقات النقدية للوفاء",
        "en": "Fulfilment cash flows"
      },
      "summary": {
        "ar": "احسب التدفقات ضمن حدود العقد باحتمالات محايدة وقيمة حالية وتعديل خطر غير مالي، مستخدماً معلومات حديثة.",
        "en": "Estimate cash flows within contract boundary using unbiased probabilities, present values and non-financial risk adjustment, with current information."
      },
      "rules": [
        {
          "title": {
            "ar": "حدود العقد",
            "en": "Contract boundary"
          },
          "detail": {
            "ar": "تدخل التدفقات التي تنشأ عن حقوق والتزامات جوهرية خلال الفترة المحددة بالمعيار.",
            "en": "Include cash flows arising from substantive rights and obligations within the boundary defined by IFRS 17."
          },
          "ref": "IFRS 17:34"
        },
        {
          "title": {
            "ar": "الخصم",
            "en": "Discounting"
          },
          "detail": {
            "ar": "معدلات تعكس توقيت التدفقات وخصائصها والسيولة وتتسق مع الأسعار السوقية ذات الصلة دون عوامل غير مرتبطة.",
            "en": "Rates reflect cash-flow timing, characteristics and liquidity and are consistent with relevant market prices excluding unrelated factors."
          },
          "ref": "IFRS 17:36"
        },
        {
          "title": {
            "ar": "تعديل المخاطر",
            "en": "Risk adjustment"
          },
          "detail": {
            "ar": "تعويض المنشأة عن تحمل عدم تأكد مبلغ وتوقيت التدفقات بسبب مخاطر غير مالية؛ لا تكرر الخطر في الخصم.",
            "en": "Entity's compensation for uncertainty in amount and timing due to non-financial risk; avoid duplicating risk in discounting."
          },
          "ref": "IFRS 17:37"
        }
      ],
      "flow": [
        {
          "ar": "حدد التدفقات ضمن الحدود",
          "en": "Identify in-boundary flows"
        },
        {
          "ar": "احسب المتوسط المرجح والخصم",
          "en": "Probability-weight and discount"
        },
        {
          "ar": "أضف تعديل الخطر",
          "en": "Add risk adjustment"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مطالبة مستقبلية",
            "en": "Future claim"
          },
          "treatment": {
            "ar": "ضمن الحدود إذا نشأت من التزام حالي بالعقد.",
            "en": "Within boundary if arising from current obligations."
          },
          "ref": "IFRS 17:34"
        },
        {
          "item": {
            "ar": "مخاطر غير مالية",
            "en": "Non-financial risk"
          },
          "treatment": {
            "ar": "تعديل منفصل عن القيمة الحالية المحايدة.",
            "en": "Adjustment distinct from unbiased present value."
          },
          "ref": "IFRS 17:37"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مطالبة باحتمالين",
            "en": "Probability-weighted claims"
          },
          "prompt": {
            "ar": "مطالبات نهاية سنة: 60% بمبلغ 110,000 و40% بمبلغ 55,000؛ أقساط مستقبلية في نفس التاريخ 99,000؛ معدل خصم 10% وتعديل مخاطر غير مالية 9,000. لا تدفقات أخرى؛ احسب FCF قبل CSM بإشارة الالتزام.",
            "en": "Year-end claims: 60% at 110,000 and 40% at 55,000; future premiums same date 99,000; discount rate 10% and non-financial risk adjustment 9,000. No other flows; calculate FCF before CSM using liability sign."
          },
          "calculation": [
            {
              "math": "0.6 × 110,000 + 0.4 × 55,000 = 88,000"
            },
            {
              "math": "(88,000 − 99,000) ÷ 1.10 = −10,000"
            },
            {
              "math": "−10,000 + 9,000 = −1,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 17:32–37"
        }
      ],
      "takeaways": [
        {
          "ar": "استخدم إشارة واحدة للتدفقات الخارجة والداخلة",
          "en": "Use consistent outflow/inflow sign convention"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "القياس يدمج التوقيت والمخاطر والتوقع.",
          "en": "Measurement incorporates timing, risk and expectation."
        },
        "trap": {
          "ar": "لا تخصم تعديل الخطر مرة ثانية إذا معطى بالقيمة الحالية.",
          "en": "Do not discount a supplied present-value risk adjustment again."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المطالبات المتوقعة",
              "en": "Expected claims"
            },
            {
              "ar": "صافي القيمة الحالية",
              "en": "Net present value"
            },
            {
              "ar": "التدفقات المعدلة بالمخاطر",
              "en": "Risk-adjusted FCF"
            }
          ],
          "why": {
            "ar": "ورقة قياس لا قيد مستقل؛ القيمة السالبة تدفق وارد صافٍ معدل بالمخاطر قبل هامش الخدمة.",
            "en": "Measurement worksheet, no independent entry; negative amount is risk-adjusted net inflow before CSM."
          }
        }
      ],
      "exam": {
        "ar": "اكتب احتمال × مبلغ ثم خصم ثم تعديل خطر.",
        "en": "Show probability × amount, discount, then risk adjustment."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs17-csm-initial",
      "title": {
        "ar": "هامش الخدمة عند الاعتراف",
        "en": "Initial contractual service margin"
      },
      "summary": {
        "ar": "في النموذج العام، الهامش يمثل ربحاً غير مكتسب، يمنع ظهور مكسب يوم البداية؛ الخسارة لا تؤجل.",
        "en": "Under general measurement, CSM represents unearned profit and prevents day-one gain; losses are not deferred."
      },
      "rules": [
        {
          "title": {
            "ar": "توقيت الاعتراف",
            "en": "Recognition timing"
          },
          "detail": {
            "ar": "الأسبق من بداية التغطية أو استحقاق أول دفعة لحامل الوثيقة أو صيرورة المجموعة خاسرة، حسب شروط الفقرة 25.",
            "en": "Earliest of coverage start, first policyholder payment due, or group becoming onerous under paragraph 25."
          },
          "ref": "IFRS 17:25–26"
        },
        {
          "title": {
            "ar": "الهامش الابتدائي",
            "en": "Initial CSM"
          },
          "detail": {
            "ar": "في مثال بلا تدفقات عند البداية أو مبالغ سابقة، يساوي الهامش صافي التدفقات الواردة المعدلة بالمخاطر إن كان موجباً.",
            "en": "In a case without inception cash or previously recognised amounts, CSM equals positive risk-adjusted net inflow."
          },
          "ref": "IFRS 17:38"
        },
        {
          "title": {
            "ar": "قياس المجموعة",
            "en": "Group measurement"
          },
          "detail": {
            "ar": "اجمع FCF والهامش؛ عند وجود مبلغ سابق لتدفقات الاقتناء أو نقد عند البداية تدخل المبالغ المحددة في الحساب.",
            "en": "Combine FCF and CSM; previously recognised acquisition amounts and inception cash flows enter calculation as specified."
          },
          "ref": "IFRS 17:32,38"
        }
      ],
      "flow": [
        {
          "ar": "حدد التاريخ",
          "en": "Identify recognition date"
        },
        {
          "ar": "احسب التدفقات بإشارة الالتزام",
          "en": "Measure FCF with liability sign"
        },
        {
          "ar": "اعزل الربح غير المكتسب",
          "en": "Isolate unearned profit"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "صافي تدفق وارد",
            "en": "Net inflow"
          },
          "treatment": {
            "ar": "ينشأ CSM موجب لمنع مكسب اليوم الأول.",
            "en": "Positive CSM prevents day-one gain."
          },
          "ref": "IFRS 17:38"
        },
        {
          "item": {
            "ar": "صافي تدفق خارج",
            "en": "Net outflow"
          },
          "treatment": {
            "ar": "خسارة فورية لا CSM سالب.",
            "en": "Immediate loss, not negative CSM."
          },
          "ref": "IFRS 17:47"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "هامش مربح",
            "en": "Profitable group"
          },
          "prompt": {
            "ar": "مجموعة جديدة: القيمة الحالية للأقساط المستقبلية 500,000، المطالبات والمصروفات 390,000، تعديل خطر 35,000. لا نقد عند الاعتراف ولا أصول سابقة لتدفقات الاقتناء. المطلوب ورقة قياس.",
            "en": "New group: PV of future premiums 500,000, claims and expenses 390,000, risk adjustment 35,000. No recognition-date cash or previous acquisition-flow assets. Measurement worksheet requested."
          },
          "calculation": [
            {
              "math": "390,000 − 500,000 + 35,000 = −75,000"
            },
            {
              "math": "75,000"
            },
            {
              "math": "−75,000 + 75,000 = 0"
            }
          ],
          "journals": [],
          "ref": "IFRS 17:32,38"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تحجز هامشاً سالباً لعقد خاسر",
          "en": "Do not establish negative CSM for issued onerous contracts"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "ربح الخدمة لم يُكتسب قبل تقديمها.",
          "en": "Service profit is not earned before delivery."
        },
        "trap": {
          "ar": "لا تساوِ الأقساط بالإيراد.",
          "en": "Do not equate premiums with revenue."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي التدفقات",
              "en": "Net fulfilment cash flows"
            },
            {
              "ar": "هامش الخدمة",
              "en": "CSM"
            },
            {
              "ar": "الرصيد الأولي والمكسب",
              "en": "Initial carrying amount and gain"
            }
          ],
          "why": {
            "ar": "لا قيد منفصل؛ لا ربح أولي في هذه الحقائق، والربح المؤجل يتحقق مع الخدمات.",
            "en": "No separate entry; no day-one profit on these facts; deferred profit is earned through service."
          }
        }
      ],
      "exam": {
        "ar": "حدد FCF ثم هامش اليوم الأول وأثر الربح.",
        "en": "Identify FCF, day-one margin and profit effect."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs17-csm-subsequent",
      "title": {
        "ar": "الهامش اللاحق ووحدات التغطية",
        "en": "Subsequent CSM and coverage units"
      },
      "summary": {
        "ar": "تسوية الهامش في النموذج العام تشمل الفائدة بمعدل البداية وتغيرات الخدمة المستقبلية المؤهلة ثم الإفراج حسب وحدات التغطية.",
        "en": "General-model CSM roll-forward includes locked-in interest and eligible future-service changes, then release by coverage units."
      },
      "rules": [
        {
          "title": {
            "ar": "الفائدة",
            "en": "Interest"
          },
          "detail": {
            "ar": "تراكم الفائدة على CSM للعقود دون مشاركة مباشرة بمعدل الخصم عند الاعتراف الأولي.",
            "en": "Accrete interest on CSM for contracts without direct participation at initial recognition discount rate."
          },
          "ref": "IFRS 17:44(b)"
        },
        {
          "title": {
            "ar": "الخدمة المستقبلية",
            "en": "Future service"
          },
          "detail": {
            "ar": "التغيرات المؤهلة في FCF المتعلقة بالخدمة المستقبلية تعدل الهامش ما لم يتجاوزه أو يتعلق بعكس خسارة قائمة.",
            "en": "Eligible future-service FCF changes adjust CSM unless exceeding it or reversing an existing loss component."
          },
          "ref": "IFRS 17:44(c),B96–B100"
        },
        {
          "title": {
            "ar": "الإفراج",
            "en": "Release"
          },
          "detail": {
            "ar": "وزع الهامش المتبقي قبل الإفراج على وحدات التغطية الحالية والمستقبلية حسب كمية المنافع والفترة المتوقعة.",
            "en": "Allocate pre-release CSM across current and expected future coverage units based on benefit quantity and expected duration."
          },
          "ref": "IFRS 17:B119"
        }
      ],
      "flow": [
        {
          "ar": "احسب هامش ما قبل الإفراج",
          "en": "Compute pre-release CSM"
        },
        {
          "ar": "حدد نسبة وحدات التغطية",
          "en": "Determine coverage-unit proportion"
        },
        {
          "ar": "احسب الإيراد والباقي",
          "en": "Compute release and remainder"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تغير مطالبة حدثت",
            "en": "Incurred claim change"
          },
          "treatment": {
            "ar": "يتعلق غالباً بخدمة ماضية لا CSM.",
            "en": "Generally past service, not CSM."
          },
          "ref": "IFRS 17:B97"
        },
        {
          "item": {
            "ar": "زيادة تكلفة مستقبلية مؤهلة",
            "en": "Eligible future cost increase"
          },
          "treatment": {
            "ar": "تخفض CSM إلى الصفر قبل الخسارة.",
            "en": "Reduces CSM to zero before loss."
          },
          "ref": "IFRS 17:44"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تسوية هامش سنوية",
            "en": "Annual CSM roll-forward"
          },
          "prompt": {
            "ar": "هامش أول 100,000، معدل البداية 5%، زيادة مؤهلة في تدفقات تكلفة مستقبلية 15,000 مقاسة على أساس تعديل CSM المطلوب؛ وحدات الحالية 30 والمستقبلية 60، لا تغير آخر. احسب الإفراج.",
            "en": "Opening CSM 100,000, locked-in rate 5%, eligible future-cost increase 15,000 measured on required CSM adjustment basis; current units 30 and future 60, no other changes. Compute release."
          },
          "calculation": [
            {
              "math": "100,000 + 5,000 − 15,000 = 90,000"
            },
            {
              "math": "90,000 × 30 ÷ 90 = 30,000"
            },
            {
              "math": "90,000 − 30,000 = 60,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 17:44,B119"
        },
        {
          "title": {
            "ar": "منافع غير متساوية",
            "en": "Unequal benefit quantities"
          },
          "prompt": {
            "ar": "CSM قبل الإفراج 84,000. وحدات تغطية الخدمة الحالية 2,000 ووحدات متوقعة مستقبلاً 5,000 (تعكس كمية المنافع والفترة، ولا عوامل أخرى). احسب التوزيع.",
            "en": "CSM before release 84,000. Current service coverage units 2,000 and expected future units 5,000 (reflecting benefit quantity and duration, no other factors). Compute allocation."
          },
          "calculation": [
            {
              "math": "2,000 ÷ 7,000 = 2/7"
            },
            {
              "math": "84,000 × 2/7 = 24,000"
            },
            {
              "math": "84,000 − 24,000 = 60,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 17:B119"
        }
      ],
      "takeaways": [
        {
          "ar": "راعي كمية المنافع لا عدد السنوات فقط",
          "en": "Consider benefit quantity, not years alone"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الهامش يتبع نقل الخدمة.",
          "en": "CSM follows transfer of service."
        },
        "trap": {
          "ar": "لا تسجل تغير المطالبات الماضية في الهامش.",
          "en": "Do not put past-claim changes into CSM."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الهامش قبل الإفراج",
              "en": "Pre-release CSM"
            },
            {
              "ar": "الإفراج الجاري",
              "en": "Current release"
            },
            {
              "ar": "الهامش الختامي",
              "en": "Closing CSM"
            }
          ],
          "why": {
            "ar": "تسوية مكون لا قيد مستقل؛ الإفراج جزء من إيراد التأمين وليس كامل الإيراد.",
            "en": "Component roll-forward, no independent entry; release is one part of insurance revenue, not total revenue."
          }
        },
        {
          "steps": [
            {
              "ar": "النسبة الحالية",
              "en": "Current proportion"
            },
            {
              "ar": "الإفراج",
              "en": "Release"
            },
            {
              "ar": "المتبقي",
              "en": "Remaining"
            }
          ],
          "why": {
            "ar": "لا قيد مستقل؛ تخصيص الوحدات لا يساوي التوزيع الزمني المباشر دائماً.",
            "en": "No independent entry; coverage-unit allocation is not always straight-line time allocation."
          }
        }
      ],
      "exam": {
        "ar": "أظهر جدول افتتاح وفائدة وتغير وإفراج وإقفال.",
        "en": "Show opening, interest, change, release and closing."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs17-onerous-contracts",
      "title": {
        "ar": "العقود الخاسرة ومكون الخسارة",
        "en": "Onerous contracts and loss component"
      },
      "summary": {
        "ar": "الخسارة المتوقعة لمجموعة عقود صادرة تعترف فوراً؛ يتتبع مكون الخسارة ضمن التزام التغطية المتبقية.",
        "en": "Expected losses on issued groups are recognised immediately; track a loss component within liability for remaining coverage."
      },
      "rules": [
        {
          "title": {
            "ar": "عند البداية",
            "en": "At initial recognition"
          },
          "detail": {
            "ar": "إذا كانت تدفقات الوفاء ومبالغ البداية ذات الصلة صافي تدفق خارج، اعترف بالخسارة والهامش صفر.",
            "en": "If FCF and related initial amounts represent net outflow, recognise loss and CSM zero."
          },
          "ref": "IFRS 17:47"
        },
        {
          "title": {
            "ar": "بعد البداية",
            "en": "After recognition"
          },
          "detail": {
            "ar": "إذا تجاوز تغير خدمة مستقبلية غير ملائم الهامش، تثبت الزيادة خسارة ويصبح الهامش صفراً.",
            "en": "If adverse future-service change exceeds CSM, recognise excess loss and reduce CSM to zero."
          },
          "ref": "IFRS 17:48"
        },
        {
          "title": {
            "ar": "عكس الخسارة",
            "en": "Loss reversal"
          },
          "detail": {
            "ar": "تخصص التحسينات المؤهلة أولاً لمكون الخسارة حتى يصبح صفراً ثم للهامش وفق القواعد؛ افصل التخصيص المنتظم.",
            "en": "Allocate qualifying improvements first against loss component to zero, then to CSM under rules; distinguish systematic allocation."
          },
          "ref": "IFRS 17:49–52"
        }
      ],
      "flow": [
        {
          "ar": "احسب الخسارة قبل إنشاء هامش",
          "en": "Calculate loss before creating margin"
        },
        {
          "ar": "قارن تغير المستقبل بالهامش",
          "en": "Compare future change to CSM"
        },
        {
          "ar": "تتبع مكون الخسارة",
          "en": "Track loss component"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "هامش كاف",
            "en": "Sufficient CSM"
          },
          "treatment": {
            "ar": "يمتص تغير المستقبل المؤهل دون خسارة إضافية.",
            "en": "Absorbs eligible future change without additional loss."
          },
          "ref": "IFRS 17:48"
        },
        {
          "item": {
            "ar": "تغير يتجاوز الهامش",
            "en": "Change exceeding CSM"
          },
          "treatment": {
            "ar": "الخسارة في الربح أو الخسارة.",
            "en": "Excess loss in profit or loss."
          },
          "ref": "IFRS 17:48"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "خسارة أولية",
            "en": "Initial loss"
          },
          "prompt": {
            "ar": "PV أقساط مستقبلية 200,000، PV مدفوعات مستقبلية 215,000، RA 10,000؛ لا نقد عند البداية أو أرصدة سابقة. احسب الخسارة والرصيد. القيود غير مسجلة؛ أثبت الاعتراف الأولي.",
            "en": "PV future premiums 200,000, PV future payments 215,000, RA 10,000; no inception cash or previous balances. Compute loss and carrying amount. Entries unposted; record initial recognition."
          },
          "calculation": [
            {
              "math": "215,000 − 200,000 + 10,000 = 25,000"
            },
            {
              "math": "0"
            },
            {
              "math": "25,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف خدمة التأمين: خسارة أولية",
                "en": "Insurance service expense: initial loss"
              },
              "debit": 25000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام التغطية المتبقية",
                "en": "Liability for remaining coverage"
              },
              "debit": 0,
              "credit": 25000
            }
          ],
          "ref": "IFRS 17:47–49"
        },
        {
          "title": {
            "ar": "تدهور ثم تحسن",
            "en": "Deterioration then improvement"
          },
          "prompt": {
            "ar": "الهامش قبل تغير مؤهل 40,000؛ زيادة FCF مستقبلية 65,000. بعدها تحسن مؤهل 30,000 قبل أي تخصيص منتظم أو فائدة أو إفراج. احسب الأثرين.",
            "en": "CSM before eligible change 40,000; adverse future FCF change 65,000. Then eligible improvement 30,000 before any systematic allocation, interest or release. Compute effects."
          },
          "calculation": [
            {
              "math": "65,000 − 40,000 = 25,000"
            },
            {
              "math": "min(30,000; 25,000) = 25,000"
            },
            {
              "math": "30,000 − 25,000 = 5,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 17:48–52"
        }
      ],
      "takeaways": [
        {
          "ar": "تتبع الخسارة منفصلة عن CSM",
          "en": "Track loss separately from CSM"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "لا تؤجل الخسائر المستقبلية المؤهلة مثل الأرباح.",
          "en": "Do not defer eligible expected losses like profits."
        },
        "trap": {
          "ar": "لا تضف مكون الخسارة فوق الالتزام.",
          "en": "Do not add loss component on top of liability."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "تدفقات الوفاء",
              "en": "FCF"
            },
            {
              "ar": "الهامش",
              "en": "CSM"
            },
            {
              "ar": "الخسارة ومكونها",
              "en": "Loss and loss component"
            }
          ],
          "why": {
            "ar": "تعترف بالخسارة فوراً في الربح أو الخسارة مقابل التزام التغطية المتبقية 25,000؛ مكون الخسارة جزء منه لا يضاف ثانية.",
            "en": "Recognise loss immediately in profit or loss against remaining coverage liability of 25,000; loss component is part of liability, not added again."
          }
        },
        {
          "steps": [
            {
              "ar": "الخسارة بعد امتصاص الهامش",
              "en": "Loss after absorbing CSM"
            },
            {
              "ar": "عكس مكون الخسارة",
              "en": "Loss component reversal"
            },
            {
              "ar": "هامش جديد",
              "en": "New CSM"
            }
          ],
          "why": {
            "ar": "تسوية مكونات؛ الخسارة ثم عكسها يعرضان في النتيجة، والهامش المتبقي ليس مكسباً فورياً.",
            "en": "Component roll-forward; loss then reversal go to results, remaining CSM is not immediate gain."
          }
        }
      ],
      "exam": {
        "ar": "اعرض امتصاص الهامش ثم الخسارة ثم العكس.",
        "en": "Show CSM absorption, loss and reversal in order."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs17-paa",
      "title": {
        "ar": "منهج تخصيص الأقساط",
        "en": "Premium allocation approach"
      },
      "summary": {
        "ar": "PAA تبسيط اختياري لقياس التغطية المتبقية إذا استوفيت الأهلية، لا إعفاء من قياس المطالبات التي حدثت.",
        "en": "PAA is optional simplification of remaining coverage measurement if eligible, not exemption from incurred claims measurement."
      },
      "rules": [
        {
          "title": {
            "ar": "الأهلية",
            "en": "Eligibility"
          },
          "detail": {
            "ar": "يجوز إذا كانت مدة تغطية كل عقد في المجموعة سنة أو أقل، أو توقع معقول أن القياس لا يختلف جوهرياً عن النموذج العام.",
            "en": "Permitted if each contract coverage period is one year or less or reasonably expected measurement would not differ materially from general model."
          },
          "ref": "IFRS 17:53–54"
        },
        {
          "title": {
            "ar": "التغطية",
            "en": "Remaining coverage"
          },
          "detail": {
            "ar": "تبدأ بالأقساط المقبوضة ناقص تدفقات الاقتناء المؤهلة مع التعديلات المحددة؛ يجوز مصروف اقتناء فوري إذا كل مدة تغطية سنة أو أقل.",
            "en": "Starts with premiums received less eligible acquisition cash flows and specified adjustments; acquisition costs may be expensed immediately if every coverage period is one year or less."
          },
          "ref": "IFRS 17:55,59(a)"
        },
        {
          "title": {
            "ar": "المطالبات",
            "en": "Incurred claims"
          },
          "detail": {
            "ar": "تقاس بتدفقات الوفاء؛ يمكن عدم الخصم إذا توقع دفعها خلال سنة من تاريخ حدوث المطالبة.",
            "en": "Measure using FCF; discounting may be omitted if expected payment within one year from claim occurrence."
          },
          "ref": "IFRS 17:59(b)"
        }
      ],
      "flow": [
        {
          "ar": "اختبر الأهلية",
          "en": "Test eligibility"
        },
        {
          "ar": "حدد طريقة الاقتناء والتمويل",
          "en": "Identify acquisition and financing treatment"
        },
        {
          "ar": "اعرض LRC وLIC منفصلين",
          "en": "Show LRC and LIC separately"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تغطية 9 أشهر",
            "en": "Nine-month coverage"
          },
          "treatment": {
            "ar": "مؤهلة من حيث المدة لكل عقد.",
            "en": "Eligible by duration for each contract."
          },
          "ref": "IFRS 17:53(b)"
        },
        {
          "item": {
            "ar": "تغطية 3 سنوات",
            "en": "Three-year coverage"
          },
          "treatment": {
            "ar": "تحتاج اختبار عدم الفرق الجوهري، لا أهلية آلية.",
            "en": "Requires no-material-difference assessment, not automatic eligibility."
          },
          "ref": "IFRS 17:53(a)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تغطية نصف سنة مضت",
            "en": "Half-year coverage elapsed"
          },
          "prompt": {
            "ar": "مجموعة عقود سنة واحدة متساوية الخدمات والمخاطر عبر السنة. قبض قسط 120,000 ببداية التغطية، لا اقتناء أو تمويل أو مكون استثمار. بعد ستة أشهر مطالبات حدثت 32,000، بدون أي مدفوعات، تتضمن 2,000 RA، يتوقع دفعها خلال ثلاثة أشهر، انتخب عدم الخصم. احسب LRC وLIC والإيراد. القيود غير مسجلة؛ أثبت المقبوض ثم الإيراد ثم المطالبات.",
            "en": "Group of one-year contracts with even service and risk throughout year. Premium 120,000 received at start, no acquisition, financing or investment component. After six months incurred claims 32,000 including RA 2,000, none paid, expected payment in three months; elect no discount. Calculate LRC, LIC and revenue. Entries unposted; record premium receipt, revenue release, then incurred claims."
          },
          "calculation": [
            {
              "math": "120,000 × 6 ÷ 12 = 60,000"
            },
            {
              "math": "120,000 − 60,000 = 60,000"
            },
            {
              "math": "32,000"
            },
            {
              "math": "60,000 + 32,000 = 92,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "نقد: قبض القسط",
                "en": "Cash: premium receipt"
              },
              "debit": 120000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام التغطية المتبقية: قبض القسط",
                "en": "LRC: premium receipt"
              },
              "debit": 0,
              "credit": 120000
            },
            {
              "account": {
                "ar": "التزام التغطية المتبقية: تحرير الخدمة",
                "en": "LRC: service release"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "إيراد التأمين",
                "en": "Insurance revenue"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "مصروف خدمة التأمين: مطالبات",
                "en": "Insurance service expense: claims"
              },
              "debit": 32000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام المطالبات المتكبدة",
                "en": "LIC: incurred claims"
              },
              "debit": 0,
              "credit": 32000
            }
          ],
          "ref": "IFRS 17:53–59,B126"
        }
      ],
      "takeaways": [
        {
          "ar": "افحص وجود خسارة عند مؤشرات عدم الربحية",
          "en": "Test for loss where facts indicate onerous coverage"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التبسيط يخص نموذج قياس لا توقيت اكتساب الإيراد.",
          "en": "Simplification concerns measurement, not earning revenue at receipt."
        },
        "trap": {
          "ar": "لا تجعل جميع المطالبات غير مخصومة.",
          "en": "Do not leave every claim undiscounted."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إيراد التغطية",
              "en": "Coverage revenue"
            },
            {
              "ar": "التغطية المتبقية",
              "en": "LRC"
            },
            {
              "ar": "المطالبات المتكبدة",
              "en": "LIC"
            },
            {
              "ar": "مجموع الالتزام",
              "en": "Total liability"
            }
          ],
          "why": {
            "ar": "ثلاثة قيود منفصلة: قبض القسط، ثم تحرير الالتزام مع الخدمة، ثم إثبات المطالبات المتكبدة دون سداد. الإيراد لا يساوي القسط المقبوض.",
            "en": "Three separate entries: premium receipt, then liability release with service, then recognition of incurred claims without payment. Revenue is not equal to premium receipt."
          }
        }
      ],
      "exam": {
        "ar": "أثبت الأهلية ثم LRC وLIC والإيراد.",
        "en": "Establish eligibility then LRC, LIC and revenue."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs17-reinsurance",
      "title": {
        "ar": "عقود إعادة التأمين المحتفظ بها",
        "en": "Reinsurance contracts held"
      },
      "summary": {
        "ar": "يقاس عقد إعادة التأمين المحتفظ به كمجموعة منفصلة ولا يخصم تلقائياً من التزام العقود الصادرة.",
        "en": "Measure held reinsurance as a separate group; do not automatically net against issued insurance liability."
      },
      "rules": [
        {
          "title": {
            "ar": "القياس المنفصل",
            "en": "Separate measurement"
          },
          "detail": {
            "ar": "تستخدم الفروض المتسقة حيث تنطبق، ويتضمن FCF خطر عدم أداء معيد التأمين، ويعبر RA عن الخطر المنقول.",
            "en": "Use consistent assumptions where applicable; FCF includes reinsurer non-performance risk and RA represents risk transferred."
          },
          "ref": "IFRS 17:63–64"
        },
        {
          "title": {
            "ar": "هامش إعادة التأمين",
            "en": "Reinsurance CSM"
          },
          "detail": {
            "ar": "قد يمثل صافي تكلفة أو صافي مكسب شراء التغطية وفق قواعد خاصة؛ لا تطبق قاعدة هامش العقد الصادر آلياً.",
            "en": "May represent net cost or net gain of purchasing cover under specific rules; do not mechanically apply issued-contract CSM rule."
          },
          "ref": "IFRS 17:65–66"
        },
        {
          "title": {
            "ar": "استرداد خسارة",
            "en": "Loss recovery"
          },
          "detail": {
            "ar": "عند تحقق شروط 66A وB119C يُعترف بدخل الاسترداد المرتبط بخسارة المجموعة الأساسية، ومكون استرداد منفصل.",
            "en": "When 66A and B119C criteria hold, recognise recovery income linked to underlying group loss and a distinct loss-recovery component."
          },
          "ref": "IFRS 17:66A–66B,B119C–B119F"
        }
      ],
      "flow": [
        {
          "ar": "حدد المجموعة الأساسية",
          "en": "Identify underlying group"
        },
        {
          "ar": "حدد عقد إعادة التأمين وتوقيته",
          "en": "Identify reinsurance and timing"
        },
        {
          "ar": "احسب نسبة المطالبات المتوقعة المستردة",
          "en": "Calculate expected claims recovery percentage"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تغطية إعادة تأمين",
            "en": "Reinsurance cover"
          },
          "treatment": {
            "ar": "رصيد منفصل وليس حذفاً للمطالبات الأصلية.",
            "en": "Separate balance, not cancellation of underlying claims."
          },
          "ref": "IFRS 17:78"
        },
        {
          "item": {
            "ar": "عقد دخل بعد الاعتراف بالخسارة",
            "en": "Treaty entered after loss recognition"
          },
          "treatment": {
            "ar": "لا يفترض أنه يحقق شروط دخل الاسترداد الأولي.",
            "en": "Do not presume initial loss recovery criteria hold."
          },
          "ref": "IFRS 17:B119C"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "استرداد خسارة مؤهل",
            "en": "Eligible loss recovery"
          },
          "prompt": {
            "ar": "اعترف المصدر بخسارة أولية 80,000 لمجموعة خاسرة. عقد إعادة تأمين محتفظ به أبرم قبل الاعتراف بالمجموعة الأساسية، يسترد المتوقع من المطالبات بنسبة 40%؛ جميع شروط 66A وB119C محققة. احسب دخل ومكون الاسترداد عند الاعتراف فقط.",
            "en": "Issuer recognises initial loss 80,000 on onerous group. Held reinsurance treaty entered before recognition of underlying group, expected to recover 40% of claims; all conditions of 66A and B119C met. Calculate initial recovery income and component only."
          },
          "calculation": [
            {
              "math": "80,000 × 40% = 32,000"
            },
            {
              "math": "−80,000 + 32,000 = −48,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 17:66A–66B,B119C–B119F"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تفترض أن كل عقد إعادة تأمين مؤهل لاسترداد الخسارة",
          "en": "Do not presume every treaty qualifies for loss recovery"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "إعادة التأمين تنقل جزءاً من مخاطر المصدر مع مخاطر الطرف المقابل.",
          "en": "Reinsurance transfers risk but creates counterparty exposure."
        },
        "trap": {
          "ar": "لا تستخدم قسط إعادة التأمين كنسبة المطالبات المستردة.",
          "en": "Do not use premium as claims-recovery percentage."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "دخل الاسترداد",
              "en": "Recovery income"
            },
            {
              "ar": "صافي الأثر على النتيجة للمبلغين",
              "en": "Net result for these two items"
            }
          ],
          "why": {
            "ar": "ورقة قياس جزئية؛ مكون استرداد 32,000 منفصل عن مكون خسارة المصدر؛ لا تعني التسوية صافي عرض المركز المالي.",
            "en": "Partial measurement worksheet; 32,000 recovery component is separate from issuer loss component; this does not imply net balance-sheet presentation."
          }
        }
      ],
      "exam": {
        "ar": "اذكر توقيت العقد والشروط والنسبة قبل الحساب.",
        "en": "State treaty timing, criteria and percentage before calculation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs17-presentation-disclosure",
      "title": {
        "ar": "العرض والإفصاح والمشاركة المباشرة",
        "en": "Presentation, disclosure and direct participation"
      },
      "summary": {
        "ar": "ميز نتيجة خدمة التأمين عن التمويل، ولا تعرض مكونات الاستثمار كإيراد تأمين؛ VFA نموذج خاص للعقود ذات المشاركة المباشرة المؤهلة.",
        "en": "Distinguish insurance service result from finance; exclude investment components from insurance revenue; VFA applies to eligible direct-participation contracts."
      },
      "rules": [
        {
          "title": {
            "ar": "الإيراد",
            "en": "Revenue"
          },
          "detail": {
            "ar": "يعكس الخدمات المقدمة، بما فيها الإفراج المؤهل للهامش والمخاطر، ويستبعد مكونات الاستثمار.",
            "en": "Reflects services provided including eligible CSM and risk releases, excluding investment components."
          },
          "ref": "IFRS 17:83–85,B120–B127"
        },
        {
          "title": {
            "ar": "التمويل",
            "en": "Finance"
          },
          "detail": {
            "ar": "افصل دخل أو مصروف التمويل الناشئ عن القيمة الزمنية والمخاطر المالية؛ توجد انتخابات عرض OCI وفق الشروط.",
            "en": "Separate finance income/expense from time value and financial risk; OCI presentation choices subject to conditions."
          },
          "ref": "IFRS 17:87–92"
        },
        {
          "title": {
            "ar": "VFA",
            "en": "VFA"
          },
          "detail": {
            "ar": "تتطلب المشاركة المباشرة ارتباط العقد بحصة عناصر أساسية محددة وحقاً في حصة كبيرة من عوائد قيمتها العادلة، وتغيراً جوهرياً في المبلغ المستحق مع هذه العوائد؛ تعدل الرسوم المتغيرة الهامش بقواعد خاصة.",
            "en": "Direct participation requires a contractual share of clearly identified underlying items, substantial share of their fair-value returns, and substantial variation in amounts paid with those returns; variable fee adjusts CSM under special rules."
          },
          "ref": "IFRS 17:B101–B118"
        },
        {
          "title": {
            "ar": "الإفصاحات",
            "en": "Disclosures"
          },
          "detail": {
            "ar": "أفصح عن التسويات والأحكام والمخاطر، ومنها مستوى الثقة المستخدم لتعديل المخاطر أو ما يعادله عند استخدام تقنية أخرى.",
            "en": "Disclose reconciliations, judgments and risks, including risk-adjustment confidence level or equivalent under another technique."
          },
          "ref": "IFRS 17:93–132,119"
        }
      ],
      "flow": [
        {
          "ar": "افصل عناصر الخدمة",
          "en": "Separate service items"
        },
        {
          "ar": "حدد التمويل وسياسة OCI",
          "en": "Identify finance and OCI policy"
        },
        {
          "ar": "راجع أهلية VFA والإفصاحات",
          "en": "Review VFA eligibility and disclosures"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مبلغ استثماري يسدد في جميع الأحوال",
            "en": "Investment component payable in all circumstances"
          },
          "treatment": {
            "ar": "يستبعد من إيراد ومصروفات خدمة التأمين.",
            "en": "Excluded from insurance revenue and service expenses."
          },
          "ref": "IFRS 17:85"
        },
        {
          "item": {
            "ar": "تغير معدل الخصم",
            "en": "Discount rate change"
          },
          "treatment": {
            "ar": "تمويل عادة مع استثناءات ومعالجة VFA الخاصة.",
            "en": "Generally finance, subject to exceptions and specific VFA treatment."
          },
          "ref": "IFRS 17:87,B112"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "نتيجة خدمة وتمويل",
            "en": "Service and finance result"
          },
          "prompt": {
            "ar": "مبالغ معطاة جاهزة للعرض: إيراد خدمة مؤهل 180,000 يستبعد الاستثمار، مصروف خدمة 133,000 يستبعد رد الاستثمار، مصروف تمويل 12,000 بالكامل في الربح أو الخسارة وفق السياسة، ومكون استثمار مدفوع 25,000. لا إعادة تأمين أو ضريبة. احسب النتيجة.",
            "en": "Presentation-ready amounts: eligible service revenue 180,000 excludes investment, service expense 133,000 excludes investment repayment, finance expense 12,000 wholly in P/L under policy, and investment component repaid 25,000. No reinsurance or tax. Compute result."
          },
          "calculation": [
            {
              "math": "180,000 − 133,000 = 47,000"
            },
            {
              "math": "47,000 − 12,000 = 35,000"
            },
            {
              "math": "25,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 17:80–92"
        },
        {
          "title": {
            "ar": "اختبار مشاركة مباشرة",
            "en": "Direct participation assessment"
          },
          "prompt": {
            "ar": "عقد X يستحق تعاقدياً حصة 80% من عوائد القيمة العادلة لمحفظة محددة، ويتوقع أن تمثل تغيراتها جزءاً جوهرياً من تغير المبلغ المدفوع طوال العقد، والشروط الأخرى مستوفاة. عقد Y يدفع منفعة ثابتة لا تتغير بعوائد المحفظة رغم استثمار المصدر في أصول. حدد النموذج؛ لا قياس نقدي.",
            "en": "Contract X contractually receives 80% of fair-value returns on a specified pool, expected to substantially drive variation in payments over contract duration, other criteria met. Contract Y pays fixed benefits independent of pool returns despite issuer investing assets. Identify model; no monetary valuation."
          },
          "calculation": [
            {
              "math": "X: 80% linked; Y: fixed"
            },
            {
              "math": "X → VFA; Y → general model (unless PAA eligible)"
            }
          ],
          "journals": [],
          "ref": "IFRS 17:B101–B109"
        }
      ],
      "takeaways": [
        {
          "ar": "افصل الخدمة والتمويل والاستثمار",
          "en": "Separate service, finance and investment components"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "العرض يعكس خدمة التأمين لا قبض كل الأقساط.",
          "en": "Presentation reflects insurance services, not all premiums received."
        },
        "trap": {
          "ar": "لا تساوِ VFA بمجرد وجود أصول استثمارية.",
          "en": "Do not equate VFA with mere existence of investment assets."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "نتيجة الخدمة",
              "en": "Service result"
            },
            {
              "ar": "بعد التمويل",
              "en": "After finance"
            },
            {
              "ar": "رد الاستثمار المستبعد",
              "en": "Excluded investment repayment"
            }
          ],
          "why": {
            "ar": "عرض فقط بلا قيد مستقل؛ رد الاستثمار لا يضاف لمصروف الخدمة ولا يخصم من النتيجة مجدداً.",
            "en": "Presentation only, no separate entry; investment repayment not added to service expense or deducted again."
          }
        },
        {
          "steps": [
            {
              "ar": "اختبار ارتباط العوائد",
              "en": "Returns-link assessment"
            },
            {
              "ar": "النموذج",
              "en": "Model selection"
            }
          ],
          "why": {
            "ar": "لا قيد؛ 80% ليست حداً رقمياً معيارياً، بل قرينة مع بقية الشروط؛ استثمار المصدر وحده لا يجعل العقد مشاركة مباشرة.",
            "en": "No entry; 80% is not a standard numerical threshold but evidence with other criteria; issuer investments alone do not create direct participation."
          }
        }
      ],
      "exam": {
        "ar": "أظهر نتيجة الخدمة ثم التمويل ثم البنود المستبعدة، واذكر النموذج المناسب.",
        "en": "Show service result, finance, excluded components and applicable model."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
