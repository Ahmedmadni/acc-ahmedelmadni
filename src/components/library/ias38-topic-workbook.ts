import type { IfrsTopic } from "./ifrs-topic-workbooks";
/** Original bilingual study cases for ACCA DipIFR B5. */
export const ias38Topics = [
  {
    "sheet": {
      "id": "ias38-definition-recognition",
      "title": {
        "ar": "التعريف وشروط الاعتراف",
        "en": "Definition and recognition"
      },
      "summary": {
        "ar": "الأصل غير الملموس أصل غير نقدي قابل للتحديد بلا جوهر مادي؛ يلزم السيطرة والمنافع والتكلفة الموثوقة.",
        "en": "An intangible is an identifiable non-monetary asset without physical substance; control, benefits and reliable cost are required."
      },
      "rules": [
        {
          "title": {
            "ar": "قابلية التحديد",
            "en": "Identifiability"
          },
          "detail": {
            "ar": "إمكان الفصل أو وجود حق تعاقدي/قانوني، ولو تعذر نقل الحق منفردًا.",
            "en": "Separable or arising from contractual/legal rights, even if not separately transferable."
          },
          "ref": "IAS 38:8, 12"
        },
        {
          "title": {
            "ar": "السيطرة والمنافع",
            "en": "Control and benefits"
          },
          "detail": {
            "ar": "القدرة على الحصول على المنافع وتقييد الغير؛ المنافع قد تكون الإيراد أو التوفير. مهارات الموظفين لا تحقق السيطرة عادة.",
            "en": "Power to obtain benefits and restrict others; benefits may be revenue or savings. Staff skills usually lack sufficient control."
          },
          "ref": "IAS 38:13–17"
        },
        {
          "title": {
            "ar": "الاعتراف",
            "en": "Recognition"
          },
          "detail": {
            "ar": "رجحان المنافع وإمكان قياس التكلفة بموثوقية. الشهرة الداخلية محظورة؛ الشهرة المشتراة تخضع IFRS 3.",
            "en": "Probable benefits and reliable cost; internally generated goodwill prohibited, acquired goodwill under IFRS 3."
          },
          "ref": "IAS 38:21–24, 48; IFRS 3"
        }
      ],
      "flow": [
        {
          "ar": "اختبر عدم النقدية وقابلية التحديد.",
          "en": "Test non-monetary nature and identifiability."
        },
        {
          "ar": "أثبت السيطرة والمنافع والتكلفة الموثوقة.",
          "en": "Establish control, benefits and reliable cost."
        },
        {
          "ar": "استبعد الشهرة والعلامات الداخلية، وميّز المصروف.",
          "en": "Exclude internal goodwill and brands; distinguish expense."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "رخصة مشتراة",
            "en": "Purchased licence"
          },
          "treatment": {
            "ar": "قد تحقق السيطرة والتحديد.",
            "en": "May satisfy control and identifiability."
          },
          "ref": "IAS 38:12, 21"
        },
        {
          "item": {
            "ar": "سمعة داخلية",
            "en": "Internal reputation"
          },
          "treatment": {
            "ar": "لا يثبت كشهرة داخلية.",
            "en": "Not recognised as internal goodwill."
          },
          "ref": "IAS 38:48"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ترخيص وتدريب",
            "en": "Licence and training"
          },
          "prompt": {
            "ar": "دفعت منشأة 90,000 ريال لترخيص حصري مؤهل لمدة 5 سنوات، و12,000 لتدريب الموظفين و8,000 لتقييم سمعتها الداخلية؛ نقدًا، دون ضريبة. سجل الاعتراف.",
            "en": "Entity pays SAR 90,000 for qualifying exclusive five-year licence, 12,000 staff training and 8,000 internal reputation valuation; cash, no tax. Record recognition."
          },
          "calculation": [
            {
              "math": "90,000"
            },
            {
              "math": "12,000 + 8,000 = 20,000"
            },
            {
              "math": "90,000 + 20,000 = 110,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "ترخيص",
                "en": "Licence"
              },
              "debit": 90000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف تدريب وتقييم",
                "en": "Training and valuation expense"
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
              "credit": 110000
            }
          ],
          "ref": "IAS 38:12–24, 48, 69"
        }
      ],
      "takeaways": [
        {
          "ar": "التحديد بالحق القانوني لا يلزم أن يكون قابلًا للنقل.",
          "en": "Legal-right identifiability need not imply transferability."
        },
        {
          "ar": "الشروط تشمل السيطرة لا توقع المنفعة فقط.",
          "en": "Control is required, not mere expected benefit."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الأصل غير الملموس أصل غير نقدي قابل للتحديد بلا جوهر مادي؛ يلزم السيطرة والمنافع والتكلفة الموثوقة.",
          "en": "An intangible is an identifiable non-monetary asset without physical substance; control, benefits and reliable cost are required."
        },
        "trap": {
          "ar": "المنفعة وحدها لا تكفي.",
          "en": "Benefits alone do not suffice."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأصل",
              "en": "Asset"
            },
            {
              "ar": "المصروف",
              "en": "Expense"
            },
            {
              "ar": "النقدية",
              "en": "Cash"
            }
          ],
          "why": {
            "ar": "الترخيص حق محدد؛ التدريب والشهرة الداخلية لا يحققان الاعتراف.",
            "en": "The licence is identifiable; training and internal goodwill do not qualify."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias38-acquisition",
      "title": {
        "ar": "الشراء والاستحواذ والمنحة والمبادلة",
        "en": "Purchase, combination, grant and exchange"
      },
      "summary": {
        "ar": "تختلف التكلفة الأولية بحسب مصدر الاقتناء.",
        "en": "Initial cost depends on acquisition route."
      },
      "rules": [
        {
          "title": {
            "ar": "شراء منفصل",
            "en": "Separate purchase"
          },
          "detail": {
            "ar": "سعر الشراء بعد الخصم والضرائب غير المستردة والتكاليف المباشرة اللازمة للإعداد؛ الشرط الاحتمالي مستوفى للشراء المنفصل.",
            "en": "Price net of discounts, non-refundable taxes and direct preparation cost; probability criterion is satisfied for a separate acquisition."
          },
          "ref": "IAS 38:25–32"
        },
        {
          "title": {
            "ar": "تجميع أعمال",
            "en": "Business combination"
          },
          "detail": {
            "ar": "الأصل المحدد، مثل علامة مشتراة، بالقيمة العادلة في الاستحواذ منفصلًا عن الشهرة ولو لم يثبت لدى التابعة؛ العلامة المنشأة داخليًا محظورة.",
            "en": "Identifiable acquired brand at acquisition-date fair value separately from goodwill even if not previously recognised; internally generated brand prohibited."
          },
          "ref": "IAS 38:33–37, 63; IFRS 3:18"
        },
        {
          "title": {
            "ar": "منحة ومبادلة",
            "en": "Grant and exchange"
          },
          "detail": {
            "ar": "المنحة بالقيمة العادلة أو مبلغ اسمي وتكلفة مباشرة وفق IAS20. المبادلة بالقيمة العادلة إلا إذا غابت الطبيعة التجارية أو تعذر قياس القيمتين بموثوقية، حينها القيمة الدفترية للمعطى.",
            "en": "Grant at fair value or nominal amount plus direct cost under IAS 20. Exchange uses fair value unless lacking commercial substance or neither fair value reliably measurable, then carrying amount surrendered."
          },
          "ref": "IAS 38:44–47; IAS 20:23"
        },
        {
          "title": {
            "ar": "الشهرة ومكسب الشراء",
            "en": "Goodwill and bargain purchase"
          },
          "detail": {
            "ar": "تعالج الشهرة المشتراة وفق IFRS 3 لا IAS 38؛ لا تُطفأ وتُختبر ضمن وحدة توليد النقد سنويًا وعند ظهور مؤشر اضمحلال وفق IAS 36. إذا تجاوز صافي الأصول المحددة المقابل ومكونات القياس ذات الصلة، يعاد فحص الاعتراف والقياس أولًا ثم يثبت مكسب الشراء في الربح أو الخسارة.",
            "en": "Acquired goodwill follows IFRS 3 rather than IAS 38; no amortisation, with CGU impairment testing annually and when indicators arise under IAS 36. If identifiable net assets exceed consideration and relevant measurement components, reassess recognition and measurement first, then recognise the bargain purchase gain in profit or loss."
          },
          "ref": "IFRS 3:32–36; IAS 36:80–90"
        }
      ],
      "flow": [
        {
          "ar": "حدد شراءً أو تجميعًا أو منحةً أو مبادلةً.",
          "en": "Identify purchase, combination, grant or exchange."
        },
        {
          "ar": "حدد سعر الشراء أو القيمة العادلة أو الاستثناء.",
          "en": "Determine purchase price, fair value or exception."
        },
        {
          "ar": "أضف المباشر وافصل الشهرة والمصروف والتكلفة.",
          "en": "Add direct costs; distinguish goodwill, expense and cost."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "شراء منفصل",
            "en": "Separate purchase"
          },
          "treatment": {
            "ar": "التكلفة المباشرة.",
            "en": "Direct cost."
          },
          "ref": "IAS 38:27"
        },
        {
          "item": {
            "ar": "استحواذ على علامة",
            "en": "Brand in combination"
          },
          "treatment": {
            "ar": "القيمة العادلة منفصلة عن الشهرة.",
            "en": "Fair value separately from goodwill."
          },
          "ref": "IAS 38:33–37"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "شراء ترخيص",
            "en": "Licence purchase"
          },
          "prompt": {
            "ar": "سعر 120,000 ريال، خصم 10,000، رسوم غير مستردة 5,000، إعداد مباشر 7,000، تدريب 4,000؛ نقدًا. احسب التكلفة.",
            "en": "Price SAR 120,000, discount 10,000, non-refundable fees 5,000, direct preparation 7,000, training 4,000; cash. Calculate cost."
          },
          "calculation": [
            {
              "math": "120,000 − 10,000 = 110,000"
            },
            {
              "math": "110,000 + 5,000 + 7,000 = 122,000"
            },
            {
              "math": "122,000 + 4,000 = 126,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "ترخيص",
                "en": "Licence"
              },
              "debit": 122000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف تدريب",
                "en": "Training expense"
              },
              "debit": 4000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 126000
            }
          ],
          "ref": "IAS 38:27–30, 69"
        },
        {
          "title": {
            "ar": "مبادلة ومنحة مستقلة",
            "en": "Exchange and separate grant"
          },
          "prompt": {
            "ar": "مبادلة ذات جوهر تجاري: القيمة الدفترية للرخصة القديمة 40,000 ريال وقيمتها العادلة الموثوقة 55,000. القيمة العادلة للرخصة الجديدة 60,000؛ تسلم المنشأة الرخصة القديمة للطرف الآخر وتدفع 5,000 نقدًا. وفي واقعة مستقلة، منحة حكومية لرخصة بقيمة عادلة 30,000، استوفيت شروطها، واختيرت القيمة العادلة والدخل المؤجل؛ لا تكاليف. أثبت الاعتراف الأولي.",
            "en": "Commercial exchange: old licence CA SAR 40,000 and reliable FV 55,000; new licence FV 60,000; entity transfers old licence and pays 5,000 cash. Separate government licence grant FV 30,000, criteria satisfied, fair-value and deferred-income policy; no costs. Record inception."
          },
          "calculation": [
            {
              "math": "55,000 + 5,000 = 60,000"
            },
            {
              "math": "55,000 − 40,000 = 15,000"
            },
            {
              "math": "30,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "رخصة جديدة",
                "en": "New licence"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "رخصة قديمة — صافي القيمة",
                "en": "Old licence — net carrying amount"
              },
              "debit": 0,
              "credit": 40000
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 5000
            },
            {
              "account": {
                "ar": "مكسب استبعاد",
                "en": "Disposal gain"
              },
              "debit": 0,
              "credit": 15000
            },
            {
              "account": {
                "ar": "رخصة حكومية",
                "en": "Government licence"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل منحة مؤجل",
                "en": "Deferred grant income"
              },
              "debit": 0,
              "credit": 30000
            }
          ],
          "ref": "IAS 38:44–47; IAS 20:7, 23–24"
        },
        {
          "title": {
            "ar": "علامة مشتراة ضمن تجميع أعمال",
            "en": "Acquired brand in combination"
          },
          "prompt": {
            "ar": "اشترت أم 100% من تابعة بمقابل 500,000 ريال. صافي أصول قابلة للتحديد أخرى 400,000، وعلامة تجارية قابلة للتحديد لم تثبت في التابعة سابقًا وقيمتها العادلة 60,000. لا ضرائب أو فروق أخرى. احسب الشهرة واعرض تسوية التجميع، لا تكرر قيد الدفع المسجل.",
            "en": "Parent buys 100% of subsidiary for SAR 500,000. Other identifiable net assets 400,000; identifiable brand previously unrecognised by subsidiary has FV 60,000. No taxes or other differences. Calculate goodwill and show simplified consolidation adjustment, not duplicate recorded payment."
          },
          "calculation": [
            {
              "math": "400,000 + 60,000 = 460,000"
            },
            {
              "math": "500,000 − 460,000 = 40,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "تجميع — صافي حقوق التابعة",
                "en": "Consolidation — subsidiary net equity"
              },
              "debit": 400000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تجميع — علامة",
                "en": "Consolidation — brand"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تجميع — شهرة",
                "en": "Consolidation — goodwill"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تجميع — إلغاء الاستثمار",
                "en": "Consolidation — eliminate investment"
              },
              "debit": 0,
              "credit": 500000
            }
          ],
          "ref": "IAS 38:33–37, 63; IFRS 3:18, 32"
        }
      ],
      "takeaways": [
        {
          "ar": "أضف فقط تكلفة إعداد الأصل اللازمة.",
          "en": "Add only necessary asset preparation cost."
        },
        {
          "ar": "الشهرة IFRS 3 منفصلة عن الأصول المكتسبة المحددة.",
          "en": "IFRS3 goodwill is separate from identifiable acquired assets."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تختلف التكلفة الأولية بحسب مصدر الاقتناء.",
          "en": "Initial cost depends on acquisition route."
        },
        "trap": {
          "ar": "لا تعتمد القيمة الدفترية لكل مبادلة.",
          "en": "Do not use carrying amount for every exchange."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي السعر",
              "en": "Net price"
            },
            {
              "ar": "التكلفة",
              "en": "Cost"
            },
            {
              "ar": "النقدية",
              "en": "Cash"
            }
          ],
          "why": {
            "ar": "التدريب مستبعد؛ الأصل 122,000.",
            "en": "Training excluded; asset is 122,000."
          }
        },
        {
          "steps": [
            {
              "ar": "الأصل الجديد",
              "en": "New asset"
            },
            {
              "ar": "المكسب",
              "en": "Gain"
            },
            {
              "ar": "المنحة",
              "en": "Grant"
            }
          ],
          "why": {
            "ar": "القيم موثوقة والطبيعة تجارية. دخل المنحة يعترف به لاحقًا منهجيًا وفق IAS20.",
            "en": "Reliable values and commercial substance. Grant income subsequently released systematically under IAS20."
          }
        },
        {
          "steps": [
            {
              "ar": "صافي الأصول المعدل",
              "en": "Adjusted net assets"
            },
            {
              "ar": "الشهرة",
              "en": "Goodwill"
            }
          ],
          "why": {
            "ar": "العلامة المشتراة ضمن التجميع قابلة للتحديد منفصلة عن الشهرة رغم حظر العلامة الداخلية في دفاتر منشئها. الشهرة 40,000 تحت IFRS3؛ القيد تسوية تجميع فقط.",
            "en": "Acquired identifiable brand is separate from goodwill despite prohibition of internal brand in creator's ledger. Goodwill 40,000 follows IFRS3; worksheet is consolidation only."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias38-research-development",
      "title": {
        "ar": "البحث والتطوير: الشروط الستة",
        "en": "Research and development: six criteria"
      },
      "summary": {
        "ar": "البحث مصروف؛ التطوير يرسمل من تاريخ تحقق كل الشروط.",
        "en": "Research expense; development capitalised from the date all criteria are met."
      },
      "rules": [
        {
          "title": {
            "ar": "البحث",
            "en": "Research"
          },
          "detail": {
            "ar": "البحث مصروف؛ إن تعذر فصل المرحلتين تعامل المصروفات كبحث.",
            "en": "Research is expensed; if phases cannot be distinguished treat as research."
          },
          "ref": "IAS 38:52–56"
        },
        {
          "title": {
            "ar": "الشروط الستة",
            "en": "Six criteria"
          },
          "detail": {
            "ar": "الجدوى الفنية؛ نية الإكمال والاستخدام/البيع؛ القدرة على الاستخدام/البيع؛ المنافع المحتملة (سوق أو منفعة داخلية)؛ موارد فنية ومالية وغيرها؛ قياس موثوق للإنفاق.",
            "en": "Technical feasibility; intention to complete and use/sell; ability to use/sell; probable benefits (market/internal usefulness); adequate technical, financial and other resources; reliable measurement of spending."
          },
          "ref": "IAS 38:57"
        },
        {
          "title": {
            "ar": "الرسملة المستقبلية فقط",
            "en": "Prospective capitalisation only"
          },
          "detail": {
            "ar": "التكاليف المباشرة منذ يوم تحقق الشروط، ولا إعادة إدراج للمصروف السابق.",
            "en": "Direct costs from the qualifying date; previously expensed amounts cannot be reinstated."
          },
          "ref": "IAS 38:65–67, 71"
        }
      ],
      "flow": [
        {
          "ar": "افصل البحث عن التطوير.",
          "en": "Separate research from development."
        },
        {
          "ar": "حدد تاريخ تحقق آخر شرط من الستة.",
          "en": "Date satisfaction of the last of six criteria."
        },
        {
          "ar": "رسمل المباشر بعد ذلك التاريخ فقط.",
          "en": "Capitalise direct costs after that date only."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "بحث",
            "en": "Research"
          },
          "treatment": {
            "ar": "مصروف عند الإنفاق.",
            "en": "Expense when incurred."
          },
          "ref": "IAS 38:54"
        },
        {
          "item": {
            "ar": "تطوير مستوفٍ للشروط",
            "en": "Qualifying development"
          },
          "treatment": {
            "ar": "يرسمل من تاريخ استيفاء الشروط.",
            "en": "Capitalise from qualification date."
          },
          "ref": "IAS 38:57, 65"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تطوير تطبيق",
            "en": "App development"
          },
          "prompt": {
            "ar": "بحث يناير–مارس 24,000 ريال وتطوير أبريل–يونيو 36,000 لكن التمويل لم يتوفر حتى 1 يوليو؛ عندئذ كل الشروط تحققت. تطوير مباشر يوليو–ديسمبر 72,000 وتدريب 6,000. نقدًا، غير جاهز آخر العام ولا انخفاض باختبار السنة. احسب الأصل والمصروف.",
            "en": "Research Jan–Mar SAR 24,000 and development Apr–Jun 36,000, but funding unavailable until 1 July; all criteria then met. Direct development Jul–Dec 72,000, training 6,000. Cash, not ready at year-end; annual impairment test shows no loss. Calculate asset and expense."
          },
          "calculation": [
            {
              "math": "24,000 + 36,000 + 6,000 = 66,000"
            },
            {
              "math": "72,000"
            },
            {
              "math": "66,000 + 72,000 = 138,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف بحث وتطوير وتدريب",
                "en": "Research, development and training expense"
              },
              "debit": 66000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تطوير قيد الإعداد",
                "en": "Development in progress"
              },
              "debit": 72000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 138000
            }
          ],
          "ref": "IAS 38:54, 57, 65–71; IAS 36:10"
        }
      ],
      "takeaways": [
        {
          "ar": "الرسملة من تاريخ التأهل فقط.",
          "en": "Capitalise only from qualification date."
        },
        {
          "ar": "لا تعيد مصروف البحث السابق.",
          "en": "Do not reinstate prior research expense."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "البحث مصروف؛ التطوير يرسمل من تاريخ تحقق كل الشروط.",
          "en": "Research expense; development capitalised from the date all criteria are met."
        },
        "trap": {
          "ar": "لا ترسمل كل التطوير بمجرد نجاح المشروع.",
          "en": "Do not capitalise all development merely because project succeeds."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المصروف",
              "en": "Expense"
            },
            {
              "ar": "الأصل",
              "en": "Asset"
            },
            {
              "ar": "النقدية",
              "en": "Cash"
            }
          ],
          "why": {
            "ar": "لا رسملة بأثر رجعي؛ لا إطفاء قبل الجاهزية، لكن اختبار انخفاض سنوي.",
            "en": "No retrospective capitalisation; no amortisation before readiness, but annual impairment test."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias38-cost-exclusions",
      "title": {
        "ar": "التكاليف المستبعدة والعلامات الداخلية",
        "en": "Excluded costs and internal brands"
      },
      "summary": {
        "ar": "لا ترسمل التدريب والإعلان وبدء النشاط أو العلامة الداخلية، حتى لو توقع منها دخل مستقبلًا.",
        "en": "Training, advertising, start-up and internal brands are excluded even if they may generate future revenue."
      },
      "rules": [
        {
          "title": {
            "ar": "تكاليف مباشرة",
            "en": "Direct costs"
          },
          "detail": {
            "ar": "تضم تكلفة التطوير المؤهل المواد والخدمات والأجور المباشرة ورسوم التسجيل وإطفاء حقوق مستخدمة في الإنشاء؛ والفائدة إن انطبق IAS23.",
            "en": "Qualifying development includes direct materials, services, staff, registration and amortisation of rights used to create the asset; borrowing costs if IAS23 applies."
          },
          "ref": "IAS 38:66; IAS 23"
        },
        {
          "title": {
            "ar": "المستبعدات",
            "en": "Exclusions"
          },
          "detail": {
            "ar": "الإدارة العامة غير المنسوبة، عدم الكفاءة، خسائر التشغيل الأولية، التدريب، الإعلان، بدء النشاط، النقل وإعادة التنظيم مصروفات عادة. مقدم لخدمة لم تقدم بعد قد يكون دفعة مقدمة لا أصلًا غير ملموس.",
            "en": "Unattributable overhead, inefficiency, initial operating losses, training, advertising, start-up, relocation and reorganisation are normally expenses. Prepaid unperformed services may be prepayments, not intangible assets."
          },
          "ref": "IAS 38:67–70"
        },
        {
          "title": {
            "ar": "العلامة وقائمة العملاء",
            "en": "Brand and customer lists"
          },
          "detail": {
            "ar": "لا يعترف بعلامات وقوائم عملاء وعناوين نشر منشأة داخليًا وما يشابهها؛ لا يمكن فصل تكلفتها عن تطوير النشاط كله. العلامة المشتراة المحددة قد تعترف وفق الشروط.",
            "en": "Internally generated brands, customer lists, mastheads and similar items prohibited; inseparable from overall business development cost. An identifiable purchased brand may qualify."
          },
          "ref": "IAS 38:63–64, 25–37"
        }
      ],
      "flow": [
        {
          "ar": "اختبر أهلية المشروع أو الأصل أولًا.",
          "en": "Test asset eligibility first."
        },
        {
          "ar": "اجمع تكاليف إنشاء المورد اللازمة مباشرة.",
          "en": "Aggregate direct costs of creating resource."
        },
        {
          "ar": "استبعد الإعلان والتدريب والإدارة غير المباشرة.",
          "en": "Exclude advertising, training and indirect administration."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "اختبار مباشر لازم",
            "en": "Required direct testing"
          },
          "treatment": {
            "ar": "قد يدخل في الأصل المؤهل.",
            "en": "May form qualifying asset cost."
          },
          "ref": "IAS 38:66"
        },
        {
          "item": {
            "ar": "تدريب وإعلان",
            "en": "Training and advertising"
          },
          "treatment": {
            "ar": "مصروف عند تلقي الخدمة.",
            "en": "Expense when received."
          },
          "ref": "IAS 38:69–70"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تكلفة مشروع مؤهل ومصاريف عامة",
            "en": "Qualifying project and general spending"
          },
          "prompt": {
            "ar": "بعد استيفاء شروط التطوير تكاليف مبرمجين مباشرة 48,000 ريال، اختبار لازم 12,000، تسجيل 3,000؛ إدارة عامة غير منسوبة 5,000، إعلان 9,000، تدريب 4,000، إعادة تنظيم 6,000. نقدًا، جميع الخدمات مستلمة. احسب الأصل والمصروف.",
            "en": "After criteria met, direct programmers SAR 48,000, required testing 12,000, registration 3,000; non-attributable administration 5,000, advertising 9,000, training 4,000 and reorganisation 6,000. Cash, services received. Calculate asset and expense."
          },
          "calculation": [
            {
              "math": "48,000 + 12,000 + 3,000 = 63,000"
            },
            {
              "math": "5,000 + 9,000 + 4,000 + 6,000 = 24,000"
            },
            {
              "math": "63,000 + 24,000 = 87,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل تطوير",
                "en": "Development asset"
              },
              "debit": 63000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروفات الفترة",
                "en": "Period expenses"
              },
              "debit": 24000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 87000
            }
          ],
          "ref": "IAS 38:66–69"
        }
      ],
      "takeaways": [
        {
          "ar": "تدريب الموظفين مصروف، لا أصل بشري.",
          "en": "Staff training is expense, not human asset."
        },
        {
          "ar": "علامة داخلية محظورة؛ مشتراة لها تحليل آخر.",
          "en": "Internal brand prohibited; acquired brand analysed separately."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "لا ترسمل التدريب والإعلان وبدء النشاط أو العلامة الداخلية، حتى لو توقع منها دخل مستقبلًا.",
          "en": "Training, advertising, start-up and internal brands are excluded even if they may generate future revenue."
        },
        "trap": {
          "ar": "لا تستخدم ميزانية المشروع بالكامل كتلفة أصل.",
          "en": "Do not use the entire project budget as asset cost."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأصل",
              "en": "Asset"
            },
            {
              "ar": "مصروف",
              "en": "Expense"
            },
            {
              "ar": "المدفوع",
              "en": "Cash"
            }
          ],
          "why": {
            "ar": "فقط المباشر واللازم لإنشاء الأصل المؤهل. التكاليف العامة والإعلان والتدريب وإعادة التنظيم مصروف.",
            "en": "Only direct necessary costs of qualifying asset. General costs, advertising, training and reorganisation are expenses."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias38-finite-life",
      "title": {
        "ar": "العمر المحدد والإطفاء",
        "en": "Finite life and amortisation"
      },
      "summary": {
        "ar": "يبدأ الإطفاء عندما يكون الأصل جاهزًا للاستخدام؛ العمر الاقتصادي قد يكون أقصر من الحق القانوني.",
        "en": "Amortisation starts when available for use; economic life may be shorter than legal rights."
      },
      "rules": [
        {
          "title": {
            "ar": "العمر والحق",
            "en": "Useful life and rights"
          },
          "detail": {
            "ar": "العمر لا يتجاوز الحق التعاقدي أو القانوني، إلا لفترة تجديد تدعمها أدلة وإمكان التجديد دون تكلفة جوهرية؛ وقد يكون أقصر وفق المنافع.",
            "en": "Useful life does not exceed contractual/legal rights except supported renewal periods without significant renewal cost; it may be shorter based on benefits."
          },
          "ref": "IAS 38:88–96"
        },
        {
          "title": {
            "ar": "بداية وطريقة الإطفاء",
            "en": "Start and method"
          },
          "detail": {
            "ar": "يبدأ عندما يصبح الأصل في الحالة اللازمة للاستخدام المقصود لا عند بدء التشغيل الفعلي. يتبع نمط المنافع؛ إن تعذر تحديده موثوقًا استخدم المستقيم.",
            "en": "Starts when asset is ready for intended use, not actual use. Follow benefit pattern; if not reliably determinable use straight-line."
          },
          "ref": "IAS 38:97–98"
        },
        {
          "title": {
            "ar": "القيمة المتبقية والتقديرات",
            "en": "Residual value and estimates"
          },
          "detail": {
            "ar": "القيمة المتبقية صفر عادة إلا التزام طرف بالشراء أو سوق نشط متوقع استمرارها. راجع العمر والطريقة سنويًا؛ التغير تقدير محاسبي مستقبلي.",
            "en": "Residual normally nil except third-party purchase commitment or expected continuing active market. Review life and method annually; changes are prospective estimates."
          },
          "ref": "IAS 38:100–106; IAS 8"
        }
      ],
      "flow": [
        {
          "ar": "حدد مدة الحق ونمط المنافع والتجديد المؤيد.",
          "en": "Determine legal term, benefit pattern and supported renewal."
        },
        {
          "ar": "حدد تاريخ الجاهزية والقيمة المتبقية.",
          "en": "Identify available-for-use date and residual."
        },
        {
          "ar": "احسب إطفاء الفترة وراجع التقديرات سنويًا.",
          "en": "Compute period amortisation and review estimates annually."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "أصل جاهز قبل الإطلاق",
            "en": "Ready before launch"
          },
          "treatment": {
            "ar": "يبدأ الإطفاء عند الجاهزية.",
            "en": "Amortise from availability."
          },
          "ref": "IAS 38:97"
        },
        {
          "item": {
            "ar": "عمر تعاقدي 6 سنوات واقتصادي 4",
            "en": "Six-year right, four-year economic life"
          },
          "treatment": {
            "ar": "العمر 4 سنوات.",
            "en": "Life four years."
          },
          "ref": "IAS 38:94"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ترخيص جاهز قبل التشغيل",
            "en": "Licence ready before launch"
          },
          "prompt": {
            "ar": "رخصة تكلفة 144,000 ريال، حق قانوني 6 سنوات، المنافع 4 سنوات ولا تجديد مدعوم أو قيمة متبقية. جاهزة 1 أبريل والسنة تقفل 31 ديسمبر؛ التشغيل الفعلي 1 يوليو. النمط غير محدد، مستقيم. احسب إطفاء السنة.",
            "en": "Licence cost SAR 144,000, legal right six years, benefits four years, no supported renewal or residual. Ready 1 April, year-end 31 December; actual launch 1 July. Pattern indeterminable, straight-line. Calculate year amortisation."
          },
          "calculation": [
            {
              "math": "min(6, 4) = 4 years"
            },
            {
              "math": "144,000 ÷ 4 = 36,000"
            },
            {
              "math": "36,000 × 9/12 = 27,000"
            },
            {
              "math": "144,000 − 27,000 = 117,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف إطفاء",
                "en": "Amortisation expense"
              },
              "debit": 27000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع إطفاء",
                "en": "Accumulated amortisation"
              },
              "debit": 0,
              "credit": 27000
            }
          ],
          "ref": "IAS 38:94, 97–98, 100"
        },
        {
          "title": {
            "ar": "تغيير تقدير العمر",
            "en": "Useful-life estimate change"
          },
          "prompt": {
            "ar": "أصل CA افتتاحي 72,000 ريال بعد إطفاء سابق؛ أصبح العمر المتبقي 3 سنوات بدلًا من 4 بناء على المعلومات الجديدة، والقيمة المتبقية صفر. احسب مصروف السنة دون إعادة بيان السابق.",
            "en": "Opening CA SAR 72,000 after prior amortisation; remaining life revised from four to three years based on new information, residual nil. Calculate current-year expense without restating prior periods."
          },
          "calculation": [
            {
              "math": "72,000 ÷ 3 = 24,000"
            },
            {
              "math": "72,000 − 24,000 = 48,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف إطفاء",
                "en": "Amortisation expense"
              },
              "debit": 24000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع إطفاء",
                "en": "Accumulated amortisation"
              },
              "debit": 0,
              "credit": 24000
            }
          ],
          "ref": "IAS 38:104; IAS 8:36"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تؤخر الإطفاء لتاريخ الإطلاق التجاري.",
          "en": "Do not defer amortisation to commercial launch."
        },
        {
          "ar": "تحديث العمر تقدير يطبق مستقبليًا.",
          "en": "Life revision is a prospective estimate."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يبدأ الإطفاء عندما يكون الأصل جاهزًا للاستخدام؛ العمر الاقتصادي قد يكون أقصر من الحق القانوني.",
          "en": "Amortisation starts when available for use; economic life may be shorter than legal rights."
        },
        "trap": {
          "ar": "بدء الاستخدام الفعلي ليس شرط الإطفاء.",
          "en": "Actual use is not the amortisation trigger."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "العمر المختار",
              "en": "Selected life"
            },
            {
              "ar": "الإطفاء السنوي",
              "en": "Annual amortisation"
            },
            {
              "ar": "إطفاء 9 أشهر",
              "en": "Nine-month charge"
            },
            {
              "ar": "القيمة الدفترية",
              "en": "Carrying amount"
            }
          ],
          "why": {
            "ar": "العمر الاقتصادي 4 سنوات؛ التاريخ أبريل لا يوليو.",
            "en": "Economic life four years; start April, not July."
          }
        },
        {
          "steps": [
            {
              "ar": "الإطفاء الجديد",
              "en": "Revised amortisation"
            },
            {
              "ar": "الإقفال",
              "en": "Closing CA"
            }
          ],
          "why": {
            "ar": "تغيير العمر تقدير يطبق من تاريخ التغير مستقبليًا.",
            "en": "Useful life change is an estimate applied prospectively from change date."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias38-indefinite-impairment",
      "title": {
        "ar": "العمر غير المحدد والانخفاض",
        "en": "Indefinite useful life and impairment"
      },
      "summary": {
        "ar": "غير محدد ليس أبديًا؛ لا إطفاء لكن اختبار انخفاض سنوي، وكذلك الأصل غير الجاهز.",
        "en": "Indefinite is not infinite; no amortisation but annual impairment testing, also for assets not yet available."
      },
      "rules": [
        {
          "title": {
            "ar": "تقييم العمر",
            "en": "Life assessment"
          },
          "detail": {
            "ar": "إذا لا يوجد حد منظور لفترة توليد التدفقات الصافية يكون العمر غير محدد؛ تراجع الفرضية كل فترة. إذا تحول لمحدد يعامل كتغيير تقدير ويعد مؤشر انخفاض.",
            "en": "Indefinite if no foreseeable limit to net inflow period; reassess each period. Change to finite is estimate change and impairment indicator."
          },
          "ref": "IAS 38:88, 107–110"
        },
        {
          "title": {
            "ar": "اختبارات IAS36",
            "en": "IAS36 tests"
          },
          "detail": {
            "ar": "غير محدد وغير جاهز للاستخدام يختبران سنويًا وعند المؤشرات. المحدد الجاهز يختبر عند المؤشرات. القابل للاسترداد أكبر قيمة الاستخدام والقيمة العادلة ناقص تكاليف الاستبعاد.",
            "en": "Indefinite and not-yet-available assets tested annually and on indicators; finite ready assets on indicators. Recoverable amount is higher of VIU and FV less costs of disposal."
          },
          "ref": "IAS 36:9–10, 18; IAS 38:111"
        },
        {
          "title": {
            "ar": "العكس",
            "en": "Reversal"
          },
          "detail": {
            "ar": "يمكن عكس خسارة أصل غير الشهرة إن تغيرت التقديرات بما لا يتجاوز القيمة الدفترية الافتراضية دون انخفاض، مع اتباع نموذج القياس.",
            "en": "Non-goodwill impairment may reverse on estimate changes, capped at hypothetical no-impairment CA, following measurement model."
          },
          "ref": "IAS 36:110–117; IAS 38:111"
        }
      ],
      "flow": [
        {
          "ar": "قيم ما إذا كان العمر غير محدد أو الأصل غير جاهز.",
          "en": "Assess indefinite life or not-ready status."
        },
        {
          "ar": "طبق الاختبار السنوي أو المؤشرات حسب الحالة.",
          "en": "Apply annual or indicator-based test as applicable."
        },
        {
          "ar": "قارن القابل للاسترداد بالقيمة الدفترية وسجل الفرق.",
          "en": "Compare recoverable amount and carrying value; recognise difference."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "عمر غير محدد",
            "en": "Indefinite life"
          },
          "treatment": {
            "ar": "لا إطفاء، اختبار انخفاض سنوي.",
            "en": "No amortisation, annual impairment test."
          },
          "ref": "IAS 38:107–108"
        },
        {
          "item": {
            "ar": "أصل غير جاهز",
            "en": "Asset not available"
          },
          "treatment": {
            "ar": "لا إطفاء واختبار سنوي.",
            "en": "No amortisation and annual impairment testing."
          },
          "ref": "IAS 36:10; IAS 38:97"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "علامة مشتراة وتطوير غير جاهز",
            "en": "Purchased brand and development not ready"
          },
          "prompt": {
            "ar": "علامة مشتراة بتكلفة 150,000 ريال، عمر غير محدد مؤيد بالأدلة ونموذج التكلفة؛ VIU 125,000 وFV ناقص تكاليف الاستبعاد 130,000. تطوير منفصل غير جاهز CA 80,000 وقابل للاسترداد 70,000. لا انخفاض سابق. سجل الاختبار السنوي.",
            "en": "Purchased brand cost SAR 150,000, supported indefinite life, cost model; VIU 125,000 and FV less disposal costs 130,000. Separate not-ready development CA 80,000 and recoverable amount 70,000. No previous impairment. Record annual test."
          },
          "calculation": [
            {
              "math": "max(125,000, 130,000) = 130,000"
            },
            {
              "math": "150,000 − 130,000 = 20,000"
            },
            {
              "math": "80,000 − 70,000 = 10,000"
            },
            {
              "math": "20,000 + 10,000 = 30,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة انخفاض",
                "en": "Impairment loss"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع انخفاض العلامة",
                "en": "Accumulated impairment — brand"
              },
              "debit": 0,
              "credit": 20000
            },
            {
              "account": {
                "ar": "مجمع انخفاض التطوير",
                "en": "Accumulated impairment — development"
              },
              "debit": 0,
              "credit": 10000
            }
          ],
          "ref": "IAS 36:10, 18, 59–60; IAS 38:107–108"
        }
      ],
      "takeaways": [
        {
          "ar": "غير محدد ليس أبديًا.",
          "en": "Indefinite does not mean infinite."
        },
        {
          "ar": "الأصل غير الجاهز يحتاج اختبارًا سنويًا أيضًا.",
          "en": "Not-ready intangibles also require annual tests."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "غير محدد ليس أبديًا؛ لا إطفاء لكن اختبار انخفاض سنوي، وكذلك الأصل غير الجاهز.",
          "en": "Indefinite is not infinite; no amortisation but annual impairment testing, also for assets not yet available."
        },
        "trap": {
          "ar": "عدم الإطفاء لا يعني عدم الاختبار.",
          "en": "No amortisation does not mean no test."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "قابلية استرداد العلامة",
              "en": "Brand recoverable amount"
            },
            {
              "ar": "انخفاض العلامة",
              "en": "Brand loss"
            },
            {
              "ar": "انخفاض التطوير",
              "en": "Development loss"
            },
            {
              "ar": "إجمالي المصروف",
              "en": "Total loss"
            }
          ],
          "why": {
            "ar": "لا إطفاء لأي منهما في الوقائع، لكن الاختبار السنوي إلزامي وخسارة 30,000.",
            "en": "Neither is amortised on these facts, but annual testing is required; loss 30,000."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias38-revaluation",
      "title": {
        "ar": "نموذج إعادة التقييم والسوق النشط",
        "en": "Revaluation model and active market"
      },
      "summary": {
        "ar": "إعادة التقييم غير متاحة لمجرد وجود مثمن؛ يلزم سوق نشط وهو نادر للأصول غير الملموسة.",
        "en": "Revaluation does not follow merely from a valuation report; requires an active market, rare for intangibles."
      },
      "rules": [
        {
          "title": {
            "ar": "التكلفة أو إعادة التقييم",
            "en": "Cost or revaluation"
          },
          "detail": {
            "ar": "نموذج التكلفة تكلفة ناقص الإطفاء والانخفاض. نموذج إعادة التقييم قيمة عادلة تستند لسوق نشط ناقص الإطفاء والانخفاض اللاحقين؛ يطبق على الفئة كلها إلا ما لا سوق نشط له.",
            "en": "Cost model: cost less amortisation and impairment. Revaluation model: fair value from active market less subsequent amortisation and impairment; apply to whole class except no active market."
          },
          "ref": "IAS 38:72–75"
        },
        {
          "title": {
            "ar": "ندرة السوق النشط",
            "en": "Rarity of active market"
          },
          "detail": {
            "ar": "العلامات والبراءات الفريدة لا يتوفر عادة سوق نشط لها. لا يستخدم النموذج لإثبات أصل لم يعترف به أصلًا، أو لإعادة قياس أولي بغير التكلفة.",
            "en": "Unique brands and patents normally lack active markets. Model cannot recognise an asset previously unrecognised or replace initial cost measurement."
          },
          "ref": "IAS 38:76–78"
        },
        {
          "title": {
            "ar": "الاتجاهات",
            "en": "Revaluation direction"
          },
          "detail": {
            "ar": "الزيادة في OCI وفائض التقييم إلا بقدر عكس نقص سابق في الربح؛ النقص في الربح إلا بقدر فائض لنفس الأصل، فيخصم من OCI. يمكن نقل الفائض إلى الأرباح المبقاة عند تحققه دون المرور بالربح.",
            "en": "Increase in OCI/surplus except reversal of prior P/L decrease; decrease in P/L except existing surplus for same asset, then OCI. Surplus may transfer to retained earnings when realised without passing through P/L."
          },
          "ref": "IAS 38:85–87"
        }
      ],
      "flow": [
        {
          "ar": "تحقق من الاعتراف الأولي والسوق النشط.",
          "en": "Check initial recognition and active market."
        },
        {
          "ar": "حدد القيمة العادلة وحركة التقييم.",
          "en": "Determine fair value and revaluation movement."
        },
        {
          "ar": "تتبع الفائض والخسارة السابقة لنفس الأصل.",
          "en": "Track prior surplus and loss for the same asset."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "ارتفاع دون خسارة سابقة",
            "en": "Increase without prior loss"
          },
          "treatment": {
            "ar": "OCI وفائض إعادة تقييم.",
            "en": "OCI and surplus."
          },
          "ref": "IAS 38:85"
        },
        {
          "item": {
            "ar": "انخفاض أكبر من فائض الأصل",
            "en": "Decrease exceeds asset surplus"
          },
          "treatment": {
            "ar": "الفائض في OCI والباقي في الربح.",
            "en": "Surplus through OCI, remainder through P/L."
          },
          "ref": "IAS 38:86"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ثلاث تقييمات لرخصة متداولة",
            "en": "Three revaluations of traded licence"
          },
          "prompt": {
            "ar": "رخصة قابلة للتحويل لها سوق نشط مستمر، عمر غير محدد بسبب حقوق تجديد مدعومة، لا إطفاء أو انخفاض مستقل. CA 100,000 ريال قبل أول تقييم. FV في تواريخ متتالية 130,000 ثم 90,000 ثم 115,000. سياسة إعادة التقييم للفئة، لا فائض افتتاحي، تجاهل الضريبة. سجل كل حركة.",
            "en": "Transferable licence with continuing active market and indefinite life supported by renewable rights, no amortisation or independent impairment. Opening CA SAR 100,000. Successive FV 130,000, 90,000, 115,000. Class revaluation policy, no opening surplus, ignore tax. Record each movement."
          },
          "calculation": [
            {
              "math": "130,000 − 100,000 = 30,000"
            },
            {
              "math": "130,000 − 90,000 = 40,000"
            },
            {
              "math": "40,000 − 30,000 = 10,000 P/L"
            },
            {
              "math": "115,000 − 90,000 = 25,000"
            },
            {
              "math": "25,000 − 10,000 = 15,000 OCI"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "الأصل — أول تقييم",
                "en": "Asset — first revaluation"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "OCI — فائض",
                "en": "OCI — surplus"
              },
              "debit": 0,
              "credit": 30000
            },
            {
              "account": {
                "ar": "OCI — عكس الفائض",
                "en": "OCI — reverse surplus"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "خسارة تقييم — الربح",
                "en": "Revaluation loss — P/L"
              },
              "debit": 10000,
              "credit": 0
            },
            {
              "account": {
                "ar": "الأصل — نقص",
                "en": "Asset — decrease"
              },
              "debit": 0,
              "credit": 40000
            },
            {
              "account": {
                "ar": "الأصل — زيادة لاحقة",
                "en": "Asset — later increase"
              },
              "debit": 25000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل تقييم — عكس الخسارة",
                "en": "Revaluation income — reversal of loss"
              },
              "debit": 0,
              "credit": 10000
            },
            {
              "account": {
                "ar": "OCI — فائض جديد",
                "en": "OCI — new surplus"
              },
              "debit": 0,
              "credit": 15000
            }
          ],
          "ref": "IAS 38:75–78, 85–87"
        }
      ],
      "takeaways": [
        {
          "ar": "إعادة التقييم ليست طريقة إثبات أولي.",
          "en": "Revaluation is not an initial recognition method."
        },
        {
          "ar": "تتبع فائض كل أصل على حدة.",
          "en": "Track surplus for each asset."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "إعادة التقييم غير متاحة لمجرد وجود مثمن؛ يلزم سوق نشط وهو نادر للأصول غير الملموسة.",
          "en": "Revaluation does not follow merely from a valuation report; requires an active market, rare for intangibles."
        },
        "trap": {
          "ar": "القيمة العادلة المقدرة ليست سوقًا نشطًا تلقائيًا.",
          "en": "An appraised fair value does not automatically establish active market."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "التقييم الأول",
              "en": "First increase"
            },
            {
              "ar": "النقص الثاني",
              "en": "Second decrease"
            },
            {
              "ar": "التوزيع",
              "en": "Allocate decrease"
            },
            {
              "ar": "الزيادة الثالثة",
              "en": "Third increase"
            },
            {
              "ar": "التوزيع",
              "en": "Allocate increase"
            }
          ],
          "why": {
            "ar": "تتبع الحركات رصيد الفائض لنفس الأصل: أولًا 30,000 OCI؛ النقص 30,000 OCI و10,000 P/L؛ الزيادة تعكس خسارة 10,000 أولًا والباقي 15,000 OCI.",
            "en": "Follow same asset surplus: initially 30,000 OCI; decrease 30,000 OCI and 10,000 P/L; increase reverses 10,000 loss then 15,000 OCI."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias38-derecognition-disclosure",
      "title": {
        "ar": "الاستبعاد والإفصاح",
        "en": "Derecognition and disclosure"
      },
      "summary": {
        "ar": "يلغى الاعتراف عند الاستبعاد أو انعدام المنافع المتوقعة؛ الفرق بين صافي المتحصلات والقيمة الدفترية في الربح لا الإيراد.",
        "en": "Derecognise on disposal or when no future benefits expected; net proceeds less carrying amount goes to profit or loss, not revenue."
      },
      "rules": [
        {
          "title": {
            "ar": "الاستبعاد",
            "en": "Derecognition"
          },
          "detail": {
            "ar": "يلغى الاعتراف عند الاستبعاد أو عدم توقع منافع من الاستخدام أو الاستبعاد. يحدد المكسب/الخسارة من صافي المتحصلات ناقص القيمة الدفترية؛ المكسب ليس إيرادًا.",
            "en": "Derecognise on disposal or where no future benefits from use or disposal are expected. Gain/loss equals net proceeds less CA; gain is not revenue."
          },
          "ref": "IAS 38:112–116"
        },
        {
          "title": {
            "ar": "الإفصاح حسب الفئة",
            "en": "Class disclosure"
          },
          "detail": {
            "ar": "تمييز المنشأ داخليًا وغيره؛ العمر المحدد/غير المحدد والطريقة والمعدل؛ الإجمالي ومجمع الإطفاء والانخفاض أول وآخر الفترة؛ تسوية القيمة الدفترية وحركاتها.",
            "en": "Distinguish internally generated and other assets; finite/indefinite life, methods and rates; gross and accumulated amortisation/impairment at beginning/end; carrying reconciliation and movements."
          },
          "ref": "IAS 38:118–121"
        },
        {
          "title": {
            "ar": "إفصاحات إضافية",
            "en": "Further disclosure"
          },
          "detail": {
            "ar": "أسباب العمر غير المحدد، أصل جوهري فردي وعمره المتبقي، القيود والرهون والالتزامات التعاقدية، ومصروف البحث والتطوير والإفصاح عن إعادة التقييم إن انطبق.",
            "en": "Reasons for indefinite life, material individual assets and remaining life, restrictions and pledges, commitments, R&D expense and revaluation disclosures if applicable."
          },
          "ref": "IAS 38:122–126"
        }
      ],
      "flow": [
        {
          "ar": "أوقف الاعتراف عند الاستبعاد أو زوال المنافع.",
          "en": "Derecognise on disposal or exhaustion of benefits."
        },
        {
          "ar": "احسب صافي المتحصلات والقيمة الدفترية.",
          "en": "Calculate net proceeds and carrying amount."
        },
        {
          "ar": "أثبت المكسب/الخسارة وصالح حركة الفئة بالإفصاح.",
          "en": "Recognise gain/loss and reconcile class movements in disclosure."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "صافي متحصل أكبر من القيمة",
            "en": "Net proceeds exceed CA"
          },
          "treatment": {
            "ar": "مكسب في الربح وليس إيرادًا.",
            "en": "Gain in P/L, not revenue."
          },
          "ref": "IAS 38:113"
        },
        {
          "item": {
            "ar": "انعدام منفعة مستقبلية",
            "en": "No future benefit"
          },
          "treatment": {
            "ar": "إلغاء الاعتراف بالقيمة الباقية.",
            "en": "Derecognise remaining carrying amount."
          },
          "ref": "IAS 38:112"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "بيع ترخيص بعد الإطفاء",
            "en": "Licence disposal after amortisation"
          },
          "prompt": {
            "ar": "ترخيص جاهز للبيع المباشر، تكلفة 80,000 ريال ومجمع إطفاء 40,000 ولا انخفاض. بيع نقدًا 58,000 مع تكاليف بيع نقدية 3,000. تجاهل الضريبة؛ احسب المكسب وسجل الاستبعاد.",
            "en": "Licence sold directly, cost SAR 80,000, accumulated amortisation 40,000 and no impairment. Cash proceeds 58,000, cash disposal costs 3,000. Ignore tax; calculate gain and record disposal."
          },
          "calculation": [
            {
              "math": "80,000 − 40,000 = 40,000"
            },
            {
              "math": "58,000 − 3,000 = 55,000"
            },
            {
              "math": "55,000 − 40,000 = 15,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "نقدية — متحصلات",
                "en": "Cash — proceeds"
              },
              "debit": 58000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع إطفاء — إلغاء",
                "en": "Accumulated amortisation — remove"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "ترخيص — إلغاء التكلفة",
                "en": "Licence — remove cost"
              },
              "debit": 0,
              "credit": 80000
            },
            {
              "account": {
                "ar": "نقدية — تكلفة استبعاد",
                "en": "Cash — disposal costs"
              },
              "debit": 0,
              "credit": 3000
            },
            {
              "account": {
                "ar": "مكسب الاستبعاد",
                "en": "Disposal gain"
              },
              "debit": 0,
              "credit": 15000
            }
          ],
          "ref": "IAS 38:112–116"
        }
      ],
      "takeaways": [
        {
          "ar": "المكسب ليس الإيراد الإجمالي.",
          "en": "Gain is not gross revenue."
        },
        {
          "ar": "تسوية الإفصاح تربط الافتتاحي بالإقفال.",
          "en": "Disclosure reconciliation links opening and closing."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يلغى الاعتراف عند الاستبعاد أو انعدام المنافع المتوقعة؛ الفرق بين صافي المتحصلات والقيمة الدفترية في الربح لا الإيراد.",
          "en": "Derecognise on disposal or when no future benefits expected; net proceeds less carrying amount goes to profit or loss, not revenue."
        },
        "trap": {
          "ar": "لا تساوِ المتحصلات بمكسب الاستبعاد.",
          "en": "Do not equate proceeds with disposal gain."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القيمة الدفترية",
              "en": "Carrying amount"
            },
            {
              "ar": "صافي المتحصل",
              "en": "Net proceeds"
            },
            {
              "ar": "المكسب",
              "en": "Gain"
            }
          ],
          "why": {
            "ar": "يلغى الأصل ومجمعه بالكامل، ويسجل صافي المكسب 15,000 لا إيراد بيع 58,000.",
            "en": "Remove gross asset and accumulated amortisation; recognise net gain 15,000, not sales revenue 58,000."
          }
        }
      ],
      "exam": {
        "ar": "حدد القاعدة وطبقها على الوقائع ثم اعرض الحساب والقيد والتفسير.",
        "en": "Identify the rule, apply it to facts, then show calculations, entry and explanation."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
