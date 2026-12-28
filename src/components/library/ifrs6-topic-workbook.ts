import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IFRS 6 workbook. References: IFRS 6 issued standard, IAS8, IAS16, IAS36, IAS37, IAS38, IFRS8 and ACCA DipIFR current B14/examinable documents Dec 2026–Jun 2027. No past exam models imported. */
export const ifrs6Topics = [
  {
    "sheet": {
      "id": "ifrs6-scope-boundaries",
      "title": {
        "ar": "النطاق وحدود مراحل الاستخراج",
        "en": "Scope and extractive-stage boundaries"
      },
      "summary": {
        "ar": "IFRS6 يغطي نفقات استكشاف وتقييم الموارد المعدنية بعد الحصول على الحق القانوني لاستكشاف منطقة محددة وقبل إمكانية إثبات الجدوى الفنية والاقتصادية للاستخراج.",
        "en": "IFRS6 covers mineral exploration/evaluation expenditure after legal rights to explore a specific area obtained and before extractive technical feasibility and commercial viability demonstrable."
      },
      "rules": [
        {
          "title": {
            "ar": "البداية",
            "en": "Start boundary"
          },
          "detail": {
            "ar": "الموارد تشمل المعادن والنفط والغاز والموارد غير المتجددة المماثلة. نفقات قبل الحصول على حقوق قانونية لمنطقة محددة خارج IFRS6، حتى إذا كانت مرتبطة باستكشاف مستقبلي.",
            "en": "Resources include minerals, oil, natural gas and similar non-regenerative resources. Expenditure before legal exploration rights to specific area outside IFRS6 even if future search intended."
          },
          "ref": "IFRS 6:3–5, Appendix A"
        },
        {
          "title": {
            "ar": "النهاية",
            "en": "End boundary"
          },
          "detail": {
            "ar": "عندما يمكن إثبات الجدوى الفنية والجدوى التجارية للاستخراج كلاهما تنتهي مرحلة E&E؛ نفقات التطوير والإنتاج خارج IFRS6. لا يكفي إثبات الإمكانية الفنية وحدها لبلوغ النهاية.",
            "en": "When both technical feasibility and commercial viability demonstrable, E&E phase ends; development/production expenditure outside IFRS6. Technical feasibility alone insufficient to reach endpoint."
          },
          "ref": "IFRS 6:5(b),10,17"
        },
        {
          "title": {
            "ar": "معايير أخرى",
            "en": "Other standards"
          },
          "detail": {
            "ar": "النفقات خارج IFRS6 لا تعالج تلقائيًا مصروفًا أو أصلًا؛ تحدد وفق المعايير ذات الصلة وسياسة IAS8، مثل IAS16 للمعدات وIAS38 حيث تنطبق شروطها مع مراعاة استثناءات النطاق.",
            "en": "Outside IFRS6 expenditure is not automatic expense/asset; assess applicable standards and IAS8 policy, e.g. IAS16 equipment or IAS38 where criteria and scope permit."
          },
          "ref": "IFRS 6:5,10; IAS 8; IAS 16; IAS 38"
        }
      ],
      "flow": [
        {
          "ar": "حدد تاريخ الحقوق القانونية.",
          "en": "Identify legal rights date."
        },
        {
          "ar": "حدد تاريخ إثبات الجدوى الفنية والتجارية معًا.",
          "en": "Identify date both feasibility/viability demonstrable."
        },
        {
          "ar": "افصل ما قبل وما بعد عن E&E.",
          "en": "Separate pre/post expenditure from E&E."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "قبل الحق القانوني",
            "en": "Before legal right"
          },
          "treatment": {
            "ar": "خارج IFRS6.",
            "en": "Outside IFRS6."
          },
          "ref": "IFRS 6:5(a)"
        },
        {
          "item": {
            "ar": "بعد الحق وقبل إثبات الجدويين",
            "en": "After right before both demonstrable"
          },
          "treatment": {
            "ar": "داخل نطاق IFRS6 إذا يتعلق بالبحث والتقييم.",
            "en": "Within IFRS6 if search/evaluation-related."
          },
          "ref": "IFRS 6:3–5"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ثلاث مراحل وإنفاق مؤهل",
            "en": "Three stages of expenditure"
          },
          "prompt": {
            "ar": "مستكشف أنفق 40,000 ريال على بحث عام قبل حصوله على الحق القانوني في 1 مارس؛ ثم 160,000 على اختبارات بحث وتقييم المنطقة حتى نهاية سبتمبر. في يوليو أثبت الإمكانية الفنية، وفي 30 سبتمبر فقط أثبت كذلك الجدوى التجارية. أنفق 300,000 من أكتوبر على إنشاء منشأة إنتاج. حدد نطاق النفقات دون قيد (لا سياسة رسملة معيّنة أو معطيات الاعتراف الأخرى).",
            "en": "Explorer spends SAR40,000 on general search before legal rights obtained 1 March; then 160,000 on area's exploration/evaluation tests through September. Technical feasibility established in July, commercial viability additionally demonstrable only 30 September. Spends 300,000 from October constructing production facility. Identify scope amounts only (no particular capitalisation policy/other recognition details)."
          },
          "calculation": [
            {
              "math": "40,000 outside IFRS6"
            },
            {
              "math": "160,000 within IFRS6"
            },
            {
              "math": "300,000 outside IFRS6"
            },
            {
              "math": "40,000 + 160,000 + 300,000 = 500,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 6:3–5,17"
        }
      ],
      "takeaways": [
        {
          "ar": "الحق القانوني يسبق بدء E&E.",
          "en": "Legal right precedes start of E&E."
        },
        {
          "ar": "الجدوى الفنية والتجارية معًا تحدد النهاية.",
          "en": "Both technical and commercial feasibility determine end."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "فصل المراحل يمنع تمديد الإعفاء إلى ما لا يقع في نطاقه.",
          "en": "Separating stages avoids extending exemption out of scope."
        },
        "trap": {
          "ar": "لا تصنف التطوير أو الإنتاج كنفقات تقييم مستمرة.",
          "en": "Do not classify development/production as ongoing E&E."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "قبل الحقوق",
              "en": "Pre-rights"
            },
            {
              "ar": "داخل المرحلة",
              "en": "E&E stage"
            },
            {
              "ar": "بعد الجدوى",
              "en": "Post-viability"
            },
            {
              "ar": "الإجمالي للمصالحة",
              "en": "Total reconciliation"
            }
          ],
          "why": {
            "ar": "المرحلة تمتد بعد يوليو لأن التجارية لم تثبت حتى سبتمبر. داخل النطاق لا يعني رسملة كاملة؛ طبق السياسة وفق IFRS6. الخارج يفحص وفق معاييره، ولا قيد من معلومات نطاق فقط.",
            "en": "Stage continues after July because viability only demonstrable September. Within scope not full automatic capitalisation; apply IFRS6 policy. Outside expenditure assessed under own standards, no journal solely from scope facts."
          }
        }
      ],
      "exam": {
        "ar": "SHOW مراحل الإنفاق وتواريخ الحقوق والجدوى.",
        "en": "SHOW expenditure phases and rights/feasibility dates."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs6-policy-exception",
      "title": {
        "ar": "سياسة الاعتراف واستثناء IAS8",
        "en": "Recognition policy and IAS8 exemption"
      },
      "summary": {
        "ar": "تضع المنشأة سياسة لنفقات E&E المؤهلة وتطبقها باتساق. IFRS6 يعفي فقط من تطبيق خطوات IAS8:11–12 لتطوير سياسة هذه الأصول، لا من جودة المعلومات أو الاتساق.",
        "en": "Entity establishes policy for eligible E&E expenditure consistently. IFRS6 exempts only IAS8:11–12 hierarchy for developing policy for these assets, not general information quality or consistency."
      },
      "rules": [
        {
          "title": {
            "ar": "الاستثناء المحدد",
            "en": "Specific exemption"
          },
          "detail": {
            "ar": "عند تطوير سياسة الاعتراف والقياس لنفقات الاستكشاف والتقييم طبق IAS8:10؛ تعفى المنشأة فقط من الفقرتين11–12 حسب IFRS6. ليس إعفاء من كامل IAS8 ولا إذنًا لسياسة تعسفية.",
            "en": "When developing E&E recognition/measurement policy apply IAS8:10; exempt only from paragraphs11–12 per IFRS6. Not exemption from whole IAS8 or arbitrary policy permission."
          },
          "ref": "IFRS 6:6–7"
        },
        {
          "title": {
            "ar": "التغيير",
            "en": "Change in policy"
          },
          "detail": {
            "ar": "يجوز تغيير سياسة E&E فقط إذا جعل القوائم أكثر ملاءمة دون أن تصبح أقل موثوقية، أو أكثر موثوقية دون أن تصبح أقل ملاءمة؛ يحكم IAS8 مدى الاقتراب من المعايير ولا يشترط تحقيقها بالكامل. تحقق من قاعدة التطبيق للأثر الرجعي.",
            "en": "Change E&E policy only if statements more relevant and no less reliable, or more reliable and no less relevant; IAS8 criteria used for closer alignment, not full compliance required. Assess applicable retrospective treatment."
          },
          "ref": "IFRS 6:13–14; IAS 8"
        },
        {
          "title": {
            "ar": "الرسملة ليست إلزامية لكل شيء",
            "en": "Capitalisation not automatic"
          },
          "detail": {
            "ar": "تحدد السياسة ما يثبت كأصل وتطبق باتساق، مع مراعاة مدى ارتباط الإنفاق بإيجاد موارد معدنية محددة. لا تنتقي مشاريع ناجحة فحسب بعد ظهور النتائج إذا السياسة لا تسمح.",
            "en": "Policy identifies expenditure recognised as asset consistently, considering association with finding specific mineral resources. Do not select only successful projects afterwards contrary to policy."
          },
          "ref": "IFRS 6:9"
        }
      ],
      "flow": [
        {
          "ar": "حدد السياسة القائمة والإنفاق المؤهل.",
          "en": "Identify existing policy and eligible expenditure."
        },
        {
          "ar": "قيّم جودة المعلومات إن تغيرت السياسة.",
          "en": "Assess information quality if policy changes."
        },
        {
          "ar": "طبق باتساق وافصح.",
          "en": "Apply consistently and disclose."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "استثناء IAS8:11–12",
            "en": "IAS8:11–12 exemption"
          },
          "treatment": {
            "ar": "خاص بإنفاق E&E المشمول.",
            "en": "Specific to in-scope E&E."
          },
          "ref": "IFRS 6:6–7"
        },
        {
          "item": {
            "ar": "تغيير لزيادة الربح فقط",
            "en": "Change solely to increase profit"
          },
          "treatment": {
            "ar": "غير مبرر.",
            "en": "Not justified."
          },
          "ref": "IFRS 6:13"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "اقتراح سياسة لرفع الربح",
            "en": "Proposed policy to boost profit"
          },
          "prompt": {
            "ar": "منشأة سياستها المتسقة مصروف كل نفقات المسح الأولى في نطاق E&E، ورسملة حقوق التنقيب المؤهلة. سجلت 90,000 ريال مسحًا مصروفًا و60,000 حقًا أصلًا صحيحًا. ترغب الإدارة بنقل مصروف90,000 لأصل الآن لمجرد بلوغ هدف الربح، دون دليل تحسن ملاءمة أو موثوقية. لا خطأ سابق. قيّم الاقتراح فقط.",
            "en": "Entity consistent policy expenses all initial survey costs within E&E and capitalises qualifying exploration rights. Already posts SAR90,000 survey expense and 60,000 rights asset correctly. Management wants move expense90,000 to asset solely to meet profit target, without evidence improved relevance/reliability. No prior error. Assess proposal only."
          },
          "calculation": [
            {
              "math": "60,000"
            },
            {
              "math": "90,000"
            },
            {
              "math": "90,000 not booked"
            }
          ],
          "journals": [],
          "ref": "IFRS 6:6–9,13–14"
        }
      ],
      "takeaways": [
        {
          "ar": "الإعفاء محدود لا شامل.",
          "en": "Exemption limited not blanket."
        },
        {
          "ar": "الاتساق يحكم المعالجة الفعلية.",
          "en": "Consistency governs accounting."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "السياسة مفيدة عندما تعكس طبيعة النفقات لا نتيجة هدف الربح.",
          "en": "Policy useful when reflecting expenditure nature rather than profit target."
        },
        "trap": {
          "ar": "لا تعكس مصروفًا صحيحًا من دون تغيير مؤهل.",
          "en": "Do not reverse correct expense without qualifying change."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الرسملة الصحيحة المثبتة",
              "en": "Correct recorded capitalisation"
            },
            {
              "ar": "المصروف الصحيح المثبت",
              "en": "Correct recorded expense"
            },
            {
              "ar": "التعديل المطلوب من الإدارة",
              "en": "Proposed adjustment rejected"
            }
          ],
          "why": {
            "ar": "لا تغيير مؤهل؛ شرط IFRS6:13 لا يتحقق بتحسين الربح وحده. لا تعكس المصروف الصحيح أو تنشئ أصلًا انتقائيًا. الإفصاح عن السياسة القائمة.",
            "en": "No qualifying change; IFRS6:13 not met by profit improvement alone. Do not reverse correct expense or selectively create asset. Disclose existing policy."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN سبب قبول/رفض سياسة لا مجرد قيود.",
        "en": "EXPLAIN policy acceptance/rejection, not just entries."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs6-initial-cost",
      "title": {
        "ar": "التكلفة الأولية للبحث والتقييم",
        "en": "Initial exploration/evaluation cost"
      },
      "summary": {
        "ar": "أصل E&E المثبت يقاس بالتكلفة. أمثلة النفقات المحتملة تشمل الحقوق والمسوح والحفر وأخذ العينات وتقييم الجدوى؛ السياسة تحدد المؤهلة.",
        "en": "Recognised E&E asset measured at cost. Potential expenditures include rights, surveys, drilling, sampling and feasibility evaluation; policy determines qualifying costs."
      },
      "rules": [
        {
          "title": {
            "ar": "التكلفة",
            "en": "Cost"
          },
          "detail": {
            "ar": "الأصل عند الاعتراف الأولي بالتكلفة. يراعى الارتباط بدرجة العثور على مورد محدد في تحديد عناصر السياسة. الأمثلة غير حصرية.",
            "en": "Initially measure recognised E&E assets at cost. Consider association with finding specific mineral resource when determining policy items. Examples non-exhaustive."
          },
          "ref": "IFRS 6:8–9"
        },
        {
          "title": {
            "ar": "أنواع مؤهلة محتملة",
            "en": "Potential qualifying types"
          },
          "detail": {
            "ar": "اقتناء حقوق الاستكشاف، الدراسة الطبوغرافية والجيوفيزيائية والجيولوجية والجيوكيميائية، الحفر الاستكشافي والخنادق والعينات وتقييم الجدوى. لا تفترض رسملة كل نوع إذا السياسة لا تنص.",
            "en": "Acquisition of rights, topographical/geological/geochemical/geophysical studies, exploration drilling, trenching, sampling, feasibility assessment. Not all types automatically capitalised irrespective of policy."
          },
          "ref": "IFRS 6:9(a)–(f)"
        },
        {
          "title": {
            "ar": "التزامات الإزالة والاستصلاح",
            "en": "Removal and restoration obligations"
          },
          "detail": {
            "ar": "التزامات الإزالة والاستصلاح الناشئة في فترة البحث والتقييم تثبت وفق IAS37؛ يعالج الطرف المدين حسب السياسة/المعيار المنطبق ووقائع نشوء التكلفة، وليس عند الدفع فقط.",
            "en": "Removal/restoration obligations incurred during E&E recognised under IAS37; debit counterpart according to applicable policy/standard and cost-incurrence facts, not only when paid."
          },
          "ref": "IFRS 6:11; IAS 37"
        }
      ],
      "flow": [
        {
          "ar": "اعزل نفقات نطاق E&E.",
          "en": "Isolate E&E in-scope costs."
        },
        {
          "ar": "طبق سياسة الرسملة على كل بند.",
          "en": "Apply capitalisation policy by item."
        },
        {
          "ar": "حدد الالتزام القائم للإزالة وفق IAS37.",
          "en": "Identify existing restoration obligations under IAS37."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "حقوق وتنقيب",
            "en": "Rights and drilling"
          },
          "treatment": {
            "ar": "قد ترسمل وفق السياسة.",
            "en": "May capitalise per policy."
          },
          "ref": "IFRS 6:9"
        },
        {
          "item": {
            "ar": "إدارة عامة غير مرتبطة",
            "en": "Unrelated general admin"
          },
          "treatment": {
            "ar": "لا ترسمل تلقائيًا.",
            "en": "Not automatically capitalised."
          },
          "ref": "IFRS 6:9"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "نفقات منطقة بعد الحق القانوني",
            "en": "Area costs after obtaining rights"
          },
          "prompt": {
            "ar": "حق قانوني لمنطقة محددة حصلت عليه منشأة. قبل إثبات الجدويين أنفقت: حق استكشاف 80,000 ريال، مسح جيوفيزيائي60,000، حفر استكشافي120,000، عينات20,000، ودراسة إمكانية40,000، وإدارة عامة غير مرتبطة15,000. سياستها المؤهلة والمتسقة ترسمل الأنواع الخمسة الأولى المرتبطة مباشرة بمورد محدد كمبلغ تكلفة E&E غير ملموس في هذه الوقائع، وتثبت الإدارة مصروفًا. كلها نقدًا. سجل القيد.",
            "en": "Entity obtained legal exploration rights to specific area. Before both feasibility/viability demonstrable incurs exploration rights SAR80,000, geophysical survey60,000, exploratory drilling120,000, sampling20,000, feasibility study40,000, unrelated general admin15,000. Qualifying consistent policy capitalises first five directly attributable items as intangible E&E cost on facts; administration expensed. All cash paid. Journal."
          },
          "calculation": [
            {
              "math": "80,000 + 60,000 + 120,000 + 20,000 + 40,000 = 320,000"
            },
            {
              "math": "15,000"
            },
            {
              "math": "320,000 + 15,000 = 335,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل E&E غير ملموس",
                "en": "Intangible E&E asset"
              },
              "debit": 320000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف إدارة",
                "en": "Admin expense"
              },
              "debit": 15000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 335000
            }
          ],
          "ref": "IFRS 6:8–9,15–16"
        },
        {
          "title": {
            "ar": "التزام استصلاح ينشأ عند الحفر",
            "en": "Restoration obligation incurred on drilling"
          },
          "prompt": {
            "ar": "بعد الحصول على الحقوق وقبل الجدوى، حفر استكشافي نقدًا100,000 ريال. نتج عنه التزام قانوني حالي برد تأهيل الموقع؛ خروج الموارد مرجح والتقدير موثوق، القيمة الحالية المناسبة IAS37 مقدارها30,000. سياسة E&E المؤهلة تحمل التكلفة المباشرة والالتزام الناتج على الأصل غير الملموس المحدد في هذه الحالة. سجل الاعتراف الأولي فقط، لا فك خصم لاحق.",
            "en": "After legal rights before viability, cash exploratory drilling SAR100,000 incurred. This creates present legal restoration obligation, probable outflow reliably measurable, appropriate IAS37 present value30,000. Qualifying E&E policy includes direct cost and corresponding incurred obligation in identified intangible asset on facts. Journal initial recognition only, no future unwinding."
          },
          "calculation": [
            {
              "math": "100,000"
            },
            {
              "math": "30,000"
            },
            {
              "math": "100,000 + 30,000 = 130,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل E&E",
                "en": "E&E asset"
              },
              "debit": 130000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 100000
            },
            {
              "account": {
                "ar": "مخصص استصلاح",
                "en": "Restoration provision"
              },
              "debit": 0,
              "credit": 30000
            }
          ],
          "ref": "IFRS 6:9,11; IAS 37:14,45"
        }
      ],
      "takeaways": [
        {
          "ar": "القيمة الأولية تكلفة لا قيمة عادلة تلقائية.",
          "en": "Initial measure cost, not automatic FV."
        },
        {
          "ar": "افحص IAS37 عند نشوء التزام.",
          "en": "Assess IAS37 on incurred obligation."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "السياسة تربط تكلفة البحث بالأصول المؤهلة.",
          "en": "Policy links search costs to qualifying assets."
        },
        "trap": {
          "ar": "لا ترسمل كل المصروفات بمجرد الحصول على تصريح.",
          "en": "Do not capitalise all spending merely after permit."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "تكلفة E&E",
              "en": "E&E cost"
            },
            {
              "ar": "مصروف الإدارة",
              "en": "Admin expense"
            },
            {
              "ar": "الإجمالي",
              "en": "Total cash"
            }
          ],
          "why": {
            "ar": "الرسملة تتبع السياسة والارتباط المحدد بالمنطقة؛ الإدارة العامة غير مؤهلة في الوقائع. تصنيف الأصل غير الملموس مفترض حسب طبيعة الحقوق والمعلومات دون معدات منفصلة.",
            "en": "Capitalisation follows policy and specific association; unrelated administration excluded on facts. Intangible classification based on rights/information with no separate equipment assumed."
          }
        },
        {
          "steps": [
            {
              "ar": "تكلفة البحث النقدية",
              "en": "Cash exploration cost"
            },
            {
              "ar": "تكلفة التزام الاستصلاح",
              "en": "Restoration obligation cost"
            },
            {
              "ar": "تكلفة الأصل",
              "en": "Asset cost"
            }
          ],
          "why": {
            "ar": "التزام الاستصلاح مثبت لأنه قائم نتيجة الحفر ويستوفي IAS37، لا لأن كل خطة استصلاح مستقبلية تخلق مخصصًا. التكلفة المقابلة تدخل الأصل حسب السياسة والوقائع. فك الخصم لاحق منفصل.",
            "en": "Restoration liability recognised because drilling creates present qualifying IAS37 obligation, not every future restoration plan. Counterpart capitalised per policy/facts. Later unwinding separate."
          }
        }
      ],
      "exam": {
        "ar": "SHOW أنواع التكلفة والمستبعد والالتزام.",
        "en": "SHOW cost types, exclusions and obligation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs6-classification-tangible",
      "title": {
        "ar": "الأصول الملموسة وغير الملموسة",
        "en": "Tangible and intangible E&E assets"
      },
      "summary": {
        "ar": "تصنف E&E حسب طبيعة الأصول المقتناة وباتساق؛ قد تكون حقوق الحفر غير ملموسة، ومركبة أو جهاز حفر ملموسًا.",
        "en": "Classify consistently by nature of acquired assets; drilling rights may be intangible, vehicle/drill tangible."
      },
      "rules": [
        {
          "title": {
            "ar": "التصنيف",
            "en": "Classification"
          },
          "detail": {
            "ar": "راع طبيعة الأصل، لا النشاط وحده. حق التنقيب/المعلومات عادة غير ملموس؛ المركبات والأجهزة والآلات ملموسة. طبق التصنيف باستمرار.",
            "en": "Assess asset nature not activity alone. Exploration rights/information typically intangible; vehicles/devices/machinery tangible. Apply consistently."
          },
          "ref": "IFRS 6:15–16"
        },
        {
          "title": {
            "ar": "استهلاك أصل ملموس",
            "en": "Consumption of tangible asset"
          },
          "detail": {
            "ar": "إذا استهلك أصل ملموس في تطوير أصل غير ملموس E&E، فإن مبلغ الاستهلاك جزء من تكلفة غير الملموس عند الانطباق. استخدام الملموس لا يحوله إلى غير ملموس.",
            "en": "Where tangible asset consumed in developing intangible E&E asset, consumption amount forms part of intangible cost as applicable. Using tangible asset does not convert it into intangible."
          },
          "ref": "IFRS 6:16"
        },
        {
          "title": {
            "ar": "الفئات المنفصلة",
            "en": "Separate classes"
          },
          "detail": {
            "ar": "تعامل E&E كفئة أصول منفصلة، وتطبق إفصاحات IAS16 أو IAS38 بما يتفق مع التصنيف وفق IFRS6.",
            "en": "Treat E&E as separate asset class and disclose under IAS16 or IAS38 consistently with IFRS6 classification."
          },
          "ref": "IFRS 6:25"
        }
      ],
      "flow": [
        {
          "ar": "حدد طبيعة كل أصل.",
          "en": "Identify each asset nature."
        },
        {
          "ar": "افصل الملموس وغير الملموس.",
          "en": "Separate tangible and intangible."
        },
        {
          "ar": "حدد الاستهلاك المؤهل ضمن التكلفة دون إعادة تصنيف كامل.",
          "en": "Identify qualifying consumption into cost without transferring whole asset."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "حق استكشاف",
            "en": "Exploration right"
          },
          "treatment": {
            "ar": "غير ملموس بحسب طبيعته.",
            "en": "Intangible by nature."
          },
          "ref": "IFRS 6:16"
        },
        {
          "item": {
            "ar": "جهاز مسح",
            "en": "Survey vehicle/device"
          },
          "treatment": {
            "ar": "ملموس حسب طبيعته.",
            "en": "Tangible by nature."
          },
          "ref": "IFRS 6:16"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حقوق ومعدات في المنطقة",
            "en": "Rights and equipment in same area"
          },
          "prompt": {
            "ar": "منشأة اكتسبت حق استكشاف نقدًا100,000 ريال واشترت آلة حفر ملموسة140,000 نقدًا تستخدم حصرًا في المنطقة. السياسة المؤهلة تثبت الاثنين E&E وتفصل الطبيعة. قبل الجدوى لا إهلاك أو استهلاك مستحق في اللحظة المعينة. سجل الاقتناء.",
            "en": "Entity obtains cash exploration right SAR100,000 and buys tangible drilling machine140,000 cash used exclusively in area. Qualifying policy recognises both E&E and separates nature. Before viability, no depreciation/consumption due at acquisition instant. Journal purchase."
          },
          "calculation": [
            {
              "math": "100,000"
            },
            {
              "math": "140,000"
            },
            {
              "math": "100,000 + 140,000 = 240,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل E&E غير ملموس – حق",
                "en": "Intangible E&E – right"
              },
              "debit": 100000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل E&E ملموس – آلة",
                "en": "Tangible E&E – machine"
              },
              "debit": 140000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 240000
            }
          ],
          "ref": "IFRS 6:15–16"
        },
        {
          "title": {
            "ar": "استهلاك آلة لتطوير معلومات جيولوجية",
            "en": "Machine consumed in developing geological information"
          },
          "prompt": {
            "ar": "آلة ملموسة E&E تكلفة 180,000 ريال عمر6 سنوات وصفر متبقي وقسط ثابت، مستهلكة حصريًا خلال سنة في تكوين أصل معلومات E&E غير ملموس تُرسمل تكلفته حسب السياسة. أصل المعلومات الافتتاحي 70,000، لا نفقات أخرى. سجل استهلاك السنة فقط.",
            "en": "Tangible E&E machine cost SAR180,000, six-year life nil residual straight-line, used exclusively during year to develop intangible E&E geological information whose costs capitalised under policy. Opening information asset70,000, no other costs. Journal consumption for year only."
          },
          "calculation": [
            {
              "math": "180,000 ÷ 6 = 30,000"
            },
            {
              "math": "180,000 − 30,000 = 150,000"
            },
            {
              "math": "70,000 + 30,000 = 100,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل E&E غير ملموس",
                "en": "Intangible E&E information"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع إهلاك آلة E&E",
                "en": "Accumulated depreciation – E&E machine"
              },
              "debit": 0,
              "credit": 30000
            }
          ],
          "ref": "IFRS 6:16; IAS 16:48–49"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تحول آلة إلى حق استكشاف بسبب استخدامها.",
          "en": "Do not convert machine into exploration right because used."
        },
        {
          "ar": "الاستهلاك جزء تكلفة أصل آخر حيث مؤهل.",
          "en": "Consumption may form other asset cost if qualifying."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التصنيف يحدد القياس والإفصاح المتوافقين مع الطبيعة.",
          "en": "Classification drives measurement/disclosure by nature."
        },
        "trap": {
          "ar": "لا ترسمل استهلاكًا مرتين.",
          "en": "Do not capitalise consumption twice."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "E&E غير ملموس",
              "en": "Intangible E&E"
            },
            {
              "ar": "E&E ملموس",
              "en": "Tangible E&E"
            },
            {
              "ar": "النقد",
              "en": "Cash"
            }
          ],
          "why": {
            "ar": "الغرض المشترك لا يدمج جميع الأصول في فئة غير ملموسة. الحق غير ملموس والآلة ملموسة؛ لا قيد استهلاك قبل وقوعه في اللحظة المذكورة.",
            "en": "Common purpose does not merge assets into all-intangible class. Right intangible, machine tangible; no consumption at specified acquisition instant."
          }
        },
        {
          "steps": [
            {
              "ar": "استهلاك السنة",
              "en": "Annual consumption"
            },
            {
              "ar": "قيمة الآلة",
              "en": "Machine carrying"
            },
            {
              "ar": "قيمة المعلومات",
              "en": "Information asset"
            }
          ],
          "why": {
            "ar": "الاستهلاك المؤهل يدخل تكلفة المعلومات بدل مصروف في هذه الوقائع. الآلة تبقى ملموسة بصافي150,000؛ لا تحول تكلفتها كاملة إلى أصل غير ملموس.",
            "en": "Qualifying consumption capitalised to information rather than expense on facts. Machine remains tangible net150,000; do not transfer whole cost to intangible."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الفئات وقيمة الاستهلاك والطرف المدين المناسب.",
        "en": "SHOW classes, consumption and appropriate debit."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs6-subsequent-models",
      "title": {
        "ar": "القياس اللاحق ونموذج التكلفة أو إعادة التقييم",
        "en": "Subsequent measurement: cost or revaluation model"
      },
      "summary": {
        "ar": "بعد الاعتراف الأولي اختر التكلفة أو إعادة التقييم طبق IAS16/IAS38 بحسب التصنيف، مع مراعاة شروطهما وتطبيق السياسة المتسقة.",
        "en": "After initial recognition use cost or revaluation model under IAS16/IAS38 consistent with asset classification and their conditions; apply policy consistently."
      },
      "rules": [
        {
          "title": {
            "ar": "نموذج التكلفة",
            "en": "Cost model"
          },
          "detail": {
            "ar": "بعد الاعتراف الأولي يمكن قياس الأصل بالتكلفة ناقص الاستهلاك/الإطفاء المتراكم والانخفاض عند الانطباق، وفق طبيعة الأصل والمعايير ذات الصلة. لا تخلط التكاليف المتراكمة مع القيمة القابلة للاسترداد.",
            "en": "After initial recognition cost less applicable accumulated depreciation/amortisation and impairment under asset nature/relevant rules. Do not confuse accumulated cost with recoverable amount."
          },
          "ref": "IFRS 6:12; IAS 16:30; IAS 38:74"
        },
        {
          "title": {
            "ar": "نموذج إعادة التقييم",
            "en": "Revaluation model"
          },
          "detail": {
            "ar": "إذا طبقته المنشأة فليتسق مع التصنيف وفق IAS16 للملموس أو IAS38 لغير الملموس؛ الأخير يتطلب سوقًا نشطًا لإعادة التقييم وفق IAS38. لا يعترف بزيادة في أي أصل غير ملموس لمجرد تقييم خبير بلا سوق نشط.",
            "en": "If revaluation model used it must be consistent with IAS16 tangible/IAS38 intangible classification; latter requires active market under IAS38. No upward intangible revaluation solely from expert estimate without active market."
          },
          "ref": "IFRS 6:12; IAS 16:31; IAS 38:75,78"
        },
        {
          "title": {
            "ar": "مكان الاعتراف",
            "en": "Presentation"
          },
          "detail": {
            "ar": "تطبق قواعد إعادة التقييم للمعيار المنطبق (OCI للزيادة عادة مع استثناء عكس خسارة سابقة؛ P/L للنقص عادة مع استثناء فائض قائم). لا تستبدل اختبار الانخفاض بسياسة القيمة العادلة.",
            "en": "Follow relevant revaluation rules (increase usually OCI except prior P/L decrease reversal; decrease usually P/L except existing surplus). Do not replace impairment testing with valuation policy."
          },
          "ref": "IAS 16:39–40; IAS 38:85–86; IFRS 6:18"
        }
      ],
      "flow": [
        {
          "ar": "حدد التصنيف والسياسة.",
          "en": "Identify classification/policy."
        },
        {
          "ar": "طبق شروط النموذج المختار.",
          "en": "Apply chosen model criteria."
        },
        {
          "ar": "احسب التغير ومكان الاعتراف.",
          "en": "Compute movement and recognition location."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "ملموس نموذج إعادة تقييم",
            "en": "Tangible revaluation model"
          },
          "treatment": {
            "ar": "IAS16 وفق شروطه.",
            "en": "IAS16 subject to criteria."
          },
          "ref": "IFRS 6:12"
        },
        {
          "item": {
            "ar": "غير ملموس بلا سوق نشط",
            "en": "Intangible without active market"
          },
          "treatment": {
            "ar": "لا إعادة تقييم IAS38 لمجرد تقييم منفرد.",
            "en": "No IAS38 revaluation from standalone appraisal."
          },
          "ref": "IAS 38:75,78"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إعادة تقييم معدات E&E ملموسة",
            "en": "Revaluation of tangible E&E equipment"
          },
          "prompt": {
            "ar": "معدات E&E ملموسة قيمتها الدفترية الصافية قبل إعادة التقييم 200,000 ريال؛ اختارت المنشأة نموذج إعادة التقييم لهذه الفئة طبق IAS16، FV موثوقة250,000 وتعيد تقييم الفئة كلها وبانتظام. لا خسارة سابقة P/L أو ضريبة. سجل زيادة صافي الدفترية فقط، قبل الجدوى التجارية.",
            "en": "Tangible E&E equipment net carrying before revaluation SAR200,000; entity uses IAS16 revaluation model for class, reliably measured FV250,000, entire class regularly revalued. No prior P/L decrease or tax. Journal net carrying increase only, before commercial viability."
          },
          "calculation": [
            {
              "math": "250,000 − 200,000 = 50,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "معدات E&E – صافي إعادة تقييم",
                "en": "E&E equipment – net revaluation"
              },
              "debit": 50000,
              "credit": 0
            },
            {
              "account": {
                "ar": "فائض إعادة تقييم OCI",
                "en": "Revaluation surplus (OCI)"
              },
              "debit": 0,
              "credit": 50000
            }
          ],
          "ref": "IFRS 6:12; IAS 16:31,39"
        },
        {
          "title": {
            "ar": "تقييم حق استكشاف بلا سوق نشط",
            "en": "Appraised exploration right without active market"
          },
          "prompt": {
            "ar": "أصل حق استكشاف غير ملموس قيمته الدفترية150,000 ريال تحت التكلفة. تقييم خبير 210,000 لكن لا سوق نشط، ولا بيانات خسارة انخفاض أو تغيير عمر، ولا تحقق للجدوى الفنية والتجارية معًا. الإدارة تريد إثبات زيادة 60,000. افترض أن سياسة التكلفة صحيحة؛ المطلوب التقييم فقط.",
            "en": "Intangible exploration right carrying SAR150,000 under cost. Expert appraisal210,000 but no active market, no impairment or life-change facts, both technical/commercial viability not yet demonstrable. Management wants uplift60,000. Assume cost policy correct; assess only."
          },
          "calculation": [
            {
              "math": "210,000 − 150,000 = 60,000"
            },
            {
              "math": "150,000 unchanged"
            }
          ],
          "journals": [],
          "ref": "IFRS 6:12; IAS 38:75,78"
        }
      ],
      "takeaways": [
        {
          "ar": "القياس اللاحق يختلف حسب طبيعة الأصل.",
          "en": "Subsequent measurement depends on nature."
        },
        {
          "ar": "لا تعمم IAS16 على حق غير ملموس.",
          "en": "Do not apply IAS16 to intangible right."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اختيار النموذج يتطلب الشروط الصحيحة والاتساق.",
          "en": "Model selection requires proper criteria and consistency."
        },
        "trap": {
          "ar": "تقييم الخبير ليس سوقًا نشطًا بذاته.",
          "en": "Expert appraisal not active market itself."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "فرق إعادة التقييم",
              "en": "Revaluation increase"
            }
          ],
          "why": {
            "ar": "طالما الأصل ملموس وشروط IAS16 متحققة، زيادة50,000 في OCI وفق الوقائع لا إيراد استخراج. تظل الفئة E&E؛ يراعى اختبار الانخفاض عند المؤشرات.",
            "en": "Tangible and IAS16 conditions satisfied, so gain50,000 OCI not extraction revenue. Remains E&E; assess impairment indicators."
          }
        },
        {
          "steps": [
            {
              "ar": "زيادة مقترحة",
              "en": "Proposed uplift"
            },
            {
              "ar": "القيمة المثبتة",
              "en": "Recognised carrying amount"
            }
          ],
          "why": {
            "ar": "لا إعادة تقييم دون سوق نشط وفق IAS38، والتكلفة لا تسمح بزيادة لمجرد تقييم خبير. لا قيد في هذه الوقائع؛ إذا ظهر مؤشر انخفاض تجرى IAS36 وفق IFRS6.",
            "en": "IAS38 revaluation requires active market; cost model cannot uplift solely from appraisal. No entry on facts; if impairment indicator arises apply IAS36 under IFRS6."
          }
        }
      ],
      "exam": {
        "ar": "SHOW النموذج والشروط والقيمة وأثر العرض.",
        "en": "SHOW model, criteria, amount and presentation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs6-impairment-triggers",
      "title": {
        "ar": "مؤشرات انخفاض E&E الخاصة",
        "en": "Specific E&E impairment indicators"
      },
      "summary": {
        "ar": "يختبر الأصل عند وقائع أو ظروف تشير إلى تجاوز الدفترية مبلغ الاسترداد؛ تستخدم مؤشرات IFRS6:20 بدل IAS36:8–17 للأصل المشمول فقط، ثم يقاس الانخفاض طبق IAS36.",
        "en": "Test E&E when facts/circumstances suggest carrying exceeds recoverable. IFRS6:20 indicators replace IAS36:8–17 for this asset class only; ensuing measurement follows IAS36."
      },
      "rules": [
        {
          "title": {
            "ar": "حقوق التنقيب",
            "en": "Exploration rights"
          },
          "detail": {
            "ar": "من المؤشرات انتهاء الحق أثناء الفترة أو توقع انتهائه قريبًا مع عدم توقع التجديد. ليس لكل حق منتهي تلقائيًا مبلغ خسارة كامل؛ قس الاسترداد.",
            "en": "Indicator right expired during period or expires soon and not expected to be renewed. Not automatic full loss for every expiry; measure recovery."
          },
          "ref": "IFRS 6:20(a)"
        },
        {
          "title": {
            "ar": "ميزانية ونتائج البحث",
            "en": "Budget and exploration results"
          },
          "detail": {
            "ar": "عدم التخطيط أو الموازنة لنفقات جوهرية إضافية على المنطقة؛ أو لم يسفر البحث عن كميات قابلة للاستخراج تجاريًا وقررت المنشأة وقف هذه الأنشطة.",
            "en": "Substantive further expenditures not budgeted/planned; or exploration not resulting in commercially viable quantities and entity decides to discontinue."
          },
          "ref": "IFRS 6:20(b)–(c)"
        },
        {
          "title": {
            "ar": "بيانات عدم الاسترداد",
            "en": "Non-recovery data"
          },
          "detail": {
            "ar": "توجد بيانات كافية تشير إلى أن الدفترية غير مرجح استردادها بالكامل حتى لو كان التطوير محتملًا، سواء بالاستخدام الناجح أو البيع. القائمة ليست حصرية. يقاس ويعرض ويفصح عن الانخفاض وفق IAS36 مع قاعدة تخصيص IFRS6.",
            "en": "Sufficient data indicate carrying unlikely to be recovered fully even if development likely, through successful development or sale. List non-exhaustive. Measure/present/disclose impairment under IAS36 subject to IFRS6 allocation rule."
          },
          "ref": "IFRS 6:18–21"
        }
      ],
      "flow": [
        {
          "ar": "افحص المؤشرات الأربعة وغيرها.",
          "en": "Assess four indicators and others."
        },
        {
          "ar": "حدد مستوى الاختبار المناسب.",
          "en": "Select appropriate testing level."
        },
        {
          "ar": "احسب IAS36: الأعلى من FV ناقص تكاليف الاستبعاد وVIU.",
          "en": "Compute IAS36 higher FVLCD/VIU."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "قرار وقف استكشاف غير مجدٍ",
            "en": "Decision to stop unsuccessful E&E"
          },
          "treatment": {
            "ar": "مؤشر اختبار، لا رسملة أخرى تلقائية.",
            "en": "Trigger test, not ongoing automatic capitalisation."
          },
          "ref": "IFRS 6:20(c)"
        },
        {
          "item": {
            "ar": "بيانات استرداد ناقص",
            "en": "Evidence of partial recovery"
          },
          "treatment": {
            "ar": "اختبر حتى لو التطوير محتمل.",
            "en": "Test even if development likely."
          },
          "ref": "IFRS 6:20(d)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حق ينتهي دون تجديد ومبلغ استرداد",
            "en": "Expiring right without renewal and recoverable amount"
          },
          "prompt": {
            "ar": "أصل E&E غير ملموس تحت التكلفة 280,000 ريال، الحق ينتهي قريبًا ولا يتوقع تجديده؛ يوجد مع ذلك حق في بيع البيانات الجيولوجية بهامش محدد. FVLCD الموثوقة 90,000 وVIU 60,000 ضمن مستوى اختبار مناسب وفق السياسة؛ لا شهرة أو فائض إعادة تقييم أو ضريبة. احسب قيد الانخفاض فقط.",
            "en": "Cost-model intangible E&E asset SAR280,000, right expires soon and renewal not expected; however geological data sale rights have specific residual benefit. Reliable FVLCD90,000 and VIU60,000 at appropriate testing level under policy; no goodwill/revaluation surplus/tax. Journal impairment only."
          },
          "calculation": [
            {
              "math": "max(90,000, 60,000) = 90,000"
            },
            {
              "math": "280,000 − 90,000 = 190,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة انخفاض E&E",
                "en": "E&E impairment loss (P/L)"
              },
              "debit": 190000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع انخفاض E&E",
                "en": "Accumulated impairment E&E"
              },
              "debit": 0,
              "credit": 190000
            }
          ],
          "ref": "IFRS 6:18–20(a); IAS 36:18,59"
        }
      ],
      "takeaways": [
        {
          "ar": "المؤشرات ليست حصرية.",
          "en": "Indicator list not exhaustive."
        },
        {
          "ar": "اختبر إذا بيانات الاسترداد ناقصة حتى قبل قرار التوقف.",
          "en": "Test under non-recovery evidence even before cessation decision."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الاختبار يحد من إبقاء نفقات استكشاف غير قابلة للاسترداد.",
          "en": "Test prevents retention of unrecoverable exploration costs."
        },
        "trap": {
          "ar": "لا تعتبر عدم تجديد الحق خسارة كاملة دائمًا.",
          "en": "Do not assume non-renewal always total impairment."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المبلغ القابل للاسترداد",
              "en": "Recoverable amount"
            },
            {
              "ar": "خسارة الانخفاض",
              "en": "Impairment loss"
            }
          ],
          "why": {
            "ar": "انتهاء الحق دون تجديد مؤشر، لكن القيمة القابلة للاسترداد تشمل منافع البيانات المملوكة وفق الواقع. لا تشطب 280,000 كلها عند وجود استرداد90,000. IFRS6 يحدد المؤشر وIAS36 القياس.",
            "en": "Expiry without renewal triggers test, but recovery includes owned data benefits. Do not write off all280,000 when recoverable90,000. IFRS6 governs trigger, IAS36 measurement."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN المؤشر ثم SHOW المبلغ القابل للاسترداد والخسارة.",
        "en": "EXPLAIN trigger then SHOW recoverable amount/loss."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs6-cgu-unit",
      "title": {
        "ar": "مستوى وحدة توليد النقد وحد القطاع",
        "en": "CGU testing level and operating segment limit"
      },
      "summary": {
        "ar": "تحدد المنشأة سياسة لتخصيص E&E لوحدات توليد النقد أو مجموعات منها لأغراض الانخفاض؛ لا تكون الوحدة أو المجموعة أكبر من قطاع تشغيلي حسب IFRS8.",
        "en": "Establish policy allocating E&E to CGUs/groups for impairment; each unit/group no larger than operating segment under IFRS8."
      },
      "rules": [
        {
          "title": {
            "ar": "التخصيص المسموح",
            "en": "Permitted allocation"
          },
          "detail": {
            "ar": "تحدد السياسة مستوى تخصيص E&E لوحدات توليد نقد أو مجموعاتها باتساق، ولا يتجاوز أي مستوى قطاعًا تشغيليًا محددًا وفق IFRS8. الحد قطاع تشغيلي، لا قطاعات تقرير مجمعة.",
            "en": "Set consistent policy to allocate E&E to CGUs/groups; no level larger than operating segment defined under IFRS8. Limit operating segment, not aggregated reportable segments."
          },
          "ref": "IFRS 6:21–22; IFRS 8:5"
        },
        {
          "title": {
            "ar": "الاختبار",
            "en": "Testing"
          },
          "detail": {
            "ar": "بعد التخصيص حسب IFRS6، طبق IAS36 على قياس خسارة الانخفاض وتوزيعها وإفصاحها؛ لا تجمع أصول قطاعات مختلفة لمجرد تعويض خسائر منطقة بأخرى.",
            "en": "After IFRS6 allocation apply IAS36 to measuring, allocating and disclosing impairment; do not combine separate operating segments to offset loss in one with another."
          },
          "ref": "IFRS 6:18,21; IAS 36"
        },
        {
          "title": {
            "ar": "السياسة لا تعني أكبر مستوى",
            "en": "Policy not automatically largest level"
          },
          "detail": {
            "ar": "إمكانية تجميع وحدات لا تفرض استخدام قطاع كامل؛ اختر سياسة مبررة ومتسقة مع الحد. إذا ثبتت الجدوى الفنية والتجارية يعاد التصنيف بعد الاختبار المطلوب.",
            "en": "Permission to group CGUs does not require whole segment; use justified consistent policy within limit. When feasibility and viability demonstrable reclassify after required test."
          },
          "ref": "IFRS 6:17,21"
        }
      ],
      "flow": [
        {
          "ar": "ارسم القطاعات التشغيلية ووحدات البحث.",
          "en": "Map operating segments and exploration units."
        },
        {
          "ar": "طبق مستوى سياسة E&E ضمن الحد.",
          "en": "Apply E&E policy level within limit."
        },
        {
          "ar": "احسب كل اختبار على حدة.",
          "en": "Compute each test separately."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "عدة CGUs داخل قطاع",
            "en": "CGUs within one segment"
          },
          "treatment": {
            "ar": "يجوز التجميع وفق سياسة مبررة.",
            "en": "May group under supported policy."
          },
          "ref": "IFRS 6:21"
        },
        {
          "item": {
            "ar": "قطاعان مختلفان",
            "en": "Two different operating segments"
          },
          "treatment": {
            "ar": "لا مجموعة اختبار مشتركة أكبر من القطاع.",
            "en": "No combined test exceeding segment cap."
          },
          "ref": "IFRS 6:21"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "اختبار وحدتين دون مقاصة قطاعية",
            "en": "Two testing groups without cross-segment offset"
          },
          "prompt": {
            "ar": "عنصران E&E على التكلفة في قطاعين تشغيليين مستقلين، سياسة التخصيص تستخدم مجموعات مناسبة داخل كل قطاع. القطاع A: مجموعة اختبار أصول E&E فقط 300,000 ريال واسترداد220,000؛ القطاع B: مجموعة مماثلة 200,000 واسترداد270,000. ظهرت مؤشرات اختبار لكليهما، لا شهرة أو فائض أو ضريبة، ولا أصول غير E&E في المثال. مدير يقترح دمجهما في اختبار واحد. سجل الخسارة الصحيحة.",
            "en": "Cost-model E&E in two distinct operating segments; allocation policy uses appropriate groups within each segment. Segment A testing group E&E only SAR300,000/recoverable220,000; B similar group200,000/recoverable270,000. Both triggered tests, no goodwill/surplus/tax, no other assets. Manager proposes combined test. Journal correct impairment."
          },
          "calculation": [
            {
              "math": "300,000 − 220,000 = 80,000"
            },
            {
              "math": "max(200,000 − 270,000, 0) = 0"
            },
            {
              "math": "500,000 − 490,000 = 10,000 (not used)"
            },
            {
              "math": "220,000 + 200,000 = 420,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة انخفاض E&E – A",
                "en": "E&E impairment loss – A"
              },
              "debit": 80000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع انخفاض E&E – A",
                "en": "Accumulated impairment E&E – A"
              },
              "debit": 0,
              "credit": 80000
            }
          ],
          "ref": "IFRS 6:21; IFRS 8:5; IAS 36"
        }
      ],
      "takeaways": [
        {
          "ar": "الحد قطاع تشغيلي لا تجميع قطاعات تقرير.",
          "en": "Cap operating segment not aggregation of reportable segments."
        },
        {
          "ar": "لا تعوض انخفاض قطاع بفائض آخر.",
          "en": "Do not offset one segment loss with another headroom."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التجميع المحدود يعكس صعوبة التدفقات المستقلة في مرحلة البحث.",
          "en": "Limited grouping reflects difficulty of independent cash flows during exploration."
        },
        "trap": {
          "ar": "لا تختبر الشركة كلها إذا عدة قطاعات تشغيلية.",
          "en": "Do not test whole company where multiple operating segments."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "خسارة A",
              "en": "A impairment"
            },
            {
              "ar": "خسارة B",
              "en": "B impairment"
            },
            {
              "ar": "التجميع غير المسموح",
              "en": "Prohibited combined result"
            },
            {
              "ar": "القيمة الختامية المجمعة",
              "en": "Combined reporting carrying"
            }
          ],
          "why": {
            "ar": "الحد قطاع تشغيلي، فلا يمتص فائض B خسارة A. لا تعترف بمكسب70,000 في B من مجرد الاسترداد الأعلى. القيد80,000، وليس10,000؛ الختام420,000.",
            "en": "Cap operating segment: B headroom cannot absorb A loss. No gain70,000 in B merely from higher recovery. Entry80,000 not10,000; closing420,000."
          }
        }
      ],
      "exam": {
        "ar": "SHOW كل مجموعة وخسارتها ثم EXPLAIN الحد.",
        "en": "SHOW each group/loss then EXPLAIN cap."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs6-reclassification",
      "title": {
        "ar": "إعادة التصنيف بعد إثبات الجدوى",
        "en": "Reclassification once feasibility/viability demonstrable"
      },
      "summary": {
        "ar": "لا يعود الأصل مصنفًا E&E عند إمكانية إثبات الجدوى الفنية والتجارية للاستخراج معًا. اختبر الانخفاض واعترف به قبل إعادة التصنيف.",
        "en": "No longer classify E&E once technical feasibility and commercial viability both demonstrable. Assess and recognise impairment before reclassification."
      },
      "rules": [
        {
          "title": {
            "ar": "التوقيت",
            "en": "Timing"
          },
          "detail": {
            "ar": "لا يعود الأصل E&E عندما يمكن إثبات الجدويين الفنية والتجارية لا مجرد قرار الإدارة أن المشروع واعد. افصل نفقات ما بعد التاريخ عن نطاق IFRS6.",
            "en": "Ceases E&E when both feasibility and viability demonstrable, not merely managerial belief project promising. Remove subsequent expenditure from IFRS6 scope."
          },
          "ref": "IFRS 6:5(b),17"
        },
        {
          "title": {
            "ar": "انخفاض قبل إعادة التصنيف",
            "en": "Test before reclassification"
          },
          "detail": {
            "ar": "تقييم الانخفاض واجب قبل إعادة التصنيف والاعتراف بأي خسارة، حتى لا تنتقل تكلفة غير قابلة للاسترداد إلى المرحلة التالية. طبق IAS36 والحدود المناسبة.",
            "en": "Assess and recognise impairment before reclassification so unrecoverable costs do not carry to next stage. Apply IAS36 and appropriate testing unit."
          },
          "ref": "IFRS 6:17–18"
        },
        {
          "title": {
            "ar": "المعيار التالي",
            "en": "Next standard"
          },
          "detail": {
            "ar": "حافظ على الدفترية بعد الانخفاض وأعد التصنيف إلى فئة التطوير المناسبة طبقًا للمعايير والسياسة المنطبقة، مع مراعاة استثناءات نطاق IAS16/IAS38. IFRS6 لا يفرض نموذجًا شاملًا للتطوير والاستخراج اللاحق.",
            "en": "Retain post-impairment carrying and reclassify to appropriate development class under applicable standards/policy considering IAS16/IAS38 scope exclusions. IFRS6 does not prescribe comprehensive subsequent development/extraction accounting."
          },
          "ref": "IFRS 6:5,10,17; IAS 8"
        }
      ],
      "flow": [
        {
          "ar": "وثق ثبوت الجدويين.",
          "en": "Document both feasibility/viability."
        },
        {
          "ar": "اختبر الانخفاض قبل النقل.",
          "en": "Test impairment before transfer."
        },
        {
          "ar": "أعد تصنيف القيمة الصافية فقط.",
          "en": "Reclassify net post-test amount only."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "التوقع الفني وحده",
            "en": "Technical prospect alone"
          },
          "treatment": {
            "ar": "لا ينهي المرحلة دون التجارية.",
            "en": "Does not end phase absent commercial viability."
          },
          "ref": "IFRS 6:17"
        },
        {
          "item": {
            "ar": "الجدويان مثبتتان",
            "en": "Both demonstrable"
          },
          "treatment": {
            "ar": "اختبار ثم إعادة التصنيف.",
            "en": "Test then reclassify."
          },
          "ref": "IFRS 6:17"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "انتهاء التقييم مع انخفاض قبل النقل",
            "en": "End of E&E with impairment before transfer"
          },
          "prompt": {
            "ar": "أصل E&E غير ملموس نموذج تكلفة 500,000 ريال. في 1 أكتوبر أثبتت دراسات موثقة الجدوى الفنية والتجارية معًا. اختبار الانخفاض قبل النقل: FV ناقص تكاليف الاستبعاد 410,000، VIU 440,000، دون شهرة/فائض أو ضريبة. السياسة المنطبقة بعد التقييم تحدد فئة أصل تطوير غير ملموس مناسبة، والتكاليف اللاحقة منفصلة. سجل الانخفاض وإعادة التصنيف بالقيمة الصافية، لا نفقات لاحقة.",
            "en": "Cost-model intangible E&E asset SAR500,000. On 1 October documented studies establish both technical feasibility and commercial viability. Pre-transfer impairment test FVLCD410,000, VIU440,000, no goodwill/surplus/tax. Applicable post-evaluation policy identifies appropriate intangible development class, subsequent costs separate. Journal impairment then net reclassification, no later expenditures."
          },
          "calculation": [
            {
              "math": "max(410,000, 440,000) = 440,000"
            },
            {
              "math": "500,000 − 440,000 = 60,000"
            },
            {
              "math": "440,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة انخفاض E&E",
                "en": "E&E impairment loss"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل E&E – انخفاض",
                "en": "E&E asset impairment"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "أصل تطوير مناسب",
                "en": "Appropriate development asset"
              },
              "debit": 440000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل E&E صافي",
                "en": "E&E asset net"
              },
              "debit": 0,
              "credit": 440000
            }
          ],
          "ref": "IFRS 6:17–18; IAS 36:18,59"
        }
      ],
      "takeaways": [
        {
          "ar": "الانخفاض سابق على إعادة التصنيف.",
          "en": "Impairment precedes reclassification."
        },
        {
          "ar": "لا تمتد سياسة E&E بعد ثبوت الجدوى.",
          "en": "E&E policy does not extend after viability."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اختبار ما قبل النقل يمنع تضخيم أصل التطوير.",
          "en": "Pre-transfer test prevents inflated development asset."
        },
        "trap": {
          "ar": "لا تنقل قيمة قبل خصم الخسارة.",
          "en": "Do not transfer pre-impairment carrying."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الاسترداد",
              "en": "Recoverable amount"
            },
            {
              "ar": "الخسارة قبل النقل",
              "en": "Pre-transfer impairment"
            },
            {
              "ar": "القيمة المنقولة",
              "en": "Transferred carrying"
            }
          ],
          "why": {
            "ar": "يختبر قبل الانتقال ويعترف بخسارة60,000 حتى يبقى 440,000 فقط للتطوير. تاريخ 1 أكتوبر ينهي نطاق IFRS6 للمصاريف التالية؛ لا تفترض قياس FV جديدًا عند إعادة التصنيف ولا تكرر الخسارة.",
            "en": "Test before transition and recognise loss60,000 so only440,000 moves to development. 1 October ends IFRS6 for further costs. No automatic FV remeasurement on transfer or duplicate loss."
          }
        }
      ],
      "exam": {
        "ar": "SHOW تاريخ التغير والاسترداد والخسارة والقيمة المنقولة.",
        "en": "SHOW change date, recovery, loss and transfer amount."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs6-disclosures",
      "title": {
        "ar": "الإفصاح عن أنشطة البحث والتقييم",
        "en": "Exploration and evaluation disclosures"
      },
      "summary": {
        "ar": "تفصح المنشأة عن معلومات تحدد وتوضح المبالغ الناتجة عن E&E وسياساتها، وتعامل الأصول كفئة منفصلة حسب طبيعتها.",
        "en": "Disclose information identifying and explaining E&E financial amounts and policies, treating assets as separate class consistent with nature."
      },
      "rules": [
        {
          "title": {
            "ar": "السياسة والمبالغ",
            "en": "Policy and amounts"
          },
          "detail": {
            "ar": "أفصح عن سياسة نفقات E&E بما فيها الاعتراف بأصول E&E، ومبالغ الأصول والخصوم والدخل والمصروف والتدفقات التشغيلية والاستثمارية الناشئة عن الأنشطة.",
            "en": "Disclose E&E expenditure policies including recognition of E&E assets, and amounts of assets, liabilities, income, expenses and operating/investing cash flows from activities."
          },
          "ref": "IFRS 6:23–24"
        },
        {
          "title": {
            "ar": "الفئة المنفصلة",
            "en": "Separate class"
          },
          "detail": {
            "ar": "تعامل مع E&E كفئة منفصلة وتقدم إفصاحات IAS16 أو IAS38 بحسب تصنيفها، دون اختلاط بأصول التطوير والإنتاج.",
            "en": "Treat E&E as separate class and give IAS16/IAS38 disclosures consistent with classification, not combined indiscriminately with development/production assets."
          },
          "ref": "IFRS 6:25"
        },
        {
          "title": {
            "ar": "الانخفاض",
            "en": "Impairment disclosure"
          },
          "detail": {
            "ar": "تطبق متطلبات IAS36 لقياس وعرض وإفصاح الخسائر بعد مؤشرات IFRS6. الإفصاح عن المصروف والتدفق لا يقتضي تكرار القيود التي أثبتت سابقًا.",
            "en": "Apply IAS36 measurement, presentation and disclosure of resulting losses after IFRS6 indicators. Disclosure of expense/cash flows does not duplicate previously posted entries."
          },
          "ref": "IFRS 6:18,23–25; IAS 36"
        }
      ],
      "flow": [
        {
          "ar": "صالح الأصول الملموسة وغير الملموسة لكل فئة.",
          "en": "Reconcile tangible/intangible balances."
        },
        {
          "ar": "حدد الخصوم والدخل والمصروف والتدفقات.",
          "en": "Identify liabilities, income, expense and cash flows."
        },
        {
          "ar": "أفصح السياسة والانخفاض دون قيد إضافي.",
          "en": "Disclose policy/impairment without extra journal."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إنفاق مرسمل نقدًا",
            "en": "Capitalised cash expenditure"
          },
          "treatment": {
            "ar": "استثمار عادة وفق IAS7 حيث يحقق معيار أصل مثبت.",
            "en": "Generally investing under IAS7 where expenditure results in recognised asset."
          },
          "ref": "IAS 7:16"
        },
        {
          "item": {
            "ar": "إنفاق مصروف نقدًا",
            "en": "Expensed cash expenditure"
          },
          "treatment": {
            "ar": "تشغيل عادة حسب طبيعة التدفق.",
            "en": "Generally operating based on cash flow nature."
          },
          "ref": "IAS 7:14"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مصالحة إفصاح أصول E&E والتدفقات",
            "en": "E&E asset roll-forward and cash flow disclosures"
          },
          "prompt": {
            "ar": "جميع القيود مثبتة: أصل E&E ملموس افتتاحي100,000 ريال وإضافات نقدية40,000 واستهلاك10,000 أُدخل تكلفة أصل غير ملموس حسب السياسة دون مصروف، أصل غير ملموس افتتاحي160,000 وإضافات نقدية60,000 تشمل تكاليف مؤهلة، وتكاليف استصلاح غير نقدية20,000 مقابل مخصص قائم، والاستهلاك المحول10,000، وانخفاض غير ملموس30,000. مصروف مسوح نقدي25,000، لا دخل أو خصوم أخرى من المرحلة. احسب إفصاح الأصول والمخصص والمصروف والتدفقات بافتراض تصنيف النقد المرسمل استثماري والنقد المصروف تشغيلي.",
            "en": "All entries posted: opening tangible E&E SAR100,000, cash additions40,000, depreciation consumption10,000 capitalised into intangible per policy not expense. Opening intangible160,000, qualifying cash additions60,000, noncash restoration cost20,000 against provision, transferred consumption10,000, intangible impairment30,000. Cash survey expense25,000, no income or other phase liabilities. Compute asset/provision/expense/cash flow disclosures assuming capitalised cash investing, expensed cash operating."
          },
          "calculation": [
            {
              "math": "100,000 + 40,000 − 10,000 = 130,000"
            },
            {
              "math": "160,000 + 60,000 + 20,000 + 10,000 − 30,000 = 220,000"
            },
            {
              "math": "130,000 + 220,000 = 350,000"
            },
            {
              "math": "25,000 + 30,000 = 55,000"
            },
            {
              "math": "40,000 + 60,000 = 100,000"
            },
            {
              "math": "25,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 6:23–25; IAS 7:14,16"
        }
      ],
      "takeaways": [
        {
          "ar": "اعرض الأصول كفئات منفصلة.",
          "en": "Show E&E as separate asset classes."
        },
        {
          "ar": "لا تخلط غير النقد بالتدفق النقدي.",
          "en": "Do not include noncash in cash flows."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الإفصاح يساعد المستخدم على فهم سياسة البحث ومبالغها.",
          "en": "Disclosure explains search policy and related amounts."
        },
        "trap": {
          "ar": "لا تكرر مصروف الاستهلاك المرسمل.",
          "en": "Do not duplicate capitalised consumption as expense."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الملموس الختامي",
              "en": "Closing tangible"
            },
            {
              "ar": "غير الملموس الختامي",
              "en": "Closing intangible"
            },
            {
              "ar": "إجمالي الأصول",
              "en": "Asset total"
            },
            {
              "ar": "المصروف",
              "en": "Expense"
            },
            {
              "ar": "التدفق الاستثماري الخارج",
              "en": "Investing cash outflow"
            },
            {
              "ar": "التدفق التشغيلي الخارج",
              "en": "Operating cash outflow"
            }
          ],
          "why": {
            "ar": "أظهر الملموس130,000 وغير الملموس220,000 والمخصص20,000، مصروف55,000، دخل صفر، نقد استثماري100,000 وتشغيلي25,000 خارج. تكاليف الاستصلاح20,000 غير نقدية، والاستهلاك10,000 نقل داخلي وليس مصروفًا أو نقدًا. لا قيد لأن القيود مثبتة.",
            "en": "Show tangible130,000/intangible220,000, provision20,000, expense55,000, nil income, investing cash100,000/operating25,000 outflows. Restoration20,000 noncash, consumption10,000 internal cost transfer not expense or cash. No journal as posted."
          }
        }
      ],
      "exam": {
        "ar": "SHOW المصالحة والأرصدة والمصروف والتدفقات.",
        "en": "SHOW reconciliation, balances, expenses and cash flows."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
