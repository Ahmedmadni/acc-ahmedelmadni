import type { IfrsTopic } from "./ifrs-topic-workbooks";
/** Original bilingual supplementary IFRS14 cases, not independent DipIFR scope. */
export const ifrs14Topics = [
  {
    "sheet": {
      "id": "ifrs14-eligibility",
      "title": {
        "ar": "الأهلية",
        "en": "Eligibility"
      },
      "summary": {
        "ar": "أول تطبيق IFRS مع نشاط منظم وأرصدة مثبتة وفق GAAP السابق.",
        "en": "First IFRS adoption with regulated activities and balances recognized under previous GAAP."
      },
      "rules": [
        {
          "title": {
            "ar": "الخيار",
            "en": "Election"
          },
          "detail": {
            "ar": "يطبق المؤهل الخيار في القوائم الأولى فقط.",
            "en": "Eligible entity elects in first IFRS statements only."
          },
          "ref": "IFRS 14:5–7"
        },
        {
          "title": {
            "ar": "الشمول",
            "en": "Coverage"
          },
          "detail": {
            "ar": "شمل جميع الأرصدة المؤهلة دون انتقاء.",
            "en": "Include all qualifying balances without cherry-picking."
          },
          "ref": "IFRS 14:8"
        }
      ],
      "flow": [
        {
          "ar": "أول تطبيق IFRS مع نشاط منظم وأرصدة مثبتة وفق GAAP السابق.",
          "en": "First IFRS adoption with regulated activities and balances recognized under previous GAAP."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا يكفي تنظيم الأسعار وحده.",
          "en": "Price regulation alone is insufficient."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الخيار",
            "en": "Election"
          },
          "treatment": {
            "ar": "يطبق المؤهل الخيار في القوائم الأولى فقط.",
            "en": "Eligible entity elects in first IFRS statements only."
          },
          "ref": "IFRS 14:5–7"
        },
        {
          "item": {
            "ar": "الشمول",
            "en": "Coverage"
          },
          "treatment": {
            "ar": "شمل جميع الأرصدة المؤهلة دون انتقاء.",
            "en": "Include all qualifying balances without cherry-picking."
          },
          "ref": "IFRS 14:8"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "انتخاب مؤهل",
            "en": "Eligible election"
          },
          "prompt": {
            "ar": "شركة مياه أول تطبيق 2026، مدين 90,000 ودائن 30,000 سابقا وتنتخب IFRS14.",
            "en": "Water utility first adopts in 2026, previous debit 90,000 and credit 30,000, elects IFRS14."
          },
          "calculation": [
            {
              "math": "90,000; 30,000"
            },
            {
              "math": "90,000 - 30,000 = 60,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 14:5–8"
        },
        {
          "title": {
            "ar": "مطبق IFRS قائم",
            "en": "Existing reporter"
          },
          "prompt": {
            "ar": "شركة IFRS منذ 2020 لا تستخدم IFRS14، تريد تأجيل 70,000 ولا معيار آخر يسمح.",
            "en": "Existing IFRS reporter since 2020 does not use IFRS14; seeks to defer 70,000 with no other Standard permitting it."
          },
          "calculation": [
            {
              "math": "70,000 excluded; IFRS 14 balance = 0"
            }
          ],
          "journals": [],
          "ref": "IFRS 14:5"
        }
      ],
      "takeaways": [
        {
          "ar": "أول تطبيق IFRS مع نشاط منظم وأرصدة مثبتة وفق GAAP السابق.",
          "en": "First IFRS adoption with regulated activities and balances recognized under previous GAAP."
        },
        {
          "ar": "لا يكفي تنظيم الأسعار وحده.",
          "en": "Price regulation alone is insufficient."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "أول تطبيق IFRS مع نشاط منظم وأرصدة مثبتة وفق GAAP السابق.",
          "en": "First IFRS adoption with regulated activities and balances recognized under previous GAAP."
        },
        "trap": {
          "ar": "لا يكفي تنظيم الأسعار وحده.",
          "en": "Price regulation alone is insufficient."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "اعرض المدين والدائن.",
              "en": "Show separate balances."
            },
            {
              "ar": "فرق تحليلي فقط.",
              "en": "Analytical difference only."
            }
          ],
          "why": {
            "ar": "الانتخاب لا ينشئ قيدا إضافيا.",
            "en": "Election alone creates no extra entry."
          }
        },
        {
          "steps": [
            {
              "ar": "غير مؤهلة.",
              "en": "Ineligible."
            }
          ],
          "why": {
            "ar": "لا إثبات جديد بموجب هذا المعيار.",
            "en": "No new recognition under this Standard."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: أول تطبيق IFRS مع نشاط منظم وأرصدة مثبتة وفق GAAP السابق. لا يكفي تنظيم الأسعار وحده.",
        "en": "Supplementary, not independently examined: First IFRS adoption with regulated activities and balances recognized under previous GAAP. Price regulation alone is insufficient."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs14-previous-gaap",
      "title": {
        "ar": "السياسات السابقة",
        "en": "Previous GAAP"
      },
      "summary": {
        "ar": "طبق IFRS الأخرى أولا ثم استمر في السياسة المؤهلة السابقة.",
        "en": "Apply other IFRS first, then continue qualifying prior policies."
      },
      "rules": [
        {
          "title": {
            "ar": "الاستمرار",
            "en": "Continuity"
          },
          "detail": {
            "ar": "الاعتراف والقياس والانخفاض والاستبعاد وفق السابق مع الاستثناءات.",
            "en": "Recognition, measurement, impairment and derecognition follow prior policy subject to exceptions."
          },
          "ref": "IFRS 14:9–12"
        },
        {
          "title": {
            "ar": "التغيير",
            "en": "Change"
          },
          "detail": {
            "ar": "لا تبدأ الاعتراف بسياسة جديدة؛ التغيير يخضع لشروط الملاءمة والموثوقية.",
            "en": "No policy change to commence recognition; other changes subject to relevance and reliability tests."
          },
          "ref": "IFRS 14:13–15"
        }
      ],
      "flow": [
        {
          "ar": "طبق IFRS الأخرى أولا ثم استمر في السياسة المؤهلة السابقة.",
          "en": "Apply other IFRS first, then continue qualifying prior policies."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تستبدل المعايير الأخرى بالـGAAP السابق.",
          "en": "Do not replace other Standards with previous GAAP."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الاستمرار",
            "en": "Continuity"
          },
          "treatment": {
            "ar": "الاعتراف والقياس والانخفاض والاستبعاد وفق السابق مع الاستثناءات.",
            "en": "Recognition, measurement, impairment and derecognition follow prior policy subject to exceptions."
          },
          "ref": "IFRS 14:9–12"
        },
        {
          "item": {
            "ar": "التغيير",
            "en": "Change"
          },
          "treatment": {
            "ar": "لا تبدأ الاعتراف بسياسة جديدة؛ التغيير يخضع لشروط الملاءمة والموثوقية.",
            "en": "No policy change to commence recognition; other changes subject to relevance and reliability tests."
          },
          "ref": "IFRS 14:13–15"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "منع التكرار",
            "en": "Avoid duplication"
          },
          "prompt": {
            "ar": "رصيد سابق 140,000: معدات تستوفي IAS16 بقيمة 100,000 والباقي تأجيل مؤهل. افصل العرض.",
            "en": "Previous aggregate 140,000: equipment qualifying IAS16 100,000 and the remainder qualifying deferral. Separate presentation."
          },
          "calculation": [
            {
              "math": "100,000"
            },
            {
              "math": "140,000 - 100,000 = 40,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 14:9–12"
        }
      ],
      "takeaways": [
        {
          "ar": "طبق IFRS الأخرى أولا ثم استمر في السياسة المؤهلة السابقة.",
          "en": "Apply other IFRS first, then continue qualifying prior policies."
        },
        {
          "ar": "لا تستبدل المعايير الأخرى بالـGAAP السابق.",
          "en": "Do not replace other Standards with previous GAAP."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "طبق IFRS الأخرى أولا ثم استمر في السياسة المؤهلة السابقة.",
          "en": "Apply other IFRS first, then continue qualifying prior policies."
        },
        "trap": {
          "ar": "لا تستبدل المعايير الأخرى بالـGAAP السابق.",
          "en": "Do not replace other Standards with previous GAAP."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "أصل عادي.",
              "en": "Ordinary asset."
            },
            {
              "ar": "تأجيل منفصل.",
              "en": "Separate deferral."
            }
          ],
          "why": {
            "ar": "لا تكرر المعدات ضمن التأجيل.",
            "en": "Do not duplicate equipment in deferral."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: طبق IFRS الأخرى أولا ثم استمر في السياسة المؤهلة السابقة. لا تستبدل المعايير الأخرى بالـGAAP السابق.",
        "en": "Supplementary, not independently examined: Apply other IFRS first, then continue qualifying prior policies. Do not replace other Standards with previous GAAP."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs14-recognition-measurement",
      "title": {
        "ar": "الاعتراف والقياس",
        "en": "Recognition and measurement"
      },
      "summary": {
        "ar": "المبالغ المؤهلة ترتبط بإدراجها في التعرفات المستقبلية وفق السياسة السابقة.",
        "en": "Eligible amounts relate to future tariff-setting under prior policy."
      },
      "rules": [
        {
          "title": {
            "ar": "مدين",
            "en": "Debit"
          },
          "detail": {
            "ar": "نفقات مؤهلة للاسترداد بتعرفة مستقبلية.",
            "en": "Eligible costs recoverable through future tariffs."
          },
          "ref": "IFRS 14:Appendix A,11"
        },
        {
          "title": {
            "ar": "دائن",
            "en": "Credit"
          },
          "detail": {
            "ar": "دخل مؤهل يستلزم خفض تعرفة مستقبلية.",
            "en": "Eligible income leading to reduced future tariffs."
          },
          "ref": "IFRS 14:Appendix A,11"
        }
      ],
      "flow": [
        {
          "ar": "المبالغ المؤهلة ترتبط بإدراجها في التعرفات المستقبلية وفق السياسة السابقة.",
          "en": "Eligible amounts relate to future tariff-setting under prior policy."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تخترع نموذج قياس موحدا.",
          "en": "Do not invent a universal measurement model."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مدين",
            "en": "Debit"
          },
          "treatment": {
            "ar": "نفقات مؤهلة للاسترداد بتعرفة مستقبلية.",
            "en": "Eligible costs recoverable through future tariffs."
          },
          "ref": "IFRS 14:Appendix A,11"
        },
        {
          "item": {
            "ar": "دائن",
            "en": "Credit"
          },
          "treatment": {
            "ar": "دخل مؤهل يستلزم خفض تعرفة مستقبلية.",
            "en": "Eligible income leading to reduced future tariffs."
          },
          "ref": "IFRS 14:Appendix A,11"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تأجيل واسترداد",
            "en": "Deferral and recovery"
          },
          "prompt": {
            "ar": "افتتاح مدين50,000، تكاليف مؤهلة20,000 مسجلة مصروفا، واسترداد12,000 عبر إيراد مسجل. سياسة سابقة تتطلب التأجيل وعكس المسترد.",
            "en": "Opening debit 50,000, qualifying costs 20,000 posted as expense, recovery 12,000 through posted revenue. Prior policy requires deferral and recovery reversal."
          },
          "calculation": [
            {
              "math": "20,000 - 12,000 = 8,000"
            },
            {
              "math": "50,000 + 8,000 = 58,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "تأجيل مدين",
                "en": "Regulatory debit"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حركة تنظيمية - الربح",
                "en": "Regulatory movement - profit"
              },
              "debit": 0,
              "credit": 20000
            },
            {
              "account": {
                "ar": "حركة تنظيمية - الربح",
                "en": "Regulatory movement - profit"
              },
              "debit": 12000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تأجيل مدين",
                "en": "Regulatory debit"
              },
              "debit": 0,
              "credit": 12000
            }
          ],
          "ref": "IFRS 14:11,23"
        },
        {
          "title": {
            "ar": "تحصيل زائد",
            "en": "Over-recovery"
          },
          "prompt": {
            "ar": "إيراد التعرفة مسجل ويشمل15,000 يلزم تخفيض التعرفة اللاحقة به وفق السياسة السابقة. التأجيل الدائن غير مسجل.",
            "en": "Tariff revenue is posted and includes 15,000 to reduce later rates under prior policy. Credit balance unposted."
          },
          "calculation": [
            {
              "math": "15,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "حركة تنظيمية - الربح",
                "en": "Regulatory movement - profit"
              },
              "debit": 15000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تأجيل دائن",
                "en": "Regulatory credit"
              },
              "debit": 0,
              "credit": 15000
            }
          ],
          "ref": "IFRS 14:11,23"
        }
      ],
      "takeaways": [
        {
          "ar": "المبالغ المؤهلة ترتبط بإدراجها في التعرفات المستقبلية وفق السياسة السابقة.",
          "en": "Eligible amounts relate to future tariff-setting under prior policy."
        },
        {
          "ar": "لا تخترع نموذج قياس موحدا.",
          "en": "Do not invent a universal measurement model."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المبالغ المؤهلة ترتبط بإدراجها في التعرفات المستقبلية وفق السياسة السابقة.",
          "en": "Eligible amounts relate to future tariff-setting under prior policy."
        },
        "trap": {
          "ar": "لا تخترع نموذج قياس موحدا.",
          "en": "Do not invent a universal measurement model."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي الحركة.",
              "en": "Net movement."
            },
            {
              "ar": "الإغلاق.",
              "en": "Closing."
            }
          ],
          "why": {
            "ar": "لا تكرر تسجيل الإيراد والمصروف.",
            "en": "Do not repost revenue and expense."
          }
        },
        {
          "steps": [
            {
              "ar": "الالتزام التنظيمي المعروض منفصلا.",
              "en": "Separately presented regulatory credit."
            }
          ],
          "why": {
            "ar": "اعرض الحركة منفصلة عن الإيراد.",
            "en": "Show movement separately from revenue."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: المبالغ المؤهلة ترتبط بإدراجها في التعرفات المستقبلية وفق السياسة السابقة. لا تخترع نموذج قياس موحدا.",
        "en": "Supplementary, not independently examined: Eligible amounts relate to future tariff-setting under prior policy. Do not invent a universal measurement model."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs14-impairment",
      "title": {
        "ar": "الانخفاض والاسترداد",
        "en": "Impairment and recovery"
      },
      "summary": {
        "ar": "طبق اختبار الأرصدة وفق السياسة السابقة وتفاعل IAS36 عند اللزوم.",
        "en": "Apply prior-policy impairment of balances and IAS36 interaction where relevant."
      },
      "rules": [
        {
          "title": {
            "ar": "السياسة",
            "en": "Policy"
          },
          "detail": {
            "ar": "راجع قابلية استرداد رصيد التأجيل وفق السياسة السابقة.",
            "en": "Review recoverability under former policy."
          },
          "ref": "IFRS 14:11"
        },
        {
          "title": {
            "ar": "الأصول الأخرى",
            "en": "Other assets"
          },
          "detail": {
            "ar": "لا تعف الأصول العادية من IAS36؛ تعامل مع أرصدة التأجيل وفق إرشادات التفاعل.",
            "en": "Ordinary assets remain subject to IAS36; follow interaction guidance for deferrals."
          },
          "ref": "IFRS 14:B15–B16"
        }
      ],
      "flow": [
        {
          "ar": "طبق اختبار الأرصدة وفق السياسة السابقة وتفاعل IAS36 عند اللزوم.",
          "en": "Apply prior-policy impairment of balances and IAS36 interaction where relevant."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تستخدم اختبار IAS36 بديلا تلقائيا للسياسة الخاصة بالتأجيل.",
          "en": "Do not automatically substitute IAS36 for deferral policy."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "السياسة",
            "en": "Policy"
          },
          "treatment": {
            "ar": "راجع قابلية استرداد رصيد التأجيل وفق السياسة السابقة.",
            "en": "Review recoverability under former policy."
          },
          "ref": "IFRS 14:11"
        },
        {
          "item": {
            "ar": "الأصول الأخرى",
            "en": "Other assets"
          },
          "treatment": {
            "ar": "لا تعف الأصول العادية من IAS36؛ تعامل مع أرصدة التأجيل وفق إرشادات التفاعل.",
            "en": "Ordinary assets remain subject to IAS36; follow interaction guidance for deferrals."
          },
          "ref": "IFRS 14:B15–B16"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "قرار منظم",
            "en": "Regulator decision"
          },
          "prompt": {
            "ar": "رصيد مدين 80,000، المنظم رفض نهائيا 25,000، وسياسة سابقة تتطلب شطب غير المسترد؛ لم يسجل.",
            "en": "Debit balance 80,000, regulator definitively rejects 25,000; previous policy requires write-off of unrecoverable amount, unposted."
          },
          "calculation": [
            {
              "math": "25,000"
            },
            {
              "math": "80,000 - 25,000 = 55,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "حركة انخفاض تنظيمية - الربح",
                "en": "Regulatory impairment movement - profit"
              },
              "debit": 25000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تأجيل مدين",
                "en": "Regulatory debit"
              },
              "debit": 0,
              "credit": 25000
            }
          ],
          "ref": "IFRS 14:11"
        }
      ],
      "takeaways": [
        {
          "ar": "طبق اختبار الأرصدة وفق السياسة السابقة وتفاعل IAS36 عند اللزوم.",
          "en": "Apply prior-policy impairment of balances and IAS36 interaction where relevant."
        },
        {
          "ar": "لا تستخدم اختبار IAS36 بديلا تلقائيا للسياسة الخاصة بالتأجيل.",
          "en": "Do not automatically substitute IAS36 for deferral policy."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "طبق اختبار الأرصدة وفق السياسة السابقة وتفاعل IAS36 عند اللزوم.",
          "en": "Apply prior-policy impairment of balances and IAS36 interaction where relevant."
        },
        "trap": {
          "ar": "لا تستخدم اختبار IAS36 بديلا تلقائيا للسياسة الخاصة بالتأجيل.",
          "en": "Do not automatically substitute IAS36 for deferral policy."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "شطب الجزء المرفوض.",
              "en": "Write off rejected part."
            },
            {
              "ar": "الرصيد المتبقي.",
              "en": "Remaining balance."
            }
          ],
          "why": {
            "ar": "الشطب وفق سياسة مؤهلة؛ لا تفترض أن كل رصيد قابل للاسترداد.",
            "en": "Write-off follows eligible policy; do not assume every balance recoverable."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: طبق اختبار الأرصدة وفق السياسة السابقة وتفاعل IAS36 عند اللزوم. لا تستخدم اختبار IAS36 بديلا تلقائيا للسياسة الخاصة بالتأجيل.",
        "en": "Supplementary, not independently examined: Apply prior-policy impairment of balances and IAS36 interaction where relevant. Do not automatically substitute IAS36 for deferral policy."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs14-position",
      "title": {
        "ar": "عرض المركز المالي",
        "en": "Financial position presentation"
      },
      "summary": {
        "ar": "اعرض إجمالي المدين والدائن منفصلين عن الأصول والخصوم المعتادة.",
        "en": "Show total debit and credit separately from ordinary assets and liabilities."
      },
      "rules": [
        {
          "title": {
            "ar": "الفصل",
            "en": "Separation"
          },
          "detail": {
            "ar": "لا تصنف أرصدة التأجيل كمتداولة أو غير متداولة ضمن العرض المنفصل.",
            "en": "Do not classify separate deferral balances as current/non-current."
          },
          "ref": "IFRS 14:20–21"
        },
        {
          "title": {
            "ar": "المجاميع",
            "en": "Subtotals"
          },
          "detail": {
            "ar": "استخدم المجاميع المطلوبة قبل إدراج أرصدة التأجيل.",
            "en": "Use required subtotals before including deferral balances."
          },
          "ref": "IFRS 14:21"
        }
      ],
      "flow": [
        {
          "ar": "اعرض إجمالي المدين والدائن منفصلين عن الأصول والخصوم المعتادة.",
          "en": "Show total debit and credit separately from ordinary assets and liabilities."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تضع الرصيد ضمن المدينين التجاريين أو الخصوم المتداولة.",
          "en": "Do not put balances in trade receivables or current liabilities."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الفصل",
            "en": "Separation"
          },
          "treatment": {
            "ar": "لا تصنف أرصدة التأجيل كمتداولة أو غير متداولة ضمن العرض المنفصل.",
            "en": "Do not classify separate deferral balances as current/non-current."
          },
          "ref": "IFRS 14:20–21"
        },
        {
          "item": {
            "ar": "المجاميع",
            "en": "Subtotals"
          },
          "treatment": {
            "ar": "استخدم المجاميع المطلوبة قبل إدراج أرصدة التأجيل.",
            "en": "Use required subtotals before including deferral balances."
          },
          "ref": "IFRS 14:21"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مطابقة المركز",
            "en": "Position bridge"
          },
          "prompt": {
            "ar": "أصول عادية 900,000 وخصوم 420,000، تأجيل مدين70,000 ودائن20,000؛ حقوق الملكية 530,000. طابق المجاميع.",
            "en": "Ordinary assets 900,000 and liabilities 420,000, regulatory debit 70,000 and credit 20,000; equity 530,000. Reconcile totals."
          },
          "calculation": [
            {
              "math": "900,000 + 70,000 = 970,000"
            },
            {
              "math": "530,000 + 420,000 + 20,000 = 970,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 14:20–21"
        }
      ],
      "takeaways": [
        {
          "ar": "اعرض إجمالي المدين والدائن منفصلين عن الأصول والخصوم المعتادة.",
          "en": "Show total debit and credit separately from ordinary assets and liabilities."
        },
        {
          "ar": "لا تضع الرصيد ضمن المدينين التجاريين أو الخصوم المتداولة.",
          "en": "Do not put balances in trade receivables or current liabilities."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اعرض إجمالي المدين والدائن منفصلين عن الأصول والخصوم المعتادة.",
          "en": "Show total debit and credit separately from ordinary assets and liabilities."
        },
        "trap": {
          "ar": "لا تضع الرصيد ضمن المدينين التجاريين أو الخصوم المتداولة.",
          "en": "Do not put balances in trade receivables or current liabilities."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "أصول ثم مدين منفصل.",
              "en": "Assets then separate debit."
            },
            {
              "ar": "حقوق وخصوم ثم دائن منفصل.",
              "en": "Equity and liabilities then separate credit."
            }
          ],
          "why": {
            "ar": "اعرض المدين والدائن كل على حدة دون مقاصة.",
            "en": "Present debit and credit separately without netting."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: اعرض إجمالي المدين والدائن منفصلين عن الأصول والخصوم المعتادة. لا تضع الرصيد ضمن المدينين التجاريين أو الخصوم المتداولة.",
        "en": "Supplementary, not independently examined: Show total debit and credit separately from ordinary assets and liabilities. Do not put balances in trade receivables or current liabilities."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs14-performance",
      "title": {
        "ar": "عرض الأداء وOCI",
        "en": "Performance and OCI"
      },
      "summary": {
        "ar": "افصل صافي الحركة التنظيمية المتعلقة بالربح عن OCI حين تنطبق.",
        "en": "Separate net regulatory movements related to profit from OCI where applicable."
      },
      "rules": [
        {
          "title": {
            "ar": "الربح",
            "en": "Profit"
          },
          "detail": {
            "ar": "اعرض صافي حركة الربح منفصلة مع المجاميع المطلوبة.",
            "en": "Present profit-related net movements separately with required subtotals."
          },
          "ref": "IFRS 14:23"
        },
        {
          "title": {
            "ar": "OCI",
            "en": "OCI"
          },
          "detail": {
            "ar": "اعرض حركة التنظيم المتعلقة ببنود OCI ضمن المجموعة المناسبة لإعادة التصنيف.",
            "en": "Present movements related to OCI in appropriate recycling group."
          },
          "ref": "IFRS 14:22"
        }
      ],
      "flow": [
        {
          "ar": "افصل صافي الحركة التنظيمية المتعلقة بالربح عن OCI حين تنطبق.",
          "en": "Separate net regulatory movements related to profit from OCI where applicable."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تعد تصنيف الحركة التنظيمية إلى الإيراد العادي.",
          "en": "Do not reclassify regulatory movement as ordinary revenue."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الربح",
            "en": "Profit"
          },
          "treatment": {
            "ar": "اعرض صافي حركة الربح منفصلة مع المجاميع المطلوبة.",
            "en": "Present profit-related net movements separately with required subtotals."
          },
          "ref": "IFRS 14:23"
        },
        {
          "item": {
            "ar": "OCI",
            "en": "OCI"
          },
          "treatment": {
            "ar": "اعرض حركة التنظيم المتعلقة ببنود OCI ضمن المجموعة المناسبة لإعادة التصنيف.",
            "en": "Present movements related to OCI in appropriate recycling group."
          },
          "ref": "IFRS 14:22"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مطابقة الربح",
            "en": "Profit bridge"
          },
          "prompt": {
            "ar": "ربح بعد الضريبة قبل الحركة التنظيمية 180,000؛ صافي حركة تنظيمية بعد الضريبة +12,000. كلها مسجلة.",
            "en": "Profit after tax before regulatory movement 180,000; net regulatory movement after tax +12,000. All posted."
          },
          "calculation": [
            {
              "math": "180,000 + 12,000 = 192,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 14:23"
        },
        {
          "title": {
            "ar": "OCI منفصل",
            "en": "Separate OCI"
          },
          "prompt": {
            "ar": "قبل الحركة، ربح 150,000 وOCI غير معاد التصنيف 40,000. حركة تنظيمية متعلقة بالربح -5,000 وبـOCI غير المعاد تصنيفه +3,000؛ مبالغ بعد الضريبة مثبتة.",
            "en": "Before movements profit 150,000 and non-recycling OCI 40,000. Regulatory profit movement -5,000 and non-recycling OCI movement +3,000; posted post-tax amounts."
          },
          "calculation": [
            {
              "math": "150,000 - 5,000 = 145,000"
            },
            {
              "math": "40,000 + 3,000 = 43,000"
            },
            {
              "math": "145,000 + 43,000 = 188,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 14:22–23"
        }
      ],
      "takeaways": [
        {
          "ar": "افصل صافي الحركة التنظيمية المتعلقة بالربح عن OCI حين تنطبق.",
          "en": "Separate net regulatory movements related to profit from OCI where applicable."
        },
        {
          "ar": "لا تعد تصنيف الحركة التنظيمية إلى الإيراد العادي.",
          "en": "Do not reclassify regulatory movement as ordinary revenue."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "افصل صافي الحركة التنظيمية المتعلقة بالربح عن OCI حين تنطبق.",
          "en": "Separate net regulatory movements related to profit from OCI where applicable."
        },
        "trap": {
          "ar": "لا تعد تصنيف الحركة التنظيمية إلى الإيراد العادي.",
          "en": "Do not reclassify regulatory movement as ordinary revenue."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "ربح نهائي.",
              "en": "Final profit."
            }
          ],
          "why": {
            "ar": "هذا جسر عرض لا قيد جديد.",
            "en": "Presentation bridge, no new entry."
          }
        },
        {
          "steps": [
            {
              "ar": "الربح.",
              "en": "Profit."
            },
            {
              "ar": "OCI.",
              "en": "OCI."
            },
            {
              "ar": "الشامل.",
              "en": "Comprehensive income."
            }
          ],
          "why": {
            "ar": "لا تخلط حركة OCI بحركة الربح.",
            "en": "Do not mix OCI and profit movements."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: افصل صافي الحركة التنظيمية المتعلقة بالربح عن OCI حين تنطبق. لا تعد تصنيف الحركة التنظيمية إلى الإيراد العادي.",
        "en": "Supplementary, not independently examined: Separate net regulatory movements related to profit from OCI where applicable. Do not reclassify regulatory movement as ordinary revenue."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs14-tax",
      "title": {
        "ar": "الضريبة المؤجلة",
        "en": "Deferred tax"
      },
      "summary": {
        "ar": "طبق IAS12 مع عرض الضريبة المرتبطة بالأرصدة التنظيمية ضمن مجموعاتها.",
        "en": "Apply IAS12 with tax related to regulatory balances presented with associated groups."
      },
      "rules": [
        {
          "title": {
            "ar": "القياس",
            "en": "Measurement"
          },
          "detail": {
            "ar": "احسب الفروق المؤقتة وفقا لـIAS12.",
            "en": "Determine temporary differences under IAS12."
          },
          "ref": "IFRS 14:B9–B12; IAS 12"
        },
        {
          "title": {
            "ar": "العرض",
            "en": "Presentation"
          },
          "detail": {
            "ar": "أدرج الضريبة المؤجلة المتعلقة بالتأجيل ضمن إجمالي المدين أو الدائن حسب الحالة مع الإفصاح.",
            "en": "Include deferred tax related to regulatory balances in relevant debit or credit total with disclosure."
          },
          "ref": "IFRS 14:B9–B12"
        }
      ],
      "flow": [
        {
          "ar": "طبق IAS12 مع عرض الضريبة المرتبطة بالأرصدة التنظيمية ضمن مجموعاتها.",
          "en": "Apply IAS12 with tax related to regulatory balances presented with associated groups."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تخلط إجمالي التأجيل قبل وبعد الضريبة.",
          "en": "Do not confuse pre-tax and post-tax deferral totals."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "القياس",
            "en": "Measurement"
          },
          "treatment": {
            "ar": "احسب الفروق المؤقتة وفقا لـIAS12.",
            "en": "Determine temporary differences under IAS12."
          },
          "ref": "IFRS 14:B9–B12; IAS 12"
        },
        {
          "item": {
            "ar": "العرض",
            "en": "Presentation"
          },
          "treatment": {
            "ar": "أدرج الضريبة المؤجلة المتعلقة بالتأجيل ضمن إجمالي المدين أو الدائن حسب الحالة مع الإفصاح.",
            "en": "Include deferred tax related to regulatory balances in relevant debit or credit total with disclosure."
          },
          "ref": "IFRS 14:B9–B12"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "أثر ضريبة رصيد مدين",
            "en": "Tax on debit balance"
          },
          "prompt": {
            "ar": "رصيد مدين 100,000 وقاعدة ضريبية صفر، معدل 25%؛ فرق خاضع للضريبة ومعترف به في الربح ولا استثناء، لم تسجل الضريبة.",
            "en": "Debit balance 100,000, tax base zero, tax rate 25%; taxable temporary difference recognized in profit, no exception, tax unposted."
          },
          "calculation": [
            {
              "math": "100,000 - 0 = 100,000"
            },
            {
              "math": "100,000 × 25% = 25,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "ضريبة مؤجلة ضمن حركة تنظيمية",
                "en": "Deferred tax in regulatory movement"
              },
              "debit": 25000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام ضريبة مؤجلة مرتبط بالتأجيل",
                "en": "Deferred tax liability related to deferral"
              },
              "debit": 0,
              "credit": 25000
            }
          ],
          "ref": "IFRS 14:B9–B12; IAS 12"
        }
      ],
      "takeaways": [
        {
          "ar": "طبق IAS12 مع عرض الضريبة المرتبطة بالأرصدة التنظيمية ضمن مجموعاتها.",
          "en": "Apply IAS12 with tax related to regulatory balances presented with associated groups."
        },
        {
          "ar": "لا تخلط إجمالي التأجيل قبل وبعد الضريبة.",
          "en": "Do not confuse pre-tax and post-tax deferral totals."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "طبق IAS12 مع عرض الضريبة المرتبطة بالأرصدة التنظيمية ضمن مجموعاتها.",
          "en": "Apply IAS12 with tax related to regulatory balances presented with associated groups."
        },
        "trap": {
          "ar": "لا تخلط إجمالي التأجيل قبل وبعد الضريبة.",
          "en": "Do not confuse pre-tax and post-tax deferral totals."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "فرق مؤقت.",
              "en": "Temporary difference."
            },
            {
              "ar": "ضريبة مؤجلة دائنة.",
              "en": "Deferred tax liability."
            }
          ],
          "why": {
            "ar": "القيد من IAS12؛ اعرض الضريبة المرتبطة ضمن مجموعة التأجيل الدائن وليس التزام ضريبي عادي.",
            "en": "Entry follows IAS12; present related deferred tax within regulatory credit category rather than ordinary tax liability."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: طبق IAS12 مع عرض الضريبة المرتبطة بالأرصدة التنظيمية ضمن مجموعاتها. لا تخلط إجمالي التأجيل قبل وبعد الضريبة.",
        "en": "Supplementary, not independently examined: Apply IAS12 with tax related to regulatory balances presented with associated groups. Do not confuse pre-tax and post-tax deferral totals."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs14-disclosures",
      "title": {
        "ar": "الإفصاحات والمطابقة",
        "en": "Disclosures and reconciliation"
      },
      "summary": {
        "ar": "اشرح طبيعة التنظيم والمخاطر وحركة الفئات.",
        "en": "Explain regulation nature, risks and category movements."
      },
      "rules": [
        {
          "title": {
            "ar": "البيئة التنظيمية",
            "en": "Regulatory environment"
          },
          "detail": {
            "ar": "اشرح الجهة المنظمة وكيف تحدد التعرفة والمخاطر.",
            "en": "Describe regulator, tariff-setting and risks."
          },
          "ref": "IFRS 14:27–30"
        },
        {
          "title": {
            "ar": "المطابقة",
            "en": "Reconciliation"
          },
          "detail": {
            "ar": "طابق رصيد كل فئة افتتاحا وإغلاقا مع الإضافات والاسترداد والانخفاض وغيرها حسب انطباقها.",
            "en": "Reconcile each class from opening to closing with additions, recovery, impairment and other applicable movements."
          },
          "ref": "IFRS 14:33"
        }
      ],
      "flow": [
        {
          "ar": "اشرح طبيعة التنظيم والمخاطر وحركة الفئات.",
          "en": "Explain regulation nature, risks and category movements."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تكتف بصافي واحد يحجب الحركات.",
          "en": "Do not show a single net amount obscuring movements."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "البيئة التنظيمية",
            "en": "Regulatory environment"
          },
          "treatment": {
            "ar": "اشرح الجهة المنظمة وكيف تحدد التعرفة والمخاطر.",
            "en": "Describe regulator, tariff-setting and risks."
          },
          "ref": "IFRS 14:27–30"
        },
        {
          "item": {
            "ar": "المطابقة",
            "en": "Reconciliation"
          },
          "treatment": {
            "ar": "طابق رصيد كل فئة افتتاحا وإغلاقا مع الإضافات والاسترداد والانخفاض وغيرها حسب انطباقها.",
            "en": "Reconcile each class from opening to closing with additions, recovery, impairment and other applicable movements."
          },
          "ref": "IFRS 14:33"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مطابقة إفصاح",
            "en": "Note reconciliation"
          },
          "prompt": {
            "ar": "مدين افتتاح 120,000، إضافات40,000، استرداد30,000، انخفاض10,000؛ كلها مسجلة. دائن افتتاح50,000، إضافات15,000، عكس5,000.",
            "en": "Opening debit 120,000, additions 40,000, recovery 30,000, impairment 10,000; posted. Opening credit 50,000, additions 15,000, reversal 5,000."
          },
          "calculation": [
            {
              "math": "120,000 + 40,000 - 30,000 - 10,000 = 120,000"
            },
            {
              "math": "50,000 + 15,000 - 5,000 = 60,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 14:33"
        }
      ],
      "takeaways": [
        {
          "ar": "اشرح طبيعة التنظيم والمخاطر وحركة الفئات.",
          "en": "Explain regulation nature, risks and category movements."
        },
        {
          "ar": "لا تكتف بصافي واحد يحجب الحركات.",
          "en": "Do not show a single net amount obscuring movements."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اشرح طبيعة التنظيم والمخاطر وحركة الفئات.",
          "en": "Explain regulation nature, risks and category movements."
        },
        "trap": {
          "ar": "لا تكتف بصافي واحد يحجب الحركات.",
          "en": "Do not show a single net amount obscuring movements."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "مدين إغلاق.",
              "en": "Closing debit."
            },
            {
              "ar": "دائن إغلاق.",
              "en": "Closing credit."
            }
          ],
          "why": {
            "ar": "لا قيد؛ اشرح توقيت الاسترداد والمخاطر بحسب المعلومات المتاحة.",
            "en": "No entry; explain recovery timing and risks using available information."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: اشرح طبيعة التنظيم والمخاطر وحركة الفئات. لا تكتف بصافي واحد يحجب الحركات.",
        "en": "Supplementary, not independently examined: Explain regulation nature, risks and category movements. Do not show a single net amount obscuring movements."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs14-ifrs20-transition",
      "title": {
        "ar": "IFRS20 والانتقال المستقبلي",
        "en": "IFRS20 and future transition"
      },
      "summary": {
        "ar": "IFRS20 صادر في مايو 2026 ويحل محل IFRS14 من 2029 مع السماح بالتطبيق المبكر.",
        "en": "IFRS20 issued May 2026 replaces IFRS14 from 2029, early application permitted."
      },
      "rules": [
        {
          "title": {
            "ar": "تاريخ السريان",
            "en": "Effective date"
          },
          "detail": {
            "ar": "للفترات السنوية التي تبدأ في أو بعد 1 يناير 2029 ما لم يطبق مبكرا.",
            "en": "Annual periods beginning on or after 1 January 2029 unless applied early."
          },
          "ref": "IFRS 20:Effective date"
        },
        {
          "title": {
            "ar": "اختلاف النطاق",
            "en": "Scope difference"
          },
          "detail": {
            "ar": "لا يقتصر IFRS20 على أول تطبيق؛ يحدد نطاق الاتفاق التنظيمي ويكمل IFRS15، فلا تفترض استمرار قياس GAAP السابق.",
            "en": "IFRS20 is not restricted to first adopters; applies to specified regulatory agreements and supplements IFRS15; do not assume prior GAAP continuity."
          },
          "ref": "IFRS 20:scope; IASB May 2026"
        }
      ],
      "flow": [
        {
          "ar": "IFRS20 صادر في مايو 2026 ويحل محل IFRS14 من 2029 مع السماح بالتطبيق المبكر.",
          "en": "IFRS20 issued May 2026 replaces IFRS14 from 2029, early application permitted."
        },
        {
          "ar": "اعرض الحساب المعني.",
          "en": "Show the relevant calculation."
        },
        {
          "ar": "لا تقدم IFRS20 كأنه إلزامي حاليا.",
          "en": "Do not present IFRS20 as currently mandatory."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تاريخ السريان",
            "en": "Effective date"
          },
          "treatment": {
            "ar": "للفترات السنوية التي تبدأ في أو بعد 1 يناير 2029 ما لم يطبق مبكرا.",
            "en": "Annual periods beginning on or after 1 January 2029 unless applied early."
          },
          "ref": "IFRS 20:Effective date"
        },
        {
          "item": {
            "ar": "اختلاف النطاق",
            "en": "Scope difference"
          },
          "treatment": {
            "ar": "لا يقتصر IFRS20 على أول تطبيق؛ يحدد نطاق الاتفاق التنظيمي ويكمل IFRS15، فلا تفترض استمرار قياس GAAP السابق.",
            "en": "IFRS20 is not restricted to first adopters; applies to specified regulatory agreements and supplements IFRS15; do not assume prior GAAP continuity."
          },
          "ref": "IFRS 20:scope; IASB May 2026"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تاريخ الانتقال",
            "en": "Transition date"
          },
          "prompt": {
            "ar": "شركة تطبق IFRS14، سنتها تبدأ 1 يوليو، لا تطبيق مبكر. حدد السنة الأولى الملزمة بـIFRS20.",
            "en": "IFRS14 reporter with year starting 1 July, no early adoption. Determine first mandatory IFRS20 year."
          },
          "calculation": [
            {
              "math": "1 Jul 2028 < 1 Jan 2029"
            },
            {
              "math": "1 Jul 2029 ≥ 1 Jan 2029"
            }
          ],
          "journals": [],
          "ref": "IFRS 20:Effective date"
        }
      ],
      "takeaways": [
        {
          "ar": "IFRS20 صادر في مايو 2026 ويحل محل IFRS14 من 2029 مع السماح بالتطبيق المبكر.",
          "en": "IFRS20 issued May 2026 replaces IFRS14 from 2029, early application permitted."
        },
        {
          "ar": "لا تقدم IFRS20 كأنه إلزامي حاليا.",
          "en": "Do not present IFRS20 as currently mandatory."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "IFRS20 صادر في مايو 2026 ويحل محل IFRS14 من 2029 مع السماح بالتطبيق المبكر.",
          "en": "IFRS20 issued May 2026 replaces IFRS14 from 2029, early application permitted."
        },
        "trap": {
          "ar": "لا تقدم IFRS20 كأنه إلزامي حاليا.",
          "en": "Do not present IFRS20 as currently mandatory."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "آخر بداية قبل السريان.",
              "en": "Last start before effective date."
            },
            {
              "ar": "أول بداية بعد السريان.",
              "en": "First start after effective date."
            }
          ],
          "why": {
            "ar": "لا تسجل أرقاما انتقالية دون تطبيق متطلبات IFRS20 فعليا؛ موضوع مستقبلي خارج نطاق يونيو2027.",
            "en": "Do not post transitional amounts without applying actual IFRS20 requirements; future topic outside June 2027 scope."
          }
        }
      ],
      "exam": {
        "ar": "تكميلي خارج النطاق المستقل: IFRS20 صادر في مايو 2026 ويحل محل IFRS14 من 2029 مع السماح بالتطبيق المبكر. لا تقدم IFRS20 كأنه إلزامي حاليا.",
        "en": "Supplementary, not independently examined: IFRS20 issued May 2026 replaces IFRS14 from 2029, early application permitted. Do not present IFRS20 as currently mandatory."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
