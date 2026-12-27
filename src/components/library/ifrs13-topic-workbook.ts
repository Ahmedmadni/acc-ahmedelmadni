import type { IfrsTopic } from "./ifrs-topic-workbooks";
/** Original bilingual DipIFR B15 study cases. */
export const ifrs13Topics = [
  {
    "sheet": {
      "id": "ifrs13-exit-price",
      "title": {
        "ar": "سعر الخروج والمعاملة المنتظمة",
        "en": "Exit price and orderly transaction"
      },
      "summary": {
        "ar": "القيمة العادلة قياس سوقي لسعر خروج حالي، وليست قيمة استخدام خاصة أو تكلفة شراء تاريخية.",
        "en": "Fair value is a market-based current exit price, not entity-specific use value or historical purchase cost."
      },
      "rules": [
        {
          "title": {
            "ar": "تعريف القياس",
            "en": "Measurement objective"
          },
          "detail": {
            "ar": "السعر الذي يُستلم عند بيع أصل أو يُدفع لنقل التزام بين مشاركين بالسوق في معاملة منتظمة بتاريخ القياس.",
            "en": "Price received to sell an asset or paid to transfer a liability between market participants in an orderly transaction at measurement date."
          },
          "ref": "IFRS 13:9,15,24"
        },
        {
          "title": {
            "ar": "معاملة منتظمة",
            "en": "Orderly transaction"
          },
          "detail": {
            "ar": "تتضمن فترة تعرض معتادة للسوق قبل تاريخ القياس؛ البيع القسري ليس مقياسًا ممثلًا بالضرورة. انخفاض نشاط السوق وحده لا يعني أن كل المعاملات غير منتظمة.",
            "en": "Assumes customary market exposure before measurement date; forced liquidation need not represent fair value. Decreased market activity does not make every transaction disorderly."
          },
          "ref": "IFRS 13:Appendix A, B37–B44"
        },
        {
          "title": {
            "ar": "مشارك السوق",
            "en": "Market participants"
          },
          "detail": {
            "ar": "افترض أطرافًا مستقلين ومطلعين وقادرين وراغبين في التعامل دون إجبار، يراعون خصائص الأصل أو الالتزام ذات الصلة. النية الفعلية للمنشأة في الاحتفاظ لا تغير سعر الخروج.",
            "en": "Assume independent, knowledgeable, able and willing participants, not compelled, considering relevant item characteristics. Entity intention to hold does not change exit price."
          },
          "ref": "IFRS 13:11,22–23, Appendix A"
        },
        {
          "title": {
            "ar": "سعر الدخول وسعر الخروج",
            "en": "Entry versus exit price"
          },
          "detail": {
            "ar": "سعر المعاملة هو سعر الدخول، وقد يختلف عن القيمة العادلة باعتبارها سعر الخروج؛ يحدد المعيار الذي يطلب القياس كيفية الاعتراف بأي فرق عند البداية.",
            "en": "Transaction price is an entry price and may differ from fair value as an exit price; the Standard requiring the measurement determines recognition of any day-one difference."
          },
          "ref": "IFRS 13:57–60"
        }
      ],
      "flow": [
        {
          "ar": "حدد تاريخ القياس والأصل أو الالتزام.",
          "en": "Identify measurement date and item."
        },
        {
          "ar": "افصل المعاملات المنتظمة عن البيع الجبري.",
          "en": "Distinguish orderly transactions from forced sales."
        },
        {
          "ar": "استند لسعر الخروج لا تكلفة الدخول.",
          "en": "Use exit price rather than entry cost."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "سعر الدخول",
            "en": "Entry price"
          },
          "treatment": {
            "ar": "المبلغ المدفوع للاقتناء، قد يختلف عن FV.",
            "en": "Amount paid to acquire; may differ from FV."
          },
          "ref": "IFRS 13:57–60"
        },
        {
          "item": {
            "ar": "سعر الخروج",
            "en": "Exit price"
          },
          "treatment": {
            "ar": "المبلغ المستلم للبيع أو المدفوع للنقل.",
            "en": "Amount received on sale or paid to transfer."
          },
          "ref": "IFRS 13:9"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تمييز بيع منتظم من تصفية جبرية",
            "en": "Orderly sale versus forced liquidation"
          },
          "prompt": {
            "ar": "معدة اقتنيت قبل سنة بـ100,000 ريال؛ بتاريخ التقرير السعر المدعوم لمعدات مطابقة في معاملة منتظمة في السوق المتاح الرئيسي 112,000، ومعاملة تصفية إجبارية موثقة 70,000 غير ممثلة للسوق؛ لا تكاليف نقل، ومنفعتها الخاصة للشركة 130,000. احسب FV فقط؛ لم يحدد معيار الاعتراف.",
            "en": "Equipment bought a year ago for SAR 100,000. At reporting date supported price for identical equipment in orderly transaction in accessible principal market 112,000; documented forced liquidation 70,000 is unrepresentative; no transport costs. Entity-specific benefit value 130,000. Compute FV only; recognition standard unspecified."
          },
          "calculation": [
            {
              "math": "112,000"
            },
            {
              "math": "112,000 − 100,000 = 12,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 13:9,15,22–24,B43–B44"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تتجاهل كل أسعار السوق لمجرد انخفاض النشاط.",
          "en": "Do not disregard all market prices merely because activity falls."
        },
        {
          "ar": "FV ليس بالضرورة مبلغ الاسترداد الخاص بالمنشأة.",
          "en": "FV need not equal entity-specific recovery."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الهدف تمثيل سعر خروج السوق في التاريخ الحالي.",
          "en": "Objective is current market exit price."
        },
        "trap": {
          "ar": "لا تسجل مكسبًا بمجرد قياس FV.",
          "en": "Do not post gain merely from measuring FV."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "سعر الخروج المنتظم",
              "en": "Orderly exit price"
            },
            {
              "ar": "فرق السعر عن التكلفة التاريخية (للمقارنة)",
              "en": "Difference from historical cost (comparison)"
            }
          ],
          "why": {
            "ar": "FV 112,000؛ لا يعتمد على التصفية الجبرية غير الممثلة أو نية الاحتفاظ أو منفعة الشركة. فرق 12,000 ليس قيدًا تلقائيًا، فالمعيار الأساسي غير محدد.",
            "en": "FV 112,000; not based on unrepresentative forced liquidation, hold intention or entity-specific benefits. Difference 12,000 is not an automatic entry; underlying standard unspecified."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN نوع السعر والتاريخ والسوق قبل الحساب.",
        "en": "EXPLAIN price type, date and market before calculation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs13-markets-costs",
      "title": {
        "ar": "السوق الرئيسي والأكثر منفعة والتكاليف",
        "en": "Principal and most advantageous markets and costs"
      },
      "summary": {
        "ar": "السوق الرئيسي مقدم حتى لو كان سوق آخر أكثر منفعة؛ عند عدم وجوده اختر الأكثر منفعة من الأسواق المتاحة. لا تخصم تكاليف المعاملة من FV؛ تكاليف النقل تعدل السعر إذا كان الموقع خاصية.",
        "en": "Principal market takes precedence even when another is more advantageous; absent principal use most advantageous accessible market. Transaction costs are not deducted from FV; transport adjusts price if location is characteristic."
      },
      "rules": [
        {
          "title": {
            "ar": "السوق الرئيسي",
            "en": "Principal market"
          },
          "detail": {
            "ar": "السوق الأكبر حجمًا ومستوى نشاط للأصل أو الالتزام من الأسواق التي يمكن للمنشأة الوصول إليها بتاريخ القياس. يُفترض السوق المعتاد إذا لم توجد أدلة عكسية.",
            "en": "Market with greatest volume and level of activity for asset/liability among markets entity can access at measurement date. Normal trading market presumed absent contrary evidence."
          },
          "ref": "IFRS 13:16–19, Appendix A"
        },
        {
          "title": {
            "ar": "الأكثر منفعة",
            "en": "Most advantageous market"
          },
          "detail": {
            "ar": "عند غياب سوق رئيسي، اختر سوقًا متاحًا يعظم صافي مبلغ بيع الأصل أو يقلل مبلغ نقل الخصم بعد النظر في تكاليف المعاملة والنقل.",
            "en": "Absent a principal market, choose accessible market maximising net amount received for asset or minimising net amount paid for liability after transaction and transport costs."
          },
          "ref": "IFRS 13:16,25–26, Appendix A"
        },
        {
          "title": {
            "ar": "التكاليف",
            "en": "Costs"
          },
          "detail": {
            "ar": "تكاليف المعاملة ليست خاصية للأصل/الخصم ولا تخصم من FV، وإن دخلت اختيار السوق الأكثر منفعة. النقل يخصم عند كون الموقع خاصية، لنقل الأصل من موقعه الحالي إلى السوق.",
            "en": "Transaction costs are not item characteristics and not deducted from FV, even though considered to choose most advantageous market. Deduct transport from current location to market where location is an asset characteristic."
          },
          "ref": "IFRS 13:25–26"
        }
      ],
      "flow": [
        {
          "ar": "افحص الأسواق المتاحة والحجم والنشاط.",
          "en": "Assess accessible markets, volume and activity."
        },
        {
          "ar": "اختر الرئيسي إن وجد، وإلا الأكثر منفعة.",
          "en": "Choose principal if present, else most advantageous."
        },
        {
          "ar": "عدل سعر السوق المختار فقط للنقل المنطبق.",
          "en": "Adjust selected market price only for applicable transport."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تكلفة المعاملة",
            "en": "Transaction cost"
          },
          "treatment": {
            "ar": "تدخل مقارنة السوق الأكثر منفعة لا قياس FV.",
            "en": "Enters most-advantageous comparison, not FV."
          },
          "ref": "IFRS 13:25"
        },
        {
          "item": {
            "ar": "تكلفة النقل",
            "en": "Transport cost"
          },
          "treatment": {
            "ar": "تطرح من السعر إذا كان الموقع خاصية.",
            "en": "Deduct where location is asset characteristic."
          },
          "ref": "IFRS 13:26"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "أولوية السوق الرئيسي",
            "en": "Principal market priority"
          },
          "prompt": {
            "ar": "أصل مادي موقعه خاصية. السوق A متاح والأكبر نشاطًا وحجمًا بوضوح: سعر 150,000 ريال، عمولة 8,000 ونقل 5,000. السوق B متاح: سعر 160,000، عمولة 3,000 ونقل 4,000. احسب FV، لا قيد قياس مطلوب.",
            "en": "Physical asset, location a characteristic. Accessible A demonstrably greatest volume/activity: price SAR 150,000, commission 8,000 and transport 5,000. Accessible B: price 160,000, commission 3,000 and transport 4,000. Compute FV, no entry requested."
          },
          "calculation": [
            {
              "math": "150,000 − 8,000 − 5,000 = 137,000"
            },
            {
              "math": "160,000 − 3,000 − 4,000 = 153,000"
            },
            {
              "math": "150,000 − 5,000 = 145,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 13:16–19,25–26"
        },
        {
          "title": {
            "ar": "اختيار الأكثر منفعة عند غياب الرئيسي",
            "en": "Most advantageous where principal absent"
          },
          "prompt": {
            "ar": "لا يوجد سوق رئيسي يمكن تحديده. السوق C المتاح سعره 128,000 ريال، تكلفة معاملة 2,000 ونقل 6,000. D متاح سعره 132,000، تكلفة معاملة 9,000 ونقل 7,000. سوق E غير متاح سعره 150,000 وتكلفتاه صفـر. الموقع خاصية للأصل. حدد السوق وFV فقط.",
            "en": "No principal market identifiable. Accessible C price SAR 128,000, transaction cost 2,000, transport 6,000. Accessible D price 132,000, transaction cost 9,000, transport 7,000. Inaccessible E price 150,000, zero costs. Location an asset characteristic. Identify market and FV only."
          },
          "calculation": [
            {
              "math": "128,000 − 2,000 − 6,000 = 120,000"
            },
            {
              "math": "132,000 − 9,000 − 7,000 = 116,000"
            },
            {
              "math": "128,000 − 6,000 = 122,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 13:16–19,25–26"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تنتقل إلى الأكثر منفعة إذا ثبت سوق رئيسي.",
          "en": "Do not switch to advantageous market when principal exists."
        },
        {
          "ar": "السوق غير المتاح خارج المقارنة.",
          "en": "Inaccessible market excluded."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "القياس يميز اختيار السوق عن سعر الخروج.",
          "en": "Measurement distinguishes market selection and exit price."
        },
        "trap": {
          "ar": "لا تخلط النقل مع العمولة.",
          "en": "Do not confuse transport with commission."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي A للمقارنة",
              "en": "A net comparison"
            },
            {
              "ar": "صافي B للمقارنة",
              "en": "B net comparison"
            },
            {
              "ar": "FV السوق الرئيسي",
              "en": "Principal market FV"
            }
          ],
          "why": {
            "ar": "A هو الرئيسي حتى مع صافي أعلى في B. العمولة لا تخصم من FV، والنقل يلزم لأن الموقع خاصية. لا اعتراف تلقائي.",
            "en": "A is principal despite higher net B. Commission not deducted from FV; transport applies because location is characteristic. No automatic recognition."
          }
        },
        {
          "steps": [
            {
              "ar": "صافي C",
              "en": "C net"
            },
            {
              "ar": "صافي D",
              "en": "D net"
            },
            {
              "ar": "FV بعد اختيار C",
              "en": "FV after choosing C"
            }
          ],
          "why": {
            "ar": "C الأكثر منفعة من الأسواق المتاحة؛ E غير متاح ويستبعد. صافي 120,000 للاختيار فقط، وFV 122,000 قبل تكاليف المعاملة.",
            "en": "C most advantageous among accessible markets; E excluded. Net 120,000 used only for choice; FV 122,000 before transaction costs."
          }
        }
      ],
      "exam": {
        "ar": "SHOW مقارنة الأسواق ثم FV بعد الاختيار.",
        "en": "SHOW market comparison then FV after selection."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs13-unit-premise",
      "title": {
        "ar": "وحدة الحساب والاستخدام الأعلى والأفضل",
        "en": "Unit of account and highest and best use"
      },
      "summary": {
        "ar": "وحدة الحساب يحددها المعيار الأساسي؛ أعلى وأفضل استخدام للأصل غير المالي يجب أن يكون ممكنًا ماديًا ومسموحًا قانونًا ومجديًا ماليًا من منظور السوق.",
        "en": "Unit of account determined by underlying standard; non-financial asset highest and best use must be physically possible, legally permissible and financially feasible from market perspective."
      },
      "rules": [
        {
          "title": {
            "ar": "الوحدة والخصائص",
            "en": "Unit and characteristics"
          },
          "detail": {
            "ar": "حدد الأصل المنفرد أو مجموعة الأصول والخصوم وفق وحدة الحساب في المعيار الذي يطلب القياس. راع خصائص الموقع والحالة وقيود البيع أو الاستخدام التي يراعيها مشارك السوق؛ لا قيود تخص المالك وحده ولا تنتقل للأصل.",
            "en": "Determine individual item or group under unit of account specified by requiring standard. Consider condition, location and asset-specific sale/use restrictions market participants price; exclude owner-specific non-transferring restrictions."
          },
          "ref": "IFRS 13:11–14"
        },
        {
          "title": {
            "ar": "أعلى وأفضل استخدام",
            "en": "Highest and best use"
          },
          "detail": {
            "ar": "للأصول غير المالية، قارن الاستخدامات الممكنة ماديًا والمسموحة قانونًا والمجدية ماليًا، من منظور السوق. يفترض الاستخدام الحالي أعلى وأفضل ما لم تدل عوامل السوق على خلافه، حتى إن نوت المنشأة غير ذلك.",
            "en": "For non-financial assets evaluate physically possible, legally permissible, financially feasible uses from market perspective. Current use presumed highest/best absent contrary market evidence, even if entity intends another use."
          },
          "ref": "IFRS 13:27–30"
        },
        {
          "title": {
            "ar": "فرضية التقييم",
            "en": "Valuation premise"
          },
          "detail": {
            "ar": "قد تتعاظم القيمة باستعمال الأصل مع أصول أو خصوم مكملة أو منفردًا. افترض توفر الأصول المكملة لمشارك السوق عند الاستخدام المشترك، دون تغيير وحدة الحساب المحددة.",
            "en": "Value may be maximised in combination with complementary assets/liabilities or alone. Assume complementary items available to market participant when used in combination, without changing prescribed unit of account."
          },
          "ref": "IFRS 13:31–33"
        }
      ],
      "flow": [
        {
          "ar": "حدد وحدة الحساب والخصائص القابلة للانتقال.",
          "en": "Identify unit and transferable characteristics."
        },
        {
          "ar": "افحص الإمكان المادي والقانوني والجدوى.",
          "en": "Assess physical, legal feasibility and economics."
        },
        {
          "ar": "حدد أفضل استخدام وفرضية القياس.",
          "en": "Choose highest/best use and valuation premise."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "قيد على الأصل",
            "en": "Asset-specific restriction"
          },
          "treatment": {
            "ar": "يؤثر إذا يراعيه المشتري وينتقل إليه.",
            "en": "Affects value if buyer considers and it transfers."
          },
          "ref": "IFRS 13:11–12"
        },
        {
          "item": {
            "ar": "قيد على المنشأة",
            "en": "Entity-specific restriction"
          },
          "treatment": {
            "ar": "لا يغير FV لمشارك السوق إن لم ينتقل.",
            "en": "Does not affect market FV if non-transferring."
          },
          "ref": "IFRS 13:11–12"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "أرض واستخدام بديل مجدٍ",
            "en": "Land and economically feasible alternative"
          },
          "prompt": {
            "ar": "أرض غير مالية تستخدم كمستودع، سعر خروجها كأرض لاستعمال المستودع 400,000 ريال. الاستعمال السكني ممكن ماديًا ومسموح قانونًا ويحقق قيمة سوقية 520,000 بعد التحويل، وتكلفة التحويل المطلوبة 70,000 تشمل كل متطلبات التحويل وعائد المشاركين الطبيعي، بحيث السعر المدعوم للأرض قبل التحويل يساوي الفرق. مشروع تجاري آخر غير مسموح قانونًا رغم قيمة 600,000. قس FV للأرض فقط.",
            "en": "Non-financial land used as warehouse site: exit price as warehouse land SAR 400,000. Residential use physically possible and legally allowed gives market value 520,000 after conversion; required conversion costs 70,000 include all conversion requirements and normal market-participant return, so supported price of land before conversion equals difference. Other commercial use legally prohibited despite value 600,000. Measure land FV only."
          },
          "calculation": [
            {
              "math": "400,000"
            },
            {
              "math": "520,000 − 70,000 = 450,000"
            },
            {
              "math": "max(400,000, 450,000) = 450,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 13:27–30"
        },
        {
          "title": {
            "ar": "أصل مع قيد ينتقل للمشتري",
            "en": "Asset with transferable restriction"
          },
          "prompt": {
            "ar": "أصل آلة مشابهة غير مقيدة قيمتها 100,000 ريال. قيد استخدام قانوني ملازم للآلة ينتقل لأي مشتري؛ مشاركو السوق يعكسونه بخصم 12,000. قيد داخلي على المالك الحالي يمنعه من البيع لمدة شهر ولا ينتقل للمشتري وهو غير مؤثر في إمكانية الوصول لسوق القياس المفترض. سعر الأصل المقيد مع الأصول المكملة المتاحة في السوق 88,000 ومنفردًا 80,000. حدد FV للآلة نفسها وفق وحدة الحساب المحددة منفردة.",
            "en": "Comparable unrestricted machine SAR 100,000. Legal use restriction inherent in machine transfers to any buyer; market participants price it at 12,000 discount. Current owner's internal one-month sale restriction does not transfer and does not prevent access to assumed measurement market. Restricted machine value in combination with complementary items available to market participants 88,000; standalone 80,000. Measure machine itself under prescribed individual unit of account."
          },
          "calculation": [
            {
              "math": "100,000 − 12,000 = 88,000"
            },
            {
              "math": "max(88,000, 80,000) = 88,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 13:11–14,31–33"
        }
      ],
      "takeaways": [
        {
          "ar": "أعلى وأفضل استخدام لا يطبق على الأصول المالية أو الخصوم.",
          "en": "Highest and best use is not applied to financial assets or liabilities."
        },
        {
          "ar": "الفرضية لا تبدل وحدة الحساب.",
          "en": "Premise does not change unit of account."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "السوق يقيّم الاستخدام الذي يعظم منفعة الأصل غير المالي الممكنة.",
          "en": "Market prices feasible use maximising non-financial asset benefit."
        },
        "trap": {
          "ar": "الاستخدام المحظور قانونًا ليس بديلًا صالحًا.",
          "en": "Legally prohibited use is not viable."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "قيمة الاستخدام الحالي",
              "en": "Current use"
            },
            {
              "ar": "السكن قبل التحويل",
              "en": "Residential before conversion"
            },
            {
              "ar": "FV لأفضل استخدام قانوني ومجدٍ",
              "en": "FV of highest feasible use"
            }
          ],
          "why": {
            "ar": "أفضل استخدام سوقي هو السكن؛ المشروع الممنوع يستبعد. تكلفة التحويل ليست عمولة البيع وإنما جزء من تقدير أفضل استخدام. نية الاستمرار كمستودع غير حاكمة؛ لا قيد بدون المعيار الأساسي.",
            "en": "Residential use maximises market value; prohibited project excluded. Conversion costs are not sale commissions, but inputs to highest/best use. Intention to remain warehouse not decisive; no entry without underlying standard."
          }
        },
        {
          "steps": [
            {
              "ar": "أثر القيد الملازم",
              "en": "Transferable restriction effect"
            },
            {
              "ar": "أفضل فرضية تقييم",
              "en": "Best valuation premise"
            }
          ],
          "why": {
            "ar": "قيد المالك وحده لا يخفض القيمة؛ القيد الملازم يدخل. استخدام مشترك يزيد قيمة الآلة نفسها، وليس جمع قيم الأصول المكملة في وحدة الحساب. لا قيد مطلوب.",
            "en": "Owner-only restriction does not reduce value; transferable restriction does. Combination use maximises the machine's own value; do not add complement assets to prescribed unit. No entry requested."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الاستخدامات المؤهلة فقط وسبب الاستبعاد.",
        "en": "SHOW eligible uses only and reason for exclusions."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs13-liability-credit",
      "title": {
        "ar": "الخصوم ونقل الالتزام ومخاطر عدم الأداء",
        "en": "Liabilities, transfer and non-performance risk"
      },
      "summary": {
        "ar": "سعر نقل الخصم ليس مبلغ تسويته أو إلغائه؛ يفترض انتقال الالتزام إلى مشارك آخر واستمراره، مع مخاطر عدم الأداء بما فيها الائتمان الذاتي.",
        "en": "Liability transfer price is not settlement or extinguishment; liability remains outstanding and transfers to another participant, including non-performance risk such as own credit."
      },
      "rules": [
        {
          "title": {
            "ar": "نقل مفترض",
            "en": "Hypothetical transfer"
          },
          "detail": {
            "ar": "الخصم يبقى قائمًا والمشتري المفترض ملزم بالوفاء؛ لا يُعد الخصم ملغى عند تاريخ القياس.",
            "en": "Liability remains outstanding and hypothetical transferee must fulfil it; not extinguished at measurement date."
          },
          "ref": "IFRS 13:34–35"
        },
        {
          "title": {
            "ar": "مخاطر عدم الأداء",
            "en": "Non-performance risk"
          },
          "detail": {
            "ar": "تتضمن مخاطر عدم الوفاء، بما فيها مخاطر الائتمان الذاتي، ويفترض ثباتها قبل وبعد النقل. عندما يوجد سعر أصل مطابق في يد طرف آخر، يستفاد منه وفق الشروط، وإلا تستخدم تقنية مناسبة.",
            "en": "Includes risk of non-fulfilment, including own credit, assumed unchanged before/after transfer. Use corresponding asset price held by another party where applicable; otherwise appropriate technique."
          },
          "ref": "IFRS 13:37–44"
        },
        {
          "title": {
            "ar": "قيود النقل",
            "en": "Restrictions on transfer"
          },
          "detail": {
            "ar": "لا يضاف تعديل منفصل لقيد منع نقل الخصم؛ القيد مضمن صراحة أو ضمنًا في المدخلات الأخرى. لا تقاس وديعة واجبة الدفع عند الطلب بأقل من مبلغ الطلب مخصومًا من أول تاريخ يمكن المطالبة فيه.",
            "en": "No separate adjustment for restriction preventing transfer; restriction already implicit/explicit in other inputs. Demand liability FV not less than amount payable on demand discounted from earliest demand date."
          },
          "ref": "IFRS 13:45–47"
        }
      ],
      "flow": [
        {
          "ar": "حدد نقلًا لا تسوية.",
          "en": "Define transfer not settlement."
        },
        {
          "ar": "حدد مصادر السعر أو التدفقات والمخاطر.",
          "en": "Identify price sources or cash flows and risks."
        },
        {
          "ar": "راع الائتمان الذاتي ولا تكرر القيد.",
          "en": "Reflect own credit without double-counting restrictions."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "خصم مالي",
            "en": "Financial liability"
          },
          "treatment": {
            "ar": "مخاطر عدم الأداء تؤثر في FV.",
            "en": "Non-performance risk affects FV."
          },
          "ref": "IFRS 13:42–44"
        },
        {
          "item": {
            "ar": "قيد نقل",
            "en": "Transfer restriction"
          },
          "treatment": {
            "ar": "لا تعديل منفصل إضافي.",
            "en": "No separate additional adjustment."
          },
          "ref": "IFRS 13:45"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "التزام وخصم يعكس الائتمان الذاتي",
            "en": "Liability and own-credit-inclusive discount"
          },
          "prompt": {
            "ar": "خصم سند بقيمة سداد 121,000 ريال بعد سنتين، دون كوبون؛ لا سعر سوق مباشر. معدل سوق مناسب 10% سنويًا يشمل مخاطر عدم الأداء والائتمان الذاتي الملائمة، وافترض بقية المدخلات مكتملة. مبلغ التسوية النقدية اليوم مع الدائن 115,000 خيار مستقل لا يمثل نقلًا. احسب FV فقط دون قيد.",
            "en": "Bond liability redemption SAR 121,000 in two years, no coupon, no direct market quote. Appropriate market rate 10% annually includes relevant non-performance and own-credit risk; other inputs complete. Optional negotiated immediate settlement with creditor 115,000 is separate and does not represent transfer. Compute FV only, no entry."
          },
          "calculation": [
            {
              "math": "(1 + 10%)² = 1.21"
            },
            {
              "math": "121,000 ÷ 1.21 = 100,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 13:34,40–44"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تتجاهل مخاطر الائتمان الذاتي في قياس FV.",
          "en": "Do not omit own-credit risk in FV measurement."
        },
        {
          "ar": "مكان الاعتراف يتبع المعيار الأساسي.",
          "en": "Recognition follows underlying standard."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "سعر نقل الخصم يعكس تقييم مشارك السوق لواجب مستمر.",
          "en": "Transfer price reflects market participant valuation of continuing duty."
        },
        "trap": {
          "ar": "لا تخلط قياس الخصم وإلغاء الاعتراف به.",
          "en": "Do not confuse measuring liability with derecognition."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "معامل الخصم",
              "en": "Discount factor"
            },
            {
              "ar": "FV الخصم",
              "en": "Liability FV"
            }
          ],
          "why": {
            "ar": "نقيس سعر نقل الخصم 100,000 بتدفقات ومعدل مشاركي السوق؛ لا نستخدم مبلغ التسوية المستقل 115,000 أو نكرر تعديل الائتمان الذاتي الموجود بالمعدل. IFRS 13 لا يحدد مكان الاعتراف بالتغير.",
            "en": "Measure transfer price 100,000 with market participant cash flows/rate. Do not use independent settlement amount 115,000 or duplicate own-credit adjustment embedded in rate. IFRS 13 does not prescribe recognition location."
          }
        }
      ],
      "exam": {
        "ar": "SHOW التدفق والمعدل وEXPLAIN عدم الأداء.",
        "en": "SHOW cash flow/rate and EXPLAIN non-performance."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs13-valuation-techniques",
      "title": {
        "ar": "تقنيات التقييم: السوق والدخل والتكلفة",
        "en": "Valuation techniques: market, income and cost"
      },
      "summary": {
        "ar": "اختر تقنية أو تقنيات مناسبة للظروف والبيانات لتقدير سعر الخروج؛ عظّم المدخلات القابلة للرصد وقلّل غير القابلة للرصد.",
        "en": "Choose suitable technique(s) given circumstances/data to estimate exit price; maximise observable and minimise unobservable inputs."
      },
      "rules": [
        {
          "title": {
            "ar": "منهج السوق",
            "en": "Market approach"
          },
          "detail": {
            "ar": "يستخدم أسعار ومعاملات السوق لأصول أو خصوم مطابقة أو مماثلة، مثل مضاعفات مقارنة ملائمة.",
            "en": "Uses market prices/transactions for identical or similar items, e.g. suitable comparable multiples."
          },
          "ref": "IFRS 13:61–62, B5–B7"
        },
        {
          "title": {
            "ar": "منهج الدخل",
            "en": "Income approach"
          },
          "detail": {
            "ar": "يحول التدفقات المستقبلية إلى مبلغ حالي باستخدام توقعات السوق والمخاطر ومعدل مناسب دون ازدواج.",
            "en": "Converts future amounts into present value using market expectations and suitable risk assumptions/rates without duplication."
          },
          "ref": "IFRS 13:B10–B30"
        },
        {
          "title": {
            "ar": "منهج التكلفة",
            "en": "Cost approach"
          },
          "detail": {
            "ar": "يعكس المبلغ اللازم حاليًا لاستبدال قدرة الخدمة للأصل من منظور مشارك السوق، بعد التقادم المادي والوظيفي والاقتصادي المناسب؛ ليس التكلفة التاريخية.",
            "en": "Reflects current replacement cost of asset's service capacity from market participant perspective, adjusted for relevant physical, functional and economic obsolescence; not historical cost."
          },
          "ref": "IFRS 13:B8–B9"
        },
        {
          "title": {
            "ar": "اختيار التقنية",
            "en": "Technique selection"
          },
          "detail": {
            "ar": "استخدم باستمرار، لكن غيّر عند ظهور معلومات أو سوق أو تحسين تقنية يجعلها أكثر تمثيلًا؛ التغيير في التقدير المحاسبي، لا تختَر أعلى رقم آليًا من نتائج التقنيات.",
            "en": "Apply consistently, but change when new information/market/improved technique makes estimate more representative; change in accounting estimate, not automatic selection of highest technique result."
          },
          "ref": "IFRS 13:65–66"
        }
      ],
      "flow": [
        {
          "ar": "حدد البيانات والتقنية.",
          "en": "Identify data and technique."
        },
        {
          "ar": "عدّل المدخلات للفروق ذات الصلة.",
          "en": "Adjust inputs for relevant differences."
        },
        {
          "ar": "راجع مدى تمثيل الخروج والمخاطر.",
          "en": "Assess exit-price and risk representation."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الدخل",
            "en": "Income"
          },
          "treatment": {
            "ar": "قيمة حالية للتدفقات السوقية.",
            "en": "PV of market-based future amounts."
          },
          "ref": "IFRS 13:B10"
        },
        {
          "item": {
            "ar": "التكلفة",
            "en": "Cost"
          },
          "treatment": {
            "ar": "قدرة خدمة بديلة حالية بعد التقادم.",
            "en": "Current replacement service capacity less obsolescence."
          },
          "ref": "IFRS 13:B8–B9"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "قيمة سوقية بمضاعف مقارنة",
            "en": "Market value by comparable multiple"
          },
          "prompt": {
            "ar": "حصة شركة غير مدرجة؛ طريقة السوق المناسبة تستخدم مضاعف أرباح تشغيلية 5 مرات، مؤيد بمعاملات مماثلة ومعدل بالفعل للفروق ذات الصلة. أرباح تشغيلية قابلة للاستدامة وفق توقع السوق 60,000 ريال، دين صافٍ 40,000. المطلوب قيمة حقوق الملكية كلها ثم قيمة حصة 10%؛ افترض أن الوحدة حصة 10% ولا علاوة أو خصم مناسب لطبيعتها، وأن المضاعف على قيمة المنشأة قبل الدين. لا قيد.",
            "en": "Unlisted company stake; appropriate market method uses operating earnings multiple 5x, supported by comparable transactions and already adjusted for relevant differences. Sustainable market-based operating earnings SAR 60,000, net debt 40,000. Compute total equity then 10% stake; assume unit of account 10% holding with no applicable premium/discount and multiple applies to enterprise value before debt. No entry."
          },
          "calculation": [
            {
              "math": "60,000 × 5 = 300,000"
            },
            {
              "math": "300,000 − 40,000 = 260,000"
            },
            {
              "math": "260,000 × 10% = 26,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 13:61–62,B5–B7"
        },
        {
          "title": {
            "ar": "قيمة حالية مقابل تكلفة الاستبدال",
            "en": "Present value versus replacement cost"
          },
          "prompt": {
            "ar": "مسألتان مستقلتان: أصل أول تدفقاته النقدية المتوقعة وفق السوق 110,000 ريال بعد سنة و121,000 بعد سنتين، ومعدل 10% مناسب دون تدفقات أخرى. أصل ثان متخصص لا ينتج تدفقات مستقلة ويستعمل منهج التكلفة: استبدال قدرة الخدمة الحالية 250,000 ونقص مادي 30,000 ووظيفي واقتصادي 20,000، تخفيضات منفصلة وغير متداخلة يدعمها السوق. احسب FV لكل أصل وفق التقنية المناسبة فقط.",
            "en": "Independent cases: first asset market-based cash flows SAR 110,000 after year one and 121,000 after year two, 10% appropriate rate and no other flows. Second specialised asset has no independent flows and uses cost approach: current service-capacity replacement 250,000, physical obsolescence 30,000, separate functional/economic 20,000, non-overlapping market-supported deductions. Calculate each FV using appropriate technique only."
          },
          "calculation": [
            {
              "math": "110,000 ÷ 1.10 = 100,000"
            },
            {
              "math": "121,000 ÷ 1.21 = 100,000"
            },
            {
              "math": "100,000 + 100,000 = 200,000"
            },
            {
              "math": "250,000 − 30,000 − 20,000 = 200,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 13:B8–B10"
        }
      ],
      "takeaways": [
        {
          "ar": "عظّم المدخلات المرصودة.",
          "en": "Maximise observable inputs."
        },
        {
          "ar": "نفس التقنية قد تقع بأي مستوى حسب مدخلاتها.",
          "en": "Same technique may fall in different hierarchy levels according to inputs."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التقنيات أدوات لتقدير السعر وليست قواعد مختلفة للاعتراف.",
          "en": "Techniques estimate price rather than separate recognition rules."
        },
        "trap": {
          "ar": "لا تأخذ أعلى نتيجة تلقائيًا.",
          "en": "Do not automatically choose highest technique output."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "قيمة المنشأة",
              "en": "Enterprise value"
            },
            {
              "ar": "قيمة حقوق الملكية",
              "en": "Equity value"
            },
            {
              "ar": "قياس الحصة",
              "en": "Stake measurement"
            }
          ],
          "why": {
            "ar": "المضاعف يحدد قيمة المنشأة لا حقوق الملكية؛ يطرح الدين الصافي مرة واحدة. لا تُخترع خصومات غير مدعومة ولا يسجل قيد بمجرد التقييم.",
            "en": "Multiple gives enterprise, not equity, value; deduct net debt once. Do not invent unsupported discounts or post a journal solely for valuation."
          }
        },
        {
          "steps": [
            {
              "ar": "قيمة السنة الأولى",
              "en": "Year one PV"
            },
            {
              "ar": "قيمة السنة الثانية",
              "en": "Year two PV"
            },
            {
              "ar": "FV الدخل للأصل الأول",
              "en": "First asset income FV"
            },
            {
              "ar": "FV التكلفة للأصل الثاني",
              "en": "Second asset cost FV"
            }
          ],
          "why": {
            "ar": "التساوي عددي مصادفة؛ الأصلان مستقلان. لا نستخدم تكلفة تاريخية أو إهلاك دفتري بدل التقادم السوقي، ولا تدفقات خاصة بالمنشأة بدل السوق.",
            "en": "Equal outputs coincidental; independent assets. Do not substitute historic cost/book depreciation for market obsolescence or entity-specific cash flows for market cash flows."
          }
        }
      ],
      "exam": {
        "ar": "SHOW المدخلات والتعديلات وEXPLAIN سبب التقنية.",
        "en": "SHOW inputs/adjustments and EXPLAIN technique choice."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs13-hierarchy-inputs",
      "title": {
        "ar": "التسلسل الهرمي للمدخلات",
        "en": "Fair value input hierarchy"
      },
      "summary": {
        "ar": "القياس كله يصنف في مستوى أدنى مدخل جوهري للقياس، لا مستوى التقنية أو أغلبية المدخلات.",
        "en": "Entire measurement classified by lowest-level significant input, not technique or majority of inputs."
      },
      "rules": [
        {
          "title": {
            "ar": "المستوى الأول",
            "en": "Level 1"
          },
          "detail": {
            "ar": "سعر معلن غير معدل في سوق نشط لبند مطابق متاح بتاريخ القياس؛ السعر × الكمية حتى إذا كان حجم الحيازة كبيرًا ولا يسمح بخصم الحصة الكبيرة.",
            "en": "Unadjusted quoted price in active market for identical accessible item at measurement date; price × quantity even for a large holding; blockage discount prohibited."
          },
          "ref": "IFRS 13:69,76–80"
        },
        {
          "title": {
            "ar": "المستويان الثاني والثالث",
            "en": "Levels 2 and 3"
          },
          "detail": {
            "ar": "المستوى الثاني مدخلات قابلة للرصد مباشرة أو غير مباشرة غير المستوى الأول، مثل أسعار مماثلة ومعدلات السوق. الثالث غير قابل للرصد، يستخدم أفضل المعلومات المتاحة المعدلة لافتراضات المشاركين والمخاطر.",
            "en": "Level 2 observable direct or indirect inputs other than Level 1, e.g. similar prices and market rates. Level 3 unobservable inputs use best available information adjusted to participant assumptions and risk."
          },
          "ref": "IFRS 13:81–90"
        },
        {
          "title": {
            "ar": "الجوهري الأدنى وفرق العرض والطلب",
            "en": "Lowest significant input and bid-ask"
          },
          "detail": {
            "ar": "عند استخدام مدخلات من مستويات مختلفة يصنف القياس بأدنى مدخل جوهري في مجموعه. اختر السعر داخل نطاق العرض والطلب الأكثر تمثيلًا للقيمة؛ استخدام سعر عرض للأصل وطلب للخصم جائز لا إلزامي، والمعدل المتوسط اصطلاح جائز عند ملاءمته.",
            "en": "Classify entire measurement at lowest-level significant input. Within bid-ask spread use price most representative of FV; bid for asset and ask for liability permitted but not mandatory, midpoint practical convention permitted if appropriate."
          },
          "ref": "IFRS 13:70–73"
        }
      ],
      "flow": [
        {
          "ar": "حدد المدخلات ومستواها.",
          "en": "Identify inputs and levels."
        },
        {
          "ar": "حدد الجوهري الأدنى.",
          "en": "Identify lowest significant input."
        },
        {
          "ar": "لا تضف خصم كمية خارج وحدة الحساب.",
          "en": "Do not add blockage discount outside unit."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "سعر مطابق نشط",
            "en": "Identical active price"
          },
          "treatment": {
            "ar": "Level 1 غير معدل.",
            "en": "Unadjusted Level 1."
          },
          "ref": "IFRS 13:76"
        },
        {
          "item": {
            "ar": "تعديل جوهري غير مرصود",
            "en": "Significant unobservable adjustment"
          },
          "treatment": {
            "ar": "يصنف القياس كله Level 3.",
            "en": "Entire valuation classified Level 3."
          },
          "ref": "IFRS 13:75,83"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "سعر معلن وحيازة كبيرة",
            "en": "Quoted price and large holding"
          },
          "prompt": {
            "ar": "استثمار 20,000 سهم مطابق متداول بسوق نشط متاح. سعر العرض 10 والطلب 10.40 ريال. سياسة التسعير المدعومة تثبت أن 10 هو السعر الأكثر تمثيلًا لأصل في تاريخ القياس. اقترح المدير خصم 5% فقط لأن حجم حيازته لن يباع دفعة واحدة. وحدة الحساب هي السهم الفردي، لا تعديلات مسموحة أخرى. احسب FV والمستوى دون قيد.",
            "en": "Investment 20,000 identical shares traded in accessible active market. Bid SAR 10, ask 10.40. Supported pricing policy establishes 10 is most representative for asset at measurement date. Manager suggests 5% discount solely because holding size cannot be sold at once. Unit individual share, no other permitted adjustment. Calculate FV and level, no entry."
          },
          "calculation": [
            {
              "math": "20,000 × 10 = 200,000"
            },
            {
              "math": "200,000 × 5% = 10,000 (not applied)"
            }
          ],
          "journals": [],
          "ref": "IFRS 13:69–70,76–80"
        },
        {
          "title": {
            "ar": "أدنى مدخل جوهري",
            "en": "Lowest significant input"
          },
          "prompt": {
            "ar": "تقييم أصل بمقارنة سعر أصل مشابه نشط 300,000 ريال (مدخل مستوى 2). تعديل خافض ملائم جوهري بسبب جودة أقل قدره 60,000 ريال غير قابل للرصد ومدعوم بأفضل معلومات مشاركي السوق. احسب FV ومستواه. وفي حالة مستقلة كان السعر المشابه 300,000 والتعديل الخافض 30,000 مرصودًا مباشرة من معاملات مقارنة ولا مدخل غير مرصود جوهري. لا قيد.",
            "en": "Asset valuation based on similar active-market asset SAR 300,000 (Level 2 input). Significant relevant downward 60,000 adjustment for lower specific quality is unobservable and supported by best market-participant information. Compute FV/level. Independent case similar price 300,000, downward adjustment 30,000 directly observable from comparables, no significant unobservable input. No journal."
          },
          "calculation": [
            {
              "math": "300,000 − 60,000 = 240,000"
            },
            {
              "math": "300,000 − 30,000 = 270,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 13:73,81–86"
        }
      ],
      "takeaways": [
        {
          "ar": "المدخلات لا التقنية هي أساس التصنيف.",
          "en": "Inputs, not technique, determine hierarchy."
        },
        {
          "ar": "لا خصم حجم حيازة لمجرد كبرها.",
          "en": "No blockage discount solely for holding size."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التسلسل يظهر درجة الرصد وعدم اليقين.",
          "en": "Hierarchy reflects observability and measurement uncertainty."
        },
        "trap": {
          "ar": "لا تصنف القياس حسب أكبر مبلغ مدخل فقط.",
          "en": "Do not classify solely by largest monetary input."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "قيمة السعر × الكمية",
              "en": "Price × quantity"
            },
            {
              "ar": "خصم الكمية المرفوض",
              "en": "Rejected blockage discount"
            }
          ],
          "why": {
            "ar": "FV 200,000 Level 1. لا خصم لحجم الحيازة، والسعر المختار داخل الفرق يمثل سوق الأصل، لا قاعدة إلزامية لكل أصل. لا قيد مطلوب.",
            "en": "FV 200,000 Level 1. No blockage factor; selected spread price representative of the asset, not mandatory for all assets. No entry requested."
          }
        },
        {
          "steps": [
            {
              "ar": "الحالة الأولى",
              "en": "First case"
            },
            {
              "ar": "الحالة الثانية",
              "en": "Second case"
            }
          ],
          "why": {
            "ar": "الأولى Level 3 بسبب مدخل غير مرصود جوهري، لا Level 2 بسبب سعر البداية. الثانية Level 2؛ لا سعر أصل مطابق غير معدل. التعديلان مفترضان تخفيضًا بسبب الجودة الأقل.",
            "en": "First Level 3 because significant unobservable input, not Level 2 because of starting quote. Second Level 2, not identical unadjusted quote. Both adjustments assumed downward for lower quality."
          }
        }
      ],
      "exam": {
        "ar": "SHOW القياس ثم EXPLAIN أدنى مدخل جوهري.",
        "en": "SHOW measurement then EXPLAIN lowest significant input."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs13-level3-disclosures",
      "title": {
        "ar": "إفصاحات المستوى الثالث والمصالحة والحساسية",
        "en": "Level 3 disclosure, reconciliation and sensitivity"
      },
      "summary": {
        "ar": "تساعد الإفصاحات على فهم التقنيات والمدخلات والأثر على النتائج؛ للقياسات المتكررة Level 3 معلومات أكثر تفصيلًا عن حركة الرصيد وعدم اليقين.",
        "en": "Disclosures explain techniques/inputs and performance effects; recurring Level 3 requires detailed movement and uncertainty information."
      },
      "rules": [
        {
          "title": {
            "ar": "المستويات والمتكرر",
            "en": "Levels and recurrence"
          },
          "detail": {
            "ar": "لكل فئة مناسبة افصح عن قيمة القياس ومستوى التسلسل والمتكرر وغير المتكرر وأسباب القياس غير المتكرر، والتحويلات بين المستويين 1 و2 وأسبابها وسياسة توقيتها للقياسات المتكررة حسب المتطلبات.",
            "en": "For appropriate classes disclose measured amounts, hierarchy, recurring/non-recurring and reason for non-recurring measurement; for recurring measurements disclose transfers between Levels 1 and 2, reasons and timing policy as required."
          },
          "ref": "IFRS 13:91–94"
        },
        {
          "title": {
            "ar": "مصالحة Level 3",
            "en": "Level 3 reconciliation"
          },
          "detail": {
            "ar": "للقياسات المتكررة صالح رصيد البداية والنهاية مع الربح أو الخسارة وOCI وبنودهما، والمشتريات والمبيعات والإصدارات والتسويات منفصلة، والدخول والخروج من Level 3 وأسبابه. افصل ربح P/L غير المحقق المتعلق ببنود لا تزال محتفظًا بها عند النهاية.",
            "en": "For recurring measurements reconcile opening/closing, gains/losses in P/L and OCI with line items, purchases, sales, issues, settlements separately, and transfers in/out of Level 3 and reasons. Separately disclose unrealised P/L gains/losses on items still held at end."
          },
          "ref": "IFRS 13:93(e)–(f),95"
        },
        {
          "title": {
            "ar": "الحساسية والمدخلات",
            "en": "Sensitivity and inputs"
          },
          "detail": {
            "ar": "أفصح عن تقنيات التقييم والمدخلات غير القابلة للرصد الجوهرية كميًا وفق المتطلبات، وعملية التقييم؛ وشرح الحساسية لتغير المدخلات والعلاقات بينها عند الأثر الجوهري. للأصول والخصوم المالية المتكررة Level 3 افصح أيضًا عن أثر بدائل معقولة إذا يغير FV جوهريًا وكيف حُسب.",
            "en": "Disclose techniques, quantitative significant unobservable inputs subject to requirements, valuation process; explain sensitivity to input changes and interrelationships where significant. For recurring Level 3 financial assets/liabilities additionally disclose effects of reasonably possible alternatives where FV changes significantly and how calculated."
          },
          "ref": "IFRS 13:93(d),(g)–(h)"
        }
      ],
      "flow": [
        {
          "ar": "حدد الفئة والمستوى وتكرار القياس.",
          "en": "Identify class, level and frequency."
        },
        {
          "ar": "صالح حركات Level 3 وفق أنواعها.",
          "en": "Reconcile Level 3 movements by type."
        },
        {
          "ar": "راجع عدم اليقين والحساسية.",
          "en": "Review uncertainty and sensitivity."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "قياس متكرر Level 3",
            "en": "Recurring Level 3"
          },
          "treatment": {
            "ar": "مصالحة وحساسية وعمليات تقييم حسب المتطلبات.",
            "en": "Reconciliation, sensitivity and valuation process requirements."
          },
          "ref": "IFRS 13:93"
        },
        {
          "item": {
            "ar": "قياس غير متكرر",
            "en": "Non-recurring"
          },
          "treatment": {
            "ar": "أسباب القياس ومستواه وتقنياته عند الانطباق؛ لا مصالحة متكررة تلقائيًا.",
            "en": "Reason, level and techniques as applicable; no automatic recurring roll-forward."
          },
          "ref": "IFRS 13:93(a),(d)–(e)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مصالحة وحساسية محفظة مالية",
            "en": "Financial portfolio reconciliation and sensitivity"
          },
          "prompt": {
            "ar": "محفظة أصول مالية متكررة Level 3 بمبلغ بداية 200,000 ريال؛ مشتريات 50,000، مبيعات بقيمة دفترية 30,000، ربح قياس مثبت بالكامل في P/L 18,000 منه 12,000 غير محقق لبنود محتفظ بها عند النهاية؛ OCI لا شيء، دخول Level 3 20,000 وخروج 10,000 بسبب تغير رصد المدخلات، ولا إصدارات أو تسويات أخرى. نهاية الفترة نموذج يستخدم معاملًا غير مرصودًا جوهريًا 2.48 على أساس مرصود 100,000؛ بديلان معقولان 2.38 و2.58 وبقية المدخلات ثابتة. افترض الأثر جوهريًا. جميع القيود مثبتة؛ احسب المصالحة والحساسية دون قيود إضافية.",
            "en": "Recurring Level 3 financial asset portfolio opening SAR 200,000; purchases 50,000, sales carrying amount 30,000, valuation gain fully posted in P/L 18,000 including 12,000 unrealised on holdings retained at end; nil OCI, transfers into Level 3 20,000 and out 10,000 due to input observability changes, no other issues/settlements. Closing model significant unobservable factor 2.48 applied to observable base 100,000; reasonably possible alternatives 2.38 and 2.58, other inputs constant. Effects material. All entries posted; prepare reconciliation and sensitivity without new journals."
          },
          "calculation": [
            {
              "math": "200,000 + 50,000 − 30,000 + 18,000 + 20,000 − 10,000 = 248,000"
            },
            {
              "math": "12,000 of 18,000 (not added again)"
            },
            {
              "math": "100,000 × 2.38 = 238,000"
            },
            {
              "math": "100,000 × 2.58 = 258,000"
            },
            {
              "math": "248,000 − 238,000 = 10,000; 258,000 − 248,000 = 10,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 13:93(d)–(h),95"
        }
      ],
      "takeaways": [
        {
          "ar": "الحساسية ليست قيدًا.",
          "en": "Sensitivity is not a journal."
        },
        {
          "ar": "لا تضف الربح غير المحقق إلى إجمالي الربح مرة ثانية.",
          "en": "Do not add unrealised gain to total gain again."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المستخدم يحتاج فهم مصادر الحركة ومدى عدم اليقين.",
          "en": "Users need sources of movements and valuation uncertainty."
        },
        "trap": {
          "ar": "لا تعرض صافي التحويل فقط دون الدخول والخروج.",
          "en": "Do not show only net transfers without in/out."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الرصيد الختامي",
              "en": "Closing balance"
            },
            {
              "ar": "الربح غير المحقق المضمن",
              "en": "Included unrealised gain"
            },
            {
              "ar": "البديل الأدنى",
              "en": "Lower alternative"
            },
            {
              "ar": "البديل الأعلى",
              "en": "Upper alternative"
            },
            {
              "ar": "أثر الحساسية",
              "en": "Sensitivity effect"
            }
          ],
          "why": {
            "ar": "افصح عن الأنواع منفصلة وأسباب التحويل وبند الربح غير المحقق ضمن الربح الكلي. الحساسية ±10,000 وفق تغيير المعامل لا قيد ولا نطاق تقييم بديل ملزم. أوضح التقنية والمدخلات والعملية وسياسة توقيت التحويل؛ لا تكرر حركة مثبتة.",
            "en": "Disclose movement categories separately, transfer reasons and unrealised gain included in total gain. Sensitivity ±10,000 on factor change, not journal or mandatory alternative valuation. Explain technique/inputs/process and transfer timing policy; no duplicate posted movement."
          }
        }
      ],
      "exam": {
        "ar": "SHOW المصالحة والحساسية، EXPLAIN الإفصاح المطلوب.",
        "en": "SHOW reconciliation and sensitivity, EXPLAIN required disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs13-recognition-boundaries",
      "title": {
        "ar": "حدود نطاق IFRS 13 ومكان الاعتراف",
        "en": "IFRS 13 scope boundaries and recognition"
      },
      "summary": {
        "ar": "IFRS 13 يحدد كيفية قياس القيمة العادلة لا متى تقاس أو أين يثبت أثرها؛ المعيار الأساسي يحدد الاعتراف.",
        "en": "IFRS 13 governs how FV is measured, not when required or where changes recognised; underlying standard governs recognition."
      },
      "rules": [
        {
          "title": {
            "ar": "استثناءات القياس",
            "en": "Measurement scope exemptions"
          },
          "detail": {
            "ar": "متطلبات قياس وإفصاح IFRS 13 لا تطبق على معاملات الدفع المبني على الأسهم IFRS 2 أو معاملات الإيجار المحاسبة وفق IFRS 16 ولا مقاييس شبيهة وليست FV مثل NRV في IAS 2 أو VIU في IAS 36.",
            "en": "IFRS 13 measurement and disclosure requirements do not apply to IFRS 2 share-based payment, leasing transactions accounted for under IFRS 16 or similar-but-not-FV measures such as IAS 2 NRV and IAS 36 VIU."
          },
          "ref": "IFRS 13:5–6"
        },
        {
          "title": {
            "ar": "استثناءات الإفصاح فقط",
            "en": "Disclosure-only exemptions"
          },
          "detail": {
            "ar": "متطلبات إفصاح IFRS 13 لا تلزم لأصول خطة IAS 19 المقاسة FV أو استثمارات خطة التقاعد IAS 26 المقاسة FV أو أصول مبلغها القابل للاسترداد FV ناقص تكاليف الاستبعاد وفق IAS 36؛ لا يعني ذلك استثناء قياس مكوّن FV نفسه من IFRS 13.",
            "en": "IFRS 13 disclosures not required for IAS 19 plan assets at FV, IAS 26 retirement-plan investments at FV or assets whose recoverable amount is FV less costs of disposal under IAS 36; this does not exclude measurement of the FV component from IFRS 13."
          },
          "ref": "IFRS 13:7"
        },
        {
          "title": {
            "ar": "الأثر في المعيار الأساسي",
            "en": "Recognition under underlying standard"
          },
          "detail": {
            "ar": "مثل IFRS 9 المقاس FVTPL في الربح أو الخسارة، أو IAS 16 إعادة التقييم في OCI وفق القواعد والاستثناءات. لا قيد تلقائيًا عندما يُطلب إفصاح فقط أو حساب FV دون معيار اعتراف.",
            "en": "For example IFRS 9 FVTPL through P/L or IAS 16 revaluation through OCI subject to rules/exceptions. No automatic entry where disclosure only or FV calculation without recognition requirement."
          },
          "ref": "IFRS 13:5,8; IFRS 9:5.7.1; IAS 16:39–40"
        }
      ],
      "flow": [
        {
          "ar": "حدد المعيار الأساسي ونطاق القياس.",
          "en": "Identify underlying standard and measurement scope."
        },
        {
          "ar": "قس FV وفق IFRS 13 إن انطبق.",
          "en": "Measure FV under IFRS 13 if applicable."
        },
        {
          "ar": "حدد P/L أو OCI أو لا قيد حسب المعيار الآخر.",
          "en": "Determine P/L, OCI or no entry using other standard."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "NRV للمخزون",
            "en": "Inventory NRV"
          },
          "treatment": {
            "ar": "ليس FV؛ IAS 2 يحكم.",
            "en": "Not FV; IAS 2 governs."
          },
          "ref": "IFRS 13:6(c)"
        },
        {
          "item": {
            "ar": "FV ناقص تكاليف الاستبعاد",
            "en": "FV less costs of disposal"
          },
          "treatment": {
            "ar": "مكوّن FV وفق IFRS 13؛ إفصاح الاسترداد IAS 36 لا إفصاح IFRS 13 الإضافي.",
            "en": "FV component under IFRS 13; IAS 36 recovery disclosures rather than additional IFRS 13 disclosures."
          },
          "ref": "IFRS 13:7(c)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "قياسان بقيدين مختلفين",
            "en": "Two measurements, different recognition"
          },
          "prompt": {
            "ar": "حالتان مستقلتان: استثمار مالي IFRS 9 مصنف FVTPL رصيده قبل التحديث 80,000 ريال وقيمته العادلة السوقية 95,000. أرض IAS 16 بنموذج إعادة التقييم قيمتها الدفترية 200,000 وقيمتها العادلة 230,000، لا انخفاض سابق في P/L والأرض من فئة يعاد تقييمها كلها وفق IAS 16 ولا ضريبة في المثال. أثبت التحديث في كل حالة.",
            "en": "Independent cases: IFRS 9 financial investment classified FVTPL carries SAR 80,000 before update, market-measured FV 95,000. IAS 16 land revaluation model carrying 200,000 and FV 230,000, no earlier P/L decrease, entire class revalued under IAS 16 and no tax in illustration. Journal update for each."
          },
          "calculation": [
            {
              "math": "95,000 − 80,000 = 15,000"
            },
            {
              "math": "230,000 − 200,000 = 30,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "حالة أولى: استثمار FVTPL",
                "en": "Case 1: FVTPL investment"
              },
              "debit": 15000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حالة أولى: ربح قياس P/L",
                "en": "Case 1: measurement gain (P/L)"
              },
              "debit": 0,
              "credit": 15000
            },
            {
              "account": {
                "ar": "حالة ثانية: أرض",
                "en": "Case 2: land"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "حالة ثانية: زيادة إعادة تقييم OCI",
                "en": "Case 2: revaluation increase (OCI)"
              },
              "debit": 0,
              "credit": 30000
            }
          ],
          "ref": "IFRS 13:5; IFRS 9:5.7.1; IAS 16:39"
        }
      ],
      "takeaways": [
        {
          "ar": "IFRS 13 ليس معيار اعتراف مستقل.",
          "en": "IFRS 13 is not independent recognition standard."
        },
        {
          "ar": "استثناء الإفصاح ليس استثناء القياس.",
          "en": "Disclosure exemption is not measurement exemption."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "قياس واحد قد يؤدي إلى عرض مختلف حسب أصل المعالجة.",
          "en": "One valuation method can result in different presentation under underlying standards."
        },
        "trap": {
          "ar": "لا تضع كل تغير FV في P/L.",
          "en": "Do not put every FV change in P/L."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "ربح استثمار FVTPL",
              "en": "FVTPL gain"
            },
            {
              "ar": "زيادة إعادة تقييم الأرض",
              "en": "Land revaluation increase"
            }
          ],
          "why": {
            "ar": "IFRS 13 يقيس FV في الحالتين؛ IFRS 9 يفرض P/L للاستثمار المحدد، وIAS 16 يفرض OCI للأرض عند هذه الحقائق. القيدان لمثالين مستقلين لا ربحًا مركبًا لمنشأة واحدة.",
            "en": "IFRS 13 measures FV in both cases; IFRS 9 requires P/L for specified investment, IAS 16 requires OCI for land on these facts. Entries are independent examples, not one entity's combined gain."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN المعيار الأساسي ثم SHOW القياس والقيد المناسب.",
        "en": "EXPLAIN underlying standard then SHOW measurement and appropriate entry."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
