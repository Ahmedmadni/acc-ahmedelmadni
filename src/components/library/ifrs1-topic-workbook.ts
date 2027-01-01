import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual supplementary IFRS 1 workbook. IFRS 1 is not a standalone standard in the ACCA DipIFR Dec2026–Jun2027 examinable documents list. References: issued IFRS 1 and cited underlying standards; no exam models imported. */
export const ifrs1Topics = [
  {
    "sheet": {
      "id": "ifrs1-scope-transition",
      "title": {
        "ar": "النطاق وتاريخ التحول",
        "en": "Scope and transition date"
      },
      "summary": {
        "ar": "IFRS 1 ينظم أول قوائم سنوية تمتثل صراحة ودون تحفظ للمعايير الدولية؛ مراجعة تكميلية لا معيار امتحاني مستقل في DipIFR يونيو 2027.",
        "en": "IFRS 1 governs the first annual financial statements with explicit and unreserved IFRS compliance; supplementary study, not a standalone June 2027 DipIFR examination standard."
      },
      "rules": [
        {
          "title": {
            "ar": "أول تطبيق",
            "en": "First adoption"
          },
          "detail": {
            "ar": "يُنظر إلى التصريح الكامل في القوائم السنوية السابقة، لا مجرد استخدام بعض المعايير أو إعداد تقارير داخلية.",
            "en": "Assess full compliance in prior annual statements, not use of selected standards or internal reporting."
          },
          "ref": "IFRS 1:2–4"
        },
        {
          "title": {
            "ar": "تاريخ التحول",
            "en": "Transition date"
          },
          "detail": {
            "ar": "بداية أقدم فترة مقارنة كاملة وفق IFRS في أول قوائم دولية.",
            "en": "Beginning of the earliest full IFRS comparative period in the first IFRS statements."
          },
          "ref": "IFRS 1 Appendix A"
        },
        {
          "title": {
            "ar": "تطبيق متكرر",
            "en": "Repeated application"
          },
          "detail": {
            "ar": "من سبق أن طبق IFRS ثم توقف يخضع للخيار المحدد بين IFRS1 والتطبيق بأثر رجعي وفق IAS8 كما لو لم يتوقف، مع الإفصاحات اللازمة.",
            "en": "A previous IFRS adopter that ceased compliance follows the specified choice between IFRS 1 and retrospective IAS 8 application as if compliance never ceased, with required disclosures."
          },
          "ref": "IFRS 1:4A–4B,23A–23B"
        }
      ],
      "flow": [
        {
          "ar": "افحص القوائم السابقة",
          "en": "Check previous statements"
        },
        {
          "ar": "حدد المقارنات الكاملة",
          "en": "Identify full comparatives"
        },
        {
          "ar": "ثبت تاريخ التحول",
          "en": "Fix transition date"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "حزمة داخلية",
            "en": "Internal reporting package"
          },
          "treatment": {
            "ar": "لا تجعلها أول قوائم IFRS السنوية.",
            "en": "Does not constitute first annual IFRS statements."
          },
          "ref": "IFRS 1:3"
        },
        {
          "item": {
            "ar": "تغيير سياسة بعد أول تطبيق",
            "en": "Subsequent policy change"
          },
          "treatment": {
            "ar": "عادة IAS8 لا إعادة IFRS1.",
            "en": "Normally IAS 8, not a fresh IFRS 1 adoption."
          },
          "ref": "IFRS 1:5"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تحديد التاريخ",
            "en": "Date determination"
          },
          "prompt": {
            "ar": "شركة أصدرت حتى 2026 قوائم محلية دون تصريح كامل، وستختم أول قوائم IFRS في 31 ديسمبر 2027 بمقارنة كاملة لسنة 2026. حدد التواريخ. لا أرصدة مطلوبة.",
            "en": "Entity issued local statements through 2026 without full compliance and will issue first IFRS statements at 31 Dec 2027 with a full 2026 comparative. Identify dates. No balances requested."
          },
          "calculation": [
            {
              "math": "1 Jan 2026"
            },
            {
              "math": "31 Dec 2026"
            },
            {
              "math": "31 Dec 2027"
            }
          ],
          "journals": [],
          "ref": "IFRS 1 Appendix A; 6,21"
        }
      ],
      "takeaways": [
        {
          "ar": "التاريخ ليس نهاية التقرير الأول",
          "en": "Transition is not the first reporting date"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التحول يشمل سنة المقارنة قبل سنة التقرير الأول.",
          "en": "Conversion includes the comparative year before the first reporting year."
        },
        "trap": {
          "ar": "لا تبدأ في 2027 إذا كانت مقارنة 2026 كاملة.",
          "en": "Do not start in 2027 with a full 2026 comparative."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "بداية المقارنة",
              "en": "Start of comparative"
            },
            {
              "ar": "نهاية المقارنة",
              "en": "Comparative end"
            },
            {
              "ar": "أول نهاية تقرير",
              "en": "First IFRS reporting date"
            }
          ],
          "why": {
            "ar": "لا قيد؛ تحديد تاريخ التحول يحدد بداية تسويات الأرصدة.",
            "en": "No entry; transition date anchors opening adjustments."
          }
        }
      ],
      "exam": {
        "ar": "حدد التصريح السابق ثم ارسم خطاً زمنياً.",
        "en": "Check prior compliance then draw a timeline."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs1-opening-sfp",
      "title": {
        "ar": "قائمة المركز المالي الافتتاحية",
        "en": "Opening IFRS financial position"
      },
      "summary": {
        "ar": "اعترف بما يلزم، وألغ ما لا يجوز، وأعد التصنيف والقياس وفق المعايير مع الاستثناءات المحددة.",
        "en": "Recognise required items, remove prohibited ones, reclassify and measure under IFRS subject to specified limitations."
      },
      "rules": [
        {
          "title": {
            "ar": "الاعتراف",
            "en": "Recognition"
          },
          "detail": {
            "ar": "أدرج الأصول والالتزامات التي تتطلبها المعايير واستبعد البنود التي لا تستوفي شروطها.",
            "en": "Include required assets and liabilities and exclude those that fail recognition."
          },
          "ref": "IFRS 1:10"
        },
        {
          "title": {
            "ar": "القياس",
            "en": "Measurement"
          },
          "detail": {
            "ar": "طبق متطلبات القياس في أول تاريخ تقرير على الأرصدة الافتتاحية إلا الاستثناءات أو الإعفاءات.",
            "en": "Apply measurement rules effective at first reporting date to opening balances except relevant exceptions and exemptions."
          },
          "ref": "IFRS 1:7,10"
        },
        {
          "title": {
            "ar": "حقوق الملكية",
            "en": "Equity"
          },
          "detail": {
            "ar": "تسويات الأحداث السابقة للتحول تسجل عادة في الأرباح المبقاة أو بند ملكية آخر مناسب عند التحول.",
            "en": "Pre-transition adjustments generally go to retained earnings or another appropriate equity category at transition."
          },
          "ref": "IFRS 1:11"
        }
      ],
      "flow": [
        {
          "ar": "قارن كل رصيد",
          "en": "Compare each balance"
        },
        {
          "ar": "احسب فرق التحول",
          "en": "Calculate transition difference"
        },
        {
          "ar": "حدد الملكية والضريبة",
          "en": "Identify equity and tax"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تكلفة بحث مرسملة",
            "en": "Capitalised research cost"
          },
          "treatment": {
            "ar": "استبعد إذا لم تستوف تعريف وشروط الأصل.",
            "en": "Remove if it fails asset recognition."
          },
          "ref": "IAS 38:54; IFRS 1:10"
        },
        {
          "item": {
            "ar": "التزام غير مسجل",
            "en": "Unrecognised obligation"
          },
          "treatment": {
            "ar": "اعترف إذا توافرت شروط المعيار المعني.",
            "en": "Recognise when relevant standard criteria hold."
          },
          "ref": "IAS 37:14; IFRS 1:10"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "شطب بحث وإثبات مخصص",
            "en": "Remove research and recognise provision"
          },
          "prompt": {
            "ar": "أرصدة سابقة عند التحول: بحث مرسمل 30,000 لا يستوفي IAS38، التزام قانوني سابق واجب الاعتراف بمخصص 18,000 غير مسجل. افترض عدم آثار ضريبية. احسب تسويات التحول.",
            "en": "Previous balances at transition: capitalised research 30,000 fails IAS 38; existing legal obligation requires an unrecorded provision of 18,000. Assume no tax effects. Calculate transition adjustments."
          },
          "calculation": [
            {
              "math": "−30,000"
            },
            {
              "math": "−18,000"
            },
            {
              "math": "−30,000 − 18,000 = −48,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "تسوية افتتاحية: أرباح مبقاة",
                "en": "Opening adjustment: retained earnings"
              },
              "debit": 48000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل بحث",
                "en": "Research asset"
              },
              "debit": 0,
              "credit": 30000
            },
            {
              "account": {
                "ar": "مخصص",
                "en": "Provision"
              },
              "debit": 0,
              "credit": 18000
            }
          ],
          "ref": "IFRS 1:10–11"
        },
        {
          "title": {
            "ar": "إعادة تصنيف فقط",
            "en": "Reclassification only"
          },
          "prompt": {
            "ar": "عقار مؤجر للغير يستوفي IAS40، يظهر ضمن PPE بقيمة 210,000؛ تتبنى المنشأة نموذج تكلفة IAS40 ولا فرق قياس أو ضريبة عند التحول. احسب التغيير.",
            "en": "Property let to others qualifies under IAS 40 and is shown as PPE at 210,000; IAS 40 cost model selected, no measurement or tax difference at transition. Calculate adjustment."
          },
          "calculation": [
            {
              "math": "PPE −210,000; IP +210,000"
            },
            {
              "math": "0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "عقار استثماري",
                "en": "Investment property"
              },
              "debit": 210000,
              "credit": 0
            },
            {
              "account": {
                "ar": "ممتلكات وآلات ومعدات",
                "en": "Property, plant and equipment"
              },
              "debit": 0,
              "credit": 210000
            }
          ],
          "ref": "IFRS 1:10(c); IAS 40"
        }
      ],
      "takeaways": [
        {
          "ar": "افصل الاعتراف والتصنيف والقياس",
          "en": "Separate recognition, classification and measurement"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تبدأ المقارنات من قاعدة متوافقة.",
          "en": "Comparatives start from a compliant opening base."
        },
        "trap": {
          "ar": "لا تمرر كل تعديل افتتاحي في الربح الجاري.",
          "en": "Do not route every opening adjustment through current profit."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "شطب البحث",
              "en": "Research derecognition"
            },
            {
              "ar": "إثبات الالتزام",
              "en": "Provision recognition"
            },
            {
              "ar": "أثر الأرباح المبقاة",
              "en": "Retained earnings impact"
            }
          ],
          "why": {
            "ar": "الأحداث سبقت التحول لذلك لا تحمل مصروفات الفترة الأولى مرة أخرى.",
            "en": "Events preceded transition, so do not charge first-period expenses again."
          }
        },
        {
          "steps": [
            {
              "ar": "نقل التصنيف",
              "en": "Reclassification"
            },
            {
              "ar": "أثر الملكية",
              "en": "Equity impact"
            }
          ],
          "why": {
            "ar": "التصنيف يتغير لا إجمالي الأصول؛ نموذج القياس لا يستلزم فرقاً هنا.",
            "en": "Classification changes, not total assets; no measurement difference under the facts."
          }
        }
      ],
      "exam": {
        "ar": "أظهر الرصيد القديم والجديد وفرق الملكية.",
        "en": "Show old/new balances and equity difference."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs1-consistent-policies",
      "title": {
        "ar": "السياسات الموحدة عبر الفترات",
        "en": "Consistent accounting policies"
      },
      "summary": {
        "ar": "استخدم السياسات نفسها في الافتتاح وكل الفترات المعروضة وفق المعايير النافذة في نهاية أول فترة تقرير، مع قواعد IFRS1 الخاصة.",
        "en": "Use consistent policies at opening and throughout presented periods under standards effective at first reporting end, subject to IFRS 1 rules."
      },
      "rules": [
        {
          "title": {
            "ar": "التاريخ المرجعي",
            "en": "Reference date"
          },
          "detail": {
            "ar": "لا تجمع طبعات مختلفة لكل سنة؛ يجوز التطبيق المبكر عند سماح المعيار بذلك.",
            "en": "Do not mix editions by year; early adoption is possible when permitted."
          },
          "ref": "IFRS 1:7–8"
        },
        {
          "title": {
            "ar": "الانتقال",
            "en": "Transition"
          },
          "detail": {
            "ar": "الأحكام الانتقالية للمعايير الأخرى الموجهة للمطبقين الحاليين لا تطبق تلقائياً على المتبني لأول مرة.",
            "en": "Other standards' transition provisions intended for existing IFRS users do not automatically apply to first-time adopters."
          },
          "ref": "IFRS 1:9"
        },
        {
          "title": {
            "ar": "الضريبة",
            "en": "Tax"
          },
          "detail": {
            "ar": "اعكس أثر القياس الافتتاحي على أساس الضريبة وفق IAS12.",
            "en": "Reflect tax effects of opening measurements using IAS 12."
          },
          "ref": "IFRS 1:10; IAS 12"
        }
      ],
      "flow": [
        {
          "ar": "اختر السياسات بتاريخ التقرير",
          "en": "Choose policies at reporting date"
        },
        {
          "ar": "طبقها على الافتتاح والمقارنة",
          "en": "Apply at opening and comparative"
        },
        {
          "ar": "افحص الضريبة",
          "en": "Check tax"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "سياسة مخزون LIFO",
            "en": "LIFO inventory policy"
          },
          "treatment": {
            "ar": "غير مسموحة وفق IAS2؛ طبّق طريقة مؤهلة باستمرار.",
            "en": "Prohibited by IAS 2; use an eligible method consistently."
          },
          "ref": "IAS 2:25"
        },
        {
          "item": {
            "ar": "فرق ضريبي مؤقت",
            "en": "Temporary tax difference"
          },
          "treatment": {
            "ar": "قيّم الضريبة المؤجلة وفق شروط IAS12.",
            "en": "Assess deferred tax under IAS 12."
          },
          "ref": "IAS 12:15,24"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تكلفة مخزون وضريبة",
            "en": "Inventory cost and tax"
          },
          "prompt": {
            "ar": "مخزون انتقالي بنظام سابق 90,000؛ تطبيق المتوسط المرجح المناسب وفق IAS2 ينتج 110,000. الأساس الضريبي يبقى 90,000، معدل 25% نافذ، لا استثناء اعتراف. احسب تعديل الافتتاح.",
            "en": "Transition inventory under previous policy 90,000; appropriate IAS 2 weighted average produces 110,000. Tax base remains 90,000, enacted rate 25%, no recognition exception. Calculate opening adjustment."
          },
          "calculation": [
            {
              "math": "110,000 − 90,000 = 20,000"
            },
            {
              "math": "20,000 × 25% = 5,000"
            },
            {
              "math": "20,000 − 5,000 = 15,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مخزون",
                "en": "Inventory"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام ضريبة مؤجلة",
                "en": "Deferred tax liability"
              },
              "debit": 0,
              "credit": 5000
            },
            {
              "account": {
                "ar": "أرباح مبقاة افتتاحية",
                "en": "Opening retained earnings"
              },
              "debit": 0,
              "credit": 15000
            }
          ],
          "ref": "IFRS 1:7–11; IAS 12:15"
        }
      ],
      "takeaways": [
        {
          "ar": "احسب الضريبة قبل صافي الملكية",
          "en": "Calculate tax before net equity"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اتساق السياسات يجعل المقارنة مفيدة.",
          "en": "Consistent policies support comparability."
        },
        "trap": {
          "ar": "لا تحتفظ بطريقة سابقة غير مسموحة لمجرد المقارنة.",
          "en": "Do not retain an impermissible former policy for comparatives."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "فرق الأصل",
              "en": "Asset increase"
            },
            {
              "ar": "ضريبة مؤجلة",
              "en": "Deferred tax"
            },
            {
              "ar": "صافي الملكية",
              "en": "Net equity"
            }
          ],
          "why": {
            "ar": "الفرق الخاضع للضريبة ينشأ من اختلاف قيمة المخزون وأساسه الضريبي.",
            "en": "Taxable temporary difference arises from inventory carrying value versus tax base."
          }
        }
      ],
      "exam": {
        "ar": "حدد السياسة والفرق والضريبة وصافي التسوية.",
        "en": "Identify policy, difference, tax and net adjustment."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs1-mandatory-exceptions",
      "title": {
        "ar": "الاستثناءات الإلزامية",
        "en": "Mandatory exceptions"
      },
      "summary": {
        "ar": "لا يجوز تطبيق الأثر الرجعي بلا حدود؛ الاستثناءات تحمي من استخدام الإدراك اللاحق وتطبق متطلبات خاصة.",
        "en": "Retrospection is not unlimited; mandatory exceptions avoid hindsight and impose specified treatments."
      },
      "rules": [
        {
          "title": {
            "ar": "التقديرات",
            "en": "Estimates"
          },
          "detail": {
            "ar": "حافظ على تقدير تاريخ التحول المتسق مع المعايير السابقة بعد تعديل اختلاف السياسات، ما لم يوجد دليل موضوعي على خطأ.",
            "en": "Retain the previous estimate at transition, adjusted for policy differences, unless objective evidence of error exists."
          },
          "ref": "IFRS 1:14–17"
        },
        {
          "title": {
            "ar": "إلغاء الإثبات",
            "en": "Derecognition"
          },
          "detail": {
            "ar": "طبق قواعد IFRS9 مستقبلاً من التحول وفق B2، مع إمكانية رجوع محددة إذا كانت المعلومات المطلوبة متاحة وقت المعاملة الأصلية.",
            "en": "Apply IFRS 9 derecognition prospectively from transition under B2, with limited retrospective option if required information was obtained at original transaction date."
          },
          "ref": "IFRS 1:B2–B3"
        },
        {
          "title": {
            "ar": "التحوط",
            "en": "Hedge accounting"
          },
          "detail": {
            "ar": "لا تعين علاقة تحوط بأثر رجعي؛ طبق شروط الملاءمة ومعالجة الأدوات والاحتياطي عند التحول.",
            "en": "No retrospective hedge designation; apply eligibility and transition treatment for instruments and reserves."
          },
          "ref": "IFRS 1:B4–B6"
        }
      ],
      "flow": [
        {
          "ar": "حدد نوع الاستثناء",
          "en": "Identify exception type"
        },
        {
          "ar": "افصل الظروف التاريخية واللاحقة",
          "en": "Separate historical and later circumstances"
        },
        {
          "ar": "نفذ القاعدة الخاصة",
          "en": "Apply specific rule"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تقدير لاحق",
            "en": "Later estimate"
          },
          "treatment": {
            "ar": "ليس دليلاً بذاته على خطأ سابق.",
            "en": "Not by itself evidence of a prior error."
          },
          "ref": "IFRS 1:14–15"
        },
        {
          "item": {
            "ar": "تحوط غير مؤهل",
            "en": "Non-qualifying hedge"
          },
          "treatment": {
            "ar": "لا تنشئ تعييناً رجعياً لتجميل النتائج.",
            "en": "Do not create a retrospective designation to improve results."
          },
          "ref": "IFRS 1:B6"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تقدير دون إدراك لاحق",
            "en": "Estimate without hindsight"
          },
          "prompt": {
            "ar": "مخصص سابق عند التحول 70,000 مبني على معلومات متاحة حينها ومتسق مع IAS37. بعد التحول ظهر حدث جديد جعل أفضل تقدير 92,000. لا دليل خطأ سابق ولا ضريبة. احسب أثر الافتتاح والفترة اللاحقة.",
            "en": "Previous provision at transition 70,000 based on then-available information and consistent with IAS 37. A new event after transition changes best estimate to 92,000. No prior error or tax. Calculate opening and subsequent impacts."
          },
          "calculation": [
            {
              "math": "0"
            },
            {
              "math": "92,000 − 70,000 = 22,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف الفترة اللاحقة",
                "en": "Subsequent-period expense"
              },
              "debit": 22000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص",
                "en": "Provision"
              },
              "debit": 0,
              "credit": 22000
            }
          ],
          "ref": "IFRS 1:14–17; IAS 37:59"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تستخدم المستقبل لتحسين تقدير الماضي",
          "en": "Do not use hindsight to improve past estimates"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تمنع الاستثناءات إعادة كتابة التاريخ.",
          "en": "Exceptions prevent rewriting history."
        },
        "trap": {
          "ar": "لا تعامل الاستثناء الإلزامي كإعفاء اختياري.",
          "en": "Do not treat mandatory exceptions as elective relief."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "تعديل التحول",
              "en": "Transition adjustment"
            },
            {
              "ar": "زيادة الفترة اللاحقة",
              "en": "Subsequent increase"
            }
          ],
          "why": {
            "ar": "القيد في الفترة اللاحقة لا الافتتاح؛ الحدث الجديد ليس معلومة عن ظرف قديم.",
            "en": "Entry in subsequent period, not opening; new event is not information about an old condition."
          }
        }
      ],
      "exam": {
        "ar": "اذكر زمن الدليل ثم حدد فترة التسوية.",
        "en": "State when evidence arose before allocating adjustment."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs1-deemed-cost",
      "title": {
        "ar": "التكلفة المفترضة",
        "en": "Deemed cost"
      },
      "summary": {
        "ar": "يجوز انتخاب قيم معينة بديلاً عن التكلفة التاريخية وفق شروط الإعفاء؛ لا يفرض ذلك نموذج إعادة التقييم لاحقاً.",
        "en": "Eligible amounts may be elected as substitutes for historical cost; this does not force subsequent revaluation."
      },
      "rules": [
        {
          "title": {
            "ar": "القيمة العادلة",
            "en": "Fair value"
          },
          "detail": {
            "ar": "يجوز استخدام القيمة العادلة لبند PPE في تاريخ التحول كتكلفة مفترضة.",
            "en": "Fair value of an item of PPE at transition may be used as deemed cost."
          },
          "ref": "IFRS 1:D5"
        },
        {
          "title": {
            "ar": "إعادة التقييم السابقة",
            "en": "Previous revaluation"
          },
          "detail": {
            "ar": "قد تؤهل قيمة إعادة تقييم سابقة إذا قاربت القيمة العادلة أو التكلفة المعدلة بمؤشر مناسب في تاريخها.",
            "en": "A previous revaluation may qualify if broadly comparable at that date to fair value or appropriately indexed cost."
          },
          "ref": "IFRS 1:D6"
        },
        {
          "title": {
            "ar": "أصول أخرى",
            "en": "Other assets"
          },
          "detail": {
            "ar": "الإعفاء يمتد بشروط محددة لعقار استثماري بنموذج التكلفة وبعض الأصول غير الملموسة المستوفية IAS38 وأصل حق الاستخدام.",
            "en": "Relief extends under specified conditions to cost-model investment property, qualifying IAS 38 intangibles and right-of-use assets."
          },
          "ref": "IFRS 1:D7"
        }
      ],
      "flow": [
        {
          "ar": "تحقق من أهلية الأصل والقيمة",
          "en": "Check asset and measurement eligibility"
        },
        {
          "ar": "احسب فرق التكلفة",
          "en": "Calculate deemed-cost difference"
        },
        {
          "ar": "ابدأ الإهلاك اللاحق",
          "en": "Start subsequent depreciation"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "انتخاب أصل منفرد",
            "en": "Item election"
          },
          "treatment": {
            "ar": "يمكن استخدام الإعفاء لبند PPE مؤهل؛ لا يلزم إعادة تقييم كل الفئة لاحقاً.",
            "en": "May elect for an eligible PPE item; no subsequent requirement to revalue whole class from this alone."
          },
          "ref": "IFRS 1:D5"
        },
        {
          "item": {
            "ar": "إهلاك لاحق",
            "en": "Subsequent depreciation"
          },
          "treatment": {
            "ar": "يستند للتكلفة المفترضة والعمر المتبقي والقيمة المتبقية.",
            "en": "Based on deemed cost, remaining useful life and residual value."
          },
          "ref": "IAS 16:50"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "آلة بالقيمة العادلة",
            "en": "Machine at fair value"
          },
          "prompt": {
            "ar": "آلة تحمل 240,000 سابقاً؛ قيمتها العادلة في التحول 300,000، انتخاب D5، عمر متبقٍ 5 سنوات وقيمة متبقية صفر؛ لا ضريبة. استخدم نموذج التكلفة بعد التحول.",
            "en": "Machine formerly carried at 240,000; transition fair value 300,000, D5 election, remaining life 5 years and nil residual; no tax. Use cost model thereafter."
          },
          "calculation": [
            {
              "math": "300,000 − 240,000 = 60,000"
            },
            {
              "math": "300,000 ÷ 5 = 60,000"
            },
            {
              "math": "300,000 − 60,000 = 240,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "آلة",
                "en": "Machine"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أرباح مبقاة افتتاحية",
                "en": "Opening retained earnings"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "مصروف إهلاك السنة التالية",
                "en": "Next-year depreciation expense"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع إهلاك السنة التالية",
                "en": "Next-year accumulated depreciation"
              },
              "debit": 0,
              "credit": 60000
            }
          ],
          "ref": "IFRS 1:D5,11; IAS 16"
        },
        {
          "title": {
            "ar": "تكلفة تاريخية مفترضة لاستثمار",
            "en": "Deemed cost of investment"
          },
          "prompt": {
            "ar": "في القوائم المنفصلة، استثمار تابع مقاس بالتكلفة وفق IAS27؛ رصيد GAAP السابق 160,000 وقيمة عادلة 190,000 في التحول. اختارت المنشأة التكلفة المفترضة من الرصيد السابق، ولا انخفاض. احسب التسوية.",
            "en": "In separate statements subsidiary investment uses IAS 27 cost model; prior GAAP carrying amount 160,000 and transition fair value 190,000. Entity elects previous carrying amount as deemed cost; no impairment. Calculate adjustment."
          },
          "calculation": [
            {
              "math": "160,000"
            },
            {
              "math": "160,000 − 160,000 = 0"
            }
          ],
          "journals": [],
          "ref": "IFRS 1:D14–D15"
        }
      ],
      "takeaways": [
        {
          "ar": "أفصح عن إجمالي التكلفة المفترضة وفرق الرصيد حيث يلزم",
          "en": "Disclose aggregate deemed cost and adjustment when required"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يقلل الإعفاء عبء إعادة بناء التاريخ.",
          "en": "Relief avoids reconstructing historical cost."
        },
        "trap": {
          "ar": "لا تخلط تكلفة مفترضة وإعادة تقييم متكررة.",
          "en": "Do not confuse deemed cost with recurring revaluation."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "فرق الافتتاح",
              "en": "Opening adjustment"
            },
            {
              "ar": "إهلاك السنة التالية",
              "en": "Next-year depreciation"
            },
            {
              "ar": "الرصيد بعد السنة",
              "en": "Closing after one year"
            }
          ],
          "why": {
            "ar": "هذه تكلفة مفترضة وليست سياسة إعادة تقييم دورية؛ القيد الثاني لاحق لا افتتاحي.",
            "en": "This is deemed cost, not recurring revaluation policy; second entry is subsequent, not opening."
          }
        },
        {
          "steps": [
            {
              "ar": "التكلفة المنتخبة",
              "en": "Elected deemed cost"
            },
            {
              "ar": "فرق التحول",
              "en": "Transition adjustment"
            }
          ],
          "why": {
            "ar": "لا قيد جديد؛ الانتخاب المنفصل ليس قياساً للاستثمارات داخل القوائم الموحدة.",
            "en": "No new entry; separate-statement election is not group investment measurement."
          }
        }
      ],
      "exam": {
        "ar": "اذكر الانتخاب بوضوح ثم احسب الإهلاك من تاريخ التحول.",
        "en": "State election then calculate depreciation from transition."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs1-business-combinations",
      "title": {
        "ar": "اندماجات الأعمال السابقة",
        "en": "Past business combinations"
      },
      "summary": {
        "ar": "الإعفاء يسمح بعدم إعادة تطبيق IFRS3 على اندماجات قبل التحول، لكن تبقى تسويات Appendix C واختبار انخفاض الشهرة.",
        "en": "Relief permits not retrospectively applying IFRS 3 to combinations before transition, subject to Appendix C adjustments and goodwill impairment testing."
      },
      "rules": [
        {
          "title": {
            "ar": "اختيار تاريخ رجعي",
            "en": "Retrospective cut-off"
          },
          "detail": {
            "ar": "إذا أعيد بيان اندماج سابق وفق IFRS3، يجب إعادة بيان كل الاندماجات اللاحقة وتطبيق IFRS10 من التاريخ نفسه.",
            "en": "If a past combination is restated under IFRS 3, restate all later combinations and apply IFRS 10 from the same date."
          },
          "ref": "IFRS 1:C1"
        },
        {
          "title": {
            "ar": "تسويات خاصة",
            "en": "Specific adjustments"
          },
          "detail": {
            "ar": "طبق شروط الملحق بشأن الاعتراف والاستبعاد والقياس؛ لا تجمد جميع الأرصدة السابقة دون مراجعة.",
            "en": "Apply appendix recognition, derecognition and measurement rules; do not freeze all previous balances."
          },
          "ref": "IFRS 1:C4"
        },
        {
          "title": {
            "ar": "اختبار الشهرة",
            "en": "Goodwill test"
          },
          "detail": {
            "ar": "اختبر انخفاض الشهرة عند التحول وفق IAS36 حتى دون مؤشر، مع إثبات الخسارة في الأرباح المبقاة أو NCI حسب الحالة.",
            "en": "Test goodwill at transition under IAS 36 even without indicators; recognise impairment in retained earnings or NCI as appropriate."
          },
          "ref": "IFRS 1:C4(g)(iii)"
        }
      ],
      "flow": [
        {
          "ar": "حدد تاريخ الإعفاء",
          "en": "Identify exemption cut-off"
        },
        {
          "ar": "افحص شروط C4",
          "en": "Review C4 adjustments"
        },
        {
          "ar": "اختبر الشهرة",
          "en": "Test goodwill"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "اندماج قبل التحول",
            "en": "Pre-transition combination"
          },
          "treatment": {
            "ar": "يجوز الإعفاء لا يعني تجاهل IAS36.",
            "en": "Relief does not remove IAS 36 testing."
          },
          "ref": "IFRS 1:C1,C4"
        },
        {
          "item": {
            "ar": "اندماج بعد التحول",
            "en": "Post-transition combination"
          },
          "treatment": {
            "ar": "طبق IFRS3 كالمعتاد.",
            "en": "Apply IFRS 3 normally."
          },
          "ref": "IFRS 1:C1"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "شهرة انتقالية",
            "en": "Transition goodwill"
          },
          "prompt": {
            "ar": "اشترت الأم 100% من التابعة قبل التحول، وانتخبت إعفاء C1. بعد جميع تسويات C4 بقيت شهرة 80,000؛ القيمة الدفترية لوحدة توليد النقد شاملة الشهرة 400,000 والقيمة القابلة للاسترداد 350,000؛ لا أثر ضريبي. احسب الانخفاض.",
            "en": "Parent acquired 100% before transition and elects C1 relief. After all C4 adjustments goodwill remains 80,000; CGU carrying amount including goodwill 400,000 and recoverable amount 350,000; no tax. Calculate impairment."
          },
          "calculation": [
            {
              "math": "400,000 − 350,000 = 50,000"
            },
            {
              "math": "80,000 − 50,000 = 30,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أرباح مبقاة افتتاحية",
                "en": "Opening retained earnings"
              },
              "debit": 50000,
              "credit": 0
            },
            {
              "account": {
                "ar": "شهرة",
                "en": "Goodwill"
              },
              "debit": 0,
              "credit": 50000
            }
          ],
          "ref": "IFRS 1:C4(g)(iii); IAS 36:104"
        }
      ],
      "takeaways": [
        {
          "ar": "راجع تخصيص الشهرة إلى وحدات توليد النقد",
          "en": "Review goodwill allocation to CGUs"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الإعفاء يحمي من إعادة بناء تقييم الاستحواذ دون إسقاط الانخفاض.",
          "en": "Relief avoids rebuilding acquisition valuation without bypassing impairment."
        },
        "trap": {
          "ar": "لا تعفِ الشهرة من الاختبار.",
          "en": "Do not exempt goodwill from testing."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "خسارة الوحدة",
              "en": "CGU impairment"
            },
            {
              "ar": "الشهرة المتبقية",
              "en": "Remaining goodwill"
            }
          ],
          "why": {
            "ar": "الاختبار إلزامي عند التحول، والخسارة تستنفد الشهرة أولاً.",
            "en": "Testing is mandatory at transition; allocate impairment against goodwill first."
          }
        }
      ],
      "exam": {
        "ar": "اذكر تاريخ الاختيار ثم طبق الاختبار المطلوب.",
        "en": "State election date then perform required test."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs1-other-exemptions",
      "title": {
        "ar": "إعفاءات اختيارية أخرى",
        "en": "Other optional exemptions"
      },
      "summary": {
        "ar": "اختر الإعفاءات المحددة وفق شروطها ووثقها؛ لا تستنتج إعفاء عاماً من التكلفة.",
        "en": "Elect specific reliefs subject to their own criteria and document them; do not infer a general cost exemption."
      },
      "rules": [
        {
          "title": {
            "ar": "فروق الترجمة",
            "en": "Cumulative translation differences"
          },
          "detail": {
            "ar": "يجوز اعتبار فروق الترجمة المتراكمة لجميع العمليات الأجنبية صفراً عند التحول، ثم احتساب أثر التخارج من فروق ما بعد التحول.",
            "en": "May deem cumulative translation differences of all foreign operations zero at transition; later disposal uses post-transition differences."
          },
          "ref": "IFRS 1:D12–D13"
        },
        {
          "title": {
            "ar": "الإيجار",
            "en": "Leases"
          },
          "detail": {
            "ar": "الإعفاءات الانتقالية تشمل قياس الالتزام بالقيمة الحالية للدفعات المتبقية باستخدام معدل الاقتراض الإضافي عند التحول، وبدائل محددة لحق الاستخدام.",
            "en": "Transition relief includes measuring liability at present value of remaining payments at transition incremental borrowing rate and specified right-of-use alternatives."
          },
          "ref": "IFRS 1:D9B"
        },
        {
          "title": {
            "ar": "الإفصاح",
            "en": "Disclose elections"
          },
          "detail": {
            "ar": "اشرح التحول والتسويات المهمة مع الإفصاحات المحددة للإعفاءات المختارة.",
            "en": "Explain transition and significant adjustments, including election-specific disclosures."
          },
          "ref": "IFRS 1:23–31"
        }
      ],
      "flow": [
        {
          "ar": "اختر إعفاء مؤهلاً",
          "en": "Select eligible relief"
        },
        {
          "ar": "نفذ القياس المحدد",
          "en": "Apply prescribed measurement"
        },
        {
          "ar": "وثق أثر المستقبل",
          "en": "Document subsequent effect"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تصفير فروق الترجمة",
            "en": "Reset translation reserve"
          },
          "treatment": {
            "ar": "لجميع العمليات الأجنبية عند الانتخاب العام، لا انتخاب انتقائي للعملية الرابحة فقط.",
            "en": "For all foreign operations under general election, not selective profitable operations."
          },
          "ref": "IFRS 1:D13"
        },
        {
          "item": {
            "ar": "الإيجار بتسوية دفعات مقدمة",
            "en": "Lease adjusted for prepayment"
          },
          "treatment": {
            "ar": "بديل حق الاستخدام القائم على الالتزام يعدل بمبالغ الإيجار المقدمة أو المستحقة المعترف بها سابقاً.",
            "en": "Liability-based right-of-use option adjusts for previously recognised lease prepayments or accruals."
          },
          "ref": "IFRS 1:D9B"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تصفير الترجمة",
            "en": "Translation reserve reset"
          },
          "prompt": {
            "ar": "احتياطي ترجمة دائن 42,000 لكل العمليات الأجنبية عند التحول، انتخبت الشركة D13 لتصفيره بالكامل؛ لا ضريبة. بعد التحول نشأ احتياطي دائن إضافي 9,000. احسب رصيد الافتتاح والفروق المتاحة للنظر عند تخارج كامل.",
            "en": "Credit translation reserve 42,000 for all foreign operations at transition; D13 election resets all; no tax. After transition an additional credit reserve 9,000 arises. Calculate opening and differences available for consideration on full disposal."
          },
          "calculation": [
            {
              "math": "42,000 − 42,000 = 0"
            },
            {
              "math": "9,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "احتياطي ترجمة",
                "en": "Translation reserve"
              },
              "debit": 42000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أرباح مبقاة افتتاحية",
                "en": "Opening retained earnings"
              },
              "debit": 0,
              "credit": 42000
            }
          ],
          "ref": "IFRS 1:D13"
        },
        {
          "title": {
            "ar": "إيجار قائم",
            "en": "Existing lease"
          },
          "prompt": {
            "ar": "إيجار كان تشغيلياً سابقاً؛ دفعتان متبقيتان 55,000 و60,500 بنهاية السنتين، معدل الاقتراض الإضافي عند التحول 10%. لا دفعات مقدمة أو مستحقة أو انخفاض أو ضريبة. انتخبت D9B وقياس حق الاستخدام مساوياً للالتزام.",
            "en": "Former operating lease: remaining year-end payments 55,000 and 60,500, transition incremental borrowing rate 10%. No prepayments, accruals, impairment or tax. D9B election and right-of-use measured equal to liability."
          },
          "calculation": [
            {
              "math": "55,000 ÷ 1.10 = 50,000"
            },
            {
              "math": "60,500 ÷ 1.10² = 50,000"
            },
            {
              "math": "50,000 + 50,000 = 100,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل حق استخدام",
                "en": "Right-of-use asset"
              },
              "debit": 100000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام إيجار",
                "en": "Lease liability"
              },
              "debit": 0,
              "credit": 100000
            }
          ],
          "ref": "IFRS 1:D9B"
        }
      ],
      "takeaways": [
        {
          "ar": "الانتخاب موثق لكل إعفاء وفق شروطه",
          "en": "Document each election subject to its conditions"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الإعفاءات محددة لتقليل عبء التحول.",
          "en": "Reliefs are targeted to reduce conversion burden."
        },
        "trap": {
          "ar": "لا تنتخب تصفير الترجمة لبعض العمليات فقط.",
          "en": "Do not selectively reset only some foreign operations."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الاحتياطي بعد التحول",
              "en": "Opening reserve after election"
            },
            {
              "ar": "فروق ما بعد التحول",
              "en": "Post-transition differences"
            }
          ],
          "why": {
            "ar": "لا يعاد تدوير فروق ما قبل التحول عند التخارج اللاحق؛ القيد افتتاحي داخل الملكية فقط.",
            "en": "Pre-transition differences do not recycle on subsequent disposal; opening entry within equity only."
          }
        },
        {
          "steps": [
            {
              "ar": "القيمة الحالية الأولى",
              "en": "First present value"
            },
            {
              "ar": "القيمة الحالية الثانية",
              "en": "Second present value"
            },
            {
              "ar": "التزام وحق استخدام",
              "en": "Liability and right-of-use"
            }
          ],
          "why": {
            "ar": "القياس يفترض أن الإعفاء وشروطه منطبقة؛ لا أثر ملكية في الحقائق المحددة.",
            "en": "Measurement assumes eligibility and stated election; no equity effect on these facts."
          }
        }
      ],
      "exam": {
        "ar": "اذكر الفقرة والانتخاب ثم اشرح أثر الملكية أو القياس.",
        "en": "Name paragraph and election then explain equity or measurement effect."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs1-comparatives",
      "title": {
        "ar": "المقارنات وأول القوائم",
        "en": "Comparatives and first statements"
      },
      "summary": {
        "ar": "تقدم أول قوائم IFRS ثلاث قوائم مركز مالي على الأقل وفترتين من القوائم الأخرى والملاحظات المرتبطة وفق المتطلبات.",
        "en": "First IFRS statements include at least three statements of financial position and two periods of other statements and related notes under the requirements."
      },
      "rules": [
        {
          "title": {
            "ar": "المركز المالي",
            "en": "Financial position"
          },
          "detail": {
            "ar": "أول تاريخ تقرير، نهاية المقارنة، وبداية أقدم مقارنة كاملة.",
            "en": "First reporting date, comparative end and beginning of earliest full comparative."
          },
          "ref": "IFRS 1:21"
        },
        {
          "title": {
            "ar": "العرض الكامل",
            "en": "Full presentation"
          },
          "detail": {
            "ar": "طبق متطلبات العرض النافذة، ومنها IFRS18 عند التطبيق؛ لا تعف المقارنة IFRS لمجرد وجود عرض محلي قديم.",
            "en": "Apply effective presentation rules including IFRS 18 on adoption; previous local presentation does not replace IFRS comparatives."
          },
          "ref": "IFRS 1:20–21; IFRS 18"
        },
        {
          "title": {
            "ar": "ملخصات سابقة",
            "en": "Earlier summaries"
          },
          "detail": {
            "ar": "إن عرضت معلومات تاريخية غير متوافقة فلا تسمها IFRS؛ وضح طبيعتها وأبرز التعديلات دون اشتراط قياس كل تعديل لتلك المعلومات الإضافية.",
            "en": "Label earlier non-compliant summaries clearly and describe principal adjustments without necessarily quantifying each for those additional summaries."
          },
          "ref": "IFRS 1:22"
        }
      ],
      "flow": [
        {
          "ar": "رتب تواريخ المركز المالي",
          "en": "Arrange financial-position dates"
        },
        {
          "ar": "حدد فترات الربح والتدفقات",
          "en": "Identify profit and cash flow periods"
        },
        {
          "ar": "ميز المعلومة الإضافية",
          "en": "Distinguish supplementary figures"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مقارنة IFRS لازمة",
            "en": "Required IFRS comparative"
          },
          "treatment": {
            "ar": "جزء من أول قوائم ممتثلة.",
            "en": "Part of first compliant statements."
          },
          "ref": "IFRS 1:21"
        },
        {
          "item": {
            "ar": "ملخص محلي أقدم",
            "en": "Older local summary"
          },
          "treatment": {
            "ar": "وسم واضح لعدم امتثاله وشرح الفروق الرئيسية.",
            "en": "Clear non-IFRS label and explanation of main adjustments."
          },
          "ref": "IFRS 1:22"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "قوائم أول تقرير",
            "en": "First-report statements"
          },
          "prompt": {
            "ar": "أول تقرير IFRS 31 ديسمبر 2028 بمقارنة كاملة لسنة 2027؛ يريد المدير ملخص GAAP محلي إضافي لسنة 2026. حدد الحد الأدنى للتواريخ وما يلزم للملخص. لا أرصدة مطلوبة.",
            "en": "First IFRS report at 31 Dec 2028 with full 2027 comparative; director wants extra local-GAAP historical summary for 2026. Identify minimum dates and summary treatment. No balances requested."
          },
          "calculation": [
            {
              "math": "1 Jan 2027; 31 Dec 2027; 31 Dec 2028"
            },
            {
              "math": "2027 + 2028"
            },
            {
              "math": "2026 ≠ IFRS comparative"
            }
          ],
          "journals": [],
          "ref": "IFRS 1:21–22"
        }
      ],
      "takeaways": [
        {
          "ar": "أظهر ثلاث نقاط مركز مالي وفترتين كحد أدنى",
          "en": "Show three financial-position dates and two periods at minimum"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "القارئ يستطيع تتبع أساس التحول والتغير اللاحق.",
          "en": "Readers can trace conversion and later movements."
        },
        "trap": {
          "ar": "لا تعتبر معلومات GAAP الأقدم مقارنة IFRS.",
          "en": "Do not treat older local figures as IFRS comparatives."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المركز المالي",
              "en": "Financial position"
            },
            {
              "ar": "الفترات الكاملة",
              "en": "Full periods"
            },
            {
              "ar": "ملخص محلي منفصل",
              "en": "Separate local summary"
            }
          ],
          "why": {
            "ar": "لا قيد جديد؛ الملخص لا يحل محل المقارنة الممتثلة ويجب وسمه وشرح التعديلات الرئيسية.",
            "en": "No new entry; summary cannot replace compliant comparative and must be labelled with main adjustments explained."
          }
        }
      ],
      "exam": {
        "ar": "ارسم التواريخ وحدد أي أرقام ليست IFRS.",
        "en": "Draw dates and identify non-IFRS figures."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs1-reconciliations",
      "title": {
        "ar": "تسويات التحول والإفصاحات",
        "en": "Transition reconciliations and disclosures"
      },
      "summary": {
        "ar": "اشرح أثر الانتقال على المركز المالي والأداء والتدفقات؛ لا يكفي إظهار فرق إجمالي بلا مكوناته.",
        "en": "Explain transition effects on financial position, performance and cash flows; a single unexplained net difference is insufficient."
      },
      "rules": [
        {
          "title": {
            "ar": "الملكية",
            "en": "Equity reconciliation"
          },
          "detail": {
            "ar": "طابق الملكية السابقة إلى IFRS بتاريخ التحول وآخر فترة سنوية سابقة معروضة وفق GAAP.",
            "en": "Reconcile previous-GAAP equity to IFRS at transition and end of latest annual period under previous GAAP."
          },
          "ref": "IFRS 1:24(a)"
        },
        {
          "title": {
            "ar": "الدخل الشامل",
            "en": "Comprehensive income"
          },
          "detail": {
            "ar": "طابق إجمالي الدخل الشامل للفترة السنوية السابقة الأخيرة، من الربح إذا لم يكن الإجمالي متاحاً سابقاً.",
            "en": "Reconcile total comprehensive income for latest prior annual period, starting with profit if prior total was not reported."
          },
          "ref": "IFRS 1:24(b)"
        },
        {
          "title": {
            "ar": "التدفقات والأخطاء",
            "en": "Cash flow and errors"
          },
          "detail": {
            "ar": "اشرح التعديلات الجوهرية لقائمة التدفقات السابقة إن قدمت، وافصل تصحيح الأخطاء عن تغيير السياسات، وأفصح عن الانخفاض الافتتاحي عند الحاجة.",
            "en": "Explain material adjustments to prior cash flow statement if presented, distinguish error corrections from policy changes, and disclose opening impairment when required."
          },
          "ref": "IFRS 1:24(c),25–26"
        }
      ],
      "flow": [
        {
          "ar": "حدد تاريخي الملكية",
          "en": "Identify both equity dates"
        },
        {
          "ar": "اعرض تسوية الأداء",
          "en": "Present performance bridge"
        },
        {
          "ar": "افصل الأخطاء والتغيرات",
          "en": "Separate errors and changes"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "خطأ محلي سابق",
            "en": "Previous GAAP error"
          },
          "treatment": {
            "ar": "أظهر تصحيحه منفصلاً عن فروق السياسات.",
            "en": "Show correction separately from policy changes."
          },
          "ref": "IFRS 1:26"
        },
        {
          "item": {
            "ar": "تغير نقدي جوهري",
            "en": "Material cash flow adjustment"
          },
          "treatment": {
            "ar": "اشرحه؛ لا تفترض أن كل فرق ملكية تدفق نقدي.",
            "en": "Explain; not every equity difference is a cash flow."
          },
          "ref": "IFRS 1:25"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "جسر الملكية والدخل",
            "en": "Equity and income bridge"
          },
          "prompt": {
            "ar": "الملكية المحلية عند التحول 500,000، وآخر المقارنة 560,000. تصحيح خطأ سابق يخفض الافتتاح 18,000، وتغير سياسة يرفع الافتتاح 30,000. إجمالي الدخل الشامل المحلي للمقارنة 60,000؛ فروق السياسة للمقارنة +9,000 ربح و−4,000 OCI؛ لا توزيعات أو معاملات ملكية أخرى أو ضريبة. افترض أن التعديلات مسجلة؛ جهز التسويات.",
            "en": "Local equity at transition 500,000 and comparative end 560,000. Prior error correction reduces opening by 18,000; policy difference increases opening by 30,000. Local comparative total comprehensive income 60,000; comparative policy effects +9,000 profit and −4,000 OCI; no distributions, other equity transactions or tax. Assume adjustments posted; prepare reconciliations."
          },
          "calculation": [
            {
              "math": "500,000 − 18,000 + 30,000 = 512,000"
            },
            {
              "math": "60,000 + 9,000 − 4,000 = 65,000"
            },
            {
              "math": "560,000 − 18,000 + 30,000 + 9,000 − 4,000 = 577,000"
            },
            {
              "math": "512,000 + 65,000 = 577,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 1:23–26"
        }
      ],
      "takeaways": [
        {
          "ar": "اشرح الفروق الجوهرية لا الرقم النهائي فقط",
          "en": "Explain material differences, not just final total"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الشفافية تتيح فهم أثر IFRS دون خلطه بأداء المنشأة.",
          "en": "Transparency separates IFRS effects from underlying performance."
        },
        "trap": {
          "ar": "لا تدمج الخطأ القديم مع تغير السياسة في تسمية واحدة.",
          "en": "Do not combine old errors and policy changes under one label."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "ملكية التحول IFRS",
              "en": "IFRS transition equity"
            },
            {
              "ar": "الدخل الشامل IFRS",
              "en": "IFRS comprehensive income"
            },
            {
              "ar": "ملكية المقارنة IFRS",
              "en": "IFRS comparative equity"
            },
            {
              "ar": "تحقق الربط",
              "en": "Roll-forward check"
            }
          ],
          "why": {
            "ar": "لا قيد إضافي لأن التسويات مسجلة؛ افصل الخطأ عن فرق السياسة وأظهر ربط الملكية بالدخل الشامل.",
            "en": "No additional entry, as adjustments are posted; distinguish error from policy and link equity to comprehensive income."
          }
        }
      ],
      "exam": {
        "ar": "اعرض جسرين للملكية وجسراً للدخل ثم تحقق من الربط.",
        "en": "Show two equity bridges and an income bridge, then reconcile."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
