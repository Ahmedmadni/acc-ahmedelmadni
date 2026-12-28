import type { IfrsTopic } from "./ifrs-topic-workbooks";
/** Original bilingual IFRS20 future supplementary cases, effective 2029, not independent current DipIFR scope. */
export const ifrs20Topics = [
  {
    "sheet": {
      "id": "ifrs20-scope",
      "title": {
        "ar": "النطاق والاتفاق الملزم",
        "en": "Scope and enforceable agreement"
      },
      "summary": {
        "ar": "موضوع مستقبلي: اتفاق تنظيمي ملزم ينتج اختلاف توقيت.",
        "en": "Future topic: enforceable regulatory agreement produces timing differences."
      },
      "rules": [
        {
          "title": {
            "ar": "اختبار الاتفاق",
            "en": "Agreement test"
          },
          "detail": {
            "ar": "حدد جهة تنظيمية واتفاقا يحدد التعرفة وحقوقا والتزامات قابلة للإنفاذ.",
            "en": "Identify regulator, tariff-setting agreement and enforceable rights and obligations."
          },
          "ref": "IFRS 20 Project Summary pp7–8"
        },
        {
          "title": {
            "ar": "استثناء التأمين",
            "en": "Insurance exception"
          },
          "detail": {
            "ar": "لا تطبق على الأرصدة الناشئة من تنظيم أقساط عقود IFRS17.",
            "en": "Exclude balances arising from regulation of IFRS17 premiums."
          },
          "ref": "IFRS 20 Project Summary p7"
        }
      ],
      "flow": [
        {
          "ar": "موضوع مستقبلي: اتفاق تنظيمي ملزم ينتج اختلاف توقيت.",
          "en": "Future topic: enforceable regulatory agreement produces timing differences."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا يكفي وجود سقف سعر دون اتفاق وفارق توقيت.",
          "en": "A price cap alone is insufficient without agreement and timing difference."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "اختبار الاتفاق",
            "en": "Agreement test"
          },
          "treatment": {
            "ar": "حدد جهة تنظيمية واتفاقا يحدد التعرفة وحقوقا والتزامات قابلة للإنفاذ.",
            "en": "Identify regulator, tariff-setting agreement and enforceable rights and obligations."
          },
          "ref": "IFRS 20 Project Summary pp7–8"
        },
        {
          "item": {
            "ar": "استثناء التأمين",
            "en": "Insurance exception"
          },
          "treatment": {
            "ar": "لا تطبق على الأرصدة الناشئة من تنظيم أقساط عقود IFRS17.",
            "en": "Exclude balances arising from regulation of IFRS17 premiums."
          },
          "ref": "IFRS 20 Project Summary p7"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تحديد النطاق",
            "en": "Scope classification"
          },
          "prompt": {
            "ar": "مرفق مياه لديه حق تنظيمي ملزم في تعويض 45,000 لخدمات سابقة بتعرفة المستقبل؛ شركة تأمين لديها تعرفة أقساط IFRS17 منظمة 25,000. افترض تطبيق IFRS20 مستقبلا وحدد النطاق.",
            "en": "Water utility has enforceable future tariff compensation 45,000 for prior supply; insurer has regulated IFRS17 premiums 25,000. Assume future IFRS20 application and classify scope."
          },
          "calculation": [
            {
              "math": "45,000"
            },
            {
              "math": "25,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 20 Project Summary p7"
        }
      ],
      "takeaways": [
        {
          "ar": "موضوع مستقبلي: اتفاق تنظيمي ملزم ينتج اختلاف توقيت.",
          "en": "Future topic: enforceable regulatory agreement produces timing differences."
        },
        {
          "ar": "لا يكفي وجود سقف سعر دون اتفاق وفارق توقيت.",
          "en": "A price cap alone is insufficient without agreement and timing difference."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "موضوع مستقبلي: اتفاق تنظيمي ملزم ينتج اختلاف توقيت.",
          "en": "Future topic: enforceable regulatory agreement produces timing differences."
        },
        "trap": {
          "ar": "لا يكفي وجود سقف سعر دون اتفاق وفارق توقيت.",
          "en": "A price cap alone is insufficient without agreement and timing difference."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المبلغ قيد اختبار IFRS20.",
              "en": "Amount subject to IFRS20 assessment."
            },
            {
              "ar": "المبلغ خارج النطاق بسبب IFRS17.",
              "en": "IFRS17 premium scope exclusion."
            }
          ],
          "why": {
            "ar": "التصنيف ليس قياسا كاملا ولا قيدا.",
            "en": "Classification is not full measurement or posting."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: موضوع مستقبلي: اتفاق تنظيمي ملزم ينتج اختلاف توقيت. لا يكفي وجود سقف سعر دون اتفاق وفارق توقيت.",
        "en": "Supplementary, not independently examined: Future topic: enforceable regulatory agreement produces timing differences. A price cap alone is insufficient without agreement and timing difference."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs20-total-compensation",
      "title": {
        "ar": "التعويض الكلي المسموح",
        "en": "Total allowed compensation"
      },
      "summary": {
        "ar": "حدد التعويض عن الخدمة التنظيمية في الفترة لا مجرد الفاتورة.",
        "en": "Identify compensation attributable to regulatory service in period, not simply billing."
      },
      "rules": [
        {
          "title": {
            "ar": "العلاقة مع الإيراد",
            "en": "Revenue relationship"
          },
          "detail": {
            "ar": "طبق IFRS15 أولا ثم حدد الفارق التنظيمي.",
            "en": "Apply IFRS15 first, then identify regulatory difference."
          },
          "ref": "IFRS 20 Project Summary pp9–10"
        },
        {
          "title": {
            "ar": "مكونات التعويض",
            "en": "Components"
          },
          "detail": {
            "ar": "التكاليف المسموحة والحوافز والعائد التنظيمي والتضخم حسب شروط الاتفاق وفترة نشوئها.",
            "en": "Allowable costs, incentives, regulatory returns and inflation per agreement and relevant period."
          },
          "ref": "IFRS 20 Project Summary p11"
        }
      ],
      "flow": [
        {
          "ar": "حدد التعويض عن الخدمة التنظيمية في الفترة لا مجرد الفاتورة.",
          "en": "Identify compensation attributable to regulatory service in period, not simply billing."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تعترف بحافز غير مكتسب لمجرد توقعه.",
          "en": "Do not recognize an unearned incentive merely on expectation."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "العلاقة مع الإيراد",
            "en": "Revenue relationship"
          },
          "treatment": {
            "ar": "طبق IFRS15 أولا ثم حدد الفارق التنظيمي.",
            "en": "Apply IFRS15 first, then identify regulatory difference."
          },
          "ref": "IFRS 20 Project Summary pp9–10"
        },
        {
          "item": {
            "ar": "مكونات التعويض",
            "en": "Components"
          },
          "treatment": {
            "ar": "التكاليف المسموحة والحوافز والعائد التنظيمي والتضخم حسب شروط الاتفاق وفترة نشوئها.",
            "en": "Allowable costs, incentives, regulatory returns and inflation per agreement and relevant period."
          },
          "ref": "IFRS 20 Project Summary p11"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حافز أداء مؤجل",
            "en": "Delayed performance incentive"
          },
          "prompt": {
            "ar": "تعويض خدمة الفترة 310,000 يشمل حافزا تحقق 30,000 يدخل التعرفة العام القادم؛ إيراد IFRS15 المسجل 280,000. حق قائم ومؤكد ومبلغ القياس 30,000 (أثر الخصم غير جوهري). حساب الأثر فقط.",
            "en": "Current service compensation 310,000 includes earned 30,000 performance incentive entering next-year tariff; recorded IFRS15 revenue 280,000. Established right, measured at 30,000 (immaterial discount effect). Calculate impact only."
          },
          "calculation": [
            {
              "math": "310,000 - 280,000 = 30,000"
            },
            {
              "math": "280,000 + 30,000 = 310,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 20 Project Summary pp9–11"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد التعويض عن الخدمة التنظيمية في الفترة لا مجرد الفاتورة.",
          "en": "Identify compensation attributable to regulatory service in period, not simply billing."
        },
        {
          "ar": "لا تعترف بحافز غير مكتسب لمجرد توقعه.",
          "en": "Do not recognize an unearned incentive merely on expectation."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "حدد التعويض عن الخدمة التنظيمية في الفترة لا مجرد الفاتورة.",
          "en": "Identify compensation attributable to regulatory service in period, not simply billing."
        },
        "trap": {
          "ar": "لا تعترف بحافز غير مكتسب لمجرد توقعه.",
          "en": "Do not recognize an unearned incentive merely on expectation."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "فرق التوقيت.",
              "en": "Timing difference."
            },
            {
              "ar": "إجمالي الإيراد مع التنظيم.",
              "en": "Total revenue with regulatory income."
            }
          ],
          "why": {
            "ar": "هذا حساب عرض لا قيد مطلوب؛ الحافز يعود إلى فترة الأداء.",
            "en": "Presentation computation, no posting requested; incentive belongs to performance period."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: حدد التعويض عن الخدمة التنظيمية في الفترة لا مجرد الفاتورة. لا تعترف بحافز غير مكتسب لمجرد توقعه.",
        "en": "Supplementary, not independently examined: Identify compensation attributable to regulatory service in period, not simply billing. Do not recognize an unearned incentive merely on expectation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs20-recognition",
      "title": {
        "ar": "الاعتراف وعدم التأكد",
        "en": "Recognition and uncertainty"
      },
      "summary": {
        "ar": "اعترف بالحق أو الالتزام القائم وإذا كان وجوده غير مؤكد فاختبر رجحان وجوده.",
        "en": "Recognize existing rights/obligations; if existence uncertain assess whether existence is more likely than not."
      },
      "rules": [
        {
          "title": {
            "ar": "الدليل",
            "en": "Evidence"
          },
          "detail": {
            "ar": "استخدم قرارات المنظم والإطار القانوني والسوابق والمعلومات المعقولة.",
            "en": "Use regulatory decisions, legal framework, precedents and supportable information."
          },
          "ref": "IFRS 20 Project Summary p12"
        },
        {
          "title": {
            "ar": "المعيار غير المرصود",
            "en": "Unobservable benchmark"
          },
          "detail": {
            "ar": "عندما يعتمد التعويض على معيار بمدخلات غير قابلة للرصد انتظر تحديد المنظم للمعيار الفعلي.",
            "en": "For benchmark using unobservable inputs recognize only once regulator determines actual benchmark compensation."
          },
          "ref": "IFRS 20 Project Summary p12"
        }
      ],
      "flow": [
        {
          "ar": "اعترف بالحق أو الالتزام القائم وإذا كان وجوده غير مؤكد فاختبر رجحان وجوده.",
          "en": "Recognize existing rights/obligations; if existence uncertain assess whether existence is more likely than not."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تخلط احتمال الوجود مع عدم يقين مقدار التدفقات.",
          "en": "Do not confuse existence uncertainty with cash-flow amount uncertainty."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الدليل",
            "en": "Evidence"
          },
          "treatment": {
            "ar": "استخدم قرارات المنظم والإطار القانوني والسوابق والمعلومات المعقولة.",
            "en": "Use regulatory decisions, legal framework, precedents and supportable information."
          },
          "ref": "IFRS 20 Project Summary p12"
        },
        {
          "item": {
            "ar": "المعيار غير المرصود",
            "en": "Unobservable benchmark"
          },
          "treatment": {
            "ar": "عندما يعتمد التعويض على معيار بمدخلات غير قابلة للرصد انتظر تحديد المنظم للمعيار الفعلي.",
            "en": "For benchmark using unobservable inputs recognize only once regulator determines actual benchmark compensation."
          },
          "ref": "IFRS 20 Project Summary p12"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "عدم تأكد الوجود",
            "en": "Existence uncertainty"
          },
          "prompt": {
            "ar": "حق أرجح وجودا بنسبة 65% وفق أدلة موثقة، وحق مستقل آخر 35%. إذا وجد الأول فقياسه المفترض 40,000 بعد تطبيق قواعد التدفقات؛ الثاني 20,000. حدد الاعتراف فقط.",
            "en": "First right more likely than not at 65% based on documented evidence; separate second right 35%. First measured at 40,000 under cash-flow rules if recognized; second 20,000. Determine recognition only."
          },
          "calculation": [
            {
              "math": "65% > 50%; 35% < 50%"
            },
            {
              "math": "40,000; second not recognized"
            }
          ],
          "journals": [],
          "ref": "IFRS 20 Project Summary p12"
        },
        {
          "title": {
            "ar": "معيار غير مرصود",
            "en": "Unobservable benchmark"
          },
          "prompt": {
            "ar": "تتوقع المنشأة 18,000 تعويضا وفق معيار لا ترصد مدخلاته، ولم يحسم المنظم المبلغ الفعلي بعد. حدد الرصيد.",
            "en": "Entity expects 18,000 benchmark-based compensation using unobservable inputs; regulator has not determined actual compensation. Determine balance."
          },
          "calculation": [
            {
              "math": "0; 18,000 not recognized"
            }
          ],
          "journals": [],
          "ref": "IFRS 20 Project Summary p12"
        }
      ],
      "takeaways": [
        {
          "ar": "اعترف بالحق أو الالتزام القائم وإذا كان وجوده غير مؤكد فاختبر رجحان وجوده.",
          "en": "Recognize existing rights/obligations; if existence uncertain assess whether existence is more likely than not."
        },
        {
          "ar": "لا تخلط احتمال الوجود مع عدم يقين مقدار التدفقات.",
          "en": "Do not confuse existence uncertainty with cash-flow amount uncertainty."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اعترف بالحق أو الالتزام القائم وإذا كان وجوده غير مؤكد فاختبر رجحان وجوده.",
          "en": "Recognize existing rights/obligations; if existence uncertain assess whether existence is more likely than not."
        },
        "trap": {
          "ar": "لا تخلط احتمال الوجود مع عدم يقين مقدار التدفقات.",
          "en": "Do not confuse existence uncertainty with cash-flow amount uncertainty."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "اختبار الوجود.",
              "en": "Existence test."
            },
            {
              "ar": "المبلغ المعترف به افتراضا.",
              "en": "Assumed recognized amount."
            }
          ],
          "why": {
            "ar": "افصل اختبار وجود الحق عن قياس تدفقاته؛ لا تضرب قيمة القياس في احتمال الوجود مرتين.",
            "en": "Separate existence threshold from cash-flow measurement; do not multiply measured amount by existence probability again."
          }
        },
        {
          "steps": [
            {
              "ar": "الاعتراف الآن.",
              "en": "Recognition now."
            }
          ],
          "why": {
            "ar": "أفصح عن سبب عدم الاعتراف حيث يلزم، ولا تنشئ قيدا.",
            "en": "Disclose reason where applicable; no entry."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: اعترف بالحق أو الالتزام القائم وإذا كان وجوده غير مؤكد فاختبر رجحان وجوده. لا تخلط احتمال الوجود مع عدم يقين مقدار التدفقات.",
        "en": "Supplementary, not independently examined: Recognize existing rights/obligations; if existence uncertain assess whether existence is more likely than not. Do not confuse existence uncertainty with cash-flow amount uncertainty."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs20-regulatory-assets",
      "title": {
        "ar": "الأصل التنظيمي والاسترداد",
        "en": "Regulatory asset and recovery"
      },
      "summary": {
        "ar": "الأصل يمثل حق إضافة تعويض عن خدمات سابقة إلى تعرفة لاحقة.",
        "en": "Asset represents right to add compensation for prior services to future tariffs."
      },
      "rules": [
        {
          "title": {
            "ar": "النشأة",
            "en": "Origination"
          },
          "detail": {
            "ar": "أثبت أصلا ودخلا تنظيميا عند وجود الحق وتحقق الاعتراف.",
            "en": "Recognize asset and regulatory income when right exists and recognition criteria met."
          },
          "ref": "IFRS 20 Project Summary pp5,7,12"
        },
        {
          "title": {
            "ar": "الاسترداد",
            "en": "Recovery"
          },
          "detail": {
            "ar": "عند إدراج المقابل في إيراد IFRS15 اللاحق اعكس الأصل بمصروف تنظيمي.",
            "en": "When compensation enters later IFRS15 revenue, reverse asset through regulatory expense."
          },
          "ref": "IFRS 20 Project Summary p5"
        }
      ],
      "flow": [
        {
          "ar": "الأصل يمثل حق إضافة تعويض عن خدمات سابقة إلى تعرفة لاحقة.",
          "en": "Asset represents right to add compensation for prior services to future tariffs."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تجعل الاسترداد من الأصل إيرادا تنظيميا ثانيا.",
          "en": "Do not treat recovery as second regulatory income."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "النشأة",
            "en": "Origination"
          },
          "treatment": {
            "ar": "أثبت أصلا ودخلا تنظيميا عند وجود الحق وتحقق الاعتراف.",
            "en": "Recognize asset and regulatory income when right exists and recognition criteria met."
          },
          "ref": "IFRS 20 Project Summary pp5,7,12"
        },
        {
          "item": {
            "ar": "الاسترداد",
            "en": "Recovery"
          },
          "treatment": {
            "ar": "عند إدراج المقابل في إيراد IFRS15 اللاحق اعكس الأصل بمصروف تنظيمي.",
            "en": "When compensation enters later IFRS15 revenue, reverse asset through regulatory expense."
          },
          "ref": "IFRS 20 Project Summary p5"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "استرداد تكاليف شبكة",
            "en": "Network cost recovery"
          },
          "prompt": {
            "ar": "شركة طبقت IFRS20، حق قابل للإنفاذ عن خدمة الفترة مقداره المقاس 32,000 غير مسجل. في الفترة التالية سُجل إيراد IFRS15 يتضمن استرداد 32,000 كاملا، ولا أثر خصم جوهري. سجل الحركتين التنظيميتين فقط.",
            "en": "IFRS20 adopter has enforceable measured right 32,000 for current service, unposted. Next period posted IFRS15 revenue includes full 32,000 recovery, immaterial discount effect. Record regulatory movements only."
          },
          "calculation": [
            {
              "math": "32,000"
            },
            {
              "math": "32,000 - 32,000 = 0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل تنظيمي",
                "en": "Regulatory asset"
              },
              "debit": 32000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل تنظيمي",
                "en": "Regulatory income"
              },
              "debit": 0,
              "credit": 32000
            },
            {
              "account": {
                "ar": "مصروف تنظيمي",
                "en": "Regulatory expense"
              },
              "debit": 32000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل تنظيمي",
                "en": "Regulatory asset"
              },
              "debit": 0,
              "credit": 32000
            }
          ],
          "ref": "IFRS 20 Project Summary p5"
        }
      ],
      "takeaways": [
        {
          "ar": "الأصل يمثل حق إضافة تعويض عن خدمات سابقة إلى تعرفة لاحقة.",
          "en": "Asset represents right to add compensation for prior services to future tariffs."
        },
        {
          "ar": "لا تجعل الاسترداد من الأصل إيرادا تنظيميا ثانيا.",
          "en": "Do not treat recovery as second regulatory income."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الأصل يمثل حق إضافة تعويض عن خدمات سابقة إلى تعرفة لاحقة.",
          "en": "Asset represents right to add compensation for prior services to future tariffs."
        },
        "trap": {
          "ar": "لا تجعل الاسترداد من الأصل إيرادا تنظيميا ثانيا.",
          "en": "Do not treat recovery as second regulatory income."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "نشأة الأصل.",
              "en": "Origination."
            },
            {
              "ar": "الإغلاق بعد الاسترداد.",
              "en": "Closing after recovery."
            }
          ],
          "why": {
            "ar": "القيدان في فترتين منفصلتين؛ لا تكرر تسجيل إيراد العملاء.",
            "en": "Entries in separate periods; do not repost customer revenue."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: الأصل يمثل حق إضافة تعويض عن خدمات سابقة إلى تعرفة لاحقة. لا تجعل الاسترداد من الأصل إيرادا تنظيميا ثانيا.",
        "en": "Supplementary, not independently examined: Asset represents right to add compensation for prior services to future tariffs. Do not treat recovery as second regulatory income."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs20-regulatory-liabilities",
      "title": {
        "ar": "الالتزام التنظيمي والوفاء",
        "en": "Regulatory liability and fulfilment"
      },
      "summary": {
        "ar": "الالتزام يعكس تعويضا عن خدمة مستقبلية أدرج مبكرا في إيراد IFRS15.",
        "en": "Liability reflects compensation for future services included early in IFRS15 revenue."
      },
      "rules": [
        {
          "title": {
            "ar": "النشأة",
            "en": "Origination"
          },
          "detail": {
            "ar": "أثبت الالتزام والمصروف التنظيمي إذا وجب تخفيض التعرفة مستقبلا.",
            "en": "Recognize liability and regulatory expense where future tariff reduction is required."
          },
          "ref": "IFRS 20 Project Summary p7"
        },
        {
          "title": {
            "ar": "الوفاء",
            "en": "Fulfilment"
          },
          "detail": {
            "ar": "عندما تنخفض التعرفة للوفاء بالالتزام اعكسه بدخل تنظيمي.",
            "en": "Reverse liability through regulatory income when tariff is reduced to fulfil obligation."
          },
          "ref": "IFRS 20 Project Summary pp7,18"
        }
      ],
      "flow": [
        {
          "ar": "الالتزام يعكس تعويضا عن خدمة مستقبلية أدرج مبكرا في إيراد IFRS15.",
          "en": "Liability reflects compensation for future services included early in IFRS15 revenue."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تخلط الالتزام التنظيمي بالتزام عقد IFRS15؛ طبق المعايير الأخرى أولا.",
          "en": "Do not confuse regulatory liability with IFRS15 contract liability; apply other Standards first."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "النشأة",
            "en": "Origination"
          },
          "treatment": {
            "ar": "أثبت الالتزام والمصروف التنظيمي إذا وجب تخفيض التعرفة مستقبلا.",
            "en": "Recognize liability and regulatory expense where future tariff reduction is required."
          },
          "ref": "IFRS 20 Project Summary p7"
        },
        {
          "item": {
            "ar": "الوفاء",
            "en": "Fulfilment"
          },
          "treatment": {
            "ar": "عندما تنخفض التعرفة للوفاء بالالتزام اعكسه بدخل تنظيمي.",
            "en": "Reverse liability through regulatory income when tariff is reduced to fulfil obligation."
          },
          "ref": "IFRS 20 Project Summary pp7,18"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تعويض مقدم في التعرفة",
            "en": "Advance tariff compensation"
          },
          "prompt": {
            "ar": "إيراد IFRS15 المسجل 220,000 يتضمن 26,000 عن خدمات تنظيمية مستقبلية مع التزام ملزم لتخفيض التعرفة، قياسه 26,000. في الفترة التالية وفاء كامل ولا خصم جوهري؛ لم تسجل الحركتان التنظيميتان.",
            "en": "Recorded IFRS15 revenue 220,000 includes 26,000 for future regulatory services with enforceable tariff reduction obligation measured at 26,000. Fulfilled next period, immaterial discount; regulatory movements unposted."
          },
          "calculation": [
            {
              "math": "26,000"
            },
            {
              "math": "220,000 - 26,000 = 194,000"
            },
            {
              "math": "26,000 - 26,000 = 0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف تنظيمي",
                "en": "Regulatory expense"
              },
              "debit": 26000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام تنظيمي",
                "en": "Regulatory liability"
              },
              "debit": 0,
              "credit": 26000
            },
            {
              "account": {
                "ar": "التزام تنظيمي",
                "en": "Regulatory liability"
              },
              "debit": 26000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل تنظيمي",
                "en": "Regulatory income"
              },
              "debit": 0,
              "credit": 26000
            }
          ],
          "ref": "IFRS 20 Project Summary pp7,17–18"
        }
      ],
      "takeaways": [
        {
          "ar": "الالتزام يعكس تعويضا عن خدمة مستقبلية أدرج مبكرا في إيراد IFRS15.",
          "en": "Liability reflects compensation for future services included early in IFRS15 revenue."
        },
        {
          "ar": "لا تخلط الالتزام التنظيمي بالتزام عقد IFRS15؛ طبق المعايير الأخرى أولا.",
          "en": "Do not confuse regulatory liability with IFRS15 contract liability; apply other Standards first."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الالتزام يعكس تعويضا عن خدمة مستقبلية أدرج مبكرا في إيراد IFRS15.",
          "en": "Liability reflects compensation for future services included early in IFRS15 revenue."
        },
        "trap": {
          "ar": "لا تخلط الالتزام التنظيمي بالتزام عقد IFRS15؛ طبق المعايير الأخرى أولا.",
          "en": "Do not confuse regulatory liability with IFRS15 contract liability; apply other Standards first."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "نشأة الالتزام.",
              "en": "Liability origination."
            },
            {
              "ar": "إجمالي الإيراد الحالي.",
              "en": "Current total revenue."
            },
            {
              "ar": "إغلاق الالتزام بعد الوفاء.",
              "en": "Closing liability after fulfilment."
            }
          ],
          "why": {
            "ar": "فترتان منفصلتان، والإيراد IFRS15 محفوظ دون تكرار.",
            "en": "Separate periods; IFRS15 revenue remains without duplicate posting."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: الالتزام يعكس تعويضا عن خدمة مستقبلية أدرج مبكرا في إيراد IFRS15. لا تخلط الالتزام التنظيمي بالتزام عقد IFRS15؛ طبق المعايير الأخرى أولا.",
        "en": "Supplementary, not independently examined: Liability reflects compensation for future services included early in IFRS15 revenue. Do not confuse regulatory liability with IFRS15 contract liability; apply other Standards first."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs20-discounting",
      "title": {
        "ar": "القياس والخصم",
        "en": "Measurement and discounting"
      },
      "summary": {
        "ar": "قدّر التدفقات بما فيها الفائدة التنظيمية واخصم بالمعدل التنظيمي.",
        "en": "Estimate flows including regulatory interest and discount at regulatory rate."
      },
      "rules": [
        {
          "title": {
            "ar": "التقدير",
            "en": "Cash-flow estimation"
          },
          "detail": {
            "ar": "اختر القيمة المتوقعة أو المبلغ الأرجح وفق الأفضل تنبؤا.",
            "en": "Choose expected value or most likely amount according to predictive suitability."
          },
          "ref": "IFRS 20 Project Summary p15"
        },
        {
          "title": {
            "ar": "القياس اللاحق",
            "en": "Subsequent measurement"
          },
          "detail": {
            "ar": "حدث التقدير ولا تغير معدل الخصم إلا إذا تغير المعدل التنظيمي بالاتفاق.",
            "en": "Update estimates; retain discount rate unless agreement changes regulatory rate."
          },
          "ref": "IFRS 20 Project Summary p16"
        }
      ],
      "flow": [
        {
          "ar": "قدّر التدفقات بما فيها الفائدة التنظيمية واخصم بالمعدل التنظيمي.",
          "en": "Estimate flows including regulatory interest and discount at regulatory rate."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تستخدم WACC تلقائيا كمعدل خصم.",
          "en": "Do not automatically use WACC as discount rate."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "التقدير",
            "en": "Cash-flow estimation"
          },
          "treatment": {
            "ar": "اختر القيمة المتوقعة أو المبلغ الأرجح وفق الأفضل تنبؤا.",
            "en": "Choose expected value or most likely amount according to predictive suitability."
          },
          "ref": "IFRS 20 Project Summary p15"
        },
        {
          "item": {
            "ar": "القياس اللاحق",
            "en": "Subsequent measurement"
          },
          "treatment": {
            "ar": "حدث التقدير ولا تغير معدل الخصم إلا إذا تغير المعدل التنظيمي بالاتفاق.",
            "en": "Update estimates; retain discount rate unless agreement changes regulatory rate."
          },
          "ref": "IFRS 20 Project Summary p16"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تدفق متوقع",
            "en": "Expected flow"
          },
          "prompt": {
            "ar": "حالتا تدفق سنة واحدة شاملة الفائدة: 110,000 باحتمال 60% و88,000 باحتمال 40%، القيمة المتوقعة أنسب؛ معدل تنظيمي 10%. احسب القياس.",
            "en": "One-year flows including interest: 110,000 with 60% probability and 88,000 with 40%; expected value better predicts flow, regulatory rate 10%. Compute measurement."
          },
          "calculation": [
            {
              "math": "110,000 × 60% + 88,000 × 40% = 101,200"
            },
            {
              "math": "101,200 / 1.10 = 92,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 20 Project Summary p15"
        },
        {
          "title": {
            "ar": "نهج مبسط عند الدفع",
            "en": "Payment-linked simplified approach"
          },
          "prompt": {
            "ar": "التزام معاشات IAS19 مسجل 150,000، التعرفة تعوض المصروف فقط عند دفعه، كل الشروط للنهج المبسط متحققة؛ مخاطر الطلب تخفض الأصل التنظيمي 6,000. حدد القياس.",
            "en": "IAS19 pension liability posted 150,000; tariff compensation only when benefits paid; all simplified approach criteria met; demand risk reduces regulatory asset by 6,000. Determine measurement."
          },
          "calculation": [
            {
              "math": "150,000"
            },
            {
              "math": "150,000 - 6,000 = 144,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 20 Project Summary p16"
        }
      ],
      "takeaways": [
        {
          "ar": "قدّر التدفقات بما فيها الفائدة التنظيمية واخصم بالمعدل التنظيمي.",
          "en": "Estimate flows including regulatory interest and discount at regulatory rate."
        },
        {
          "ar": "لا تستخدم WACC تلقائيا كمعدل خصم.",
          "en": "Do not automatically use WACC as discount rate."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "قدّر التدفقات بما فيها الفائدة التنظيمية واخصم بالمعدل التنظيمي.",
          "en": "Estimate flows including regulatory interest and discount at regulatory rate."
        },
        "trap": {
          "ar": "لا تستخدم WACC تلقائيا كمعدل خصم.",
          "en": "Do not automatically use WACC as discount rate."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "التدفق المتوقع.",
              "en": "Expected cash flow."
            },
            {
              "ar": "القيمة الحالية.",
              "en": "Present value."
            }
          ],
          "why": {
            "ar": "الاحتمالات خاصة بالتدفق لا اختبار الوجود؛ الحساب قياسي فقط.",
            "en": "Probabilities concern cash flows, not existence; calculation only."
          }
        },
        {
          "steps": [
            {
              "ar": "استخدم القيمة الدفترية المرتبطة.",
              "en": "Use related carrying amount."
            },
            {
              "ar": "عدل فرق المخاطر.",
              "en": "Adjust risk difference."
            }
          ],
          "why": {
            "ar": "لا تعد قياس التزام المعاشات نفسه بسبب مخاطر الأصل التنظيمي.",
            "en": "Do not remeasure pension liability itself for regulatory asset risk."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: قدّر التدفقات بما فيها الفائدة التنظيمية واخصم بالمعدل التنظيمي. لا تستخدم WACC تلقائيا كمعدل خصم.",
        "en": "Supplementary, not independently examined: Estimate flows including regulatory interest and discount at regulatory rate. Do not automatically use WACC as discount rate."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs20-interest",
      "title": {
        "ar": "الفائدة التنظيمية الصريحة والضمنية",
        "en": "Specified and implied regulatory interest"
      },
      "summary": {
        "ar": "استخدم السعر التنظيمي المحدد أو الضمني في الحالات المقررة.",
        "en": "Use specified regulatory rate or implied rate in prescribed cases."
      },
      "rules": [
        {
          "title": {
            "ar": "المحدد",
            "en": "Specified rate"
          },
          "detail": {
            "ar": "المعدل الذي يقرره الاتفاق عادة أساس الخصم.",
            "en": "Agreement-specified rate is usually discount basis."
          },
          "ref": "IFRS 20 Project Summary p15"
        },
        {
          "title": {
            "ar": "الضمني",
            "en": "Implied rate"
          },
          "detail": {
            "ar": "في حالات مثل المعدلات غير المتساوية، اشتق معدل يعادل القيمة الحالية للتدفقات بما فيها الفوائد بجملة التدفقات دونها؛ إعفاء محدد لفجوة بدء فائدة لا تتجاوز سنة.",
            "en": "In specified cases such as uneven rates derive equivalent rate equating discounted total flows to undiscounted flows excluding interest; specified relief for interest-start gap up to one year."
          },
          "ref": "IFRS 20 Project Summary p15"
        }
      ],
      "flow": [
        {
          "ar": "استخدم السعر التنظيمي المحدد أو الضمني في الحالات المقررة.",
          "en": "Use specified regulatory rate or implied rate in prescribed cases."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تستخدم معدل سوق اعتباطيا بدلا من التنظيمي.",
          "en": "Do not use arbitrary market rate instead of regulatory rate."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "المحدد",
            "en": "Specified rate"
          },
          "treatment": {
            "ar": "المعدل الذي يقرره الاتفاق عادة أساس الخصم.",
            "en": "Agreement-specified rate is usually discount basis."
          },
          "ref": "IFRS 20 Project Summary p15"
        },
        {
          "item": {
            "ar": "الضمني",
            "en": "Implied rate"
          },
          "treatment": {
            "ar": "في حالات مثل المعدلات غير المتساوية، اشتق معدل يعادل القيمة الحالية للتدفقات بما فيها الفوائد بجملة التدفقات دونها؛ إعفاء محدد لفجوة بدء فائدة لا تتجاوز سنة.",
            "en": "In specified cases such as uneven rates derive equivalent rate equating discounted total flows to undiscounted flows excluding interest; specified relief for interest-start gap up to one year."
          },
          "ref": "IFRS 20 Project Summary p15"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "فائدة صريحة",
            "en": "Specified interest"
          },
          "prompt": {
            "ar": "أصل تنظيمي افتتاحي 100,000، فائدة تنظيمية محددة 6%، استرداد كامل بعد سنة بمبلغ106,000. فائدة السنة غير مسجلة. احسب وسجل.",
            "en": "Opening regulatory asset 100,000, specified regulatory interest 6%, full recovery after one year 106,000. Current interest unposted. Calculate and record."
          },
          "calculation": [
            {
              "math": "100,000 × 6% = 6,000"
            },
            {
              "math": "100,000 + 6,000 = 106,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل تنظيمي",
                "en": "Regulatory asset"
              },
              "debit": 6000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل تنظيمي",
                "en": "Regulatory income"
              },
              "debit": 0,
              "credit": 6000
            }
          ],
          "ref": "IFRS 20 Project Summary pp15–17"
        },
        {
          "title": {
            "ar": "معدل ضمني",
            "en": "Implied rate"
          },
          "prompt": {
            "ar": "حالة تتطلب معدل ضمني، أصل تدفق دون فائدة 100,000، إجمالي تدفق وحيد بعد سنتين 121,000 شامل الفائدة. حدد المعدل.",
            "en": "Case requires implied rate, flow excluding interest 100,000, single total flow in two years 121,000 including interest. Determine rate."
          },
          "calculation": [
            {
              "math": "121,000 / 100,000 = 1.21"
            },
            {
              "math": "√1.21 - 1 = 10%"
            },
            {
              "math": "121,000 / 1.10² = 100,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 20 Project Summary p15"
        }
      ],
      "takeaways": [
        {
          "ar": "استخدم السعر التنظيمي المحدد أو الضمني في الحالات المقررة.",
          "en": "Use specified regulatory rate or implied rate in prescribed cases."
        },
        {
          "ar": "لا تستخدم معدل سوق اعتباطيا بدلا من التنظيمي.",
          "en": "Do not use arbitrary market rate instead of regulatory rate."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "استخدم السعر التنظيمي المحدد أو الضمني في الحالات المقررة.",
          "en": "Use specified regulatory rate or implied rate in prescribed cases."
        },
        "trap": {
          "ar": "لا تستخدم معدل سوق اعتباطيا بدلا من التنظيمي.",
          "en": "Do not use arbitrary market rate instead of regulatory rate."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "فائدة السنة.",
              "en": "Annual interest."
            },
            {
              "ar": "قيمة قبل الاسترداد.",
              "en": "Value before recovery."
            }
          ],
          "why": {
            "ar": "الفائدة ضمن الدخل التنظيمي، لا تفترض أنها إيراد تمويل منفصل؛ قيد الاسترداد خارج المطلوب.",
            "en": "Interest included in regulatory income, do not presume separate finance income; recovery posting outside requirement."
          }
        },
        {
          "steps": [
            {
              "ar": "عامل تراكم.",
              "en": "Accumulation factor."
            },
            {
              "ar": "المعدل السنوي.",
              "en": "Annual implied rate."
            },
            {
              "ar": "القيمة الحالية.",
              "en": "Present value."
            }
          ],
          "why": {
            "ar": "حساب قياس دون قيد؛ المعدل لا يساوي مجرد إجمالي الفائدة مقسوما على الأصل سنويا.",
            "en": "Measurement without posting; rate is not simply total interest divided by principal annually."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: استخدم السعر التنظيمي المحدد أو الضمني في الحالات المقررة. لا تستخدم معدل سوق اعتباطيا بدلا من التنظيمي.",
        "en": "Supplementary, not independently examined: Use specified regulatory rate or implied rate in prescribed cases. Do not use arbitrary market rate instead of regulatory rate."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs20-direct-relationship",
      "title": {
        "ar": "العلاقة المباشرة وإهلاك القاعدة",
        "en": "Direct relationship and regulatory depreciation"
      },
      "summary": {
        "ar": "الاعتراف بفارق إهلاك تنظيمي مشروط بوجود علاقة مباشرة قابلة للتتبع.",
        "en": "Recognition of regulatory depreciation differences requires a traceable direct relationship."
      },
      "rules": [
        {
          "title": {
            "ar": "التتبع",
            "en": "Tracking"
          },
          "detail": {
            "ar": "تتبع مقدار وفترة التعويض التنظيمي عن البنود المرتبطة.",
            "en": "Track amount and period of regulatory compensation for related items."
          },
          "ref": "IFRS 20 Project Summary pp13–14"
        },
        {
          "title": {
            "ar": "في غياب العلاقة",
            "en": "Absent direct link"
          },
          "detail": {
            "ar": "لا تعترف بأصل أو التزام ناشئ من إهلاك القاعدة عند عدم العلاقة، وقدم الإفصاحات.",
            "en": "Do not recognize balances from regulatory capital-base depreciation absent direct relationship; disclose."
          },
          "ref": "IFRS 20 Project Summary pp13,18"
        }
      ],
      "flow": [
        {
          "ar": "الاعتراف بفارق إهلاك تنظيمي مشروط بوجود علاقة مباشرة قابلة للتتبع.",
          "en": "Recognition of regulatory depreciation differences requires a traceable direct relationship."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تستنتج العلاقة المباشرة من وجود أصل ثابت وحده.",
          "en": "Do not infer direct relationship merely from existence of PPE."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "التتبع",
            "en": "Tracking"
          },
          "treatment": {
            "ar": "تتبع مقدار وفترة التعويض التنظيمي عن البنود المرتبطة.",
            "en": "Track amount and period of regulatory compensation for related items."
          },
          "ref": "IFRS 20 Project Summary pp13–14"
        },
        {
          "item": {
            "ar": "في غياب العلاقة",
            "en": "Absent direct link"
          },
          "treatment": {
            "ar": "لا تعترف بأصل أو التزام ناشئ من إهلاك القاعدة عند عدم العلاقة، وقدم الإفصاحات.",
            "en": "Do not recognize balances from regulatory capital-base depreciation absent direct relationship; disclose."
          },
          "ref": "IFRS 20 Project Summary pp13,18"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "قاعدتان تنظيميتان",
            "en": "Two capital bases"
          },
          "prompt": {
            "ar": "أصل أ: إهلاك IFRS 60,000 وتعويض إهلاك تنظيمي في التعرفة 45,000، علاقة مباشرة وحق مستقبلي مؤكد، قياس الفرق 15,000. أصل ب: فرق إهلاك 20,000 لكن قاعدة مجمعة بلا علاقة مباشرة. حدد ما يعترف به فقط.",
            "en": "Asset A IFRS depreciation 60,000, tariff regulatory depreciation compensation 45,000, direct relationship and enforceable future right, measured difference 15,000. Asset B depreciation difference 20,000 but pooled capital base without direct relationship. Determine recognition only."
          },
          "calculation": [
            {
              "math": "60,000 - 45,000 = 15,000"
            },
            {
              "math": "20,000 excluded"
            }
          ],
          "journals": [],
          "ref": "IFRS 20 Project Summary pp12–14"
        }
      ],
      "takeaways": [
        {
          "ar": "الاعتراف بفارق إهلاك تنظيمي مشروط بوجود علاقة مباشرة قابلة للتتبع.",
          "en": "Recognition of regulatory depreciation differences requires a traceable direct relationship."
        },
        {
          "ar": "لا تستنتج العلاقة المباشرة من وجود أصل ثابت وحده.",
          "en": "Do not infer direct relationship merely from existence of PPE."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الاعتراف بفارق إهلاك تنظيمي مشروط بوجود علاقة مباشرة قابلة للتتبع.",
          "en": "Recognition of regulatory depreciation differences requires a traceable direct relationship."
        },
        "trap": {
          "ar": "لا تستنتج العلاقة المباشرة من وجود أصل ثابت وحده.",
          "en": "Do not infer direct relationship merely from existence of PPE."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "فارق أ المؤهل.",
              "en": "Eligible A difference."
            },
            {
              "ar": "فارق ب غير مؤهل.",
              "en": "Ineligible B difference."
            }
          ],
          "why": {
            "ar": "الشرط يخص فروق الإهلاك التنظيمي؛ لا تعمم على كل الحقوق الأخرى.",
            "en": "Condition concerns regulatory depreciation differences, not every other right."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: الاعتراف بفارق إهلاك تنظيمي مشروط بوجود علاقة مباشرة قابلة للتتبع. لا تستنتج العلاقة المباشرة من وجود أصل ثابت وحده.",
        "en": "Supplementary, not independently examined: Recognition of regulatory depreciation differences requires a traceable direct relationship. Do not infer direct relationship merely from existence of PPE."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs20-presentation-transition",
      "title": {
        "ar": "العرض والإفصاح والانتقال",
        "en": "Presentation, disclosure and transition"
      },
      "summary": {
        "ar": "من 1 يناير 2029 للفترات التي تبدأ حينها أو بعدها؛ التطبيق المبكر جائز؛ يحل محل IFRS14.",
        "en": "Annual periods beginning 1 January 2029 or later, early application permitted; replaces IFRS14."
      },
      "rules": [
        {
          "title": {
            "ar": "العرض",
            "en": "Presentation"
          },
          "detail": {
            "ar": "أظهر الأصول والالتزامات التنظيمية منفصلة متداولة وغير متداولة ما لم يكن عرض السيولة أنسب؛ صافي الحركة في الربح كبند مصنف إيرادا، وOCI لبنود مرتبطة به.",
            "en": "Present separate current/non-current regulatory asset/liability lines unless liquidity presentation more useful; net profit movement as revenue line, OCI for related OCI items."
          },
          "ref": "IFRS 20 Project Summary p17"
        },
        {
          "title": {
            "ar": "الإفصاح",
            "en": "Disclosure"
          },
          "detail": {
            "ar": "طابق الافتتاح والإغلاق، آجال الاسترداد والوفاء، وعدم التأكد وأسباب عدم الاعتراف والعلاقة المباشرة.",
            "en": "Reconcile openings/closings, recovery and fulfilment maturities, uncertainties, reasons for non-recognition and direct relationship."
          },
          "ref": "IFRS 20 Project Summary p18"
        }
      ],
      "flow": [
        {
          "ar": "من 1 يناير 2029 للفترات التي تبدأ حينها أو بعدها؛ التطبيق المبكر جائز؛ يحل محل IFRS14.",
          "en": "Annual periods beginning 1 January 2029 or later, early application permitted; replaces IFRS14."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تعرض IFRS20 كإلزام حالي أو تعيد استخدام عرض IFRS14.",
          "en": "Do not treat IFRS20 as currently mandatory or reuse IFRS14 presentation."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "العرض",
            "en": "Presentation"
          },
          "treatment": {
            "ar": "أظهر الأصول والالتزامات التنظيمية منفصلة متداولة وغير متداولة ما لم يكن عرض السيولة أنسب؛ صافي الحركة في الربح كبند مصنف إيرادا، وOCI لبنود مرتبطة به.",
            "en": "Present separate current/non-current regulatory asset/liability lines unless liquidity presentation more useful; net profit movement as revenue line, OCI for related OCI items."
          },
          "ref": "IFRS 20 Project Summary p17"
        },
        {
          "item": {
            "ar": "الإفصاح",
            "en": "Disclosure"
          },
          "treatment": {
            "ar": "طابق الافتتاح والإغلاق، آجال الاسترداد والوفاء، وعدم التأكد وأسباب عدم الاعتراف والعلاقة المباشرة.",
            "en": "Reconcile openings/closings, recovery and fulfilment maturities, uncertainties, reasons for non-recognition and direct relationship."
          },
          "ref": "IFRS 20 Project Summary p18"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "جسر العرض",
            "en": "Presentation bridge"
          },
          "prompt": {
            "ar": "بعد تطبيق IFRS20: إيراد IFRS15 500,000 ودخل تنظيمي ربحي 35,000 ومصروف تنظيمي ربحي 15,000. منفصل OCI تنظيمي +4,000. أصل تنظيمي متداول 60,000 وغير متداول40,000 والتزام تنظيمي متداول25,000. كل العمليات مسجلة.",
            "en": "After IFRS20 adoption: IFRS15 revenue 500,000, regulatory profit-related income 35,000 and regulatory profit-related expense 15,000. Separate regulatory OCI +4,000. Current regulatory asset 60,000 and non-current 40,000; current regulatory liability 25,000. All posted."
          },
          "calculation": [
            {
              "math": "35,000 - 15,000 = 20,000"
            },
            {
              "math": "500,000 + 20,000 = 520,000"
            },
            {
              "math": "60,000 + 40,000 = 100,000"
            },
            {
              "math": "OCI +4,000; liability 25,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 20 Project Summary pp17–19"
        }
      ],
      "takeaways": [
        {
          "ar": "من 1 يناير 2029 للفترات التي تبدأ حينها أو بعدها؛ التطبيق المبكر جائز؛ يحل محل IFRS14.",
          "en": "Annual periods beginning 1 January 2029 or later, early application permitted; replaces IFRS14."
        },
        {
          "ar": "لا تعرض IFRS20 كإلزام حالي أو تعيد استخدام عرض IFRS14.",
          "en": "Do not treat IFRS20 as currently mandatory or reuse IFRS14 presentation."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "من 1 يناير 2029 للفترات التي تبدأ حينها أو بعدها؛ التطبيق المبكر جائز؛ يحل محل IFRS14.",
          "en": "Annual periods beginning 1 January 2029 or later, early application permitted; replaces IFRS14."
        },
        "trap": {
          "ar": "لا تعرض IFRS20 كإلزام حالي أو تعيد استخدام عرض IFRS14.",
          "en": "Do not treat IFRS20 as currently mandatory or reuse IFRS14 presentation."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي الحركة في الإيراد.",
              "en": "Net movement classified as revenue."
            },
            {
              "ar": "إجمالي الإيراد.",
              "en": "Total revenue."
            },
            {
              "ar": "أصول تنظيمية معروضة حسب الأجل.",
              "en": "Regulatory assets by maturity."
            },
            {
              "ar": "OCI والالتزام منفصلان.",
              "en": "Separate OCI and liability."
            }
          ],
          "why": {
            "ar": "لا قيد إضافي؛ عند الانتقال اختر النهج المسموح وطبق الإرشادات الفعلية، ولا تنسخ أرصدة IFRS14 آليا. IFRS20 خارج قائمة ACCA يونيو2027 المستقلة.",
            "en": "No additional entry; on transition choose permitted approach and apply actual guidance, not automatic carryover of IFRS14 balances. IFRS20 outside independent June2027 ACCA scope."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: من 1 يناير 2029 للفترات التي تبدأ حينها أو بعدها؛ التطبيق المبكر جائز؛ يحل محل IFRS14. لا تعرض IFRS20 كإلزام حالي أو تعيد استخدام عرض IFRS14.",
        "en": "Supplementary, not independently examined: Annual periods beginning 1 January 2029 or later, early application permitted; replaces IFRS14. Do not treat IFRS20 as currently mandatory or reuse IFRS14 presentation."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
