import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual supplementary IAS 7 workbook; preparation of individual and consolidated cash flow statements is excluded by ACCA DipIFR Dec2026–Jun2027 syllabus p6. References: IAS 7, IFRS 18 consequential amendments effective on adoption. No exam models imported. */
export const ias7Topics = [
  {
    "sheet": {
      "id": "ias7-cash-equivalents",
      "title": {
        "ar": "النقدية وما يعادلها",
        "en": "Cash and cash equivalents"
      },
      "summary": {
        "ar": "ابدأ بتحديد رصيد النقد قبل تصنيف التدفقات؛ إعداد قائمة التدفقات خارج نطاق امتحان DipIFR ديسمبر 2026 ويونيو 2027، وهذه مراجعة تكميلية.",
        "en": "Define the cash perimeter before classifying flows. Preparation of the cash flow statement is excluded from the December 2026 and June 2027 DipIFR examination; this is supplementary study."
      },
      "rules": [
        {
          "title": {
            "ar": "النقدية",
            "en": "Cash"
          },
          "detail": {
            "ar": "الصندوق والودائع تحت الطلب.",
            "en": "Cash on hand and demand deposits."
          },
          "ref": "IAS 7:6"
        },
        {
          "title": {
            "ar": "المعادل",
            "en": "Equivalent"
          },
          "detail": {
            "ar": "استثمار قصير الأجل عالي السيولة لمقابلة الالتزامات النقدية القصيرة، قابل للتحويل لمبلغ معلوم مع مخاطر ضئيلة؛ عادة ثلاثة أشهر أو أقل من تاريخ الاقتناء.",
            "en": "Short-term highly liquid investment held for short-term cash commitments, convertible into a known amount with insignificant value risk; normally three months or less from acquisition."
          },
          "ref": "IAS 7:6–7"
        },
        {
          "title": {
            "ar": "السحب على المكشوف",
            "en": "Overdraft"
          },
          "detail": {
            "ar": "يدخل فقط إذا كان مستحقاً عند الطلب وجزءاً متكاملاً من إدارة النقد.",
            "en": "Include only when repayable on demand and integral to cash management."
          },
          "ref": "IAS 7:8"
        }
      ],
      "flow": [
        {
          "ar": "حدد الغرض والأجل والمخاطر",
          "en": "Check purpose, maturity and risk"
        },
        {
          "ar": "حدد السحب المؤهل",
          "en": "Identify qualifying overdraft"
        },
        {
          "ar": "استبعد التحويلات الداخلية",
          "en": "Exclude internal transfers"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "وديعة 60 يوماً",
            "en": "60-day deposit"
          },
          "treatment": {
            "ar": "قد تؤهل إذا تحققت جميع الشروط.",
            "en": "May qualify if all criteria are satisfied."
          },
          "ref": "IAS 7:7"
        },
        {
          "item": {
            "ar": "استثمار أسهم عادي",
            "en": "Ordinary equity investment"
          },
          "treatment": {
            "ar": "ليس معادلاً عادة.",
            "en": "Normally not a cash equivalent."
          },
          "ref": "IAS 7:7"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حدود الرصيد",
            "en": "Cash perimeter"
          },
          "prompt": {
            "ar": "شركة لديها صندوق 8,000، حساب تحت الطلب 72,000، وديعة 60 يوماً مؤهلة 40,000، وديعة ستة أشهر من الاقتناء 90,000، وسحب مكشوف مؤهل 10,000 ريال. كل القيود مسجلة؛ احسب رصيد القائمة.",
            "en": "An entity has SAR 8,000 cash on hand, 72,000 demand deposits, a qualifying 60-day deposit of 40,000, a six-month deposit from acquisition of 90,000 and qualifying overdraft of 10,000. All entries are posted; calculate statement cash."
          },
          "calculation": [
            {
              "math": "8,000 + 72,000 + 40,000 − 10,000 = 110,000"
            },
            {
              "math": "90,000"
            }
          ],
          "journals": [],
          "ref": "IAS 7:6–8"
        }
      ],
      "takeaways": [
        {
          "ar": "التحويل داخل المعادلات ليس تدفقاً",
          "en": "Transfers within cash equivalents are not flows"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "حدود الرصيد تؤثر على جميع الأقسام.",
          "en": "The perimeter affects every section."
        },
        "trap": {
          "ar": "لا تعتبر كل وديعة نقدية.",
          "en": "Do not treat every deposit as cash."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "رصيد النقد والمعادلات",
              "en": "Cash and equivalents"
            },
            {
              "ar": "المستبعد",
              "en": "Excluded"
            }
          ],
          "why": {
            "ar": "لا قيد جديد. الأجل يقاس منذ الاقتناء وليس المدة المتبقية.",
            "en": "No new entry. Maturity is assessed from acquisition, not remaining term."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: حدد قابلية التحويل والسيولة ومخاطر التغير ومدة الاستحقاق من الاقتناء؛ SHOW مكونات النقد واستبعاد الاستثمار غير المؤهل.",
        "en": "Supplementary, not independently examined: Identify convertibility, liquidity, value risk and maturity from acquisition; SHOW cash components and exclude ineligible investments."
      }
    }
  },
  {
    "sheet": {
      "id": "ias7-classification",
      "title": {
        "ar": "تصنيف تشغيل واستثمار وتمويل",
        "en": "Operating, investing and financing classification"
      },
      "summary": {
        "ar": "صنف حركة النقد وفق طبيعتها لا مجرد اسم الحساب.",
        "en": "Classify by the nature of cash movement, not the account name."
      },
      "rules": [
        {
          "title": {
            "ar": "التشغيل",
            "en": "Operating"
          },
          "detail": {
            "ar": "النشاط الرئيسي المولد للإيراد وباقي التدفقات التي لا تنتمي للاستثمار أو التمويل.",
            "en": "Principal revenue-generating activities and flows outside investing and financing."
          },
          "ref": "IAS 7:6,14"
        },
        {
          "title": {
            "ar": "الاستثمار",
            "en": "Investing"
          },
          "detail": {
            "ar": "اقتناء وبيع أصول طويلة الأجل واستثمارات غير المعادلات؛ الإنفاق الاستثماري المؤهل يؤدي إلى أصل معترف به.",
            "en": "Acquisition and disposal of long-term assets and non-equivalent investments; qualifying investing expenditure results in a recognised asset."
          },
          "ref": "IAS 7:16"
        },
        {
          "title": {
            "ar": "التمويل",
            "en": "Financing"
          },
          "detail": {
            "ar": "تغيرات حقوق الملكية المساهمة والاقتراض؛ سداد أصل التزام الإيجار تمويلي.",
            "en": "Changes in contributed equity and borrowings; lease liability principal repayments are financing."
          },
          "ref": "IAS 7:17; IFRS 16:50"
        }
      ],
      "flow": [
        {
          "ar": "هل حدث نقد؟",
          "en": "Did cash move?"
        },
        {
          "ar": "حدد أصل أو تمويل",
          "en": "Identify asset or financing"
        },
        {
          "ar": "الباقي تشغيل",
          "en": "Remaining flows: operating"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إصلاح عادي",
            "en": "Routine repairs"
          },
          "treatment": {
            "ar": "تشغيل لا أصل معترف به.",
            "en": "Operating, no recognised asset."
          },
          "ref": "IAS 7:14"
        },
        {
          "item": {
            "ar": "شراء آلة",
            "en": "Machine acquisition"
          },
          "treatment": {
            "ar": "استثمار إذا سدد النقد.",
            "en": "Investing when cash paid."
          },
          "ref": "IAS 7:16"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ثلاثة أقسام",
            "en": "Three categories"
          },
          "prompt": {
            "ar": "مقبوض العملاء 360,000، موردون 220,000، إصلاح 10,000، شراء آلة 80,000، بيع آلة 25,000، إصدار أسهم 100,000، سداد قرض 30,000؛ جميعها نقداً ومسجلة. صنف واحسب الصافي.",
            "en": "Cash receipts from customers 360,000, supplier payments 220,000, repairs 10,000, machine purchases 80,000, machine sale 25,000, shares issued 100,000, loan principal repayment 30,000; all posted. Classify and total."
          },
          "calculation": [
            {
              "math": "360,000 − 220,000 − 10,000 = 130,000"
            },
            {
              "math": "−80,000 + 25,000 = −55,000"
            },
            {
              "math": "100,000 − 30,000 = 70,000"
            },
            {
              "math": "130,000 − 55,000 + 70,000 = 145,000"
            }
          ],
          "journals": [],
          "ref": "IAS 7:10–17"
        }
      ],
      "takeaways": [
        {
          "ar": "أظهر التدفقات الرئيسية إجمالاً ما لم ينطبق استثناء",
          "en": "Show major classes gross unless an exception applies"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يشرح كل قسم مصدر السيولة واستخدامها.",
          "en": "Each category explains a source or use of liquidity."
        },
        "trap": {
          "ar": "لا تصنف الربح من بيع الأصل كتدفق.",
          "en": "Do not classify profit on disposal as cash."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "التشغيل",
              "en": "Operating"
            },
            {
              "ar": "الاستثمار",
              "en": "Investing"
            },
            {
              "ar": "التمويل",
              "en": "Financing"
            },
            {
              "ar": "صافي الزيادة",
              "en": "Net increase"
            }
          ],
          "why": {
            "ar": "لا قيد جديد؛ هذه إعادة عرض التدفقات الفعلية.",
            "en": "No new entry; presentation of actual flows."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: حدد طبيعة كل تدفق فعلي ثم SHOW التشغيل والاستثمار والتمويل بالإشارات؛ اربط صافي الحركة بالنقد الختامي.",
        "en": "Supplementary, not independently examined: Identify nature of each actual flow then SHOW operating, investing and financing with signs; reconcile net movement to closing cash."
      }
    }
  },
  {
    "sheet": {
      "id": "ias7-direct-method",
      "title": {
        "ar": "الطريقة المباشرة",
        "en": "Direct method"
      },
      "summary": {
        "ar": "اعرض المقبوضات والمدفوعات التشغيلية الفعلية؛ يشجع المعيار الطريقة المباشرة.",
        "en": "Present actual principal operating receipts and payments; the standard encourages the direct method."
      },
      "rules": [
        {
          "title": {
            "ar": "العملاء",
            "en": "Customers"
          },
          "detail": {
            "ar": "حول إيراد الآجل إلى المقبوضات باستخدام حركة العملاء عند غياب فروق أخرى.",
            "en": "Convert credit revenue to receipts using receivables movements when no other differences exist."
          },
          "ref": "IAS 7:18–19"
        },
        {
          "title": {
            "ar": "الموردون",
            "en": "Suppliers"
          },
          "detail": {
            "ar": "ابدأ بتكلفة المبيعات وعدل المخزون والدائنين، مع استبعاد غير النقدي.",
            "en": "Start with cost of sales and adjust inventory and payables, excluding non-cash items."
          },
          "ref": "IAS 7:19"
        }
      ],
      "flow": [
        {
          "ar": "راجع دفتر النقد أو التسوية",
          "en": "Check cash ledger or reconcile"
        },
        {
          "ar": "احسب البنود الكبرى",
          "en": "Calculate major classes"
        },
        {
          "ar": "راجع الصافي",
          "en": "Cross-check the net"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "زيادة العملاء",
            "en": "Receivables increase"
          },
          "treatment": {
            "ar": "تخفض المقبوض مقارنة بالإيراد.",
            "en": "Reduces receipts relative to revenue."
          },
          "ref": "IAS 7:19"
        },
        {
          "item": {
            "ar": "زيادة الموردين",
            "en": "Payables increase"
          },
          "treatment": {
            "ar": "تخفض المدفوع مقارنة بالمشتريات.",
            "en": "Reduces payments relative to purchases."
          },
          "ref": "IAS 7:19"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "من الاستحقاق للنقد",
            "en": "From accrual to cash"
          },
          "prompt": {
            "ar": "مبيعات 500,000، العملاء أول 70,000 وآخر 90,000؛ تكلفة المبيعات 310,000، المخزون أول 40,000 وآخر 50,000، موردون أول 45,000 وآخر 60,000، أجور نقدية 65,000. لا ضريبة أو فروق أخرى. احسب التشغيل؛ القيود مسجلة.",
            "en": "Sales 500,000, opening/closing receivables 70,000/90,000; cost of sales 310,000, inventory 40,000/50,000, payables 45,000/60,000, cash wages 65,000. No tax or other differences. Calculate operating cash; entries posted."
          },
          "calculation": [
            {
              "math": "500,000 + 70,000 − 90,000 = 480,000"
            },
            {
              "math": "310,000 + 50,000 − 40,000 = 320,000"
            },
            {
              "math": "320,000 + 45,000 − 60,000 = 305,000"
            },
            {
              "math": "480,000 − 305,000 − 65,000 = 110,000"
            }
          ],
          "journals": [],
          "ref": "IAS 7:18–19"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تخلط مشتريات المخزون بتكلفة المبيعات",
          "en": "Distinguish purchases from cost of sales"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تظهر الطريقة أين ذهب النقد بدلاً من الربح.",
          "en": "The method shows where cash went, not just profit."
        },
        "trap": {
          "ar": "تجاهل تغير الدائنين يضخم المدفوعات.",
          "en": "Ignoring payables changes overstates payments here."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المقبوضات",
              "en": "Receipts"
            },
            {
              "ar": "المشتريات",
              "en": "Purchases"
            },
            {
              "ar": "الموردون",
              "en": "Supplier payments"
            },
            {
              "ar": "صافي التشغيل",
              "en": "Operating cash"
            }
          ],
          "why": {
            "ar": "لا قيد جديد؛ فروق الاستحقاق هنا مفترضة دون شطب أو استحواذ أو عملة.",
            "en": "No new entry; assumed accrual movements exclude write-offs, acquisitions and currency effects."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: ابدأ بالإيراد والمصروف الاستحقاقي، SHOW تسوية العملاء والموردين والمصروفات المستحقة للوصول للنقد المباشر.",
        "en": "Supplementary, not independently examined: Start with accrual income and expenses, SHOW receivable/payable and accrued-expense adjustments to arrive at direct cash flows."
      }
    }
  },
  {
    "sheet": {
      "id": "ias7-indirect-method",
      "title": {
        "ar": "الطريقة غير المباشرة",
        "en": "Indirect method"
      },
      "summary": {
        "ar": "أزل البنود غير النقدية وآثار الاستحقاق والبنود التي تدفقاتها استثمارية أو تمويلية؛ من تطبيق IFRS18 ابدأ بالربح التشغيلي.",
        "en": "Remove non-cash and accrual effects and items with investing or financing flows; on application of IFRS 18 start with operating profit."
      },
      "rules": [
        {
          "title": {
            "ar": "قبل التعديل",
            "en": "Before amendments"
          },
          "detail": {
            "ar": "تبدأ التسوية من الربح أو الخسارة وفق المتطلبات السابقة.",
            "en": "Reconcile profit or loss under the previous requirements."
          },
          "ref": "IAS 7:18,20"
        },
        {
          "title": {
            "ar": "بعد التعديل",
            "en": "After amendments"
          },
          "detail": {
            "ar": "من تطبيق IFRS 18 للفترات السنوية التي تبدأ في أو بعد 1 يناير 2027، أو تطبيق مبكر، يبدأ المنهج من الربح أو الخسارة التشغيلية.",
            "en": "On applying IFRS 18 for annual periods beginning on or after 1 January 2027, or early application, start from operating profit or loss."
          },
          "ref": "IFRS 18:C1; IAS 7:18,20 amended"
        },
        {
          "title": {
            "ar": "رأس المال العامل",
            "en": "Working capital"
          },
          "detail": {
            "ar": "زيادة الأصل التشغيلي تطرح وزيادة الالتزام التشغيلي تضاف؛ عكس ذلك عند الانخفاض، بعد عزل التحركات غير النقدية.",
            "en": "Operating asset increases are deducted and liability increases added; reverse for decreases, isolating non-cash changes."
          },
          "ref": "IAS 7:20"
        }
      ],
      "flow": [
        {
          "ar": "اختر نقطة البداية الصحيحة",
          "en": "Choose the correct starting subtotal"
        },
        {
          "ar": "اعكس غير النقدي",
          "en": "Reverse non-cash effects"
        },
        {
          "ar": "عدل الاستحقاق",
          "en": "Adjust accruals"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إهلاك",
            "en": "Depreciation"
          },
          "treatment": {
            "ar": "يضاف إذا خفض الربح المستخدم.",
            "en": "Add if deducted in the starting profit."
          },
          "ref": "IAS 7:20"
        },
        {
          "item": {
            "ar": "ربح بيع آلة",
            "en": "Machine disposal gain"
          },
          "treatment": {
            "ar": "يطرح إذا دخل في نقطة البداية؛ حصيلة البيع الاستثمارية تعرض منفصلة.",
            "en": "Deduct if included in starting profit; investing proceeds shown separately."
          },
          "ref": "IAS 7:20"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تسوية 2027",
            "en": "2027 reconciliation"
          },
          "prompt": {
            "ar": "شركة صناعية تطبق IFRS18؛ ربح تشغيلي 185,000 يشمل إهلاك 35,000 وربح بيع آلة 12,000؛ زيادة المخزون 18,000 وزيادة العملاء 24,000 وزيادة الموردين 10,000 وضريبة دخل مدفوعة 20,000. لا فروق أخرى؛ القيود مسجلة.",
            "en": "A manufacturer applies IFRS 18; operating profit 185,000 includes depreciation 35,000 and machine disposal gain 12,000; inventory rises 18,000, receivables 24,000, payables 10,000; income tax paid 20,000. No other differences; entries posted."
          },
          "calculation": [
            {
              "math": "185,000 + 35,000 − 12,000 = 208,000"
            },
            {
              "math": "208,000 − 18,000 − 24,000 + 10,000 = 176,000"
            },
            {
              "math": "176,000 − 20,000 = 156,000"
            }
          ],
          "journals": [],
          "ref": "IAS 7:18,20,35"
        }
      ],
      "takeaways": [
        {
          "ar": "طابق المباشرة وغير المباشرة عند نفس الحقائق",
          "en": "Direct and indirect methods should agree for the same facts"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يفسر الفرق بين الربح والنقد.",
          "en": "Explains the difference between profit and cash."
        },
        "trap": {
          "ar": "لا تطرح الربح الاستثماري إن لم يدخل في نقطة البداية.",
          "en": "Do not deduct an investing gain absent from starting profit."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "قبل رأس المال العامل",
              "en": "Before working capital"
            },
            {
              "ar": "بعد رأس المال العامل",
              "en": "After working capital"
            },
            {
              "ar": "صافي التشغيل",
              "en": "Net operating cash"
            }
          ],
          "why": {
            "ar": "لا قيد جديد؛ لا تضف الإهلاك مرة ثانية إذا لم يخفض نقطة البداية.",
            "en": "No new entry; do not add depreciation twice or if absent from starting profit."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: اذكر هل IFRS18 مطبق؛ اختر مقياس الربح الصحيح ثم SHOW غير النقدي ورأس المال العامل والعناصر المصنفة خارج التشغيل دون ازدواج.",
        "en": "Supplementary, not independently examined: State whether IFRS18 applies; choose correct profit starting point, SHOW noncash, working-capital and non-operating adjustments without duplication."
      }
    }
  },
  {
    "sheet": {
      "id": "ias7-interest-dividends-tax",
      "title": {
        "ar": "الفوائد والتوزيعات والضرائب",
        "en": "Interest, dividends and tax"
      },
      "summary": {
        "ar": "ميز الاختيارات السابقة عن التصنيف المعدل عند تطبيق IFRS18.",
        "en": "Distinguish former choices from amended classifications on applying IFRS 18."
      },
      "rules": [
        {
          "title": {
            "ar": "قبل IFRS18",
            "en": "Before IFRS 18"
          },
          "detail": {
            "ar": "للشركة غير المالية الفوائد المدفوعة تشغيل أو تمويل، والمقبوضة والتوزيعات المقبوضة تشغيل أو استثمار، والتوزيعات المدفوعة تمويل أو تشغيل، مع الثبات والإفصاح المنفصل؛ المؤسسات المالية عادة تشغيل للفوائد والتوزيعات المقبوضة.",
            "en": "Non-financial entities may use operating or financing for interest paid, operating or investing for interest and dividends received, and financing or operating for dividends paid; consistent separate disclosure. Financial institutions normally classify interest and dividends received as operating."
          },
          "ref": "IAS 7:31–34 pre-amendment"
        },
        {
          "title": {
            "ar": "عند تطبيق IFRS18",
            "en": "On applying IFRS 18"
          },
          "detail": {
            "ar": "لمن لا يمارس الاستثمار في الأصول أو تمويل العملاء نشاطاً رئيسياً: الفوائد والتوزيعات المقبوضة استثمار، والفوائد والتوزيعات المدفوعة تمويل. للأنشطة الرئيسية المحددة تطبق قواعد التصنيف الخاصة بكل بند وفق ارتباطه بتصنيف الدخل والمصروف في IFRS18، لا هذه القاعدة الآلية؛ التوزيعات المدفوعة تمويل للجميع.",
            "en": "Without specified main investing or customer-financing activities, interest and dividends received are investing and interest and dividends paid financing. Entities with specified main business activities apply the specific item-by-item rules based on IFRS 18 income/expense classification, not this blanket rule; dividends paid are financing for all."
          },
          "ref": "IAS 7:31–34D amended"
        },
        {
          "title": {
            "ar": "ضريبة الدخل",
            "en": "Income taxes"
          },
          "detail": {
            "ar": "تشغيل إلا إذا أمكن تحديد تدفق الضريبة مباشرة في استثمار أو تمويل؛ تعرض منفصلة.",
            "en": "Operating unless specifically identifiable with investing or financing; disclose separately."
          },
          "ref": "IAS 7:35–36"
        }
      ],
      "flow": [
        {
          "ar": "حدد سنة التطبيق والنشاط",
          "en": "Identify adoption period and business"
        },
        {
          "ar": "صنف كل نوع على حدة",
          "en": "Classify each item separately"
        },
        {
          "ar": "أظهر الضريبة منفصلة",
          "en": "Show tax separately"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "فائدة مدفوعة مرسملة",
            "en": "Capitalised interest paid"
          },
          "treatment": {
            "ar": "إجمالي الفائدة المدفوعة يفصح عنه حتى لو رُسمل جزء منها؛ التصنيف وفق المتطلبات المعمول بها.",
            "en": "Disclose total interest paid even if part was capitalised; classify under applicable requirements."
          },
          "ref": "IAS 7:32"
        },
        {
          "item": {
            "ar": "ضريبة بيع أصل محددة",
            "en": "Identifiable asset-sale tax"
          },
          "treatment": {
            "ar": "استثمار إذا كان التحديد المباشر ممكناً.",
            "en": "Investing if specifically identifiable."
          },
          "ref": "IAS 7:35"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "انتقال التصنيف",
            "en": "Classification transition"
          },
          "prompt": {
            "ar": "شركة صناعية دون نشاط رئيسي محدد: فوائد مدفوعة 24,000، فوائد مقبوضة 8,000، توزيعات مقبوضة 5,000، توزيعات مدفوعة 30,000. في 2026 قبل IFRS18 تصنف الفوائد والتوزيعات المقبوضة والمدفوعة جميعاً تشغيلية وفق سياسة ثابتة. قارن عند التطبيق في 2027 بنفس التدفقات.",
            "en": "Manufacturer with no specified main business activities: interest paid 24,000, interest received 8,000, dividends received 5,000, dividends paid 30,000. Pre-IFRS18 in 2026, all were operating under its consistent policy. Compare on application in 2027 using identical flows."
          },
          "calculation": [
            {
              "math": "−24,000 + 8,000 + 5,000 − 30,000 = −41,000"
            },
            {
              "math": "8,000 + 5,000 = 13,000"
            },
            {
              "math": "−24,000 − 30,000 = −54,000"
            },
            {
              "math": "0 + 13,000 − 54,000 = −41,000"
            }
          ],
          "journals": [],
          "ref": "IAS 7:31–34D; IFRS 18:C1–C2"
        },
        {
          "title": {
            "ar": "ضريبة محددة",
            "en": "Identifiable tax"
          },
          "prompt": {
            "ar": "دفعت شركة 40,000 ضريبة دخل؛ منها 7,000 ترتبط مباشرة ببيع مبنى استثماري ويمكن تحديدها. الباقي غير قابل للتخصيص المباشر. جميع المدفوعات مسجلة.",
            "en": "Company pays 40,000 income tax; 7,000 is specifically identifiable with disposal of an investment building. The rest cannot be directly allocated. All payments posted."
          },
          "calculation": [
            {
              "math": "−(40,000 − 7,000) = −33,000"
            },
            {
              "math": "−7,000"
            },
            {
              "math": "−33,000 − 7,000 = −40,000"
            }
          ],
          "journals": [],
          "ref": "IAS 7:35–36"
        }
      ],
      "takeaways": [
        {
          "ar": "راجع تاريخ تطبيق IFRS18 لا تاريخ السنة وحده",
          "en": "Check IFRS 18 adoption, not calendar year alone"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التصنيف يغير مقاييس التشغيل لا إجمالي النقد.",
          "en": "Classification changes operating metrics, not total cash."
        },
        "trap": {
          "ar": "تجنب تعميم قاعدة الشركات الصناعية على البنوك.",
          "en": "Do not generalise industrial-company rules to banks."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "تشغيل قبل",
              "en": "Operating before"
            },
            {
              "ar": "استثمار بعد",
              "en": "Investing after"
            },
            {
              "ar": "تمويل بعد",
              "en": "Financing after"
            },
            {
              "ar": "صافي بعد",
              "en": "Net after"
            }
          ],
          "why": {
            "ar": "لا قيد جديد؛ إعادة التصنيف لا تغير النقد الكلي. طبق قواعد الانتقال الفعلية على المقارنات عند إعداد التقارير.",
            "en": "No new entry; reclassification leaves total cash unchanged. Apply actual transition requirements to comparatives in reporting."
          }
        },
        {
          "steps": [
            {
              "ar": "تشغيل",
              "en": "Operating"
            },
            {
              "ar": "استثمار",
              "en": "Investing"
            },
            {
              "ar": "الإجمالي",
              "en": "Total"
            }
          ],
          "why": {
            "ar": "لا قيد إضافي؛ أفصح عن إجمالي الضريبة المدفوعة عند توزيعها على أكثر من قسم.",
            "en": "No additional entry; disclose total tax paid when allocated to multiple categories."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: اكتب النظام قبل وبعد تطبيق IFRS18؛ SHOW الفوائد والتوزيعات والضرائب بحسب الوقائع ونشاط المنشأة، مع تحقق ثبات مجموع النقد.",
        "en": "Supplementary, not independently examined: State pre/post IFRS18 rules; SHOW interest, dividends and taxes by facts and entity activities, checking total cash is unchanged."
      }
    }
  },
  {
    "sheet": {
      "id": "ias7-acquisition-disposal",
      "title": {
        "ar": "الاستحواذ والتخارج",
        "en": "Obtaining and losing control"
      },
      "summary": {
        "ar": "اعرض النقد المدفوع أو المقبوض للحصول على السيطرة أو فقدها منفصلاً ضمن الاستثمار وبالصافي من نقدية الوحدة.",
        "en": "Show cash paid or received for obtaining or losing control separately in investing, net of the business's cash."
      },
      "rules": [
        {
          "title": {
            "ar": "السيطرة",
            "en": "Control"
          },
          "detail": {
            "ar": "اقتناء أو فقدان السيطرة على وحدات أعمال تدفق استثماري منفصل، صافٍ من نقد ومعادلات الوحدة.",
            "en": "Obtaining or losing control of businesses is separately presented in investing, net of their cash equivalents."
          },
          "ref": "IAS 7:39–42"
        },
        {
          "title": {
            "ar": "دون فقد السيطرة",
            "en": "No loss of control"
          },
          "detail": {
            "ar": "تغير ملكية التابعة دون فقد السيطرة تدفق تمويلي، إلا استثناءات المنشآت الاستثمارية.",
            "en": "Changes in ownership without loss of control are financing cash flows, subject to investment entity exceptions."
          },
          "ref": "IAS 7:42A–42B"
        }
      ],
      "flow": [
        {
          "ar": "حدد هل تغيرت السيطرة",
          "en": "Check whether control changed"
        },
        {
          "ar": "افصل المقابل النقدي وغير النقدي",
          "en": "Separate cash and non-cash consideration"
        },
        {
          "ar": "اطرح نقد الوحدة",
          "en": "Deduct the business's cash"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مقابل أسهم",
            "en": "Share consideration"
          },
          "treatment": {
            "ar": "معاملة غير نقدية لا تدخل التدفق.",
            "en": "Non-cash consideration excluded from cash flows."
          },
          "ref": "IAS 7:43"
        },
        {
          "item": {
            "ar": "شراء حصة إضافية بعد السيطرة",
            "en": "Additional interest after control"
          },
          "treatment": {
            "ar": "تمويل وفق الحالة المعتادة.",
            "en": "Financing in the ordinary case."
          },
          "ref": "IAS 7:42A"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "اقتناء شركة",
            "en": "Acquire a business"
          },
          "prompt": {
            "ar": "دفعت الأم 420,000 نقداً وأصدرت أسهماً بقيمة 80,000 للحصول على السيطرة؛ النقد المكتسب 55,000. لاحقاً دفعت 30,000 لحصة إضافية دون تغيير السيطرة. القيود مسجلة.",
            "en": "Parent pays cash 420,000 and issues shares worth 80,000 to gain control; cash acquired 55,000. Subsequently pays 30,000 for an additional interest without changing control. Entries posted."
          },
          "calculation": [
            {
              "math": "−420,000 + 55,000 = −365,000"
            },
            {
              "math": "80,000"
            },
            {
              "math": "−30,000"
            }
          ],
          "journals": [],
          "ref": "IAS 7:39–43"
        },
        {
          "title": {
            "ar": "فقد السيطرة",
            "en": "Loss of control"
          },
          "prompt": {
            "ar": "باع كيان تابعته مقابل 310,000 نقداً؛ نقد التابعة عند التخارج 45,000. لا حصة متبقية، القيود مسجلة.",
            "en": "Entity sells subsidiary for 310,000 cash; subsidiary holds 45,000 cash on disposal. No retained interest, entries posted."
          },
          "calculation": [
            {
              "math": "310,000 − 45,000 = 265,000"
            }
          ],
          "journals": [],
          "ref": "IAS 7:39–42"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تجمع اقتناء وفقد السيطرة في بند صافي واحد",
          "en": "Do not offset obtaining and losing control in one net line"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "نقد الوحدة المكتسبة موجود داخل المجموعة بعد السيطرة.",
          "en": "Acquired cash enters the group on obtaining control."
        },
        "trap": {
          "ar": "لا تعامل كامل المقابل غير النقدي كتدفق.",
          "en": "Do not treat non-cash consideration as cash."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الاستثمار عند السيطرة",
              "en": "Investing on acquisition"
            },
            {
              "ar": "مقابل غير نقدي",
              "en": "Non-cash consideration"
            },
            {
              "ar": "التمويل لحصة إضافية",
              "en": "Financing additional interest"
            }
          ],
          "why": {
            "ar": "لا قيد جديد؛ أفصح عن المقابل والأرصدة المكتسبة وفق المعيار، والأسهم غير النقدية خارج القائمة.",
            "en": "No new entry; disclose consideration and acquired balances as required; non-cash shares remain outside the statement."
          }
        },
        {
          "steps": [
            {
              "ar": "الصافي الاستثماري",
              "en": "Net investing inflow"
            }
          ],
          "why": {
            "ar": "لا قيد جديد؛ هذا التدفق ليس ربح التخارج المحاسبي.",
            "en": "No new entry; this cash flow is not the accounting disposal gain."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: حدد اكتساب أو فقد السيطرة وافصل التغير مع بقاء السيطرة؛ SHOW النقد المدفوع/المقبوض ناقص نقد التابعة واستبعد المقابل غير النقدي.",
        "en": "Supplementary, not independently examined: Identify acquisition/loss of control separately from ownership changes retaining control; SHOW cash consideration net of subsidiary cash; exclude noncash consideration."
      }
    }
  },
  {
    "sheet": {
      "id": "ias7-foreign-currency",
      "title": {
        "ar": "التدفقات بالعملة الأجنبية",
        "en": "Foreign currency cash flows"
      },
      "summary": {
        "ar": "حول التدفقات بسعر تاريخ الحركة؛ أثر تغير سعر الصرف على النقد يعرض منفصلاً لتسوية أول وآخر الفترة.",
        "en": "Translate flows at transaction-date rates; show exchange-rate effects on cash separately to reconcile opening and closing balances."
      },
      "rules": [
        {
          "title": {
            "ar": "سعر الحركة",
            "en": "Transaction rate"
          },
          "detail": {
            "ar": "يجوز معدل يقارب الأسعار الفعلية عند ملاءمته، وليس سعر الإقفال لجميع التدفقات.",
            "en": "An appropriate approximation of actual rates may be used, not a blanket closing rate."
          },
          "ref": "IAS 7:25–27"
        },
        {
          "title": {
            "ar": "أثر الصرف",
            "en": "Exchange effect"
          },
          "detail": {
            "ar": "الأرباح والخسائر غير المحققة ليست تدفقات؛ أثر الصرف على النقد يظهر منفصلاً خارج الأقسام الثلاثة.",
            "en": "Unrealised gains and losses are not cash flows; the exchange effect on cash is separate from the three categories."
          },
          "ref": "IAS 7:28"
        }
      ],
      "flow": [
        {
          "ar": "حول المقبوض والمدفوع",
          "en": "Translate receipts and payments"
        },
        {
          "ar": "احسب نقد الإقفال",
          "en": "Calculate closing cash"
        },
        {
          "ar": "استخرج فرق الصرف",
          "en": "Derive exchange effect"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "رصيد نقد أجنبي",
            "en": "Foreign cash balance"
          },
          "treatment": {
            "ar": "يترجم بسعر الإقفال وفق IAS21.",
            "en": "Translate at closing rate under IAS 21."
          },
          "ref": "IAS 7:28; IAS 21:23"
        },
        {
          "item": {
            "ar": "فرق صرف غير نقدي",
            "en": "Non-cash FX difference"
          },
          "treatment": {
            "ar": "ليس تدفقاً تشغيلياً مستقلاً.",
            "en": "Not a separate operating cash flow."
          },
          "ref": "IAS 7:28"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "محفظة دولار",
            "en": "USD cash reconciliation"
          },
          "prompt": {
            "ar": "محفظة بالدولار أول الفترة 10,000 بسعر 3.60 ريال؛ قبض عميل 4,000 بسعر 3.70؛ دفع مورد 2,000 بسعر 3.80؛ سعر الإقفال 3.90. لا حركة أخرى؛ القيود مسجلة.",
            "en": "USD cash account opens at USD10,000 at SAR3.60; customer receipt USD4,000 at 3.70; supplier payment USD2,000 at 3.80; closing rate 3.90. No other movements; entries posted."
          },
          "calculation": [
            {
              "math": "10,000 × 3.60 = 36,000"
            },
            {
              "math": "4,000 × 3.70 − 2,000 × 3.80 = 7,200"
            },
            {
              "math": "(10,000 + 4,000 − 2,000) × 3.90 = 46,800"
            },
            {
              "math": "46,800 − 36,000 − 7,200 = 3,600"
            }
          ],
          "journals": [],
          "ref": "IAS 7:25–28"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تستبدل التدفقات بترجمة الرصيد",
          "en": "Do not replace cash flows with balance translation"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يفصل تغير سعر العملة عن حركة النقد الفعلية.",
          "en": "Separates exchange-rate changes from actual cash movements."
        },
        "trap": {
          "ar": "قد يتغير رصيد النقد دون تدفق.",
          "en": "Cash balance may change without a cash flow."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الافتتاح",
              "en": "Opening"
            },
            {
              "ar": "التشغيل",
              "en": "Operating"
            },
            {
              "ar": "الإقفال",
              "en": "Closing"
            },
            {
              "ar": "أثر الصرف",
              "en": "Exchange effect"
            }
          ],
          "why": {
            "ar": "لا قيد جديد؛ فرق التسوية يعرض منفصلاً عن التدفق التشغيلي.",
            "en": "No new entry; the reconciliation effect is separate from operating cash."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: SHOW التدفقات بسعر تاريخ الحركة أو تقريب مناسب، والنقد الختامي بسعر الإقفال؛ أثبت فرق العملة منفصلاً عن الأقسام الثلاثة.",
        "en": "Supplementary, not independently examined: SHOW flows at transaction rates or appropriate approximation, closing cash at closing rate; reconcile FX effect separately from the three categories."
      }
    }
  },
  {
    "sheet": {
      "id": "ias7-noncash-financing",
      "title": {
        "ar": "غير النقدي وتسوية التمويل",
        "en": "Non-cash items and financing reconciliation"
      },
      "summary": {
        "ar": "استبعد الحركات غير النقدية من القائمة مع إفصاح مناسب، واشرح تغير الالتزامات التمويلية.",
        "en": "Exclude non-cash movements from the statement with appropriate disclosure and explain changes in financing liabilities."
      },
      "rules": [
        {
          "title": {
            "ar": "غير النقدي",
            "en": "Non-cash"
          },
          "detail": {
            "ar": "التحويل من دين لأسهم، أو اقتناء أصل بالتزام إيجار دون نقد، لا يدخلان القائمة.",
            "en": "Debt-to-equity conversion and acquiring an asset through a lease liability without cash do not enter the statement."
          },
          "ref": "IAS 7:43–44"
        },
        {
          "title": {
            "ar": "التزامات التمويل",
            "en": "Financing liabilities"
          },
          "detail": {
            "ar": "اشرح التغيرات النقدية وغير النقدية، ومنها الصرف والقيمة العادلة وتغير السيطرة؛ التسوية بين الأرصدة وسيلة مناسبة.",
            "en": "Explain cash and non-cash changes, including FX, fair value and control changes; a reconciliation of balances is one suitable method."
          },
          "ref": "IAS 7:44A–44E"
        },
        {
          "title": {
            "ar": "ترتيبات تمويل الموردين",
            "en": "Supplier finance"
          },
          "detail": {
            "ar": "افصح عن شروط الترتيبات وأرصدة الالتزامات ومواقعها وآجال السداد ذات الصلة والتغيرات غير النقدية؛ لا تفترض تصنيفاً آلياً.",
            "en": "Disclose arrangement terms, liability balances and line items, relevant due-date ranges and non-cash changes; do not presume an automatic classification."
          },
          "ref": "IAS 7:44F–44H"
        }
      ],
      "flow": [
        {
          "ar": "افصل المدفوع والمقبوض",
          "en": "Separate cash flows"
        },
        {
          "ar": "احصر الحركات غير النقدية",
          "en": "Identify non-cash movements"
        },
        {
          "ar": "طابق رصيد الالتزام",
          "en": "Reconcile liability balances"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "بدء إيجار بلا دفعة",
            "en": "Lease inception without payment"
          },
          "treatment": {
            "ar": "لا تدفق عند البداية؛ أصل الالتزام المدفوع لاحقاً تمويل.",
            "en": "No inception cash flow; later principal payment is financing."
          },
          "ref": "IAS 7:43; IFRS 16:50"
        },
        {
          "item": {
            "ar": "زيادة قرض بسبب صرف",
            "en": "Loan FX increase"
          },
          "treatment": {
            "ar": "تغير غير نقدي ضمن التسوية.",
            "en": "Non-cash change in financing reconciliation."
          },
          "ref": "IAS 7:44B"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "قروض وتسوية",
            "en": "Borrowing roll-forward"
          },
          "prompt": {
            "ar": "قروض أول 250,000؛ اقتراض نقدي 100,000؛ سداد أصل 60,000؛ فرق عملة يزيد الالتزام 8,000؛ تحويل 20,000 من الدين إلى أسهم. لا فروق أخرى والفوائد غير واردة؛ القيود مسجلة.",
            "en": "Opening borrowings 250,000; cash borrowing 100,000; principal repayment 60,000; FX increases liability by 8,000; debt-to-equity conversion 20,000. No other movements, interest not provided; entries posted."
          },
          "calculation": [
            {
              "math": "100,000 − 60,000 = 40,000"
            },
            {
              "math": "8,000 − 20,000 = −12,000"
            },
            {
              "math": "250,000 + 40,000 − 12,000 = 278,000"
            }
          ],
          "journals": [],
          "ref": "IAS 7:44A–44E"
        },
        {
          "title": {
            "ar": "بدء إيجار",
            "en": "Lease commencement"
          },
          "prompt": {
            "ar": "أثبتت شركة أصل حق استخدام والتزام إيجار 120,000 دون نقد في البداية. لاحقاً دفعت 32,000 منها أصل التزام 24,000 وفائدة 8,000. تطبق IFRS18 ولا نشاط رئيسي محدد. القيود مسجلة.",
            "en": "Entity recognises a right-of-use asset and lease liability of 120,000 without inception cash. Later pays 32,000 comprising principal 24,000 and interest 8,000. It applies IFRS 18 with no specified main business activity. Entries posted."
          },
          "calculation": [
            {
              "math": "120,000"
            },
            {
              "math": "−24,000 − 8,000 = −32,000"
            },
            {
              "math": "120,000 − 24,000 = 96,000"
            }
          ],
          "journals": [],
          "ref": "IAS 7:43; IFRS 16:50"
        }
      ],
      "takeaways": [
        {
          "ar": "فصل الإفصاح غير النقدي عن جدول التدفقات",
          "en": "Separate non-cash disclosure from cash flow schedule"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "لا يساوي تغير الالتزام التدفق وحده.",
          "en": "Liability changes are not equal to cash flows alone."
        },
        "trap": {
          "ar": "لا تدرج كامل أصل الإيجار في الاستثمار.",
          "en": "Do not include the entire leased asset as investing cash."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي التمويل النقدي",
              "en": "Net financing cash"
            },
            {
              "ar": "غير النقدي",
              "en": "Non-cash movements"
            },
            {
              "ar": "القرض آخر الفترة",
              "en": "Closing borrowings"
            }
          ],
          "why": {
            "ar": "لا قيد جديد؛ التسوية تفسر زيادة الالتزام 28,000 رغم تدفق التمويل 40,000.",
            "en": "No new entry; reconciliation explains the liability increase of 28,000 despite financing cash of 40,000."
          }
        },
        {
          "steps": [
            {
              "ar": "غير نقدي عند البداية",
              "en": "Non-cash at inception"
            },
            {
              "ar": "التدفق التمويلي",
              "en": "Financing flow"
            },
            {
              "ar": "الالتزام المتبقي (لا تعديلات أخرى)",
              "en": "Closing liability (no other adjustments)"
            }
          ],
          "why": {
            "ar": "لا قيد جديد؛ قيمة الأصل الأولية ليست شراء نقدياً.",
            "en": "No new entry; initial asset recognition is not a cash purchase."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: افصل التدفقات التمويلية الفعلية من عقود الإيجار والاقتراض عن الالتزامات المنشأة دون نقد؛ SHOW تسوية الرصيد النقدية وغير النقدية.",
        "en": "Supplementary, not independently examined: Separate actual lease/borrowing flows from liabilities created without cash; SHOW cash and noncash liability reconciliation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias7-reconciliation-disclosures",
      "title": {
        "ar": "التسوية والإفصاحات",
        "en": "Reconciliation and disclosures"
      },
      "summary": {
        "ar": "طابق النقد أول وآخر الفترة وفسر القيود والسياسات والرصيد غير المتاح.",
        "en": "Reconcile opening and closing cash and explain restrictions, policies and unavailable balances."
      },
      "rules": [
        {
          "title": {
            "ar": "مكونات النقد",
            "en": "Cash components"
          },
          "detail": {
            "ar": "افصح عن المكونات وسياسة تحديدها وطابق مبلغ القائمة بمقابله في قائمة المركز المالي.",
            "en": "Disclose components and determination policy, reconciling statement cash to equivalent financial-position items."
          },
          "ref": "IAS 7:45–47"
        },
        {
          "title": {
            "ar": "نقد غير متاح",
            "en": "Unavailable cash"
          },
          "detail": {
            "ar": "أفصح عن الأرصدة المهمة غير المتاحة لاستخدام المجموعة مع تعليق الإدارة؛ القيود لا تستبعد الوديعة تحت الطلب تلقائياً إذا ظلت نقداً بطبيعتها.",
            "en": "Disclose significant balances unavailable to the group with management commentary; restrictions do not automatically remove a demand deposit that remains cash by nature."
          },
          "ref": "IAS 7:48"
        },
        {
          "title": {
            "ar": "العرض الإجمالي",
            "en": "Gross presentation"
          },
          "detail": {
            "ar": "اعرض الفئات الرئيسية إجمالاً ما لم تنطبق الاستثناءات المحددة للعرض الصافي.",
            "en": "Show major classes gross unless specific net-presentation exceptions apply."
          },
          "ref": "IAS 7:21–24"
        }
      ],
      "flow": [
        {
          "ar": "اجمع الأقسام الثلاثة",
          "en": "Sum all three categories"
        },
        {
          "ar": "أضف أثر العملة",
          "en": "Add currency effect"
        },
        {
          "ar": "طابق الرصيد وافصح",
          "en": "Reconcile and disclose"
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مقبوض نيابة عن عميل",
            "en": "Receipt on behalf of customer"
          },
          "treatment": {
            "ar": "قد يكون صافياً إذا كانت التدفقات تعكس نشاط العميل لا المنشأة.",
            "en": "May be net if reflecting the customer's rather than entity's activities."
          },
          "ref": "IAS 7:22"
        },
        {
          "item": {
            "ar": "رصيد مقيد",
            "en": "Restricted balance"
          },
          "treatment": {
            "ar": "حدد طبيعته أولاً ثم الإفصاح المناسب.",
            "en": "Determine its nature first, then appropriate disclosures."
          },
          "ref": "IAS 7:48"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "اختبار الإقفال",
            "en": "Closing balance check"
          },
          "prompt": {
            "ar": "النقد أول الفترة 90,000؛ تشغيل 75,000، استثمار سالب 48,000، تمويل سالب 12,000، أثر العملة موجب 2,000. قائمة المركز: صندوق وودائع تحت الطلب 87,000، معادل مؤهل 25,000، سحب على المكشوف مؤهل 5,000. القيود مسجلة.",
            "en": "Opening cash 90,000; operating 75,000, investing negative 48,000, financing negative 12,000, FX positive 2,000. Balance sheet: cash and demand deposits 87,000, qualifying equivalent 25,000, qualifying overdraft 5,000. Entries posted."
          },
          "calculation": [
            {
              "math": "75,000 − 48,000 − 12,000 = 15,000"
            },
            {
              "math": "90,000 + 15,000 + 2,000 = 107,000"
            },
            {
              "math": "87,000 + 25,000 − 5,000 = 107,000"
            },
            {
              "math": "107,000 − 107,000 = 0"
            }
          ],
          "journals": [],
          "ref": "IAS 7:45–47"
        }
      ],
      "takeaways": [
        {
          "ar": "الفرق الصفري شرط تحقق وليس ضمان تصنيف",
          "en": "Zero difference is a check, not proof of classification"
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "ترتبط القائمة بالمركز المالي مع حدود نقد معرفة.",
          "en": "The statement connects to financial position using a defined cash perimeter."
        },
        "trap": {
          "ar": "لا تجعل الفرق المجهول بنداً تشغيلياً لإجبار القائمة على التوازن.",
          "en": "Do not plug unexplained differences into operating cash."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي التدفقات",
              "en": "Net flows"
            },
            {
              "ar": "نقد الإقفال",
              "en": "Closing cash"
            },
            {
              "ar": "تسوية المركز المالي",
              "en": "Balance sheet reconciliation"
            },
            {
              "ar": "فرق التحقق",
              "en": "Check difference"
            }
          ],
          "why": {
            "ar": "لا قيد جديد؛ التوافق دليل حسابي لا يثبت صحة كل تصنيف بمفرده.",
            "en": "No new entry; arithmetic agreement alone does not establish correct classification."
          }
        }
      ],
      "exam": {
        "ar": "مراجعة إثرائية خارج نطاق الامتحان المستقل: SHOW أول النقد والحركات الثلاث وأثر الصرف وآخر النقد، وطابق مع المركز المالي؛ اشرح الإفصاحات ولا تفترض قيداً جديداً.",
        "en": "Supplementary, not independently examined: SHOW opening cash, three categories, FX effect and closing cash matched to financial position; explain disclosures without inventing entries."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
