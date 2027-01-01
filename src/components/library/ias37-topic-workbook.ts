import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IAS 37 cases under current ACCA DipIFR B8 Dec 2026–Jun 2027 requirements; IAS37, IAS16, IAS36 and IFRIC1. No proposals or past/mock paper data. */
export const ias37Topics = [
  {
    "sheet": {
      "id": "ias37-scope-recognition",
      "title": {
        "ar": "نطاق المعيار وشروط الاعتراف",
        "en": "Scope and recognition criteria"
      },
      "summary": {
        "ar": "المخصص التزام غير مؤكد التوقيت أو المبلغ، وليس احتياطيًا اختياريًا.",
        "en": "A provision is a liability of uncertain timing or amount, not a discretionary reserve."
      },
      "rules": [
        {
          "title": {
            "ar": "النطاق",
            "en": "Scope"
          },
          "detail": {
            "ar": "يطبق على المخصصات والالتزامات والأصول المحتملة، عدا ما يعالجه معيار آخر، والعقود التنفيذية غير المثقلة؛ افصل المستحقات العادية الأقل عدم تأكد.",
            "en": "Applies to provisions and contingent liabilities/assets except items within another standard and non-onerous executory contracts; distinguish ordinary accruals with less uncertainty."
          },
          "ref": "IAS 37:1–5, 10–11"
        },
        {
          "title": {
            "ar": "ثلاثة شروط",
            "en": "Three conditions"
          },
          "detail": {
            "ar": "التزام حالي قانوني أو ضمني من حدث سابق، وخروج موارد محتمل، وإمكان تقدير موثوق. الالتزام الضمني ينشأ من ممارسة أو سياسة معلنة أو بيان محدد خلق توقعًا صحيحًا بالوفاء.",
            "en": "Present legal or constructive obligation from past event, probable outflow and reliable estimate. Constructive obligation arises from practice, published policy or specific statement creating valid expectation of discharge."
          },
          "ref": "IAS 37:10,14"
        },
        {
          "title": {
            "ar": "الحدث الملزم",
            "en": "Obligating event"
          },
          "detail": {
            "ar": "لا بد من عدم وجود بديل واقعي للتسوية؛ لا مخصص لتكاليف تشغيل مستقبلية يمكن تفاديها بقرار المنشأة.",
            "en": "No realistic alternative to settlement; no provision for future operating expenditure avoidable by entity decisions."
          },
          "ref": "IAS 37:17–22, 63"
        }
      ],
      "flow": [
        {
          "ar": "حدد الحدث السابق الذي ينشئ التزامًا حاليًا.",
          "en": "Identify past event creating present obligation."
        },
        {
          "ar": "اختبر الخروج المرجح والقياس الموثوق.",
          "en": "Test probable outflow and reliable measurement."
        },
        {
          "ar": "اعترف إن اجتمعت الشروط وإلا اختبر الإفصاح.",
          "en": "Recognise if all conditions met; otherwise test disclosure."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "التزام حالي ومرجح وقابل للقياس",
            "en": "Present/probable/measurable"
          },
          "treatment": {
            "ar": "مخصص.",
            "en": "Provision."
          },
          "ref": "IAS 37:14"
        },
        {
          "item": {
            "ar": "خسارة تشغيل مستقبلية",
            "en": "Future operating loss"
          },
          "treatment": {
            "ar": "لا التزام حالي.",
            "en": "No present obligation."
          },
          "ref": "IAS 37:63"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "دعوى قائمة وتكاليف مستقبلية",
            "en": "Existing claim and future costs"
          },
          "prompt": {
            "ar": "ضرر وقع قبل التقرير، وتؤكد الأدلة القانونية التزامًا حاليًا واحتمال دفع 75% وأفضل تقدير موثوق 80,000 ريال. تتوقع الإدارة أيضًا خسائر تشغيل مستقبلية 45,000 ويمكن تجنبها بإيقاف النشاط. لا أثر خصم جوهري. حدد القيد.",
            "en": "Damage occurred before reporting; legal evidence confirms present obligation, probable payment (75%) and reliable best estimate SAR 80,000. Management also predicts future operating losses 45,000 avoidable by ceasing activity. No material discount effect. Determine entry."
          },
          "calculation": [
            {
              "math": "80,000"
            },
            {
              "math": "45,000 × 0 = 0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف دعوى",
                "en": "Claim expense"
              },
              "debit": 80000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص دعوى",
                "en": "Claim provision"
              },
              "debit": 0,
              "credit": 80000
            }
          ],
          "ref": "IAS 37:14,17,36,63"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد الحدث السابق الذي ينشئ التزامًا حاليًا.",
          "en": "Identify past event creating present obligation."
        },
        {
          "ar": "اعترف إن اجتمعت الشروط وإلا اختبر الإفصاح.",
          "en": "Recognise if all conditions met; otherwise test disclosure."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المخصص التزام غير مؤكد التوقيت أو المبلغ، وليس احتياطيًا اختياريًا.",
          "en": "A provision is a liability of uncertain timing or amount, not a discretionary reserve."
        },
        "trap": {
          "ar": "لا تجعل احتمال الخسارة وحده سببًا للمخصص.",
          "en": "Probability of loss alone does not establish provision."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المخصص الحالي",
              "en": "Current obligation provision"
            },
            {
              "ar": "خسائر مستقبلية غير مثبتة",
              "en": "Future losses not recognised"
            }
          ],
          "why": {
            "ar": "الدعوى تستوفي الشروط الثلاثة؛ لا تضرب أفضل تقدير تلقائيًا في الاحتمال. الخسائر المستقبلية لا تشكل التزامًا حاضرًا، وقد تشير إلى انخفاض قيمة وفق IAS36.",
            "en": "Claim meets three criteria; do not mechanically multiply best estimate by probability. Future losses are not present obligations; may indicate IAS36 impairment."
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
      "id": "ias37-contingencies",
      "title": {
        "ar": "الالتزام والأصل المحتمل",
        "en": "Contingent liability and asset"
      },
      "summary": {
        "ar": "افصل المخصص عن الالتزام المحتمل والإفصاح، وافصل الأصل المحتمل عن الاعتراف عند التأكد شبه التام.",
        "en": "Distinguish provision from contingent-liability disclosure, and contingent asset from recognition on virtual certainty."
      },
      "rules": [
        {
          "title": {
            "ar": "التزام محتمل",
            "en": "Contingent liability"
          },
          "detail": {
            "ar": "التزام ممكن من أحداث سابقة يعتمد على أحداث غير مؤكدة ليست تحت السيطرة بالكامل، أو التزام حالي غير مثبت لأن الخروج غير مرجح أو التقدير غير موثوق. لا يثبت؛ افصح إلا إذا كان احتمال الخروج بعيدًا.",
            "en": "Possible obligation from past events dependent on uncertain events not wholly controlled, or present obligation not recognised because outflow not probable or estimate unreliable. Do not recognise; disclose unless outflow remote."
          },
          "ref": "IAS 37:10,25–30"
        },
        {
          "title": {
            "ar": "أصل محتمل",
            "en": "Contingent asset"
          },
          "detail": {
            "ar": "أصل ممكن من حدث سابق يتوقف على أحداث مستقبلية غير مؤكدة غير خاضعة للسيطرة الكاملة. لا يثبت؛ إذا كان التدفق مرجحًا افصح، وإذا أصبح شبه مؤكد لم يعد محتملًا فيثبت وفق المتطلبات المناسبة.",
            "en": "Possible asset from past events dependent on uncertain future events not wholly controlled. Do not recognise; disclose when inflow probable; when virtually certain no longer contingent, recognise under applicable requirements."
          },
          "ref": "IAS 37:31–35,89"
        },
        {
          "title": {
            "ar": "المراجعة",
            "en": "Reassessment"
          },
          "detail": {
            "ar": "أعد التقييم بصورة مستمرة؛ التغير في الاحتمال أو تحقق الحدث قد يغير المعالجة. ليس كل أمر غير مؤكد مخصصًا.",
            "en": "Reassess continually; changed probability or event resolution may alter accounting. Not every uncertainty is a provision."
          },
          "ref": "IAS 37:30,35"
        }
      ],
      "flow": [
        {
          "ar": "حدد احتمال وجود الالتزام أو الأصل.",
          "en": "Identify possible obligation or asset."
        },
        {
          "ar": "قارن عتبة خروج الموارد وعتبة التدفق الداخل.",
          "en": "Compare outflow and inflow thresholds."
        },
        {
          "ar": "حدد المخصص أو الإفصاح أو عدمهما.",
          "en": "Determine provision, disclosure or neither."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "التزام محتمل غير بعيد",
            "en": "Non-remote contingent liability"
          },
          "treatment": {
            "ar": "الإفصاح لا الاعتراف.",
            "en": "Disclosure, not recognition."
          },
          "ref": "IAS 37:27–28"
        },
        {
          "item": {
            "ar": "أصل محتمل مرجح فقط",
            "en": "Probable contingent asset"
          },
          "treatment": {
            "ar": "إفصاح حتى شبه اليقين.",
            "en": "Disclose until virtually certain."
          },
          "ref": "IAS 37:31–35"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "أربع حالات احتمالية",
            "en": "Four probability outcomes"
          },
          "prompt": {
            "ar": "دعوى (أ) التزام محتمل بتدفق غير مرجح وغير بعيد، تقدير 60,000 ريال. (ب) مطالبة ضد الشركة احتمال خروج بعيد 30,000. (ج) مطالبة لصالح الشركة تدفق مرجح 40,000 لكنه ليس شبه مؤكد. (د) مطالبة مستقلة لصالحها ثبت حقها شبه مؤكد بقيمة 25,000، واستوفت شروط الاعتراف بأصل آخر. حدد المعالجة.",
            "en": "A: possible claim obligation, outflow not probable yet not remote, estimate SAR 60,000. B: claim against entity with remote outflow 30,000. C: claim in entity's favour probable inflow 40,000 not virtually certain. D: separate claim, right to inflow virtually certain 25,000 and applicable asset-recognition criteria satisfied. Determine treatment."
          },
          "calculation": [
            {
              "math": "0; disclose 60,000"
            },
            {
              "math": "0; no disclosure (remote)"
            },
            {
              "math": "0; disclose 40,000"
            },
            {
              "math": "25,000 asset"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل مطالبة — د",
                "en": "Claim receivable — D"
              },
              "debit": 25000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل مطالبة — د",
                "en": "Claim income — D"
              },
              "debit": 0,
              "credit": 25000
            }
          ],
          "ref": "IAS 37:27–35,86,89"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد احتمال وجود الالتزام أو الأصل.",
          "en": "Identify possible obligation or asset."
        },
        {
          "ar": "حدد المخصص أو الإفصاح أو عدمهما.",
          "en": "Determine provision, disclosure or neither."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "افصل المخصص عن الالتزام المحتمل والإفصاح، وافصل الأصل المحتمل عن الاعتراف عند التأكد شبه التام.",
          "en": "Distinguish provision from contingent-liability disclosure, and contingent asset from recognition on virtual certainty."
        },
        "trap": {
          "ar": "لا تساوِ مرجح التدفق الداخل بعتبة إثبات الأصل.",
          "en": "Do not equate probable inflow with asset-recognition threshold."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "التزام أ المثبت",
              "en": "Recognised A liability"
            },
            {
              "ar": "ب",
              "en": "B"
            },
            {
              "ar": "ج",
              "en": "C"
            },
            {
              "ar": "د",
              "en": "D"
            }
          ],
          "why": {
            "ar": "أ يفصح عنه لا يثبت، ب لا يفصح عادة ولا يثبت، ج يفصح عن تدفق مرجح دون أصل، د يثبت لأنه لم يعد محتملًا. لا مقاصة بين مطالبات مستقلة.",
            "en": "A disclosed not recognised; B normally neither; C disclose probable inflow without asset; D recognise because no longer contingent. Do not offset independent claims."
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
      "id": "ias37-best-estimate-warranty",
      "title": {
        "ar": "أفضل تقدير والضمانات",
        "en": "Best estimate and warranties"
      },
      "summary": {
        "ar": "يختلف قياس مجموعة كبيرة من الالتزامات عن الالتزام المفرد؛ لا تتجاهل النتائج الأخرى عند تقدير الالتزام المفرد.",
        "en": "Measurement of a large population differs from a single obligation; do not ignore other outcomes when estimating a single obligation."
      },
      "rules": [
        {
          "title": {
            "ar": "أفضل تقدير",
            "en": "Best estimate"
          },
          "detail": {
            "ar": "المبلغ الذي تدفعه المنشأة عقلانيًا لتسوية الالتزام أو نقله لطرف ثالث في نهاية الفترة؛ تراعي المخاطر وعدم التأكد دون تضخيم متعمد.",
            "en": "Amount rationally paid to settle or transfer obligation at reporting date; reflect uncertainty without deliberate overstatement."
          },
          "ref": "IAS 37:36–38,42–43"
        },
        {
          "title": {
            "ar": "مجموعة كبيرة",
            "en": "Large population"
          },
          "detail": {
            "ar": "في الضمانات الجماعية ونحوها تستخدم القيمة المتوقعة الموزونة باحتمالات النتائج، ويختبر رجحان الخروج للفئة كلها.",
            "en": "For warranties and similar portfolios use probability-weighted expected value; assess probable outflow for class as a whole."
          },
          "ref": "IAS 37:24,39"
        },
        {
          "title": {
            "ar": "التزام مفرد",
            "en": "Single obligation"
          },
          "detail": {
            "ar": "قد تكون النتيجة الأكثر احتمالًا أفضل تقدير، لكن إذا كانت البدائل غالبها أعلى/أقل عدل التقدير وفق الحقائق. لا توجد قاعدة آلية بضرب مبلغ واحد في الاحتمال.",
            "en": "Most likely outcome may be best estimate, but if alternatives predominantly higher/lower adjust based on facts. No mechanical one-amount probability multiplication."
          },
          "ref": "IAS 37:40"
        }
      ],
      "flow": [
        {
          "ar": "حدد محفظة أم التزامًا مفردًا.",
          "en": "Identify portfolio versus single obligation."
        },
        {
          "ar": "قدّر النتائج والاحتمالات والمخاطر.",
          "en": "Estimate outcomes, probabilities and risks."
        },
        {
          "ar": "اختر أفضل تقدير دون مبالغة أو عد مزدوج.",
          "en": "Select best estimate without overstatement or duplication."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "محفظة ضمانات",
            "en": "Warranty portfolio"
          },
          "treatment": {
            "ar": "القيمة المتوقعة الموزونة.",
            "en": "Probability-weighted expected value."
          },
          "ref": "IAS 37:39"
        },
        {
          "item": {
            "ar": "دعوى مفردة",
            "en": "Single claim"
          },
          "treatment": {
            "ar": "الأكثر احتمالًا مع اعتبار البدائل الأخرى.",
            "en": "Consider most likely plus other outcomes."
          },
          "ref": "IAS 37:40"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ضمان جودة لمحفظة منتجات",
            "en": "Assurance warranty portfolio"
          },
          "prompt": {
            "ar": "بيعت 1,000 وحدة بضمان جودة فقط (ليس خدمة منفصلة). تتوقع 80% دون إصلاح، 15% إصلاح 200 ريال للوحدة و5% إصلاح 800 ريال. الفئة ككل سيخرج عنها موارد، لا خصم جوهري ولا رصيد سابق. احسب المخصص.",
            "en": "1,000 units sold with assurance warranty only (not separate service). Expected 80% no repair, 15% repair SAR 200/unit, 5% repair 800. Portfolio has probable outflow, no material discount or opening provision. Calculate provision."
          },
          "calculation": [
            {
              "math": "1,000 × 15% × 200 = 30,000"
            },
            {
              "math": "1,000 × 5% × 800 = 40,000"
            },
            {
              "math": "30,000 + 40,000 = 70,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف ضمان",
                "en": "Warranty expense"
              },
              "debit": 70000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص ضمان",
                "en": "Warranty provision"
              },
              "debit": 0,
              "credit": 70000
            }
          ],
          "ref": "IAS 37:24,39; IFRS 15:B28–B33"
        },
        {
          "title": {
            "ar": "دعوى واحدة والنتائج الأخرى",
            "en": "Single claim and other outcomes"
          },
          "prompt": {
            "ar": "التزام حاضر لدعوى واحدة وخروج محتمل؛ النتائج المقدرة 70% دفع 100,000 ريال، 20% دفع 180,000، 10% دفع 250,000. بعد مراجعة قانونية ومخاطر البدائل الأعلى، أفضل مبلغ عقلاني للتسوية عند التقرير موثق 125,000. لا خصم جوهري. احسب المتوسط للمقارنة وحدد المخصص.",
            "en": "Single present claim obligation with probable outflow; estimated outcomes 70% SAR 100,000, 20% 180,000, 10% 250,000. After legal review and higher outcome risks, documented best rational settlement amount at reporting is 125,000. No material discount. Calculate weighted mean for comparison and identify provision."
          },
          "calculation": [
            {
              "math": "100,000 × 70% + 180,000 × 20% + 250,000 × 10% = 131,000"
            },
            {
              "math": "125,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف دعوى",
                "en": "Claim expense"
              },
              "debit": 125000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص دعوى",
                "en": "Claim provision"
              },
              "debit": 0,
              "credit": 125000
            }
          ],
          "ref": "IAS 37:36–40,42"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد محفظة أم التزامًا مفردًا.",
          "en": "Identify portfolio versus single obligation."
        },
        {
          "ar": "اختر أفضل تقدير دون مبالغة أو عد مزدوج.",
          "en": "Select best estimate without overstatement or duplication."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يختلف قياس مجموعة كبيرة من الالتزامات عن الالتزام المفرد؛ لا تتجاهل النتائج الأخرى عند تقدير الالتزام المفرد.",
          "en": "Measurement of a large population differs from a single obligation; do not ignore other outcomes when estimating a single obligation."
        },
        "trap": {
          "ar": "المتوسط الموزون إلزامي للمحفظة وليس وصفة آلية لكل التزام مفرد.",
          "en": "Weighted mean is appropriate to portfolio, not a mechanical prescription for every single obligation."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إصلاح بسيط",
              "en": "Minor repairs"
            },
            {
              "ar": "إصلاح كبير",
              "en": "Major repairs"
            },
            {
              "ar": "المخصص",
              "en": "Provision"
            }
          ],
          "why": {
            "ar": "أفضل تقدير للمجموعة 70,000؛ الضمان الخدمي المنفصل يختلف وفق IFRS15.",
            "en": "Portfolio best estimate 70,000; separate service warranty follows IFRS15."
          }
        },
        {
          "steps": [
            {
              "ar": "المتوسط للمقارنة",
              "en": "Weighted mean for comparison"
            },
            {
              "ar": "أفضل تقدير موثق",
              "en": "Documented best estimate"
            }
          ],
          "why": {
            "ar": "الأكثر احتمالًا 100,000 والمتوسط 131,000 معلومات مفيدة، لكن أفضل مبلغ عقلاني موثق 125,000 يعكس البدائل الأعلى في الحالة المفردة. لا تستخدم متوسطًا ميكانيكيًا لكل دعوى.",
            "en": "Most likely 100,000 and weighted mean 131,000 inform judgement, but documented rational 125,000 reflects higher alternatives in single obligation. No mechanical mean for every claim."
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
      "id": "ias37-discount-review",
      "title": {
        "ar": "الخصم والحركة والمراجعة",
        "en": "Discounting, movement and review"
      },
      "summary": {
        "ar": "إذا كان أثر القيمة الزمنية جوهريًا، استخدم القيمة الحالية؛ عكس الخصم يختلف عن تغيير التقدير أو استخدام المخصص.",
        "en": "Where time value is material, use present value; unwinding differs from estimate changes or provision use."
      },
      "rules": [
        {
          "title": {
            "ar": "القيمة الحالية",
            "en": "Present value"
          },
          "detail": {
            "ar": "معدل خصم قبل الضريبة يعكس تقييمات السوق الحالية للقيمة الزمنية ومخاطر الالتزام التي لم تُضمّن في التدفقات. لا تعد المخاطر مرتين.",
            "en": "Pre-tax rate reflecting current market assessments of time value and liability-specific risks not reflected in cash flows. Do not double count risk."
          },
          "ref": "IAS 37:45–47"
        },
        {
          "title": {
            "ar": "عكس الخصم",
            "en": "Unwinding"
          },
          "detail": {
            "ar": "يزداد المخصص المخصوم مع مرور الزمن ويثبت الفرق تكلفة تمويل. راجع المبلغ في كل نهاية فترة إلى أفضل تقدير حالي.",
            "en": "Discounted provision increases with passage of time; recognise accretion as borrowing cost. Review at each reporting date to current best estimate."
          },
          "ref": "IAS 37:59–60"
        },
        {
          "title": {
            "ar": "الاستخدام والعكس",
            "en": "Use and reversal"
          },
          "detail": {
            "ar": "يستخدم فقط في النفقات التي أنشئ لها. اعكس المخصص عندما لا يعود الخروج مرجحًا أو عندما ينخفض أفضل تقدير.",
            "en": "Use only for expenditures for which originally recognised. Reverse when outflow no longer probable or best estimate decreases."
          },
          "ref": "IAS 37:59,61–62"
        }
      ],
      "flow": [
        {
          "ar": "اختبر جوهرية الخصم ومعدل قبل الضريبة.",
          "en": "Test discount materiality and pre-tax rate."
        },
        {
          "ar": "احسب عكس الخصم مستقلًا عن تغير التقدير.",
          "en": "Calculate accretion separately from estimate change."
        },
        {
          "ar": "صالح الاستخدام والعكس والرصيد المطلوب.",
          "en": "Reconcile use, reversal and required closing."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "عكس خصم",
            "en": "Accretion"
          },
          "treatment": {
            "ar": "تكلفة تمويل.",
            "en": "Finance cost."
          },
          "ref": "IAS 37:60"
        },
        {
          "item": {
            "ar": "استخدام المخصص",
            "en": "Provision utilisation"
          },
          "treatment": {
            "ar": "فقط نفقة الحدث الذي أنشأه.",
            "en": "For original expenditure only."
          },
          "ref": "IAS 37:61"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "دعوى طويلة الأجل",
            "en": "Long-dated legal obligation"
          },
          "prompt": {
            "ar": "التزام قانوني حاضر لدفع 121,000 ريال بعد سنتين، مؤكدة التدفقات للتقدير ومعدل قبل الضريبة 10% مناسب ولم تتضمن التدفقات مخاطر إضافية. لا أصل مؤهل، خصم جوهري. سجل البداية وعكس سنة كاملة ثم سنة أخرى دون تغيير.",
            "en": "Present legal obligation to pay SAR 121,000 after two years, best cash-flow estimate, appropriate pre-tax rate 10%, no additional risks embedded. No qualifying asset, discount material. Record inception and accretion for each full year, no estimate changes."
          },
          "calculation": [
            {
              "math": "121,000 ÷ 1.10² = 100,000"
            },
            {
              "math": "100,000 × 10% = 10,000"
            },
            {
              "math": "100,000 + 10,000 = 110,000"
            },
            {
              "math": "110,000 × 10% = 11,000"
            },
            {
              "math": "110,000 + 11,000 = 121,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف الالتزام",
                "en": "Obligation expense"
              },
              "debit": 100000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص",
                "en": "Provision"
              },
              "debit": 0,
              "credit": 100000
            },
            {
              "account": {
                "ar": "مصروف تمويل — سنة 1",
                "en": "Finance cost — Y1"
              },
              "debit": 10000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص — سنة 1",
                "en": "Provision — Y1"
              },
              "debit": 0,
              "credit": 10000
            },
            {
              "account": {
                "ar": "مصروف تمويل — سنة 2",
                "en": "Finance cost — Y2"
              },
              "debit": 11000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص — سنة 2",
                "en": "Provision — Y2"
              },
              "debit": 0,
              "credit": 11000
            }
          ],
          "ref": "IAS 37:45–47,60"
        },
        {
          "title": {
            "ar": "استخدام وعكس مخصص ضمان",
            "en": "Warranty use and reversal"
          },
          "prompt": {
            "ar": "مخصص ضمان افتتاحي 70,000 ريال؛ إصلاحات مؤهلة دفعت 25,000 خلال السنة. أفضل تقدير للمطالبات المتبقية آخر الفترة بعد الإصلاحات 38,000. لا خصم جوهري ولا مخصصات جديدة. سجل الحركة.",
            "en": "Opening warranty provision SAR 70,000; qualifying repairs paid 25,000 in year. Revised best estimate of outstanding claims after repairs 38,000. No material discount, no new provisions. Record movement."
          },
          "calculation": [
            {
              "math": "70,000 − 25,000 = 45,000"
            },
            {
              "math": "45,000 − 38,000 = 7,000"
            },
            {
              "math": "38,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مخصص ضمان — استخدام",
                "en": "Warranty provision — utilisation"
              },
              "debit": 25000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 25000
            },
            {
              "account": {
                "ar": "مخصص ضمان — عكس",
                "en": "Warranty provision — reversal"
              },
              "debit": 7000,
              "credit": 0
            },
            {
              "account": {
                "ar": "عكس مصروف ضمان",
                "en": "Warranty expense reversal"
              },
              "debit": 0,
              "credit": 7000
            }
          ],
          "ref": "IAS 37:59,61–62"
        }
      ],
      "takeaways": [
        {
          "ar": "اختبر جوهرية الخصم ومعدل قبل الضريبة.",
          "en": "Test discount materiality and pre-tax rate."
        },
        {
          "ar": "صالح الاستخدام والعكس والرصيد المطلوب.",
          "en": "Reconcile use, reversal and required closing."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "إذا كان أثر القيمة الزمنية جوهريًا، استخدم القيمة الحالية؛ عكس الخصم يختلف عن تغيير التقدير أو استخدام المخصص.",
          "en": "Where time value is material, use present value; unwinding differs from estimate changes or provision use."
        },
        "trap": {
          "ar": "لا تستخدم المخصص لنفقة لا تتعلق بالحدث الأصلي.",
          "en": "Do not use provision for expenditure unrelated to original event."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القيمة الحالية",
              "en": "Present value"
            },
            {
              "ar": "فائدة السنة الأولى",
              "en": "Year 1 unwind"
            },
            {
              "ar": "رصيد نهاية السنة الأولى",
              "en": "Year 1 closing"
            },
            {
              "ar": "فائدة السنة الثانية",
              "en": "Year 2 unwind"
            },
            {
              "ar": "رصيد الاستحقاق",
              "en": "Settlement balance"
            }
          ],
          "why": {
            "ar": "المبلغ الأولي 100,000، وزيادات 10,000 و11,000 مرور الزمن وليست تقديرًا جديدًا. السداد إن حصل لاحقًا يستخدم المخصص؛ ليس مطلوبًا هنا.",
            "en": "Initial 100,000; increases 10,000 and 11,000 reflect time not estimate updates. Later settlement uses provision, not requested here."
          }
        },
        {
          "steps": [
            {
              "ar": "رصيد بعد الاستخدام",
              "en": "After use"
            },
            {
              "ar": "العكس",
              "en": "Reversal"
            },
            {
              "ar": "الإقفال",
              "en": "Closing"
            }
          ],
          "why": {
            "ar": "لا مصروف ثانٍ عند استخدام المخصص للمطالبة المشمولة؛ عكس 7,000 من زيادة أفضل التقدير السابق.",
            "en": "No duplicate expense when using provision for qualifying claim; reverse 7,000 of excess estimate."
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
      "id": "ias37-reimbursement",
      "title": {
        "ar": "التعويضات واسترداد النفقات",
        "en": "Reimbursements and recoveries"
      },
      "summary": {
        "ar": "المخصص إجمالي؛ التعويض من طرف ثالث أصل مستقل فقط عندما يكون استلامه شبه مؤكد حال تسوية الالتزام.",
        "en": "Provision remains gross; third-party reimbursement is separate asset only when virtually certain on settlement."
      },
      "rules": [
        {
          "title": {
            "ar": "التعويض",
            "en": "Reimbursement"
          },
          "detail": {
            "ar": "عندما يتوقع تعويض جزء من نفقة التسوية من طرف ثالث، اعترف بالتعويض فقط إذا شبه مؤكد عند وفاء المنشأة بالالتزام؛ أصل منفصل لا يتجاوز المخصص.",
            "en": "Where third party expected to reimburse settlement expenditure, recognise only if virtually certain upon entity settlement; separate asset capped at provision amount."
          },
          "ref": "IAS 37:53"
        },
        {
          "title": {
            "ar": "العرض",
            "en": "Presentation"
          },
          "detail": {
            "ar": "يجوز عرض مصروف المخصص في الربح أو الخسارة صافي التعويض المعترف به، لكن لا تقاص الأصل والالتزام في المركز المالي لمجرد وجود التعويض.",
            "en": "Provision expense in P/L may be presented net of recognised reimbursement; do not offset balance-sheet asset/liability merely because of reimbursement."
          },
          "ref": "IAS 37:54–56"
        },
        {
          "title": {
            "ar": "التعويض غير المؤكد",
            "en": "Uncertain recovery"
          },
          "detail": {
            "ar": "إذا كان التعويض مرجحًا فقط، لا تثبت أصلًا؛ افصح وفق قواعد الأصول المحتملة. لا تخفض المخصص بسبب هذا التوقع.",
            "en": "If reimbursement only probable, do not recognise asset; disclose under contingent-asset rules. Do not reduce provision for expectation."
          },
          "ref": "IAS 37:31–35,53"
        }
      ],
      "flow": [
        {
          "ar": "حدد مسؤولية الشركة الإجمالية.",
          "en": "Identify full primary obligation."
        },
        {
          "ar": "اختبر شبه يقين التعويض عند الوفاء.",
          "en": "Test virtual certainty of reimbursement on settlement."
        },
        {
          "ar": "سجل أصلًا منفصلًا وفق الحد وبيّن العرض.",
          "en": "Recognise separate capped asset and explain presentation."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تعويض شبه مؤكد",
            "en": "Virtually certain reimbursement"
          },
          "treatment": {
            "ar": "أصل منفصل بحد المخصص.",
            "en": "Separate asset capped at provision."
          },
          "ref": "IAS 37:53"
        },
        {
          "item": {
            "ar": "تعويض مرجح فقط",
            "en": "Probable-only reimbursement"
          },
          "treatment": {
            "ar": "لا أصل، إفصاح مناسب.",
            "en": "No asset, disclosure as applicable."
          },
          "ref": "IAS 37:31–35"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "دعوى وتعويض تأميني",
            "en": "Claim and insurance reimbursement"
          },
          "prompt": {
            "ar": "منشأة مسؤولة بالكامل عن مطالبة مثبتة 100,000 ريال. عقد التأمين يغطي مبلغًا 70,000 وتم تأكيد شبه يقين بتحصيله عند سداد الشركة. وفي حالة مستقلة تعويض محتمل مرجح فقط 20,000 عن مطالبة أخرى سبق إثباتها؛ لا شبه يقين. حدد قيد الحالة الأولى وإفصاح الثانية.",
            "en": "Entity fully liable for claim provision SAR 100,000. Insurance recovery 70,000 is confirmed virtually certain upon entity payment. Independent reimbursement 20,000 on another already recognised claim is probable only, not virtually certain. Record first case, disclose second."
          },
          "calculation": [
            {
              "math": "100,000"
            },
            {
              "math": "min(70,000, 100,000) = 70,000"
            },
            {
              "math": "100,000 − 70,000 = 30,000"
            },
            {
              "math": "0; disclose 20,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف مطالبة",
                "en": "Claim expense"
              },
              "debit": 100000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص مطالبة",
                "en": "Claim provision"
              },
              "debit": 0,
              "credit": 100000
            },
            {
              "account": {
                "ar": "أصل تعويض",
                "en": "Reimbursement asset"
              },
              "debit": 70000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل تعويض",
                "en": "Reimbursement income"
              },
              "debit": 0,
              "credit": 70000
            }
          ],
          "ref": "IAS 37:53–56,89"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد مسؤولية الشركة الإجمالية.",
          "en": "Identify full primary obligation."
        },
        {
          "ar": "سجل أصلًا منفصلًا وفق الحد وبيّن العرض.",
          "en": "Recognise separate capped asset and explain presentation."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المخصص إجمالي؛ التعويض من طرف ثالث أصل مستقل فقط عندما يكون استلامه شبه مؤكد حال تسوية الالتزام.",
          "en": "Provision remains gross; third-party reimbursement is separate asset only when virtually certain on settlement."
        },
        "trap": {
          "ar": "لا تثبت التعويض لمجرد احتمال تحققه أو تخصمه من المخصص.",
          "en": "Do not recognise probable-only reimbursement or deduct it from provision."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المخصص الإجمالي",
              "en": "Gross provision"
            },
            {
              "ar": "الأصل المنفصل",
              "en": "Separate reimbursement asset"
            },
            {
              "ar": "الأثر الصافي الممكن عرضه",
              "en": "Net possible presentation in P/L"
            },
            {
              "ar": "تعويض الحالة الثانية المثبت",
              "en": "Second recognised reimbursement"
            }
          ],
          "why": {
            "ar": "المنشأة مسؤولة 100,000 كاملة، وأصل مستقل 70,000؛ العرض الصافي 30,000 ممكن في الربح فقط. التعويض الثاني لا يصل لحد الإثبات.",
            "en": "Entity remains liable for full 100,000 and has separate asset 70,000; net P/L 30,000 may be presented. Second recovery below recognition threshold."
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
      "id": "ias37-onerous-contracts",
      "title": {
        "ar": "العقود المثقلة والحد الأدنى للتكلفة",
        "en": "Onerous contracts and least net cost"
      },
      "summary": {
        "ar": "عندما تتجاوز التكاليف الحتمية المنافع، يعترف بمخصص لأقل تكلفة صافية للخروج، بعد اختبار انخفاض الأصول المستخدمة في العقد.",
        "en": "When unavoidable cost exceeds benefits, recognise provision for least net exit cost after impairment on assets used to fulfil contract."
      },
      "rules": [
        {
          "title": {
            "ar": "العقد المثقل",
            "en": "Onerous definition"
          },
          "detail": {
            "ar": "التكلفة الحتمية لتلبية الالتزام تتجاوز المنافع الاقتصادية المتوقعة من العقد، وتقاس بأقل تكلفة صافية بين الوفاء والخروج بالتعويض أو الجزاءات. العقد القابل للإلغاء بلا تكلفة ليس مثقلًا بهذا السبب.",
            "en": "Unavoidable cost exceeds benefits expected from contract; measure least net cost between fulfilment and cancellation compensation/penalties. Contracts cancellable without cost are not onerous on that basis."
          },
          "ref": "IAS 37:66–68"
        },
        {
          "title": {
            "ar": "تكلفة الوفاء",
            "en": "Fulfilment costs"
          },
          "detail": {
            "ar": "تتضمن التكاليف الإضافية للعمل والمواد، وتخصيص تكاليف أخرى مرتبطة مباشرة بالوفاء، كالاهلاك المناسب للمعدات المستخدمة؛ لا تضم الإدارة العامة غير المرتبطة.",
            "en": "Include incremental labour/material costs plus allocation of other directly related costs, e.g. relevant depreciation of equipment used; exclude unrelated general administration."
          },
          "ref": "IAS 37:68A"
        },
        {
          "title": {
            "ar": "الانخفاض أولًا",
            "en": "Impairment first"
          },
          "detail": {
            "ar": "قبل إثبات مخصص منفصل اعترف بخسائر انخفاض الأصول المستخدمة للوفاء وفق معاييرها المختصة، ثم قس المخصص على أساس التكاليف المحدثة دون ازدواج.",
            "en": "Before separate provision recognise impairment losses on assets used to fulfil contract under relevant standards, then measure using updated costs without duplication."
          },
          "ref": "IAS 37:69"
        }
      ],
      "flow": [
        {
          "ar": "اختبر انخفاض الأصول المستخدمة أولًا.",
          "en": "Test impairment of assets used first."
        },
        {
          "ar": "احسب صافي خسارة الوفاء بالتكاليف المباشرة.",
          "en": "Calculate net fulfilment loss with direct costs."
        },
        {
          "ar": "قارن بجزاء الخروج واختر الأقل.",
          "en": "Compare with exit penalty and choose lower."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تكلفة الوفاء المباشرة",
            "en": "Direct fulfilment cost"
          },
          "treatment": {
            "ar": "الإضافية وتخصيص المرتبطة مباشرة.",
            "en": "Incremental and allocated direct costs."
          },
          "ref": "IAS 37:68A"
        },
        {
          "item": {
            "ar": "إلغاء أرخص",
            "en": "Cheaper exit"
          },
          "treatment": {
            "ar": "المخصص لأقل تكلفة صافية.",
            "en": "Provision for lower net cost."
          },
          "ref": "IAS 37:68"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "الوفاء أو الإلغاء بعد اختبار الأصل",
            "en": "Fulfil or terminate after impairment"
          },
          "prompt": {
            "ar": "عقد قائم يحقق منافع متبقية 150,000 ريال. تكاليف مواد وعمل مباشرة 162,000 وإهلاك مباشر مخصص 18,000 بعد تعديل الأصل، وإدارة عامة غير مرتبطة 8,000. الإلغاء يفقد المنافع ويكلف جزاء 24,000. أصل مستخدم للعقد CA 40,000 والقابل للاسترداد 35,000 قبل الاعتراف بالمخصص؛ أرقام الوفاء المعطاة بعد الانخفاض بالفعل. لا خصم جوهري. احسب القيد.",
            "en": "Existing contract remaining benefits SAR 150,000; direct labour/material cost 162,000 and allocated direct depreciation 18,000 after asset adjustment; unrelated administration 8,000. Cancellation forfeits benefits and incurs penalty 24,000. Asset used for contract CA 40,000 and recoverable 35,000 before provision; fulfilment figures already reflect impairment. No material discount. Calculate journal."
          },
          "calculation": [
            {
              "math": "40,000 − 35,000 = 5,000"
            },
            {
              "math": "162,000 + 18,000 = 180,000"
            },
            {
              "math": "180,000 − 150,000 = 30,000"
            },
            {
              "math": "min(30,000, 24,000) = 24,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة انخفاض الأصل",
                "en": "Asset impairment loss"
              },
              "debit": 5000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع انخفاض",
                "en": "Accumulated impairment"
              },
              "debit": 0,
              "credit": 5000
            },
            {
              "account": {
                "ar": "مصروف عقد مثقل",
                "en": "Onerous contract expense"
              },
              "debit": 24000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص عقد مثقل",
                "en": "Onerous contract provision"
              },
              "debit": 0,
              "credit": 24000
            }
          ],
          "ref": "IAS 37:66–69; IAS 36"
        }
      ],
      "takeaways": [
        {
          "ar": "اختبر انخفاض الأصول المستخدمة أولًا.",
          "en": "Test impairment of assets used first."
        },
        {
          "ar": "قارن بجزاء الخروج واختر الأقل.",
          "en": "Compare with exit penalty and choose lower."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "عندما تتجاوز التكاليف الحتمية المنافع، يعترف بمخصص لأقل تكلفة صافية للخروج، بعد اختبار انخفاض الأصول المستخدمة في العقد.",
          "en": "When unavoidable cost exceeds benefits, recognise provision for least net exit cost after impairment on assets used to fulfil contract."
        },
        "trap": {
          "ar": "لا تقارن تكلفة الوفاء الإجمالية بالجزاء دون طرح منافع الوفاء.",
          "en": "Do not compare gross fulfilment cost with penalty without subtracting fulfilment benefits."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "خسارة انخفاض مسبقة",
              "en": "Prior impairment"
            },
            {
              "ar": "تكلفة الوفاء المتعلقة مباشرة",
              "en": "Directly related fulfilment cost"
            },
            {
              "ar": "خسارة الوفاء الصافية",
              "en": "Net fulfilment loss"
            },
            {
              "ar": "المخصص الأقل",
              "en": "Least net cost"
            }
          ],
          "why": {
            "ar": "اعترف بالانخفاض أولًا 5,000. التكلفة اللاحقة المعطاة لا تشمل إعادة حساب الانخفاض؛ اختر تكلفة الخروج 24,000 بدل خسارة الوفاء 30,000، واستبعد الإدارة غير المرتبطة.",
            "en": "Recognise 5,000 impairment first. Given updated costs avoid duplicating impairment. Choose exit 24,000 rather than net fulfilment loss 30,000; exclude unrelated administration."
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
      "id": "ias37-restructuring",
      "title": {
        "ar": "إعادة الهيكلة: الخطة والتوقع الصحيح",
        "en": "Restructuring: plan and valid expectation"
      },
      "summary": {
        "ar": "لا يكفي قرار مجلس الإدارة وحده؛ يلزم خطة رسمية مفصلة وتوقع صحيح ببدء التنفيذ أو الإعلان عن السمات الرئيسية.",
        "en": "A board decision alone is insufficient; require a detailed formal plan and valid expectation from commencement or announcement of main features."
      },
      "rules": [
        {
          "title": {
            "ar": "الخطة الرسمية",
            "en": "Formal plan"
          },
          "detail": {
            "ar": "حدد النشاط أو الجزء المتأثر، المواقع الرئيسية، مواقع ووظائف وأعداد الموظفين تقريبًا، النفقات والتوقيت؛ ويجب خلق توقع صحيح لدى المتأثرين بالتنفيذ أو الإعلان الكافي في الوقت المناسب.",
            "en": "Specify affected business, principal locations, approximate employee locations/functions/numbers, expenditure and timing; create valid expectation among affected parties by commencement or adequate announcement in time."
          },
          "ref": "IAS 37:70–75"
        },
        {
          "title": {
            "ar": "النفقات الداخلة",
            "en": "Eligible costs"
          },
          "detail": {
            "ar": "يشمل المخصص النفقات المباشرة اللازمة حتمًا لإعادة الهيكلة وغير المرتبطة بالنشاط المستمر، مع مراعاة المعايير الأخرى مثل IAS19 لتعويضات إنهاء الخدمة.",
            "en": "Provision includes direct costs necessarily entailed by restructuring and not associated with ongoing activities, subject to other applicable standards, e.g. IAS19 termination benefits."
          },
          "ref": "IAS 37:80–81; IAS 19"
        },
        {
          "title": {
            "ar": "المستبعدات",
            "en": "Exclusions"
          },
          "detail": {
            "ar": "لا يتضمن إعادة تدريب أو نقل العاملين المستمرين، التسويق، أنظمة أو شبكات توزيع جديدة، خسائر تشغيل مستقبلية (إلا عقد مثقل مستقل)، أو مكاسب بيع أصول متوقعة.",
            "en": "Exclude retraining/relocating continuing staff, marketing, new systems/distribution, future operating losses (except separate onerous contract), and expected asset disposal gains."
          },
          "ref": "IAS 37:81–83"
        }
      ],
      "flow": [
        {
          "ar": "حدد خطة مفصلة وتوقيت الإعلان أو التنفيذ.",
          "en": "Identify detailed plan and timing of announcement/execution."
        },
        {
          "ar": "اختبر توقعًا صحيحًا لدى المتأثرين.",
          "en": "Test valid expectation of affected parties."
        },
        {
          "ar": "احصر التكاليف المباشرة غير المستمرة وافصل IAS19.",
          "en": "Limit to direct non-ongoing costs and separate IAS19."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "خطة معلنة كافية",
            "en": "Adequately announced plan"
          },
          "treatment": {
            "ar": "قد تحقق التزامًا ضمنيًا.",
            "en": "May create constructive obligation."
          },
          "ref": "IAS 37:72"
        },
        {
          "item": {
            "ar": "قرار داخلي فقط",
            "en": "Internal decision only"
          },
          "treatment": {
            "ar": "لا مخصص بغياب التزام مستقل.",
            "en": "No provision absent separate obligation."
          },
          "ref": "IAS 37:75"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "خطة معلنة والتكاليف المؤهلة",
            "en": "Announced plan and eligible costs"
          },
          "prompt": {
            "ar": "قبل التقرير اعتمدت الشركة خطة مفصلة لإغلاق موقع وحددت الموظفين والنفقات والتوقيت وأعلنت السمات الرئيسية مباشرة للمتأثرين بما خلق توقعًا صحيحًا. تكاليف تسوية عقود توريد ملزمة مباشرة وغير قابلة للتجنب 45,000 ريال وبنود إلغاء أخرى مباشرة ملزمة 15,000، تدريب مستمرين 12,000، نقلهم 8,000، تسويق 9,000، خسائر تشغيل مستقبلية 25,000، تعويضات إنهاء خدمة 30,000 يحكمها IAS19 وتُقيّم منفصلة. لا رصيد سابق أو خصم جوهري. احسب IAS37 فقط.",
            "en": "Before reporting entity approved detailed site closure plan specifying affected staff, costs and timing and announced main features directly, creating valid expectation. Unavoidable direct binding supply-contract settlement costs SAR 45,000 and other direct binding cancellation costs 15,000; continuing staff training 12,000/relocation 8,000; marketing 9,000; future operating losses 25,000; termination benefits 30,000 governed by IAS19 assessed separately. No opening balance or material discount. Calculate IAS37 only."
          },
          "calculation": [
            {
              "math": "45,000 + 15,000 = 60,000"
            },
            {
              "math": "12,000 + 8,000 + 9,000 + 25,000 = 54,000"
            },
            {
              "math": "30,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف إعادة هيكلة",
                "en": "Restructuring expense"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص إعادة هيكلة",
                "en": "Restructuring provision"
              },
              "debit": 0,
              "credit": 60000
            }
          ],
          "ref": "IAS 37:72,80–82; IAS 19"
        },
        {
          "title": {
            "ar": "قرار داخلي وإعلان بعد التقرير",
            "en": "Internal decision and later announcement"
          },
          "prompt": {
            "ar": "في 20 ديسمبر قرر مجلس الإدارة إعادة هيكلة متكلفة 90,000 ريال، لكنه لم يبدأ التنفيذ أو يبلغ المتأثرين قبل 31 ديسمبر ولم ينشأ التزام قانوني منفصل. أُعلن القرار في 12 يناير قبل اعتماد القوائم، وهو جوهري. ما المعالجة في 31 ديسمبر؟",
            "en": "On 20 December board decides restructuring estimated SAR 90,000, but neither started implementation nor informed affected parties by 31 December; no separate legal obligation. Announced 12 January before authorisation and material. Treatment at 31 December?"
          },
          "calculation": [
            {
              "math": "0"
            },
            {
              "math": "90,000"
            }
          ],
          "journals": [],
          "ref": "IAS 37:75; IAS 10:21–22"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد خطة مفصلة وتوقيت الإعلان أو التنفيذ.",
          "en": "Identify detailed plan and timing of announcement/execution."
        },
        {
          "ar": "احصر التكاليف المباشرة غير المستمرة وافصل IAS19.",
          "en": "Limit to direct non-ongoing costs and separate IAS19."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "لا يكفي قرار مجلس الإدارة وحده؛ يلزم خطة رسمية مفصلة وتوقع صحيح ببدء التنفيذ أو الإعلان عن السمات الرئيسية.",
          "en": "A board decision alone is insufficient; require a detailed formal plan and valid expectation from commencement or announcement of main features."
        },
        "trap": {
          "ar": "لا تعتبر قرار مجلس الإدارة التزامًا ضمنيًا دون فعل أو إعلان كافٍ.",
          "en": "Do not treat board decision as constructive obligation absent action or adequate announcement."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "التكاليف المؤهلة",
              "en": "Eligible costs"
            },
            {
              "ar": "تكاليف استمرار النشاط والخسائر المستبعدة",
              "en": "Excluded ongoing/future losses"
            },
            {
              "ar": "IAS19 منفصل",
              "en": "IAS19 separate"
            }
          ],
          "why": {
            "ar": "تحقق الالتزام الضمني قبل التقرير؛ تُدرج فقط النفقات المباشرة اللازمة غير المستمرة. 30,000 تقيّم وفق IAS19 لا تدخل آليًا هنا؛ لا ازدواج مع أي مخصص عقد مثبت سابقًا (لا أرصدة سابقة).",
            "en": "Constructive obligation exists before reporting; include only unavoidable direct non-ongoing costs. Assess 30,000 under IAS19, not automatically in IAS37; do not duplicate prior contract provisions (none here)."
          }
        },
        {
          "steps": [
            {
              "ar": "المخصص في نهاية ديسمبر",
              "en": "December provision"
            },
            {
              "ar": "تقدير الحدث اللاحق للإفصاح إن كان ممكنًا",
              "en": "Subsequent-event financial effect estimate"
            }
          ],
          "why": {
            "ar": "القرار الداخلي وحده لا يخلق توقعًا صحيحًا؛ لا مخصص في ديسمبر. الإعلان اللاحق حدث غير معدل جوهري؛ افصح عن طبيعته وأثره المقدر أو تعذر تقديره موثوقًا.",
            "en": "Internal decision alone creates no valid expectation; no December provision. Later announcement material non-adjusting event: disclose nature and estimated financial effect or inability to estimate."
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
      "id": "ias37-environment-decommissioning",
      "title": {
        "ar": "البيئة والإزالة وتغير الالتزام",
        "en": "Environment, decommissioning and liability changes"
      },
      "summary": {
        "ar": "تنشأ بعض الالتزامات البيئية بسبب ضرر سابق أو تركيب أصل؛ يختلف قيد الأصل عن مصروف إصلاح ضرر تشغيلي قائم.",
        "en": "Environmental obligations may arise from past damage or asset installation; distinguish asset cost from expense for existing operational damage."
      },
      "rules": [
        {
          "title": {
            "ar": "ضرر بيئي سابق",
            "en": "Past environmental damage"
          },
          "detail": {
            "ar": "إذا أوجب القانون التنظيف أو خلقت ممارسة معلنة توقعًا صحيحًا لإصلاح الضرر الواقع قبل التقرير، يثبت المخصص متى استوفت المعايير. لا يثبت لضرر مستقبلي يمكن تجنبه.",
            "en": "If law requires clean-up or public practice creates valid expectation to remedy pre-reporting damage, recognise when criteria met. No provision for avoidable future damage."
          },
          "ref": "IAS 37:14,17–22; Illustrative examples"
        },
        {
          "title": {
            "ar": "إزالة واستعادة عند إنشاء الأصل",
            "en": "Dismantling and restoration at installation"
          },
          "detail": {
            "ar": "التقدير الأولي لتكاليف إزالة الأصل واستعادة الموقع نتيجة تركيب الأصل، عند تحقق الالتزام، يضاف لتكلفة أصل IAS16 ويثبت التزام بالقيمة الحالية عند جوهرية الخصم. التزامات استخدام الأصل لإنتاج مخزون تُراعى فيها IAS2.",
            "en": "Initial estimate of dismantling/restoration from installation when obligation exists forms IAS16 asset cost and PV liability if discount material. Obligations from using asset to produce inventories follow IAS2 as appropriate."
          },
          "ref": "IAS 16:16(c),18; IAS 37:45"
        },
        {
          "title": {
            "ar": "تغير التقدير IFRIC1",
            "en": "IFRIC1 liability changes"
          },
          "detail": {
            "ar": "في نموذج التكلفة، أضف أو اخصم تغير التقدير أو معدل الخصم من الأصل، مع عدم النزول عن قيمته الدفترية (الزيادة في التخفيض تذهب للربح)، واختبر الانخفاض عند وجود مؤشر. في إعادة التقييم تُعالج التغيرات بما يتسق مع نموذجها. عكس الخصم تكلفة تمويل منفصلة.",
            "en": "Under cost model add/deduct estimate or discount-rate changes to asset, deduction capped at carrying amount (excess P/L); assess impairment indicator. Under revaluation model follow its specific treatment. Unwind is separate finance cost."
          },
          "ref": "IFRIC 1:4–8"
        }
      ],
      "flow": [
        {
          "ar": "حدد مصدر الالتزام البيئي وتوقيته.",
          "en": "Identify source and timing of environmental obligation."
        },
        {
          "ar": "حدد مصروف إصلاح أو تكلفة أصل وأثر الخصم.",
          "en": "Determine remedial expense versus asset cost and discount."
        },
        {
          "ar": "افصل عكس الخصم عن تعديل التقدير وفق IFRIC1.",
          "en": "Separate unwind from estimate change under IFRIC1."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إزالة ناجمة عن تركيب أصل",
            "en": "Installation dismantling obligation"
          },
          "treatment": {
            "ar": "تكلفة أصل والتزام مؤجل بالقيمة الحالية.",
            "en": "Asset cost and discounted liability."
          },
          "ref": "IAS 16:16(c)"
        },
        {
          "item": {
            "ar": "تنظيف ضرر تشغيلي سابق",
            "en": "Past operational clean-up"
          },
          "treatment": {
            "ar": "مصروف ومخصص عند تحقق الشروط.",
            "en": "Expense and provision when criteria met."
          },
          "ref": "IAS 37:14"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إزالة عند تركيب أصل وتعديل التقدير",
            "en": "Installation decommissioning and estimate revision"
          },
          "prompt": {
            "ar": "شراء معدات نقدًا 200,000 ريال. ينشأ التزام قانوني بالإزالة بعد سنتين من التركيب؛ التدفق المقدر 121,000 ومعدل 10% قبل الضريبة. نموذج التكلفة؛ الأصل جاهز والعمر سنتان وقيمة متبقية صفر. بعد سنة كاملة تم إثبات الإهلاك وعكس الخصم بالفعل (بيّن مبالغها ضمن الجواب للتسوية)، ثم ارتفع أفضل تقدير للقيمة الحالية للالتزام 10,000 عن الرصيد السابق مباشرة. لا انخفاض قيمة. سجل شراء الأصل والالتزام الأولي وتعديل التقدير فقط؛ لا تكرر القيود المثبتة بالفعل.",
            "en": "Equipment purchased cash SAR 200,000. Legal dismantling obligation after two years from installation; expected cash flow 121,000, pre-tax rate 10%. Cost model, ready now, two-year life, nil residual. After one full year depreciation and unwind already recognised (show amounts for reconciliation); then revised best present-value estimate rises 10,000 above immediate pre-revision balance. No impairment. Record asset purchase/initial liability and estimate revision only; do not repost depreciation/unwind."
          },
          "calculation": [
            {
              "math": "121,000 ÷ 1.10² = 100,000"
            },
            {
              "math": "200,000 + 100,000 = 300,000"
            },
            {
              "math": "300,000 ÷ 2 = 150,000"
            },
            {
              "math": "100,000 × 10% = 10,000"
            },
            {
              "math": "100,000 + 10,000 = 110,000"
            },
            {
              "math": "110,000 + 10,000 = 120,000"
            },
            {
              "math": "300,000 − 150,000 + 10,000 = 160,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "معدات",
                "en": "Equipment"
              },
              "debit": 300000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية — شراء",
                "en": "Cash — purchase"
              },
              "debit": 0,
              "credit": 200000
            },
            {
              "account": {
                "ar": "مخصص إزالة — الاعتراف الأولي",
                "en": "Decommissioning provision — initial"
              },
              "debit": 0,
              "credit": 100000
            },
            {
              "account": {
                "ar": "معدات — تغير تقدير",
                "en": "Equipment — estimate revision"
              },
              "debit": 10000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص إزالة — تعديل",
                "en": "Decommissioning provision — revision"
              },
              "debit": 0,
              "credit": 10000
            }
          ],
          "ref": "IAS 16:16(c); IAS 37:45; IFRIC 1:5,8"
        },
        {
          "title": {
            "ar": "ضرر بيئي والتزام ضمني",
            "en": "Environmental damage and constructive obligation"
          },
          "prompt": {
            "ar": "وقع تلوث تشغيلي قبل نهاية الفترة، ولا يوجد قانون تنظيف خاص، لكن الشركة أعلنت سياسة تنظيف محددة وطبقتها دائمًا وخلق ذلك توقعًا صحيحًا لدى المتضررين. خروج مرجح وأفضل تقدير 48,000 ريال؛ تكاليف تحسينات مستقبلية لتجنب تلوث لم يقع بعد 30,000 قابلة للتجنب. لا خصم جوهري أو أصل مؤهل. سجل الاعتراف.",
            "en": "Operational pollution occurred before year-end, no specific clean-up law, but entity published specific clean-up policy and consistently followed it, creating valid expectation in affected parties. Probable outflow and best estimate SAR 48,000; avoidable future improvements to prevent pollution not yet caused 30,000. No material discount or qualifying asset. Record recognition."
          },
          "calculation": [
            {
              "math": "48,000"
            },
            {
              "math": "0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف تنظيف بيئي",
                "en": "Environmental clean-up expense"
              },
              "debit": 48000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص تنظيف",
                "en": "Clean-up provision"
              },
              "debit": 0,
              "credit": 48000
            }
          ],
          "ref": "IAS 37:10,14,17–19"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد مصدر الالتزام البيئي وتوقيته.",
          "en": "Identify source and timing of environmental obligation."
        },
        {
          "ar": "افصل عكس الخصم عن تعديل التقدير وفق IFRIC1.",
          "en": "Separate unwind from estimate change under IFRIC1."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تنشأ بعض الالتزامات البيئية بسبب ضرر سابق أو تركيب أصل؛ يختلف قيد الأصل عن مصروف إصلاح ضرر تشغيلي قائم.",
          "en": "Environmental obligations may arise from past damage or asset installation; distinguish asset cost from expense for existing operational damage."
        },
        "trap": {
          "ar": "لا تعامل كل إصلاح بيئي كتكلفة أصل ولا ترسمل عكس الخصم.",
          "en": "Do not treat every environmental clean-up as PPE cost or capitalise unwinding."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القيمة الحالية",
              "en": "Initial PV"
            },
            {
              "ar": "تكلفة الأصل",
              "en": "Asset initial cost"
            },
            {
              "ar": "الإهلاك المثبت بالفعل",
              "en": "Depreciation already posted"
            },
            {
              "ar": "عكس الخصم المثبت",
              "en": "Unwind already posted"
            },
            {
              "ar": "رصيد مخصص قبل التعديل",
              "en": "Provision before revision"
            },
            {
              "ar": "رصيد المخصص المعدل",
              "en": "Revised provision"
            },
            {
              "ar": "القيمة الدفترية للأصل بعد التعديل",
              "en": "Asset CA after revision"
            }
          ],
          "why": {
            "ar": "تكلفة البداية تتضمن الالتزام 100,000. مرور الزمن 10,000 تكلفة تمويل مثبتة، لا تزيد تكلفة الأصل. تغير التقدير الجديد 10,000 يعدل الأصل والالتزام، ثم يُهلك الرصيد المعدل خلال العمر المتبقي.",
            "en": "Initial cost includes 100,000 obligation. Accretion 10,000 already booked finance cost, not asset cost. New estimate change 10,000 adjusts asset and liability, then depreciate updated balance over remaining life."
          }
        },
        {
          "steps": [
            {
              "ar": "مخصص الضرر السابق",
              "en": "Past damage provision"
            },
            {
              "ar": "مخصص التحسينات المستقبلية",
              "en": "Future improvements provision"
            }
          ],
          "why": {
            "ar": "التلوث السابق والسياسة المعلنة أنشآ التزامًا ضمنيًا؛ تحسينات المستقبل ليست التزامًا حاضرًا. هذا إصلاح ضرر تشغيلي، لا تكلفة تركيب أصل.",
            "en": "Past pollution and published policy create constructive obligation; future improvements are not present obligation. Existing operational damage, not installation asset cost."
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
      "id": "ias37-disclosures",
      "title": {
        "ar": "الإفصاحات والمصالحة والاستثناء الضيق",
        "en": "Disclosures, reconciliation and narrow exception"
      },
      "summary": {
        "ar": "الإفصاح يوضح حركة المخصصات وطبيعة الالتزام وعدم التأكد؛ استثناء الضرر الجسيم في نزاع نادر ويحتاج إفصاحًا بديلًا.",
        "en": "Disclosure explains provision movements, nature and uncertainty; extremely rare seriously prejudicial disputes require alternative disclosure."
      },
      "rules": [
        {
          "title": {
            "ar": "حركة كل فئة",
            "en": "Movement by class"
          },
          "detail": {
            "ar": "اعرض افتتاحي وإقفال، الإضافات بما فيها زيادة القائم، المستخدم، غير المستخدم المعكوس، وزيادة المبلغ المخصوم بسبب مرور الزمن وأثر معدل الخصم؛ لا تتطلب مقارنة للفترة السابقة لهذا الجدول.",
            "en": "Disclose opening/closing, additions including increases, amounts used, unused reversed, increase in discounted amount from time and discount rate changes; no comparative information required for this schedule."
          },
          "ref": "IAS 37:84"
        },
        {
          "title": {
            "ar": "طبيعة وعدم تأكد وتعويضات",
            "en": "Nature, uncertainty and reimbursements"
          },
          "detail": {
            "ar": "صف طبيعة الالتزام والتوقيت المتوقع وعدم اليقين والافتراضات الرئيسية عند الحاجة، والتعويض المتوقع وأصل التعويض المثبت. التزامات محتملة غير بعيدة وأصول محتملة ذات تدفق مرجح لها إفصاحات طبيعة وتقدير أثر مالي حيث يمكن.",
            "en": "Describe nature, expected timing, uncertainty/key assumptions when necessary, expected reimbursement and recognised reimbursement asset. Non-remote contingent liabilities and probable-inflow contingent assets need nature and financial estimate where practicable."
          },
          "ref": "IAS 37:85–91"
        },
        {
          "title": {
            "ar": "الضرر الجسيم",
            "en": "Seriously prejudicial exemption"
          },
          "detail": {
            "ar": "في حالات نادرة للغاية قد يضر الإفصاح ببعض المعلومات ضررًا جسيمًا بموقف المنشأة في نزاع. يجوز حجب المعلومات المحددة، مع الإفصاح عن الطبيعة العامة للنزاع وحقيقة الحجب وسببه؛ ليس تصريحًا بحذف المخصص.",
            "en": "In extremely rare cases disclosure may seriously prejudice position in dispute; omit specified information but disclose general nature, fact and reason for omission. Not permission to remove provision."
          },
          "ref": "IAS 37:92"
        }
      ],
      "flow": [
        {
          "ar": "صالح المخصصات لكل فئة ومكونات الحركة.",
          "en": "Reconcile provision classes and movements."
        },
        {
          "ar": "افصح عن الطبيعة والتوقيت والشك والتعويض.",
          "en": "Disclose nature, timing, uncertainty and reimbursement."
        },
        {
          "ar": "اختبر الإفصاحات المحتملة والاستثناء النادر مع بيان السبب.",
          "en": "Test contingent disclosures and rare exemption with reasons."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مخصص",
            "en": "Provision"
          },
          "treatment": {
            "ar": "مصالحات وحركة وطبيعة.",
            "en": "Movement reconciliation and nature."
          },
          "ref": "IAS 37:84–85"
        },
        {
          "item": {
            "ar": "نزاع ضرر جسيم نادر للغاية",
            "en": "Extremely rare serious prejudice"
          },
          "treatment": {
            "ar": "حجب مخصوص مع الإفصاح عن الطبيعة والحقيقة والسبب.",
            "en": "Omit specific details while disclosing nature, fact and reason."
          },
          "ref": "IAS 37:92"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مصالحات وإفصاح دعوى حساسة",
            "en": "Rollforward and sensitive dispute disclosure"
          },
          "prompt": {
            "ar": "مخصصات فئة افتتاحية 110,000 ريال، إضافات 55,000، استخدامات 30,000، عكس غير مستخدم 10,000، عكس خصم 5,000 وتعديل بسبب معدل الخصم زيادة 2,000؛ كلها مثبتة. أصل تعويض منفصل مثبت 12,000. التزام محتمل غير بعيد تقدير 40,000. نزاع مستقل ثبت أنه في الحالة النادرة للغاية قد يؤدي كشف تفاصيل محددة إلى ضرر جسيم بموقف الشركة؛ الالتزام المحاسبي الخاص به عولج بالفعل. أعِد جدول الإفصاح فقط وبيّن حدود الاستثناء.",
            "en": "Opening provision class SAR 110,000, additions 55,000, use 30,000, unused reversal 10,000, discount accretion 5,000 and rate-change increase 2,000; all booked. Separate recognised reimbursement asset 12,000. Non-remote contingent liability estimated 40,000. Separate dispute meets extremely rare serious-prejudice condition for specific details; accounting of related obligation already handled. Prepare disclosure table only and exemption limits."
          },
          "calculation": [
            {
              "math": "55,000 + 5,000 + 2,000 = 62,000"
            },
            {
              "math": "30,000 + 10,000 = 40,000"
            },
            {
              "math": "110,000 + 62,000 − 40,000 = 132,000"
            },
            {
              "math": "12,000"
            },
            {
              "math": "40,000"
            }
          ],
          "journals": [],
          "ref": "IAS 37:84–86,92"
        }
      ],
      "takeaways": [
        {
          "ar": "صالح المخصصات لكل فئة ومكونات الحركة.",
          "en": "Reconcile provision classes and movements."
        },
        {
          "ar": "اختبر الإفصاحات المحتملة والاستثناء النادر مع بيان السبب.",
          "en": "Test contingent disclosures and rare exemption with reasons."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الإفصاح يوضح حركة المخصصات وطبيعة الالتزام وعدم التأكد؛ استثناء الضرر الجسيم في نزاع نادر ويحتاج إفصاحًا بديلًا.",
          "en": "Disclosure explains provision movements, nature and uncertainty; extremely rare seriously prejudicial disputes require alternative disclosure."
        },
        "trap": {
          "ar": "حساسية النزاع لا تبرر إخفاء كل الإفصاحات أو إلغاء الاعتراف.",
          "en": "Sensitivity does not justify hiding every disclosure or derecognition."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "زيادة إجمالية",
              "en": "Total increases"
            },
            {
              "ar": "انخفاض إجمالي",
              "en": "Total reductions"
            },
            {
              "ar": "الإقفال",
              "en": "Closing balance"
            },
            {
              "ar": "أصل تعويض منفصل",
              "en": "Separate reimbursement asset"
            },
            {
              "ar": "التزام محتمل غير بعيد",
              "en": "Non-remote contingent exposure"
            }
          ],
          "why": {
            "ar": "أظهر كل حركة منفصلة بما فيها عكس الخصم وتغير المعدل، الإقفال 132,000 وأصل التعويض 12,000 لا يخصم منه. افصح عن طبيعة وتوقيت وعدم تأكد والتزام محتمل 40,000. في النزاع النادر فقط اخفِ التفصيل المضر وأفصح عن طبيعة النزاع وحقيقة الحجب وسببه؛ لا حذف للالتزام أو قيد إضافي.",
            "en": "Show each movement separately including accretion and rate change, closing 132,000 with separate asset 12,000 not netted. Disclose nature, timing, uncertainty and contingent 40,000. Only for rare dispute omit prejudicial detail, disclose general nature and fact/reason of omission; no removal of liability or extra journal."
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
