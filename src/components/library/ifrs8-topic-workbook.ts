import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IFRS 8 disclosure worksheets under ACCA DipIFR Dec 2026–Jun 2027. All presentation only; no journal, past/mock paper content or exposure-draft proposals. */
export const ifrs8Topics = [
  {
    "sheet": {
      "id": "ifrs8-scope-codm",
      "title": {
        "ar": "نطاق IFRS8 ومنهج الإدارة",
        "en": "IFRS8 scope and management approach"
      },
      "summary": {
        "ar": "تحدد القطاعات من التقارير الداخلية التي يستخدمها متخذ القرارات التشغيلية الرئيسي (CODM)، وليس هيكلًا افتراضيًا من خارج المنشأة.",
        "en": "Segments follow reports used by chief operating decision maker (CODM), not an externally imposed structure."
      },
      "rules": [
        {
          "title": {
            "ar": "النطاق",
            "en": "Scope"
          },
          "detail": {
            "ar": "القوائم المنفصلة أو الفردية لمنشأة تتداول أدوات دينها أو حقوق ملكيتها في سوق عامة أو تقدم قوائم لإصدارها علنًا، والقوائم الموحدة لمجموعة أم تحقق ذلك. إذا قدمت الموحدة والمنفصلة معًا تكون المعلومات القطاعية المطلوبة للموحدة؛ من لا يخضع ويختار عرض بيانات لا تتفق لا يسميها معلومات قطاعية.",
            "en": "Separate/individual statements of issuer with publicly traded debt/equity or filing for public issue, and consolidated statements of qualifying parent group. When both presented, required segment information is consolidated; voluntary noncompliant information cannot be called segment information."
          },
          "ref": "IFRS 8:2–4"
        },
        {
          "title": {
            "ar": "CODM وظيفة لا لقب",
            "en": "CODM function, not title"
          },
          "detail": {
            "ar": "وظيفة تخصيص الموارد للقطاعات وتقييم أدائها؛ قد يكون الرئيس التنفيذي أو مجموعة إدارة، لا يلزم شخص واحد. افحص التقارير والقرارات الفعلية.",
            "en": "Function allocates segment resources and assesses performance; may be CEO or management group, not necessarily one person. Inspect actual reports and decisions."
          },
          "ref": "IFRS 8:7–10"
        },
        {
          "title": {
            "ar": "الهدف والحكم",
            "en": "Objective and judgement"
          },
          "detail": {
            "ar": "معلومات تمكّن المستخدم من فهم طبيعة وآثار الأنشطة وبيئاتها الاقتصادية؛ اتبع هيكل الإدارة مع مصالحة المبالغ إلى القوائم، وافصح عن عوامل التحديد والأحكام.",
            "en": "Enable users to understand nature/financial effects of activities and environments; follow management structure with financial-statement reconciliation, disclose identifying factors/judgements."
          },
          "ref": "IFRS 8:1,20–22"
        }
      ],
      "flow": [
        {
          "ar": "اختبر نطاق سوق الأوراق المالية.",
          "en": "Test public securities market scope."
        },
        {
          "ar": "حدد من يخصص الموارد ويقيم الأداء فعليًا.",
          "en": "Identify actual resource allocation/performance function."
        },
        {
          "ar": "حدد مجموعة القوائم والإفصاح المناسب.",
          "en": "Identify relevant reporting set and disclosure."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "دين متداول علنًا",
            "en": "Publicly traded debt"
          },
          "treatment": {
            "ar": "يدخل النطاق.",
            "en": "Within scope."
          },
          "ref": "IFRS 8:2"
        },
        {
          "item": {
            "ar": "لقب المدير",
            "en": "Manager title"
          },
          "treatment": {
            "ar": "لا يحسم CODM دون الوظيفة.",
            "en": "Not determinative without function."
          },
          "ref": "IFRS 8:7"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "وظيفة التخصيص لا التوقيع",
            "en": "Resource allocation, not signature"
          },
          "prompt": {
            "ar": "أم سنداتها متداولة علنًا تقدم قوائم منفصلة وموحدة معًا. المدير المالي يوقع التقارير فقط، لجنة تنفيذية مؤلفة من 3 أشخاص تخصص الميزانية شهريًا 2,000,000 ريال بين الأنشطة وتراجع نتائجها، والرئيس يوافق دون تعديل مستقل. حدد النطاق ووظيفة CODM وفق الوقائع، لا قيد.",
            "en": "Parent publicly trades debt and presents separate/consolidated together. CFO signs reports only; 3-member executive committee monthly allocates SAR2,000,000 budget across businesses and reviews results; president approves without independent changes. Determine scope/CODM on facts, no journal."
          },
          "calculation": [
            {
              "math": "3 members"
            },
            {
              "math": "SAR 2,000,000"
            },
            {
              "math": "1: consolidated"
            }
          ],
          "journals": [],
          "ref": "IFRS 8:2–4,7"
        }
      ],
      "takeaways": [
        {
          "ar": "اختبر نطاق سوق الأوراق المالية.",
          "en": "Test public securities market scope."
        },
        {
          "ar": "حدد مجموعة القوائم والإفصاح المناسب.",
          "en": "Identify relevant reporting set and disclosure."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تحدد القطاعات من التقارير الداخلية التي يستخدمها متخذ القرارات التشغيلية الرئيسي (CODM)، وليس هيكلًا افتراضيًا من خارج المنشأة.",
          "en": "Segments follow reports used by chief operating decision maker (CODM), not an externally imposed structure."
        },
        "trap": {
          "ar": "لا تحدد CODM حسب المسمى أو تستبعد مُصدِر الدين العام.",
          "en": "Do not identify CODM by title or exclude publicly traded debt issuer."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "عدد أعضاء الجهة الوظيفية",
              "en": "Number in functional body"
            },
            {
              "ar": "ميزانية التخصيص الداخلية",
              "en": "Internal allocation budget"
            },
            {
              "ar": "مجموعات القوائم المطلوبة",
              "en": "Required segment reporting set"
            }
          ],
          "why": {
            "ar": "اللجنة هي CODM حسب الوظيفة الفعلية، لا توقيع المدير المالي؛ المعلومات القطاعية المطلوبة في القوائم الموحدة. المبلغ مؤشر تخصيص لا معيار حد عددي.",
            "en": "Committee is CODM by function, not CFO signature; required segment disclosures in consolidated statements. Budget indicates resource allocation, not numerical threshold."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة واحسب العتبات أو المصالحة واشرح الإفصاح؛ IFRS8 لا يطلب قيدًا لمجرد التقرير القطاعي.",
        "en": "State rule, calculate thresholds/reconciliation and explain disclosures; IFRS8 does not require journal merely for segment reporting."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs8-operating-segments",
      "title": {
        "ar": "تعريف القطاع التشغيلي",
        "en": "Operating-segment definition"
      },
      "summary": {
        "ar": "يشترط أن تكون المكونات نشاطًا يمكن أن يولد إيرادًا ومصروفًا، وتراجع نتائجه دوريًا من CODM، وتتوافر معلومات مالية منفصلة.",
        "en": "A component engages in activities that may earn revenue/incur expenses, results regularly reviewed by CODM, and discrete financial information available."
      },
      "rules": [
        {
          "title": {
            "ar": "الشروط الثلاثة",
            "en": "Three conditions"
          },
          "detail": {
            "ar": "قد يكسب إيرادات ويتحمل مصروفات بما فيها معاملات داخلية؛ يراجع CODM النتائج لتخصيص موارد وتقييم أداء؛ تتوافر معلومات مالية منفصلة.",
            "en": "May earn revenue/incur expenses incl intercomponent transactions; CODM regularly reviews results for allocation/performance; discrete financial information available."
          },
          "ref": "IFRS 8:5"
        },
        {
          "title": {
            "ar": "نشاط جديد وعمليات مركزية",
            "en": "Start-ups and central functions"
          },
          "detail": {
            "ar": "قد يكون مشروع حديث بلا إيراد قطاعًا إذا تحقق التعريف؛ ليس كل جزء قطاعًا (مثل مقر لا يكسب إيرادًا أو إيرادات عرضية)، وخطط منافع ما بعد التوظيف ليست قطاعات.",
            "en": "Start-up without revenue may qualify if definition met; not every component a segment (e.g. HQ no/incidental revenue); post-employment benefit plans are not segments."
          },
          "ref": "IFRS 8:6"
        },
        {
          "title": {
            "ar": "تداخل الهياكل",
            "en": "Overlapping structures"
          },
          "detail": {
            "ar": "عند استخدام CODM أكثر من مجموعة مكونات متداخلة، يتطلب الحكم اختيار المجموعة التي تحقق المبدأ الأساسي مع عوامل طبيعة المسؤولين والمعلومات المقدمة لمجلس الإدارة.",
            "en": "Where CODM uses overlapping component sets, select group meeting core principle considering responsible managers and board information."
          },
          "ref": "IFRS 8:8–10"
        }
      ],
      "flow": [
        {
          "ar": "حدد المكونات ذات النشاط التجاري.",
          "en": "Identify business activity components."
        },
        {
          "ar": "اختبر مراجعة CODM الدورية والمعلومات المنفصلة.",
          "en": "Test CODM regular review and discrete information."
        },
        {
          "ar": "حدد القطاعات التشغيلية قبل التقريرّية.",
          "en": "Identify operating segments before reportability."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "خدمة داخلية لها مراجعة وبيانات",
            "en": "Internal service reviewed with data"
          },
          "treatment": {
            "ar": "قد تكون قطاعًا.",
            "en": "May qualify."
          },
          "ref": "IFRS 8:5"
        },
        {
          "item": {
            "ar": "مركز عام غير تجاري",
            "en": "Non-business HQ"
          },
          "treatment": {
            "ar": "ليس قطاعًا عادة.",
            "en": "Not typically segment."
          },
          "ref": "IFRS 8:6"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "أنشطة إنتاج وخدمة داخلية ومشروع حديث",
            "en": "Manufacturing, internal services and start-up"
          },
          "prompt": {
            "ar": "تراجع CODM نتائج المصنع (إيراد خارجي 500,000 ريال)، ومركز خدمات يبيع داخليًا 80,000 مع مصروفات ومعلومات منفصلة، ومشروع ناشئ إيراده صفر ومصروفه 45,000 وتراجع تخصيصه ونتائجه بانتظام. المقر العام تكلفة 70,000 فقط ولا نشاط تجاري مستقل وتراجعه لأغراض إدارية عامة دون نتائج قطاعية. حدد القطاعات قبل اختبارات التقرير.",
            "en": "CODM reviews factory (external revenue SAR500,000), internal services selling80,000 with expense/discrete information, and start-up zero revenue/expense45,000 with regular allocation/performance review. HQ cost70,000 only, no separate business activity and reviewed for general administration without segment performance. Identify operating segments before reportability."
          },
          "calculation": [
            {
              "math": "Factory + services + start-up = 3"
            },
            {
              "math": "80,000"
            },
            {
              "math": "0; expense 45,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 8:5–6"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد المكونات ذات النشاط التجاري.",
          "en": "Identify business activity components."
        },
        {
          "ar": "حدد القطاعات التشغيلية قبل التقريرّية.",
          "en": "Identify operating segments before reportability."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يشترط أن تكون المكونات نشاطًا يمكن أن يولد إيرادًا ومصروفًا، وتراجع نتائجه دوريًا من CODM، وتتوافر معلومات مالية منفصلة.",
          "en": "A component engages in activities that may earn revenue/incur expenses, results regularly reviewed by CODM, and discrete financial information available."
        },
        "trap": {
          "ar": "لا تستبعد قطاعًا لأنه لا يبيع خارجيًا أو لم يبدأ الإيراد.",
          "en": "Do not exclude solely for internal-only or pre-revenue business."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "قطاعات تشغيلية",
              "en": "Operating segments"
            },
            {
              "ar": "إيراد القطاع الداخلي",
              "en": "Internal segment revenue"
            },
            {
              "ar": "إيراد الناشئ",
              "en": "Start-up revenue"
            }
          ],
          "why": {
            "ar": "الثلاثة تحقق التعريف بما فيها البيع الداخلي والمشروع بلا إيراد؛ المقر ليس قطاعًا بالوقائع. بعد ذلك تُطبق التجميع والعتبات. لا قيد.",
            "en": "Three meet definition, incl internal service and zero-revenue start-up; HQ does not on facts. Then apply aggregation/thresholds. No journal."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة واحسب العتبات أو المصالحة واشرح الإفصاح؛ IFRS8 لا يطلب قيدًا لمجرد التقرير القطاعي.",
        "en": "State rule, calculate thresholds/reconciliation and explain disclosures; IFRS8 does not require journal merely for segment reporting."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs8-aggregation",
      "title": {
        "ar": "تجميع القطاعات وشروطه",
        "en": "Aggregation criteria"
      },
      "summary": {
        "ar": "يجوز التجميع إذا اتسق مع المبدأ الأساسي وتشابهت الخصائص الاقتصادية والخصائص المحددة؛ لا يجبر المعيار على التجميع لمجرد صغر الحجم.",
        "en": "Aggregation permitted if consistent with core principle and similar economics/specified characteristics; small size alone not sufficient."
      },
      "rules": [
        {
          "title": {
            "ar": "الشروط الكاملة",
            "en": "Full criteria"
          },
          "detail": {
            "ar": "قطاعان أو أكثر يمكن دمجهما إذا تشابهت الخصائص الاقتصادية (مثل هوامش إجمالية طويلة الأجل) وتشابه كل من طبيعة المنتجات والخدمات، عمليات الإنتاج، نوع العملاء، طرق التوزيع، والبيئة التنظيمية عند انطباقها.",
            "en": "Two or more segments may aggregate if similar economic characteristics (e.g. long-term gross margins) and similar in all: products/services, production processes, customer class, distribution methods and regulatory environment if applicable."
          },
          "ref": "IFRS 8:12"
        },
        {
          "title": {
            "ar": "القطاعات الصغيرة",
            "en": "Below-threshold segments"
          },
          "detail": {
            "ar": "بعد اختبارات 10%، يجوز دمج معلومات قطاعات لا تحقق العتبات لتكوين قطاع تقريري فقط إذا تشابهت الخصائص الاقتصادية وتشترك في أغلبية خصائص 12. لا تخلطها بشرط التجميع الكامل قبل الاختبار.",
            "en": "After 10% tests, combine below-threshold sectors to produce reportable segment only if similar economics and majority of para12 criteria shared. Distinguish from full pre-test aggregation."
          },
          "ref": "IFRS 8:14"
        },
        {
          "title": {
            "ar": "الإفصاح عن الحكم",
            "en": "Aggregation judgement"
          },
          "detail": {
            "ar": "افصح عن أحكام تطبيق التجميع ووصف القطاعات المدمجة والمؤشرات الاقتصادية التي قيّمت لتبرير التشابه؛ التجميع اختياري مع استيفاء الشروط.",
            "en": "Disclose aggregation judgements, segments combined and economic indicators assessed supporting similarity; aggregation remains optional if criteria met."
          },
          "ref": "IFRS 8:22(aa)"
        }
      ],
      "flow": [
        {
          "ar": "اختبر تشابه الخصائص الاقتصادية.",
          "en": "Test similar economic characteristics."
        },
        {
          "ar": "ميز المعايير الكاملة من الأغلبية بعد اختبارات10%.",
          "en": "Distinguish full criteria from post-threshold majority."
        },
        {
          "ar": "افصح عن الحكم إن اخترت التجميع.",
          "en": "Disclose judgement if aggregation chosen."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تجميع قبل الاختبار",
            "en": "Pre-test aggregation"
          },
          "treatment": {
            "ar": "كل الخصائص مع تشابه اقتصادي.",
            "en": "All factors plus similar economics."
          },
          "ref": "IFRS 8:12"
        },
        {
          "item": {
            "ar": "تجميع قطاعات دون الحد",
            "en": "Aggregation of below-threshold segments"
          },
          "treatment": {
            "ar": "اقتصاديات متشابهة وأغلبية.",
            "en": "Similar economics and majority."
          },
          "ref": "IFRS 8:14"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "قطاعان صناعيان وآخر مختلف",
            "en": "Two manufacturing segments and a different activity"
          },
          "prompt": {
            "ar": "A وB منتجات وعمليات وعملاء وتوزيع وتنظيم متشابهة، تؤيد أدلة طويلة الأجل هوامش متقاربة: A إيراد200,000 وربح إجمالي40,000 ريال؛ B إيراد150,000 وربح إجمالي31,500. C خدمات تنظيمها ونمط عملائها مختلفان، إيراد100,000 وربح إجمالي20,000. الإدارة ترغب بتجميع الجميع. افحص التجميع دون قيد.",
            "en": "A/B similar products, processes, customers, distribution and regulation, long-term evidence supports similar margins: A revenue SAR200,000/gross profit40,000; B revenue150,000/gross profit31,500. C service with different regulation/customer patterns, revenue100,000/gross profit20,000. Management seeks to aggregate all. Assess aggregation, no journal."
          },
          "calculation": [
            {
              "math": "40,000 ÷ 200,000 = 20%"
            },
            {
              "math": "31,500 ÷ 150,000 = 21%"
            },
            {
              "math": "20,000 ÷ 100,000 = 20%"
            },
            {
              "math": "Revenue 350,000; GP 71,500; margin ≈20.43%"
            }
          ],
          "journals": [],
          "ref": "IFRS 8:12,22(aa)"
        },
        {
          "title": {
            "ar": "قطاعات تحت العتبات",
            "en": "Below-threshold segments"
          },
          "prompt": {
            "ar": "قطاعان D وE لا يحققان منفردًا أي عتبة 10%؛ إيراد 30,000 و25,000 ريال وربح 6,000 و5,000. خصائص اقتصادية طويلة الأجل متشابهة، ويشتركان في 3 من خصائص الفقرة12 الخمس المنطبقة، ويختلفان في الباقي. هل يجوز تجميعهما لتكوين قطاع تقريري بعد الاختبار؟",
            "en": "D/E fail all 10% tests individually; revenue SAR30,000/25,000 and profit6,000/5,000. Similar long-term economics; share 3 of five applicable para12 criteria but differ on remaining two. May combine to form reportable segment after tests?"
          },
          "calculation": [
            {
              "math": "30,000 + 25,000 = 55,000"
            },
            {
              "math": "6,000 + 5,000 = 11,000"
            },
            {
              "math": "3/5 = 60%"
            }
          ],
          "journals": [],
          "ref": "IFRS 8:14"
        }
      ],
      "takeaways": [
        {
          "ar": "اختبر تشابه الخصائص الاقتصادية.",
          "en": "Test similar economic characteristics."
        },
        {
          "ar": "افصح عن الحكم إن اخترت التجميع.",
          "en": "Disclose judgement if aggregation chosen."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يجوز التجميع إذا اتسق مع المبدأ الأساسي وتشابهت الخصائص الاقتصادية والخصائص المحددة؛ لا يجبر المعيار على التجميع لمجرد صغر الحجم.",
          "en": "Aggregation permitted if consistent with core principle and similar economics/specified characteristics; small size alone not sufficient."
        },
        "trap": {
          "ar": "لا تستخدم أغلبية الشروط لتجميع كامل وفق الفقرة12، ولا الهامش وحده.",
          "en": "Do not use majority criteria for full para12 aggregation or margin alone."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "هامش A",
              "en": "A margin"
            },
            {
              "ar": "هامش B",
              "en": "B margin"
            },
            {
              "ar": "هامش C",
              "en": "C margin"
            },
            {
              "ar": "مجمع A+B إن اختير",
              "en": "A+B if elected"
            }
          ],
          "why": {
            "ar": "يمكن جمع A وB إذا اتسق مع المبدأ، مع الإفصاح عن الحكم والمؤشرات؛ C لا يجمع لمجرد هامشه المماثل لأن الخصائص الأخرى مختلفة. لا توجد نسبة هامش ثابتة كشرط معياري.",
            "en": "A/B may combine if core principle met, with judgement/indicator disclosure; C not merged on margin similarity alone because other characteristics differ. No fixed numerical margin threshold in standard."
          }
        },
        {
          "steps": [
            {
              "ar": "مجموع الإيراد",
              "en": "Combined revenue"
            },
            {
              "ar": "مجموع الربح",
              "en": "Combined profit"
            },
            {
              "ar": "الأغلبية",
              "en": "Majority"
            }
          ],
          "why": {
            "ar": "يجوز وفق الفقرة14 عند التشابه الاقتصادي والأغلبية بعد أن لم يحققا العتبات؛ لا يعني أن 3/5 تكفي لتجميع كامل وفق12 قبل الاختبار.",
            "en": "Permitted under para14 given similar economics and majority after each failed thresholds; 3/5 not sufficient for full para12 pre-test aggregation."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة واحسب العتبات أو المصالحة واشرح الإفصاح؛ IFRS8 لا يطلب قيدًا لمجرد التقرير القطاعي.",
        "en": "State rule, calculate thresholds/reconciliation and explain disclosures; IFRS8 does not require journal merely for segment reporting."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs8-quantitative-thresholds",
      "title": {
        "ar": "الحدود الكمية 10% للإيراد والنتائج والأصول",
        "en": "10% quantitative thresholds: revenue, results and assets"
      },
      "summary": {
        "ar": "يكفي تحقق اختبار واحد من ثلاثة. الإيراد يشمل الداخلي والخارجي، ومقام الربح/الخسارة يعتمد على الأكبر المطلق من مجموع الأرباح ومجموع الخسائر.",
        "en": "Any one of three tests suffices. Revenue includes external/internal; profit/loss denominator is larger absolute total of profitable and loss-making segments."
      },
      "rules": [
        {
          "title": {
            "ar": "الإيراد",
            "en": "Revenue"
          },
          "detail": {
            "ar": "إيراد القطاع المبلغ عنه الخارجي والداخلي لا يقل عن 10% من الإيراد المبلغ عنه لكل القطاعات التشغيلية، الخارجي والداخلي قبل الإلغاء.",
            "en": "Reported external plus intersegment revenue at least 10% of combined reported revenue of all operating segments, before elimination."
          },
          "ref": "IFRS 8:13(a)"
        },
        {
          "title": {
            "ar": "الربح أو الخسارة",
            "en": "Profit or loss"
          },
          "detail": {
            "ar": "القيمة المطلقة لنتيجة القطاع لا تقل عن 10% من الأكبر بالقيمة المطلقة بين إجمالي أرباح القطاعات الرابحة وإجمالي خسائر القطاعات الخاسرة؛ لا تستخدم صافي المجموعة بعد المقاصة.",
            "en": "Absolute segment result at least 10% of greater absolute combined profits of profitable segments or combined losses of loss-making segments; do not net them."
          },
          "ref": "IFRS 8:13(b)"
        },
        {
          "title": {
            "ar": "الأصول",
            "en": "Assets"
          },
          "detail": {
            "ar": "أصول القطاع تبلغ 10% أو أكثر من مجموع أصول القطاعات التشغيلية. تحقق أي اختبار يكفي؛ يمكن التقرير عن قطاع صغير إذا رأت الإدارة أن معلوماته مفيدة.",
            "en": "Segment assets at least 10% of combined operating-segment assets. One test sufficient; smaller segment may be separately reported if management believes information useful."
          },
          "ref": "IFRS 8:13(c)"
        }
      ],
      "flow": [
        {
          "ar": "اجمع الإيرادات الداخلية والخارجية.",
          "en": "Aggregate internal and external revenues."
        },
        {
          "ar": "احسب الأكبر المطلق من مجاميع الأرباح والخسائر وحد الأصول.",
          "en": "Compute greater absolute pooled result and asset threshold."
        },
        {
          "ar": "أدرج كل قطاع يحقق أي حد أو يختار التقرير عنه.",
          "en": "Include any sector meeting a threshold or separately elected."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الإيراد",
            "en": "Revenue"
          },
          "treatment": {
            "ar": "خارجي+داخلي.",
            "en": "External+internal."
          },
          "ref": "IFRS 8:13(a)"
        },
        {
          "item": {
            "ar": "النتيجة",
            "en": "Result"
          },
          "treatment": {
            "ar": "المطلق ومقام الأكبر من مجاميع الأرباح والخسائر.",
            "en": "Absolute sector result, larger pooled profits/losses."
          },
          "ref": "IFRS 8:13(b)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "اختبارات متكاملة لخمسة قطاعات",
            "en": "Integrated thresholds for five segments"
          },
          "prompt": {
            "ar": "المبالغ بالريال، لكل قطاع (إيراد خارجي، داخلي، ربح/خسارة، أصول): A=(350,000,50,000,80,000,400,000)، B=(150,000,50,000,10,000,250,000)، C=(60,000,10,000,−50,000,90,000)، D=(40,000,10,000,5,000,120,000)، E=(40,000,0,5,000,40,000). لا تجميع، جميعها تشغيلية. حدد النتائج لكل اختبار.",
            "en": "Amounts SAR, per segment (external, internal revenue, profit/loss, assets): A=(350,000,50,000,80,000,400,000), B=(150,000,50,000,10,000,250,000), C=(60,000,10,000,−50,000,90,000), D=(40,000,10,000,5,000,120,000), E=(40,000,0,5,000,40,000). No aggregation; all operating. Identify test results."
          },
          "calculation": [
            {
              "math": "400,000 + 200,000 + 70,000 + 50,000 + 40,000 = 760,000"
            },
            {
              "math": "760,000 × 10% = 76,000"
            },
            {
              "math": "80,000 + 10,000 + 5,000 + 5,000 = 100,000"
            },
            {
              "math": "50,000"
            },
            {
              "math": "max(100,000, 50,000) × 10% = 10,000"
            },
            {
              "math": "(400,000 + 250,000 + 90,000 + 120,000 + 40,000) × 10% = 90,000"
            },
            {
              "math": "A, B, C, D = 4"
            }
          ],
          "journals": [],
          "ref": "IFRS 8:13"
        },
        {
          "title": {
            "ar": "عندما تتجاوز الخسائر الأرباح",
            "en": "Losses exceed profits"
          },
          "prompt": {
            "ar": "مجموع أرباح قطاعات رابحة 60,000 ريال، ومجموع خسائر قطاعات خاسرة −100,000. قطاع س ربحه 9,000 وقطاع ص خسارته 10,000، مشمولان في المجاميع المذكورة. لا يتحقق لأي منهما حد الإيراد أو الأصول. طبق اختبار الربح/الخسارة فقط.",
            "en": "Combined profitable-segment profit SAR60,000; combined loss-making results −100,000. Segment X profit9,000, Y loss10,000 included in these totals. Neither meets revenue/assets. Apply result test only."
          },
          "calculation": [
            {
              "math": "max(60,000, abs(−100,000)) = 100,000"
            },
            {
              "math": "100,000 × 10% = 10,000"
            },
            {
              "math": "abs(9,000)<10,000; abs(−10,000)=10,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 8:13(b)"
        }
      ],
      "takeaways": [
        {
          "ar": "اجمع الإيرادات الداخلية والخارجية.",
          "en": "Aggregate internal and external revenues."
        },
        {
          "ar": "أدرج كل قطاع يحقق أي حد أو يختار التقرير عنه.",
          "en": "Include any sector meeting a threshold or separately elected."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يكفي تحقق اختبار واحد من ثلاثة. الإيراد يشمل الداخلي والخارجي، ومقام الربح/الخسارة يعتمد على الأكبر المطلق من مجموع الأرباح ومجموع الخسائر.",
          "en": "Any one of three tests suffices. Revenue includes external/internal; profit/loss denominator is larger absolute total of profitable and loss-making segments."
        },
        "trap": {
          "ar": "لا تستخدم الإيراد الخارجي وحده أو صافي الأرباح بعد طرح الخسائر.",
          "en": "Do not use external-only revenue or netted profit minus losses."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إيراد الاختبار",
              "en": "Revenue denominator"
            },
            {
              "ar": "حد الإيراد",
              "en": "Revenue threshold"
            },
            {
              "ar": "إجمالي الرابحة",
              "en": "Profitable segment profits"
            },
            {
              "ar": "إجمالي الخاسرة مطلقًا",
              "en": "Absolute losses"
            },
            {
              "ar": "حد الربح/الخسارة",
              "en": "Result threshold"
            },
            {
              "ar": "حد الأصول",
              "en": "Asset threshold"
            },
            {
              "ar": "اختبار التقرير",
              "en": "Reportable set"
            }
          ],
          "why": {
            "ar": "A وB يحققان الإيراد؛ A وB وC النتائج (B عند الحد، C قيمة مطلقة−50,000)؛ A وB وC وD الأصول (C عند الحد). E لا يحقق، ويمكن تقريره إن كانت مفيدة أو مطلوب حسب اختبار75%. لا قيد.",
            "en": "A/B revenue; A/B/C result (B at threshold, C absolute loss); A/B/C/D assets (C at threshold). E fails all, may be useful separately or required under75% test. No journal."
          }
        },
        {
          "steps": [
            {
              "ar": "المقام",
              "en": "Result denominator"
            },
            {
              "ar": "الحد",
              "en": "Threshold"
            },
            {
              "ar": "الاختبار",
              "en": "Test"
            }
          ],
          "why": {
            "ar": "ص واجب التقرير من هذا الاختبار، وس لا يحقق. صافي خسارة المجموعة 40,000 ليس المقام. المساواة بالحد كافية.",
            "en": "Y reportable under test, X fails; net group loss40,000 is not denominator. Equality meets threshold."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة واحسب العتبات أو المصالحة واشرح الإفصاح؛ IFRS8 لا يطلب قيدًا لمجرد التقرير القطاعي.",
        "en": "State rule, calculate thresholds/reconciliation and explain disclosures; IFRS8 does not require journal merely for segment reporting."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs8-external-coverage",
      "title": {
        "ar": "تغطية 75% من الإيراد الخارجي",
        "en": "75% external revenue coverage"
      },
      "summary": {
        "ar": "بعد تحديد القطاعات التقريرّية، إذا إيرادها الخارجي أقل من 75% لإيراد المنشأة الخارجي، أضف قطاعات حتى يصل إلى 75% على الأقل.",
        "en": "After selecting reportable segments, if reported external revenue is under 75% of entity external revenue, add segments until at least 75%."
      },
      "rules": [
        {
          "title": {
            "ar": "اختبار خارجي فقط",
            "en": "External only"
          },
          "detail": {
            "ar": "مقام التغطية إجمالي إيراد المنشأة الخارجي؛ البسط مجموع الإيراد الخارجي للقطاعات التقريرّية. لا تستخدم الإيراد الداخلي هنا.",
            "en": "Coverage denominator entity total external revenue; numerator external revenue of reportable segments. Exclude intersegment here."
          },
          "ref": "IFRS 8:15"
        },
        {
          "title": {
            "ar": "إضافة قطاعات",
            "en": "Add segments"
          },
          "detail": {
            "ar": "أضف قطاعات حتى بلوغ الحد حتى وإن لم تحقق 10%. المعيار لا يفرض خوارزمية ترتيب محددة؛ قد يبدأ الحل بأكبر إيراد خارجي لتوضيح مجموعة صالحة.",
            "en": "Add segments to reach coverage even if not meeting 10%. No prescribed sorting algorithm; illustration may select largest external revenue first to meet threshold."
          },
          "ref": "IFRS 8:15"
        },
        {
          "title": {
            "ar": "القطاعات الأخرى وعددها",
            "en": "Other segments and count"
          },
          "detail": {
            "ar": "اجمع غير التقريرّية وأنشطة أخرى في «كل القطاعات الأخرى» منفصلة عن عناصر المصالحة، واصفًا مصادر الإيراد. لا حد أقصى ثابت، لكن عند تجاوز نحو عشرة قد تصبح المعلومات مفرطة التفصيل ويعاد النظر في التجميع.",
            "en": "Combine non-reportable and other activities in ‘all other segments’ separately from reconciling items, describe revenue sources. No fixed cap; above about ten consider whether practical limit reached and aggregation appropriate."
          },
          "ref": "IFRS 8:16,19"
        }
      ],
      "flow": [
        {
          "ar": "احسب الخارجي للقطاعات التقريرّية.",
          "en": "Compute external revenue of reportable segments."
        },
        {
          "ar": "قارنه بإجمالي الخارجي للمنشأة.",
          "en": "Compare to entity external revenue."
        },
        {
          "ar": "أضف قطاعات حتى75% وبيّن كل الأخرى.",
          "en": "Add until75% and identify all other."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "اختبار10% الإيرادي",
            "en": "10% revenue test"
          },
          "treatment": {
            "ar": "قبل الإلغاء يشمل داخلي.",
            "en": "Before elimination includes internal."
          },
          "ref": "IFRS 8:13(a)"
        },
        {
          "item": {
            "ar": "تغطية75%",
            "en": "75% coverage"
          },
          "treatment": {
            "ar": "خارجي فقط.",
            "en": "External only."
          },
          "ref": "IFRS 8:15"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تغطية رغم كثرة الإيرادات الداخلية",
            "en": "Coverage despite large internal sales"
          },
          "prompt": {
            "ar": "A إيراد خارجي100,000 ريال وداخلي400,000؛ B خارجي150,000 وداخلي150,000. C,D,E,F خارجي فقط 90,000 و80,000 و70,000 و60,000 على الترتيب. A وB يحققان10% إيراد، والآخرون لا يحققون أي عتبة أخرى؛ لا تجميع. اختر مجموعة تقريرّية صالحة باستخدام الأكبر خارجيًا أولًا.",
            "en": "A external SAR100,000/internal400,000; B external150,000/internal150,000. C/D/E/F external-only90,000/80,000/70,000/60,000. A/B meet10% revenue; others pass no other threshold; no aggregation. Select valid reportable set using largest external first."
          },
          "calculation": [
            {
              "math": "100,000 + 150,000 + 90,000 + 80,000 + 70,000 + 60,000 = 550,000"
            },
            {
              "math": "250,000 ÷ 550,000 ≈ 45.45%"
            },
            {
              "math": "550,000 × 75% = 412,500"
            },
            {
              "math": "250,000 + 90,000 = 340,000 (61.82%)"
            },
            {
              "math": "340,000 + 80,000 = 420,000 (76.36%)"
            },
            {
              "math": "70,000 + 60,000 = 130,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 8:15–16"
        }
      ],
      "takeaways": [
        {
          "ar": "احسب الخارجي للقطاعات التقريرّية.",
          "en": "Compute external revenue of reportable segments."
        },
        {
          "ar": "أضف قطاعات حتى75% وبيّن كل الأخرى.",
          "en": "Add until75% and identify all other."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "بعد تحديد القطاعات التقريرّية، إذا إيرادها الخارجي أقل من 75% لإيراد المنشأة الخارجي، أضف قطاعات حتى يصل إلى 75% على الأقل.",
          "en": "After selecting reportable segments, if reported external revenue is under 75% of entity external revenue, add segments until at least 75%."
        },
        "trap": {
          "ar": "لا تعيد استخدام إجمالي الإيرادات قبل الإلغاء كمقام التغطية.",
          "en": "Do not reuse gross intersegment-inclusive revenue for coverage."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إجمالي الخارجي",
              "en": "Total external revenue"
            },
            {
              "ar": "نسبة A+B",
              "en": "Initial coverage"
            },
            {
              "ar": "الحد المطلوب",
              "en": "Required external revenue"
            },
            {
              "ar": "بعد C",
              "en": "After C"
            },
            {
              "ar": "بعد D",
              "en": "After D"
            },
            {
              "ar": "باقي الخارجي",
              "en": "All other external"
            }
          ],
          "why": {
            "ar": "اختبار الإيراد10% يضم الداخلي لكن اختبار75% لا يضمه. A وB غير كافيين؛ إضافة C ثم D تحقق 76.36%، وتبقى E/F ضمن كل القطاعات الأخرى في المثال مع وصف مصادر إيرادها. هذه مجموعة صالحة لا ترتيب إلزامي.",
            "en": "10% revenue includes internal but75% does not. A/B insufficient; add C then D to reach76.36%; E/F all other with revenue-source explanation. Valid solution, not mandatory sorting."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة واحسب العتبات أو المصالحة واشرح الإفصاح؛ IFRS8 لا يطلب قيدًا لمجرد التقرير القطاعي.",
        "en": "State rule, calculate thresholds/reconciliation and explain disclosures; IFRS8 does not require journal merely for segment reporting."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs8-measurement-reconciliation",
      "title": {
        "ar": "قياس معلومات القطاع ومصالحاتها",
        "en": "Segment measurement and reconciliation"
      },
      "summary": {
        "ar": "المبالغ القطاعية وفق القياس المقدم إلى CODM وليس بالضرورة قياس IFRS الكامل، مع شرح الأسس والفروق ومصالحات للقوائم.",
        "en": "Segment amounts use CODM-reported measurement, not necessarily full IFRS basis, explaining bases/differences and reconciling to statements."
      },
      "rules": [
        {
          "title": {
            "ar": "المبالغ القطاعية",
            "en": "Segment amounts"
          },
          "detail": {
            "ar": "أفصح مقياس الربح أو الخسارة لكل قطاع تقريري؛ إجمالي الأصول والالتزامات لكل قطاع إذا كانت تقدم دوريًا إلى CODM. البنود المحددة (إيراد خارجي/داخلي، فوائد، إهلاك، بنود جوهرية، نتائج طريقة حقوق الملكية، ضريبة وغير نقدي جوهري) إذا تدخل المقياس الذي يراجعه أو تقدم له دوريًا حتى لو لا تدخل المقياس.",
            "en": "Disclose profit/loss measure per reportable segment; total assets/liabilities if regularly supplied to CODM. Specified items (external/internal revenue, interest, depreciation, material items, equity-accounted result, tax, material noncash) if included in reviewed measure or regularly supplied even outside measure."
          },
          "ref": "IFRS 8:23–24; IFRIC June2024"
        },
        {
          "title": {
            "ar": "أساس القياس",
            "en": "Measurement basis"
          },
          "detail": {
            "ar": "أفصح عن أساس معاملات القطاعات، الاختلاف بين مقاييس نتائج/أصول/خصوم القطاعات والقوائم، تخصيص المركزية والتغيرات في طرق القياس وطبيعة التخصيص غير المتماثل. إذا أكثر من مقياس، استخدم ما تراه الإدارة الأقرب لمبادئ القياس في القوائم وفق الشروط.",
            "en": "Explain intersegment basis, differences between measures and statements, central allocations, measurement changes/asymmetry. If multiple measures used, apply management judgement selecting closest to financial statement measurement principles under requirements."
          },
          "ref": "IFRS 8:25–27"
        },
        {
          "title": {
            "ar": "المصالحات",
            "en": "Reconciliations"
          },
          "detail": {
            "ar": "صالح مجموع الإيرادات إلى إيراد المنشأة؛ مجموع نتائج القطاعات إلى ربح/خسارة المنشأة قبل ضرائب الدخل والمتوقفة (إلا القياس يخصص تلك البنود وفق الشروط)، ومجموع الأصول والالتزامات إذا أفصح عنها، وغيرها من البنود الجوهرية. عرف كل عنصر مصالحة جوهري منفصلًا.",
            "en": "Reconcile segment revenues to entity revenue; segment results to entity P/L before income tax/discontinued (unless segment measure allocates them under specified rule); assets/liabilities when disclosed and other material items. Identify material reconciling items separately."
          },
          "ref": "IFRS 8:28"
        }
      ],
      "flow": [
        {
          "ar": "حدد المقياس الذي يراجعه CODM.",
          "en": "Identify CODM-reviewed measure."
        },
        {
          "ar": "بيّن الاختلافات والبنود المقدمة دوريًا.",
          "en": "Identify differences and regularly supplied items."
        },
        {
          "ar": "صالح النتائج إلى القوائم وافصل عناصر المصالحة.",
          "en": "Reconcile to statements and separate material reconciling items."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مقياس إدارة",
            "en": "Management measure"
          },
          "treatment": {
            "ar": "أساس CODM مع شرح.",
            "en": "CODM basis with explanation."
          },
          "ref": "IFRS 8:25–27"
        },
        {
          "item": {
            "ar": "إجمالي القوائم",
            "en": "Financial-statement total"
          },
          "treatment": {
            "ar": "مصالحات عناصر منفصلة.",
            "en": "Reconcile with separate items."
          },
          "ref": "IFRS 8:28"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مصالحة الإيراد والربح",
            "en": "Revenue and profit reconciliation"
          },
          "prompt": {
            "ar": "قطاع A إجمالي إيراد500,000 ريال يشمل داخلي60,000 وربح مقياس CODM90,000؛ B إيراد300,000 يشمل داخلي40,000 وربح50,000؛ كل القطاعات الأخرى إيراد50,000 خارجي وربح8,000. الإيراد الداخلي كله أُلغي100,000؛ مصروفات مركزية غير مخصصة30,000، وتسوية IFRS أخرى تزيد الربح2,000. المقياس قبل الضريبة والمتوقفة، لا فروق أخرى. أعد المصالحات فقط.",
            "en": "A gross revenue SAR500,000 incl intersegment60,000 and CODM profit90,000; B revenue300,000 incl internal40,000 and profit50,000; all other revenue50,000 external/profit8,000. All internal revenue100,000 eliminated; unallocated central costs30,000 and other IFRS adjustment increases profit2,000. Measures before tax/discontinued, no other differences. Reconcile only."
          },
          "calculation": [
            {
              "math": "500,000 + 300,000 = 800,000"
            },
            {
              "math": "800,000 + 50,000 − 100,000 = 750,000"
            },
            {
              "math": "90,000 + 50,000 = 140,000"
            },
            {
              "math": "140,000 + 8,000 − 30,000 + 2,000 = 120,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 8:27–28"
        },
        {
          "title": {
            "ar": "مصالحة الأصول والخصوم ومعلومات CODM",
            "en": "Asset/liability reconciliation and CODM fields"
          },
          "prompt": {
            "ar": "قطاعات تقريرّية A أصول300,000 ريال خصوم120,000، B أصول200,000 خصوم80,000. كل القطاعات الأخرى أصول40,000 خصوم20,000. أصول مركزية غير مخصصة70,000 وخصوم مركزية60,000؛ ذمم داخلية مثبتة في مقاييس القطاعات 25,000 طرفيها تُلغى بالكامل. تقدم الأصول والخصوم دوريًا إلى CODM، وإهلاك A=12,000 وB=8,000 ضمن مقياس الربح لكن غير مراجع منفصلًا. أعد المصالحات وأخبر هل يفصح عن الإهلاك.",
            "en": "Reportable A assets SAR300,000/liabilities120,000, B assets200,000/liabilities80,000. All other assets40,000/liabilities20,000. Unallocated central assets70,000/liabilities60,000; segment measures include internal balances25,000 both sides eliminated in full. Assets/liabilities regularly supplied to CODM; A/B depreciation12,000/8,000 included in reviewed P/L measure but not reviewed separately. Reconcile and decide depreciation disclosure."
          },
          "calculation": [
            {
              "math": "300,000 + 200,000 = 500,000"
            },
            {
              "math": "500,000 + 40,000 + 70,000 − 25,000 = 585,000"
            },
            {
              "math": "120,000 + 80,000 = 200,000"
            },
            {
              "math": "200,000 + 20,000 + 60,000 − 25,000 = 255,000"
            },
            {
              "math": "12,000 + 8,000 = 20,000; each disclosed"
            }
          ],
          "journals": [],
          "ref": "IFRS 8:23,28"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد المقياس الذي يراجعه CODM.",
          "en": "Identify CODM-reviewed measure."
        },
        {
          "ar": "صالح النتائج إلى القوائم وافصل عناصر المصالحة.",
          "en": "Reconcile to statements and separate material reconciling items."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المبالغ القطاعية وفق القياس المقدم إلى CODM وليس بالضرورة قياس IFRS الكامل، مع شرح الأسس والفروق ومصالحات للقوائم.",
          "en": "Segment amounts use CODM-reported measurement, not necessarily full IFRS basis, explaining bases/differences and reconciling to statements."
        },
        "trap": {
          "ar": "لا تجعل قياس القطاع مساويًا دائمًا لقياس IFRS أو تفترض أن كل عنصر يلزم تقديمه منفصلًا لـCODM قبل الإفصاح.",
          "en": "Do not assume segment measure equals IFRS or item must separately reach CODM for disclosure."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إيراد القطاعات التقريرّية",
              "en": "Reportable segment revenue"
            },
            {
              "ar": "إيراد المنشأة",
              "en": "Entity revenue"
            },
            {
              "ar": "ربح القطاعات التقريرّية",
              "en": "Reportable segment result"
            },
            {
              "ar": "ربح المنشأة قبل الضريبة والمتوقفة",
              "en": "Entity PBT before discontinued"
            }
          ],
          "why": {
            "ar": "ابدأ مجموع القطاعات التقريرّية ثم افصل كل القطاعات الأخرى والإلغاءات. في الربح افصل المركزية−30,000 وتسوية IFRS+2,000، لا تخفيها تحت بند مبهم. لا تكرر قيودها لأنها مصالحة.",
            "en": "Start reportable total, separately identify all other and eliminations. In profit distinguish central−30,000 and IFRS adjustment+2,000. Do not repost them: disclosure reconciliation."
          }
        },
        {
          "steps": [
            {
              "ar": "مجموع أصول تقريرّية",
              "en": "Reportable assets"
            },
            {
              "ar": "أصول المنشأة",
              "en": "Entity assets"
            },
            {
              "ar": "خصوم تقريرّية",
              "en": "Reportable liabilities"
            },
            {
              "ar": "خصوم المنشأة",
              "en": "Entity liabilities"
            },
            {
              "ar": "إهلاك تقريرّي",
              "en": "Reportable depreciation"
            }
          ],
          "why": {
            "ar": "اعرض الأصول والخصوم لأنها تقدم دوريًا، وصالح كل عنصر. الإهلاك يفصح لكل قطاع لأنه داخل مقياس الربح الذي يراجعه CODM رغم عدم مراجعته منفردًا؛ ليس مصروفًا جديدًا. لا قيد.",
            "en": "Disclose assets/liabilities regularly provided and reconcile. Disclose depreciation for each segment as included in CODM-reviewed profit measure even without separate review; not additional expense. No journal."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة واحسب العتبات أو المصالحة واشرح الإفصاح؛ IFRS8 لا يطلب قيدًا لمجرد التقرير القطاعي.",
        "en": "State rule, calculate thresholds/reconciliation and explain disclosures; IFRS8 does not require journal merely for segment reporting."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs8-comparatives",
      "title": {
        "ar": "استمرارية العرض وإعادة بيان المقارنة",
        "en": "Continuity and comparative restatement"
      },
      "summary": {
        "ar": "عند تبدل القطاعات التقريرّية، حافظ على المعلومات المقارنة وفق قواعد إعادة البيان؛ قد يبقى قطاع سابق ذا أهمية مستمرة رغم فشل عتبة السنة الحالية.",
        "en": "When reportable segments change, maintain comparative information under restatement rules; prior segment may remain of continuing significance despite current threshold failure."
      },
      "rules": [
        {
          "title": {
            "ar": "أهمية مستمرة",
            "en": "Continuing significance"
          },
          "detail": {
            "ar": "إذا اعتبر قطاعًا تقريرّيًا في الفترة السابقة ويرى الإدارة أنه مستمر الأهمية، يستمر التقرير منفردًا رغم عدم تحقيق العتبات الحالية.",
            "en": "If reportable in prior period and management judges continuing significance, report separately despite failing current thresholds."
          },
          "ref": "IFRS 8:17"
        },
        {
          "title": {
            "ar": "قطاع جديد تقريريًا",
            "en": "New reportable segment"
          },
          "detail": {
            "ar": "إذا أصبح قطاع تقريريًا لأول مرة بسبب العتبات، أعد بيان بيانات المقارنة لقطاع مستقل حتى لو لم يحقق الحد سابقًا، إلا إذا تعذر توفر المعلومات وكان إعدادها يستلزم تكلفة مفرطة.",
            "en": "If first identified reportable due to thresholds, restate prior comparative as separate even if previously failed tests, unless information unavailable and preparation cost excessive."
          },
          "ref": "IFRS 8:18"
        },
        {
          "title": {
            "ar": "تغيير الهيكل الداخلي",
            "en": "Internal reorganisation"
          },
          "detail": {
            "ar": "إذا تغير تكوين القطاعات بسبب إعادة تنظيم، أعد بيان معلومات الفترات السابقة بما فيها الفترات المرحلية المتصلة ما لم تتوفر الاستثناءات. إذا لم تعد، اعرض للسنة الحالية المعلومات بحسب الأساسين القديم والجديد ما لم يكن غير متاح ومكلفًا بإفراط؛ افصح عن ذلك.",
            "en": "Internal reorganisation changing segment composition requires restating prior information incl relevant interim periods unless exception. If not restated, report current information on old/new bases unless unavailable/excessively costly; disclose whether restated."
          },
          "ref": "IFRS 8:29–30"
        }
      ],
      "flow": [
        {
          "ar": "حدد القطاعات السابقة والجديدة ذات الأهمية.",
          "en": "Identify prior/new significant sectors."
        },
        {
          "ar": "افحص توافر معلومات مقارنة وتكلفة إعدادها.",
          "en": "Assess availability and cost of comparative data."
        },
        {
          "ar": "أعد البيان أو افصح عن التعذر والأساسين عند الانطباق.",
          "en": "Restate or disclose exception and dual bases where applicable."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "قطاع سابق مستمر الأهمية",
            "en": "Prior continuing significant segment"
          },
          "treatment": {
            "ar": "يبقى التقرير عنه.",
            "en": "Continues separate report."
          },
          "ref": "IFRS 8:17"
        },
        {
          "item": {
            "ar": "قطاع جديد يتجاوز الحدود",
            "en": "Newly threshold reportable segment"
          },
          "treatment": {
            "ar": "أعد بيان المقارنات إذا أمكن.",
            "en": "Restate comparative if feasible."
          },
          "ref": "IFRS 8:18"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "قطاع تجاوز الحد وإعادة تنظيم",
            "en": "New threshold and reorganisation"
          },
          "prompt": {
            "ar": "في السنة السابقة قطاع C إيراده50,000 ريال من إجمالي قطاعي600,000؛ لم يحقق أي حد آخر ولم يفصح منفردًا. هذا العام C إيراده90,000 من إجمالي700,000؛ البيانات السابقة التفصيلية متاحة. قطاع مستقل D كان تقريرّيًا سابقًا لكنه الآن7% فقط ولا يحقق بقية الاختبارات، وترى الإدارة أهمية مستمرة. اختبر العرض الحالي والمقارن.",
            "en": "Prior C revenue SAR50,000 of combined segment revenue600,000, met no other threshold/not separately reported. Current C90,000 of total700,000; prior detail available. Separate D was formerly reportable, now only7% and fails other tests, management judges continuing significance. Assess current/comparative disclosure."
          },
          "calculation": [
            {
              "math": "50,000 ÷ 600,000 ≈ 8.33%"
            },
            {
              "math": "90,000 ÷ 700,000 ≈ 12.86%"
            },
            {
              "math": "50,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 8:17–18"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد القطاعات السابقة والجديدة ذات الأهمية.",
          "en": "Identify prior/new significant sectors."
        },
        {
          "ar": "أعد البيان أو افصح عن التعذر والأساسين عند الانطباق.",
          "en": "Restate or disclose exception and dual bases where applicable."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "عند تبدل القطاعات التقريرّية، حافظ على المعلومات المقارنة وفق قواعد إعادة البيان؛ قد يبقى قطاع سابق ذا أهمية مستمرة رغم فشل عتبة السنة الحالية.",
          "en": "When reportable segments change, maintain comparative information under restatement rules; prior segment may remain of continuing significance despite current threshold failure."
        },
        "trap": {
          "ar": "لا تحذف قطاعًا مهمًا مستمرًا فور انخفاضه عن 10% ولا تهمل المقارنات.",
          "en": "Do not drop continuing significant segment just because below10% or omit comparative."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "نسبة C السابقة",
              "en": "Prior C"
            },
            {
              "ar": "نسبة C الحالية",
              "en": "Current C"
            },
            {
              "ar": "C المقارن المستقل",
              "en": "Separate C comparative"
            }
          ],
          "why": {
            "ar": "C يتجاوز الحد حاليًا، وأعد بيان المقارنة منفردة بقيمة50,000 لتوافر البيانات، ولا تغيّر الإيراد الكلي. D يبقى منفردًا للأهمية المستمرة حسب الوقائع رغم7%. إذا تغير الهيكل يطبق29–30. إفصاح فقط.",
            "en": "C crosses current threshold, restate prior separately at50,000 because data available without changing total revenue. D remains separate given continuing significance despite7%. Apply29–30 where structure changes. Disclosure only."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة واحسب العتبات أو المصالحة واشرح الإفصاح؛ IFRS8 لا يطلب قيدًا لمجرد التقرير القطاعي.",
        "en": "State rule, calculate thresholds/reconciliation and explain disclosures; IFRS8 does not require journal merely for segment reporting."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs8-entity-wide",
      "title": {
        "ar": "إفصاحات على مستوى المنشأة: المنتجات والجغرافيا",
        "en": "Entity-wide disclosures: products and geography"
      },
      "summary": {
        "ar": "حتى منشأة بقطاع تقريري واحد قد تحتاج إفصاحات المنتجات والخدمات والمناطق الجغرافية؛ ليست بديلًا عن القطاع الإداري.",
        "en": "Even one-reportable-segment entities may need product/service and geographic disclosures; not substitutes for management segments."
      },
      "rules": [
        {
          "title": {
            "ar": "المنتجات والخدمات",
            "en": "Products and services"
          },
          "detail": {
            "ar": "افصح عن الإيرادات الخارجية لكل منتج وخدمة أو مجموعة متشابهة، اعتمادًا على المعلومات المالية المستخدمة للقوائم؛ إذا المعلومات غير متاحة وتكلفة إعدادها مفرطة افصح عن ذلك.",
            "en": "Disclose external revenue for each product/service or similar group based on financial information used to produce statements; if unavailable and preparation cost excessive disclose that fact."
          },
          "ref": "IFRS 8:31–32"
        },
        {
          "title": {
            "ar": "الإيراد الجغرافي",
            "en": "Geographic revenue"
          },
          "detail": {
            "ar": "افصح عن إيراد العملاء الخارجيين في بلد الموطن وإجمالي البلدان الأجنبية، ولكل بلد أجنبي جوهري منفصلًا؛ اذكر أساس إسناد الإيراد إلى البلدان، ومصدر القياس من القوائم.",
            "en": "Disclose external revenue in domicile and total foreign countries, separate material foreign countries; disclose basis of attribution, using financial-statement information."
          },
          "ref": "IFRS 8:33(a)"
        },
        {
          "title": {
            "ar": "الأصول الجغرافية",
            "en": "Geographic assets"
          },
          "detail": {
            "ar": "أصول غير متداولة محلية وخارجية (والبلدان الأجنبية الجوهرية منفصلة) باستبعاد الأدوات المالية وأصول الضرائب المؤجلة وأصول منافع ما بعد الخدمة والحقوق الناشئة عن عقود التأمين. استثناء عدم التوفر والتكلفة المفرطة مع الإفصاح.",
            "en": "Non-current assets domestic and foreign (material foreign countries separately), excluding financial instruments, deferred tax assets, post-employment benefit assets and rights under insurance contracts. Unavailable/excessive-cost exception with disclosure."
          },
          "ref": "IFRS 8:33(b)"
        }
      ],
      "flow": [
        {
          "ar": "اجمع الإيراد الخارجي حسب منتجات وخدمات.",
          "en": "Aggregate external revenue by product/service."
        },
        {
          "ar": "حدّد الموطن والخارج والبلد الجوهري وأساس الإسناد.",
          "en": "Identify domicile/foreign/material country and attribution basis."
        },
        {
          "ar": "استبعد الفئات غير المؤهلة من الأصول الجغرافية.",
          "en": "Exclude ineligible categories from geographic assets."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "بلد موطن",
            "en": "Domicile"
          },
          "treatment": {
            "ar": "إيراد وأصول مؤهلة منفصلة.",
            "en": "Separate revenue/eligible assets."
          },
          "ref": "IFRS 8:33"
        },
        {
          "item": {
            "ar": "بلد أجنبي جوهري",
            "en": "Material foreign country"
          },
          "treatment": {
            "ar": "إفصاح مستقل.",
            "en": "Separate disclosure."
          },
          "ref": "IFRS 8:33"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إفصاحات منتجات وبلدان لقطاع واحد",
            "en": "Product/country disclosures with one segment"
          },
          "prompt": {
            "ar": "منشأة بقطاع واحد؛ إيراد خارجي منتجات500,000 ريال وخدمات300,000. بحسب موقع العميل: بلد الموطن460,000، بلد X أجنبي جوهري260,000، بلدان أجنبية أخرى80,000 غير جوهرية منفردة. أصول غير متداولة: محلي معدات250,000، X معدات130,000، أخرى معدات20,000؛ محلي أصل ضريبة مؤجلة15,000، X أداة مالية40,000، أخرى أصل منافع10,000. المعلومات متاحة. اعرض الإفصاحات المطلوبة.",
            "en": "One reportable segment; external product revenue SAR500,000/service300,000. Customer location: domicile460,000, material foreign X260,000, other foreign countries80,000 immaterial individually. Non-current assets: domestic PPE250,000, X PPE130,000, other PPE20,000; domestic DTA15,000, X financial instrument40,000, other employee-benefit asset10,000. Data available. Draft required disclosures."
          },
          "calculation": [
            {
              "math": "500,000 + 300,000 = 800,000"
            },
            {
              "math": "260,000 + 80,000 = 340,000"
            },
            {
              "math": "460,000 + 340,000 = 800,000"
            },
            {
              "math": "130,000 + 20,000 = 150,000"
            },
            {
              "math": "250,000 + 150,000 = 400,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 8:31–33"
        }
      ],
      "takeaways": [
        {
          "ar": "اجمع الإيراد الخارجي حسب منتجات وخدمات.",
          "en": "Aggregate external revenue by product/service."
        },
        {
          "ar": "استبعد الفئات غير المؤهلة من الأصول الجغرافية.",
          "en": "Exclude ineligible categories from geographic assets."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "حتى منشأة بقطاع تقريري واحد قد تحتاج إفصاحات المنتجات والخدمات والمناطق الجغرافية؛ ليست بديلًا عن القطاع الإداري.",
          "en": "Even one-reportable-segment entities may need product/service and geographic disclosures; not substitutes for management segments."
        },
        "trap": {
          "ar": "لا تخلط تحديد القطاع الجغرافي الإداري مع الإفصاح الجغرافي على مستوى المنشأة.",
          "en": "Do not confuse management geographic segment definition with entity-wide geographic disclosure."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إجمالي الإيراد الخارجي",
              "en": "Total external revenue"
            },
            {
              "ar": "الإيراد الأجنبي",
              "en": "Foreign external revenue"
            },
            {
              "ar": "التحقق الجغرافي",
              "en": "Geographic check"
            },
            {
              "ar": "الأصول الجغرافية الأجنبية المؤهلة",
              "en": "Eligible foreign non-current assets"
            },
            {
              "ar": "إجمالي الأصول الجغرافية المؤهلة",
              "en": "Total eligible geographic assets"
            }
          ],
          "why": {
            "ar": "افصح المنتجات500/الخدمات300 ألف، والموطن460 ألف، الخارج340 ألف منه X260 ألف مستقل، واذكر أسلوب موقع العميل. الأصول: موطن250 ألف، خارج150 ألف منه X130 ألف؛ استبعد15+40+10 ألف لأنها فئات مستثناة. بلد X جوهري للإيراد والأصول وفق المثال؛ حتى قطاع واحد يفصح.",
            "en": "Disclose products500/services300k; domicile460k, foreign340k incl X260k separately, state customer-location basis. Assets domicile250k/foreign150k incl material X130k; exclude15+40+10k categories. X material for both on facts; one segment still discloses."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة واحسب العتبات أو المصالحة واشرح الإفصاح؛ IFRS8 لا يطلب قيدًا لمجرد التقرير القطاعي.",
        "en": "State rule, calculate thresholds/reconciliation and explain disclosures; IFRS8 does not require journal merely for segment reporting."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs8-major-customers",
      "title": {
        "ar": "الاعتماد على العملاء الرئيسيين",
        "en": "Major customer dependence"
      },
      "summary": {
        "ar": "إذا بلغت الإيرادات الخارجية من عميل خارجي واحد 10% أو أكثر من إيراد المنشأة، افصح عن الاعتماد دون وجوب ذكر اسم العميل.",
        "en": "When single external customer revenue is at least 10% of entity revenue, disclose reliance without mandatory customer name."
      },
      "rules": [
        {
          "title": {
            "ar": "العتبة",
            "en": "Threshold"
          },
          "detail": {
            "ar": "حدد إيراد العميل الخارجي الواحد بالمقارنة مع إجمالي إيراد المنشأة (لا الإيراد الداخلي ولا إيراد قطاع فقط). أفصح عن حقيقة الاعتماد وإجمالي إيراد كل عميل مؤهل وهوية القطاع/القطاعات التي تبلّغ الإيراد.",
            "en": "Compare single external customer revenue to total entity revenue (not internal or one segment revenue). Disclose fact, total revenue from each qualifying customer and identity of reporting segment(s)."
          },
          "ref": "IFRS 8:34"
        },
        {
          "title": {
            "ar": "العملاء المرتبطون",
            "en": "Common control and government"
          },
          "detail": {
            "ar": "مجموعة كيانات يعرف أنها تحت سيطرة مشتركة تعامل عميلًا واحدًا. عند كيانات حكومية، استخدم الحكم هل حكومة وكيانات تسيطر عليها تعد عميلًا واحدًا، وراع درجة التكامل الاقتصادي بينها.",
            "en": "Known group of entities under common control treated as single customer. For government-controlled entities, judge whether government and controlled entities are single customer, considering extent of economic integration."
          },
          "ref": "IFRS 8:34"
        },
        {
          "title": {
            "ar": "حدود الإفصاح",
            "en": "Disclosure limits"
          },
          "detail": {
            "ar": "لا يلزم ذكر اسم العميل أو مبلغ الإيراد الذي يبلّغه كل قطاع لذلك العميل؛ المطلوب الإجمالي والقطاع/القطاعات، مع الإفصاحات الجوهرية الأخرى وفق المعايير المناسبة.",
            "en": "No requirement to name customer or amount each relevant segment reports for that customer; total and segments required, alongside other material IFRS disclosures."
          },
          "ref": "IFRS 8:34"
        }
      ],
      "flow": [
        {
          "ar": "حدد العملاء تحت سيطرة مشتركة.",
          "en": "Identify customers under common control."
        },
        {
          "ar": "قارن الإيراد الخارجي لكل عميل بإجمالي المنشأة.",
          "en": "Compare each external customer to entity revenue."
        },
        {
          "ar": "افصح عن إجمالي المؤهلين والقطاعات دون اشتراط الاسم.",
          "en": "Disclose qualifying totals and segments without mandatory names."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "عميل مشترك السيطرة",
            "en": "Common-control customer group"
          },
          "treatment": {
            "ar": "اجمع كمصدر واحد.",
            "en": "Combine as one."
          },
          "ref": "IFRS 8:34"
        },
        {
          "item": {
            "ar": "عميل يبلغ10% بالضبط",
            "en": "Customer exactly10%"
          },
          "treatment": {
            "ar": "يحقق الحد.",
            "en": "Meets threshold."
          },
          "ref": "IFRS 8:34"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "عملاء متعددون تحت سيطرة مشتركة",
            "en": "Customers under common control"
          },
          "prompt": {
            "ar": "الإيراد الخارجي الإجمالي للمنشأة1,000,000 ريال. عميلان A1 وA2 معروف أنهما تحت سيطرة مشتركة، A1 يحقق70,000 في قطاع تصنيع وA2 يحقق50,000 في قطاع خدمات. عميل B مستقل يحقق100,000 (قطاع تصنيع)، وC مستقل90,000 (قطاع خدمات). حدد من يحقق العتبة والإفصاح.",
            "en": "Entity total external revenue SAR1,000,000. A1/A2 known under common control: A1 generates70,000 in manufacturing, A2 generates50,000 in services. Independent B100,000 (manufacturing), independent C90,000 (services). Determine qualifying customers and disclosure."
          },
          "calculation": [
            {
              "math": "1,000,000 × 10% = 100,000"
            },
            {
              "math": "70,000 + 50,000 = 120,000 (12%)"
            },
            {
              "math": "100,000 (10%)"
            },
            {
              "math": "90,000 (9%)"
            }
          ],
          "journals": [],
          "ref": "IFRS 8:34"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد العملاء تحت سيطرة مشتركة.",
          "en": "Identify customers under common control."
        },
        {
          "ar": "افصح عن إجمالي المؤهلين والقطاعات دون اشتراط الاسم.",
          "en": "Disclose qualifying totals and segments without mandatory names."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "إذا بلغت الإيرادات الخارجية من عميل خارجي واحد 10% أو أكثر من إيراد المنشأة، افصح عن الاعتماد دون وجوب ذكر اسم العميل.",
          "en": "When single external customer revenue is at least 10% of entity revenue, disclose reliance without mandatory customer name."
        },
        "trap": {
          "ar": "لا تختبر كل شركة خاضعة لسيطرة مشتركة منفردة أو تجعل حد10% على إيراد قطاع فقط.",
          "en": "Do not separately test common-control entities or use a segment-only 10% denominator."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "حد الإفصاح",
              "en": "Threshold"
            },
            {
              "ar": "إجمالي العميل المشترك",
              "en": "Common-control customer"
            },
            {
              "ar": "B",
              "en": "B"
            },
            {
              "ar": "C",
              "en": "C"
            }
          ],
          "why": {
            "ar": "A1+A2 عميل واحد 120,000 في التصنيع والخدمات، وB يبلغ الحد 100,000 في التصنيع؛ افصح عن الاعتماد والإجمالي والقطاعات. C لا يبلغ الحد. لا يلزم تسمية العملاء أو تقسيم مبلغ A حسب كل قطاع، رغم بيان القطاعين.",
            "en": "A1+A2 one customer120,000 in manufacturing/services; B meets100,000 in manufacturing. Disclose reliance, total and segments. C below threshold. Names not required nor split A amount by sector, though identify both sectors."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة واحسب العتبات أو المصالحة واشرح الإفصاح؛ IFRS8 لا يطلب قيدًا لمجرد التقرير القطاعي.",
        "en": "State rule, calculate thresholds/reconciliation and explain disclosures; IFRS8 does not require journal merely for segment reporting."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
