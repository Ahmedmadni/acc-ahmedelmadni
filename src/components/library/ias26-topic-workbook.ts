import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual supplementary IAS 26 examples on retirement-benefit-plan reporting, not employer IAS19 or independent DipIFR Dec26–Jun27 scope. */
export const ias26Topics = [
  {
    "sheet": {
      "id": "ias26-scope",
      "title": {
        "ar": "نطاق الخطة المستقلة",
        "en": "Separate plan scope"
      },
      "summary": {
        "ar": "تقرير خطة التقاعد كوحدة مستقلة لا حسابات رب العمل.",
        "en": "Report the retirement benefit plan as a separate reporting entity, not the employer."
      },
      "rules": [
        {
          "title": {
            "ar": "وحدة التقرير",
            "en": "Reporting entity"
          },
          "detail": {
            "ar": "ينطبق IAS26 على تقارير خطة المنافع لجميع المشاركين باعتبارها وحدة واحدة.",
            "en": "IAS26 applies to plan reports for participants collectively as one entity."
          },
          "ref": "IAS 26:1–3"
        },
        {
          "title": {
            "ar": "جهة العمل",
            "en": "Employer"
          },
          "detail": {
            "ar": "IAS19 يحكم حسابات صاحب العمل لا صافي أصول الخطة في تقريرها المستقل.",
            "en": "IAS19 governs employer accounting, not net assets in standalone plan reports."
          },
          "ref": "IAS 26:4; IAS 19"
        },
        {
          "title": {
            "ar": "الحدود",
            "en": "Boundaries"
          },
          "detail": {
            "ar": "لا تخلط تقرير الخطة مع تعويضات إنهاء الخدمة أو المنافع الأخرى الخارجة عن نطاقها.",
            "en": "Do not confuse plan reporting with termination or other out-of-scope benefits."
          },
          "ref": "IAS 26:7"
        }
      ],
      "flow": [
        {
          "ar": "حدد وحدة التقرير.",
          "en": "Identify reporting entity."
        },
        {
          "ar": "افصل اشتراكات الخطة عن مصروف رب العمل.",
          "en": "Separate plan contributions from employer expense."
        },
        {
          "ar": "سجل عمليات الخطة فقط.",
          "en": "Post plan transactions only."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "وحدة التقرير",
            "en": "Reporting entity"
          },
          "treatment": {
            "ar": "ينطبق IAS26 على تقارير خطة المنافع لجميع المشاركين باعتبارها وحدة واحدة.",
            "en": "IAS26 applies to plan reports for participants collectively as one entity."
          },
          "ref": "IAS 26:1–3"
        },
        {
          "item": {
            "ar": "جهة العمل",
            "en": "Employer"
          },
          "treatment": {
            "ar": "IAS19 يحكم حسابات صاحب العمل لا صافي أصول الخطة في تقريرها المستقل.",
            "en": "IAS19 governs employer accounting, not net assets in standalone plan reports."
          },
          "ref": "IAS 26:4; IAS 19"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "اشتراك من منظورين",
            "en": "Contribution from two perspectives"
          },
          "prompt": {
            "ar": "رب عمل دفع 20,000 ريال لخطة اشتراكات محددة، والموظفون دفعوا 5,000. المبالغ استلمتها الخطة نقدا ولم تسجل. سجلها من منظور الخطة فقط.",
            "en": "Employer paid SAR 20,000 to a defined contribution plan and employees paid 5,000. Plan received cash not yet recorded. Post only in the plan."
          },
          "calculation": [
            {
              "math": "20,000 + 5,000 = 25,000"
            },
            {
              "math": "Employer 20,000; members 5,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "نقد الخطة",
                "en": "Plan cash"
              },
              "debit": 25000,
              "credit": 0
            },
            {
              "account": {
                "ar": "اشتراكات رب العمل",
                "en": "Employer contributions"
              },
              "debit": 0,
              "credit": 20000
            },
            {
              "account": {
                "ar": "اشتراكات المشاركين",
                "en": "Member contributions"
              },
              "debit": 0,
              "credit": 5000
            }
          ],
          "ref": "IAS 26:4,35"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد وحدة التقرير.",
          "en": "Identify reporting entity."
        },
        {
          "ar": "سجل عمليات الخطة فقط.",
          "en": "Post plan transactions only."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تقرير خطة التقاعد كوحدة مستقلة لا حسابات رب العمل.",
          "en": "Report the retirement benefit plan as a separate reporting entity, not the employer."
        },
        "trap": {
          "ar": "لا تسجل مصروف منافع رب العمل داخل تقرير الخطة.",
          "en": "Do not post employer benefit expense in the plan report."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "مجموع المقبوض.",
              "en": "Total receipts."
            },
            {
              "ar": "حدد مصدر الاشتراكات.",
              "en": "Distinguish contribution sources."
            }
          ],
          "why": {
            "ar": "تزيد الاشتراكات الموارد المتاحة للخطة؛ مصروف رب العمل يعالج منفصلا في IAS19.",
            "en": "Contributions increase plan resources; employer expense is accounted for separately under IAS19."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة تكميلية غير مستقلة في DipIFR الحالي: حدد وحدة التقرير. افصل اشتراكات الخطة عن مصروف رب العمل. سجل عمليات الخطة فقط. ارجع إلى IAS19 لحسابات رب العمل.",
        "en": "Supplementary, not independently listed in current DipIFR: Identify reporting entity. Separate plan contributions from employer expense. Post plan transactions only. Use IAS19 for employer accounting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias26-dc-plans",
      "title": {
        "ar": "خطط الاشتراكات المحددة",
        "en": "Defined contribution plans"
      },
      "summary": {
        "ar": "المنافع تعتمد على الاشتراكات وعائد الاستثمار.",
        "en": "Benefits depend on contributions and investment returns."
      },
      "rules": [
        {
          "title": {
            "ar": "التعريف",
            "en": "Definition"
          },
          "detail": {
            "ar": "منافع التقاعد مرتبطة بالمساهمات وعوائد استثمارها؛ لا وعد من الخطة بصيغة منفعة ثابتة.",
            "en": "Retirement benefits depend on contributions and investment income; no fixed benefit formula promised by the plan."
          },
          "ref": "IAS 26:8,13–14"
        },
        {
          "title": {
            "ar": "التقرير",
            "en": "Report"
          },
          "detail": {
            "ar": "عرض صافي الأصول المتاحة ووصف سياسة التمويل.",
            "en": "Present net assets available for benefits and a description of funding policy."
          },
          "ref": "IAS 26:13"
        },
        {
          "title": {
            "ar": "المخاطر",
            "en": "Risk"
          },
          "detail": {
            "ar": "يتحمل المشاركون مخاطر عائد الاستثمار في خطة DC النموذجية.",
            "en": "Participants bear investment return risk in a typical DC plan."
          },
          "ref": "IAS 26:14–16"
        }
      ],
      "flow": [
        {
          "ar": "حدد نوع DC.",
          "en": "Identify DC classification."
        },
        {
          "ar": "اجمع الحركات حسب المصدر.",
          "en": "Aggregate movements by source."
        },
        {
          "ar": "طابق الصافي وسياسة التمويل.",
          "en": "Reconcile net assets and funding policy."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "التعريف",
            "en": "Definition"
          },
          "treatment": {
            "ar": "منافع التقاعد مرتبطة بالمساهمات وعوائد استثمارها؛ لا وعد من الخطة بصيغة منفعة ثابتة.",
            "en": "Retirement benefits depend on contributions and investment income; no fixed benefit formula promised by the plan."
          },
          "ref": "IAS 26:8,13–14"
        },
        {
          "item": {
            "ar": "التقرير",
            "en": "Report"
          },
          "treatment": {
            "ar": "عرض صافي الأصول المتاحة ووصف سياسة التمويل.",
            "en": "Present net assets available for benefits and a description of funding policy."
          },
          "ref": "IAS 26:13"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حساب حركة اشتراكات محددة",
            "en": "Defined contribution roll-forward"
          },
          "prompt": {
            "ar": "صافي افتتاح 400,000، اشتراكات 80,000، عوائد استثمار 24,000، منافع مدفوعة 35,000، نفقات إدارة 9,000؛ كل الحركات مسجلة.",
            "en": "Opening net assets 400,000, contributions 80,000, investment returns 24,000, benefits paid 35,000, administration expenses 9,000; all movements posted."
          },
          "calculation": [
            {
              "math": "80,000 + 24,000 - 35,000 - 9,000 = 60,000"
            },
            {
              "math": "400,000 + 60,000 = 460,000"
            }
          ],
          "journals": [],
          "ref": "IAS 26:13,35"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد نوع DC.",
          "en": "Identify DC classification."
        },
        {
          "ar": "طابق الصافي وسياسة التمويل.",
          "en": "Reconcile net assets and funding policy."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المنافع تعتمد على الاشتراكات وعائد الاستثمار.",
          "en": "Benefits depend on contributions and investment returns."
        },
        "trap": {
          "ar": "لا تخترع التزام منفعة محددة لخطة اشتراكات حقيقية.",
          "en": "Do not invent a defined benefit obligation for a genuine DC plan."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي الزيادة.",
              "en": "Net increase."
            },
            {
              "ar": "صافي الإغلاق.",
              "en": "Closing net assets."
            }
          ],
          "why": {
            "ar": "مطابقة حركة لا قيد جديد، وبيان سياسة التمويل يوضح كيف تتحدد المساهمات.",
            "en": "Roll-forward, no new entry; funding policy describes how contributions are determined."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة تكميلية غير مستقلة في DipIFR الحالي: حدد نوع DC. اجمع الحركات حسب المصدر. طابق الصافي وسياسة التمويل. ارجع إلى IAS19 لحسابات رب العمل.",
        "en": "Supplementary, not independently listed in current DipIFR: Identify DC classification. Aggregate movements by source. Reconcile net assets and funding policy. Use IAS19 for employer accounting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias26-db-reporting",
      "title": {
        "ar": "عرض خطة المنافع المحددة",
        "en": "Defined benefit reporting"
      },
      "summary": {
        "ar": "اعرض الموارد والوعد الاكتواري والنتيجة التمويلية وفق أحد شكلي العرض.",
        "en": "Show resources, actuarial promise and funding outcome using one of the allowed reporting formats."
      },
      "rules": [
        {
          "title": {
            "ar": "صيغة المنافع",
            "en": "Benefit formula"
          },
          "detail": {
            "ar": "تتحدد المنافع وفق صيغة مثل الأجر والخدمة لا من رصيد الاشتراكات وحده.",
            "en": "Benefits are determined by formula, such as salary and service, not contributions alone."
          },
          "ref": "IAS 26:8,17–18"
        },
        {
          "title": {
            "ar": "خيارات العرض",
            "en": "Reporting alternatives"
          },
          "detail": {
            "ar": "إما عرض صافي الأصول والقيمة الحالية الاكتوارية مقسمة مكتسبة وغير مكتسبة والفائض أو العجز؛ أو عرض صافي الأصول مع الإيضاح أو الإحالة إلى تقرير اكتواري مصاحب.",
            "en": "Either present net assets, actuarial PV split vested/non-vested and surplus/deficit; or present net assets with the note or reference to an accompanying actuarial report."
          },
          "ref": "IAS 26:17–20"
        },
        {
          "title": {
            "ar": "سياسة التمويل",
            "en": "Funding policy"
          },
          "detail": {
            "ar": "اشرح علاقة أموال الخطة بالمنافع الموعودة وسياسة معالجة التمويل.",
            "en": "Explain relationship between plan resources and promised benefits and funding policy."
          },
          "ref": "IAS 26:17,19"
        }
      ],
      "flow": [
        {
          "ar": "حدد نوع DB وصيغة المنافع.",
          "en": "Identify DB and benefit formula."
        },
        {
          "ar": "اجمع الوعد الاكتواري.",
          "en": "Aggregate actuarial promise."
        },
        {
          "ar": "قارن الموارد واعرض الفجوة.",
          "en": "Compare resources and show funding gap."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "صيغة المنافع",
            "en": "Benefit formula"
          },
          "treatment": {
            "ar": "تتحدد المنافع وفق صيغة مثل الأجر والخدمة لا من رصيد الاشتراكات وحده.",
            "en": "Benefits are determined by formula, such as salary and service, not contributions alone."
          },
          "ref": "IAS 26:8,17–18"
        },
        {
          "item": {
            "ar": "خيارات العرض",
            "en": "Reporting alternatives"
          },
          "treatment": {
            "ar": "إما عرض صافي الأصول والقيمة الحالية الاكتوارية مقسمة مكتسبة وغير مكتسبة والفائض أو العجز؛ أو عرض صافي الأصول مع الإيضاح أو الإحالة إلى تقرير اكتواري مصاحب.",
            "en": "Either present net assets, actuarial PV split vested/non-vested and surplus/deficit; or present net assets with the note or reference to an accompanying actuarial report."
          },
          "ref": "IAS 26:17–20"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "عجز تمويلي",
            "en": "Funding deficit"
          },
          "prompt": {
            "ar": "صافي أصول خطة DB 800,000؛ اكتواري المنافع المكتسبة 700,000 وغير المكتسبة 250,000. اعد جدول التقرير الكامل.",
            "en": "DB plan net assets 800,000; actuarial vested benefits 700,000 and non-vested 250,000. Prepare full report schedule."
          },
          "calculation": [
            {
              "math": "700,000 + 250,000 = 950,000"
            },
            {
              "math": "800,000 - 950,000 = -150,000"
            }
          ],
          "journals": [],
          "ref": "IAS 26:17"
        },
        {
          "title": {
            "ar": "فائض تمويلي",
            "en": "Funding surplus"
          },
          "prompt": {
            "ar": "موارد صافية 1,050,000، منافع مكتسبة 650,000 وغير مكتسبة 300,000. ما الفائض؟",
            "en": "Net resources 1,050,000, vested benefits 650,000 and non-vested 300,000. What is the surplus?"
          },
          "calculation": [
            {
              "math": "650,000 + 300,000 = 950,000"
            },
            {
              "math": "1,050,000 - 950,000 = 100,000"
            }
          ],
          "journals": [],
          "ref": "IAS 26:17"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد نوع DB وصيغة المنافع.",
          "en": "Identify DB and benefit formula."
        },
        {
          "ar": "قارن الموارد واعرض الفجوة.",
          "en": "Compare resources and show funding gap."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اعرض الموارد والوعد الاكتواري والنتيجة التمويلية وفق أحد شكلي العرض.",
          "en": "Show resources, actuarial promise and funding outcome using one of the allowed reporting formats."
        },
        "trap": {
          "ar": "لا تخصم الوعد من صافي الأصول ثم تخصمه ثانية في جدول التمويل.",
          "en": "Do not deduct the promise from net assets and then again in the funding table."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المنافع الموعودة.",
              "en": "Promised benefits."
            },
            {
              "ar": "عجز التمويل.",
              "en": "Funding deficit."
            }
          ],
          "why": {
            "ar": "العجز مؤشر تمويلي في تقرير الخطة لا قيد التزام رب العمل IAS19؛ يمكن عرض التفاصيل في تقرير اكتواري مصاحب مع إحالة واضحة.",
            "en": "Deficit is a plan funding indicator, not an IAS19 employer posting; details may be in the accompanying actuarial report with clear reference."
          }
        },
        {
          "steps": [
            {
              "ar": "إجمالي الوعد.",
              "en": "Total promise."
            },
            {
              "ar": "الفائض.",
              "en": "Surplus."
            }
          ],
          "why": {
            "ar": "لا يعني الفائض تلقائيا أن صاحب العمل يسترد النقد؛ شروط الحق والاسترداد تخضع لأحكام مختلفة.",
            "en": "Surplus does not automatically mean employer can recover cash; rights and recoverability follow separate requirements."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة تكميلية غير مستقلة في DipIFR الحالي: حدد نوع DB وصيغة المنافع. اجمع الوعد الاكتواري. قارن الموارد واعرض الفجوة. ارجع إلى IAS19 لحسابات رب العمل.",
        "en": "Supplementary, not independently listed in current DipIFR: Identify DB and benefit formula. Aggregate actuarial promise. Compare resources and show funding gap. Use IAS19 for employer accounting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias26-actuarial-pv",
      "title": {
        "ar": "القيمة الحالية الاكتوارية",
        "en": "Actuarial present value"
      },
      "summary": {
        "ar": "اعرض المنافع المرتبطة بالخدمة حتى تاريخ التقييم، مع الفصل بين المكتسبة وغير المكتسبة.",
        "en": "Show benefits attributable to service up to valuation date, distinguishing vested and non-vested."
      },
      "rules": [
        {
          "title": {
            "ar": "المكتسبة",
            "en": "Vested"
          },
          "detail": {
            "ar": "حقوق لا تتوقف على استمرار العمل بعد تاريخ التقييم.",
            "en": "Rights not conditional on continued employment after valuation date."
          },
          "ref": "IAS 26:8"
        },
        {
          "title": {
            "ar": "غير المكتسبة",
            "en": "Non-vested"
          },
          "detail": {
            "ar": "منافع مرتبطة بخدمة منجزة لكن الاستحقاق النهائي مشروط؛ تدرج في القيمة الاكتوارية بحسب التقييم.",
            "en": "Benefits attributable to service rendered but final entitlement conditional; include in actuarial PV as assessed."
          },
          "ref": "IAS 26:8,17,21"
        },
        {
          "title": {
            "ar": "الخصم",
            "en": "Discounting"
          },
          "detail": {
            "ar": "تستخدم الافتراضات الاكتوارية لقياس القيمة الحالية، وليس مجموع المدفوعات الاسمية فقط.",
            "en": "Actuarial assumptions measure present value rather than merely nominal payments."
          },
          "ref": "IAS 26:21–23"
        }
      ],
      "flow": [
        {
          "ar": "حدد الخدمة المكتسبة والشروط.",
          "en": "Identify earned service and conditions."
        },
        {
          "ar": "استخدم التقدير الاكتواري والخصم.",
          "en": "Apply actuarial estimate and discount."
        },
        {
          "ar": "اعرض المكتسب وغير المكتسب.",
          "en": "Present vested and non-vested."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "المكتسبة",
            "en": "Vested"
          },
          "treatment": {
            "ar": "حقوق لا تتوقف على استمرار العمل بعد تاريخ التقييم.",
            "en": "Rights not conditional on continued employment after valuation date."
          },
          "ref": "IAS 26:8"
        },
        {
          "item": {
            "ar": "غير المكتسبة",
            "en": "Non-vested"
          },
          "treatment": {
            "ar": "منافع مرتبطة بخدمة منجزة لكن الاستحقاق النهائي مشروط؛ تدرج في القيمة الاكتوارية بحسب التقييم.",
            "en": "Benefits attributable to service rendered but final entitlement conditional; include in actuarial PV as assessed."
          },
          "ref": "IAS 26:8,17,21"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "خصم منفعة واحدة",
            "en": "Discounted benefit"
          },
          "prompt": {
            "ar": "للتبسيط، منفعة مكتسبة مؤكدة الدفع 121,000 بعد سنتين ولا تدفقات أخرى؛ معدل خصم 10% سنويا مفترض. احسب القيمة الحالية.",
            "en": "Simplified: vested benefit 121,000 payable in two years, no other cash flows; assumed annual discount rate 10%. Calculate PV."
          },
          "calculation": [
            {
              "math": "1.10² = 1.21"
            },
            {
              "math": "121,000 / 1.21 = 100,000"
            }
          ],
          "journals": [],
          "ref": "IAS 26:21"
        },
        {
          "title": {
            "ar": "منافع خاضعة لشروط",
            "en": "Conditional benefits"
          },
          "prompt": {
            "ar": "الاكتواري قدّم قيمة حالية 360,000 للمكتسبة و90,000 لغير المكتسبة محسوبة بعد الافتراضات المناسبة. صافي الأصول 430,000. اعرض القيمة الإجمالية والفجوة.",
            "en": "Actuary supplies PV 360,000 vested and 90,000 non-vested after relevant assumptions. Net assets 430,000. Show total and gap."
          },
          "calculation": [
            {
              "math": "360,000 + 90,000 = 450,000"
            },
            {
              "math": "450,000 - 430,000 = 20,000"
            }
          ],
          "journals": [],
          "ref": "IAS 26:17,21"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد الخدمة المكتسبة والشروط.",
          "en": "Identify earned service and conditions."
        },
        {
          "ar": "اعرض المكتسب وغير المكتسب.",
          "en": "Present vested and non-vested."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اعرض المنافع المرتبطة بالخدمة حتى تاريخ التقييم، مع الفصل بين المكتسبة وغير المكتسبة.",
          "en": "Show benefits attributable to service up to valuation date, distinguishing vested and non-vested."
        },
        "trap": {
          "ar": "لا تستبعد كل المنافع غير المكتسبة من الإفصاح.",
          "en": "Do not exclude all non-vested benefits from disclosure."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "عامل الخصم لسنتين.",
              "en": "Two-year discount denominator."
            },
            {
              "ar": "قيمة حالية.",
              "en": "Present value."
            }
          ],
          "why": {
            "ar": "هذا عرض اكتواري مبسط لا قيد نقدي ولا تقييم كامل للمعاشات طويلة الأجل.",
            "en": "This is a simplified actuarial illustration, not a cash posting or full long-term pension valuation."
          }
        },
        {
          "steps": [
            {
              "ar": "إجمالي القيمة الحالية.",
              "en": "Total actuarial PV."
            },
            {
              "ar": "عجز الموارد.",
              "en": "Resource deficit."
            }
          ],
          "why": {
            "ar": "غير المكتسبة ليست صفرا لمجرد وجود شرط خدمة؛ استخدم تقدير الاكتواري المعطى.",
            "en": "Non-vested is not zero merely because a service condition exists; use supplied actuarial estimate."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة تكميلية غير مستقلة في DipIFR الحالي: حدد الخدمة المكتسبة والشروط. استخدم التقدير الاكتواري والخصم. اعرض المكتسب وغير المكتسب. ارجع إلى IAS19 لحسابات رب العمل.",
        "en": "Supplementary, not independently listed in current DipIFR: Identify earned service and conditions. Apply actuarial estimate and discount. Present vested and non-vested. Use IAS19 for employer accounting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias26-salary-assumptions",
      "title": {
        "ar": "افتراضات الرواتب والتقييم",
        "en": "Salary and valuation assumptions"
      },
      "summary": {
        "ar": "IAS26 يسمح ببيان القيمة الحالية على أساس رواتب حالية أو متوقعة مع الإفصاح عن الأساس.",
        "en": "IAS26 allows current or projected salaries for disclosed actuarial PV, with basis disclosed."
      },
      "rules": [
        {
          "title": {
            "ar": "الأساس الحالي",
            "en": "Current salary basis"
          },
          "detail": {
            "ar": "يمكن قياس الوعد على أساس الرواتب الحالية، مع مراعاة الخدمة حتى تاريخ التقرير.",
            "en": "Promised benefits may be measured using current salaries, taking service to reporting date into account."
          },
          "ref": "IAS 26:21"
        },
        {
          "title": {
            "ar": "الأساس المتوقع",
            "en": "Projected salary basis"
          },
          "detail": {
            "ar": "يمكن استخدام الرواتب المتوقعة، مع شرح أساس القياس وأثر تغير الافتراضات المهمة.",
            "en": "Projected salaries may be used, disclosing measurement basis and effects of significant assumption changes."
          },
          "ref": "IAS 26:21,24"
        },
        {
          "title": {
            "ar": "تاريخ التقييم",
            "en": "Valuation date"
          },
          "detail": {
            "ar": "إن لم يوجد تقييم اكتواري في تاريخ التقرير يستخدم الأحدث كأساس ويذكر تاريخ التقييم.",
            "en": "If no actuarial valuation exists at reporting date, use most recent as basis and disclose its date."
          },
          "ref": "IAS 26:22"
        }
      ],
      "flow": [
        {
          "ar": "حدد أساس الراتب.",
          "en": "Determine salary basis."
        },
        {
          "ar": "احسب القيمة الحالية.",
          "en": "Calculate present value."
        },
        {
          "ar": "افصح عن الافتراضات وتاريخ التقييم.",
          "en": "Disclose assumptions and valuation date."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الأساس الحالي",
            "en": "Current salary basis"
          },
          "treatment": {
            "ar": "يمكن قياس الوعد على أساس الرواتب الحالية، مع مراعاة الخدمة حتى تاريخ التقرير.",
            "en": "Promised benefits may be measured using current salaries, taking service to reporting date into account."
          },
          "ref": "IAS 26:21"
        },
        {
          "item": {
            "ar": "الأساس المتوقع",
            "en": "Projected salary basis"
          },
          "treatment": {
            "ar": "يمكن استخدام الرواتب المتوقعة، مع شرح أساس القياس وأثر تغير الافتراضات المهمة.",
            "en": "Projected salaries may be used, disclosing measurement basis and effects of significant assumption changes."
          },
          "ref": "IAS 26:21,24"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "أثر الراتب على منفعة",
            "en": "Salary basis illustration"
          },
          "prompt": {
            "ar": "حالة مبسطة: منفعة دفعة واحدة 20% من الراتب عن خمس سنوات خدمة مكتسبة، أي 100% من الراتب المعني. راتب حالي 100,000 ومتوقع 121,000 عند الدفع بعد سنتين. خصم 10% سنويا، لا عوامل أخرى. قارن الأساسين.",
            "en": "Simplified single-payment benefit of 20% of salary per each of five earned service years, i.e. 100% of relevant salary. Current salary 100,000 and projected 121,000 at payment in two years. Discount 10% annually, no other factors. Compare bases."
          },
          "calculation": [
            {
              "math": "20% × 5 = 100%"
            },
            {
              "math": "100,000 / 1.21 = 82,645"
            },
            {
              "math": "121,000 / 1.21 = 100,000"
            },
            {
              "math": "100,000 - 82,645 = 17,355"
            }
          ],
          "journals": [],
          "ref": "IAS 26:21–24"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد أساس الراتب.",
          "en": "Determine salary basis."
        },
        {
          "ar": "افصح عن الافتراضات وتاريخ التقييم.",
          "en": "Disclose assumptions and valuation date."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "IAS26 يسمح ببيان القيمة الحالية على أساس رواتب حالية أو متوقعة مع الإفصاح عن الأساس.",
          "en": "IAS26 allows current or projected salaries for disclosed actuarial PV, with basis disclosed."
        },
        "trap": {
          "ar": "لا تنقل خيار الرواتب IAS26 تلقائيا إلى IAS19.",
          "en": "Do not automatically carry IAS26 salary basis choice into IAS19."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "عامل الخدمة.",
              "en": "Service factor."
            },
            {
              "ar": "القيمة على أساس الراتب الحالي (مقرب).",
              "en": "PV on current salary basis (rounded)."
            },
            {
              "ar": "القيمة على أساس الراتب المتوقع.",
              "en": "PV on projected salary basis."
            },
            {
              "ar": "الفرق المقرب.",
              "en": "Rounded difference."
            }
          ],
          "why": {
            "ar": "الفرق يوضح حساسية الأساس لا يفرض تغيير السياسة أو قيدا؛ يختلف عن إلزاميات قياس رب العمل IAS19.",
            "en": "Difference illustrates basis sensitivity, not mandatory policy change or entry; IAS19 employer measurement requirements differ."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة تكميلية غير مستقلة في DipIFR الحالي: حدد أساس الراتب. احسب القيمة الحالية. افصح عن الافتراضات وتاريخ التقييم. ارجع إلى IAS19 لحسابات رب العمل.",
        "en": "Supplementary, not independently listed in current DipIFR: Determine salary basis. Calculate present value. Disclose assumptions and valuation date. Use IAS19 for employer accounting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias26-net-assets",
      "title": {
        "ar": "صافي الأصول المتاحة للمنافع",
        "en": "Net assets available for benefits"
      },
      "summary": {
        "ar": "اجمع الأصول واطرح الالتزامات غير الوعد الاكتواري بالمنافع.",
        "en": "Aggregate plan assets and deduct liabilities other than actuarially promised benefits."
      },
      "rules": [
        {
          "title": {
            "ar": "الأصول",
            "en": "Assets"
          },
          "detail": {
            "ar": "تتضمن أموال الخطة ونقدها واستثماراتها والأرصدة الأخرى المنطبقة.",
            "en": "Include plan funds, cash, investments and other applicable receivables."
          },
          "ref": "IAS 26:8,35"
        },
        {
          "title": {
            "ar": "الخصوم",
            "en": "Liabilities"
          },
          "detail": {
            "ar": "صافي الأصول يخصم التزامات الخطة غير القيمة الحالية الاكتوارية للمنافع الموعودة.",
            "en": "Net assets deduct plan liabilities other than actuarial PV of promised benefits."
          },
          "ref": "IAS 26:8"
        },
        {
          "title": {
            "ar": "المطابقة",
            "en": "Reconciliation"
          },
          "detail": {
            "ar": "اعرض الأصول حسب الفئات والالتزامات الأخرى، ثم قارن الصافي بالوعد إذا كانت DB.",
            "en": "Present assets by category and other liabilities, then compare net amount with promise if DB."
          },
          "ref": "IAS 26:17,35"
        }
      ],
      "flow": [
        {
          "ar": "اجمع أصول الخطة.",
          "en": "Aggregate plan assets."
        },
        {
          "ar": "اطرح الخصوم الأخرى.",
          "en": "Deduct other liabilities."
        },
        {
          "ar": "قارن الوعد دون خصم مزدوج.",
          "en": "Compare promise without double deduction."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الأصول",
            "en": "Assets"
          },
          "treatment": {
            "ar": "تتضمن أموال الخطة ونقدها واستثماراتها والأرصدة الأخرى المنطبقة.",
            "en": "Include plan funds, cash, investments and other applicable receivables."
          },
          "ref": "IAS 26:8,35"
        },
        {
          "item": {
            "ar": "الخصوم",
            "en": "Liabilities"
          },
          "treatment": {
            "ar": "صافي الأصول يخصم التزامات الخطة غير القيمة الحالية الاكتوارية للمنافع الموعودة.",
            "en": "Net assets deduct plan liabilities other than actuarial PV of promised benefits."
          },
          "ref": "IAS 26:8"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "صافي موارد الخطة",
            "en": "Net plan resources"
          },
          "prompt": {
            "ar": "استثمارات 730,000، نقد 80,000، اشتراكات مستحقة قابلة للتحصيل 30,000، مصروفات إدارة دائنة 20,000. القيمة الاكتوارية 900,000. احسب الصافي والفجوة.",
            "en": "Investments 730,000, cash 80,000, collectible contributions receivable 30,000, administration payables 20,000; actuarial PV 900,000. Calculate net and gap."
          },
          "calculation": [
            {
              "math": "730,000 + 80,000 + 30,000 = 840,000"
            },
            {
              "math": "840,000 - 20,000 = 820,000"
            },
            {
              "math": "900,000 - 820,000 = 80,000"
            }
          ],
          "journals": [],
          "ref": "IAS 26:8,17,35"
        }
      ],
      "takeaways": [
        {
          "ar": "اجمع أصول الخطة.",
          "en": "Aggregate plan assets."
        },
        {
          "ar": "قارن الوعد دون خصم مزدوج.",
          "en": "Compare promise without double deduction."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اجمع الأصول واطرح الالتزامات غير الوعد الاكتواري بالمنافع.",
          "en": "Aggregate plan assets and deduct liabilities other than actuarially promised benefits."
        },
        "trap": {
          "ar": "لا تحسب صافي الأصول بعد خصم المنافع الموعودة ثم تعيد خصمها.",
          "en": "Do not deduct promised benefits from net assets and again from funding position."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إجمالي الأصول.",
              "en": "Total assets."
            },
            {
              "ar": "صافي الأصول.",
              "en": "Net assets available."
            },
            {
              "ar": "فجوة التمويل.",
              "en": "Funding gap."
            }
          ],
          "why": {
            "ar": "القيمة الاكتوارية لا تخصم لحساب صافي الأصول المتاحة، لكنها تقارن بالصافي في عرض DB.",
            "en": "Actuarial PV is not deducted in computing net assets available, but is compared with them in DB reporting."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة تكميلية غير مستقلة في DipIFR الحالي: اجمع أصول الخطة. اطرح الخصوم الأخرى. قارن الوعد دون خصم مزدوج. ارجع إلى IAS19 لحسابات رب العمل.",
        "en": "Supplementary, not independently listed in current DipIFR: Aggregate plan assets. Deduct other liabilities. Compare promise without double deduction. Use IAS19 for employer accounting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias26-investment-measurement",
      "title": {
        "ar": "قياس استثمارات الخطة",
        "en": "Plan investment measurement"
      },
      "summary": {
        "ar": "القيمة العادلة أساس استثمارات الخطة وتظهر تغيراتها ضمن حركة صافي الأصول.",
        "en": "Fair value is the plan investment basis; changes appear in net-asset movements."
      },
      "rules": [
        {
          "title": {
            "ar": "القيمة العادلة",
            "en": "Fair value"
          },
          "detail": {
            "ar": "تحمل استثمارات الخطة بالقيمة العادلة؛ أسعار السوق دليل المعتاد للأوراق المتداولة.",
            "en": "Carry plan investments at fair value; quoted prices are customary evidence for marketable securities."
          },
          "ref": "IAS 26:32–33"
        },
        {
          "title": {
            "ar": "تعذر التقدير",
            "en": "Inability to estimate"
          },
          "detail": {
            "ar": "عندما يتعذر تقدير القيمة العادلة، اذكر سبب عدم استخدامها؛ لا تجعل التكلفة خيارا عاما.",
            "en": "Where fair value cannot be estimated, disclose why it is not used; cost is not a general option."
          },
          "ref": "IAS 26:33"
        },
        {
          "title": {
            "ar": "حركة القيمة",
            "en": "Value movements"
          },
          "detail": {
            "ar": "أظهر أرباح وخسائر البيع وتغير قيمة الاستثمارات في بيان حركة صافي الأصول.",
            "en": "Show disposal results and investment value changes in net asset movement statement."
          },
          "ref": "IAS 26:35; IFRIC May 2010 agenda decision"
        }
      ],
      "flow": [
        {
          "ar": "حدد قيمة عادلة موثوقة.",
          "en": "Identify fair value."
        },
        {
          "ar": "احسب فرق التقييم أو البيع.",
          "en": "Calculate valuation or disposal movement."
        },
        {
          "ar": "اعرض الحركة ضمن صافي الأصول.",
          "en": "Present movement in net assets."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "القيمة العادلة",
            "en": "Fair value"
          },
          "treatment": {
            "ar": "تحمل استثمارات الخطة بالقيمة العادلة؛ أسعار السوق دليل المعتاد للأوراق المتداولة.",
            "en": "Carry plan investments at fair value; quoted prices are customary evidence for marketable securities."
          },
          "ref": "IAS 26:32–33"
        },
        {
          "item": {
            "ar": "تعذر التقدير",
            "en": "Inability to estimate"
          },
          "treatment": {
            "ar": "عندما يتعذر تقدير القيمة العادلة، اذكر سبب عدم استخدامها؛ لا تجعل التكلفة خيارا عاما.",
            "en": "Where fair value cannot be estimated, disclose why it is not used; cost is not a general option."
          },
          "ref": "IAS 26:33"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ارتفاع قيمة استثمار",
            "en": "Investment appreciation"
          },
          "prompt": {
            "ar": "استثمار متداول في خطة قيمته الدفترية قبل تحديث نهاية السنة 220,000 وسعر السوق 245,000. لم يسجل الفرق. سجل تعديل الخطة.",
            "en": "Marketable plan investment carrying value before year-end update 220,000 and quoted fair value 245,000. Difference unposted. Record plan adjustment."
          },
          "calculation": [
            {
              "math": "245,000 - 220,000 = 25,000"
            },
            {
              "math": "245,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "استثمارات الخطة",
                "en": "Plan investments"
              },
              "debit": 25000,
              "credit": 0
            },
            {
              "account": {
                "ar": "زيادة قيمة استثمارات في حركة صافي الأصول",
                "en": "Investment value gain in net asset movements"
              },
              "debit": 0,
              "credit": 25000
            }
          ],
          "ref": "IAS 26:32,35"
        },
        {
          "title": {
            "ar": "بيع استثمار",
            "en": "Investment sale"
          },
          "prompt": {
            "ar": "الخطة باعت استثمارا قيمته الدفترية العادلة 100,000 مقابل 108,000 نقدا، دون تكاليف بيع ولم تسجل الصفقة. احسب الفرق وسجل.",
            "en": "Plan sold investment with fair-value carrying amount 100,000 for cash 108,000, no sale costs, unposted. Calculate and record."
          },
          "calculation": [
            {
              "math": "108,000"
            },
            {
              "math": "108,000 - 100,000 = 8,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "نقد الخطة",
                "en": "Plan cash"
              },
              "debit": 108000,
              "credit": 0
            },
            {
              "account": {
                "ar": "استثمار الخطة",
                "en": "Plan investment"
              },
              "debit": 0,
              "credit": 100000
            },
            {
              "account": {
                "ar": "مكسب بيع في حركة صافي الأصول",
                "en": "Disposal gain in net asset movements"
              },
              "debit": 0,
              "credit": 8000
            }
          ],
          "ref": "IAS 26:35"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد قيمة عادلة موثوقة.",
          "en": "Identify fair value."
        },
        {
          "ar": "اعرض الحركة ضمن صافي الأصول.",
          "en": "Present movement in net assets."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "القيمة العادلة أساس استثمارات الخطة وتظهر تغيراتها ضمن حركة صافي الأصول.",
          "en": "Fair value is the plan investment basis; changes appear in net-asset movements."
        },
        "trap": {
          "ar": "لا تعامل القيمة العادلة كسياسة OCI منفصلة في تقرير الخطة.",
          "en": "Do not treat fair value as a separate employer-style OCI policy in plan reporting."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "فرق القيمة.",
              "en": "Value movement."
            },
            {
              "ar": "القيمة العادلة الختامية.",
              "en": "Closing fair value."
            }
          ],
          "why": {
            "ar": "الزيادة تدخل حركة صافي الأصول؛ ليست OCI رب العمل ولا قيد IAS19.",
            "en": "Increase enters net asset movements; not employer OCI or IAS19 entry."
          }
        },
        {
          "steps": [
            {
              "ar": "عائد البيع النقدي.",
              "en": "Cash proceeds."
            },
            {
              "ar": "مكسب البيع.",
              "en": "Disposal gain."
            }
          ],
          "why": {
            "ar": "لا تضف كل المتحصلات كدخل؛ فرق البيع فقط يغير صافي الأصول.",
            "en": "Do not treat all proceeds as income; only disposal gain changes net assets."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة تكميلية غير مستقلة في DipIFR الحالي: حدد قيمة عادلة موثوقة. احسب فرق التقييم أو البيع. اعرض الحركة ضمن صافي الأصول. ارجع إلى IAS19 لحسابات رب العمل.",
        "en": "Supplementary, not independently listed in current DipIFR: Identify fair value. Calculate valuation or disposal movement. Present movement in net assets. Use IAS19 for employer accounting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias26-funding-reconciliation",
      "title": {
        "ar": "مطابقة التمويل والحركات",
        "en": "Funding and movement reconciliation"
      },
      "summary": {
        "ar": "اعرض مصادر الزيادة والانخفاض ثم قارن الموارد بالوعد.",
        "en": "Show sources of increases and decreases, then compare resources with promises."
      },
      "rules": [
        {
          "title": {
            "ar": "مصادر الموارد",
            "en": "Resources"
          },
          "detail": {
            "ar": "افصل اشتراكات رب العمل والمشاركين ودخل الاستثمار.",
            "en": "Separate employer/member contributions and investment income."
          },
          "ref": "IAS 26:35"
        },
        {
          "title": {
            "ar": "الاستخدامات",
            "en": "Uses"
          },
          "detail": {
            "ar": "افصل المنافع المدفوعة أو المستحقة والنفقات الإدارية والضرائب والتحويلات حيث تنطبق.",
            "en": "Separate benefits paid or payable, administration, taxes and transfers as applicable."
          },
          "ref": "IAS 26:35"
        },
        {
          "title": {
            "ar": "التمويل",
            "en": "Funding position"
          },
          "detail": {
            "ar": "اشرح العلاقة بين الموارد والاكتواري وسياسة التمويل؛ ليست بالضرورة قياس IAS19 لدى رب العمل.",
            "en": "Explain relationship between resources, actuarial valuations and funding policy; not necessarily employer IAS19 measurement."
          },
          "ref": "IAS 26:17,19"
        }
      ],
      "flow": [
        {
          "ar": "ابدأ برصيد الافتتاح.",
          "en": "Start with opening balance."
        },
        {
          "ar": "افصل الزيادات والانخفاضات.",
          "en": "Separate increases and decreases."
        },
        {
          "ar": "طابق الإغلاق وفجوة التمويل.",
          "en": "Reconcile closing and funding gap."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مصادر الموارد",
            "en": "Resources"
          },
          "treatment": {
            "ar": "افصل اشتراكات رب العمل والمشاركين ودخل الاستثمار.",
            "en": "Separate employer/member contributions and investment income."
          },
          "ref": "IAS 26:35"
        },
        {
          "item": {
            "ar": "الاستخدامات",
            "en": "Uses"
          },
          "treatment": {
            "ar": "افصل المنافع المدفوعة أو المستحقة والنفقات الإدارية والضرائب والتحويلات حيث تنطبق.",
            "en": "Separate benefits paid or payable, administration, taxes and transfers as applicable."
          },
          "ref": "IAS 26:35"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مطابقة كاملة",
            "en": "Complete funding roll-forward"
          },
          "prompt": {
            "ar": "صافي افتتاح 900,000؛ اشتراكات رب عمل 100,000 ومشاركين 40,000؛ عوائد 30,000 وزيادة قيمة 20,000؛ منافع 80,000، إدارة 10,000 وضريبة 5,000. كل الحركات مسجلة. القيمة الاكتوارية الختامية 1,080,000.",
            "en": "Opening net assets 900,000; employer contributions 100,000 and members 40,000; income 30,000 and value gains 20,000; benefits 80,000, administration 10,000 and tax 5,000. All posted. Closing actuarial PV 1,080,000."
          },
          "calculation": [
            {
              "math": "100,000 + 40,000 + 30,000 + 20,000 = 190,000"
            },
            {
              "math": "80,000 + 10,000 + 5,000 = 95,000"
            },
            {
              "math": "900,000 + 190,000 - 95,000 = 995,000"
            },
            {
              "math": "1,080,000 - 995,000 = 85,000"
            }
          ],
          "journals": [],
          "ref": "IAS 26:17,35"
        }
      ],
      "takeaways": [
        {
          "ar": "ابدأ برصيد الافتتاح.",
          "en": "Start with opening balance."
        },
        {
          "ar": "طابق الإغلاق وفجوة التمويل.",
          "en": "Reconcile closing and funding gap."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اعرض مصادر الزيادة والانخفاض ثم قارن الموارد بالوعد.",
          "en": "Show sources of increases and decreases, then compare resources with promises."
        },
        "trap": {
          "ar": "لا تعتبر العجز مساوية لمطالبة نقدية مؤكدة على رب العمل.",
          "en": "Do not equate deficit to a confirmed cash claim on employer."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إجمالي الزيادات.",
              "en": "Total increases."
            },
            {
              "ar": "إجمالي الانخفاضات.",
              "en": "Total decreases."
            },
            {
              "ar": "صافي إغلاق.",
              "en": "Closing net assets."
            },
            {
              "ar": "عجز التمويل.",
              "en": "Funding deficit."
            }
          ],
          "why": {
            "ar": "اعرض صافي الحركة 95,000، ثم العجز الاكتواري؛ لا قيد لأن الحركات مسجلة.",
            "en": "Present net movement 95,000, then actuarial deficit; no entry as movements posted."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة تكميلية غير مستقلة في DipIFR الحالي: ابدأ برصيد الافتتاح. افصل الزيادات والانخفاضات. طابق الإغلاق وفجوة التمويل. ارجع إلى IAS19 لحسابات رب العمل.",
        "en": "Supplementary, not independently listed in current DipIFR: Start with opening balance. Separate increases and decreases. Reconcile closing and funding gap. Use IAS19 for employer accounting."
      }
    }
  },
  {
    "sheet": {
      "id": "ias26-disclosures",
      "title": {
        "ar": "إفصاح الخطة وتركيز الاستثمار",
        "en": "Plan disclosures and investment concentration"
      },
      "summary": {
        "ar": "اشرح وصف الخطة والسياسات والمخاطر ومكونات الموارد.",
        "en": "Explain plan description, policies, risks and resource components."
      },
      "rules": [
        {
          "title": {
            "ar": "الوصف",
            "en": "Description"
          },
          "detail": {
            "ar": "اذكر الأطراف المشاركة وطبيعة المنافع والاشتراكات والتغييرات الجوهرية حسب انطباقها.",
            "en": "Describe participants, benefits, contribution arrangements and material changes as applicable."
          },
          "ref": "IAS 26:34,36"
        },
        {
          "title": {
            "ar": "السياسات",
            "en": "Policies"
          },
          "detail": {
            "ar": "قدم سياسات المحاسبة الهامة ووصف التمويل وطريقة الافتراضات الاكتوارية عند انطباقها.",
            "en": "Provide significant accounting policies, funding description and actuarial assumptions where relevant."
          },
          "ref": "IAS 26:34–35"
        },
        {
          "title": {
            "ar": "التركيز",
            "en": "Concentration"
          },
          "detail": {
            "ar": "أفصح عن تفاصيل الاستثمارات الفردية التي تتجاوز 5% من صافي الأصول أو 5% من فئة أو نوع الأوراق المالية، وأي استثمار في رب العمل.",
            "en": "Disclose individual investments exceeding 5% of net assets or 5% of a class/type of securities, and any employer investment."
          },
          "ref": "IAS 26:35(a)"
        }
      ],
      "flow": [
        {
          "ar": "حدد طبيعة الخطة والسياسات.",
          "en": "Identify plan description and policies."
        },
        {
          "ar": "اختبر التركيز على الصافي والفئة.",
          "en": "Test concentration against net assets and class."
        },
        {
          "ar": "افصح عن استثمار رب العمل.",
          "en": "Disclose employer investment."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الوصف",
            "en": "Description"
          },
          "treatment": {
            "ar": "اذكر الأطراف المشاركة وطبيعة المنافع والاشتراكات والتغييرات الجوهرية حسب انطباقها.",
            "en": "Describe participants, benefits, contribution arrangements and material changes as applicable."
          },
          "ref": "IAS 26:34,36"
        },
        {
          "item": {
            "ar": "السياسات",
            "en": "Policies"
          },
          "treatment": {
            "ar": "قدم سياسات المحاسبة الهامة ووصف التمويل وطريقة الافتراضات الاكتوارية عند انطباقها.",
            "en": "Provide significant accounting policies, funding description and actuarial assumptions where relevant."
          },
          "ref": "IAS 26:34–35"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حد التركيز",
            "en": "Concentration threshold"
          },
          "prompt": {
            "ar": "صافي أصول خطة 1,000,000 وفئة أسهم 400,000. استثمار منفرد 30,000 في الفئة، واستثمار 10,000 في أسهم رب العمل. احسب النسب واشرح الإفصاح.",
            "en": "Net plan assets 1,000,000 and equity class 400,000. Individual investment 30,000 in class, plus employer shares 10,000. Calculate ratios and explain disclosure."
          },
          "calculation": [
            {
              "math": "30,000 / 1,000,000 = 3%"
            },
            {
              "math": "30,000 / 400,000 = 7.5%"
            },
            {
              "math": "10,000 / 1,000,000 = 1%"
            }
          ],
          "journals": [],
          "ref": "IAS 26:35(a)"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد طبيعة الخطة والسياسات.",
          "en": "Identify plan description and policies."
        },
        {
          "ar": "افصح عن استثمار رب العمل.",
          "en": "Disclose employer investment."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اشرح وصف الخطة والسياسات والمخاطر ومكونات الموارد.",
          "en": "Explain plan description, policies, risks and resource components."
        },
        "trap": {
          "ar": "لا تختبر 5% من صافي الأصول فقط؛ افحص الفئة واستثمار رب العمل.",
          "en": "Do not test only 5% of net assets; check class and employer investment."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "نسبة الاستثمار المنفرد من الصافي.",
              "en": "Individual investment share of net assets."
            },
            {
              "ar": "نسبته من الفئة.",
              "en": "Share of class."
            },
            {
              "ar": "استثمار رب العمل من الصافي.",
              "en": "Employer investment share of net assets."
            }
          ],
          "why": {
            "ar": "الأول يفصح عنه لتجاوز 5% من الفئة رغم 3% من الصافي؛ استثمار رب العمل يفصح عنه بغض النظر عن النسبة. لا قيد.",
            "en": "First disclosed because exceeds 5% of class despite 3% of net assets; employer investment disclosed regardless of share. No entry."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة تكميلية غير مستقلة في DipIFR الحالي: حدد طبيعة الخطة والسياسات. اختبر التركيز على الصافي والفئة. افصح عن استثمار رب العمل. ارجع إلى IAS19 لحسابات رب العمل.",
        "en": "Supplementary, not independently listed in current DipIFR: Identify plan description and policies. Test concentration against net assets and class. Disclose employer investment. Use IAS19 for employer accounting."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
