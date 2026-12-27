import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IFRS 11 study cases. Sources: issued IFRS 11, IAS 28, IFRS 3, IFRS 12 and IFRIC agenda decisions; ACCA DipIFR D4 (Dec 2026–Jun 2027). No examination model imported. */
export const ifrs11Topics = [
  {
    "sheet": {
      "id": "ifrs11-joint-control",
      "title": {
        "ar": "السيطرة المشتركة والإجماع",
        "en": "Joint control and unanimity"
      },
      "summary": {
        "ar": "السيطرة المشتركة مشاركة متفق عليها تعاقديًا لا توجد إلا عندما تتطلب قرارات الأنشطة ذات الصلة موافقة جميع الأطراف المشاركة في السيطرة.",
        "en": "Joint control is contractually agreed sharing of control, existing only where relevant-activity decisions require unanimous consent of the parties sharing control."
      },
      "rules": [
        {
          "title": {
            "ar": "الاتفاق والسيطرة الجماعية",
            "en": "Contract and collective control"
          },
          "detail": {
            "ar": "حدد أولًا اتفاقًا ملزمًا وترتيبًا تسيطر عليه مجموعة من الأطراف معًا؛ ثم تحقق هل القرارات ذات الصلة بالعوائد تحتاج موافقة الأطراف نفسها بالإجماع.",
            "en": "First identify binding arrangement and collective control by a group; then whether decisions significantly affecting returns need agreement of all parties in that group."
          },
          "ref": "IFRS 11:4–9"
        },
        {
          "title": {
            "ar": "الإجماع لا يعني جميع المشاركين",
            "en": "Unanimity need not include every participant"
          },
          "detail": {
            "ar": "قد يكون بعض المشاركين بلا سيطرة مشتركة. حدد المجموعة التي يلزم موافقتها، لا مجموع الملاك. إذا أمكن أكثر من مجموعة لإقرار القرار دون تحديد مجموعة بعينها بالاتفاق، فلا سيطرة مشتركة لمجموعة محددة.",
            "en": "Some participants may lack joint control. Identify the group whose consent is required, not all owners. Where several groupings can pass decisions and none is specified contractually, no identified group has joint control."
          },
          "ref": "IFRS 11:9–10, B5–B8"
        },
        {
          "title": {
            "ar": "الحقوق الموضوعية",
            "en": "Substantive rights"
          },
          "detail": {
            "ar": "حدد الأنشطة ذات الصلة والحقوق الفعلية، لا حق حماية فقط ولا نسبة ملكية مجردة. أعد التقييم عند تغير الحقائق والظروف.",
            "en": "Identify relevant activities and substantive rights, not merely protective rights or ownership percentage. Reassess when facts and circumstances change."
          },
          "ref": "IFRS 11:B9–B11,13"
        }
      ],
      "flow": [
        {
          "ar": "حدّد الأنشطة ذات الصلة.",
          "en": "Identify relevant activities."
        },
        {
          "ar": "حدد مجموعة السيطرة الجماعية.",
          "en": "Identify collectively controlling group."
        },
        {
          "ar": "تحقق من شرط الإجماع الملزم وعدم البدائل.",
          "en": "Check binding unanimity and alternative combinations."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "شرط A وB معًا",
            "en": "A and B both required"
          },
          "treatment": {
            "ar": "توجد سيطرة مشتركة إذا كانتا تسيطران جماعيًا ولا قرار دون موافقتهما.",
            "en": "Joint control if they collectively control and neither can be bypassed."
          },
          "ref": "IFRS 11:7–9"
        },
        {
          "item": {
            "ar": "أغلبية بدائل",
            "en": "Alternative majority coalitions"
          },
          "treatment": {
            "ar": "لا يكفي حد التصويت دون مجموعة محددة ملزمة.",
            "en": "Voting threshold alone insufficient without specified group."
          },
          "ref": "IFRS 11:B8"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مجموعة واحدة لازمة للتصويت",
            "en": "One necessary voting group"
          },
          "prompt": {
            "ar": "A تملك 45%، B 35%، C 20%. العقد يفرض موافقة 80% لقرارات الإنتاج والتسعير التي تحدد العوائد، ولا حقوق أخرى تغير السيطرة. حدد الأطراف المشاركة في السيطرة المشتركة. المطلوب تصنيف فقط.",
            "en": "A owns 45%, B 35%, C 20%. Contract requires 80% approval for production/pricing decisions determining returns; no other rights change control. Identify parties sharing joint control. Classification only."
          },
          "calculation": [
            {
              "math": "45% + 35% = 80%"
            },
            {
              "math": "45% + 20% = 65%"
            },
            {
              "math": "35% + 20% = 55%"
            }
          ],
          "journals": [],
          "ref": "IFRS 11:7–10, B8"
        },
        {
          "title": {
            "ar": "حد تصويت يسمح بالبدائل",
            "en": "Threshold with alternative coalitions"
          },
          "prompt": {
            "ar": "A وB وC لكل منها 40% و30% و30% على الترتيب. القرار بشأن الأنشطة ذات الصلة يتطلب 70% فأكثر ولا يشترط العقد موافقة مجموعة محددة. لا حقوق أخرى. هل توجد مجموعة مشاركة في السيطرة؟",
            "en": "A, B and C hold 40%, 30%, 30% respectively. Relevant decisions require 70% or more and contract specifies no particular group. No other rights. Is there an identified joint-controlling group?"
          },
          "calculation": [
            {
              "math": "40% + 30% = 70%"
            },
            {
              "math": "40% + 30% = 70%"
            },
            {
              "math": "30% + 30% = 60%"
            }
          ],
          "journals": [],
          "ref": "IFRS 11:B8"
        }
      ],
      "takeaways": [
        {
          "ar": "السيطرة المشتركة ليست ملكية 50% تلقائيًا.",
          "en": "Joint control is not automatic at 50%."
        },
        {
          "ar": "لا تستنتج الإجماع من حق حماية.",
          "en": "Do not infer unanimity from protective rights."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الحقوق التعاقدية للقرارات ذات الصلة تحدد من يشارك في السيطرة.",
          "en": "Contractual relevant-activity rights determine who shares control."
        },
        "trap": {
          "ar": "كل مجموعة تبلغ الحد ليست بالضرورة مجموعة إجماع محددة.",
          "en": "Not every winning coalition is a specified unanimous group."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "A وB",
              "en": "A and B"
            },
            {
              "ar": "A وC",
              "en": "A and C"
            },
            {
              "ar": "B وC",
              "en": "B and C"
            }
          ],
          "why": {
            "ar": "A وB المجموعة الوحيدة التي تبلغ 80%؛ لا يستطيع أحدهما القرار دون الآخر. C مشارك بلا سيطرة مشتركة. الحق الحاكم هو الاتفاق لقرارات العوائد، ولا قيد لمجرد الاستنتاج.",
            "en": "A and B alone reach 80%; neither can decide without the other. C participates without joint control. Binding relevant-activity decision terms drive the result; no entry merely for classification."
          }
        },
        {
          "steps": [
            {
              "ar": "A وB",
              "en": "A and B"
            },
            {
              "ar": "A وC",
              "en": "A and C"
            },
            {
              "ar": "B وC",
              "en": "B and C"
            }
          ],
          "why": {
            "ar": "A تحتاج B أو C، لا موافقة واحدة محددة منهما. رغم السيطرة الجماعية المحتملة لا توجد مجموعة محددة تتطلب إجماعها، ولا قيد. افحص المعايير الأخرى بحسب الحقوق.",
            "en": "A needs B or C, not one specific party. Collective control may exist, but no identified group must unanimously consent; no entry. Assess other standards according to rights."
          }
        }
      ],
      "exam": {
        "ar": "SHOW مجموعات التصويت الممكنة، EXPLAIN القرار والحق التعاقدي.",
        "en": "SHOW possible votes; EXPLAIN decision and contractual rights."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs11-classification",
      "title": {
        "ar": "التصنيف: عملية أم مشروع مشترك",
        "en": "Classification: joint operation or joint venture"
      },
      "summary": {
        "ar": "العملية المشتركة تعطي حقوقًا في الأصول والتزامات عن الخصوم؛ المشروع المشترك يعطي حقوقًا في صافي الأصول.",
        "en": "Joint operation gives rights to assets and obligations for liabilities; joint venture gives rights to net assets."
      },
      "rules": [
        {
          "title": {
            "ar": "العملية المشتركة",
            "en": "Joint operation"
          },
          "detail": {
            "ar": "المشغلون المشتركـون أصحاب الحقوق في الأصول والالتزامات عن الخصوم المرتبطة بالترتيب.",
            "en": "Joint operators have rights to assets and obligations for arrangement liabilities."
          },
          "ref": "IFRS 11:15"
        },
        {
          "title": {
            "ar": "المشروع المشترك",
            "en": "Joint venture"
          },
          "detail": {
            "ar": "المشاركون في السيطرة لديهم حقوق في صافي أصول الترتيب، لا حقوق مباشرة في أصوله الفردية أو التزاماته.",
            "en": "Joint venturers have rights to arrangement net assets, rather than individual assets/liabilities."
          },
          "ref": "IFRS 11:16"
        },
        {
          "title": {
            "ar": "الهيكل القانوني",
            "en": "Legal structure"
          },
          "detail": {
            "ar": "الترتيب دون أداة منفصلة عملية مشتركة؛ وإذا كان عبر أداة منفصلة قيّم الشكل القانوني والشروط التعاقدية والحقائق والظروف الأخرى. وجود شركة منفصلة لا يحسم التصنيف.",
            "en": "Arrangement without separate vehicle is a joint operation; where a separate vehicle exists assess legal form, contractual terms and other facts/circumstances. Incorporation does not settle classification."
          },
          "ref": "IFRS 11:17–19, B16–B33"
        }
      ],
      "flow": [
        {
          "ar": "حدد وجود أداة منفصلة.",
          "en": "Check separate vehicle."
        },
        {
          "ar": "تحليل الشكل القانوني ثم العقد.",
          "en": "Analyse legal form then contract."
        },
        {
          "ar": "اختبر الحقوق والالتزامات والظروف الأخرى.",
          "en": "Assess rights, obligations, other facts."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "حق في معدات ومديونية مباشرة",
            "en": "Rights to equipment and direct debt"
          },
          "treatment": {
            "ar": "عملية مشتركة.",
            "en": "Joint operation."
          },
          "ref": "IFRS 11:15"
        },
        {
          "item": {
            "ar": "حق متبقٍ بعد الخصوم",
            "en": "Residual interest after liabilities"
          },
          "treatment": {
            "ar": "مشروع مشترك.",
            "en": "Joint venture."
          },
          "ref": "IFRS 11:16"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "نفس النسبة وتصنيف مختلف",
            "en": "Same percentage, different classification"
          },
          "prompt": {
            "ar": "ترتيبان مستقلان لهما سيطرة مشتركة مثبتة بنسبة 50/50. الأول بلا أداة منفصلة: معدات 200,000 ريال والتزامات 80,000، لكل طرف حق مباشر في نصف المعدات والتزام مباشر بنصف الديون. الثاني شركة منفصلة بالشروط القانونية والتعاقدية الصريحة تمنح الأطراف حقوقًا فقط في صافي الأصول، المعدات 200,000 والديون 80,000؛ لا حقائق أخرى تغير ذلك. صنف فقط وبيّن طبيعة الحق لا قيمة الاستثمار المحاسبية.",
            "en": "Two independent arrangements with established 50/50 joint control. First no separate vehicle: equipment SAR 200,000 and liabilities 80,000, each has direct rights to half equipment and direct obligations for half debt. Second separate company with explicit legal and contractual terms granting only rights to net assets; equipment 200,000 and debt 80,000; no other facts change this. Classify and identify nature of rights, not investment carrying amount."
          },
          "calculation": [
            {
              "math": "200,000 × 50% = 100,000"
            },
            {
              "math": "80,000 × 50% = 40,000"
            },
            {
              "math": "(200,000 − 80,000) × 50% = 60,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 11:15–19, B16–B33"
        }
      ],
      "takeaways": [
        {
          "ar": "الاسم القانوني ليس نهاية التحليل.",
          "en": "Legal label is not end of assessment."
        },
        {
          "ar": "الحقوق في صافي الأصول لا تعني إثبات نصف الأصول والخصوم.",
          "en": "Net-asset rights do not imply recognising half individual assets and liabilities."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الفرق في نوع الحقوق يحدد نموذج المحاسبة.",
          "en": "Nature of rights drives accounting."
        },
        "trap": {
          "ar": "لا تستخدم النسبة وحدها.",
          "en": "Do not rely on percentage alone."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأول: حق أصل",
              "en": "First: asset right"
            },
            {
              "ar": "الأول: التزام",
              "en": "First: obligation"
            },
            {
              "ar": "الثاني: حصة صافي الأصول الوصفية",
              "en": "Second: descriptive net-asset interest"
            }
          ],
          "why": {
            "ar": "الأول JO والثاني JV رغم تساوي النسب. مبلغ 60,000 يصف الحق وليس بالضرورة القيمة الدفترية لاستثمار IAS 28 التي تتبع تكلفة البداية والحركات اللاحقة. لا قيد لإنشاء تصنيف فقط.",
            "en": "First is JO, second JV despite identical percentages. 60,000 describes the net-asset interest, not necessarily IAS 28 investment carrying amount, which follows initial cost and subsequent movements. Classification alone is not an entry."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN الحق والالتزام ثم الصنف وطريقة الحساب.",
        "en": "EXPLAIN rights and obligations, then category and accounting method."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs11-other-facts",
      "title": {
        "ar": "الأداة المنفصلة والحقائق الأخرى",
        "en": "Separate vehicle and other facts"
      },
      "summary": {
        "ar": "قد تغير الحقوق والالتزامات التعاقدية، أو الحقائق والظروف الأخرى، الاستنتاج الأولي المبني على الشكل القانوني للأداة المنفصلة.",
        "en": "Contractual rights and obligations, or other facts and circumstances, may override the initial implication of a separate vehicle's legal form."
      },
      "rules": [
        {
          "title": {
            "ar": "الشكل القانوني والعقد",
            "en": "Legal form and contract"
          },
          "detail": {
            "ar": "إذا فصل الشكل القانوني الأصول والخصوم عن الملاك، افحص هل تمنح الشروط الملزمة حقوقًا مباشرة والتزامات مباشرة رغم الفصل.",
            "en": "If legal form separates assets and liabilities from owners, determine whether binding terms nevertheless confer direct rights and obligations."
          },
          "ref": "IFRS 11:B21–B28"
        },
        {
          "title": {
            "ar": "طبيعة الإنتاج والتمويل",
            "en": "Output and financing"
          },
          "detail": {
            "ar": "قد تشير الحقائق إلى عملية مشتركة إذا صمم الترتيب لتوفير كل الإنتاج تقريبًا للأطراف الذين لهم منافع الأصول، ويعتمد باستمرار على تدفقاتهم لسداد خصومه بالتزام شراء الإنتاج بما يغطي الخصوم.",
            "en": "Facts may indicate JO if arrangement is designed to provide substantially all output to parties having asset benefits, and depends continuously on their cash flows to settle liabilities through output-purchase obligations meeting liabilities."
          },
          "ref": "IFRS 11:B29–B32"
        },
        {
          "title": {
            "ar": "لا استنتاج آلي",
            "en": "No automatic conclusion"
          },
          "detail": {
            "ar": "مجرد شراء الملاك بعض الإنتاج أو ضمان محدود لا يكفي؛ افحص التصميم ومصادر التدفق والحقوق والالتزامات في النشاط العادي. أعد التقييم عند تغير الحقائق.",
            "en": "Buying some output or granting limited guarantees is insufficient by itself; assess design, funding and normal-course rights/obligations. Reassess when facts change."
          },
          "ref": "IFRS 11:B29–B33,19"
        }
      ],
      "flow": [
        {
          "ar": "ابدأ بالهيكل القانوني.",
          "en": "Start with legal structure."
        },
        {
          "ar": "تتبع العقود: من يحصل على المنافع ومن يتحمل الالتزامات؟",
          "en": "Trace contracts: who obtains benefits and bears obligations?"
        },
        {
          "ar": "افحص الاعتماد المستمر على تدفقات الملاك.",
          "en": "Check ongoing dependency on owners' cash flows."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "بيع إنتاج لسوق متعدد",
            "en": "Sales to open market"
          },
          "treatment": {
            "ar": "ليس دليلاً على حقوق مباشرة للملاك.",
            "en": "Not evidence of owners' direct rights."
          },
          "ref": "IFRS 11:B29–B32"
        },
        {
          "item": {
            "ar": "جميع الإنتاج تقريبًا وتمويل ملزم",
            "en": "Substantially all output and binding funding"
          },
          "treatment": {
            "ar": "قد يدعم JO مع اتفاق يعكس الحقوق والالتزامات.",
            "en": "May support JO where terms demonstrate rights/obligations."
          },
          "ref": "IFRS 11:B31–B32"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "شركة إنتاج تعتمد على الشركاء",
            "en": "Output vehicle dependent on parties"
          },
          "prompt": {
            "ar": "شركة منفصلة خاضعة لسيطرة مشتركة مثبتة من A وB. الشكل القانوني يمنح أولًا حقوقًا في صافي الأصول. العقد يلزم A بشراء 60% وB بشراء 40% من كل الإنتاج، خارج البيع للسوق، بأسعار تغطي كل تكلفة التشغيل وخدمة الديون؛ الأداة تعتمد على هذه التدفقات باستمرار لسداد الخصوم ولا تبيع للغير. إنتاج 10,000 وحدة. صنف ولا تسجل بيعًا غير حاصل.",
            "en": "Separate company under established joint control of A and B. Legal form initially points to net-asset rights. Binding contract requires A to buy 60% and B 40% of all output, no outside sales, at prices covering all running costs and debt service; vehicle continuously depends on these cash flows to settle liabilities. Output 10,000 units. Classify, do not book unoccurred sale."
          },
          "calculation": [
            {
              "math": "10,000 × 60% = 6,000 units"
            },
            {
              "math": "10,000 × 40% = 4,000 units"
            },
            {
              "math": "10,000 − 6,000 − 4,000 = 0"
            }
          ],
          "journals": [],
          "ref": "IFRS 11:B29–B33; IFRIC March 2019"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تكفي الأداة المنفصلة وحدها لإثبات JV.",
          "en": "Separate vehicle alone does not prove JV."
        },
        {
          "ar": "شراء إنتاج بلا حق والتزام جوهري لا يحسم.",
          "en": "Output purchases without substantive rights/obligations do not settle classification."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الحقائق تكشف كيفية انتقال المنافع وتسوية الخصوم بالفعل.",
          "en": "Facts reveal benefit flows and actual settlement obligations."
        },
        "trap": {
          "ar": "لا تعترف بإيراد عند مجرد الإنتاج.",
          "en": "Do not recognise revenue merely for production."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "حق A من الإنتاج",
              "en": "A output entitlement"
            },
            {
              "ar": "حق B من الإنتاج",
              "en": "B output entitlement"
            },
            {
              "ar": "إنتاج للغير",
              "en": "Outside output"
            }
          ],
          "why": {
            "ar": "الترتيب يوفر كل المنافع الإنتاجية تقريبًا للأطراف ويمول تسوية خصومه من التزاماتهم المستمرة؛ هذه الحقائق تغير مدلول الشكل القانوني وتشير إلى JO. لا إيراد من مجرد الإنتاج أو حق الحصول عليه.",
            "en": "Arrangement provides substantially all output benefits to parties and depends on their ongoing obligations to settle liabilities; facts override legal form and indicate JO. Production/entitlement alone creates no revenue."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN الشكل والعقد والتدفقات ثم حدد الصنف.",
        "en": "EXPLAIN legal form, contract and cash flows, then classify."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs11-operation-accounting",
      "title": {
        "ar": "محاسبة المشغل المشترك",
        "en": "Joint operator accounting"
      },
      "summary": {
        "ar": "يثبت المشغل أصوله وخصومه وإيراداته ومصروفاته، وحصصه في البنود المشتركة وفق حقوقه والتزاماته الفعلية.",
        "en": "Recognise operator's own assets, liabilities, revenue and expenses and shares of joint items according to actual rights and obligations."
      },
      "rules": [
        {
          "title": {
            "ar": "الأصول والخصوم",
            "en": "Assets and liabilities"
          },
          "detail": {
            "ar": "يثبت أصوله بما في ذلك حصته من الأصول المملوكة مشتركًا؛ وخصومه بما في ذلك حصته من الخصوم المتكبدة مشتركًا. قد تختلف النسب حسب العقد ولا تفترض نسبة رأس المال لكل بند.",
            "en": "Recognise own assets including share of jointly held assets; own liabilities including share of jointly incurred liabilities. Percentages may differ by contract; do not assume equity share for every item."
          },
          "ref": "IFRS 11:20(a)–(b),21"
        },
        {
          "title": {
            "ar": "الإيرادات والمصروفات",
            "en": "Revenue and expenses"
          },
          "detail": {
            "ar": "يثبت إيراد بيع حصته من مخرجات العملية وحصته من إيراد بيع العملية نفسها للمخرجات؛ ومصروفاته بما فيها حصة المصروفات المشتركة، مع تطبيق المعيار المناسب لكل بند.",
            "en": "Recognise revenue from sale of own share of output and share of revenue from sale of output by the operation, plus own expenses including jointly incurred share, applying relevant standards to each item."
          },
          "ref": "IFRS 11:20(c)–(e),21"
        },
        {
          "title": {
            "ar": "طرف بلا سيطرة",
            "en": "Party without joint control"
          },
          "detail": {
            "ar": "الطرف في JO بلا سيطرة مشتركة يطبق نفس المعالجة إذا كانت له حقوق في الأصول والتزامات عن الخصوم؛ وإلا يطبق IFRSs ذات الصلة.",
            "en": "A JO participant without joint control applies same accounting if it has rights to assets and obligations for liabilities; otherwise applies relevant IFRSs."
          },
          "ref": "IFRS 11:23"
        }
      ],
      "flow": [
        {
          "ar": "حدد حقوق كل أصل والتزامات كل خصم.",
          "en": "Identify rights per asset and obligations per liability."
        },
        {
          "ar": "حدد إيراد البيع الفعلي والمصروفات.",
          "en": "Determine actual sale revenue and expenses."
        },
        {
          "ar": "افصل الخاص والمشترك ولا تكرر البنود.",
          "en": "Separate own and joint items without duplication."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "أصول خاصة",
            "en": "Own assets"
          },
          "treatment": {
            "ar": "تثبت بالكامل إذا كانت مملوكة للمشغل.",
            "en": "Recognise in full where held by operator."
          },
          "ref": "IFRS 11:20(a)"
        },
        {
          "item": {
            "ar": "خصم مشترك",
            "en": "Joint liability"
          },
          "treatment": {
            "ar": "يثبت المقدار الملزم به فعليًا.",
            "en": "Recognise actual obligated share."
          },
          "ref": "IFRS 11:20(b)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حقوق والتزامات غير متساوية النسب",
            "en": "Rights and obligations with different ratios"
          },
          "prompt": {
            "ar": "A مشغل مشترك. اشترى A معدة خاصة 50,000 ريال نقدًا للعملية. اقتنيت معدات مشتركة 200,000، العقد يعطي A حق 40% منها؛ إجمالي سعر الشراء المستحق للموردين قبل السداد 200,000؛ يتحمل A التزامًا مستمرًا مباشرًا يعادل 30% من ذلك السعر ويدفع فورًا 20,000 نقدًا للموردين عن باقي حصته من المعدات. لا بنود أخرى ضمن الحالة. سجل A المعدات والتزامه فقط.",
            "en": "A is joint operator; bought own equipment for cash SAR 50,000. Joint equipment acquired for 200,000; contractual rights give A 40%. The purchase price payable to suppliers before settlement totals 200,000; under the contract A assumes a continuing supplier liability of 30% of that purchase price and immediately pays the separate 20,000 cash funding needed for the balance of A’s equipment share. No other case items. Journal A's equipment and obligation only."
          },
          "calculation": [
            {
              "math": "200,000 × 40% = 80,000"
            },
            {
              "math": "200,000 × 30% = 60,000"
            },
            {
              "math": "50,000 + 80,000 = 130,000"
            },
            {
              "math": "50,000 + 20,000 = 70,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "معدات خاصة",
                "en": "Own equipment"
              },
              "debit": 50000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حصة معدات مشتركة",
                "en": "Joint equipment share"
              },
              "debit": 80000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حصة ذمم الموردين",
                "en": "Share of supplier liability"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 70000
            }
          ],
          "ref": "IFRS 11:20(a)–(b)"
        },
        {
          "title": {
            "ar": "مخرجات مخصصة ومبيعات مشتركة منفصلة",
            "en": "Allocated output and separate joint sales"
          },
          "prompt": {
            "ar": "A مشغل مشترك. في فترة واحدة باع A حصته المستلمة من مخرجات مخصصة له إلى عميل خارجي بـ70,000 ريال نقدًا وبلغت تكلفة مخزونه المثبت 40,000. العملية نفسها باعت للغير دفعة أخرى منفصلة تمامًا بإيراد 120,000 نقدًا وتكلفة مخزون 80,000؛ حق A في الإيراد والتكلفة 25%. نقد حصة A متاح له مباشرة، وتكلفة المخزون المشتركة سبق إثباتها حسب الحصة. سجل الإيراد والتكلفة، دون تكرار الدفعتين.",
            "en": "A joint operator. During period A sells received allocated output to an external customer for SAR 70,000 cash; its recognised inventory cost is 40,000. Operation itself sells an entirely separate batch externally for cash revenue 120,000 and inventory cost 80,000; A's revenue/cost rights 25%. A has direct access to cash share and joint stock share already recognised. Post revenue and cost, no double counting of batches."
          },
          "calculation": [
            {
              "math": "120,000 × 25% = 30,000"
            },
            {
              "math": "80,000 × 25% = 20,000"
            },
            {
              "math": "70,000 + 30,000 = 100,000"
            },
            {
              "math": "40,000 + 20,000 = 60,000"
            },
            {
              "math": "100,000 − 60,000 = 40,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 100000,
              "credit": 0
            },
            {
              "account": {
                "ar": "إيراد مبيعات الحصة الخاصة",
                "en": "Revenue from own output sale"
              },
              "debit": 0,
              "credit": 70000
            },
            {
              "account": {
                "ar": "حصة إيراد مبيعات العملية",
                "en": "Share of operation's sale revenue"
              },
              "debit": 0,
              "credit": 30000
            },
            {
              "account": {
                "ar": "تكلفة المبيعات",
                "en": "Cost of sales"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "المخزون الخاص",
                "en": "Own inventory"
              },
              "debit": 0,
              "credit": 40000
            },
            {
              "account": {
                "ar": "حصة المخزون المشترك",
                "en": "Joint inventory share"
              },
              "debit": 0,
              "credit": 20000
            }
          ],
          "ref": "IFRS 11:20(c)–(e),21; IFRIC March 2019"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تفترض نسبة واحدة لكل بند.",
          "en": "Do not assume a uniform share for every item."
        },
        {
          "ar": "لا تكرر إيراد حصتك من الإنتاج وإيراد العملية عن الدفعة نفسها.",
          "en": "Do not double-count own output revenue and joint-sale revenue on same batch."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المشغل يثبت الحقوق والواجبات القائمة وليس استثمارًا واحدًا.",
          "en": "A joint operator records existing rights and obligations, not one investment balance."
        },
        "trap": {
          "ar": "المخرجات غير المباعة ليست إيرادًا تلقائيًا.",
          "en": "Unsold output is not automatic revenue."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "حصة المعدات",
              "en": "Joint equipment share"
            },
            {
              "ar": "الالتزام",
              "en": "Obligation"
            },
            {
              "ar": "إجمالي المعدات",
              "en": "Total equipment"
            },
            {
              "ar": "إجمالي النقد",
              "en": "Cash total"
            }
          ],
          "why": {
            "ar": "المبلغ الملزم به 60,000 وليس 80,000؛ الحقوق 40% والالتزام 30%، وفارق التمويل 20,000 نقدًا. تثبت المعدة الخاصة بالكامل.",
            "en": "Obligation 60,000 not 80,000. Rights 40% and obligation 30%; funding difference 20,000 cash. Own equipment recognised in full."
          }
        },
        {
          "steps": [
            {
              "ar": "حصة الإيراد المشترك",
              "en": "Joint revenue share"
            },
            {
              "ar": "حصة التكلفة المشتركة",
              "en": "Joint cost share"
            },
            {
              "ar": "إجمالي الإيراد",
              "en": "Total revenue"
            },
            {
              "ar": "إجمالي التكلفة",
              "en": "Total cost"
            },
            {
              "ar": "مجمل الربح",
              "en": "Gross profit"
            }
          ],
          "why": {
            "ar": "الدفعتان منفصلتان؛ لا يثبت A إيرادًا مرتين لنفس المخرجات. الإيراد حسب البيع الفعلي للعميل لا مجرد حق الإنتاج.",
            "en": "Batches distinct; A does not recognise revenue twice on same output. Revenue depicts actual sale to customer, not mere entitlement to production."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الحقوق والالتزامات ومصدر الإيراد لكل بند.",
        "en": "SHOW item-level rights, obligations and revenue source."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs11-operation-transactions",
      "title": {
        "ar": "المعاملات مع العملية المشتركة",
        "en": "Transactions with a joint operation"
      },
      "summary": {
        "ar": "بيع أو مساهمة أصل في JO: اعترف بالنتيجة فقط بمقدار مصالح الأطراف الأخرى؛ وعند الشراء منها لا تثبت حصتك في النتيجة حتى إعادة البيع للغير، مع استثناء أدلة الانخفاض.",
        "en": "Sell or contribute asset to JO: recognise result only to extent other parties' interests; buy from JO: defer own share of result until resale to outsiders, except impairment evidence."
      },
      "rules": [
        {
          "title": {
            "ar": "بيع أو مساهمة",
            "en": "Sale or contribution"
          },
          "detail": {
            "ar": "عند بيع أو مساهمة أصل في عملية مشتركـة تكون المعاملة في جوهرها مع الأطراف الأخرى؛ سجل الربح أو الخسارة فقط بمقدار حصصهم. إذا كشفت المعاملة انخفاض NRV أو انخفاض قيمة، سجل الخسارة بالكامل.",
            "en": "On sale/contribution to JO, in substance transact with other parties; recognise gain/loss only to their interests. Where transaction provides evidence of NRV reduction or impairment, recognise losses fully."
          },
          "ref": "IFRS 11:B34–B35"
        },
        {
          "title": {
            "ar": "شراء من العملية",
            "en": "Purchase from operation"
          },
          "detail": {
            "ar": "عند الشراء من JO لا تثبت حصتك في أرباحها أو خسائرها الناتجة حتى تبيع الأصل للغير. إذا كشفت خسارة انخفاض NRV أو انخفاض قيمة، اعترف بحصتك منها فورًا.",
            "en": "When buying from JO, do not recognise own share of gains/losses until resale to outsiders. If loss evidences reduced NRV or impairment, recognise own share immediately."
          },
          "ref": "IFRS 11:B36–B37"
        }
      ],
      "flow": [
        {
          "ar": "حدد اتجاه المعاملة.",
          "en": "Identify transaction direction."
        },
        {
          "ar": "احسب الربح ونسبة الأطراف الأخرى أو حصتك.",
          "en": "Compute gain and others' share or own share."
        },
        {
          "ar": "طبق القيد المناسب وافحص دليل الانخفاض.",
          "en": "Post appropriate adjustment and assess impairment evidence."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "بيع/مساهمة إلى JO",
            "en": "Sale/contribution to JO"
          },
          "treatment": {
            "ar": "النتيجة المعترف بها تخص الأطراف الأخرى فقط، إلا دليل الانخفاض.",
            "en": "Recognise result attributable to others only, except impairment evidence."
          },
          "ref": "IFRS 11:B34–B35"
        },
        {
          "item": {
            "ar": "شراء من JO",
            "en": "Purchase from JO"
          },
          "treatment": {
            "ar": "تؤجل حصتك حتى بيع الأصل للغير، إلا دليل الانخفاض.",
            "en": "Defer own share until external sale, except impairment evidence."
          },
          "ref": "IFRS 11:B36–B37"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "بيع معدة مع احتفاظ بمصلحة 40%",
            "en": "Equipment sale retaining 40% interest"
          },
          "prompt": {
            "ar": "مشغل A له 40% من الحقوق في المعدات والالتزامات المتعلقة بهذه المعاملة، يبيع معدة دفترية 60,000 ريال إلى JO بسعر 100,000 نقدًا. JO اشترتها نقدًا من تمويل الأطراف، وA يتحمل 40,000 من دفع الشراء نقدًا ويحصل على 40% من المعدة؛ الآخرون 60%. لا انخفاض، لا ضريبة. اعرض القيد الصافي من منظور A في لحظة المعاملة فقط.",
            "en": "Operator A has 40% rights to equipment and obligations in this transaction; sells equipment carrying SAR 60,000 to JO for cash 100,000. JO buys with party cash funding; A pays 40,000 cash of purchase cost and gains rights to 40% of asset; others 60%. No impairment or tax. Show A's net transaction entry."
          },
          "calculation": [
            {
              "math": "100,000 − 60,000 = 40,000"
            },
            {
              "math": "40,000 × 60% = 24,000"
            },
            {
              "math": "40,000 × 40% = 16,000"
            },
            {
              "math": "100,000 × 40% − 16,000 = 24,000"
            },
            {
              "math": "100,000 − 40,000 = 60,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "النقد (صافي)",
                "en": "Cash (net)"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حصة المعدة في JO",
                "en": "Retained share of equipment"
              },
              "debit": 24000,
              "credit": 0
            },
            {
              "account": {
                "ar": "المعدة السابقة",
                "en": "Former equipment"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "ربح بيع معدة",
                "en": "Gain on sale"
              },
              "debit": 0,
              "credit": 24000
            }
          ],
          "ref": "IFRS 11:B34–B35"
        },
        {
          "title": {
            "ar": "شراء مخزون من العملية قبل بيعه للغير",
            "en": "Purchasing stock before resale to outsiders"
          },
          "prompt": {
            "ar": "A مشغل له حصة 40% في نتيجة البيع المعنية. اشترى من JO مخزونًا بـ100,000 ريال نقدًا، تكلفة المخزون لدى JO كانت 60,000. سبق أن أثبت A في حساباته شراء المخزون بالسعر وحصته من ربح العملية 16,000، دون التصحيح. البضاعة بقيت بالكامل غير مباعة للغير ولا انخفاض. سجل قيد التصحيح فقط ثم بيّن متى يتحقق المبلغ.",
            "en": "A is operator with 40% share of relevant sales result. Buys inventory from JO for cash SAR 100,000; JO's cost 60,000. A already recorded purchase at price and its share of JO gain 16,000 without adjustment. Goods entirely unsold externally and no impairment. Record correcting entry only, explain timing of realisation."
          },
          "calculation": [
            {
              "math": "100,000 − 60,000 = 40,000"
            },
            {
              "math": "40,000 × 40% = 16,000"
            },
            {
              "math": "100,000 − 16,000 = 84,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "تصحيح حصة ربح العملية",
                "en": "Adjustment to share of operation gain"
              },
              "debit": 16000,
              "credit": 0
            },
            {
              "account": {
                "ar": "المخزون",
                "en": "Inventory"
              },
              "debit": 0,
              "credit": 16000
            }
          ],
          "ref": "IFRS 11:B36–B37"
        }
      ],
      "takeaways": [
        {
          "ar": "الربح الذاتي ليس ربحًا خارجيًا.",
          "en": "Own-share gain is not an external gain."
        },
        {
          "ar": "أدلة الانخفاض تستلزم معالجة فورية وفق اتجاه المعاملة.",
          "en": "Impairment evidence needs immediate treatment according to direction."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المعاملة لا تبرر مكسبًا من حق ما زال محتفظًا به.",
          "en": "Transaction cannot create gains on rights still retained."
        },
        "trap": {
          "ar": "لا تعكس خسارة انخفاض حقيقية بحجة التأجيل.",
          "en": "Do not defer genuine impairment loss."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الربح النظري",
              "en": "Theoretical gain"
            },
            {
              "ar": "الربح المعترف به",
              "en": "Recognised gain"
            },
            {
              "ar": "الربح غير المحقق",
              "en": "Unrealised own share"
            },
            {
              "ar": "حصة المعدة المحتفظ بها",
              "en": "Retained equipment share"
            },
            {
              "ar": "النقد الصافي",
              "en": "Net cash"
            }
          ],
          "why": {
            "ar": "الربح الخاص بحصة A البالغة 16,000 لم يتحقق تجاه طرف خارجي؛ تخفض حصة المعدة به. القيد الصافي يجمع البيع ودفع حصة التمويل وتصحيح الربح، لا يثبت مكسبًا من التعامل مع النفس.",
            "en": "Own-share gain 16,000 not realised against outsiders; deduct from equipment share. Net entry combines sale, funding payment and gain adjustment, not profit from dealing with itself."
          }
        },
        {
          "steps": [
            {
              "ar": "ربح العملية",
              "en": "Operation gain"
            },
            {
              "ar": "حصة A المؤجلة",
              "en": "A deferred gain"
            },
            {
              "ar": "المخزون المصحح",
              "en": "Corrected inventory"
            }
          ],
          "why": {
            "ar": "أُثبت الربح قبل بيعه للغير؛ التصحيح يخفض المخزون والنتيجة بمقدار الحصة الذاتية. عند بيع البضاعة للغير يتحقق الأثر عبر تكلفة المبيعات المصححة، لا قيد ربح مكرر. لا تكرر قيد الشراء المثبت.",
            "en": "Gain was booked before external sale; correction reduces inventory and result by own share. External sale realises effect through corrected cost of sales, not a duplicate gain entry. Do not repeat booked purchase."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الربح الكلي والمعترف والمؤجل والقيد الصافي المناسب.",
        "en": "SHOW total, recognised/deferred gain and appropriate net entry."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs11-operation-business-acquisition",
      "title": {
        "ar": "اقتناء حصة في عملية تشكل نشاطًا تجاريًا",
        "en": "Acquiring an interest in a JO constituting a business"
      },
      "summary": {
        "ar": "عند اقتناء حصة في عملية تشكل أعمالها نشاطًا تجاريًا، تطبق مبادئ محاسبة اندماج الأعمال التي لا تتعارض مع IFRS 11 على قدر الحصة.",
        "en": "When acquiring an interest in a JO whose activity constitutes a business, apply business-combination accounting principles not conflicting with IFRS 11 to the extent of the interest."
      },
      "rules": [
        {
          "title": {
            "ar": "اختبار الأعمال أولًا",
            "en": "Business test first"
          },
          "detail": {
            "ar": "حدد إذا كان المقتنى نشاطًا تجاريًا حسب IFRS 3. إن كان مجرد مجموعة أصول لا تطبق طريقة اندماج الأعمال أو تثبت شهرة تلقائيًا.",
            "en": "Assess whether acquired activity constitutes a business under IFRS 3. Mere asset group does not automatically apply business-combination accounting or recognise goodwill."
          },
          "ref": "IFRS 11:21A, B33A; IFRS 3:2"
        },
        {
          "title": {
            "ar": "الحصة المقتناة",
            "en": "Acquired interest"
          },
          "detail": {
            "ar": "تطبق على قدر الحصة مبادئ القياس والاعتراف بالقيمة العادلة للأصول المحددة والخصوم المفترضة، وإثبات الشهرة أو مكسب الشراء بشروط IFRS 3 حيث لا تتعارض مع IFRS 11. مصروفات الاقتناء مصروفات، عدا تكاليف إصدار الدين/الأسهم وفق معاييرها.",
            "en": "Apply applicable fair-value measurement and recognition of identifiable assets and assumed liabilities, goodwill or bargain gain subject to IFRS 3 where not conflicting with IFRS 11, to extent of interest. Expense acquisition costs except debt/equity issuance costs per respective standards."
          },
          "ref": "IFRS 11:B33A–B33B"
        },
        {
          "title": {
            "ar": "زيادة حصة مع استمرار السيطرة المشتركة",
            "en": "Additional interest while retaining joint control"
          },
          "detail": {
            "ar": "إذا زادت الحصة في JO يشكل نشاطها أعمالًا مع بقاء السيطرة المشتركة، لا يعاد قياس الحصة المحتفظ بها سابقًا. استثناء معاملات تحت السيطرة نفسها قبل وبعد ضمن الشروط.",
            "en": "When further interest in business JO acquired while joint control retained, previously held interest is not remeasured. Specified common-control transactions excluded."
          },
          "ref": "IFRS 11:B33C–B33D"
        }
      ],
      "flow": [
        {
          "ar": "اختبر هل النشاط أعمال أم أصول.",
          "en": "Test business versus assets."
        },
        {
          "ar": "حدد الحصة والحقوق والخصوم المقتناة.",
          "en": "Identify interest acquired, rights and assumed liabilities."
        },
        {
          "ar": "صالح المقابل وصافي الأصول والشهرة والمصروف.",
          "en": "Reconcile consideration, net assets, goodwill and expense."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "نشاط تجاري",
            "en": "Business"
          },
          "treatment": {
            "ar": "مبادئ IFRS 3 غير المتعارضة ضمن الحصة.",
            "en": "Non-conflicting IFRS 3 principles to extent of interest."
          },
          "ref": "IFRS 11:21A"
        },
        {
          "item": {
            "ar": "مجموعة أصول",
            "en": "Asset group"
          },
          "treatment": {
            "ar": "معايير الأصول ذات الصلة، لا شهرة اندماج أعمال.",
            "en": "Applicable asset standards, no business-combination goodwill."
          },
          "ref": "IFRS 3:2(b)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "اقتناء 40% من عملية تشكل أعمالًا",
            "en": "Acquiring 40% of business JO"
          },
          "prompt": {
            "ar": "دفعت A مقابلًا نقديًا 180,000 ريال لاقتناء حصة مباشرة 40% في JO تشكل أعمالها نشاطًا تجاريًا وتتوافر السيطرة المشتركة بالعقد. القيم العادلة الإجمالية القابلة للتحديد: معدات 350,000 ومخزون 100,000 وخصوم 100,000. حقوق A والتزاماتها 40% لكل بند؛ رسوم اقتناء استشارية نقدية 5,000. لا حصة سابقة، لا حقوق أو خصوم أخرى، لا ضرائب في هذه المسألة فقط. سجل المعاملة.",
            "en": "A pays cash consideration SAR 180,000 to acquire direct 40% interest in business JO with established contractual joint control. Total identifiable fair values: equipment 350,000, inventory 100,000, liabilities 100,000. A's rights/obligations are 40% per item; cash advisory acquisition fees 5,000. No prior interest, other items or taxes for illustration only. Journal acquisition."
          },
          "calculation": [
            {
              "math": "350,000 × 40% = 140,000"
            },
            {
              "math": "100,000 × 40% = 40,000"
            },
            {
              "math": "100,000 × 40% = 40,000"
            },
            {
              "math": "140,000 + 40,000 − 40,000 = 140,000"
            },
            {
              "math": "180,000 − 140,000 = 40,000"
            },
            {
              "math": "180,000 + 5,000 = 185,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "حصة المعدات",
                "en": "Equipment share"
              },
              "debit": 140000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حصة المخزون",
                "en": "Inventory share"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "الشهرة",
                "en": "Goodwill"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف رسوم اقتناء",
                "en": "Acquisition advisory expense"
              },
              "debit": 5000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حصة الخصوم",
                "en": "Liability share"
              },
              "debit": 0,
              "credit": 40000
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 185000
            }
          ],
          "ref": "IFRS 11:21A, B33A–B33B; IFRS 3:53"
        }
      ],
      "takeaways": [
        {
          "ar": "الشهرة تتبع اختبارات IAS 36.",
          "en": "Goodwill follows IAS 36 testing."
        },
        {
          "ar": "لا تثبت شهرة تلقائيًا لشراء أصل.",
          "en": "Do not book automatic goodwill on asset acquisition."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "محاسبة الأعمال تعكس ما تم اقتناؤه فعلًا على قدر الحقوق.",
          "en": "Business accounting reflects what was acquired within actual rights."
        },
        "trap": {
          "ar": "رسوم الاستشارة ليست شهرة.",
          "en": "Advisory fees are not goodwill."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "حصة المعدات",
              "en": "Equipment share"
            },
            {
              "ar": "حصة المخزون",
              "en": "Inventory share"
            },
            {
              "ar": "حصة الخصوم",
              "en": "Liability share"
            },
            {
              "ar": "صافي الأصول",
              "en": "Net identifiable assets"
            },
            {
              "ar": "الشهرة",
              "en": "Goodwill"
            },
            {
              "ar": "النقد",
              "en": "Cash total"
            }
          ],
          "why": {
            "ar": "النشاط أعمال، لذا تطبق مبادئ IFRS 3 ذات الصلة ضمن حصة A. الشهرة 40,000؛ الرسوم مصروف لا تدخل المقابل. لا تثبت جميع الأصول أو NCI لأن الترتيب JO وليس تابعًا.",
            "en": "Activity is a business, so apply relevant IFRS 3 principles within A's interest. Goodwill 40,000, advisory fee expense separate from consideration. Do not recognise entire assets or NCI because JO is not subsidiary."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الحصة في الأصول والخصوم، المقابل، الشهرة والمصروف.",
        "en": "SHOW shares of assets/liabilities, consideration, goodwill and expense."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs11-venture-equity",
      "title": {
        "ar": "المشروع المشترك وطريقة حقوق الملكية",
        "en": "Joint venture and equity method"
      },
      "summary": {
        "ar": "يثبت صاحب JV حصة في استثمار وفق IAS 28 بطريقة حقوق الملكية، وليس أصولًا وخصومًا وإيرادات منفردة بنسبة الملكية.",
        "en": "A joint venturer recognises an investment under IAS 28 equity method, not proportionate individual assets, liabilities and income."
      },
      "rules": [
        {
          "title": {
            "ar": "المعالجة",
            "en": "Accounting"
          },
          "detail": {
            "ar": "تثبت الحصة في JV كاستثمار وتحاسب بطريقة حقوق الملكية وفق IAS 28، إلا إذا استوفت إعفاءً محددًا في ذلك المعيار. في القوائم المنفصلة تطبق IAS 27.",
            "en": "Recognise JV interest as an investment and apply IAS 28 equity method unless specific exemption applies. In separate financial statements apply IAS 27."
          },
          "ref": "IFRS 11:24,26(b); IAS 28:16"
        },
        {
          "title": {
            "ar": "الحركات اللاحقة",
            "en": "Subsequent movements"
          },
          "detail": {
            "ar": "ابدأ بالتكلفة؛ أضف حصة الربح وOCI بعد التعديلات المطلوبة واطرح التوزيعات المقبوضة من رصيد الاستثمار. لا تثبت التوزيع مرة ثانية كإيراد في طريقة حقوق الملكية.",
            "en": "Start at cost; add share of profit and OCI after required adjustments and deduct distributions received from investment balance. Do not recognise dividends again as income under equity method."
          },
          "ref": "IAS 28:10"
        },
        {
          "title": {
            "ar": "مشارك بلا سيطرة مشتركة",
            "en": "Participant without joint control"
          },
          "detail": {
            "ar": "إذا لم تكن له سيطرة مشتركة في JV يطبق IFRS 9 إلا إذا كان له تأثير مهم، فتطبق IAS 28. افصح عن طبيعة الترتيب ومخاطره وآثاره حسب IFRS 12.",
            "en": "JV participant without joint control applies IFRS 9 unless significant influence exists, when IAS 28 applies. Disclose nature, risks and effects under IFRS 12."
          },
          "ref": "IFRS 11:25; IFRS 12:20–23"
        }
      ],
      "flow": [
        {
          "ar": "أثبت تكلفة الاستثمار.",
          "en": "Recognise investment cost."
        },
        {
          "ar": "أضف حصة الربح وOCI.",
          "en": "Add share of P/L and OCI."
        },
        {
          "ar": "اطرح التوزيعات وصالح رصيد الاستثمار.",
          "en": "Deduct distributions and reconcile investment."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "JV",
            "en": "Joint venture"
          },
          "treatment": {
            "ar": "سطر استثمار وطريقة حقوق ملكية.",
            "en": "Investment line and equity method."
          },
          "ref": "IFRS 11:24"
        },
        {
          "item": {
            "ar": "JO",
            "en": "Joint operation"
          },
          "treatment": {
            "ar": "أصول وخصوم وإيرادات ومصروفات وفق الحقوق.",
            "en": "Assets, liabilities, revenues and expenses according to rights."
          },
          "ref": "IFRS 11:20"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "استثمار JV مع ربح وOCI وتوزيعات",
            "en": "JV investment with profit, OCI and distributions"
          },
          "prompt": {
            "ar": "A في قوائمها المجمعة لديها 40% في مشروع مشترك خاضع للسيطرة المشتركة، دفعت 200,000 ريال نقدًا في بداية الفترة. JV حقق ربحًا بعد الضريبة 100,000 وOCI موجبة 20,000 ووزع نقدًا 30,000 على كل المالكين وفق نسبهم. لا فروق تقييم أو معاملات داخلية أو انخفاض أو إعفاء IAS 28. احسب الاستثمار وسجل الحركات.",
            "en": "A in consolidated statements holds 40% joint-controlled JV, paid SAR 200,000 cash at period start. JV earned post-tax profit 100,000, positive OCI 20,000 and distributed cash 30,000 to all owners proportionately. No FV differences, internal transactions, impairment or IAS 28 exemption. Calculate investment and post movements."
          },
          "calculation": [
            {
              "math": "100,000 × 40% = 40,000"
            },
            {
              "math": "20,000 × 40% = 8,000"
            },
            {
              "math": "30,000 × 40% = 12,000"
            },
            {
              "math": "200,000 + 40,000 + 8,000 − 12,000 = 236,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "استثمار في JV",
                "en": "Investment in JV"
              },
              "debit": 200000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 200000
            },
            {
              "account": {
                "ar": "استثمار في JV",
                "en": "Investment in JV"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حصة ربح JV",
                "en": "Share of JV profit (P/L)"
              },
              "debit": 0,
              "credit": 40000
            },
            {
              "account": {
                "ar": "استثمار في JV",
                "en": "Investment in JV"
              },
              "debit": 8000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حصة OCI لـJV",
                "en": "Share of JV OCI"
              },
              "debit": 0,
              "credit": 8000
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 12000,
              "credit": 0
            },
            {
              "account": {
                "ar": "استثمار في JV",
                "en": "Investment in JV"
              },
              "debit": 0,
              "credit": 12000
            }
          ],
          "ref": "IFRS 11:24; IAS 28:10,16"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تثبت التوزيع مرتين.",
          "en": "Do not recognise distributions twice."
        },
        {
          "ar": "لا تجمع أصول JV بنسبة الملكية.",
          "en": "Do not proportionately consolidate JV assets."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "حق صاحب JV في صافي الأصول يظهر باستثمار واحد.",
          "en": "Venturer's net-asset right appears as one investment."
        },
        "trap": {
          "ar": "قيمة الاستثمار ليست حصته الحسابية من صافي الأصول دائمًا.",
          "en": "Investment carrying value is not always arithmetic share of net assets."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "حصة الربح",
              "en": "Share of profit"
            },
            {
              "ar": "حصة OCI",
              "en": "Share of OCI"
            },
            {
              "ar": "التوزيع المستلم",
              "en": "Distribution received"
            },
            {
              "ar": "الاستثمار الختامي",
              "en": "Closing investment"
            }
          ],
          "why": {
            "ar": "يظهر رصيد الاستثمار 236,000 وحصة الربح 40,000 وOCI 8,000. التوزيع يخفض حق A المتبقي ولا يعد إيرادًا إضافيًا، ولا تجميع نسبي لأصول JV.",
            "en": "Investment 236,000, share of profit 40,000 and OCI 8,000. Distribution reduces remaining interest and is not further income; no proportional consolidation of JV assets."
          }
        }
      ],
      "exam": {
        "ar": "SHOW مصالحة الاستثمار وحصة الربح وOCI والتوزيع.",
        "en": "SHOW investment reconciliation, profit share, OCI and distributions."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
