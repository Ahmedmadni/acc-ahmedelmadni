import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IAS 19 cases under ACCA DipIFR B9 Dec 2026–Jun 2027; IAS19 and IFRIC14. Multi-employer schemes excluded. No past/mock paper data. */
export const ias19Topics = [
  {
    "sheet": {
      "id": "ias19-short-term",
      "title": {
        "ar": "المنافع قصيرة الأجل: الأجور والإجازات والمكافآت",
        "en": "Short-term benefits: payroll, leave and bonuses"
      },
      "summary": {
        "ar": "تثبت المنافع مقابل الخدمة بلا خصم عندما يتوقع تسويتها بالكامل قبل 12 شهرًا بعد فترة التقرير التي قدمت فيها الخدمة.",
        "en": "Recognise service-related benefits undiscounted when expected wholly settled within 12 months after reporting period of service."
      },
      "rules": [
        {
          "title": {
            "ar": "النطاق والتوقيت",
            "en": "Scope and timing"
          },
          "detail": {
            "ar": "تغطي الأجور والمساهمات الاجتماعية والإجازات والمكافآت والمنافع غير النقدية قصيرة الأجل؛ تثبت كمصروف والتزام ناقص المدفوع ما لم تدخل في تكلفة أصل وفق معيار آخر.",
            "en": "Covers wages, social contributions, leave, bonuses and short-term non-cash benefits; recognise expense/liability less payments unless another IFRS includes in asset cost."
          },
          "ref": "IAS 19:8–11"
        },
        {
          "title": {
            "ar": "الإجازات",
            "en": "Absences"
          },
          "detail": {
            "ar": "الإجازات المتراكمة تعترف عند تقديم الخدمة التي تزيد الحق؛ تقاس بالتكلفة الإضافية المتوقعة بسبب الحقوق غير المستخدمة في التقرير. غير المتراكمة تعترف عند الغياب.",
            "en": "Accumulating absences recognised as service increases entitlement; measure expected additional cost due to unused entitlement at reporting. Non-accumulating recognised when absences occur."
          },
          "ref": "IAS 19:13–16"
        },
        {
          "title": {
            "ar": "المكافآت",
            "en": "Bonuses"
          },
          "detail": {
            "ar": "يعترف بتقاسم الأرباح أو المكافأة إذا التزام قانوني أو ضمني حالي من أحداث سابقة وتقدير موثوق، بلا بديل واقعي للدفع. ليست توزيعًا للملاك.",
            "en": "Recognise profit-sharing/bonus if current legal/constructive obligation from past events and reliable estimate, no realistic alternative to payment. Not owner distribution."
          },
          "ref": "IAS 19:19–24"
        }
      ],
      "flow": [
        {
          "ar": "حدد طبيعة المنفعة والمدة المتوقعة للتسوية.",
          "en": "Identify benefit and expected settlement period."
        },
        {
          "ar": "احسب التكلفة عن الخدمة والإجازات الإضافية المتوقعة.",
          "en": "Calculate service cost and expected additional leave."
        },
        {
          "ar": "صالح المدفوع والمستحق واختبر الالتزام بالمكافأة.",
          "en": "Reconcile paid/accrued and test bonus obligation."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "متراكمة",
            "en": "Accumulating leave"
          },
          "treatment": {
            "ar": "تكلفة إضافية متوقعة بسبب الخدمة.",
            "en": "Expected extra cost from service."
          },
          "ref": "IAS 19:13–16"
        },
        {
          "item": {
            "ar": "غير متراكمة",
            "en": "Non-accumulating leave"
          },
          "treatment": {
            "ar": "عند حدوث الغياب.",
            "en": "When absence occurs."
          },
          "ref": "IAS 19:13"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "أجور ومكافأة مستحقة",
            "en": "Wages and accrued bonus"
          },
          "prompt": {
            "ar": "أجور السنة 360,000 ريال دفع منها 340,000. خطة مكافأة خدمة ملزمة 4% من ربح محدد قبل المكافأة قدره 500,000، مستحقة خلال 3 أشهر، لا بديل للدفع والتقدير موثوق. لا أصل مؤهل. سجل التسوية في نهاية السنة فقط (الأجور المدفوعة مثبتة).",
            "en": "Annual wages SAR 360,000, 340,000 paid and already booked. Binding service bonus 4% of specified pre-bonus profit 500,000, due within three months, no alternative to pay and reliable estimate. No qualifying asset. Post only year-end adjustment."
          },
          "calculation": [
            {
              "math": "360,000 − 340,000 = 20,000"
            },
            {
              "math": "500,000 × 4% = 20,000"
            },
            {
              "math": "20,000 + 20,000 = 40,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف أجور",
                "en": "Wage expense"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أجور مستحقة",
                "en": "Wages payable"
              },
              "debit": 0,
              "credit": 20000
            },
            {
              "account": {
                "ar": "مصروف مكافأة",
                "en": "Bonus expense"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكافأة مستحقة",
                "en": "Bonus payable"
              },
              "debit": 0,
              "credit": 20000
            }
          ],
          "ref": "IAS 19:11,19–24"
        },
        {
          "title": {
            "ar": "إجازات متراكمة",
            "en": "Accumulating paid leave"
          },
          "prompt": {
            "ar": "50 موظفًا لهم رصيد إجازات مرحل بمقدار يومين للفرد آخر السنة. تقدير موثوق: 60 يومًا إضافيًا ستؤخذ بسبب الرصيد المرحل العام المقبل بتكلفة 300 ريال لليوم. توجد إجازة غير متراكمة أخرى غير مستخدمة ولا ترحل. لا التزام سابق. احسب المخصص القصير.",
            "en": "50 employees each have two carried-forward leave days at year-end. Reliable estimate: 60 additional days will be taken next year due to carried entitlement at SAR 300/day. Other unused non-accumulating leave expires. No opening obligation. Compute short-term accrual."
          },
          "calculation": [
            {
              "math": "50 × 2 = 100 days"
            },
            {
              "math": "60 × 300 = 18,000"
            },
            {
              "math": "0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف إجازات",
                "en": "Leave expense"
              },
              "debit": 18000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام إجازات",
                "en": "Leave liability"
              },
              "debit": 0,
              "credit": 18000
            }
          ],
          "ref": "IAS 19:13–16"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد طبيعة المنفعة والمدة المتوقعة للتسوية.",
          "en": "Identify benefit and expected settlement period."
        },
        {
          "ar": "صالح المدفوع والمستحق واختبر الالتزام بالمكافأة.",
          "en": "Reconcile paid/accrued and test bonus obligation."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تثبت المنافع مقابل الخدمة بلا خصم عندما يتوقع تسويتها بالكامل قبل 12 شهرًا بعد فترة التقرير التي قدمت فيها الخدمة.",
          "en": "Recognise service-related benefits undiscounted when expected wholly settled within 12 months after reporting period of service."
        },
        "trap": {
          "ar": "لا تنتظر السداد ولا تخصم القصيرة.",
          "en": "Do not wait for payment or discount short-term benefits."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "أجور مستحقة",
              "en": "Wages accrued"
            },
            {
              "ar": "مكافأة",
              "en": "Bonus"
            },
            {
              "ar": "التزام إضافي",
              "en": "Additional accrual"
            }
          ],
          "why": {
            "ar": "خدمة السنة خلقت الاستحقاق، فلا تنتظر الدفع أو توزع المكافأة على الملاك؛ لا تكرر مصروف المدفوع.",
            "en": "Current service creates accrual; do not wait for payment or treat bonus as distribution; do not repost paid wages."
          }
        },
        {
          "steps": [
            {
              "ar": "الرصيد النظري",
              "en": "Theoretical days"
            },
            {
              "ar": "التكلفة الإضافية المتوقعة",
              "en": "Expected additional cost"
            },
            {
              "ar": "غير المتراكمة غير المأخوذة",
              "en": "Untaken non-accumulating"
            }
          ],
          "why": {
            "ar": "قياس الإجازة المتراكمة هو التكلفة الإضافية المتوقعة لا كل الرصيد النظري آليًا؛ غير المتراكمة عند الغياب فقط.",
            "en": "Measure expected additional cost, not mechanically all theoretical days; non-accumulating only when absence occurs."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة والوقائع، اعرض الحساب والقيد أو سبب عدم القيد والإفصاح.",
        "en": "State rule and facts; show calculation and entry or reason for no entry and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias19-dc-db",
      "title": {
        "ar": "المساهمات المحددة مقابل المنافع المحددة",
        "en": "Defined contribution versus defined benefit"
      },
      "summary": {
        "ar": "تصنيف الخطة يعتمد على جوهر الالتزام وتحمل المخاطر، لا اسم الصندوق.",
        "en": "Classify plan by substance of obligation and risks, not fund label."
      },
      "rules": [
        {
          "title": {
            "ar": "DC مساهمات محددة",
            "en": "Defined contribution"
          },
          "detail": {
            "ar": "مساهمات ثابتة لصندوق مستقل بلا التزام قانوني/ضمني بإضافات إذا لم تكف أصوله. مخاطر الاكتوار والعائد على الموظفين.",
            "en": "Fixed contributions to separate fund with no legal/constructive duty for further contributions if assets insufficient. Actuarial/investment risks borne by employees."
          },
          "ref": "IAS 19:8,27–28"
        },
        {
          "title": {
            "ar": "DB منافع محددة",
            "en": "Defined benefit"
          },
          "detail": {
            "ar": "كل خطة ليست DC؛ المنشأة ملتزمة بالمنافع المتفق عليها وتتحمل في جوهرها مخاطر الاكتوار والاستثمار، ويقاس الالتزام بالصافي.",
            "en": "Any plan other than DC; entity owes agreed benefits and substantively bears actuarial/investment risk, measured on net basis."
          },
          "ref": "IAS 19:8,30,63–64"
        },
        {
          "title": {
            "ar": "محاسبة DC",
            "en": "DC accounting"
          },
          "detail": {
            "ar": "يثبت الاشتراك عن خدمة الفترة مصروفًا والتزامًا بعد المدفوع، أو أصلًا مدفوعًا مقدمًا إن كانت الزيادة تُخفض مدفوعات مستقبلية أو تُسترد. إذا لم يتوقع السداد بالكامل خلال 12 شهرًا يخصم الالتزام.",
            "en": "Recognise contributions for period service as expense/liability net of payments, or prepayment if excess reduces future payments/refundable. Discount if not expected wholly settled within 12 months."
          },
          "ref": "IAS 19:50–52"
        }
      ],
      "flow": [
        {
          "ar": "افحص هل يوجد التزام إضافي اذا عجز الصندوق.",
          "en": "Check further obligation if fund short."
        },
        {
          "ar": "حدد من يتحمل مخاطر الاكتوار والاستثمار.",
          "en": "Identify bearer of actuarial and investment risks."
        },
        {
          "ar": "في DC احسب المستحق بعد المدفوع؛ DB تحتاج قياسًا مختلفًا.",
          "en": "For DC compute unpaid contributions; DB requires separate measurement."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "DC",
            "en": "DC"
          },
          "treatment": {
            "ar": "الالتزام محدد باشتراك ولا تحمل عجز.",
            "en": "Fixed contribution obligation, no deficit risk."
          },
          "ref": "IAS 19:28"
        },
        {
          "item": {
            "ar": "DB",
            "en": "DB"
          },
          "treatment": {
            "ar": "المنفعة محددة والمخاطر على المنشأة.",
            "en": "Benefit promised, entity bears risks."
          },
          "ref": "IAS 19:30"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "اشتراكات ثابتة وخطة DB بديلة",
            "en": "Fixed contributions and alternative DB plan"
          },
          "prompt": {
            "ar": "خطة أ تلتزم 8% من أجور خاضعة قدرها 600,000 ريال ولا التزام إضافي حتى لو عجز الصندوق؛ دفع 40,000 مثبتة. خطة ب مستقلة تضمن معاشًا محددًا حسب سنوات الخدمة ويجب عليها سد العجز عند الحاجة. صنف الخطتين وسجل استحقاق أ فقط، تسوية خلال شهرين.",
            "en": "Plan A owes 8% of eligible wages SAR 600,000, no further duty even if fund short; 40,000 paid/booked. Independent plan B guarantees pension based on service and must fill deficits if needed. Classify both and record A outstanding accrual only, settlement in two months."
          },
          "calculation": [
            {
              "math": "600,000 × 8% = 48,000"
            },
            {
              "math": "48,000 − 40,000 = 8,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف اشتراكات",
                "en": "Contribution expense"
              },
              "debit": 8000,
              "credit": 0
            },
            {
              "account": {
                "ar": "اشتراكات مستحقة",
                "en": "Contributions payable"
              },
              "debit": 0,
              "credit": 8000
            }
          ],
          "ref": "IAS 19:27–30,51"
        }
      ],
      "takeaways": [
        {
          "ar": "افحص هل يوجد التزام إضافي اذا عجز الصندوق.",
          "en": "Check further obligation if fund short."
        },
        {
          "ar": "في DC احسب المستحق بعد المدفوع؛ DB تحتاج قياسًا مختلفًا.",
          "en": "For DC compute unpaid contributions; DB requires separate measurement."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تصنيف الخطة يعتمد على جوهر الالتزام وتحمل المخاطر، لا اسم الصندوق.",
          "en": "Classify plan by substance of obligation and risks, not fund label."
        },
        "trap": {
          "ar": "لا تجعل صندوقًا ممولًا مرادفًا لخطة DC.",
          "en": "Funded plan does not automatically mean DC."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "اشتراك أ",
              "en": "A contribution"
            },
            {
              "ar": "التزام إضافي أ",
              "en": "A outstanding"
            }
          ],
          "why": {
            "ar": "أ DC لأن المخاطر لا ترتد للمنشأة؛ ب DB لالتزام المعاش والعجز. لا تقيس ب بالاشتراك فقط.",
            "en": "A DC because risks do not return to entity; B DB due to benefit/funding obligation. Do not measure B by contributions alone."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة والوقائع، اعرض الحساب والقيد أو سبب عدم القيد والإفصاح.",
        "en": "State rule and facts; show calculation and entry or reason for no entry and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias19-defined-benefit-measurement",
      "title": {
        "ar": "قياس التزام المنافع المحددة وأصول الخطة",
        "en": "Measuring DBO and plan assets"
      },
      "summary": {
        "ar": "استخدم طريقة وحدة الائتمان المتوقعة لتقدير الالتزام بقيمة حالية، وقابلها بالقيمة العادلة لأصول الخطة.",
        "en": "Use projected unit credit to measure present value obligation against fair value of plan assets."
      },
      "rules": [
        {
          "title": {
            "ar": "طريقة الوحدة",
            "en": "Projected unit credit"
          },
          "detail": {
            "ar": "تنسب كل فترة خدمة وحدة منفصلة من استحقاق المنفعة وفق صيغة الخطة والضوابط، وتقاس مع الافتراضات الاكتوارية والخصم. التقدير يضم الزيادات الراتبية التي تؤثر على المنفعة.",
            "en": "Attribute each service period a separate unit of benefit under plan formula and attribution rules; measure with actuarial assumptions and discounting. Include salary growth affecting benefit."
          },
          "ref": "IAS 19:67–74,87"
        },
        {
          "title": {
            "ar": "الافتراضات والخصم",
            "en": "Assumptions and discount"
          },
          "detail": {
            "ar": "غير متحيزة ومتوافقة، ديموغرافية مثل الوفيات ودوران العمل ومالية مثل الأجور. معدل الخصم من عوائد سندات شركات عالية الجودة عند التقرير، وإذا لا سوق عميقة بعملة الالتزام استخدم حكومية، مع تطابق العملة والأجل.",
            "en": "Unbiased and mutually compatible demographic (mortality, turnover) and financial (salary) assumptions. Discount at reporting-date high-quality corporate bond yields; if no deep market in obligation currency, use government bonds, matching currency/term."
          },
          "ref": "IAS 19:75–83"
        },
        {
          "title": {
            "ar": "صافي الالتزام",
            "en": "Net liability"
          },
          "detail": {
            "ar": "اطرح FV أصول الخطة المؤهلة من DBO؛ العجز التزام، والفائض أصل محدود بسقف الأصل. أصول الخطة مقيدة قانونًا لمنافع الموظفين وفق التعريف وليست نقد المنشأة المعتاد.",
            "en": "Deduct FV of qualifying plan assets from DBO; deficit liability, surplus asset subject to ceiling. Plan assets held for benefits under definition, not ordinary entity cash."
          },
          "ref": "IAS 19:8,63–64,113–115"
        }
      ],
      "flow": [
        {
          "ar": "اسقط الراتب النهائي والمنفعة حسب صيغة الخطة.",
          "en": "Project final salary and plan formula benefit."
        },
        {
          "ar": "انسب الوحدات لسنوات الخدمة المكتسبة وخصم التدفق.",
          "en": "Attribute units to earned service and discount cash flow."
        },
        {
          "ar": "اطرح FV أصول الخطة واختبر سقف الأصل.",
          "en": "Deduct plan assets FV and test asset ceiling."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "DBO",
            "en": "DBO"
          },
          "treatment": {
            "ar": "قيمة حالية للخدمة المكتسبة.",
            "en": "PV of earned service benefits."
          },
          "ref": "IAS 19:67"
        },
        {
          "item": {
            "ar": "أصول الخطة",
            "en": "Plan assets"
          },
          "treatment": {
            "ar": "القيمة العادلة عند التقرير.",
            "en": "FV at reporting."
          },
          "ref": "IAS 19:113"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "وحدة ائتمان وخطة غير ممولة",
            "en": "Projected unit credit unfunded plan"
          },
          "prompt": {
            "ar": "خطة بسيطة لموظف: منافع نهاية خدمة 2% من الراتب النهائي لكل سنة خدمة؛ خدمة كلية 5 سنوات، أكمل 3 عند التقرير، راتب نهائي متوقع 100,000 ريال، دفع بعد سنتين، احتمال الوفاء 100%، خصم مناسب 10%. يفترض توزيع خطي حسب الصيغة دون تعديلات؛ لا أصول خطة. المطلوب قياس DBO فقط، لا قيد بلا افتتاحي أو حركة.",
            "en": "Simple employee plan: end-of-service benefit 2% of final salary for each year; total service five years, three completed at reporting, expected final salary SAR 100,000, paid in two years, probability 100%, appropriate 10% discount. Assume straight attribution under formula, no adjustments, no plan assets. Measure DBO only; no journal without opening/movement data."
          },
          "calculation": [
            {
              "math": "100,000 × 2% × 5 = 10,000"
            },
            {
              "math": "10,000 × 3/5 = 6,000"
            },
            {
              "math": "6,000 ÷ 1.10² ≈ 4,959"
            },
            {
              "math": "4,959 − 0 = 4,959 (rounded)"
            }
          ],
          "journals": [],
          "ref": "IAS 19:67–74,83"
        }
      ],
      "takeaways": [
        {
          "ar": "اسقط الراتب النهائي والمنفعة حسب صيغة الخطة.",
          "en": "Project final salary and plan formula benefit."
        },
        {
          "ar": "اطرح FV أصول الخطة واختبر سقف الأصل.",
          "en": "Deduct plan assets FV and test asset ceiling."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "استخدم طريقة وحدة الائتمان المتوقعة لتقدير الالتزام بقيمة حالية، وقابلها بالقيمة العادلة لأصول الخطة.",
          "en": "Use projected unit credit to measure present value obligation against fair value of plan assets."
        },
        "trap": {
          "ar": "لا تستخدم كامل منافع سنوات الخدمة المستقبلية في DBO اليوم.",
          "en": "Do not include all future-service benefits in today's DBO."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المنفعة الكلية المتوقعة",
              "en": "Projected total benefit"
            },
            {
              "ar": "المنفعة المنسوبة حتى التقرير",
              "en": "Benefit attributed to date"
            },
            {
              "ar": "القيمة الحالية",
              "en": "PV of attributed benefit"
            },
            {
              "ar": "صافي الالتزام",
              "en": "Net liability"
            }
          ],
          "why": {
            "ar": "المنفعة الكلية ليست DBO الحالية؛ نخصم المنسوب للخدمة المكتسبة. لا قيد حركة دون بيانات مقارنة.",
            "en": "Total projected benefit is not current DBO; discount service-attributed amount. No movement journal without comparative data."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة والوقائع، اعرض الحساب والقيد أو سبب عدم القيد والإفصاح.",
        "en": "State rule and facts; show calculation and entry or reason for no entry and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias19-db-movements",
      "title": {
        "ar": "حركة خطة المنافع المحددة: الربح وOCI",
        "en": "Defined benefit rollforward: P/L and OCI"
      },
      "summary": {
        "ar": "صافي الالتزام يساوي DBO ناقص أصول الخطة؛ افصل تكلفة الخدمة وصافي الفائدة في الربح عن إعادة القياس في OCI.",
        "en": "Net liability equals DBO less plan assets; separate service/net interest in P/L from remeasurements in OCI."
      },
      "rules": [
        {
          "title": {
            "ar": "تكلفة الخدمة",
            "en": "Service cost"
          },
          "detail": {
            "ar": "تكلفة الخدمة الحالية ناتجة من خدمة الفترة. تكلفة الخدمة الماضية من تعديل أو تقليص الخطة تثبت في الأسبق من حدوثه أو الاعتراف بتكاليف إعادة هيكلة/إنهاء مرتبطة.",
            "en": "Current service cost arises from period service. Past service cost from amendment/curtailment recognised at earlier of occurrence or related restructuring/termination recognition."
          },
          "ref": "IAS 19:8,99–103"
        },
        {
          "title": {
            "ar": "صافي الفائدة",
            "en": "Net interest"
          },
          "detail": {
            "ar": "المعدل في بداية الفترة × صافي الأصل/الالتزام مع مراعاة توقيت المدفوعات والمساهمات؛ يتضمن فائدة DBO وفائدة أصول الخطة وأثر سقف الأصل. بعد حدث يستلزم إعادة القياس تستخدم البيانات المحدثة لباقي السنة.",
            "en": "Opening discount rate on net asset/liability allowing for timing of contributions/payments; includes DBO interest, plan asset interest and ceiling interest. After remeasurement-triggering event use updated data for remainder."
          },
          "ref": "IAS 19:123–126"
        },
        {
          "title": {
            "ar": "إعادة القياس وOCI",
            "en": "Remeasurements in OCI"
          },
          "detail": {
            "ar": "تشمل المكاسب والخسائر الاكتوارية، عائد الأصول ناقص المبلغ في صافي الفائدة، وتغير سقف الأصل ناقص فائدته. تثبت OCI ولا يعاد تصنيفها لاحقًا للربح؛ يمكن النقل داخل حقوق الملكية.",
            "en": "Actuarial gains/losses, plan asset return excluding net-interest amount, ceiling effect change excluding interest; recognise in OCI without later P/L recycling, internal equity transfers permitted."
          },
          "ref": "IAS 19:120–122,127"
        },
        {
          "title": {
            "ar": "المساهمات والمنافع",
            "en": "Contributions and benefits"
          },
          "detail": {
            "ar": "مساهمات صاحب العمل تزيد أصول الخطة وتخفض صافي الالتزام، ليست مصروف الخدمة مرة ثانية. دفع المنافع من الصندوق يخفض DBO والأصول بنفس المقدار، فلا أثر صافي مستقل.",
            "en": "Employer contributions increase plan assets/decrease net liability, not duplicate service expense. Normal benefits paid by fund reduce DBO/assets equally; no separate net movement."
          },
          "ref": "IAS 19:113,120,141"
        }
      ],
      "flow": [
        {
          "ar": "ابدأ من DBO وأصول الخطة الافتتاحية.",
          "en": "Start with opening DBO and plan assets."
        },
        {
          "ar": "احسب الخدمة والفائدة والمساهمات والمنافع بتوقيتاتها.",
          "en": "Compute service, interest, contributions and benefits with timing."
        },
        {
          "ar": "اعزل إعادة القياس في OCI وصالح صافي الإقفال.",
          "en": "Isolate remeasurement in OCI and reconcile net closing."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "خدمة وصافي فائدة",
            "en": "Service and net interest"
          },
          "treatment": {
            "ar": "الربح أو الخسارة.",
            "en": "Profit or loss."
          },
          "ref": "IAS 19:120"
        },
        {
          "item": {
            "ar": "إعادة القياس",
            "en": "Remeasurements"
          },
          "treatment": {
            "ar": "OCI بلا إعادة تدوير إلى الربح.",
            "en": "OCI without P/L recycling."
          },
          "ref": "IAS 19:122"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مصالحة متكاملة لخطة DB",
            "en": "Full DB rollforward"
          },
          "prompt": {
            "ar": "افتتاحي DBO 500,000 ريال وأصول الخطة 400,000، معدل 5%. تكلفة خدمة حالية 60,000 وخدمة ماضية 20,000 من تعديل في نهاية السنة؛ مساهمة رب العمل 40,000 ومنافع مدفوعة من الخطة 30,000 كلها في نهاية السنة. بعد إعادة القياس DBO 600,000 والأصول 440,000؛ لا سقف أصل أو تسوية. احسب صافي الربح وOCI والإقفال وقيد صافي الخطة.",
            "en": "Opening DBO SAR 500,000 and plan assets 400,000, rate 5%. Current service 60,000, past service 20,000 from end-year amendment; employer contribution 40,000 and benefits paid by plan 30,000 all at year end. Remeasured DBO 600,000 and assets 440,000; no ceiling/settlement. Compute net P/L, OCI, closing and net-plan entries."
          },
          "calculation": [
            {
              "math": "500,000 − 400,000 = 100,000"
            },
            {
              "math": "25,000 − 20,000 = 5,000"
            },
            {
              "math": "500,000 + 25,000 + 60,000 + 20,000 − 30,000 = 575,000"
            },
            {
              "math": "600,000 − 575,000 = 25,000"
            },
            {
              "math": "400,000 + 20,000 + 40,000 − 30,000 = 430,000"
            },
            {
              "math": "440,000 − 430,000 = 10,000"
            },
            {
              "math": "60,000 + 20,000 + 5,000 = 85,000"
            },
            {
              "math": "25,000 − 10,000 = 15,000"
            },
            {
              "math": "100,000 + 85,000 + 15,000 − 40,000 = 160,000 = 600,000 − 440,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف خدمة حالية",
                "en": "Current service expense"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف خدمة ماضية",
                "en": "Past service expense"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "صافي التزام الخطة — خدمة",
                "en": "Net plan liability — service"
              },
              "debit": 0,
              "credit": 80000
            },
            {
              "account": {
                "ar": "مصروف صافي فائدة",
                "en": "Net interest expense"
              },
              "debit": 5000,
              "credit": 0
            },
            {
              "account": {
                "ar": "صافي التزام الخطة — فائدة",
                "en": "Net plan liability — interest"
              },
              "debit": 0,
              "credit": 5000
            },
            {
              "account": {
                "ar": "OCI — خسارة إعادة قياس",
                "en": "OCI — remeasurement loss"
              },
              "debit": 15000,
              "credit": 0
            },
            {
              "account": {
                "ar": "صافي التزام الخطة — إعادة قياس",
                "en": "Net plan liability — remeasurement"
              },
              "debit": 0,
              "credit": 15000
            },
            {
              "account": {
                "ar": "صافي التزام الخطة — مساهمات",
                "en": "Net plan liability — contributions"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 40000
            }
          ],
          "ref": "IAS 19:120–127,141"
        },
        {
          "title": {
            "ar": "مساهمة منتصف السنة وصافي الفائدة",
            "en": "Mid-year contribution and net interest"
          },
          "prompt": {
            "ar": "خطة مستقلة مجمدة بلا تكلفة خدمة جديدة، DBO افتتاحي 200,000 ريال وأصول 160,000، معدل 10%. مساهمة 20,000 في منتصف السنة تمامًا؛ لا منافع مدفوعة أو تعديلات أو إعادة قياس، استخدم منوال فائدة بسيط لنصف السنة كما هو مفترض في السؤال. احسب صافي الفائدة والإقفال.",
            "en": "Independent frozen plan with no new service cost, opening DBO SAR 200,000 and assets 160,000, rate 10%. Contribution 20,000 exactly mid-year; no benefits, amendments or remeasurements; use simple half-year time weighting as stated. Calculate net interest and closing."
          },
          "calculation": [
            {
              "math": "200,000 − 160,000 = 40,000"
            },
            {
              "math": "20,000 × 10% × 6/12 = 1,000"
            },
            {
              "math": "40,000 × 10% − 1,000 = 3,000"
            },
            {
              "math": "200,000 + 20,000 = 220,000"
            },
            {
              "math": "160,000 + 16,000 + 20,000 + 1,000 = 197,000"
            },
            {
              "math": "220,000 − 197,000 = 23,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف صافي فائدة",
                "en": "Net interest expense"
              },
              "debit": 3000,
              "credit": 0
            },
            {
              "account": {
                "ar": "صافي التزام الخطة",
                "en": "Net plan liability"
              },
              "debit": 0,
              "credit": 3000
            },
            {
              "account": {
                "ar": "صافي التزام الخطة — مساهمة",
                "en": "Net plan liability — contribution"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 20000
            }
          ],
          "ref": "IAS 19:123–126"
        }
      ],
      "takeaways": [
        {
          "ar": "ابدأ من DBO وأصول الخطة الافتتاحية.",
          "en": "Start with opening DBO and plan assets."
        },
        {
          "ar": "اعزل إعادة القياس في OCI وصالح صافي الإقفال.",
          "en": "Isolate remeasurement in OCI and reconcile net closing."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "صافي الالتزام يساوي DBO ناقص أصول الخطة؛ افصل تكلفة الخدمة وصافي الفائدة في الربح عن إعادة القياس في OCI.",
          "en": "Net liability equals DBO less plan assets; separate service/net interest in P/L from remeasurements in OCI."
        },
        "trap": {
          "ar": "لا تعرض كل العائد الفعلي أو الاكتواري في الربح، ولا تعتبر مساهمة الخطة مصروفًا إضافيًا.",
          "en": "Do not put all actual returns/actuarial amounts in P/L or treat funding as extra expense."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي الافتتاح",
              "en": "Opening net liability"
            },
            {
              "ar": "فائدة الالتزام والأصل",
              "en": "DBO and asset interest"
            },
            {
              "ar": "DBO قبل إعادة القياس",
              "en": "Pre-remeasurement DBO"
            },
            {
              "ar": "خسارة اكتوارية",
              "en": "Actuarial loss"
            },
            {
              "ar": "أصول قبل إعادة القياس",
              "en": "Pre-remeasurement assets"
            },
            {
              "ar": "مكسب عائد الأصول فوق الفائدة",
              "en": "Asset return gain beyond interest"
            },
            {
              "ar": "مصروف الربح",
              "en": "P/L expense"
            },
            {
              "ar": "خسارة OCI الصافية",
              "en": "Net OCI loss"
            },
            {
              "ar": "الإقفال",
              "en": "Closing net liability"
            }
          ],
          "why": {
            "ar": "الربح 85,000 مصروف وOCI خسارة 15,000 بلا إعادة تدوير. المساهمات 40,000 تخفض الالتزام لا تصنع مصروفًا آخر؛ منافع الصندوق تخفض الطرفين دون أثر صافٍ.",
            "en": "P/L expense 85,000, OCI loss 15,000 not recycled. 40,000 contributions reduce net liability, not duplicate expense; fund benefits reduce both balances equally."
          }
        },
        {
          "steps": [
            {
              "ar": "صافي افتتاح",
              "en": "Opening net liability"
            },
            {
              "ar": "أثر توقيت المساهمة",
              "en": "Contribution timing"
            },
            {
              "ar": "صافي الفائدة",
              "en": "Net interest"
            },
            {
              "ar": "إقفال DBO",
              "en": "Closing DBO"
            },
            {
              "ar": "إقفال الأصول",
              "en": "Closing assets"
            },
            {
              "ar": "صافي الإقفال",
              "en": "Closing net liability"
            }
          ],
          "why": {
            "ar": "أثر المساهمة في العائد المعياري لنصف السنة 1,000؛ صافي الفائدة 3,000 لا 4,000، وصافي الإقفال 40,000+3,000−20,000.",
            "en": "Contribution contributes 1,000 standard interest for half-year; net interest 3,000 not 4,000; closing 40,000+3,000−20,000."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة والوقائع، اعرض الحساب والقيد أو سبب عدم القيد والإفصاح.",
        "en": "State rule and facts; show calculation and entry or reason for no entry and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias19-asset-ceiling",
      "title": {
        "ar": "سقف أصل المنافع المحددة",
        "en": "Defined benefit asset ceiling"
      },
      "summary": {
        "ar": "الفائض ليس أصلًا بالكامل إلا بقدر القيمة الحالية للمنافع الاقتصادية المتاحة من استرداد أو خفض اشتراكات مستقبليًا.",
        "en": "Surplus is an asset only up to present value of available economic benefits through refund or reduced future contributions."
      },
      "rules": [
        {
          "title": {
            "ar": "الأقل",
            "en": "Lower amount"
          },
          "detail": {
            "ar": "الأصل الصافي هو الأقل من فائض أصول الخطة على الالتزام وسقف الأصل؛ السقف القيمة الحالية للمنافع الاقتصادية المتاحة من رد أو خفض مساهمات مستقبلية.",
            "en": "Net asset is lower of plan surplus and asset ceiling, PV of economic benefits available as refunds or future contribution reductions."
          },
          "ref": "IAS 19:8,64–65"
        },
        {
          "title": {
            "ar": "IFRIC14",
            "en": "IFRIC14 availability"
          },
          "detail": {
            "ar": "لا يشترط الاسترداد فورًا؛ تحقق من حق الرد غير المشروط وإمكان خفض المساهمات وفق الشروط القانونية والتمويل الأدنى، ولا تجمع منافع متنافية. التزامات التمويل الأدنى قد تؤثر في القياس.",
            "en": "Benefit need not be immediately realisable; test unconditional refund rights and contribution reductions under legal/minimum funding rules, do not combine mutually exclusive benefits. Minimum funding can affect measurement."
          },
          "ref": "IFRIC 14:7–12,16–26"
        },
        {
          "title": {
            "ar": "الفائدة وإعادة القياس",
            "en": "Interest and remeasurement"
          },
          "detail": {
            "ar": "تغير أثر السقف غير المتعلق بالفائدة يعترف في OCI دون إعادة تصنيف لاحقًا؛ فائدة الأثر تدخل في صافي الفائدة.",
            "en": "Ceiling-effect change excluding interest is OCI with no recycling; interest on effect enters net interest."
          },
          "ref": "IAS 19:126–127"
        }
      ],
      "flow": [
        {
          "ar": "احسب الفائض قبل السقف.",
          "en": "Calculate surplus before ceiling."
        },
        {
          "ar": "حدد المنافع المتاحة من الرد أو خفض الاشتراكات وفق IFRIC14.",
          "en": "Identify refund/reduced contribution availability under IFRIC14."
        },
        {
          "ar": "قارن السقف بالفائض وافصل فائدة الأثر عن OCI.",
          "en": "Compare ceiling to surplus; separate interest from OCI."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "فائض أقل من سقف الأصل",
            "en": "Surplus below ceiling"
          },
          "treatment": {
            "ar": "اعترف بالفائض.",
            "en": "Recognise surplus."
          },
          "ref": "IAS 19:64"
        },
        {
          "item": {
            "ar": "فائض أكبر من سقف الأصل",
            "en": "Surplus exceeds ceiling"
          },
          "treatment": {
            "ar": "اعترف بالسقف فقط.",
            "en": "Recognise ceiling only."
          },
          "ref": "IAS 19:64; IFRIC 14"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تغير سقف الأصل",
            "en": "Change in asset ceiling"
          },
          "prompt": {
            "ar": "في افتتاح السنة DBO 400,000 ريال وأصول 480,000، فائض 80,000 وسقف 60,000. معدل 5% ولا مدفوعات أو مساهمات أو أحداث تغير التقدير أثناء السنة. آخر السنة الفائض غير المقيد 90,000 (حركاته الأخرى محسوبة وليست مطلوبة)، وسقف الأصل 40,000. احسب أثر السقف فقط، واعرض التسوية من رصيده الافتتاحي؛ لا تكرر باقي الحركات.",
            "en": "Opening DBO SAR 400,000 and assets 480,000, surplus 80,000 and ceiling 60,000. Rate 5%, no contributions/payments or remeasurement-triggering events during year. Closing unrestricted surplus 90,000 (other movements calculated and out of scope), ceiling 40,000. Calculate ceiling effect only and reconcile opening-to-closing; do not repost other movements."
          },
          "calculation": [
            {
              "math": "80,000 − 60,000 = 20,000"
            },
            {
              "math": "20,000 × 5% = 1,000"
            },
            {
              "math": "90,000 − 40,000 = 50,000"
            },
            {
              "math": "50,000 − 20,000 − 1,000 = 29,000"
            },
            {
              "math": "min(90,000, 40,000) = 40,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف صافي فائدة — أثر السقف",
                "en": "Net interest expense — ceiling effect"
              },
              "debit": 1000,
              "credit": 0
            },
            {
              "account": {
                "ar": "OCI — زيادة أثر السقف غير فائدة",
                "en": "OCI — non-interest ceiling increase"
              },
              "debit": 29000,
              "credit": 0
            },
            {
              "account": {
                "ar": "صافي أصل المنافع المحددة — أثر السقف",
                "en": "Net DB asset — ceiling effect"
              },
              "debit": 0,
              "credit": 30000
            }
          ],
          "ref": "IAS 19:64,126–127; IFRIC 14"
        }
      ],
      "takeaways": [
        {
          "ar": "احسب الفائض قبل السقف.",
          "en": "Calculate surplus before ceiling."
        },
        {
          "ar": "قارن السقف بالفائض وافصل فائدة الأثر عن OCI.",
          "en": "Compare ceiling to surplus; separate interest from OCI."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الفائض ليس أصلًا بالكامل إلا بقدر القيمة الحالية للمنافع الاقتصادية المتاحة من استرداد أو خفض اشتراكات مستقبليًا.",
          "en": "Surplus is an asset only up to present value of available economic benefits through refund or reduced future contributions."
        },
        "trap": {
          "ar": "لا تعتبر فائض صندوق المعاشات نقدية يمكن استردادها حتمًا.",
          "en": "Do not assume pension surplus is cash necessarily recoverable."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "أثر السقف افتتاحًا",
              "en": "Opening ceiling effect"
            },
            {
              "ar": "فائدة الأثر",
              "en": "Interest on effect"
            },
            {
              "ar": "أثر السقف إقفالًا",
              "en": "Closing ceiling effect"
            },
            {
              "ar": "تغير غير فائدة",
              "en": "Non-interest change"
            },
            {
              "ar": "الأصل المثبت",
              "en": "Recognised asset"
            }
          ],
          "why": {
            "ar": "تغير القيد على الأصل من 20,000 إلى 50,000، يزيد تكلفة صافي الفائدة 1,000 وخسارة OCI 29,000. الرصيد المثبت 40,000 بعد باقي حركات الفائض المحسوبة، لا يفترض توفر كامل 90,000.",
            "en": "Ceiling constraint grows from 20,000 to 50,000; adds net interest expense 1,000 and OCI loss 29,000. Net asset 40,000 after other calculated surplus movements, not all 90,000 available."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة والوقائع، اعرض الحساب والقيد أو سبب عدم القيد والإفصاح.",
        "en": "State rule and facts; show calculation and entry or reason for no entry and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias19-settlement-curtailment",
      "title": {
        "ar": "تعديل الخطة وتقليصها وتسويتها",
        "en": "Plan amendment, curtailment and settlement"
      },
      "summary": {
        "ar": "أعد قياس الصافي بالافتراضات والقيم الحالية قبل تحديد تكلفة الخدمة الماضية أو ربح التسوية؛ افصل عن OCI.",
        "en": "Remeasure net plan using current assumptions/values before determining past service cost or settlement gain; separate from OCI."
      },
      "rules": [
        {
          "title": {
            "ar": "تقليص أو تعديل",
            "en": "Curtailment/amendment"
          },
          "detail": {
            "ar": "التقليص انخفاض جوهري في عدد الموظفين المشمولين، والتعديل تغيير المنافع. تغير DBO عن الخدمة السابقة منها تكلفة خدمة ماضية (قد تكون سالبة). تثبت بالربح عند التاريخ المطلوب.",
            "en": "Curtailment significant reduction in covered employees; amendment changes benefits. Resulting change in DBO for past service is past service cost (can be negative), recognised in P/L at required date."
          },
          "ref": "IAS 19:99–106"
        },
        {
          "title": {
            "ar": "التسوية",
            "en": "Settlement"
          },
          "detail": {
            "ar": "معاملة تلغي كل أو جزءًا من التزامات قانونية أو ضمنية إضافية (باستثناء دفع منافع عادية حسب الشروط والافتراضات). المكسب/الخسارة الفرق بين PV الجزء المسوى من DBO وسعر التسوية بما في ذلك أصول الخطة والمدفوع مباشرة.",
            "en": "Transaction eliminating all/further legal or constructive obligations for part/all benefits (excluding ordinary benefit payments under terms and assumptions). Gain/loss is PV DBO settled less settlement price incl assets transferred and direct payments."
          },
          "ref": "IAS 19:8,109–112"
        },
        {
          "title": {
            "ar": "القياس في الحدث",
            "en": "Remeasure at event"
          },
          "detail": {
            "ar": "أعد القياس بالقيم العادلة الحالية للأصول والافتراضات الحالية قبل الحدث. استخدم الافتراضات المحدثة لتكلفة الخدمة الحالية وصافي الفائدة لبقية الفترة؛ طبّق سقف الأصل بعد قياس أثر الحدث وفق القواعد.",
            "en": "Remeasure using current plan asset FV and actuarial assumptions before event. Use updated assumptions for current service cost and net interest for remainder; consider asset ceiling effect separately after measuring event."
          },
          "ref": "IAS 19:99,101A,122A,123A"
        }
      ],
      "flow": [
        {
          "ar": "أعد القياس عند تاريخ الحدث قبل أثر التعديل أو التسوية.",
          "en": "Remeasure at event date before amendment/settlement effects."
        },
        {
          "ar": "احسب تكلفة الخدمة الماضية والفرق بين DBO الجزء وسعر التسوية.",
          "en": "Calculate past service and settled DBO less settlement price."
        },
        {
          "ar": "استخدم الافتراضات المحدثة لباقي الفترة.",
          "en": "Use updated assumptions for remainder of period."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تعديل يغير حقوق سابقة",
            "en": "Amendment changing past benefits"
          },
          "treatment": {
            "ar": "تكلفة خدمة ماضية.",
            "en": "Past service cost."
          },
          "ref": "IAS 19:102"
        },
        {
          "item": {
            "ar": "تسوية تلغي الالتزام",
            "en": "Settlement extinguishes obligation"
          },
          "treatment": {
            "ar": "فرق DBO وسعر التسوية في الربح.",
            "en": "DBO/settlement-price difference in P/L."
          },
          "ref": "IAS 19:109"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تقليص وتسوية جزئية",
            "en": "Curtailment and partial settlement"
          },
          "prompt": {
            "ar": "بعد إعادة القياس السابقة للحدث، DBO 320,000 ريال وأصول 250,000، لا إعادة قياس إضافية أو سقف. تقليص الخطة يخفض DBO للخدمة السابقة 20,000، ثم تسوية جزء آخر DBO بقيمة 80,000 بمبلغ 74,000 من أصول الخطة لشركة تأمين تلغي التزام المنشأة بذلك الجزء نهائيًا؛ لا دفع مباشر. احسب الأثر في الربح وصافي الالتزام بعد الحدث، سجل صافي القيد فقط.",
            "en": "After event-date pre-remeasurement, DBO SAR 320,000 and assets 250,000, no additional remeasurement/ceiling. Curtailment reduces past-service DBO by 20,000; then settlement of another DBO portion 80,000 for 74,000 paid from plan assets to insurer eliminating employer obligations for that portion; no direct cash. Compute P/L and net obligation after event, record net entries only."
          },
          "calculation": [
            {
              "math": "320,000 − 250,000 = 70,000"
            },
            {
              "math": "20,000"
            },
            {
              "math": "80,000 − 74,000 = 6,000"
            },
            {
              "math": "320,000 − 20,000 − 80,000 = 220,000"
            },
            {
              "math": "250,000 − 74,000 = 176,000"
            },
            {
              "math": "220,000 − 176,000 = 44,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "صافي التزام الخطة — تقليص",
                "en": "Net plan liability — curtailment"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل خدمة ماضية",
                "en": "Past service benefit"
              },
              "debit": 0,
              "credit": 20000
            },
            {
              "account": {
                "ar": "صافي التزام الخطة — تسوية",
                "en": "Net plan liability — settlement"
              },
              "debit": 6000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مكسب تسوية",
                "en": "Settlement gain"
              },
              "debit": 0,
              "credit": 6000
            }
          ],
          "ref": "IAS 19:99–106,109–112"
        }
      ],
      "takeaways": [
        {
          "ar": "أعد القياس عند تاريخ الحدث قبل أثر التعديل أو التسوية.",
          "en": "Remeasure at event date before amendment/settlement effects."
        },
        {
          "ar": "استخدم الافتراضات المحدثة لباقي الفترة.",
          "en": "Use updated assumptions for remainder of period."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "أعد قياس الصافي بالافتراضات والقيم الحالية قبل تحديد تكلفة الخدمة الماضية أو ربح التسوية؛ افصل عن OCI.",
          "en": "Remeasure net plan using current assumptions/values before determining past service cost or settlement gain; separate from OCI."
        },
        "trap": {
          "ar": "لا تعتبر منافع الصندوق العادية تسوية ولا تحوّل المكسب إلى OCI.",
          "en": "Do not treat ordinary fund benefits as settlement or route settlement gain to OCI."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي قبل الحدث",
              "en": "Net before event"
            },
            {
              "ar": "مكسب الخدمة الماضية",
              "en": "Negative past service cost"
            },
            {
              "ar": "مكسب التسوية",
              "en": "Settlement gain"
            },
            {
              "ar": "DBO بعد الحدث",
              "en": "DBO after event"
            },
            {
              "ar": "الأصول بعد الحدث",
              "en": "Assets after event"
            },
            {
              "ar": "صافي الإقفال عند الحدث",
              "en": "Event-date net"
            }
          ],
          "why": {
            "ar": "20,000 تكلفة خدمة ماضية سالبة و6,000 مكسب تسوية في الربح؛ لا قيد دفع نقدية من المنشأة لأن الدفع من أصول الخطة. صافي ينخفض 26,000 إلى 44,000، وتستخدم الافتراضات المحدثة لباقي السنة.",
            "en": "20,000 negative past service cost and 6,000 settlement gain in P/L. No employer cash because paid from plan assets. Net falls 26,000 to 44,000; updated assumptions for remainder."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة والوقائع، اعرض الحساب والقيد أو سبب عدم القيد والإفصاح.",
        "en": "State rule and facts; show calculation and entry or reason for no entry and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias19-other-long-term",
      "title": {
        "ar": "المنافع الأخرى طويلة الأجل",
        "en": "Other long-term employee benefits"
      },
      "summary": {
        "ar": "تقاس بصورة مشابهة لـDB لكن إعادة القياس في الربح أو الخسارة، لا OCI.",
        "en": "Measured similarly to DB, but remeasurements recognised in P/L, not OCI."
      },
      "rules": [
        {
          "title": {
            "ar": "النطاق",
            "en": "Scope"
          },
          "detail": {
            "ar": "منافع غير قصيرة الأجل أو ما بعد الخدمة أو إنهاء، مثل إجازات طويلة الأجل، جوائز الخدمة الطويلة، إعاقات طويلة، مكافآت مؤجلة غير متوقع تسويتها بالكامل خلال 12 شهرًا التالية لفترة الخدمة.",
            "en": "Benefits other than short-term, post-employment or termination, e.g. long-service leave/awards, long-term disability, deferred bonuses not expected wholly settled within 12 months after service period."
          },
          "ref": "IAS 19:8,153"
        },
        {
          "title": {
            "ar": "القياس",
            "en": "Measurement"
          },
          "detail": {
            "ar": "استخدم قواعد قياس مشابهة لصافي التزام المنافع المحددة بما فيها الخصم، مع مراعاة المتطلبات الخاصة وأصول الخطة إن وجدت.",
            "en": "Use similar measurement of net liability to DB incl discount and relevant requirements, plan assets if any."
          },
          "ref": "IAS 19:155"
        },
        {
          "title": {
            "ar": "العرض",
            "en": "Presentation"
          },
          "detail": {
            "ar": "اعترف بصافي تكلفة الخدمة وصافي الفائدة وإعادة القياس في الربح أو الخسارة، ما لم يسمح معيار آخر أو يتطلب تضمينها في أصل.",
            "en": "Recognise net service cost, net interest and remeasurements in P/L unless another IFRS permits/requires inclusion in asset cost."
          },
          "ref": "IAS 19:156–158"
        }
      ],
      "flow": [
        {
          "ar": "اختبر أنها ليست قصيرة أو ما بعد الخدمة أو إنهاء.",
          "en": "Test not short-term, post-employment or termination."
        },
        {
          "ar": "احسب الخدمة وصافي الفائدة وإعادة القياس.",
          "en": "Compute service, net interest and remeasurements."
        },
        {
          "ar": "اعرض الكل في الربح وصالح الالتزام.",
          "en": "Report all in P/L and reconcile obligation."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "DB بعد الخدمة",
            "en": "Post-employment DB"
          },
          "treatment": {
            "ar": "إعادة القياس في OCI.",
            "en": "Remeasurements in OCI."
          },
          "ref": "IAS 19:120"
        },
        {
          "item": {
            "ar": "منافع طويلة أخرى",
            "en": "Other long-term benefits"
          },
          "treatment": {
            "ar": "إعادة القياس في الربح.",
            "en": "Remeasurements in P/L."
          },
          "ref": "IAS 19:156"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "جوائز خدمة طويلة",
            "en": "Long-service awards"
          },
          "prompt": {
            "ar": "التزام افتتاحي لجوائز خدمة طويلة غير ممولة 80,000 ريال؛ معدل 5%، خدمة حالية 12,000، دفعات 10,000 في نهاية السنة. التزام إقفال معاد قياسه 92,000. لا خدمة ماضية أو أصل مؤهل. احسب إعادة القياس والربح والقيد.",
            "en": "Opening unfunded long-service award liability SAR 80,000, rate 5%, current service 12,000, payments 10,000 at year end. Remeasured closing liability 92,000. No past service or qualifying asset. Compute remeasurement, P/L and entries."
          },
          "calculation": [
            {
              "math": "80,000 × 5% = 4,000"
            },
            {
              "math": "80,000 + 12,000 + 4,000 − 10,000 = 86,000"
            },
            {
              "math": "92,000 − 86,000 = 6,000"
            },
            {
              "math": "12,000 + 4,000 + 6,000 = 22,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف خدمة",
                "en": "Service expense"
              },
              "debit": 12000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف فائدة",
                "en": "Interest expense"
              },
              "debit": 4000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف إعادة قياس",
                "en": "Remeasurement expense"
              },
              "debit": 6000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام المنافع",
                "en": "Benefit liability"
              },
              "debit": 0,
              "credit": 22000
            },
            {
              "account": {
                "ar": "التزام المنافع — دفعات",
                "en": "Benefit liability — payments"
              },
              "debit": 10000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 10000
            }
          ],
          "ref": "IAS 19:153–156"
        }
      ],
      "takeaways": [
        {
          "ar": "اختبر أنها ليست قصيرة أو ما بعد الخدمة أو إنهاء.",
          "en": "Test not short-term, post-employment or termination."
        },
        {
          "ar": "اعرض الكل في الربح وصالح الالتزام.",
          "en": "Report all in P/L and reconcile obligation."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تقاس بصورة مشابهة لـDB لكن إعادة القياس في الربح أو الخسارة، لا OCI.",
          "en": "Measured similarly to DB, but remeasurements recognised in P/L, not OCI."
        },
        "trap": {
          "ar": "لا تنقل قاعدة OCI من خطة DB إلى المنافع الأخرى طويلة الأجل.",
          "en": "Do not import DB's OCI rule into other long-term benefits."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الفائدة",
              "en": "Interest"
            },
            {
              "ar": "قبل إعادة القياس",
              "en": "Pre-remeasurement"
            },
            {
              "ar": "خسارة إعادة القياس",
              "en": "Remeasurement loss"
            },
            {
              "ar": "مصروف الربح",
              "en": "Total P/L expense"
            }
          ],
          "why": {
            "ar": "كل 22,000 في الربح؛ الإقفال 80+22−10=92 ألف. لا OCI لأن المنافع طويلة الأجل الأخرى تختلف عن DB بعد الخدمة.",
            "en": "All 22,000 in P/L; close 80+22−10=92k. No OCI because other LT benefits differ from post-employment DB."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة والوقائع، اعرض الحساب والقيد أو سبب عدم القيد والإفصاح.",
        "en": "State rule and facts; show calculation and entry or reason for no entry and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias19-termination",
      "title": {
        "ar": "منافع إنهاء الخدمة مقابل الخدمة وما بعدها",
        "en": "Termination versus service/post-employment benefits"
      },
      "summary": {
        "ar": "منافع الإنهاء مقابل قرار المنشأة بإنهاء العمل أو قبول الموظف عرض إنهاء، لا مقابل تقديم الخدمة.",
        "en": "Termination benefits are exchanged for employer termination decision or employee accepting termination offer, not for service."
      },
      "rules": [
        {
          "title": {
            "ar": "التمييز",
            "en": "Distinction"
          },
          "detail": {
            "ar": "فوائد توقف العمل بسبب التقاعد الإلزامي أو انسحاب الموظف دون عرض المنشأة تعد بعد الخدمة لا إنهاء. المبالغ المشروطة باستمرار تقديم الخدمة تعالج كمنافع خدمة، ولو دُفعت عند انتهاء العمل.",
            "en": "Benefits on mandatory retirement or employee resignation without entity offer are post-employment, not termination. Amounts conditional on continued service are service-related even if paid on exit."
          },
          "ref": "IAS 19:159–164"
        },
        {
          "title": {
            "ar": "الاعتراف",
            "en": "Recognition"
          },
          "detail": {
            "ar": "في الأسبق من تاريخ عدم قدرة المنشأة على سحب عرض الإنهاء أو تاريخ إثبات إعادة هيكلة IAS37 تتضمن دفع منافع الإنهاء. للعرض الطوعي يختبر القبول أو قيد القدرة على السحب؛ للإنهاء الإجباري خطة مبلغ بها إلى المتأثرين ومستوفية الشروط.",
            "en": "Earlier of date entity can no longer withdraw offer and date IAS37 restructuring involving termination recognised. Voluntary offer: acceptance or restriction on withdrawal; involuntary: qualifying plan communicated to affected staff."
          },
          "ref": "IAS 19:165–167"
        },
        {
          "title": {
            "ar": "القياس",
            "en": "Measurement"
          },
          "detail": {
            "ar": "يعالج زيادة منافع ما بعد الخدمة وفق تلك القواعد؛ وإلا إذا توقع التسوية بالكامل خلال 12 شهرًا التالية للتقرير الذي اعترف فيه، تستخدم متطلبات القصيرة، وما عداها الطويلة الأخرى.",
            "en": "Enhancement of post-employment benefits follows those rules; otherwise use short-term measurement if wholly settled within 12 months after reporting period of recognition, other long-term rules otherwise."
          },
          "ref": "IAS 19:169–170"
        }
      ],
      "flow": [
        {
          "ar": "حدد هل المنفعة مقابل إنهاء أم خدمة مستقبلية أو بعد الخدمة.",
          "en": "Determine termination exchange vs future service or post-employment."
        },
        {
          "ar": "اختبر تاريخ عدم السحب أو الاعتراف بإعادة الهيكلة أيهما أسبق.",
          "en": "Test earlier non-withdrawability or restructuring recognition."
        },
        {
          "ar": "اختر القياس حسب نوع المنفعة ومدة التسوية.",
          "en": "Select measurement by benefit nature and settlement period."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إنهاء بقرار المنشأة",
            "en": "Employer termination"
          },
          "treatment": {
            "ar": "قد يثبت عند عدم إمكان سحب العرض.",
            "en": "May recognise on non-withdrawability."
          },
          "ref": "IAS 19:165"
        },
        {
          "item": {
            "ar": "تقاعد إلزامي معتاد",
            "en": "Normal mandatory retirement"
          },
          "treatment": {
            "ar": "منافع ما بعد الخدمة.",
            "en": "Post-employment benefits."
          },
          "ref": "IAS 19:160"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "عرض إنهاء غير قابل للسحب",
            "en": "Non-withdrawable termination offer"
          },
          "prompt": {
            "ar": "قبل نهاية التقرير أبلغت المنشأة 10 موظفين بخطة إنهاء محددة لا تستطيع سحبها، يدفع لكل موظف 15,000 ريال دون خدمة مستقبلية، خلال 4 أشهر. إضافة إلى ذلك مكافأة بقاء 2,000 لكل موظف مشروطة بالعمل طوال الأشهر الأربعة التالية؛ لم تقدم الخدمة المستقبلية بعد. لا قيد سابق. سجل الإنهاء فقط.",
            "en": "Before reporting entity communicates non-withdrawable qualifying plan to terminate 10 employees, each to receive SAR 15,000 with no future service, payable within four months. Separate retention bonus 2,000 each conditional on serving full next four months; future service not yet rendered. No prior entry. Record termination only."
          },
          "calculation": [
            {
              "math": "10 × 15,000 = 150,000"
            },
            {
              "math": "10 × 2,000 = 20,000; currently 0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف إنهاء",
                "en": "Termination expense"
              },
              "debit": 150000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام إنهاء",
                "en": "Termination liability"
              },
              "debit": 0,
              "credit": 150000
            }
          ],
          "ref": "IAS 19:159–170"
        },
        {
          "title": {
            "ar": "إنهاء مقابل تقاعد عادي",
            "en": "Termination versus normal retirement"
          },
          "prompt": {
            "ar": "خطة معاش بعد خدمة تستحق 50,000 ريال عند التقاعد الإلزامي المعتاد، مقاسة ضمن DBO القائمة بالفعل. وفي حالة أخرى يغادر موظف طوعًا دون عرض إنهاء، يستحق 18,000 ضمن برنامج نهاية الخدمة بعد العمل مسجل سابقًا. الإدارة تفكر في تسريح إضافي 40,000 لكن لا عرض أو خطة ملزمة ولا إعادة هيكلة مثبتة. المطلوب تصنيف فقط.",
            "en": "Post-employment pension of SAR 50,000 due on ordinary mandatory retirement, already measured in DBO. Another employee resigns voluntarily without employer offer, receives 18,000 under post-employment service programme already recorded. Management considering further layoffs 40,000 but no offer/binding plan or recognised restructuring. Classification only."
          },
          "calculation": [
            {
              "math": "50,000 + 18,000 = 68,000 (already recognised)"
            },
            {
              "math": "0"
            }
          ],
          "journals": [],
          "ref": "IAS 19:159–167"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد هل المنفعة مقابل إنهاء أم خدمة مستقبلية أو بعد الخدمة.",
          "en": "Determine termination exchange vs future service or post-employment."
        },
        {
          "ar": "اختر القياس حسب نوع المنفعة ومدة التسوية.",
          "en": "Select measurement by benefit nature and settlement period."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "منافع الإنهاء مقابل قرار المنشأة بإنهاء العمل أو قبول الموظف عرض إنهاء، لا مقابل تقديم الخدمة.",
          "en": "Termination benefits are exchanged for employer termination decision or employee accepting termination offer, not for service."
        },
        "trap": {
          "ar": "دفع المبلغ بعد توقف العمل لا يكفي لتصنيفه منفعة إنهاء.",
          "en": "Payment after stopping work alone does not classify benefit as termination."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "منفعة إنهاء",
              "en": "Termination benefit"
            },
            {
              "ar": "مكافأة الخدمة المستقبلية",
              "en": "Future service retention"
            }
          ],
          "why": {
            "ar": "عدم القدرة على السحب يحدد الاعتراف منذ الآن، والدفعة القريبة لا تخصم. مكافأة البقاء مشروطة بخدمة مستقبلية، فلا تُضم لمنافع الإنهاء.",
            "en": "Non-withdrawability triggers recognition now, near-term amount undiscounted. Retention conditional on future service excluded from termination."
          }
        },
        {
          "steps": [
            {
              "ar": "منافع ما بعد الخدمة القائمة",
              "en": "Existing post-employment benefits"
            },
            {
              "ar": "منافع الإنهاء الجديدة المثبتة",
              "en": "New termination benefits recognised"
            }
          ],
          "why": {
            "ar": "التقاعد والاستقالة العادية ليست منفعة إنهاء؛ 68,000 قائمة تحت معالجة بعد الخدمة. لا اعتراف بالـ40,000 قبل تحقق العتبة. لا قيد إضافي.",
            "en": "Normal retirement/resignation not termination; 68,000 already post-employment accounting. No recognition of 40,000 before trigger. No additional journal."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة والوقائع، اعرض الحساب والقيد أو سبب عدم القيد والإفصاح.",
        "en": "State rule and facts; show calculation and entry or reason for no entry and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias19-disclosures",
      "title": {
        "ar": "الإفصاحات: مخاطر الخطة والمصالحات والحساسية",
        "en": "Disclosures: plan risk, reconciliation and sensitivity"
      },
      "summary": {
        "ar": "الإفصاح عن خطة DB يوضح خصائصها ومخاطرها ومبالغ القوائم وأثر التدفقات المستقبلية؛ الأرقام الملخصة ليست قيودًا جديدة.",
        "en": "DB disclosures explain plan features/risks, amounts and future cash-flow implications; note figures are not new journal entries."
      },
      "rules": [
        {
          "title": {
            "ar": "هدف الإفصاحات",
            "en": "Disclosure objectives"
          },
          "detail": {
            "ar": "اشرح خصائص DB والمخاطر وكيف تؤثر على التدفقات المستقبلية؛ حدد ووضح المبالغ في القوائم. اعرض طبيعة المنافع والإطار التنظيمي والخصائص غير العادية.",
            "en": "Explain DB plan characteristics/risks and effects on future cash flow; identify amounts in statements. Describe nature, regulation and unusual features."
          },
          "ref": "IAS 19:135,139,147"
        },
        {
          "title": {
            "ar": "مصالحات وقيم",
            "en": "Reconciliations and amounts"
          },
          "detail": {
            "ar": "صالح الافتتاحي والإقفال لكل من DBO والقيمة العادلة للأصول وأثر سقف الأصل عند الحاجة، وافصل الخدمة والفائدة وإعادة القياس والمساهمات والمدفوعات والتسويات. صنف أصول الخطة بحسب طبيعتها ومخاطرها، وميز أسعار السوق النشطة حيث يلزم.",
            "en": "Reconcile opening/closing DBO, asset FV and ceiling effect where applicable; separate service, net interest, remeasurements, contributions, payments and settlements. Disaggregate assets by nature/risk, distinguish quoted active market where required."
          },
          "ref": "IAS 19:140–143"
        },
        {
          "title": {
            "ar": "الحساسية وDC",
            "en": "Sensitivity and DC"
          },
          "detail": {
            "ar": "افصح عن افتراضات اكتوارية مهمة وحساسية التغيرات المعقولة في كل افتراض مهم، والأساليب والقيود والتغيرات، المدة المرجحة للمنافع والمساهمات المتوقعة. في DC افصح عن المصروف المثبت.",
            "en": "Disclose significant actuarial assumptions and reasonably possible sensitivities by significant assumption, methods/limitations/changes, weighted average duration and expected contributions. For DC disclose recognised expense."
          },
          "ref": "IAS 19:53,144–147"
        }
      ],
      "flow": [
        {
          "ar": "صالح DBO والأصول والسقف إن وجد مستقلًا.",
          "en": "Reconcile DBO, assets and ceiling separately if applicable."
        },
        {
          "ar": "افصل الخدمة والفائدة وOCI والمساهمات والمنافع.",
          "en": "Distinguish service, interest, OCI, contributions and benefits."
        },
        {
          "ar": "أضف مخاطر الخطة والافتراضات والحساسية والتدفقات المستقبلية.",
          "en": "Add plan risks, assumptions, sensitivities and future cash flow."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مصالحات الأرصدة",
            "en": "Balance reconciliation"
          },
          "treatment": {
            "ar": "DBO والأصول والسقف منفصلة.",
            "en": "Separate DBO, assets and ceiling."
          },
          "ref": "IAS 19:140"
        },
        {
          "item": {
            "ar": "حساسية معدل الخصم",
            "en": "Discount-rate sensitivity"
          },
          "treatment": {
            "ar": "إفصاح تغير معقول لا قيد فعلي.",
            "en": "Reasonably possible disclosure, not journal."
          },
          "ref": "IAS 19:145"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "جدول DBO والأصول وحساسية",
            "en": "DBO/assets rollforward and sensitivity"
          },
          "prompt": {
            "ar": "جميع أرصدة خطة DB مثبتة: افتتاحي DBO 300,000 ريال، خدمة 30,000، فائدة 15,000، خسارة اكتوارية 10,000، منافع مدفوعة من الخطة 20,000. افتتاحي أصول 250,000، فائدة 12,500، عائد إضافي فوق الفائدة 7,500، مساهمة 25,000، منافع 20,000. لا سقف أو تسوية. افتراض خصم 5%؛ أعطى الاكتواري DBO عند ارتفاع معقول للمعدل إلى 5.5% مبلغ 324,000 وعند انخفاضه إلى 4.5% مبلغ 347,000 مع ثبات الباقي. مساهمة السنة التالية متوقعة 28,000؛ مدة مرجحة 10 سنوات. اعرض مقتطف الإفصاح بلا قيد.",
            "en": "All DB balances booked: opening DBO SAR 300,000, service 30,000, interest 15,000, actuarial loss 10,000, benefits paid by fund 20,000. Opening assets 250,000, interest 12,500, extra return 7,500, contribution 25,000, benefits 20,000. No ceiling or settlements. Discount 5%; actuary computes DBO 324,000 for reasonably possible rise to 5.5% and 347,000 for fall to 4.5%, other assumptions constant. Next-year expected contribution 28,000, weighted duration 10 years. Draft disclosure extract, no journal."
          },
          "calculation": [
            {
              "math": "300,000 + 30,000 + 15,000 + 10,000 − 20,000 = 335,000"
            },
            {
              "math": "250,000 + 12,500 + 7,500 + 25,000 − 20,000 = 275,000"
            },
            {
              "math": "335,000 − 275,000 = 60,000"
            },
            {
              "math": "30,000 + 15,000 − 12,500 = 32,500"
            },
            {
              "math": "10,000 − 7,500 = 2,500"
            },
            {
              "math": "324,000 − 335,000 = −11,000"
            },
            {
              "math": "347,000 − 335,000 = +12,000"
            }
          ],
          "journals": [],
          "ref": "IAS 19:135,140–147"
        }
      ],
      "takeaways": [
        {
          "ar": "صالح DBO والأصول والسقف إن وجد مستقلًا.",
          "en": "Reconcile DBO, assets and ceiling separately if applicable."
        },
        {
          "ar": "أضف مخاطر الخطة والافتراضات والحساسية والتدفقات المستقبلية.",
          "en": "Add plan risks, assumptions, sensitivities and future cash flow."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الإفصاح عن خطة DB يوضح خصائصها ومخاطرها ومبالغ القوائم وأثر التدفقات المستقبلية؛ الأرقام الملخصة ليست قيودًا جديدة.",
          "en": "DB disclosures explain plan features/risks, amounts and future cash-flow implications; note figures are not new journal entries."
        },
        "trap": {
          "ar": "لا تعتبر حساسية الافتراض قيدًا فعليًا أو تستبدل المصالحة الكاملة بصافي الإقفال فقط.",
          "en": "Do not treat assumption sensitivity as actual journal or replace full reconciliation with closing net only."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إقفال الالتزام",
              "en": "DBO closing"
            },
            {
              "ar": "إقفال الأصول",
              "en": "Assets closing"
            },
            {
              "ar": "صافي الإقفال",
              "en": "Net closing liability"
            },
            {
              "ar": "مصروف الربح",
              "en": "P/L expense"
            },
            {
              "ar": "خسارة OCI الصافية",
              "en": "Net OCI loss"
            },
            {
              "ar": "حساسية رفع المعدل",
              "en": "Rate rise sensitivity"
            },
            {
              "ar": "حساسية خفض المعدل",
              "en": "Rate fall sensitivity"
            }
          ],
          "why": {
            "ar": "اعرض مصالحة DBO والأصول مفصلة، صافي 60,000، الربح 32,500 وOCI 2,500. الحساسية تغير DBO في كل اتجاه وفق الحساب الاكتواري مع ثبات الباقي؛ وضح المنهج والقيود ولا تعتبرها توقعًا مؤكدًا. توقع مساهمة 28,000 والمدة 10 سنوات وطبيعة المخاطر. لا قيد؛ مثبتة.",
            "en": "Show separate DBO/asset reconciliations, net 60,000, P/L 32,500 and OCI 2,500. Sensitivities change DBO each way per actuary holding others constant; explain method/limitations and not certain forecast. Expected contribution 28,000, duration 10 years and nature of risks. No journal; already recorded."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة والوقائع، اعرض الحساب والقيد أو سبب عدم القيد والإفصاح.",
        "en": "State rule and facts; show calculation and entry or reason for no entry and disclosure."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
