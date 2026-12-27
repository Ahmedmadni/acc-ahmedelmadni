import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IAS 32 study cases (issuer perspective unless stated).
 * Primary references: IAS 32, IFRS 9 and IFRS 7 issued standards; ACCA DipIFR B7 (Dec 2026–Jun 2027).
 * No past/mock exam paper material is imported or changed. */
export const ias32Topics = [
  {
    "sheet": {
      "id": "ias32-definitions",
      "title": {
        "ar": "التعريفات: العقد وما ينشأ عنه",
        "en": "Definitions: contracts and their resulting instruments"
      },
      "summary": {
        "ar": "الأداة المالية عقد ينشئ أصلًا ماليًا لطرف والتزامًا ماليًا أو أداة حقوق ملكية للطرف المقابل. ابدأ من الحقوق والالتزامات لا من اسم الحساب.",
        "en": "A financial instrument creates a financial asset for one party and a financial liability or equity instrument for the other. Start with contractual rights and duties, not the account label."
      },
      "rules": [
        {
          "title": {
            "ar": "الأصل المالي",
            "en": "Financial asset"
          },
          "detail": {
            "ar": "النقدية أو أداة حقوق ملكية لمنشأة أخرى أو حق تعاقدي في قبض نقدية أو أصل مالي آخر، أو تبادل في ظروف مواتية؛ وقد يشمل عقودًا محددة على أدوات المنشأة نفسها.",
            "en": "Cash, another entity’s equity instrument, a contractual right to receive cash or another financial asset, or a favourable exchange; certain contracts on own equity also qualify."
          },
          "ref": "IAS 32:11"
        },
        {
          "title": {
            "ar": "الالتزام والأداة الرأسمالية",
            "en": "Liability and equity"
          },
          "detail": {
            "ar": "الالتزام يتضمن التزامًا تعاقديًا بتسليم نقدية أو أصل مالي آخر، أو تبادل غير مواتٍ أو بعض عقود التسوية بالأسهم الذاتية؛ وحقوق الملكية حصة متبقية بعد خصم الالتزامات.",
            "en": "A liability involves a contractual duty to deliver cash or another financial asset, an unfavourable exchange, or certain own-share settlement contracts; equity evidences a residual interest after liabilities."
          },
          "ref": "IAS 32:11, 15–16"
        },
        {
          "title": {
            "ar": "ليست كل الأصول والالتزامات أدوات مالية",
            "en": "Not all assets and liabilities are instruments"
          },
          "detail": {
            "ar": "المخزون والمقدمات مقابل السلع لا تنشئ حقًا تعاقديًا في النقد؛ والضرائب الناشئة من القانون لا من عقد ليست أدوات مالية لهذا السبب.",
            "en": "Inventory and prepayments for goods do not create contractual cash rights; statutory taxes do not arise from contracts and are not financial instruments for that reason."
          },
          "ref": "IAS 32:AG10–AG12"
        }
      ],
      "flow": [
        {
          "ar": "حدد العقد والطرف الذي تُعد قوائمه.",
          "en": "Identify the contract and whose statements are being prepared."
        },
        {
          "ar": "اختبر وجود حق نقدي أو التزام نقدي أو حصة متبقية.",
          "en": "Test for a cash right, cash duty or residual interest."
        },
        {
          "ar": "بعد التصنيف انتقل إلى IFRS 9 للقياس وIFRS 7 للإفصاح عند انطباقهما.",
          "en": "After classification, consider IFRS 9 measurement and IFRS 7 disclosure where applicable."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "ذمم مدينة للعميل",
            "en": "Trade receivable"
          },
          "treatment": {
            "ar": "أصل مالي لأن للمورد حقًا تعاقديًا في النقد.",
            "en": "Financial asset: the supplier has a contractual cash right."
          },
          "ref": "IAS 32:11"
        },
        {
          "item": {
            "ar": "مقدم لدى مورد لتسلم بضاعة",
            "en": "Prepayment for goods"
          },
          "treatment": {
            "ar": "أصل غير مالي إذا كان حق الاستلام سلعة لا نقدية.",
            "en": "Non-financial asset if the right is to receive goods, not cash."
          },
          "ref": "IAS 32:AG11"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "عقد قرض بسيط من منظور الطرفين",
            "en": "One loan from both parties’ perspectives"
          },
          "prompt": {
            "ar": "أقرضت منشأة «أ» منشأة «ب» نقدًا بمبلغ 50,000 ريال بقرض لمدة عام بفائدة سوقية. افترض أن القيمة العادلة تساوي النقد المحول ولا تكاليف؛ استبعد قيد انخفاض القيمة فقط لتوضيح التصنيف. حدّد الأداة لكل طرف وسجل لحظة منح القرض فقط.",
            "en": "Entity A advances SAR 50,000 in cash to entity B for one year at a market interest rate. Assume fair value equals cash advanced at inception, no fees; omit impairment solely in this classification illustration. Identify each party's instrument and record inception only."
          },
          "calculation": [
            {
              "math": "50,000 × 1 = 50,000"
            },
            {
              "math": "50,000 × 1 = 50,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أ: قرض مستحق القبض",
                "en": "A: Loan receivable"
              },
              "debit": 50000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أ: نقدية",
                "en": "A: Cash"
              },
              "debit": 0,
              "credit": 50000
            },
            {
              "account": {
                "ar": "ب: نقدية",
                "en": "B: Cash"
              },
              "debit": 50000,
              "credit": 0
            },
            {
              "account": {
                "ar": "ب: قرض مستحق الدفع",
                "en": "B: Loan payable"
              },
              "debit": 0,
              "credit": 50000
            }
          ],
          "ref": "IAS 32:11; IFRS 9:5.1.1"
        }
      ],
      "takeaways": [
        {
          "ar": "اشرح الفرق بين التصنيف في IAS 32 والقياس في IFRS 9.",
          "en": "Separate IAS 32 presentation from IFRS 9 measurement."
        },
        {
          "ar": "قد يكون الأصل المالي نقدية دون أن يكون استثمارًا.",
          "en": "Cash itself may be a financial asset without being an investment."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تعريف العقد يحدد طبيعة البند وموقعه في القوائم.",
          "en": "The contractual definition determines the nature and placement of the item."
        },
        "trap": {
          "ar": "شراء سلعة لا يجعل المورد أصلًا ماليًا تلقائيًا.",
          "en": "Buying goods does not automatically make the supplier balance a financial asset."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "حق أ في أصل مالي",
              "en": "A's financial asset"
            },
            {
              "ar": "واجب ب التعاقدي",
              "en": "B's contractual obligation"
            }
          ],
          "why": {
            "ar": "حق «أ» في تحصيل النقد يطابق واجب «ب» في الدفع. ليس القرض حقوق ملكية للمقترض، ولا تمثل القيود أعلاه قيدًا واحدًا في دفاتر منشأة واحدة.",
            "en": "A’s cash claim corresponds to B’s payment duty. The borrower’s loan is not equity; the entries above belong to two separate entities."
          }
        }
      ],
      "exam": {
        "ar": "ابدأ بعبارة: من منظور المنشأة ... ينشأ حق/التزام تعاقدي في ... ثم صنّف وعلل.",
        "en": "Start: from the entity’s perspective, a contractual right/duty to ... arises; then classify and explain."
      }
    }
  },
  {
    "sheet": {
      "id": "ias32-liability-equity-preference",
      "title": {
        "ar": "التزام أم حقوق ملكية؟ الأسهم الممتازة",
        "en": "Liability or equity? Preference shares"
      },
      "summary": {
        "ar": "العبرة بجوهر العقد، ولا يحوّل اسم «سهم» التزام السداد الإلزامي إلى حقوق ملكية.",
        "en": "Substance governs: calling an instrument a share does not turn mandatory repayment into equity."
      },
      "rules": [
        {
          "title": {
            "ar": "حق غير مشروط لتجنب النقدية",
            "en": "Unconditional ability to avoid cash"
          },
          "detail": {
            "ar": "يُصنف المصدر أداة على أساس الجوهر عند الاعتراف الأولي. فإذا لم يكن له حق غير مشروط في تجنب تسليم النقد أو أصل مالي آخر يكون ذلك مؤشرًا جوهريًا للالتزام، مع مراعاة استثناءات المعيار المحددة.",
            "en": "The issuer classifies on substance at inception. Absence of an unconditional right to avoid cash or another financial asset indicates a liability, subject to specified narrow exceptions."
          },
          "ref": "IAS 32:15–19"
        },
        {
          "title": {
            "ar": "استرداد إلزامي أو باختيار الحامل",
            "en": "Mandatory redemption or holder option"
          },
          "detail": {
            "ar": "الأسهم الممتازة التي يجب استردادها بمبلغ محدد أو قابل للتحديد في تاريخ محدد، أو يحق للحامل المطالبة باستردادها، تكون التزامًا عادة؛ والقدرة المالية المحدودة على السداد لا تلغي الالتزام.",
            "en": "Preference shares mandatorily redeemable for a specified/determinable amount or redeemable at the holder’s option are generally liabilities; limited ability to pay does not remove the obligation."
          },
          "ref": "IAS 32:18(a), AG25"
        },
        {
          "title": {
            "ar": "لا استرداد إلزامي وتوزيعات اختيارية",
            "en": "Non-redeemable, discretionary dividends"
          },
          "detail": {
            "ar": "السهم الممتاز غير القابل للاسترداد إذا بقي قرار التوزيع بالكامل للمصدر يمكن أن يكون حقوق ملكية. مجرد تاريخ دفع التوزيعات سابقًا لا ينشئ واجبًا تعاقديًا.",
            "en": "A non-redeemable preference share whose distributions are entirely at the issuer’s discretion can qualify as equity. Past dividend payments alone do not create a contractual duty."
          },
          "ref": "IAS 32:AG26"
        },
        {
          "title": {
            "ar": "أثر التوزيع",
            "en": "Distribution consequence"
          },
          "detail": {
            "ar": "عائد أداة الالتزام مصروف وفق المعالجة ذات الصلة؛ توزيعات أداة الحقوق تخصم من حقوق الملكية ولا تمر بالربح أو الخسارة.",
            "en": "Returns on liability instruments are expenses under the relevant accounting; equity distributions are deducted from equity, rather than recognised in profit or loss."
          },
          "ref": "IAS 32:35–36"
        }
      ],
      "flow": [
        {
          "ar": "افحص من يملك خيار الاسترداد ومقداره وتوقيته.",
          "en": "Identify who controls redemption, its amount and timing."
        },
        {
          "ar": "افحص وجوب العائد نقدًا أم اختياريته.",
          "en": "Identify mandatory versus discretionary cash returns."
        },
        {
          "ar": "صنّف الأداة ثم اعرض الأثر على الالتزام والربح أو حقوق الملكية.",
          "en": "Classify and show the effect on liabilities, profit or equity."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "سهم ممتاز يسترد بعد ثلاث سنوات",
            "en": "Preference share redeemable in three years"
          },
          "treatment": {
            "ar": "التزام عادة بسبب واجب رد النقد.",
            "en": "Usually a liability because cash must be returned."
          },
          "ref": "IAS 32:AG25"
        },
        {
          "item": {
            "ar": "سهم دائم وتوزيع اختياري بالكامل",
            "en": "Perpetual, wholly discretionary distribution"
          },
          "treatment": {
            "ar": "حقوق ملكية إذا استوفى بقية الشروط.",
            "en": "Equity if remaining criteria are met."
          },
          "ref": "IAS 32:AG26"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إصداران بنفس الاسم وعقدان مختلفان",
            "en": "Same label, two different contracts"
          },
          "prompt": {
            "ar": "أصدرت الشركة دفعتين من الأسهم الممتازة نقدًا، 80,000 ريال لكل منهما. الإصدار أ يسترد نقدًا في نهاية 3 سنوات بعائد نقدي سنوي إلزامي 6% مدفوع آخر السنة، وقيمته العادلة تساوي المتحصل ومعدل الفائدة الفعلي 6%. الإصدار ب غير قابل للاسترداد ولا يفرض العقد توزيعات؛ قررت الشركة وصرفت 3,200 ريال خلال السنة. تجاهل الضريبة والتكاليف. اعرض الإصدار والعائد لسنة واحدة لكل منهما.",
            "en": "An issuer receives SAR 80,000 for each of two preference-share issues. Issue A must be redeemed in cash in three years and pays a mandatory 6% yearly cash return; fair value equals proceeds and EIR is 6%. Issue B is non-redeemable with wholly discretionary distributions; SAR 3,200 is declared and paid during the year. Ignore tax and costs. Show issue and one year’s returns."
          },
          "calculation": [
            {
              "math": "80,000 × 6% = 4,800"
            },
            {
              "math": "80,000 + 4,800 − 4,800 = 80,000"
            },
            {
              "math": "80,000 − 3,200 = 76,800"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "نقدية — إصدار أ",
                "en": "Cash — issue A"
              },
              "debit": 80000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام مالي — أ",
                "en": "Financial liability — A"
              },
              "debit": 0,
              "credit": 80000
            },
            {
              "account": {
                "ar": "مصروف تمويل — أ",
                "en": "Finance expense — A"
              },
              "debit": 4800,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية — عائد أ",
                "en": "Cash — A return"
              },
              "debit": 0,
              "credit": 4800
            },
            {
              "account": {
                "ar": "نقدية — إصدار ب",
                "en": "Cash — issue B"
              },
              "debit": 80000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية — ب",
                "en": "Equity — B"
              },
              "debit": 0,
              "credit": 80000
            },
            {
              "account": {
                "ar": "توزيعات من حقوق الملكية — ب",
                "en": "Equity distribution — B"
              },
              "debit": 3200,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية — توزيع ب",
                "en": "Cash — B distribution"
              },
              "debit": 0,
              "credit": 3200
            }
          ],
          "ref": "IAS 32:15–19, 35, AG25–AG26; IFRS 9:5.3.1"
        }
      ],
      "takeaways": [
        {
          "ar": "عدم وجود نية إدارية للسداد لا يغير الحق التعاقدي للحامل.",
          "en": "Management's lack of intent to repay does not change the holder's contractual right."
        },
        {
          "ar": "فرّق بين العائد على الدين والعائد على رأس المال.",
          "en": "Distinguish return on debt from return on equity."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تصنيف الأداة يغير المديونية والربح وتقييم الأداء، ولو تشابه شكل الإصدار.",
          "en": "Classification changes gearing, profit and performance measures even when legal labels look similar."
        },
        "trap": {
          "ar": "لا تعامل كل التوزيعات كمصروف أو كل الأسهم كحقوق ملكية.",
          "en": "Do not treat all dividends as expenses or all shares as equity."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "العائد الإلزامي للإصدار أ",
              "en": "Mandatory return on A"
            },
            {
              "ar": "رصيد الالتزام بعد العائد المدفوع",
              "en": "Liability after annual cash return"
            },
            {
              "ar": "صافي زيادة حقوق الملكية من ب",
              "en": "Net equity addition from B"
            }
          ],
          "why": {
            "ar": "عائد أ مصروف 4,800 يخفض الربح ولا يخفض أصل الالتزام ما دام العائد المدفوع يساوي الفائدة الفعلية. ب حصة متبقية وتوزيعه 3,200 يخفض حقوق الملكية مباشرة؛ لا مصروف.",
            "en": "A’s SAR 4,800 return reduces profit and leaves its principal unchanged because the paid return equals EIR interest. B is a residual interest; its SAR 3,200 distribution reduces equity directly, not profit."
          }
        }
      ],
      "exam": {
        "ar": "استخرج بند الاسترداد والعائد أولًا ثم اكتب التصنيف وأثره بالأرقام.",
        "en": "Quote the redemption and return terms first, then state classification and quantified impact."
      }
    }
  },
  {
    "sheet": {
      "id": "ias32-own-shares-fixed",
      "title": {
        "ar": "التسوية بأسهم المنشأة: ثابت مقابل ثابت",
        "en": "Own-share settlement: fixed for fixed"
      },
      "summary": {
        "ar": "الدفع بأسهم المنشأة لا يعني حقوق ملكية تلقائيًا. افصل العقد غير المشتق عن المشتق واختبر كمية الأسهم ومبلغ التبادل.",
        "en": "Settlement in own shares does not automatically mean equity. Distinguish non-derivatives from derivatives and test the quantity of shares and consideration."
      },
      "rules": [
        {
          "title": {
            "ar": "العقد غير المشتق",
            "en": "Non-derivative contract"
          },
          "detail": {
            "ar": "إذا أوجب العقد غير المشتق على المصدر تسليم عدد متغير من أدوات حقوق ملكيته، فقد يحقق تعريف الالتزام. لا يستوفي معيار حقوق الملكية لمجرد عدم تسليم النقد.",
            "en": "A non-derivative requiring the issuer to deliver a variable number of its own equity instruments can meet the liability definition. Absence of cash delivery alone does not establish equity."
          },
          "ref": "IAS 32:11, 16(b)(i), 21"
        },
        {
          "title": {
            "ar": "المشتق ثابت مقابل ثابت",
            "en": "Fixed-for-fixed derivative"
          },
          "detail": {
            "ar": "في الحالة المعتادة، تبادل مبلغ ثابت من النقد أو أصل مالي آخر مقابل عدد ثابت من أدوات حقوق الملكية المؤهلة للمصدر يحقق شرط حقوق الملكية إذا استوفت بقية الشروط.",
            "en": "Ordinarily, exchange of a fixed amount of cash or another financial asset for a fixed number of the issuer’s qualifying equity instruments satisfies the equity condition when other criteria are met."
          },
          "ref": "IAS 32:16(b)(ii), 22"
        },
        {
          "title": {
            "ar": "استثناء حق الاكتتاب بعملة أجنبية",
            "en": "Foreign-currency rights exception"
          },
          "detail": {
            "ar": "يمكن أن يصنّف الحق أو الخيار أو أمر الاكتتاب بأسهم كحقوق ملكية رغم أن سعر الممارسة مبلغ ثابت بعملة أجنبية، إذا عرض المصدر الحقوق بنسبة وتناسب على جميع الملاك الحاليين للفئة نفسها من أدوات حقوق الملكية غير المشتقة، مع عدد ثابت من الأسهم.",
            "en": "A right, option or warrant for a fixed number of own equity instruments at a fixed amount of any currency may qualify as equity when offered pro rata to all existing owners of the same class of non-derivative equity instruments."
          },
          "ref": "IAS 32:11, 16(b)(ii)"
        },
        {
          "title": {
            "ar": "عقد شراء أسهم ذاتية بالنقد",
            "en": "Own-share repurchase obligation"
          },
          "detail": {
            "ar": "العقد الذي يُلزم المنشأة بشراء أدوات حقوق ملكيتها مقابل نقد ينشئ عادة التزامًا ماليًا بالقيمة الحالية لمبلغ الاسترداد حتى عندما يكون العقد مرتبطًا بأسهم المنشأة.",
            "en": "A contract obliging purchase of the entity’s own equity instruments for cash generally creates a financial liability at the present value of redemption, even though the contract relates to own shares."
          },
          "ref": "IAS 32:23"
        }
      ],
      "flow": [
        {
          "ar": "هل العقد غير مشتق أم مشتق؟",
          "en": "Is the contract non-derivative or derivative?"
        },
        {
          "ar": "هل هناك واجب نقدي أو عدد أسهم متغير؟",
          "en": "Is there a cash duty or variable share quantity?"
        },
        {
          "ar": "إذا كان مشتقًا، تحقق من ثابت مقابل ثابت أو استثناء الحقوق النسبي المحدد.",
          "en": "For a derivative, test fixed for fixed or the specific pro-rata rights exception."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "خيار شراء 1,000 سهم مقابل 10,000 ريال",
            "en": "Option over 1,000 shares for SAR 10,000"
          },
          "treatment": {
            "ar": "ثابت العدد والمبلغ، وقد يكون حقوق ملكية مع بقية الشروط.",
            "en": "Fixed number and amount; may be equity when remaining conditions are met."
          },
          "ref": "IAS 32:22"
        },
        {
          "item": {
            "ar": "عدد أسهم يساوي 50,000 ريال عند التسوية",
            "en": "Shares worth SAR 50,000 at settlement"
          },
          "treatment": {
            "ar": "التزام غير مشتق بعدد متغير؛ الناقل هو قيمة نقدية لا حصة متبقية.",
            "en": "Non-derivative liability with variable shares; the transfer represents a monetary value, not residual interest."
          },
          "ref": "IAS 32:21"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "خيار ثابت وعقد بقيمة نقدية ثابتة",
            "en": "Fixed option versus fixed monetary amount"
          },
          "prompt": {
            "ar": "أصدرت شركة عملتها الوظيفية الريال خيارًا يُسوّى بتسليم الأسهم فعليًا، واستلمت علاوة 2,000 ريال. يمنح الخيار حق شراء 1,000 سهم عادي مؤهل مقابل مبلغ ثابت 10,000 ريال، دون بديل للتسوية النقدية أو شروط أخرى مؤثرة؛ لا تفترض الممارسة في التاريخ الأول. وأبرمت عقدًا منفصلًا غير مشتق يتطلب الوفاء بقيمة 50,000 ريال بعدد أسهم متغير بحسب السعر يوم التسوية. قارن عدد الأسهم في العقد الثاني إذا بلغ السعر 25 أو 20 ريالًا. سجل العلاوة فقط، لأن قيمة العقد الثاني عند البدء غير معطاة.",
            "en": "A SAR-functional-currency issuer receives a SAR 2,000 premium for a physically settled option over 1,000 qualifying ordinary shares for a fixed SAR 10,000. No cash-settlement alternative or other affecting terms; do not assume exercise at inception. A separate non-derivative contract requires settlement of SAR 50,000 by a variable number of own shares at market price. Compare share quantities at prices of SAR 25 or 20. Record only the option premium; the separate contract’s initial value is unspecified."
          },
          "calculation": [
            {
              "math": "10,000 ÷ 1,000 = 10"
            },
            {
              "math": "50,000 ÷ 25 = 2,000"
            },
            {
              "math": "50,000 ÷ 20 = 2,500"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "نقدية — علاوة الخيار",
                "en": "Cash — option premium"
              },
              "debit": 2000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية — علاوة الخيار",
                "en": "Equity — option premium"
              },
              "debit": 0,
              "credit": 2000
            }
          ],
          "ref": "IAS 32:16(b), 21–22"
        },
        {
          "title": {
            "ar": "حقوق اكتتاب نسبية بعملة أجنبية",
            "en": "Pro-rata foreign-currency rights"
          },
          "prompt": {
            "ar": "لشركة عملتها الوظيفية الريال، 100,000 سهم عادي قائم من فئة واحدة. عرضت على كل ملاك الفئة الحالية حق اكتتاب ثابت بسهم عادي واحد لكل 10 أسهم قائمة مقابل 5 دولارات لكل سهم، نقدًا، دون بدائل تسوية أو شروط أخرى. عند ممارسة جميع الحقوق كان سعر التحويل 3.75 ريال لكل دولار. افترض أن الحقوق صدرت مجانًا ولا قيد عند منحها. اعرض حصيلة الممارسة.",
            "en": "A SAR-functional issuer has 100,000 outstanding ordinary shares of one class. It offers all existing shareholders of that class one new ordinary share for every ten existing shares, at a fixed USD 5 per share, physically settled, without alternatives or other affecting terms. All rights are exercised when USD 1 = SAR 3.75. Rights were issued without charge; assume no entry on grant. Calculate proceeds on exercise."
          },
          "calculation": [
            {
              "math": "100,000 ÷ 10 = 10,000"
            },
            {
              "math": "10,000 × 5 = USD 50,000"
            },
            {
              "math": "50,000 × 3.75 = SAR 187,500"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 187500,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية — إصدار",
                "en": "Equity — issue"
              },
              "debit": 0,
              "credit": 187500
            }
          ],
          "ref": "IAS 32:11, 16(b)(ii), 22; IAS 21:21"
        }
      ],
      "takeaways": [
        {
          "ar": "راجع الشروط التعاقدية الخاصة بالتسوية النقدية والبدائل.",
          "en": "Check contractual cash-settlement and alternative settlement provisions."
        },
        {
          "ar": "استثناء الحقوق النسبي ضيق ولا يشمل تلقائيًا كل أداة بعملة أجنبية.",
          "en": "The pro-rata rights exception is narrow and does not automatically cover every foreign-currency instrument."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اختبار الثبات يفرق بين تحمل مخاطر الملاك ووعد بقيمة نقدية ثابتة.",
          "en": "The fixed test separates exposure to residual ownership from a promise of fixed monetary value."
        },
        "trap": {
          "ar": "ثبات المبلغ وحده لا يكفي؛ يجب فحص عدد الأسهم أيضًا، والعملة في الحالة العادية.",
          "en": "A fixed amount alone is insufficient; also check share quantity and, ordinarily, currency."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "سعر ممارسة السهم الثابت",
              "en": "Fixed exercise price per share"
            },
            {
              "ar": "عدد الأسهم في العقد المتغير عند 25",
              "en": "Variable shares at SAR 25"
            },
            {
              "ar": "عدد الأسهم في العقد المتغير عند 20",
              "en": "Variable shares at SAR 20"
            }
          ],
          "why": {
            "ar": "الخيار الأول ثابت مقابل ثابت ولا يعاد قياس علاوة حقوق الملكية عبر الربح أو الخسارة. العقد الثاني يلزم المنشأة بعدد متغير من الأسهم لحفظ قيمة نقدية ثابتة، لذلك لا يمثل حصة متبقية؛ يلزم الرجوع إلى IFRS 9 للقياس.",
            "en": "The first option is fixed for fixed; its equity premium is not remeasured through profit or loss. The second requires a variable number of shares to deliver a fixed monetary amount, so is not a residual interest; consult IFRS 9 for measurement."
          }
        },
        {
          "steps": [
            {
              "ar": "الأسهم الجديدة",
              "en": "New shares"
            },
            {
              "ar": "حصيلة الدولار",
              "en": "USD proceeds"
            },
            {
              "ar": "الحصيلة بالريال",
              "en": "SAR proceeds"
            }
          ],
          "why": {
            "ar": "عدد الأسهم وسعر الدولار ثابتان والعرض نسبي لكل ملاك الفئة نفسها، فينطبق الاستثناء رغم أن المقابل بالريال يتغير مع سعر الصرف. لا تعمم الاستثناء على خيار خاص بمستثمر واحد أو عقد صرف أجنبي عادي.",
            "en": "The fixed share number, fixed USD price and pro-rata offer to all holders of the same class satisfy the exception despite variability in SAR consideration. Do not extend it to an option offered to one investor or an ordinary FX contract."
          }
        }
      ],
      "exam": {
        "ar": "اكتب: نوع العقد، عدد الأسهم، مبلغ التبادل، الاستثناء إن انطبق، ثم التصنيف. لا تحسب قيمة مشتق غير معطاة.",
        "en": "State contract type, share count, consideration, any applicable exception, then classification. Do not invent an unprovided derivative value."
      }
    }
  },
  {
    "sheet": {
      "id": "ias32-compound-initial",
      "title": {
        "ar": "الأداة المركبة: فصل الالتزام وحقوق الملكية",
        "en": "Compound instrument: split liability and equity"
      },
      "summary": {
        "ar": "السند القابل للتحويل إلى عدد ثابت من الأسهم العادية قد يجمع التزامًا ماليًا وخيارًا رأسماليًا؛ قيّم الالتزام أولًا ثم حقوق الملكية كمتبقٍ.",
        "en": "A bond convertible into a fixed number of ordinary shares can combine a financial liability and an equity option; value the liability first and assign the residual to equity."
      },
      "rules": [
        {
          "title": {
            "ar": "منظور مصدر الأداة",
            "en": "Issuer perspective"
          },
          "detail": {
            "ar": "يفصل المصدر مكوني الأداة غير المشتقة إذا تضمّنت التزامًا ماليًا ومكونًا يفي بتعريف حقوق الملكية. لا تُطبق هذه الطريقة آليًا على الحامل؛ له قواعد IFRS 9 الخاصة بالأصول.",
            "en": "An issuer separates the components of a non-derivative instrument when it contains a liability and a qualifying equity component. Do not mechanically apply issuer split accounting to the holder, whose asset is subject to IFRS 9."
          },
          "ref": "IAS 32:28–30; IFRS 9:4.3.2"
        },
        {
          "title": {
            "ar": "احسب القيمة الحالية للدين",
            "en": "Present value of debt"
          },
          "detail": {
            "ar": "تُقاس القيمة العادلة للالتزام أولًا كالتزام مشابه بلا خيار تحويل رأسمالي، باستخدام معدل عائد السوق لأداة دين مماثلة.",
            "en": "First measure the fair value of liability as a comparable debt without the equity conversion option, using the market yield of similar debt."
          },
          "ref": "IAS 32:31–32, AG31"
        },
        {
          "title": {
            "ar": "حقوق الملكية هي المتبقي",
            "en": "Equity as residual"
          },
          "detail": {
            "ar": "القيمة العادلة للأداة كاملة ناقص القيمة العادلة لمكون الالتزام تساوي مكون حقوق الملكية. لا مكسب أو خسارة من الفصل عند الاعتراف الأولي.",
            "en": "The fair value of the whole instrument less the fair value of the liability component equals the equity component. Initial separation does not create a gain or loss."
          },
          "ref": "IAS 32:31–32"
        },
        {
          "title": {
            "ar": "تكاليف الإصدار المشتركة",
            "en": "Joint issue costs"
          },
          "detail": {
            "ar": "تكاليف المعاملة المرتبطة بإصدار الأداة المركبة تخصص بين المكونين بنسبة توزيع متحصلات الإصدار. يُعالج جزء الدين وفق IFRS 9 وحقوق الملكية وفق IAS 32.",
            "en": "Transaction costs for a compound issue are allocated between components in the same proportions as proceeds; debt costs follow IFRS 9 and equity costs follow IAS 32."
          },
          "ref": "IAS 32:38; IFRS 9:5.1.1"
        }
      ],
      "flow": [
        {
          "ar": "من منظور المصدر، تحقق أن خيار التحويل يفي بتعريف حقوق الملكية.",
          "en": "From issuer perspective, check that the conversion option qualifies as equity."
        },
        {
          "ar": "اكتب التدفقات التعاقدية لو لم يحدث التحويل وخصمها بمعدل السوق للدين المماثل.",
          "en": "List contractual cash flows assuming no conversion and discount at comparable debt market yield."
        },
        {
          "ar": "اطرح قيمة الدين من متحصلات القيمة العادلة، ثم سجل القيد.",
          "en": "Subtract debt value from fair-value proceeds, then record the entry."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "سند بفائدة وتحويل ثابت مقابل ثابت",
            "en": "Coupon bond with fixed-for-fixed conversion"
          },
          "treatment": {
            "ar": "يفصل الالتزام وخيار حقوق الملكية المؤهل.",
            "en": "Split liability and qualifying equity conversion option."
          },
          "ref": "IAS 32:28"
        },
        {
          "item": {
            "ar": "سند تحويل لقيمة نقدية ثابتة بعدد متغير",
            "en": "Bond with variable shares delivering fixed cash value"
          },
          "treatment": {
            "ar": "لا تفترض وجود مكون رأسمالي؛ افحص شروط الالتزام والمشتقات وفق IFRS 9.",
            "en": "Do not presume equity; analyse liability and derivatives under IFRS 9."
          },
          "ref": "IAS 32:16, 21"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "سند لمدة سنتين عند الإصدار",
            "en": "Two-year convertible bond at issue"
          },
          "prompt": {
            "ar": "أصدرت منشأة سندًا بمتحصلات وقيمة اسمية 121,000 ريال؛ الفائدة النقدية السنوية 1% تدفع نهاية كل سنة، والأصل يسدد نقدًا بعد سنتين إذا لم يختَر الحامل التحويل إلى 12,100 سهم عادي مؤهل ثابت العدد بدلًا من أصل الدين. لا بديل نقدي لخيار التحويل ولا تعديلات أخرى. معدل السوق لسند مماثل دون التحويل 10%، لا تكاليف ولا ضريبة. سجل الإصدار والفائدة في نهاية السنة الأولى.",
            "en": "An issuer raises SAR 121,000 for a bond of equal face value; a 1% annual cash coupon is paid at each year end, and principal is redeemed after two years unless the holder converts it into 12,100 fixed qualifying ordinary shares instead of principal. No cash alternative for the conversion option or other affecting terms. Comparable non-convertible yield is 10%, no costs or tax. Record issue and first-year interest."
          },
          "calculation": [
            {
              "math": "121,000 × 1% = 1,210"
            },
            {
              "math": "1,210 ÷ 1.10 + 122,210 ÷ 1.10² = 102,100"
            },
            {
              "math": "121,000 − 102,100 = 18,900"
            },
            {
              "math": "102,100 × 10% = 10,210"
            },
            {
              "math": "102,100 + 10,210 − 1,210 = 111,100"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "نقدية — الإصدار",
                "en": "Cash — issue"
              },
              "debit": 121000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام السند — الإصدار",
                "en": "Bond liability — issue"
              },
              "debit": 0,
              "credit": 102100
            },
            {
              "account": {
                "ar": "حقوق ملكية — خيار التحويل",
                "en": "Equity — conversion option"
              },
              "debit": 0,
              "credit": 18900
            },
            {
              "account": {
                "ar": "مصروف الفائدة — السنة الأولى",
                "en": "Interest expense — year one"
              },
              "debit": 10210,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية — كوبون السنة الأولى",
                "en": "Cash — year-one coupon"
              },
              "debit": 0,
              "credit": 1210
            },
            {
              "account": {
                "ar": "التزام السند — زيادة بالقيمة",
                "en": "Bond liability — accretion"
              },
              "debit": 0,
              "credit": 9000
            }
          ],
          "ref": "IAS 32:28–32, AG31; IFRS 9:5.3.1"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تخصم التدفقات بمعدل الكوبون بدلًا من معدل السوق للدين المماثل.",
          "en": "Do not discount cash flows at the coupon rate instead of the comparable debt market rate."
        },
        {
          "ar": "لا تقيس خيار حقوق الملكية كوحدة مستقلة من دون اقتطاع الدين أولًا.",
          "en": "Do not measure residual equity before valuing the debt."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يعكس الفصل تكلفة التمويل الحقيقية والقيمة المتبقية الممنوحة للمستثمر.",
          "en": "The split captures actual financing cost and residual value granted to investors."
        },
        "trap": {
          "ar": "متحصلات السند الاسمية ليست بالضرورة القيمة الأولية للالتزام بالكامل.",
          "en": "Face proceeds need not equal the entire initial liability."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الكوبون السنوي النقدي",
              "en": "Annual cash coupon"
            },
            {
              "ar": "القيمة الحالية للالتزام",
              "en": "Present value of liability"
            },
            {
              "ar": "مكون حقوق الملكية",
              "en": "Residual equity component"
            },
            {
              "ar": "فائدة السنة الأولى بمعدل السوق الفعلي",
              "en": "First-year effective interest expense"
            },
            {
              "ar": "رصيد دين نهاية السنة الأولى",
              "en": "Year-one closing debt"
            }
          ],
          "why": {
            "ar": "التحويل المؤهل عدد ثابت مقابل مقدار أصل ثابت. يُقاس الدين بقيمة تدفقاته دون التحويل (102,100)، وتبقى 18,900 حقوق ملكية. فائدة 10,210 تختلف عن الكوبون 1,210؛ الزيادة 9,000 ترفع الالتزام حتى الوصول إلى الاسمي عند الاستحقاق.",
            "en": "The qualifying option exchanges fixed principal for fixed shares. Debt is measured using cash flows without conversion (102,100); 18,900 remains in equity. Interest expense of 10,210 exceeds the 1,210 coupon; 9,000 accretes the liability toward face value."
          }
        }
      ],
      "exam": {
        "ar": "ارسم تدفقين نقديين، اكتب خصم كل سنة ومعدل السوق، ثم الفرق والقيد. أظهر معدل الفائدة الفعلي مستقلًا عن الكوبون.",
        "en": "Draw the two cash-flow dates, show discounting at market yield, then residual and journal. Separate EIR from the coupon."
      }
    }
  },
  {
    "sheet": {
      "id": "ias32-compound-subsequent",
      "title": {
        "ar": "الأداة المركبة: الفائدة والاستحقاق والتحويل",
        "en": "Compound instrument: interest and settlement"
      },
      "summary": {
        "ar": "يتحرك مكون الدين بالتكلفة المطفأة وفق IFRS 9 بينما لا يعاد قياس خيار حقوق الملكية المؤهل بعد الاعتراف الأولي.",
        "en": "The liability moves at amortised cost under IFRS 9 while the qualifying equity conversion option is not remeasured after inception."
      },
      "rules": [
        {
          "title": {
            "ar": "فائدة فعالة",
            "en": "Effective interest"
          },
          "detail": {
            "ar": "اضرب الرصيد الافتتاحي لمكون الالتزام في معدل الفائدة الفعلي؛ اطرح الفائدة النقدية المدفوعة من الزيادة. احسب الإقفال قبل سداد الأصل أو التحويل.",
            "en": "Multiply opening liability by EIR, deduct paid coupon, and compute closing carrying amount before principal settlement or conversion."
          },
          "ref": "IFRS 9:5.3.1, Appendix A; IAS 32:35"
        },
        {
          "title": {
            "ar": "تحويل عند الاستحقاق",
            "en": "Conversion at maturity"
          },
          "detail": {
            "ar": "عند ممارسة التحويل وفق الشروط الأصلية عند الاستحقاق، يُلغى الاعتراف بمكون الدين ويعاد تصنيفه إلى حقوق الملكية. لا مكسب أو خسارة، ومكون حقوق الملكية الأصلي يظل ضمنها ولو نقل داخليًا.",
            "en": "On conversion at maturity under original terms, derecognise the liability component and recognise it in equity. No gain or loss; the initial equity component stays within equity, although an internal transfer may be made."
          },
          "ref": "IAS 32:AG32"
        },
        {
          "title": {
            "ar": "سداد نقدي بلا تحويل",
            "en": "Cash redemption without conversion"
          },
          "detail": {
            "ar": "عند سداد الدين وفق العقد في الاستحقاق يلغى الالتزام مقابل النقد. ولا يعاد تصنيف خيار التحويل غير الممارس إلى الربح أو الخسارة؛ يبقى ضمن حقوق الملكية.",
            "en": "On scheduled cash redemption, extinguish the debt against cash. An unexercised equity conversion option is not recycled into profit or loss; it remains within equity."
          },
          "ref": "IAS 32:AG32; IFRS 9:3.3.1"
        },
        {
          "title": {
            "ar": "تغير الشروط وإعادة الشراء المبكر",
            "en": "Changed terms or early repurchase"
          },
          "detail": {
            "ar": "لا تعمم قيد التحويل العادي على تعديل يحفز تحويلًا مبكرًا أو شراء الأداة قبل الاستحقاق؛ توجد معالجات خاصة. مثالنا يقتصر على الشروط الأصلية عند الاستحقاق.",
            "en": "Do not generalise normal conversion to an inducement for early conversion or repurchase before maturity; specific rules apply. The example is restricted to original terms at maturity."
          },
          "ref": "IAS 32:AG33–AG35"
        }
      ],
      "flow": [
        {
          "ar": "ابدأ برصيد الدين أول السنة.",
          "en": "Start with opening debt carrying amount."
        },
        {
          "ar": "احسب الفائدة الفعلية واطرح الكوبون لتصل إلى مبلغ الاستحقاق.",
          "en": "Calculate effective interest and deduct coupon to reach contractual principal."
        },
        {
          "ar": "اختر القيد بحسب التحويل الأصلي أو السداد النقدي، دون إعادة قياس حقوق الملكية الأصلية.",
          "en": "Choose original conversion or cash redemption entry without remeasuring initial equity."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "ارتفاع سعر السهم أثناء حياة السند",
            "en": "Share price rises during bond life"
          },
          "treatment": {
            "ar": "لا تعِد قياس خيار التحويل المصنف حقوق ملكية عبر الربح.",
            "en": "Do not remeasure an equity-classified conversion option through profit."
          },
          "ref": "IAS 32:30, AG32"
        },
        {
          "item": {
            "ar": "تحويل عند الاستحقاق بالقيمة الاسمية",
            "en": "Conversion at maturity at face value"
          },
          "treatment": {
            "ar": "إلغاء الالتزام إلى حقوق الملكية؛ لا ربح تحويل.",
            "en": "Derecognise liability into equity; no conversion gain."
          },
          "ref": "IAS 32:AG32"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "استحقاق السند في السنة الثانية",
            "en": "Maturity in year two"
          },
          "prompt": {
            "ar": "في مثال مستقل، رصيد دين سند قابل للتحويل عند بداية سنته الثانية 111,100 ريال، معدله الفعلي 10% وكوبونه النقدي السنوي 1,210 ريال. الأصل 121,000 ريال ويختار الحامل عند نهاية السنة وبعد دفع الكوبون تحويله إلى 12,100 سهم عادي ثابت العدد. مكون حقوق الملكية عند الإصدار 18,900 ريال. احسب وسجل الفائدة والتحويل وفق الشروط الأصلية، ثم اذكر بديل السداد النقدي دون تسجيله أيضًا.",
            "en": "In an independent scenario, opening year-two carrying amount of a convertible bond is SAR 111,100, EIR 10% and annual cash coupon SAR 1,210. Principal is SAR 121,000; after the coupon, its holder converts at year end into 12,100 fixed ordinary shares. Initial equity component was SAR 18,900. Calculate and record interest and original-terms conversion, then describe the alternative cash redemption without posting both."
          },
          "calculation": [
            {
              "math": "111,100 × 10% = 11,110"
            },
            {
              "math": "11,110 − 1,210 = 9,900"
            },
            {
              "math": "111,100 + 9,900 = 121,000"
            },
            {
              "math": "121,000 + 18,900 = 139,900"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف فائدة — السنة الثانية",
                "en": "Interest expense — year two"
              },
              "debit": 11110,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية — كوبون السنة الثانية",
                "en": "Cash — year-two coupon"
              },
              "debit": 0,
              "credit": 1210
            },
            {
              "account": {
                "ar": "التزام السند — زيادة",
                "en": "Bond liability — accretion"
              },
              "debit": 0,
              "credit": 9900
            },
            {
              "account": {
                "ar": "التزام السند — تحويل",
                "en": "Bond liability — conversion"
              },
              "debit": 121000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية — أسهم التحويل",
                "en": "Equity — conversion shares"
              },
              "debit": 0,
              "credit": 121000
            }
          ],
          "ref": "IAS 32:AG32, 35; IFRS 9:3.3.1, 5.3.1"
        }
      ],
      "takeaways": [
        {
          "ar": "مبلغ السداد أو التحويل التعاقدي ينبغي أن يطابق رصيد الدين عند الاستحقاق في المثال البسيط.",
          "en": "The contractual settlement amount should reconcile to debt carrying amount at maturity in the simple case."
        },
        {
          "ar": "أثر الفائدة في الربح لا يعاد إدراجه عند تحويل الالتزام.",
          "en": "Do not recognise the interest effect again when converting the liability."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الفائدة الفعلية تفصل تكلفة الدين عن الحقوق الممنوحة عند الإصدار.",
          "en": "Effective interest separates debt financing cost from equity rights granted at issuance."
        },
        "trap": {
          "ar": "لا تسجل تحويلًا وسدادًا نقديًا لنفس أصل الدين في السيناريو نفسه.",
          "en": "Never post both conversion and cash redemption for the same principal in one scenario."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الفائدة الفعلية للسنة الثانية",
              "en": "Year-two effective interest"
            },
            {
              "ar": "زيادة الالتزام بعد الكوبون",
              "en": "Accretion after cash coupon"
            },
            {
              "ar": "الدين عند الاستحقاق",
              "en": "Debt at maturity"
            },
            {
              "ar": "إجمالي مكوني الأداة بعد نقل الدين للحقوق",
              "en": "Total instrument components after debt transfer"
            }
          ],
          "why": {
            "ar": "الالتزام يصل إلى 121,000 قبل التسوية. عند التحويل يخرج الالتزام ويدخل 121,000 إلى حقوق الملكية دون ربح أو خسارة؛ 18,900 الأصلية تظل حقوق ملكية. 139,900 مجموع المكونين المرتبطين بالأداة ولا يمثل إجمالي حقوق المنشأة. لو اختار الحامل بدلًا من ذلك النقد فالبديل مدين التزام 121,000 ودائن نقدية 121,000 فقط.",
            "en": "Debt reaches 121,000 before settlement. Conversion removes debt and credits equity 121,000 without gain or loss; original equity of 18,900 remains there. The 139,900 sum is of the instrument components, not total entity equity. Had cash been chosen instead, the alternative principal-only entry would debit liability and credit cash 121,000."
          }
        }
      ],
      "exam": {
        "ar": "أظهر افتتاحي الدين، الفائدة، الكوبون، الإقفال، وقيد التسوية فقط بعد الوصول إلى الإقفال.",
        "en": "Show opening debt, interest, coupon, closing balance, then settlement entry."
      }
    }
  },
  {
    "sheet": {
      "id": "ias32-treasury-shares",
      "title": {
        "ar": "أسهم الخزينة: الشراء وإعادة الإصدار",
        "en": "Treasury shares: repurchase and reissue"
      },
      "summary": {
        "ar": "شراء المنشأة لأدوات حقوق ملكيتها يُعرض خصمًا من الحقوق وليس أصلًا استثماريًا؛ لا مكسب ولا خسارة من تداول أسهمها الذاتية.",
        "en": "Repurchasing own equity instruments is presented as an equity deduction rather than an investment asset; trading in own shares does not create profit or loss."
      },
      "rules": [
        {
          "title": {
            "ar": "خصم من حقوق الملكية",
            "en": "Deduct from equity"
          },
          "detail": {
            "ar": "إذا أعادت المنشأة أو مجموعة موحدة شراء أدوات حقوق ملكيتها، تخصم أسهم الخزينة من حقوق الملكية؛ لا يعترف بها كاستثمار مالي في أصول المنشأة.",
            "en": "If an entity or consolidated group reacquires its own equity instruments, treasury shares are deducted from equity, not recognised as its own financial investment asset."
          },
          "ref": "IAS 32:33"
        },
        {
          "title": {
            "ar": "المقابل مباشرة في حقوق الملكية",
            "en": "Consideration directly in equity"
          },
          "detail": {
            "ar": "عند شراء أو بيع أو إصدار أو إلغاء أدوات الحقوق الذاتية، يعترف بالمقابل مباشرة في حقوق الملكية، ولا يعترف بمكسب أو خسارة في الربح أو الخسارة.",
            "en": "On purchase, sale, issue or cancellation of own equity instruments, consideration is recognised directly in equity without recognising a gain or loss in profit or loss."
          },
          "ref": "IAS 32:33"
        },
        {
          "title": {
            "ar": "الإفصاح",
            "en": "Disclosure"
          },
          "detail": {
            "ar": "يُفصح عن مبلغ أسهم الخزينة المملوكة بصورة منفصلة في قائمة المركز المالي أو الإيضاحات، وتراعى متطلبات IAS 24 إذا كانت المعاملة مع طرف ذي علاقة.",
            "en": "Disclose treasury shares held separately in the statement of financial position or notes; consider IAS 24 when the acquisition is from a related party."
          },
          "ref": "IAS 32:34; IAS 24"
        }
      ],
      "flow": [
        {
          "ar": "حدد أن الأدوات تعتبر حقوق ملكية مؤهلة للمصدر.",
          "en": "Confirm that the instruments qualify as issuer equity."
        },
        {
          "ar": "سجل تكلفة إعادة الشراء خصمًا من الحقوق.",
          "en": "Record repurchase cost as a deduction from equity."
        },
        {
          "ar": "عند إعادة الإصدار، ارفع النقدية وصالح فرق السعر داخل حقوق الملكية.",
          "en": "On reissue, increase cash and reconcile any price difference within equity."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "أسهم منشأة أخرى",
            "en": "Shares of another entity"
          },
          "treatment": {
            "ar": "قد تكون أصلًا ماليًا وفق IAS 32 وIFRS 9 عند انطباقهما.",
            "en": "May be a financial asset under IAS 32 and IFRS 9 as applicable."
          },
          "ref": "IAS 32:11"
        },
        {
          "item": {
            "ar": "أسهم المنشأة نفسها",
            "en": "Own shares"
          },
          "treatment": {
            "ar": "خصم من حقوق الملكية وليس استثمارًا.",
            "en": "Deduction from equity, not an investment."
          },
          "ref": "IAS 32:33"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "شراء ثم إعادة إصدار جزء من الأسهم",
            "en": "Repurchase then partial treasury reissue"
          },
          "prompt": {
            "ar": "أعادت شركة شراء 1,000 سهم عادي ذاتي مقابل 40 ريالًا للسهم، ثم أعادت إصدار 400 منها مقابل 46 ريالًا للسهم. تستخدم الشركة طريقة التكلفة لعزل أسهم الخزينة؛ تجاهل الضريبة والتكاليف. احسب النقدية والتسوية داخل الحقوق ورصيد أسهم الخزينة المتبقية.",
            "en": "An entity repurchases 1,000 of its own ordinary shares at SAR 40 each and later reissues 400 at SAR 46 each. Use the cost method to track treasury shares; ignore tax and costs. Compute cash, the within-equity difference and remaining treasury shares."
          },
          "calculation": [
            {
              "math": "1,000 × 40 = 40,000"
            },
            {
              "math": "400 × 40 = 16,000"
            },
            {
              "math": "400 × 46 = 18,400"
            },
            {
              "math": "18,400 − 16,000 = 2,400"
            },
            {
              "math": "600 × 40 = 24,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أسهم خزينة — خصم من الحقوق",
                "en": "Treasury shares — equity deduction"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية — إعادة الشراء",
                "en": "Cash — repurchase"
              },
              "debit": 0,
              "credit": 40000
            },
            {
              "account": {
                "ar": "نقدية — إعادة الإصدار",
                "en": "Cash — reissue"
              },
              "debit": 18400,
              "credit": 0
            },
            {
              "account": {
                "ar": "أسهم الخزينة — عكس الخصم",
                "en": "Treasury shares — reverse deduction"
              },
              "debit": 0,
              "credit": 16000
            },
            {
              "account": {
                "ar": "حقوق ملكية — فرق إعادة إصدار",
                "en": "Equity — reissue difference"
              },
              "debit": 0,
              "credit": 2400
            }
          ],
          "ref": "IAS 32:33–34"
        }
      ],
      "takeaways": [
        {
          "ar": "أسهم الخزينة ليست بند أصل مالي للمصدر.",
          "en": "Treasury shares are not a financial asset of the issuer."
        },
        {
          "ar": "لا تعالج فرق البيع عن تكلفة الشراء كربح تشغيلي أو تمويلي.",
          "en": "Do not recognise the reissue-price difference as operating or financing income."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المنشأة لا تحقق أرباحًا من المعاملات الرأسمالية مع نفسها.",
          "en": "An entity does not make profit by transacting in its own equity."
        },
        "trap": {
          "ar": "لا تخلط رصيد أسهم الخزينة المتبقية بصافي إجمالي الحركة في الحقوق.",
          "en": "Do not confuse remaining treasury deduction with total net equity movement."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "تكلفة أسهم الخزينة المعاد شراؤها",
              "en": "Treasury repurchase cost"
            },
            {
              "ar": "القيمة الدفترية للأسهم المعاد إصدارها",
              "en": "Carrying cost of reissued shares"
            },
            {
              "ar": "النقدية المقبوضة",
              "en": "Reissue proceeds"
            },
            {
              "ar": "فرق ضمن الحقوق وليس الربح",
              "en": "Within-equity difference, not gain"
            },
            {
              "ar": "رصيد أسهم الخزينة",
              "en": "Remaining treasury deduction"
            }
          ],
          "why": {
            "ar": "الفرق 2,400 يذهب إلى حقوق الملكية؛ لا إيراد استثماري. الخصم المتبقي 24,000، وصافي أثر المعاملتين على إجمالي حقوق الملكية يساوي انخفاض النقدية 21,600 ريالًا، شاملًا رصيد الخصم والفرق الرأسمالي.",
            "en": "The SAR 2,400 difference is recognised within equity, not investment income. Outstanding treasury deduction is SAR 24,000; the total equity decrease equals the net cash outflow of SAR 21,600, combining the deduction and equity difference."
          }
        }
      ],
      "exam": {
        "ar": "فرّق بين عدد الأسهم وتكلفتها والنقدية والفرق داخل الحقوق، ثم اذكر عدم وجود أثر في الربح.",
        "en": "Separate share quantities, cost, cash and the within-equity difference; state explicitly that there is no profit impact."
      }
    }
  },
  {
    "sheet": {
      "id": "ias32-offsetting",
      "title": {
        "ar": "المقاصة وعرض الأصول والالتزامات",
        "en": "Offsetting and presentation of assets and liabilities"
      },
      "summary": {
        "ar": "صافي العرض ليس خيارًا اختياريًا لمجرد أن الطرف المقابل واحد؛ يجب تحقق الحق القانوني الحالي ونية التسوية الصافية أو المتزامنة.",
        "en": "Net presentation is not a choice just because balances share a counterparty. A current legally enforceable right and intention to settle net or simultaneously are both required."
      },
      "rules": [
        {
          "title": {
            "ar": "الشرطان معًا",
            "en": "Both tests together"
          },
          "detail": {
            "ar": "يعرض صافي الأصل والالتزام إذا وفقط إذا كان للمنشأة حق حالي قابل للإنفاذ قانونًا في مقاصة المبالغ المعترف بها، وتنوي إجراء تسوية صافية أو تحقيق الأصل وتسوية الالتزام في وقت واحد.",
            "en": "Offset only when the entity has a currently enforceable legal right to set off recognised amounts and intends either net settlement or simultaneous realisation of the asset and settlement of the liability."
          },
          "ref": "IAS 32:42"
        },
        {
          "title": {
            "ar": "الحق الحالي وليس الشرطي",
            "en": "Current, not contingent, right"
          },
          "detail": {
            "ar": "لا يكفي حق ينشأ فقط عند التعثر أو الإفلاس. يجب أن يكون الحق غير مشروط بحدث مستقبلي وقابلًا للإنفاذ في النشاط العادي وكذلك حال التعثر أو الإعسار أو الإفلاس للأطراف ذات الصلة.",
            "en": "A right arising only on default or bankruptcy is insufficient. The right must not depend on a future event and must be enforceable in the ordinary course and in relevant default, insolvency or bankruptcy circumstances."
          },
          "ref": "IAS 32:AG38A–AG38B"
        },
        {
          "title": {
            "ar": "التسوية المتزامنة",
            "en": "Simultaneous settlement"
          },
          "detail": {
            "ar": "لا يكفي تقارب التواريخ. قد يكون نظام تسوية إجمالية معادلًا فعليًا للصافي إذا أزال أو جعل مخاطر الائتمان والسيولة غير جوهرية وعالج المستحقات والمدفوعات في عملية تسوية واحدة وفق الشروط المحددة.",
            "en": "Close payment dates alone are insufficient. A gross settlement mechanism can be equivalent to net settlement if it eliminates or makes credit and liquidity risk insignificant and processes receivables and payables in a single settlement process meeting the specified criteria."
          },
          "ref": "IAS 32:AG38E–AG38F"
        },
        {
          "title": {
            "ar": "المقاصة ليست إلغاء اعتراف",
            "en": "Offsetting is not derecognition"
          },
          "detail": {
            "ar": "إظهار رقم صافٍ في قائمة المركز المالي لا يعني محو الأصل والالتزام من الدفاتر. وتظل متطلبات الإفصاح عن المقاصة وترتيباتها ذات صلة وفق IFRS 7.",
            "en": "A net amount on the statement of financial position does not mean removing the asset and liability from the ledger. Related offsetting disclosures under IFRS 7 still apply."
          },
          "ref": "IAS 32:43–44; IFRS 7:13A–13F"
        }
      ],
      "flow": [
        {
          "ar": "افحص الحق القانوني في جميع الظروف ذات الصلة.",
          "en": "Check legal enforceability in all relevant circumstances."
        },
        {
          "ar": "اختبر النية الفعلية أو آلية التسوية المتزامنة المؤهلة.",
          "en": "Test actual intent or qualifying simultaneous settlement mechanism."
        },
        {
          "ar": "اعرض الصافي عند اجتماع الشرطين وإلا اعرض الإجمالي؛ لا تسجل إلغاء اعتراف لمجرد العرض.",
          "en": "Present net only if both tests hold, otherwise gross; do not derecognise solely because of presentation."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "اتفاق مقاصة نافذ فقط عند التعثر",
            "en": "Set-off agreement enforceable only on default"
          },
          "treatment": {
            "ar": "الحق الحالي غير قائم؛ عرض إجمالي رغم إمكان حماية الائتمان.",
            "en": "No current right; present gross despite potential credit protection."
          },
          "ref": "IAS 32:AG38A; IFRS 7:13A"
        },
        {
          "item": {
            "ar": "حق حالي مع نية التسوية الصافية",
            "en": "Current right and intent to settle net"
          },
          "treatment": {
            "ar": "اعرض الصافي مع بقاء القياس والاعتراف وفق المعيار المناسب.",
            "en": "Present net while retaining measurement and recognition under the applicable standard."
          },
          "ref": "IAS 32:42–43"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حالتي مقاصة: حق نافذ وحق مشروط",
            "en": "Two offsetting cases: enforceable and contingent right"
          },
          "prompt": {
            "ar": "الحالة أ: لمنشأة أصل مالي معترف به 120,000 ريال والتزام مالي معترف به 85,000 ريال للطرف نفسه. الحق القانوني الحالي في المقاصة قابل للإنفاذ في العمل العادي والتعثر والإعسار والإفلاس لجميع الأطراف المعنية، وتنوي المنشأة التسوية الصافية فعلًا. لا سداد في تاريخ التقرير. كيف يعرض البندان؟ الحالة ب (مستقلة): لمنشأة أصل مالي 90,000 ريال والتزام 65,000 ريال للطرف نفسه. تنوي الدفع صافيًا، لكن اتفاق المقاصة لا يصبح قابلًا للإنفاذ إلا إذا تعثر الطرف المقابل، ولم يحدث ذلك. كيف تعرض الأرصدة؟ وهل يكفي صافي 25,000؟",
            "en": "Case A: An entity has a recognised SAR 120,000 financial asset and SAR 85,000 financial liability with the same counterparty. Its current set-off right is enforceable in ordinary business, default, insolvency and bankruptcy for all relevant parties; it genuinely intends net settlement. No payment occurs at reporting date. How are the items presented? Case B (independent): An entity has a SAR 90,000 financial asset and SAR 65,000 financial liability with the same counterparty. It intends net settlement, but set-off is enforceable only if the counterparty defaults, and no default has occurred. How should balances be presented? Is a net SAR 25,000 enough?"
          },
          "calculation": [
            {
              "math": "120,000 − 85,000 = 35,000"
            },
            {
              "math": "120,000 × 1 = 120,000"
            },
            {
              "math": "85,000 × 1 = 85,000"
            },
            {
              "math": "90,000 − 65,000 = 25,000"
            },
            {
              "math": "90,000 × 1 = 90,000"
            },
            {
              "math": "65,000 × 1 = 65,000"
            }
          ],
          "journals": [],
          "ref": "IAS 32:42–43, AG38A"
        }
      ],
      "takeaways": [
        {
          "ar": "إجمالي الطرف المقابل نفسه ليس مبررًا للمقاصة.",
          "en": "A common counterparty alone does not justify offsetting."
        },
        {
          "ar": "إذا فشل شرط واحد، يكون العرض إجماليًا. قد تبقى إفصاحات عن ترتيبات المقاصة.",
          "en": "If one condition fails, present gross. Offsetting arrangements may still require disclosures."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "العرض الإجمالي يوضح حجم المخاطر عندما لا يكون للمنشأة حق ونية التسوية الصافية معًا.",
          "en": "Gross presentation shows exposure when both set-off right and settlement intent are not present."
        },
        "trap": {
          "ar": "لا تعتبر حق التعثر المستقبلي حقًا حاليًا، ولا تنشئ قيد إلغاء اعتراف للعرض فقط.",
          "en": "Do not treat a future-default right as current or create a derecognition journal solely for presentation."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي الأصل المعروض",
              "en": "Net asset presented"
            },
            {
              "ar": "الرصيد الإجمالي للأصل في الدفاتر",
              "en": "Gross recognised asset in ledger"
            },
            {
              "ar": "الرصيد الإجمالي للالتزام في الدفاتر",
              "en": "Gross recognised liability in ledger"
            },
            {
              "ar": "الفرق الحسابي فقط",
              "en": "Arithmetic difference only"
            },
            {
              "ar": "الأصل المعروض إجماليًا",
              "en": "Gross asset presented"
            },
            {
              "ar": "الالتزام المعروض إجماليًا",
              "en": "Gross liability presented"
            }
          ],
          "why": {
            "ar": "أ: الشرطان مجتمعان؛ تعرض قائمة المركز المالي أصلًا صافيًا 35,000. لا قيد إلغاء اعتراف أو سداد لمجرد إجراء المقاصة في العرض؛ تتبع الإفصاح IFRS 7. ب: رغم نية التسوية الصافية، لا يوجد حق حالي في المقاصة. تعرض المنشأة 90,000 أصلًا و65,000 التزامًا. 25,000 فرق تحليلي لا يصلح بديلًا عن العرض الإجمالي؛ لا قيد.",
            "en": "A: Both conditions hold, so the statement presents a net asset of 35,000. No derecognition or payment journal is required solely for net presentation; IFRS 7 disclosures remain relevant. B: Despite net-settlement intent, no currently enforceable set-off right exists. Present SAR 90,000 asset and SAR 65,000 liability. The SAR 25,000 difference is analytical only and cannot replace gross presentation; no entry."
          }
        }
      ],
      "exam": {
        "ar": "اكتب تحقق كل شرط بشكل منفصل. إذا تحقق الاثنان احسب الصافي؛ إذا فشل أحدهما اذكر الأصل والالتزام إجماليًا.",
        "en": "Assess each condition separately. If both hold calculate net; if either fails state the gross asset and liability."
      }
    }
  },
  {
    "sheet": {
      "id": "ias32-costs-distributions-exceptions",
      "title": {
        "ar": "تكاليف الإصدار والحقوق الاستثنائية والإفصاح",
        "en": "Issue costs, narrow equity exceptions and disclosure"
      },
      "summary": {
        "ar": "تكاليف إصدار الأداة وتمويلها تتبع تصنيفها. الاستثناءات من تعريف الالتزام محددة، ولا تغني عن التحقق من شروط العقد والإفصاح.",
        "en": "Issue costs and financing follow classification. Exceptions to the liability definition are narrow and do not remove the need to examine contractual terms and disclosures."
      },
      "rules": [
        {
          "title": {
            "ar": "تكاليف أسهم إضافية ومباشرة",
            "en": "Incremental and directly attributable equity costs"
          },
          "detail": {
            "ar": "يخصم من حقوق الملكية فقط ما كان إضافيًا ومنسوبًا مباشرة لإصدار الحقوق الناجح، بعد الأثر الضريبي ذي الصلة. المصروفات التي كانت ستحدث على أي حال وتكاليف الإصدار الملغى تحمل مصروفًا.",
            "en": "Deduct only incremental directly attributable successful equity issuance costs from equity, net of related income-tax benefit. Costs incurred regardless of the issue and abandoned issue costs are expensed."
          },
          "ref": "IAS 32:35, 37"
        },
        {
          "title": {
            "ar": "تكاليف الدين",
            "en": "Debt transaction costs"
          },
          "detail": {
            "ar": "بالنسبة لالتزام يقاس بالتكلفة المطفأة، تخصم تكاليف المعاملة المباشرة من قيمته الأولية وتدخل في معدل الفائدة الفعلي. أما التكاليف المباشرة لأداة تقاس بالقيمة العادلة من خلال الربح أو الخسارة فتحمل مصروفًا ابتداءً.",
            "en": "For an amortised-cost liability, deduct directly attributable transaction costs from initial carrying amount and incorporate them in EIR. Direct transaction costs of instruments measured at fair value through profit or loss are expensed initially."
          },
          "ref": "IFRS 9:5.1.1, Appendix A; IAS 32:38"
        },
        {
          "title": {
            "ar": "مخصصات التوزيع",
            "en": "Returns and distributions"
          },
          "detail": {
            "ar": "العوائد والتوزيعات والخسائر والمكاسب المتعلقة بمكون الالتزام تدخل الربح أو الخسارة وفق المعيار المنطبق، أما التوزيعات لحاملي أدوات حقوق الملكية فتخصم مباشرة من الحقوق.",
            "en": "Returns, dividends, gains and losses relating to a liability component go to profit or loss under the applicable standard, while distributions to equity holders are deducted directly from equity."
          },
          "ref": "IAS 32:35–36"
        },
        {
          "title": {
            "ar": "تسوية مشروطة واستثناءات ضيقة",
            "en": "Contingent settlement and narrow exceptions"
          },
          "detail": {
            "ar": "إذا كان الدفع نقدًا يتوقف على حدث مستقبلي غير مؤكد خارج سيطرة المصدر والحامل، فالأصل أنه التزام ما لم ينطبق استثناء محدد (مثل شرط غير حقيقي أو تسوية فقط عند التصفية وفق الفقرة 25). بعض الأدوات القابلة للرد أو عند التصفية فقط تعد حقوق ملكية بشرط تحقق كل متطلبات 16A–16D ذات الصلة؛ لا يكفي مجرد اسمها.",
            "en": "Cash settlement contingent on an uncertain future event outside issuer and holder control generally creates a liability unless a specified exception applies (such as a non-genuine condition or settlement only on liquidation under paragraph 25). Certain puttable or liquidation-only instruments qualify as equity only when all relevant 16A–16D criteria are satisfied; their label alone is insufficient."
          },
          "ref": "IAS 32:16A–16D, 25"
        },
        {
          "title": {
            "ar": "الإفصاح عن المخاطر",
            "en": "Risk disclosure"
          },
          "detail": {
            "ar": "يفصل IFRS 7 الإفصاح عن أهمية الأدوات للمركز والأداء وعن طبيعة ومدى مخاطر الائتمان والسيولة والسوق وكيفية إدارتها؛ راجع قياس IFRS 9 بعد تحديد طبيعة الأداة.",
            "en": "IFRS 7 addresses significance to financial position and performance and the nature and extent of credit, liquidity and market risks and their management. Consider IFRS 9 measurement after determining the instrument’s nature."
          },
          "ref": "IFRS 7:7, 31–42; IFRS 9:5"
        }
      ],
      "flow": [
        {
          "ar": "حدد الأداة من منظور المصدر واستخرج شروط تسوية النقد والاستثناءات.",
          "en": "Classify from the issuer's perspective and extract cash-settlement conditions and exceptions."
        },
        {
          "ar": "افصل التكاليف المباشرة الإضافية عن المصروفات المعتادة.",
          "en": "Separate directly attributable incremental costs from ordinary expenses."
        },
        {
          "ar": "اربط قياس الدين وحقوق الملكية وأثر العرض بإفصاحات المخاطر.",
          "en": "Link debt and equity measurement and presentation to risk disclosures."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "رسوم الاكتتاب الإضافية لإصدار ناجح",
            "en": "Incremental fees for successful equity issue"
          },
          "treatment": {
            "ar": "خصم مباشر من الحقوق بعد الضريبة ذات الصلة.",
            "en": "Deduction directly from equity net of related tax."
          },
          "ref": "IAS 32:37"
        },
        {
          "item": {
            "ar": "رسوم قرض إضافية يقاس بالتكلفة المطفأة",
            "en": "Incremental fees on amortised-cost borrowing"
          },
          "treatment": {
            "ar": "تخصم من قيمة الالتزام الأولية وتُطفأ بالفائدة الفعلية.",
            "en": "Deduct from initial liability carrying amount and amortise via EIR."
          },
          "ref": "IFRS 9:5.1.1"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إصدار أسهم وقرض في اليوم نفسه",
            "en": "Equity and borrowing on the same day"
          },
          "prompt": {
            "ar": "أصدرت شركة أسهمًا عادية نقدًا 200,000 ريال، ودفعت 8,000 ريال رسومًا إضافية مباشرة للإصدار الناجح و2,000 ريال حملة علاقات عامة عامة كانت ستُنفذ على أي حال (مصروف). وحصلت على قرض نقدًا 150,000 ريال بالقيمة العادلة نفسها، يقاس لاحقًا بالتكلفة المطفأة؛ دفعت 3,000 ريال رسوم معاملة إضافية مباشرة. لا ضرائب. احسب وسجل القياس الأولي فقط.",
            "en": "An issuer receives SAR 200,000 for ordinary shares, pays SAR 8,000 incremental directly attributable fees for the successful equity issue and SAR 2,000 for a general PR campaign it would undertake anyway (expense). It also receives a SAR 150,000 loan at equal fair value, subsequently measured at amortised cost, paying SAR 3,000 directly attributable incremental transaction costs. Ignore tax. Calculate and record inception only."
          },
          "calculation": [
            {
              "math": "200,000 − 8,000 = 192,000"
            },
            {
              "math": "2,000 × 1 = 2,000"
            },
            {
              "math": "150,000 − 3,000 = 147,000"
            },
            {
              "math": "200,000 − 8,000 − 2,000 + 150,000 − 3,000 = 337,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "نقدية — إصدار الأسهم",
                "en": "Cash — equity issue"
              },
              "debit": 200000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حقوق ملكية — إصدار",
                "en": "Equity — issue"
              },
              "debit": 0,
              "credit": 200000
            },
            {
              "account": {
                "ar": "حقوق ملكية — تكاليف إصدار",
                "en": "Equity — issue costs"
              },
              "debit": 8000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية — تكاليف إصدار",
                "en": "Cash — equity issue costs"
              },
              "debit": 0,
              "credit": 8000
            },
            {
              "account": {
                "ar": "مصروف علاقات عامة",
                "en": "General PR expense"
              },
              "debit": 2000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية — علاقات عامة",
                "en": "Cash — PR"
              },
              "debit": 0,
              "credit": 2000
            },
            {
              "account": {
                "ar": "نقدية — القرض",
                "en": "Cash — loan"
              },
              "debit": 150000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام القرض",
                "en": "Loan liability"
              },
              "debit": 0,
              "credit": 150000
            },
            {
              "account": {
                "ar": "التزام القرض — تكاليف المعاملة",
                "en": "Loan liability — transaction costs"
              },
              "debit": 3000,
              "credit": 0
            },
            {
              "account": {
                "ar": "نقدية — رسوم القرض",
                "en": "Cash — loan transaction costs"
              },
              "debit": 0,
              "credit": 3000
            }
          ],
          "ref": "IAS 32:35–38; IFRS 9:5.1.1"
        },
        {
          "title": {
            "ar": "أداة باسم رأس مال وشرط دفع خارج السيطرة",
            "en": "Capital-labelled instrument with an external cash trigger"
          },
          "prompt": {
            "ar": "أصدرت شركة أداة تدعى «وحدات مشاركة» بمتحصلات نقدية وقيمة عادلة 70,000 ريال. لا توزيعات إلزامية، لكن العقد يلزمها برد كامل المبلغ نقدًا إذا بلغ مؤشر أسعار خارجي مستقل مستوى محددًا؛ الشرط حقيقي وقد يحدث، خارج سيطرة المصدر والحامل، ولا يقتصر على التصفية ولا تتحقق أي استثناءات 16A–16D. لا تكاليف، افترض أن الأداة بأكملها التزام مالي وفق الشروط المعطاة. المطلوب تصنيف وعرض وقيد البداية فقط؛ لا توجد بيانات لإعادة القياس.",
            "en": "An issuer sells so-called participation units for SAR 70,000 cash equal to fair value. No mandatory distributions, but the issuer must repay the full cash amount if an independent external price index reaches a specified level. The condition is genuine and possible, outside both parties’ control, not confined to liquidation, and no paragraph 16A–16D exceptions apply. No costs; assume the whole instrument is a financial liability given the terms. Classify, present and record inception only; subsequent measurement data are not provided."
          },
          "calculation": [
            {
              "math": "70,000 × 1 = 70,000"
            },
            {
              "math": "70,000 × 1 = 70,000"
            },
            {
              "math": "70,000 − 70,000 = 0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "نقدية",
                "en": "Cash"
              },
              "debit": 70000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام مالي — وحدات المشاركة",
                "en": "Financial liability — participation units"
              },
              "debit": 0,
              "credit": 70000
            }
          ],
          "ref": "IAS 32:15–19, 25; IFRS 9:5.1.1; IFRS 7:31"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تستخدم نسبًا أو احتمالات تقديرية لتبرير تجاهل التزام نقدي تعاقدي حقيقي.",
          "en": "Do not use estimated probabilities to ignore a genuine contractual cash obligation."
        },
        {
          "ar": "تكاليف الدين وحقوق الملكية والأنشطة العامة قد تؤثر في قوائم مختلفة؛ افصلها.",
          "en": "Debt, equity and general operating costs can affect different statements; separate them."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تكامل IAS 32 وIFRS 9 وIFRS 7 يمنع خلط طبيعة الأداة وقياسها ومخاطرها.",
          "en": "IAS 32, IFRS 9 and IFRS 7 together separate instrument nature, measurement and risk."
        },
        "trap": {
          "ar": "لا تعالج جميع رسوم الإصدار كمصروف، ولا جميع المتحصلات كرأس مال.",
          "en": "Do not expense all issue fees or classify all proceeds as capital."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي متحصلات رأس المال المباشرة",
              "en": "Net equity issue proceeds"
            },
            {
              "ar": "مصروف عام منفصل",
              "en": "Separate general expense"
            },
            {
              "ar": "القيمة الأولية للقرض",
              "en": "Initial loan carrying amount"
            },
            {
              "ar": "إجمالي زيادة النقدية الصافية",
              "en": "Total net increase in cash"
            }
          ],
          "why": {
            "ar": "صافي إصدار الحقوق 192,000 قبل أثر المصروف العام؛ قيمة القرض الأولية 147,000. المصروف العام 2,000 يخفض الربح لأنه غير إضافي للإصدار. رسوم القرض ليست مصروفًا لحظيًا في حالة التكلفة المطفأة، بل تدخل حساب الفائدة الفعلية.",
            "en": "Net equity issue is 192,000 before general expense; initial loan is 147,000. The general 2,000 expense reduces profit because it is not incremental to issue. Loan fees are not immediate expense for amortised-cost debt; they enter EIR."
          }
        },
        {
          "steps": [
            {
              "ar": "النقدية المحصلة بالقيمة العادلة",
              "en": "Cash received at fair value"
            },
            {
              "ar": "إجمالي الالتزام الأولي",
              "en": "Initial liability amount"
            },
            {
              "ar": "مكون حقوق الملكية في الوقائع المعطاة",
              "en": "Equity component under stated facts"
            }
          ],
          "why": {
            "ar": "المصدر لا يملك حقًا غير مشروط لتجنب السداد النقدي عند الحدث الحقيقي الخارج عن السيطرة؛ لذلك لا يكفي اسم الأداة أو اختيارية التوزيعات لتصنيفها حقوق ملكية. القياس اللاحق وفق IFRS 9 يتطلب تفاصيل إضافية، والإفصاح عن المخاطر وفق IFRS 7.",
            "en": "The issuer lacks an unconditional ability to avoid payment upon a genuine external trigger. The label or discretionary dividends therefore do not establish equity classification. Subsequent IFRS 9 measurement requires more facts; IFRS 7 addresses risk disclosures."
          }
        }
      ],
      "exam": {
        "ar": "صنّف الأداة أولًا، استبعد غير المباشر من تكاليف الإصدار، احسب القيمة الأولية ثم علل الأثر على الحقوق أو الربح أو الالتزام، واذكر الإفصاح المناسب.",
        "en": "Classify first, exclude non-direct costs from issue costs, calculate initial carrying amount, then explain the effect on equity, profit or liability and identify relevant disclosure."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
