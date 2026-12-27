import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IAS 12 study cases (all tax rates and laws are hypothetical).
 * Primary references: IAS 12 and related issued IFRS standards; ACCA DipIFR B10 (Dec 2026–Jun 2027).
 * No past/mock exam paper material is imported or changed. */
export const ias12Topics = [
  {
    "sheet": {
      "id": "ias12-current-tax",
      "title": {
        "ar": "الضريبة الجارية وضريبة المبيعات: الربح والوعاء",
        "en": "Current income tax and sales tax: profit and tax base"
      },
      "summary": {
        "ar": "لا تستخدم الربح المحاسبي مباشرة لحساب الضريبة الجارية؛ ابدأ بتسوية الربح حسب القانون الضريبي المفترض في السؤال.",
        "en": "Do not calculate current tax directly from accounting profit; reconcile profit under the tax law assumed in the case."
      },
      "rules": [
        {
          "title": {
            "ar": "نطاق المعيار",
            "en": "Scope"
          },
          "detail": {
            "ar": "يشمل IAS 12 الضرائب المحلية والأجنبية المبنية على الأرباح الخاضعة للضريبة، بما فيها بعض ضرائب التوزيع. افصلها عن ضرائب المبيعات وغيرها التي لا تستند إلى الأرباح.",
            "en": "IAS 12 covers domestic and foreign taxes based on taxable profits, including certain distribution-related taxes. Distinguish sales and other non-profit-based taxes."
          },
          "ref": "IAS 12:2"
        },
        {
          "title": {
            "ar": "الربح الخاضع للضريبة",
            "en": "Taxable profit"
          },
          "detail": {
            "ar": "الربح المحاسبي قبل الضريبة قد يتضمن مصروفات غير قابلة للخصم أو دخلًا معفى بصورة دائمة؛ عدلها وفق القانون، ثم عدل الفروق المؤقتة ذات الأثر على الوعاء الحالي.",
            "en": "Accounting profit before tax may contain permanently non-deductible expenses or exempt income; adjust them under tax law, then adjust temporary differences affecting the current tax base."
          },
          "ref": "IAS 12:5, 79–81"
        },
        {
          "title": {
            "ar": "الاعتراف والقياس",
            "en": "Recognition and measurement"
          },
          "detail": {
            "ar": "اعترف بالضريبة غير المسددة عن الفترات الحالية والسابقة التزامًا؛ والزيادة المسددة أصلًا. قسها بالمبلغ المتوقع دفعه أو استرداده وفق المعدلات والقوانين المقررة أو المقررة فعليًا بنهاية فترة التقرير. إذا تبيّن أن مخصص العام السابق ناقص، يضاف الفرق إلى مصروف الضريبة الجارية؛ وإذا كان زائدًا يُخفض المصروف، ما لم يكن تصحيح خطأ جوهري سابق وفق IAS 8.",
            "en": "Recognise unpaid current/prior-period tax as a liability and excess payments as an asset. Measure the amount expected to be paid or recovered using rates and laws enacted or substantively enacted at the reporting date. A prior-year underprovision increases current tax expense; an overprovision decreases it, unless correcting a material prior-period error under IAS 8."
          },
          "ref": "IAS 12:12–14, 46; IAS 8:42"
        },
        {
          "title": {
            "ar": "ضريبة مبيعات أو قيمة مضافة مقابل ضريبة الدخل",
            "en": "Sales tax or VAT versus income tax"
          },
          "detail": {
            "ar": "الضريبة التي تجمعها المنشأة من العملاء لصالح جهة حكومية تستبعد من الإيراد. ضريبة المدخلات القابلة للاسترداد تثبت منفصلة ولا تدخل تكلفة المخزون؛ غير القابلة للاسترداد قد تدخل تكلفة أصل مؤهل. يُسدَّد الفرق حسب القانون المفترض، ولا يُسمى مصروف ضريبة دخل IAS 12.",
            "en": "Sales tax collected from customers on behalf of government is excluded from revenue. Recoverable input tax is tracked separately, not inventory cost; unrecoverable tax may form part of an eligible asset's cost. Settle the difference under assumed law, not as IAS 12 income tax expense."
          },
          "ref": "IFRS 15:47; IAS 2:11; IAS 16:16(a); IAS 12:2"
        }
      ],
      "flow": [
        {
          "ar": "ابدأ بالربح المحاسبي قبل ضريبة الدخل.",
          "en": "Start with accounting profit before income tax."
        },
        {
          "ar": "أضف المصروف غير المخصوم واطرح الدخل المعفى، وعدل التوقيت.",
          "en": "Add disallowed expenses, subtract exempt income, and adjust timing."
        },
        {
          "ar": "طبّق المعدل ثم صالح المدفوعات والتسويات السابقة.",
          "en": "Apply the rate, then reconcile payments and prior-period adjustments."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "غرامة غير قابلة للخصم أبدًا",
            "en": "Permanently disallowed fine"
          },
          "treatment": {
            "ar": "تزيد الوعاء الحالي ولا تكون فرقًا مؤقتًا.",
            "en": "Increases current taxable profit without creating a temporary difference."
          },
          "ref": "IAS 12:5, 7–8"
        },
        {
          "item": {
            "ar": "إهلاك ضريبي أسرع من المحاسبي",
            "en": "Tax depreciation faster than accounting"
          },
          "treatment": {
            "ar": "أثر حالي وقد ينشأ فرق مؤقت عند مقارنة الأساس الضريبي بالقيمة الدفترية.",
            "en": "Current effect may also create a temporary difference when comparing tax base and carrying amount."
          },
          "ref": "IAS 12:15–17"
        },
        {
          "item": {
            "ar": "ضريبة مبيعات تُحصَّل للحكومة",
            "en": "Sales tax collected for government"
          },
          "treatment": {
            "ar": "ليست إيرادًا ولا مصروف ضريبة دخل؛ تُسجَّل كالتزام إلى التسوية.",
            "en": "Not revenue or income tax expense; record liability until settlement."
          },
          "ref": "IFRS 15:47"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تسوية الربح وضريبة مستحقة",
            "en": "Profit reconciliation and tax payable"
          },
          "prompt": {
            "ar": "ربح محاسبي قبل الضريبة 400,000 ريال يتضمن غرامة 10,000 غير قابلة للخصم أبدًا ودخلًا معفى 20,000؛ الإهلاك المحاسبي 30,000 والضريبي 50,000. المعدل المفترض المقرر 20%. سبق دفع 30,000 خلال الفترة كأصل ضريبة جارية، ويوجد نقص في تقدير ضريبة السنة السابقة 2,000 ظهر من التسوية النهائية هذا العام ولم يُثبت سابقًا، ولا خطأ جوهري في فترة سابقة. تُطبق الدفعة المقدمة قانونيًا على إجمالي المستحق لدى السلطة نفسها؛ لا عناصر خارج الربح أو الخسارة. احسب الضريبة الجارية وقيدها ورصيدها؛ الضريبة المؤجلة ليست مطلوبة هنا.",
            "en": "Accounting profit before tax is SAR 400,000 including a permanently disallowed fine of 10,000 and exempt income of 20,000; accounting depreciation 30,000 and tax depreciation 50,000. Enacted assumed rate 20%. SAR 30,000 paid on account was recorded as a current tax asset, and a previously unrecognised SAR 2,000 underprovision of prior-year tax is identified on final assessment this year and is not a material prior-period error. The advance is legally applied against the combined payable to the same authority; no items outside profit or loss. Calculate current tax, journal and closing payable only; deferred tax is not requested."
          },
          "calculation": [
            {
              "math": "400,000 + 10,000 − 20,000 + 30,000 − 50,000 = 370,000"
            },
            {
              "math": "370,000 × 20% = 74,000"
            },
            {
              "math": "74,000 + 2,000 = 76,000"
            },
            {
              "math": "76,000 − 30,000 = 46,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف ضريبة جارية",
                "en": "Current tax expense"
              },
              "debit": 76000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل ضريبة جارية — تسوية المدفوع",
                "en": "Current tax asset — utilise advance"
              },
              "debit": 0,
              "credit": 30000
            },
            {
              "account": {
                "ar": "التزام ضريبة جارية",
                "en": "Current tax liability"
              },
              "debit": 0,
              "credit": 46000
            }
          ],
          "ref": "IAS 12:12, 46, 58, 80"
        },
        {
          "title": {
            "ar": "ضريبة مبيعات قابلة للمقاصة وفق القانون المفترض",
            "en": "Sales-tax settlement under hypothetical law"
          },
          "prompt": {
            "ar": "منشأة مسجلة تشتري مخزونًا نقدًا 50,000 ريال قبل ضريبة مبيعات 10% قابلة للاسترداد بالكامل، ثم تبيع كامل المخزون نقدًا 80,000 قبل نفس الضريبة التي تجمعها لصالح الحكومة. القانون يجيز خصم ضريبة المدخلات من المخرجات، ولا أرصدة أخرى. احسب وسجل الشراء والبيع والتكلفة والتسوية النقدية، ولا تحسب ضريبة على الربح.",
            "en": "A registered entity buys inventory for SAR 50,000 cash before hypothetical sales tax of 10%, fully recoverable, then sells all inventory for 80,000 before the same tax collected on behalf of government. Law permits input tax deduction against output tax; no other balances. Calculate and record purchase, sale, cost and cash settlement; do not calculate tax on profit."
          },
          "calculation": [
            {
              "math": "50,000 × 10% = 5,000"
            },
            {
              "math": "50,000 + 5,000 = 55,000"
            },
            {
              "math": "80,000 × 10% = 8,000"
            },
            {
              "math": "80,000 + 8,000 = 88,000"
            },
            {
              "math": "8,000 − 5,000 = 3,000"
            },
            {
              "math": "80,000 − 50,000 = 30,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مخزون",
                "en": "Inventory"
              },
              "debit": 50000,
              "credit": 0
            },
            {
              "account": {
                "ar": "ضريبة مدخلات قابلة للاسترداد",
                "en": "Recoverable input tax"
              },
              "debit": 5000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية — شراء",
                "en": "Cash — purchase"
              },
              "debit": 0,
              "credit": 55000
            },
            {
              "account": {
                "ar": "نقدية — بيع",
                "en": "Cash — sale"
              },
              "debit": 88000,
              "credit": 0
            },
            {
              "account": {
                "ar": "إيراد المبيعات",
                "en": "Sales revenue"
              },
              "debit": 0,
              "credit": 80000
            },
            {
              "account": {
                "ar": "ضريبة مخرجات مستحقة",
                "en": "Output tax payable"
              },
              "debit": 0,
              "credit": 8000
            },
            {
              "account": {
                "ar": "تكلفة مبيعات",
                "en": "Cost of sales"
              },
              "debit": 50000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخزون — خروج",
                "en": "Inventory — derecognised"
              },
              "debit": 0,
              "credit": 50000
            },
            {
              "account": {
                "ar": "ضريبة مخرجات — تسوية",
                "en": "Output tax — settlement"
              },
              "debit": 8000,
              "credit": 0
            },
            {
              "account": {
                "ar": "ضريبة مدخلات — تسوية",
                "en": "Input tax — settlement"
              },
              "debit": 0,
              "credit": 5000
            },
            {
              "account": {
                "ar": "نقدية — ضريبة مبيعات",
                "en": "Cash — sales tax"
              },
              "debit": 0,
              "credit": 3000
            }
          ],
          "ref": "IFRS 15:47; IAS 2:11, 34; IAS 12:2"
        }
      ],
      "takeaways": [
        {
          "ar": "معدل 20% في الحالات افتراضي وليس ادعاء قانون ضريبة في دولة بعينها.",
          "en": "20% in the cases is hypothetical, not a claim about any jurisdiction's tax law."
        },
        {
          "ar": "المقدمات تخصم من الالتزام وليست مصروفًا جديدًا.",
          "en": "Advance tax payments reduce the payable rather than create a new expense."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تسوية الربح تجعل سبب اختلاف الضريبة الفعلية عن المعدل ظاهرًا.",
          "en": "Tax reconciliation explains why effective tax differs from the stated rate."
        },
        "trap": {
          "ar": "لا تحمّل ضريبة مؤجلة لكل فرق دائم.",
          "en": "Do not recognise deferred tax for every permanent difference."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الربح الضريبي",
              "en": "Taxable profit"
            },
            {
              "ar": "الضريبة عن السنة",
              "en": "Current-year tax"
            },
            {
              "ar": "إجمالي مصروف الضريبة الجارية",
              "en": "Total current tax expense"
            },
            {
              "ar": "رصيد الالتزام بعد تسوية المقدم",
              "en": "Closing payable after advance"
            }
          ],
          "why": {
            "ar": "الفروق الدائمة تعدل الوعاء لكنها لا تنعكس في المستقبل. فرق الإهلاك يغير التوقيت وقد ينشئ ضريبة مؤجلة في تحليل منفصل. نقص التقدير السابق يضاف لمصروف الفترة، لا للربح الضريبي الحالي، بافتراض عدم وجود خطأ فترة سابقة جوهري.",
            "en": "Permanent differences change taxable profit but do not reverse. Depreciation timing may generate deferred tax in a separate analysis. The prior underprovision increases the period’s current tax expense, not current-year taxable profit, assuming no material prior-period error."
          }
        },
        {
          "steps": [
            {
              "ar": "ضريبة مدخلات قابلة للاسترداد",
              "en": "Recoverable input tax"
            },
            {
              "ar": "نقدية الشراء",
              "en": "Cash paid on purchase"
            },
            {
              "ar": "ضريبة المخرجات",
              "en": "Output tax"
            },
            {
              "ar": "نقدية البيع",
              "en": "Cash received on sale"
            },
            {
              "ar": "صافي التسوية النقدية",
              "en": "Net cash remittance"
            },
            {
              "ar": "مجمل ربح البيع",
              "en": "Gross profit on sale"
            }
          ],
          "why": {
            "ar": "المنشأة تجمع 8,000 لحساب الحكومة وتسترد 5,000؛ تدفع الصافي 3,000. الإيراد 80,000 والتكلفة 50,000 دون الضريبة القابلة للاسترداد، ومجمل الربح 30,000؛ لا يعامل التسديد على أنه مصروف ضريبة الدخل الجارية أو المؤجلة.",
            "en": "Entity collects 8,000 for government and recovers 5,000; remits net 3,000. Revenue is 80,000 and cost 50,000 excluding recoverable tax, gross profit 30,000. The sales-tax remittance is not current or deferred income tax expense."
          }
        }
      ],
      "exam": {
        "ar": "اعرض تسوية الربح ثم السنة الحالية والتعديلات السابقة والمدفوعات؛ لا تخلطها مع رصيد الضريبة المؤجلة.",
        "en": "Show taxable-profit reconciliation, current year, prior adjustments and advances; keep deferred tax separate."
      }
    }
  },
  {
    "sheet": {
      "id": "ias12-tax-base",
      "title": {
        "ar": "الأساس الضريبي: الأصول والالتزامات",
        "en": "Tax base: assets and liabilities"
      },
      "summary": {
        "ar": "اسأل كم سيخصم مستقبلًا عند استرداد الأصل أو تسوية الالتزام؛ لا تساوِ الأساس الضريبي بالقيمة الدفترية تلقائيًا.",
        "en": "Ask what will be deductible in future on asset recovery or liability settlement; tax base does not automatically equal carrying amount."
      },
      "rules": [
        {
          "title": {
            "ar": "أساس الأصل",
            "en": "Asset tax base"
          },
          "detail": {
            "ar": "هو المبلغ الذي سيكون قابلًا للخصم ضريبيًا من المنافع الاقتصادية الخاضعة للضريبة عند استرداد القيمة الدفترية. إذا لم تكن المنافع خاضعة للضريبة، يساوي الأساس الضريبي القيمة الدفترية.",
            "en": "The deductible amount against taxable economic benefits on recovery of carrying amount. If the benefits are not taxable, the tax base equals carrying amount."
          },
          "ref": "IAS 12:7"
        },
        {
          "title": {
            "ar": "أساس الالتزام",
            "en": "Liability tax base"
          },
          "detail": {
            "ar": "القيمة الدفترية ناقص المبلغ الذي سيخصم ضريبيًا فيما يخص الالتزام في الفترات المقبلة. الإيراد المقبوض مقدمًا له أساس يساوي قيمته الدفترية ناقص الإيراد الذي لن يخضع للضريبة مستقبلًا.",
            "en": "Carrying amount less future tax deductions relating to that liability. For advance revenue, tax base is its carrying amount less revenue that will not be taxable in future."
          },
          "ref": "IAS 12:8"
        },
        {
          "title": {
            "ar": "المنهج عند الغموض",
            "en": "Principle if unclear"
          },
          "detail": {
            "ar": "قارن المدفوعات الضريبية المستقبلية مع الحالة التي لا يكون فيها للاسترداد أو التسوية أثر ضريبي. قد يوجد أساس ضريبي لبند غير معترف به كأصل أو التزام محاسبي.",
            "en": "Compare future tax payments with the situation in which recovery or settlement has no tax consequences. A tax base can exist even for an item not recognised as an accounting asset or liability."
          },
          "ref": "IAS 12:9–10"
        }
      ],
      "flow": [
        {
          "ar": "حدد القيمة الدفترية والقانون الضريبي.",
          "en": "Identify carrying amount and the tax law."
        },
        {
          "ar": "حدد المبلغ المستقبلي المخصوم أو غير الخاضع للضريبة.",
          "en": "Identify amounts deductible or not taxable in future."
        },
        {
          "ar": "احسب الأساس ثم قارن بالقيمة الدفترية.",
          "en": "Calculate tax base then compare with carrying amount."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "ذمم مدينة بإيراد خضع بالفعل للضريبة",
            "en": "Receivable whose revenue was already taxed"
          },
          "treatment": {
            "ar": "التحصيل غير خاضع مرة أخرى؛ الأساس يساوي القيمة الدفترية.",
            "en": "Collection not taxed again; tax base equals carrying amount."
          },
          "ref": "IAS 12:7"
        },
        {
          "item": {
            "ar": "مخصص يستحق الخصم عند الدفع",
            "en": "Provision deductible on payment"
          },
          "treatment": {
            "ar": "أساس الالتزام يساوي القيمة الدفترية ناقص الخصم المستقبلي.",
            "en": "Liability tax base equals carrying amount less future deduction."
          },
          "ref": "IAS 12:8"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "خمس قواعد أساس ضريبي",
            "en": "Five tax-base diagnoses"
          },
          "prompt": {
            "ar": "ورقة تحليل فقط قبل الاعتراف: آلة قيمتها الدفترية 90,000 والمبلغ المتبقي المخصوم ضريبيًا 60,000؛ مخصص ضمان 15,000 يخصم بالكامل عند السداد؛ ذمم 25,000 إيرادها خضع للضريبة بالفعل؛ إيراد مقدم (التزام) 12,000 خضع للضريبة عند القبض ولن يخضع ثانية؛ وغرامة مستحقة 5,000 غير قابلة للخصم أبدًا. احسب الأساس الضريبي لكل بند، لا تسجل قيدًا في ورقة الأساس وحدها.",
            "en": "Analysis worksheet only before recognition: machine carrying amount SAR 90,000 and remaining deductible tax amount 60,000; warranty provision 15,000 fully deductible on payment; receivable 25,000 whose revenue was already taxed; advance revenue liability 12,000 taxed on receipt and not taxable again; fine payable 5,000 never deductible. Find each tax base; no recognition journal in the tax-base worksheet alone."
          },
          "calculation": [
            {
              "math": "TB = 60,000"
            },
            {
              "math": "15,000 − 15,000 = 0"
            },
            {
              "math": "TB = 25,000"
            },
            {
              "math": "12,000 − 12,000 = 0"
            },
            {
              "math": "5,000 − 0 = 5,000"
            }
          ],
          "journals": [],
          "ref": "IAS 12:7–10"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تستعمل قاعدة الأصل تلقائيًا لحساب أساس الالتزام.",
          "en": "Do not automatically use the asset rule for liability tax base."
        },
        {
          "ar": "قد يكون رقم الأساس صفرًا لكن القيمة الدفترية موجبة، والعكس ممكن.",
          "en": "Tax base may be zero while carrying amount is positive, and vice versa."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الأساس هو مفتاح تحليل الضريبة المؤجلة من المركز المالي.",
          "en": "Tax base is the key to balance-sheet deferred-tax analysis."
        },
        "trap": {
          "ar": "غرامة لا تخصم أبدًا ليست مساوية لمخصص يخصم عند السداد.",
          "en": "A never-deductible fine is not equivalent to a provision deductible later."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الآلة: الخصم المتبقي",
              "en": "Machine: remaining deduction"
            },
            {
              "ar": "المخصص",
              "en": "Warranty liability"
            },
            {
              "ar": "الذمم (تحصيل غير خاضع)",
              "en": "Receivable (collection not taxable)"
            },
            {
              "ar": "الإيراد المقدم",
              "en": "Advance revenue liability"
            },
            {
              "ar": "الغرامة",
              "en": "Fine liability"
            }
          ],
          "why": {
            "ar": "الآلة أساسها 60,000؛ الالتزامان القابلان للخصم/غير الخاضع مستقبلًا أساسهما صفر؛ الذمم والغرامة لا فرق مؤقت فيهما رغم أن الغرامة قد أحدثت فرقًا دائمًا في الوعاء. الاعتراف بالضريبة المؤجلة خطوة لاحقة بعد المقارنة والاختبارات.",
            "en": "Machine tax base is 60,000; both liabilities benefiting from a future deduction/non-taxable income have zero base; receivable and fine have no temporary differences despite the fine's permanent taxable-profit effect. Deferred-tax recognition follows comparison and recognition tests."
          }
        }
      ],
      "exam": {
        "ar": "اكتب رقم القيمة الدفترية ورقم الأساس والمعلومة الضريبية التي تبرره قبل تحديد نوع الفرق.",
        "en": "State carrying amount, tax base and the tax fact supporting it before determining difference type."
      }
    }
  },
  {
    "sheet": {
      "id": "ias12-temporary-differences",
      "title": {
        "ar": "الفروق المؤقتة: أصل أم التزام مؤجل؟",
        "en": "Temporary differences: deferred asset or liability?"
      },
      "summary": {
        "ar": "قارن القيمة الدفترية بالأساس الضريبي؛ اتجاه الأثر الضريبي يختلف بين الأصل والالتزام.",
        "en": "Compare carrying amount with tax base; the tax effect reverses direction between assets and liabilities."
      },
      "rules": [
        {
          "title": {
            "ar": "الفروق الخاضعة للضريبة",
            "en": "Taxable temporary differences"
          },
          "detail": {
            "ar": "تؤدي عادة إلى ضرائب إضافية عند الاسترداد أو التسوية، فيعترف بالتزام ضريبة مؤجلة مع مراعاة الاستثناءات المحددة. للأصل غالبًا CA > TB؛ وللالتزام غالبًا CA < TB.",
            "en": "Typically produce future taxable amounts on recovery/settlement; recognise deferred tax liability subject to specific exceptions. Commonly asset CA > TB or liability CA < TB."
          },
          "ref": "IAS 12:5, 15–17"
        },
        {
          "title": {
            "ar": "الفروق القابلة للخصم",
            "en": "Deductible temporary differences"
          },
          "detail": {
            "ar": "تؤدي إلى خصومات مستقبلية؛ يعترف بأصل ضريبي مؤجل فقط بالقدر المرجح توفر ربح ضريبي يمكن استخدامه ضده، مع مراعاة الاستثناءات. للأصل غالبًا CA < TB؛ وللالتزام غالبًا CA > TB.",
            "en": "Produce future deductions; recognise deferred tax asset only to the extent of probable available taxable profit, subject to exceptions. Commonly asset CA < TB or liability CA > TB."
          },
          "ref": "IAS 12:5, 24–29"
        },
        {
          "title": {
            "ar": "الفروق الدائمة",
            "en": "Permanent differences"
          },
          "detail": {
            "ar": "الفروق التي لا تعكس نفسها مستقبلًا تؤثر على تسوية الضريبة الحالية أو معدل الضريبة الفعلي، ولا تُنشئ ضريبة مؤجلة بذاتها.",
            "en": "Differences that never reverse affect current-tax reconciliation or the effective tax rate but do not themselves create deferred tax."
          },
          "ref": "IAS 12:5, 81(c)"
        }
      ],
      "flow": [
        {
          "ar": "اكتب القيمة الدفترية والأساس لكل بند.",
          "en": "List carrying amount and tax base for each item."
        },
        {
          "ar": "حدد زيادة أو خفض الضريبة المستقبلية عند الاسترداد أو السداد.",
          "en": "Identify increase or decrease in future tax on recovery or settlement."
        },
        {
          "ar": "طبق المعدل والاعتراف المناسب وسجل التغير عن الرصيد السابق.",
          "en": "Apply rate and recognition rules; record change from opening balance."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "آلة CA 100,000 وTB 70,000",
            "en": "Machine CA 100,000/TB 70,000"
          },
          "treatment": {
            "ar": "فرق خاضع 30,000 والتزام مؤجل عادة.",
            "en": "Taxable difference 30,000; normally DTL."
          },
          "ref": "IAS 12:15–17"
        },
        {
          "item": {
            "ar": "مخصص CA 20,000 وTB صفر",
            "en": "Provision CA 20,000/TB nil"
          },
          "treatment": {
            "ar": "فرق قابل للخصم 20,000 وأصل مؤجل إن تحقق شرط الربح.",
            "en": "Deductible difference 20,000; DTA if profit criterion met."
          },
          "ref": "IAS 12:24"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "آلة ومخصص وضريبة مؤجلة",
            "en": "Machine, provision and deferred tax"
          },
          "prompt": {
            "ar": "في نهاية السنة، آلة CA 140,000 وTB 95,000، ومخصص إصلاح CA 25,000 يخصم كاملًا عند السداد (TB صفر). المعدل المقرر 20% عند الانعكاس، ولا أرصدة مؤجلة افتتاحية. يتوقع توفر أرباح ضريبية مؤكدة بما يكفي لاستخدام الخصم؛ ولا استثناء للاعتراف. كل الأثر في الربح أو الخسارة. اعرض الأرصدة الإجمالية والقيد دون افتراض حق مقاصة.",
            "en": "At year-end machine CA SAR 140,000 and TB 95,000; repair provision CA 25,000 fully deductible on payment (TB nil). Enacted rate on reversal 20%, no opening deferred-tax balances. Sufficient probable taxable profit is supported; no recognition exemption applies. All effects relate to profit or loss. Show gross balances and journal without assuming offsetting rights."
          },
          "calculation": [
            {
              "math": "140,000 − 95,000 = 45,000"
            },
            {
              "math": "45,000 × 20% = 9,000"
            },
            {
              "math": "25,000 − 0 = 25,000"
            },
            {
              "math": "25,000 × 20% = 5,000"
            },
            {
              "math": "9,000 − 5,000 = 4,000 expense"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف ضريبة مؤجلة",
                "en": "Deferred tax expense"
              },
              "debit": 9000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام ضريبة مؤجلة",
                "en": "Deferred tax liability"
              },
              "debit": 0,
              "credit": 9000
            },
            {
              "account": {
                "ar": "أصل ضريبة مؤجلة",
                "en": "Deferred tax asset"
              },
              "debit": 5000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل ضريبة مؤجلة",
                "en": "Deferred tax income"
              },
              "debit": 0,
              "credit": 5000
            }
          ],
          "ref": "IAS 12:15–17, 24, 47, 58"
        }
      ],
      "takeaways": [
        {
          "ar": "القيمة الدفترية ناقص الأساس وحدها ليست إشارة موحدة لكل بند.",
          "en": "Carrying amount minus tax base does not have one universal sign rule."
        },
        {
          "ar": "لا تعترف بالأصل المؤجل لمجرد وجود فرق قابل للخصم دون اختبار الربح المتوقع.",
          "en": "A deductible difference alone is insufficient for DTA recognition without the probable-profit test."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الضريبة المؤجلة تتوقع الأثر المستقبلي للاسترداد أو التسوية، لا ضريبة نقدية مستحقة الآن.",
          "en": "Deferred tax anticipates the future recovery/settlement effect, not cash tax due now."
        },
        "trap": {
          "ar": "خلط أصل وخصم المخصص قد يؤدي إلى عكس اتجاه الضريبة.",
          "en": "Confusing asset and liability signs can invert deferred-tax direction."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "فرق الآلة الخاضع",
              "en": "Machine taxable difference"
            },
            {
              "ar": "التزام مؤجل",
              "en": "Deferred tax liability"
            },
            {
              "ar": "فرق المخصص القابل للخصم",
              "en": "Provision deductible difference"
            },
            {
              "ar": "أصل مؤجل",
              "en": "Deferred tax asset"
            },
            {
              "ar": "صافي أثر الربح",
              "en": "Net profit or loss effect"
            }
          ],
          "why": {
            "ar": "أصل الآلة يسترد منافع أكبر من الخصم المتبقي فيزيد الضريبة المستقبلية. سداد المخصص يوفر خصمًا مستقبلًا فيخفضها؛ تحقق شرط الاسترداد. المصروف الصافي 4,000 لكن عرض المركز المالي الصافي لا يجوز دون تحقق شروط المقاصة.",
            "en": "Machine recovery yields taxable benefits beyond remaining deductions. Paying the provision gives a future deduction and the recovery criterion is met. Net expense is 4,000 but net balance-sheet presentation requires the separate offsetting criteria."
          }
        }
      ],
      "exam": {
        "ar": "اعرض جدول CA/TB/نوع الفرق/المعدل/DT ثم قيد الحركة ومكانها.",
        "en": "Show CA/TB/difference/rate/DT, then journal movement and destination."
      }
    }
  },
  {
    "sheet": {
      "id": "ias12-rate-movement",
      "title": {
        "ar": "القياس: المعدل والتوقيت وحركة الرصيد",
        "en": "Measurement: rate, manner of recovery and movement"
      },
      "summary": {
        "ar": "رصيد الضريبة المؤجلة يقاس بمعدل فترة الانعكاس المقرر أو المقرر فعليًا بنهاية التقرير، دون خصم للقيمة الحالية.",
        "en": "Deferred tax uses the enacted/substantively enacted rate expected on reversal at reporting date, without discounting."
      },
      "rules": [
        {
          "title": {
            "ar": "المعدل المناسب عند الانعكاس",
            "en": "Expected reversal rate"
          },
          "detail": {
            "ar": "تقاس الأصول والالتزامات المؤجلة بالمعدل المتوقع تطبيقه عندما يتحقق الأصل أو يسوى الالتزام وفق القوانين المقررة أو المقررة فعليًا حتى نهاية فترة التقرير. لا تستبق مجرد إعلان سياسي لم يتحقق به هذا الشرط.",
            "en": "Measure deferred tax using the rate expected when realised or settled under law enacted or substantively enacted by reporting date. A mere policy proposal does not qualify."
          },
          "ref": "IAS 12:47–48"
        },
        {
          "title": {
            "ar": "طريقة الاسترداد",
            "en": "Manner of recovery"
          },
          "detail": {
            "ar": "عندما يختلف الأثر بين الاستخدام والبيع، تعكس الضريبة المؤجلة طريقة الاسترداد المتوقعة وفق المعيار. توجد قرينة قابلة للدحض في حالة عقار الاستثمار بالقيمة العادلة للاسترداد عبر البيع، وفق شروط محددة.",
            "en": "Where tax differs by use or sale, reflect the expected manner of recovery under the standard. Fair-value investment property has a rebuttable sale-recovery presumption subject to specified criteria."
          },
          "ref": "IAS 12:51–51C"
        },
        {
          "title": {
            "ar": "لا خصم وحركة الرصيد",
            "en": "No discounting; movement"
          },
          "detail": {
            "ar": "لا تخصم الأرصدة المؤجلة إلى القيمة الحالية. قارن الرصيد المطلوب آخر الفترة بالرصيد الافتتاحي واختر مكان التغير حسب منشأ البند؛ لا تحمّل الرصيد النهائي كاملًا كمصروف جديد.",
            "en": "Do not discount deferred-tax balances. Compare required closing amount with opening amount and allocate movement according to the underlying item; do not expense the whole closing balance again."
          },
          "ref": "IAS 12:53, 56, 58–61A"
        }
      ],
      "flow": [
        {
          "ar": "حدد الفترة والطريقة المتوقعتين للانعكاس.",
          "en": "Identify expected reversal timing and manner."
        },
        {
          "ar": "حدد المعدل المقرر أو المقرر فعليًا عند تاريخ التقرير.",
          "en": "Identify enacted or substantively enacted rate at reporting date."
        },
        {
          "ar": "احسب الإقفال واطرح الافتتاحي وسجل الحركة.",
          "en": "Calculate closing balance, subtract opening, record movement."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تغيير معدل نافذ بعد نهاية التقرير ولكنه لم يكن مقررًا فعليًا عنده",
            "en": "Rate enacted after reporting date and not substantively enacted at it"
          },
          "treatment": {
            "ar": "لا تعدل القياس عند نهاية التقرير؛ قد يلزم إفصاح حدث لاحق جوهري.",
            "en": "Do not adjust reporting-date measurement; material subsequent-event disclosure may be needed."
          },
          "ref": "IAS 12:88; IAS 10:22(h)"
        },
        {
          "item": {
            "ar": "انعكاس جزء لاحقًا بمعدل مختلف مقرر",
            "en": "Part reversing later at a different enacted rate"
          },
          "treatment": {
            "ar": "وزع الفروق حسب معدل الانعكاس المتوقع.",
            "en": "Allocate differences using expected reversal rates."
          },
          "ref": "IAS 12:47"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إعادة قياس الالتزام بعد تغيير المعدل",
            "en": "Liability remeasurement following rate change"
          },
          "prompt": {
            "ar": "التزام ضريبة مؤجلة افتتاحي 12,000 ريال متعلق بالكامل بالربح أو الخسارة. في نهاية الفترة الفرق الخاضع 50,000 ريال، متوقع انعكاس 30,000 في العام المقبل بمعدل مقرر 20%، و20,000 في العام الذي يليه بمعدل 25% مقرر بالفعل قبل نهاية التقرير. لا خصم. احسب الإقفال وحركة الربح أو الخسارة.",
            "en": "Opening DTL SAR 12,000 entirely relates to profit or loss. At year-end taxable temporary difference totals 50,000; 30,000 expected to reverse next year at enacted 20% and 20,000 the following year at 25%, enacted before reporting date. No discounting. Calculate closing balance and profit-or-loss movement."
          },
          "calculation": [
            {
              "math": "30,000 × 20% = 6,000"
            },
            {
              "math": "20,000 × 25% = 5,000"
            },
            {
              "math": "6,000 + 5,000 = 11,000"
            },
            {
              "math": "12,000 − 11,000 = 1,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "التزام ضريبة مؤجلة — انخفاض",
                "en": "Deferred tax liability — decrease"
              },
              "debit": 1000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل ضريبة مؤجلة",
                "en": "Deferred tax income"
              },
              "debit": 0,
              "credit": 1000
            }
          ],
          "ref": "IAS 12:47, 53, 58"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تستخدم معدلًا غير مقرر أو غير مقرر فعليًا وقت التقرير.",
          "en": "Do not use a rate not enacted/substantively enacted at reporting date."
        },
        {
          "ar": "فرق إعادة القياس قد يكون في OCI إذا كان متعلقًا ببند اعترف به هناك.",
          "en": "Remeasurement may go to OCI when related to an item recognised there."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "حركة الرصيد تشرح المصروف الحقيقي للفترة وتمنع تكرار الإثبات.",
          "en": "Balance movement explains the period charge and prevents duplicated recognition."
        },
        "trap": {
          "ar": "خصم الضريبة المؤجلة أو ضرب كل الرصيد في معدل معلن فقط كلاهما خطأ.",
          "en": "Discounting deferred tax or using only an announced rate is wrong."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الشريحة الأولى",
              "en": "First reversal tranche"
            },
            {
              "ar": "الشريحة الثانية",
              "en": "Second reversal tranche"
            },
            {
              "ar": "رصيد الإقفال",
              "en": "Closing DTL"
            },
            {
              "ar": "انخفاض الالتزام",
              "en": "Decrease in DTL"
            }
          ],
          "why": {
            "ar": "المعدل يطابق توقيت الانعكاس وليس معدل السنة الحالية آليًا. انخفاض الالتزام من 12,000 إلى 11,000 يمثل دخلًا 1,000 في الربح أو الخسارة لأن كل المنشأ هناك.",
            "en": "Use the rates expected on reversal rather than automatically applying current-year rate. Liability decreases from 12,000 to 11,000, giving income of 1,000 in profit or loss because all underlying items relate there."
          }
        }
      ],
      "exam": {
        "ar": "اكتب شريحة الانعكاس والمعدل والإقفال والافتتاحي، ثم حدد مكان إثبات التغير.",
        "en": "Show reversal tranches, rates, closing and opening; identify where movement is recognised."
      }
    }
  },
  {
    "sheet": {
      "id": "ias12-losses-dta",
      "title": {
        "ar": "الأصل المؤجل والخسائر الضريبية غير المستخدمة",
        "en": "Deferred tax assets and unused tax losses"
      },
      "summary": {
        "ar": "الخسائر لا تولد أصلًا مؤجلًا تلقائيًا؛ يلزم مصدر كافٍ للربح الضريبي المستقبلي في الوقت والاختصاص المناسبين.",
        "en": "Losses do not automatically create deferred tax assets; sufficient future taxable profit must be probable within the relevant timing and jurisdiction."
      },
      "rules": [
        {
          "title": {
            "ar": "اختبار الاحتمال",
            "en": "Probability test"
          },
          "detail": {
            "ar": "يعترف بأصل لفروق قابلة للخصم وكذلك للخسائر والائتمانات الضريبية غير المستخدمة بالقدر المرجح توفر أرباح ضريبية يمكن الاستخدام ضدها. يراعى نوع الضريبة والاختصاص والانتهاء.",
            "en": "Recognise DTA for deductible temporary differences and unused tax losses/credits only to the extent of probable available taxable profit, considering tax type, jurisdiction and expiry."
          },
          "ref": "IAS 12:24, 34"
        },
        {
          "title": {
            "ar": "مصادر الربح المقبول",
            "en": "Sources of taxable profit"
          },
          "detail": {
            "ar": "قد يدعم الاعتراف انعكاس فروق خاضعة في الفترات المناسبة أو أرباح مستقبلية مرجحة أو فرص تخطيط ضريبي متاحة. الخسائر الحديثة دليل سلبي ويتطلب تجاوزها فروقًا خاضعة كافية أو دليلًا مقنعًا آخر.",
            "en": "Support may come from suitably timed taxable differences, probable future taxable profits, or available tax-planning opportunities. Recent losses are negative evidence requiring sufficient taxable differences or convincing other evidence."
          },
          "ref": "IAS 12:28–31, 35–36"
        },
        {
          "title": {
            "ar": "إعادة التقييم والإفصاح",
            "en": "Reassessment and disclosure"
          },
          "detail": {
            "ar": "راجع أصل الضريبة المؤجلة المعترف وغير المعترف به في كل نهاية فترة؛ اخفضه إذا لم يعد الاسترداد مرجحًا واعكس التخفيض عند تحسن الأدلة. افصح عن الخسائر غير المستخدمة التي لم يعترف لها بأصل وتاريخ انتهائها إن وجد.",
            "en": "Review recognised/unrecognised DTA at each reporting date; reduce when recovery ceases to be probable and reverse reduction when evidence improves. Disclose unused losses with no DTA and expiry if any."
          },
          "ref": "IAS 12:37, 56, 81(e), 82"
        }
      ],
      "flow": [
        {
          "ar": "احسب الخسائر المؤهلة وحدود الانتهاء والاستعمال.",
          "en": "Identify eligible losses, expiry and use limits."
        },
        {
          "ar": "قيّم مصادر الربح الضريبي المؤهلة دون عد مزدوج.",
          "en": "Evaluate eligible taxable profit sources without double counting."
        },
        {
          "ar": "اعترف فقط بالجزء القابل للاستخدام وأفصح عن المتبقي.",
          "en": "Recognise only utilisable part and disclose remainder."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "خسائر متراكمة مع خطة غير موثوقة",
            "en": "Accumulated losses with unsupported plan"
          },
          "treatment": {
            "ar": "لا يكفي التوقع المتفائل وحده.",
            "en": "Optimism alone is insufficient evidence."
          },
          "ref": "IAS 12:35"
        },
        {
          "item": {
            "ar": "خسائر تنتهي بعد عام وربح كافٍ بعد ثلاثة أعوام",
            "en": "Losses expiring next year and profits only in three years"
          },
          "treatment": {
            "ar": "لا يعترف بسبب عدم توافق التوقيت ما لم يثبت مصدر بديل مؤهل.",
            "en": "No DTA from those profits because timing does not match, absent another eligible source."
          },
          "ref": "IAS 12:36"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "خسائر مرحّلة مع حد اعتراف",
            "en": "Carryforward losses with recognition cap"
          },
          "prompt": {
            "ar": "لمنشأة خسائر ضريبية غير مستخدمة 150,000 ريال تنتهي بعد عامين. هناك فرق خاضع قائم ينعكس قبل الانتهاء بقيمة 40,000 وأرباح ضريبية إضافية مرجحة ومدعومة 50,000 قبل الانتهاء (لا تشمل انعكاس الفرق ولا أثر الخسائر). لا قيود نوعية أخرى ولا فرص تخطيط، المعدل المقرر 20%. لا أصل افتتاحي؛ التزام الفرق الخاضع محسوب أصلًا وليس مطلوب إعادة إثباته. احسب أصل الخسائر المعترف والجزء غير المعترف به.",
            "en": "An entity has unused tax losses SAR 150,000 expiring in two years. An existing taxable difference of 40,000 will reverse before expiry, and additional convincing probable taxable profits of 50,000 before expiry exclude that reversal and loss use. No other use restrictions or planning opportunities; enacted rate 20%. No opening DTA; DTL on the taxable difference was already recognised and is not posted again. Calculate recognised DTA and unrecognised amount."
          },
          "calculation": [
            {
              "math": "40,000 + 50,000 = 90,000"
            },
            {
              "math": "min(150,000, 90,000) = 90,000"
            },
            {
              "math": "90,000 × 20% = 18,000"
            },
            {
              "math": "150,000 − 90,000 = 60,000"
            },
            {
              "math": "60,000 × 20% = 12,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل ضريبة مؤجلة — خسائر",
                "en": "Deferred tax asset — losses"
              },
              "debit": 18000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل ضريبة مؤجلة",
                "en": "Deferred tax income"
              },
              "debit": 0,
              "credit": 18000
            }
          ],
          "ref": "IAS 12:28–29, 34–37, 81(e)"
        }
      ],
      "takeaways": [
        {
          "ar": "الاعتراف ليس مساويًا دائمًا للخسائر مضروبة في المعدل.",
          "en": "Recognition is not always losses multiplied by rate."
        },
        {
          "ar": "لا تجمع الأرباح المتوقعة مع انعكاسات سبق إدراجها فيها.",
          "en": "Do not double count forecast profits and reversals already included."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اختبار الاسترداد يمنع تضخيم أصول لا يمكن استخدامها.",
          "en": "Recoverability prevents inflating assets that cannot be used."
        },
        "trap": {
          "ar": "الخسائر الحديثة تحتاج دليلًا أقوى من توقع الإدارة.",
          "en": "Recent losses require stronger evidence than management optimism."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الربح المؤهل للاستخدام",
              "en": "Eligible taxable capacity"
            },
            {
              "ar": "الخسائر المستخدمة في القياس",
              "en": "Losses supported for DTA"
            },
            {
              "ar": "الأصل المعترف به",
              "en": "Recognised DTA"
            },
            {
              "ar": "الخسائر غير المدعومة",
              "en": "Unsupported losses"
            },
            {
              "ar": "أثر ضريبي غير معترف به",
              "en": "Unrecognised tax effect"
            }
          ],
          "why": {
            "ar": "الاعتراف 18,000 فقط؛ الأرباح المتوقعة بعد الانتهاء لا تدعم الاستخدام. أفصح عن خسائر 60,000 وتاريخ انتهائها دون إثبات أثر 12,000 في المركز المالي؛ لا تكرر قيد الالتزام القائم.",
            "en": "Recognise 18,000 only; profits after expiry cannot support utilisation. Disclose 60,000 unsupported losses and expiry without recording the 12,000 tax effect; do not duplicate the existing liability."
          }
        }
      ],
      "exam": {
        "ar": "اكتب خسائر مؤهلة وتوقيت انتهاء ومصادر الربح المستقلة والحد الأدنى بينها، ثم مبلغ الأصل والإفصاح.",
        "en": "Show eligible losses, expiry, independent profit sources and the capped amount; then DTA and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias12-oci-equity-revaluation",
      "title": {
        "ar": "الضريبة خارج الربح: OCI والحقوق وإعادة التقييم",
        "en": "Tax outside profit: OCI, equity and revaluation"
      },
      "summary": {
        "ar": "المبدأ هو اتباع مكان البند الأصلي؛ الضريبة المرتبطة ببند OCI أو الحقوق مباشرة تذهب إلى المكان نفسه.",
        "en": "Follow the underlying transaction: tax on an OCI or direct-equity item is recognised in the same location."
      },
      "rules": [
        {
          "title": {
            "ar": "مكان الاعتراف",
            "en": "Location of recognition"
          },
          "detail": {
            "ar": "الأصل هو إثبات الضريبة الجارية والمؤجلة في الربح أو الخسارة إلا إذا تعلقت ببند اعترف به خارج الربح، أو بعملية استحواذ وفق معالجة تجميع الأعمال.",
            "en": "Normally recognise current and deferred tax in profit or loss except tax related to an item recognised outside profit or loss or to business combination accounting."
          },
          "ref": "IAS 12:58, 61A, 66"
        },
        {
          "title": {
            "ar": "إعادة التقييم",
            "en": "Revaluation"
          },
          "detail": {
            "ar": "زيادة القيمة الدفترية دون زيادة الأساس الضريبي عادة تنشئ فرقًا خاضعًا. إذا كانت الزيادة في OCI وفق IAS 16 يتبعها أثر الضريبة المؤجلة في OCI؛ ولا يمنعها عدم نية البيع إذا للاسترداد آثار ضريبية.",
            "en": "A carrying-value increase without tax-base increase generally creates taxable difference. Where IAS 16 increase goes to OCI, related deferred tax follows OCI; lack of sale intent does not remove tax arising from recovery."
          },
          "ref": "IAS 12:20, 51, 61A–62; IAS 16:39–40"
        },
        {
          "title": {
            "ar": "بنود مباشرة في الحقوق",
            "en": "Direct equity items"
          },
          "detail": {
            "ar": "الضريبة على بند اعترف به مباشرة في الحقوق (مثل تكاليف إصدار حقوق مؤهلة والخصم الضريبي المرتبط بها) تذهب مباشرة إلى الحقوق، مع مراعاة شروط الاسترداد.",
            "en": "Tax relating to a direct-equity item (such as eligible equity-issue costs and related tax deductions) is recognised directly in equity, considering recoverability."
          },
          "ref": "IAS 12:61A–62A; IAS 32:35, 37"
        }
      ],
      "flow": [
        {
          "ar": "افصل مصدر الفرق: ربح أو خسارة، OCI، حقوق مباشرة أو استحواذ.",
          "en": "Distinguish P/L, OCI, direct equity or acquisition sources."
        },
        {
          "ar": "احسب الفرق وأثر الضريبة.",
          "en": "Calculate difference and tax effect."
        },
        {
          "ar": "أثبت القيد في المكان المطابق وبيّن الأثر الصافي.",
          "en": "Recognise in the matching location and show net effect."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "زيادة إعادة تقييم غير معكوسة عبر الربح",
            "en": "Revaluation increase not reversing prior P/L loss"
          },
          "treatment": {
            "ar": "زيادة OCI والضريبة المرتبطة بها في OCI.",
            "en": "OCI increase and related tax in OCI."
          },
          "ref": "IAS 16:39; IAS 12:61A"
        },
        {
          "item": {
            "ar": "تكلفة إصدار حقوق ذات خصم ضريبي",
            "en": "Equity issue cost with tax deduction"
          },
          "treatment": {
            "ar": "أثر الضريبة المرتبط يثبت مباشرة في الحقوق.",
            "en": "Related tax recognised directly in equity."
          },
          "ref": "IAS 12:61A–62A"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إعادة تقييم أصل دون تعديل الأساس",
            "en": "Asset revaluation without tax-base change"
          },
          "prompt": {
            "ar": "آلة CA وTB قبل إعادة التقييم 200,000 ريال لكل منهما. زادت القيمة العادلة إلى 260,000 وفق IAS 16 ولا خسارة إعادة تقييم سابقة؛ الأساس الضريبي يبقى 200,000، المعدل المقرر عند الاسترداد 20%، لا رصيد مؤجل سابق. سجل إعادة التقييم والضريبة، واحسب صافي OCI.",
            "en": "Machine CA and TB both SAR 200,000 before IAS 16 revaluation. Fair value increases to 260,000 and no prior revaluation decrease exists; TB remains 200,000, enacted recovery rate 20%, no opening deferred tax. Record revaluation and tax, calculate net OCI."
          },
          "calculation": [
            {
              "math": "260,000 − 200,000 = 60,000"
            },
            {
              "math": "(260,000 − 200,000) × 20% = 12,000"
            },
            {
              "math": "60,000 − 12,000 = 48,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "الأصل",
                "en": "PPE"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "OCI — فائض إعادة التقييم",
                "en": "OCI — revaluation surplus"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "OCI — ضريبة إعادة التقييم",
                "en": "OCI — revaluation tax"
              },
              "debit": 12000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام ضريبة مؤجلة",
                "en": "Deferred tax liability"
              },
              "debit": 0,
              "credit": 12000
            }
          ],
          "ref": "IAS 12:20, 51, 61A–62; IAS 16:39"
        },
        {
          "title": {
            "ar": "خصم ضريبي لتكاليف إصدار أسهم",
            "en": "Tax deduction on equity-issue costs"
          },
          "prompt": {
            "ar": "تكاليف إصدار أسهم ناجح مؤهلة للإثبات المباشر في الحقوق 10,000 ريال دفعت نقدًا. القانون المفترض يسمح بخصمها في الوعاء الحالي، وهناك التزام ضريبة جارية قائم كافٍ لامتصاص الوفرة؛ معدل 20%. سجل التكلفة والضريبة المرتبطة فقط، دون قيد الإصدار ذاته.",
            "en": "Eligible successful equity-issue costs SAR 10,000 paid in cash and directly recognised in equity. Assumed tax law deducts them in current taxable profit; adequate existing current tax liability absorbs the saving. Rate 20%. Record costs and related tax only, not the share issue itself."
          },
          "calculation": [
            {
              "math": "10,000 × 20% = 2,000"
            },
            {
              "math": "10,000 − 2,000 = 8,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "حقوق ملكية — تكاليف إصدار",
                "en": "Equity — issue costs"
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
            },
            {
              "account": {
                "ar": "التزام ضريبة جارية — تخفيض",
                "en": "Current tax liability — reduction"
              },
              "debit": 2000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية — وفر ضريبي",
                "en": "Equity — tax benefit"
              },
              "debit": 0,
              "credit": 2000
            }
          ],
          "ref": "IAS 12:61A–62A; IAS 32:35, 37"
        }
      ],
      "takeaways": [
        {
          "ar": "افصل إجمالي OCI والضريبة وصافي OCI بحسب طريقة العرض.",
          "en": "Distinguish gross OCI, tax and net OCI according to presentation method."
        },
        {
          "ar": "الضريبة الجارية أيضًا قد تتعلق ببند خارج الربح.",
          "en": "Current tax, too, may follow an item outside profit or loss."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اتباع المصدر يحافظ على اتساق أثر المعاملة مع الضريبة.",
          "en": "Following the underlying item preserves consistent presentation of the transaction and tax."
        },
        "trap": {
          "ar": "لا تحمل كل الضريبة على الربح أو الخسارة؛ اسأل أين كان البند الأصلي.",
          "en": "Do not send all tax to P/L; locate the underlying item first."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "زيادة إعادة التقييم",
              "en": "Revaluation increase"
            },
            {
              "ar": "الفرق الخاضع والضريبة",
              "en": "Taxable difference and DTL"
            },
            {
              "ar": "صافي زيادة OCI",
              "en": "Net OCI increase"
            }
          ],
          "why": {
            "ar": "الضريبة 12,000 تتبع الزيادة في OCI، وليس مصروفًا في الربح أو الخسارة. المركز المالي يظهر الأصل 260,000 والالتزام المؤجل 12,000؛ صافي الأثر في الحقوق 48,000.",
            "en": "Tax of 12,000 follows the OCI increase, not P/L expense. Financial position shows PPE 260,000 and DTL 12,000; net equity increase 48,000."
          }
        },
        {
          "steps": [
            {
              "ar": "الوفرة الجارية",
              "en": "Current tax saving"
            },
            {
              "ar": "صافي خصم الحقوق",
              "en": "Net equity deduction"
            }
          ],
          "why": {
            "ar": "أثر الضريبة الجارية 2,000 يعود إلى الحقوق لأن تكاليف الإصدار نفسها خارج الربح. لا فرق مؤقت من التكلفة في الوقائع المعطاة لأنها خصمت حاليًا.",
            "en": "Current-tax benefit of 2,000 follows equity because the issue cost is outside profit or loss. No temporary difference arises on the stated facts because the cost is deductible now."
          }
        }
      ],
      "exam": {
        "ar": "حدد نوع الضريبة ومكان البند ثم اعرض إجمالي الأثر والأثر الضريبي والصافي.",
        "en": "Identify type of tax and location of underlying item; show gross, tax and net."
      }
    }
  },
  {
    "sheet": {
      "id": "ias12-initial-recognition",
      "title": {
        "ar": "استثناءات الاعتراف الأولي: الإيجار والشهرة",
        "en": "Initial recognition exceptions: leases and goodwill"
      },
      "summary": {
        "ar": "استثناء الاعتراف الأولي ليس قاعدة مطلقة: لا ينطبق على معاملة تولد فروقًا خاضعة وقابلة للخصم متساوية مثل بعض الإيجارات ومخصصات الإزالة.",
        "en": "The initial recognition exemption is not blanket: it does not apply to transactions producing equal taxable and deductible temporary differences, such as certain leases and decommissioning provisions."
      },
      "rules": [
        {
          "title": {
            "ar": "استثناء غير تجميع الأعمال",
            "en": "Non-business-combination exemption"
          },
          "detail": {
            "ar": "لا يثبت المؤجل عن اعتراف أولي بأصل/التزام إذا كانت المعاملة ليست تجميع أعمال، ولم تؤثر على الربح المحاسبي ولا الضريبي وقتها، ولم تنشئ فروقًا خاضعة وقابلة للخصم متساوية. يجب اجتماع الشروط، ويُتبع الحكم الخاص بالفروق المستثناة لاحقًا.",
            "en": "The exemption applies to initial recognition of an asset/liability where the transaction is not a business combination, affects neither accounting nor taxable profit at the time, and does not create equal taxable and deductible temporary differences. All conditions are required; follow the specific treatment of exempt differences subsequently."
          },
          "ref": "IAS 12:15(b), 22(c), 24"
        },
        {
          "title": {
            "ar": "الإيجارات ومخصصات الإزالة",
            "en": "Leases and decommissioning obligations"
          },
          "detail": {
            "ar": "إذا نشأ من معاملة واحدة فرق مؤقت خاضع للضريبة وفرق قابل للخصم متساويان عند الاعتراف الأولي، فلا ينطبق الاستثناء؛ اعترف بكامل الالتزام الضريبي المؤجل عن الفرق الخاضع، وبالأصل المؤجل فقط إلى مدى احتمال توفر أرباح خاضعة للضريبة قابلة للاستخدام. حدد الأساس الضريبي وفق القانون لأن خصومات الإيجار والإزالة تختلف بين الدول.",
            "en": "If one transaction produces equal taxable and deductible differences initially, the exemption does not apply; recognise the DTL for the taxable temporary difference in full and the DTA only to the extent probable qualifying taxable profit is available. Determine tax bases from law because lease and decommissioning deductions vary between jurisdictions."
          },
          "ref": "IAS 12:15, 22A, 24; IFRS 16; IAS 37"
        },
        {
          "title": {
            "ar": "الشهرة الأولية",
            "en": "Initial goodwill"
          },
          "detail": {
            "ar": "لا يعترف بالتزام ضريبة مؤجلة ناشئ عن الاعتراف الأولي بالشهرة. لا تعمم استثناء الشهرة على فروق الأصول والالتزامات القابلة للتحديد في الاستحواذ؛ هذه تدخل عادة حساب صافي الأصول والشهرة.",
            "en": "Do not recognise a DTL arising on initial recognition of goodwill. Do not extend the goodwill exception to identifiable assets and liabilities acquired in a combination; their deferred tax normally affects net assets and goodwill."
          },
          "ref": "IAS 12:15(a), 19, 21–21B, 66"
        },
        {
          "title": {
            "ar": "استثناءات خاصة خارج المثال",
            "en": "Other specific exceptions"
          },
          "detail": {
            "ar": "افصل قواعد الاستثمارات في الشركات التابعة والزميلة والترتيبات المشتركة لأن لها اختبارات اعتراف خاصة؛ لا تعامل كل فرق ناشئ من الاستثمار كاستثناء آلي.",
            "en": "Treat investment-related differences separately because subsidiaries, associates and joint arrangements have specific recognition tests; not every investment difference is automatically exempt."
          },
          "ref": "IAS 12:38–45"
        }
      ],
      "flow": [
        {
          "ar": "حدد هل الاعتراف الأولي في تجميع أعمال أو شهرة أم معاملة أخرى.",
          "en": "Identify initial recognition as a combination, goodwill or other transaction."
        },
        {
          "ar": "افحص أثر الربح المحاسبي والضريبي وتساوي الفرقين.",
          "en": "Check effect on accounting/taxable profit and equality of differences."
        },
        {
          "ar": "طبّق الاستثناء المحدد إن تحقق وإلا اعترف بالالتزام والأصل القابل للاسترداد.",
          "en": "Apply the specified exemption if satisfied; otherwise recognise liability and recoverable asset."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "أصل غير مؤهل للخصم في شراء مستقل",
            "en": "Non-deductible asset in stand-alone purchase"
          },
          "treatment": {
            "ar": "قد يحقق الاستثناء إذا لم يؤثر الشراء على الربحين ولم ينشئ فروقًا متساوية.",
            "en": "May satisfy exemption if transaction affects neither profit and creates no equal differences."
          },
          "ref": "IAS 12:15(b), 22(c)"
        },
        {
          "item": {
            "ar": "إيجار يولد فرقين متساويين",
            "en": "Lease generating equal differences"
          },
          "treatment": {
            "ar": "لا ينطبق استثناء الاعتراف الأولي؛ قيّم الأصل والالتزام المؤجلين.",
            "en": "Initial recognition exemption does not apply; assess DTA and DTL."
          },
          "ref": "IAS 12:22A"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إيجار وتطبيق الاستثناء في حالات مستقلة",
            "en": "Lease and exemptions in independent scenarios"
          },
          "prompt": {
            "ar": "(أ) في تاريخ بدء إيجار، ROU 120,000 ريال والتزام إيجار 120,000. قانون مفترض ينسب الخصومات الضريبية المستقبلة إلى سداد الالتزام، والـTB لكليهما صفر، ولا ربح محاسبي أو ضريبي في البدء. معدل 20%، وتتوافر أرباح ضريبية مرجحة كافية. (ب) شراء مستقل نقدًا لأصل CA 70,000 وTB صفر، المنافع خاضعة ولا خصم ضريبي، ليس تجميع أعمال ولا يؤثر على أي من الربحين عند البداية، ولا ينشئ فرقًا قابلًا للخصم مقابلًا. (ج) شهرة أولية في استحواذ CA 50,000 وTB صفر غير قابلة للخصم. افترض المعدل 20% للحالات الثلاث. سجل (أ) فقط بما فيه القيد المؤجل، وبيّن لماذا لا يثبت مؤجل في (ب) و(ج) عند البداية.",
            "en": "(A) At lease commencement, ROU asset and lease liability are SAR 120,000 each. Assumed tax law attributes future deductions to liability settlement; both TBs are nil and inception affects neither accounting nor taxable profit. Rate 20%, sufficient probable taxable profit. (B) Separate cash purchase of asset CA 70,000, TB nil, benefits taxable but no tax deductions, not a business combination, affects neither profit on inception and creates no equal deductible difference. (C) Initial acquired goodwill CA 50,000, TB nil, non-deductible. Assume 20% in all scenarios. Record A including deferred tax only, and explain why no deferred tax is recognised on initial recognition in B and C."
          },
          "calculation": [
            {
              "math": "120,000 − 0 = 120,000"
            },
            {
              "math": "120,000 − 0 = 120,000"
            },
            {
              "math": "120,000 × 20% = 24,000 each"
            },
            {
              "math": "70,000 × 20% = 14,000 not recognised"
            },
            {
              "math": "50,000 × 20% = 10,000 not recognised"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أ: أصل حق الاستخدام",
                "en": "A: Right-of-use asset"
              },
              "debit": 120000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أ: التزام الإيجار",
                "en": "A: Lease liability"
              },
              "debit": 0,
              "credit": 120000
            },
            {
              "account": {
                "ar": "أ: أصل ضريبة مؤجلة",
                "en": "A: Deferred tax asset"
              },
              "debit": 24000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أ: التزام ضريبة مؤجلة",
                "en": "A: Deferred tax liability"
              },
              "debit": 0,
              "credit": 24000
            }
          ],
          "ref": "IAS 12:15(a)–(b), 22–22A, 24; IFRS 16:22"
        }
      ],
      "takeaways": [
        {
          "ar": "عدّل منطقك من الاستثناء القديم: التساوي في المعاملة يمنع الإعفاء.",
          "en": "Update old exemption reasoning: equal temporary differences prevent exemption."
        },
        {
          "ar": "لا تفترض أن الأساس الضريبي للإيجار صفر دائمًا؛ الوقائع المحلية تحكمه.",
          "en": "Do not assume lease tax bases are always nil; local facts determine them."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الفصل الصحيح يمنع حذف أرصدة مؤجلة لازمة لمجرد عدم وجود مصروف ابتدائي.",
          "en": "Correct separation prevents omitting required deferred balances solely because there is no initial expense."
        },
        "trap": {
          "ar": "لا تعترف بالتزام إضافي على الشهرة الأولية فتضخم حسبة الشهرة دائريًا.",
          "en": "Do not recognise a DTL on initial goodwill and create circular goodwill inflation."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "أ: فرق الأصل الخاضع",
              "en": "A: taxable asset difference"
            },
            {
              "ar": "أ: فرق الالتزام القابل للخصم",
              "en": "A: deductible liability difference"
            },
            {
              "ar": "أ: التزام وأصل مؤجلان متساويان",
              "en": "A: equal DTL and DTA"
            },
            {
              "ar": "ب: فرق خاضع مستثنى",
              "en": "B: exempt taxable difference"
            },
            {
              "ar": "ج: الشهرة — فرق مستثنى",
              "en": "C: goodwill exemption"
            }
          ],
          "why": {
            "ar": "أ: تساوي الفرقين يستبعد الإعفاء، والأرباح المرجحة تدعم أصل 24,000؛ يثبت الأصل والالتزام دون أثر صافٍ أولي ولا تفترض مقاصة العرض. ب: تتوافر كل شروط الاستثناء الضيق، فلا يثبت مبلغ 14,000 عند البداية. ج: لا يثبت مبلغ 10,000 من الاعتراف الأولي بالشهرة نفسها، لكن الأصول القابلة للتحديد في الاستحواذ تخضع لتحليل مستقل.",
            "en": "A: equal differences remove exemption, and probable profit supports DTA 24,000; recognise gross DTA and DTL without initial net expense or assumed presentation offset. B: every narrow exemption condition is met; do not recognise 14,000 initially. C: no initial DTL of 10,000 from goodwill itself; identifiable acquired assets require separate analysis."
          }
        }
      ],
      "exam": {
        "ar": "اقرأ الشروط الثلاثة للاستثناء غير التجميع، اختبر الفرقين، ثم طبق شرط استرداد الأصل فقط عند الاعتراف.",
        "en": "Read all three non-combination exemption conditions, test both differences, then apply DTA recoverability upon recognition."
      }
    }
  },
  {
    "sheet": {
      "id": "ias12-group-investments",
      "title": {
        "ar": "الاستحواذ والتجميع وفروق الاستثمارات",
        "en": "Acquisitions, consolidation and investment differences"
      },
      "summary": {
        "ar": "في التجميع، قارن قيم الأصول المعترف بها في المجموعة مع أساسها الضريبي، واعرض أثر المؤجل على صافي الأصول والشهرة ثم الحركة اللاحقة.",
        "en": "In consolidation compare group-recognised carrying values with tax bases; show deferred tax in acquisition net assets and goodwill, then subsequent movements."
      },
      "rules": [
        {
          "title": {
            "ar": "القيمة العادلة في الاستحواذ",
            "en": "Acquisition fair values"
          },
          "detail": {
            "ar": "عندما يرفع IFRS 3 القيمة الدفترية لأصل قابل للتحديد دون رفع أساسه الضريبي، ينشأ عادة التزام مؤجل يخفّض صافي الأصول القابلة للتحديد ويزيد الشهرة، أو يؤثر على مكسب الشراء بأقل من القيمة.",
            "en": "If IFRS 3 increases identifiable asset carrying value without a corresponding tax-base increase, DTL generally reduces identifiable net assets and increases goodwill or affects bargain purchase gain."
          },
          "ref": "IAS 12:19, 66; IFRS 3:24–25, 32"
        },
        {
          "title": {
            "ar": "حركة الانعكاس بعد الاستحواذ",
            "en": "Post-acquisition reversal"
          },
          "detail": {
            "ar": "عند إهلاك فرق القيمة العادلة في الربح أو الخسارة ينخفض الفرق الخاضع؛ تذهب حركة الالتزام المؤجل إلى الربح أو الخسارة ما لم تتعلق الحركات ببند خارج الربح. فرق المجموعة لا يعدل الدفاتر القانونية للتابعة تلقائيًا.",
            "en": "As the fair-value uplift depreciates through profit or loss, taxable difference decreases; deferred-tax liability movement follows P/L unless related to an outside-P/L item. A consolidation adjustment does not automatically change subsidiary legal ledgers."
          },
          "ref": "IAS 12:58, 66; IFRS 3:18"
        },
        {
          "title": {
            "ar": "فروق الاستثمار الخاضعة",
            "en": "Taxable investment differences"
          },
          "detail": {
            "ar": "لفروق استثمار تابعة أو فرع أو زميلة أو مصالح ترتيبات مشتركة، يعترف بالتزام مؤجل إلا إذا تمكن المستثمر من التحكم في توقيت الانعكاس وكان مرجحًا ألا ينعكس الفرق في المستقبل المنظور؛ الشرطان معًا.",
            "en": "For taxable differences associated with subsidiaries, branches, associates or interests in joint arrangements, recognise DTL unless the investor can control timing of reversal and it is probable the difference will not reverse in the foreseeable future; both conditions are required."
          },
          "ref": "IAS 12:38–43"
        },
        {
          "title": {
            "ar": "فروق الاستثمار القابلة للخصم",
            "en": "Deductible investment differences"
          },
          "detail": {
            "ar": "يعترف بالأصل المؤجل عن الفروق القابلة للخصم المتعلقة بهذه الاستثمارات فقط إذا كان الانعكاس مرجحًا في المستقبل المنظور وتوجد أرباح ضريبية تسمح باستعمال الفرق.",
            "en": "Recognise DTA for deductible investment-related differences only if reversal is probable in foreseeable future and taxable profit is available for use."
          },
          "ref": "IAS 12:44–45"
        }
      ],
      "flow": [
        {
          "ar": "فرّق بين فرق أصل محدد في التجميع وفرق الاستثمار نفسه.",
          "en": "Distinguish an underlying identifiable asset difference from the investment-level difference."
        },
        {
          "ar": "احسب المؤجل في تاريخ الاستحواذ ضمن صافي الأصول ثم الشهرة.",
          "en": "Calculate acquisition deferred tax within net assets, then goodwill."
        },
        {
          "ar": "احسب حركة الانعكاس بعد الاستحواذ واختبر استثناء الاستثمار بشكل منفصل.",
          "en": "Calculate subsequent reversal and test investment exception separately."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "رفع قيمة أصل عند الاستحواذ مع TB ثابت",
            "en": "Acquisition uplift with unchanged TB"
          },
          "treatment": {
            "ar": "التزام مؤجل في صافي الأصول والشهرة.",
            "en": "DTL affects net assets and goodwill."
          },
          "ref": "IAS 12:19, 66"
        },
        {
          "item": {
            "ar": "أرباح تابعة لن توزع مستقبلاً منظورًا والأم تتحكم",
            "en": "Subsidiary undistributed profits, timing controlled by parent"
          },
          "treatment": {
            "ar": "اختبر الشرطين؛ قد ينطبق استثناء فرق الاستثمار لكن ليس فرق الأصول الأساسية.",
            "en": "Test both requirements; investment exception may apply but not underlying asset differences."
          },
          "ref": "IAS 12:39"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "رفع القيمة العادلة وأثر الشهرة والحركة",
            "en": "Fair-value uplift, goodwill and subsequent movement"
          },
          "prompt": {
            "ar": "اشترت الأم 100% من التابعة بمقابل نقدي 800,000 ريال. صافي الأصول القابلة للتحديد قبل تعديلات المجموعة 600,000، بما فيه آلة CA وTB متساويان قبل الاستحواذ؛ فرق رفع القيمة العادلة 100,000، الأساس الضريبي لا يتغير. لا فروق أخرى ولا DTA، معدل 20%. العمر المتبقي للآلة 5 سنوات، إهلاك مستقيم ولا قيمة متبقية للرفع. سجل ورقة تسوية استحواذ مجمعة مبسطة (بديل حسبة الاستثمار؛ لا تكرر قيد شراء سجلته الأم) وحركة نهاية عام كامل في المجموعة فقط.",
            "en": "Parent buys 100% of a subsidiary for SAR 800,000 cash. Identifiable net assets before group adjustments are 600,000, including a machine with equal pre-acquisition CA and TB. Fair-value uplift is 100,000, tax base unchanged. No other differences or DTA; rate 20%. Remaining life five years, straight-line, no residual value on uplift. Show a simplified consolidated acquisition worksheet (elimination against parent investment already recorded; do not duplicate purchase payment) and one full year's subsequent group-only movement."
          },
          "calculation": [
            {
              "math": "100,000 × 20% = 20,000"
            },
            {
              "math": "600,000 + 100,000 − 20,000 = 680,000"
            },
            {
              "math": "800,000 − 680,000 = 120,000"
            },
            {
              "math": "100,000 ÷ 5 = 20,000"
            },
            {
              "math": "(100,000 − 20,000) × 20% = 16,000"
            },
            {
              "math": "20,000 − 16,000 = 4,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "تسوية تجميع: صافي حقوق التابعة قبل الرفع",
                "en": "Consolidation: subsidiary net equity before uplift"
              },
              "debit": 600000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تسوية تجميع: رفع قيمة الآلة",
                "en": "Consolidation: Machine FV uplift"
              },
              "debit": 100000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تسوية تجميع: شهرة",
                "en": "Consolidation: goodwill"
              },
              "debit": 120000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تسوية تجميع: التزام مؤجل",
                "en": "Consolidation: DTL"
              },
              "debit": 0,
              "credit": 20000
            },
            {
              "account": {
                "ar": "تسوية تجميع: إلغاء استثمار الأم",
                "en": "Consolidation: eliminate parent investment"
              },
              "debit": 0,
              "credit": 800000
            },
            {
              "account": {
                "ar": "تسوية تجميع: إهلاك إضافي",
                "en": "Consolidation: extra depreciation expense"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تسوية تجميع: مجمع الإهلاك",
                "en": "Consolidation: accumulated depreciation"
              },
              "debit": 0,
              "credit": 20000
            },
            {
              "account": {
                "ar": "تسوية تجميع: انخفاض الالتزام المؤجل",
                "en": "Consolidation: DTL release"
              },
              "debit": 4000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تسوية تجميع: دخل ضريبة مؤجلة",
                "en": "Consolidation: deferred tax income"
              },
              "debit": 0,
              "credit": 4000
            }
          ],
          "ref": "IAS 12:19, 58, 66; IFRS 3:24–25, 32"
        },
        {
          "title": {
            "ar": "فرق الاستثمار واختبار الاستثناء",
            "en": "Investment difference and exception tests"
          },
          "prompt": {
            "ar": "منشأة تستثمر في تابعة، فرق خاضع متعلق بالاستثمار 200,000 ريال، والأم تتحكم بتوقيت التوزيع ومن المرجح ألا يعكس الفرق في المستقبل المنظور؛ معدل 20%. وفي حالة مستقلة فرق قابل للخصم 50,000 في حصة استثمارية من المتوقع انعكاسه في المستقبل المنظور، لكن لا أرباح ضريبية مؤهلة ولا فروق خاضعة مؤهلة ولا فرص تخطيط مرجحة. نفس المعدل. حلل الاعتراف فقط، دون تغيير أسس قياس الاستثمارات.",
            "en": "An investor in a subsidiary has an investment-level taxable difference SAR 200,000. Parent controls distribution timing and it is probable the difference will not reverse in foreseeable future; tax rate 20%. Independently an investment-related deductible difference of 50,000 is expected to reverse foreseeably, but there are no eligible probable taxable profits, taxable differences or tax-planning opportunities. Same rate. Analyse recognition only, without changing investment measurement bases."
          },
          "calculation": [
            {
              "math": "200,000 × 20% = 40,000 not recognised"
            },
            {
              "math": "50,000 × 20% = 10,000 not recognised"
            }
          ],
          "journals": [],
          "ref": "IAS 12:38–39, 44–45, 81(f)"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تحسب المؤجل مرتين على نفس فرق أصل التجميع.",
          "en": "Do not double count tax on the same underlying group asset difference."
        },
        {
          "ar": "اختبار الاستثمارات يتعلق بفرق الاستثمار نفسه وليس كل فروق الأصول الأساسية.",
          "en": "Investment exemption concerns the investment-level difference, not every underlying asset difference."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المؤجل يغير صافي أصول الاستحواذ، وبالتالي الشهرة والأرباح اللاحقة.",
          "en": "Deferred tax changes acquisition net assets and thus goodwill and later profit."
        },
        "trap": {
          "ar": "لا تستخدم استثناء الشهرة أو الاستثمار لإلغاء الالتزام المؤجل على أصل قابل للتحديد رفع للقيمة العادلة.",
          "en": "Do not use goodwill or investment exemption to remove DTL on an identifiable asset FV uplift."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "التزام مؤجل تاريخ الاستحواذ",
              "en": "Acquisition DTL"
            },
            {
              "ar": "صافي الأصول المعدل",
              "en": "Adjusted net assets"
            },
            {
              "ar": "الشهرة",
              "en": "Goodwill"
            },
            {
              "ar": "الإهلاك الإضافي",
              "en": "Extra group depreciation"
            },
            {
              "ar": "فرق الإقفال والالتزام",
              "en": "Closing difference and DTL"
            },
            {
              "ar": "عكس الالتزام",
              "en": "DTL release"
            }
          ],
          "why": {
            "ar": "الالتزام المؤجل يخفض صافي الأصول في الاستحواذ 20,000 ويزيد الشهرة بالمبلغ نفسه مقارنة بحالة عدم وجود أثر ضريبي. بعد عام، زيادة الإهلاك 20,000 تخفض الفرق المتبقي إلى 80,000 وعكس 4,000 يخفف أثر الإهلاك الصافي إلى 16,000. كلها تسويات تجميع وليست قيودًا جديدة في دفاتر التابعة أو دفعة شراء ثانية.",
            "en": "DTL reduces acquisition net assets by 20,000 and increases goodwill by the same amount versus no tax effect. After one year, extra depreciation of 20,000 lowers remaining difference to 80,000; release of 4,000 reduces net depreciation impact to 16,000. These are consolidation worksheet adjustments, not new subsidiary ledger entries or a second purchase payment."
          }
        },
        {
          "steps": [
            {
              "ar": "الأثر المحتمل للحالة الأولى",
              "en": "Potential tax in first case"
            },
            {
              "ar": "الأثر المحتمل للحالة الثانية",
              "en": "Potential tax in second case"
            }
          ],
          "why": {
            "ar": "الحالة الأولى تحقق التحكم وعدم الانعكاس المرجح، فينطبق استثناء الالتزام، والإفصاح عن الفروق المرتبطة بعدم الإثبات وفق المعيار. الحالة الثانية لا تحقق توافر ربح ضريبي رغم تحقق توقيت الانعكاس، فلا أصل مؤجل. لا قيد في الحالتين؛ هذا لا يعفي فروق الأصول والالتزامات الأساسية في التجميع.",
            "en": "First case meets both control and probable non-reversal conditions, so investment DTL is exempt and related unrecognised differences are disclosed as required. Second fails probable-profit availability despite foreseeable reversal, so no DTA. No journal in either case; underlying consolidation asset/liability differences are not exempted by this conclusion."
          }
        }
      ],
      "exam": {
        "ar": "ابدأ بصافي الأصول قبل الضريبة، ثم DTL، صافي الأصول والشهرة. افصل الحركة بعد الاستحواذ واختبارات الاستثمار.",
        "en": "Start with pre-tax net assets, DTL, adjusted net assets and goodwill. Separate subsequent movement and investment tests."
      }
    }
  },
  {
    "sheet": {
      "id": "ias12-offset-disclosure",
      "title": {
        "ar": "العرض والمقاصة والإفصاح",
        "en": "Presentation, offsetting and disclosure"
      },
      "summary": {
        "ar": "افصل الجارية والمؤجلة. عرض صافي الأصول والالتزامات الضريبية له شروط قانونية وضريبية محددة وليس مجرد عملية طرح.",
        "en": "Separate current and deferred tax. Net tax asset/liability presentation requires specified legal and tax conditions, not mere subtraction."
      },
      "rules": [
        {
          "title": {
            "ar": "مقاصة الضريبة الجارية",
            "en": "Current-tax offset"
          },
          "detail": {
            "ar": "يقاص أصل والتزام الضريبة الجارية إذا وجد حق نافذ قانونًا في المقاصة ونية تسوية صافية أو تحقيق الأصل وتسوية الالتزام في آن واحد.",
            "en": "Offset current tax assets and liabilities only with a legally enforceable right of offset and intention of net settlement or simultaneous realisation and settlement."
          },
          "ref": "IAS 12:71–73"
        },
        {
          "title": {
            "ar": "مقاصة المؤجلة",
            "en": "Deferred-tax offset"
          },
          "detail": {
            "ar": "يقاص أصل والتزام مؤجل إذا وجد حق قانوني نافذ لمقاصة الجارية، وكان المؤجل متعلقًا بضريبة الدخل لدى السلطة نفسها وعلى المكلف نفسه، أو مكلفين مختلفين ينوون تسوية الجارية صافيًا أو بصورة متزامنة في كل فترة مستقبلية يُتوقع فيها تسوية أو استرداد مبالغ مؤجلة جوهرية.",
            "en": "Offset DTA and DTL when legally enforceable current-tax offset rights exist and deferred taxes are levied by the same authority on the same taxable entity, or different entities intending net/simultaneous current tax settlement in each future period with significant deferred recoveries or settlements."
          },
          "ref": "IAS 12:74–76"
        },
        {
          "title": {
            "ar": "عرض غير متداول والإفصاحات",
            "en": "Non-current presentation and disclosures"
          },
          "detail": {
            "ar": "اعرض الأرصدة المؤجلة غير متداولة إذا ميزت القوائم بين متداول وغير متداول وفق متطلبات العرض. افصح عن المكونات الرئيسية لمصروف الضريبة، تسوية الضريبة إلى الربح المحاسبي، الضريبة المتعلقة بالحقوق وOCI، والفروق والخسائر غير المعترف بها وفق الشروط.",
            "en": "Deferred balances are non-current when current/non-current presentation is used. Disclose major components of tax expense, tax-to-accounting-profit reconciliation, tax related to equity/OCI, and specified unrecognised differences and losses."
          },
          "ref": "IAS 12:79–82; IFRS 18:98"
        },
        {
          "title": {
            "ar": "تسوية المعدل الفعلي",
            "en": "Effective tax reconciliation"
          },
          "detail": {
            "ar": "يمكن توضيح العلاقة بين مصروف الضريبة والربح قبل الضريبة بالطريقة العددية بين المصروف والربح مضروبًا في المعدل المنطبق، أو تسوية المعدل الفعلي والمطبق؛ وضّح أساس اختيار المعدل.",
            "en": "Explain relation between tax expense and pre-tax profit via a numerical reconciliation of expense to profit times applicable rate or reconciliation of effective and applicable rates; explain the rate basis."
          },
          "ref": "IAS 12:81(c), 84–86"
        }
      ],
      "flow": [
        {
          "ar": "حدد هل الرصيد جاري أم مؤجل.",
          "en": "Identify current versus deferred balances."
        },
        {
          "ar": "اختبر حق المقاصة والسلطة والمكلف والنية المطلوبة.",
          "en": "Test legal right, authority, taxable entity and required intent."
        },
        {
          "ar": "أعد تسوية المصروف والمعدل والإفصاح دون قيد محاسبي للعرض المجرد.",
          "en": "Reconcile expense, rate and disclosures without a journal solely for presentation."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "DTA وDTL لسلطتين مختلفتين",
            "en": "DTA and DTL for different authorities"
          },
          "treatment": {
            "ar": "لا مقاصة حتى مع وجود صافي حسابي.",
            "en": "No offset even with arithmetic net amount."
          },
          "ref": "IAS 12:74"
        },
        {
          "item": {
            "ar": "DTA وDTL لنفس المكلف والسلطة مع حق نافذ لمقاصة الجارية",
            "en": "Same taxpayer and authority with current offset right"
          },
          "treatment": {
            "ar": "مقاصة المؤجلة عند تحقق الشروط؛ مجرد العرض ليس إلغاء اعتراف.",
            "en": "Deferred offset if criteria met; presentation is not derecognition."
          },
          "ref": "IAS 12:74–75"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "عرض الأرصدة وتسوية المعدل",
            "en": "Balance presentation and effective-rate reconciliation"
          },
          "prompt": {
            "ar": "مكلف واحد له أصل ضريبة مؤجلة 9,000 والتزام مؤجل 14,000 ريال تجاه السلطة نفسها وله حق قانوني نافذ لمقاصة ضريبته الجارية. وله أصل ضريبة جارية 3,000 والتزام جاري 11,000 عند السلطة نفسها، وينوي تسويتهما صافيًا. في القائمة السنوية ربح محاسبي 200,000 ومصروف ضريبة كلي في الربح 42,000؛ المعدل المطبق 20%، والفرق الوحيد في التسوية مصروفات دائمة غير قابلة للخصم 10,000. كل الأرصدة مثبتة أصلًا. اعرض الصافي والمعدل والتسوية دون قيد جديد.",
            "en": "One taxpayer has SAR 9,000 DTA and 14,000 DTL levied by the same authority, with legally enforceable current-tax set-off rights. It also has current tax asset 3,000 and current tax liability 11,000 there and intends net settlement. Annual PBT is 200,000 and total tax expense in P/L 42,000; applicable rate 20% and the only reconciliation item is permanently disallowed expenses of 10,000. All balances are already recorded. Show net presentation and rate reconciliation without a new journal."
          },
          "calculation": [
            {
              "math": "14,000 − 9,000 = 5,000"
            },
            {
              "math": "11,000 − 3,000 = 8,000"
            },
            {
              "math": "200,000 × 20% = 40,000"
            },
            {
              "math": "10,000 × 20% = 2,000"
            },
            {
              "math": "40,000 + 2,000 = 42,000"
            },
            {
              "math": "42,000 ÷ 200,000 × 100% = 21%"
            }
          ],
          "journals": [],
          "ref": "IAS 12:71–76, 81(c), 84–86"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تقاص الجاري مع المؤجل.",
          "en": "Do not combine current and deferred tax balances."
        },
        {
          "ar": "الإفصاح عن خسائر غير معترف بها لا يعني إثباتها أصلًا.",
          "en": "Disclosing unrecognised losses does not mean recognising a DTA."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المقاصة الصحيحة والتسوية تظهران الالتزامات والمصادر التي تفسر معدل الضريبة الفعلي.",
          "en": "Correct offsetting and reconciliation show exposures and sources of the effective rate."
        },
        "trap": {
          "ar": "وجود رصيدي أصل والتزام في الشركة الواحدة لا يكفي إذا اختلفت السلطة أو لم يوجد حق قانوني.",
          "en": "Having both asset and liability in the same company is insufficient if authority differs or enforceable right is absent."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي الالتزام المؤجل",
              "en": "Net DTL"
            },
            {
              "ar": "صافي الالتزام الجاري",
              "en": "Net current tax liability"
            },
            {
              "ar": "الضريبة المتوقعة نظريًا",
              "en": "Expected tax at applicable rate"
            },
            {
              "ar": "فرق المصروف غير المخصوم",
              "en": "Tax effect of disallowed expense"
            },
            {
              "ar": "تسوية المصروف",
              "en": "Expense reconciliation"
            },
            {
              "ar": "المعدل الفعلي",
              "en": "Effective tax rate"
            }
          ],
          "why": {
            "ar": "شروط المقاصة للجارية والمؤجلة مستوفاة كل بحسب قاعدته. يعرض جاري 8,000 ومؤجل 5,000 منفصلين، وليس التزامًا واحدًا 13,000. المصروف الكلي 42,000 والمعدل الفعلي 21%، و2,000 فرق دائم لا ينشئ مؤجل. لا قيد إضافي لأرصدة مثبتة؛ هذه تسوية عرض وإفصاح.",
            "en": "Current and deferred offset criteria are each met. Present current 8,000 and deferred 5,000 separately, not a single tax liability of 13,000. Total expense 42,000 and effective rate 21%; 2,000 permanent tax effect does not generate deferred tax. No additional entry for already recognised balances; this is presentation/reconciliation only."
          }
        }
      ],
      "exam": {
        "ar": "ابدأ باختبارات المقاصة ثم اعرض الجاري والمؤجل مستقلين، وأظهر المعدل المتوقع والفرق الدائم والمعدل الفعلي.",
        "en": "Start with offset criteria; show current and deferred separately, then expected rate, permanent item and effective rate."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
