import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IFRS 5 study cases. Sources: issued IFRS 5, IFRS 9, IAS 16, IAS 36 and January 2016 IFRIC agenda decision on disposal-group loss allocation; ACCA DipIFR examinable documents Dec 2026–Jun 2027. No exam model imported. */
export const ifrs5Topics = [
  {
    "sheet": {
      "id": "ifrs5-classification-criteria",
      "title": {
        "ar": "التصنيف كمحتفظ به للبيع",
        "en": "Held-for-sale classification"
      },
      "summary": {
        "ar": "يصنف أصل غير متداول أو مجموعة استبعاد إذا كان استرداد القيمة الدفترية أساسًا عن طريق البيع لا الاستخدام المستمر، وتحققت جميع شروط التصنيف.",
        "en": "Classify non-current asset or disposal group when recovery primarily through sale rather than continuing use and all classification criteria met."
      },
      "rules": [
        {
          "title": {
            "ar": "متاح فورًا",
            "en": "Available immediately"
          },
          "detail": {
            "ar": "يجب أن يكون الأصل متاحًا للبيع الفوري بحالته الحالية وفق الشروط المعتادة لهذا النوع، لا بعد تطوير جوهري تشترطه المنشأة.",
            "en": "Asset must be available for immediate sale in present condition subject only to usual/customary terms, not after substantial development required by seller."
          },
          "ref": "IFRS 5:6–7"
        },
        {
          "title": {
            "ar": "البيع مرجح بدرجة عالية",
            "en": "Highly probable"
          },
          "detail": {
            "ar": "التزام مستوى الإدارة المناسب بخطة بيع؛ برنامج نشط للبحث عن مشتري وإتمام الخطة؛ تسويق بسعر معقول مقارنة بالقيمة العادلة الحالية؛ توقع إتمام خلال سنة عادة؛ إجراءات تدل على عدم احتمال تغير جوهري أو سحب الخطة، واعتبار احتمال موافقة المساهمين إذا لازمة.",
            "en": "Appropriate management committed to sale plan; active buyer search/completion programme; reasonable marketing price relative to current FV; completion normally within year; actions show significant changes/withdrawal unlikely; consider shareholder approval probability where required."
          },
          "ref": "IFRS 5:8"
        },
        {
          "title": {
            "ar": "تجاوز السنة",
            "en": "Beyond one year"
          },
          "detail": {
            "ar": "يمتد الأجل فقط إذا كان التأخير بسبب أحداث أو ظروف خارج سيطرة المنشأة مع أدلة كافية على استمرار الالتزام ووقائع Appendix B الملائمة؛ ليس مجرد تأخر عادي أو نية.",
            "en": "Extend only if delay caused by events/circumstances beyond control with sufficient evidence of continued commitment and applicable Appendix B facts, not ordinary slippage/intent."
          },
          "ref": "IFRS 5:9, Appendix B"
        },
        {
          "title": {
            "ar": "التوقف عن الاستخدام",
            "en": "Abandonment"
          },
          "detail": {
            "ar": "الأصل المزمع التخلي عنه لا يصنف محتفظًا للبيع لأن استرداده من الاستخدام حتى نهاية العمر؛ التعطل المؤقت لا يعني التخلي.",
            "en": "Assets to be abandoned not held for sale because recovered through use until end; temporary idling not abandonment."
          },
          "ref": "IFRS 5:13–14"
        }
      ],
      "flow": [
        {
          "ar": "حدد طريقة الاسترداد.",
          "en": "Identify recovery route."
        },
        {
          "ar": "اختبر إمكانية البيع الفوري والترجيح العالي.",
          "en": "Test availability and high probability."
        },
        {
          "ar": "تحقق من التوقيت والاستثناء.",
          "en": "Check timing and exception."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "خطة بيع فعلية",
            "en": "Active sale plan"
          },
          "treatment": {
            "ar": "تصنيف عندما تتحقق الشروط كلها.",
            "en": "Classify when all criteria met."
          },
          "ref": "IFRS 5:7–8"
        },
        {
          "item": {
            "ar": "نية مستقبلية",
            "en": "Future intention"
          },
          "treatment": {
            "ar": "لا تصنيف حتى تحقق الشروط.",
            "en": "No classification until criteria met."
          },
          "ref": "IFRS 5:6–8"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "نية البيع مقابل جاهزية البيع",
            "en": "Intent versus present availability"
          },
          "prompt": {
            "ar": "آلة A بقيمة دفترية 300,000 ريال: الإدارة تخطط للبيع بعد تعديل جوهري تشترطه، والمتوقع 8 أشهر، ولم تبدأ بحثًا عن مشترٍ. آلة B بقيمة 200,000: متاحة فورًا، الإدارة ملتزمة، بدأت تسويقًا نشطًا بسعر معقول، البيع مرجح خلال 6 أشهر ولا سحب محتمل. FVLCTS لـB تساوي 210,000. حدد التصنيف والحركة اللازمة في العرض فقط.",
            "en": "Machine A carrying SAR 300,000: management intends sale after major seller-required alteration, expected 8 months, no buyer search started. B carrying 200,000: immediately available, committed management, active reasonable-price marketing, highly probable sale in six months and withdrawal unlikely. B FVLCTS 210,000. Classify and identify presentation movement only."
          },
          "calculation": [
            {
              "math": "300,000"
            },
            {
              "math": "min(200,000, 210,000) = 200,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 5:6–8,15"
        },
        {
          "title": {
            "ar": "تأخير خارج السيطرة بعد توقيع البيع",
            "en": "Delay beyond control after firm commitment"
          },
          "prompt": {
            "ar": "أصل مُصنف للبيع في بداية السنة، قيمته الحالية 140,000 ريال. عقد بيع ملزم حصلت عليه المنشأة، ثم طلب المشتري بصورة غير متوقعة موافقة جهة مستقلة تمدد الإتمام إلى 15 شهرًا من التصنيف. اتخذت المنشأة إجراءات سريعة، واستمرار الالتزام مثبت، وتوقع إزالة الشرط إيجابي ووقائع Appendix B مستوفاة. FVLCTS الحالية 150,000، لا خسائر سابقة. افترضت الإدارة خطة أخرى دون أدلة لبقية الأصول. قيّم الأصل المذكور فقط.",
            "en": "Asset classified held for sale at year start, current carrying SAR 140,000. Firm purchase commitment obtained, then unexpected buyer requirement for independent approval delays completion to 15 months from classification. Timely response, continued commitment evidenced, favourable resolution expected and Appendix B facts met. Current FVLCTS 150,000; no prior impairment. Management has unsupported plans for other assets. Assess named asset only."
          },
          "calculation": [
            {
              "math": "15 − 12 = 3 months"
            },
            {
              "math": "min(140,000, 150,000) = 140,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 5:9,21,25, Appendix B(b)"
        }
      ],
      "takeaways": [
        {
          "ar": "شرط السنة ليس تصريحًا عامًا بالتأخير.",
          "en": "One-year exception not blanket permission."
        },
        {
          "ar": "التخلي لا يساوي البيع.",
          "en": "Abandonment differs from sale."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التصنيف يدل على مسار استرداد فعلي ومرجح بدرجة عالية.",
          "en": "Classification signals actual highly probable recovery route."
        },
        "trap": {
          "ar": "لا تعتمد نية الإدارة وحدها.",
          "en": "Do not rely on intention alone."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "A تبقى في المعيار السابق",
              "en": "A remains under prior standard"
            },
            {
              "ar": "B محتفظ بها للبيع",
              "en": "B held for sale"
            }
          ],
          "why": {
            "ar": "A لم تتوافر شروط البيع الفوري والبرنامج النشط. B تحقق الشروط، تعاد تبويبها بمبلغ 200,000 دون خسارة قياس؛ لا قيد P/L. يجوز نقل حساب العرض داخليًا إن احتاج النظام وليس مطلوبًا هنا.",
            "en": "A fails immediate availability and active programme. B qualifies, separately presented at 200,000 with no measurement loss/P&L entry; internal account presentation transfer if system requires, not requested here."
          }
        },
        {
          "steps": [
            {
              "ar": "تجاوز السنة",
              "en": "Excess over one year"
            },
            {
              "ar": "الدفترية",
              "en": "Carrying amount"
            }
          ],
          "why": {
            "ar": "تستمر الفئة بسبب استثناء محدد خارج السيطرة وتواصل مثبت، لا لمجرد 15 شهرًا. لا رفع أعلى من الدفترية دون خسارة سابقة، ولا قيد أو إهلاك جديد.",
            "en": "Classification continues because evidenced exception beyond control, not merely 15 months. No uplift above carrying with no previous impairment; no entry or new depreciation."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN كل شرط واستثنـاء قبل الحساب.",
        "en": "EXPLAIN each criterion/exception before calculation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs5-distribution-resale",
      "title": {
        "ar": "التوزيع للملاك والاقتناء لإعادة البيع",
        "en": "Held for distribution and acquired solely for resale"
      },
      "summary": {
        "ar": "تنطبق شروط مماثلة على التوزيع للملاك مع قياس FV ناقص تكاليف التوزيع؛ الاقتناء حصريًا لإعادة البيع له شرط السنة وإتمام المتبقي خلال مدة قصيرة عادة 3 أشهر.",
        "en": "Similar criteria apply to distribution to owners, measured at FV less costs to distribute; acquisition exclusively for resale has one-year condition and remaining criteria expected shortly, usually three months."
      },
      "rules": [
        {
          "title": {
            "ar": "التوزيع",
            "en": "Distribution"
          },
          "detail": {
            "ar": "التصنيف عندما تلتزم المنشأة بتوزيع الأصل/المجموعة على الملاك، متاح فورًا بحالته، والتوزيع مرجح بدرجة عالية خلال سنة؛ لا تغير أو سحب مرجح، وموافقة المساهمين ضمن الاعتبار حيث لازمة.",
            "en": "Classification when committed to distribute, immediately available in present condition, highly probable distribution within year; significant change/withdrawal unlikely, shareholder approval probability considered if required."
          },
          "ref": "IFRS 5:12A"
        },
        {
          "title": {
            "ar": "التقييم",
            "en": "Measurement"
          },
          "detail": {
            "ar": "المحتفظ به للتوزيع يقاس بالأقل من الدفترية والقيمة العادلة ناقص تكاليف التوزيع. التحول مباشرة من البيع إلى التوزيع أو العكس إذا استيفاء المعايير استمرار لخطة الاستبعاد الأصلية وليس إعادة ضبط التاريخ.",
            "en": "Held for distribution at lower of carrying amount and FV less costs to distribute. Direct switch sale to distribution or vice versa where criteria met continues original disposal plan, not restarting classification date."
          },
          "ref": "IFRS 5:15A,26A"
        },
        {
          "title": {
            "ar": "اقتناء لإعادة البيع",
            "en": "Acquired for resale"
          },
          "detail": {
            "ar": "عند اقتناء أصل/مجموعة حصريًا لإعادة البيع، التصنيف عند الاقتناء إذا تحقق شرط السنة (مع استثناء 9) ومن المرجح بدرجة عالية استيفاء الشروط الأخرى خلال فترة قصيرة عادة ثلاثة أشهر.",
            "en": "When acquired exclusively for resale, classify on acquisition if one-year requirement met (subject to para 9) and other criteria highly probable within short period normally three months."
          },
          "ref": "IFRS 5:11,16"
        }
      ],
      "flow": [
        {
          "ar": "حدد هل البيع أو التوزيع أو اقتناء حصري.",
          "en": "Identify sale/distribution/acquisition exclusively for resale."
        },
        {
          "ar": "اختبر الشروط المعنية.",
          "en": "Apply applicable criteria."
        },
        {
          "ar": "طبق مقياس تكلفة الاستبعاد الصحيح.",
          "en": "Use correct disposal-cost measure."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "توزيع للملاك",
            "en": "Distribution to owners"
          },
          "treatment": {
            "ar": "FV ناقص تكلفة التوزيع.",
            "en": "FV less costs to distribute."
          },
          "ref": "IFRS 5:15A"
        },
        {
          "item": {
            "ar": "اقتناء لإعادة البيع",
            "en": "Acquired solely for resale"
          },
          "treatment": {
            "ar": "شروط الاقتناء الخاصة دون مهلة آلية.",
            "en": "Special acquisition rule, not automatic grace period."
          },
          "ref": "IFRS 5:11"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "توزيع أصل على الملاك",
            "en": "Distribution of an asset to owners"
          },
          "prompt": {
            "ar": "أصل دفتره 260,000 ريال، التوزيع على الملاك ملتزم به ومتاح فورًا ومرجح خلال 8 أشهر ولا تغيير مرجح؛ FV 250,000 وتكاليف توزيع مباشرة إضافية 10,000. نفترض أن التصنيف والقياس مطلوبان الآن ولا يطلب قيد التزام توزيعات IFRIC 17 منفصل. سجل خسارة IFRS 5 وإعادة التبويب إن عرضها في قيد واحد.",
            "en": "Asset carrying SAR 260,000, committed distribution to owners, immediately available and highly probable within 8 months, change unlikely. FV 250,000 and incremental direct distribution costs 10,000. Assume classification/measurement now required; separate IFRIC 17 dividend liability journal not requested. Record IFRS 5 impairment and reclassification in one entry if desired."
          },
          "calculation": [
            {
              "math": "250,000 − 10,000 = 240,000"
            },
            {
              "math": "260,000 − 240,000 = 20,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أصل محتفظ به للتوزيع",
                "en": "Asset held for distribution"
              },
              "debit": 240000,
              "credit": 0
            },
            {
              "account": {
                "ar": "خسارة قياس IFRS 5",
                "en": "IFRS 5 measurement loss"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "الأصل السابق صافيًا",
                "en": "Previous asset net carrying amount"
              },
              "debit": 0,
              "credit": 260000
            }
          ],
          "ref": "IFRS 5:12A,15A,25"
        }
      ],
      "takeaways": [
        {
          "ar": "التوزيع ليس بيعًا نقديًا بالضرورة.",
          "en": "Distribution not necessarily cash sale."
        },
        {
          "ar": "الانتقال بين البيع والتوزيع لا يعيد بدء الساعة.",
          "en": "Switching sale/distribution does not restart clock."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المعيار يعكس استردادًا عبر الاستبعاد لا الاستخدام.",
          "en": "Standard reflects recovery by disposal not use."
        },
        "trap": {
          "ar": "لا تفرض مهلة 3 أشهر لكل الأصول.",
          "en": "Do not impose three-month grace for all assets."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "FV ناقص تكاليف التوزيع",
              "en": "FV less costs to distribute"
            },
            {
              "ar": "الخسارة",
              "en": "Impairment"
            }
          ],
          "why": {
            "ar": "تكاليف التوزيع ضمن المقياس الخاص لا تكاليف البيع. يوقف الإهلاك من التصنيف. معالجة التزام توزيع الأرباح منفصلة وفق IFRIC 17 وليست جزءًا من المثال.",
            "en": "Distribution costs belong to specific measure, not sale costs. Stop depreciation from classification. Dividend payable treatment separate under IFRIC 17 outside case."
          }
        }
      ],
      "exam": {
        "ar": "SHOW شروط التوزيع والمقياس الصحيح.",
        "en": "SHOW distribution conditions and correct measure."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs5-preclassification-measurement",
      "title": {
        "ar": "القياس قبل وبعد التصنيف",
        "en": "Measurement before and after classification"
      },
      "summary": {
        "ar": "قبل التصنيف مباشرة قِس وفق المعايير المنطبقة، ثم طبق الأقل من الدفترية وFV ناقص تكاليف البيع. أوقف الإهلاك من تاريخ التصنيف الفعلي.",
        "en": "Immediately before classification measure under applicable standards, then lower of carrying amount and FV less costs to sell. Stop depreciation from actual classification date."
      },
      "rules": [
        {
          "title": {
            "ar": "القياس السابق",
            "en": "Preclassification measurement"
          },
          "detail": {
            "ar": "حدث القيمة الدفترية للأصل أو كل عناصر المجموعة حسب المعايير ذات الصلة قبل أول تصنيف. للأصل المعاد تقييمه طبق معيار إعادة التقييم حتى تاريخ التصنيف.",
            "en": "Update carrying amount of asset or all disposal-group components under relevant standards immediately before initial classification. For revalued asset apply revaluation standard to classification date."
          },
          "ref": "IFRS 5:18"
        },
        {
          "title": {
            "ar": "الأقل وتكاليف البيع",
            "en": "Lower amount and sale costs"
          },
          "detail": {
            "ar": "قارن الدفترية المحدثة وFV ناقص تكاليف البيع المباشرة الإضافية للاستبعاد (تستثني تكاليف التمويل وضريبة الدخل)؛ إذا تجاوز البيع سنة ضمن الاستثناء، خصم تكاليف البيع لقيمتها الحالية وتغيرها بمرور الوقت تكلفة تمويل.",
            "en": "Compare updated carrying and FV less incremental direct sale costs excluding financing and income tax; if sale beyond year under exception discount sale costs to present value, passage-of-time increase is finance cost."
          },
          "ref": "IFRS 5:15,17, Appendix A"
        },
        {
          "title": {
            "ar": "الإهلاك",
            "en": "Depreciation"
          },
          "detail": {
            "ar": "لا يهلك أو يطفأ أصل غير متداول أثناء تصنيفه محتفظًا للبيع أو توزيعه أو ضمن مجموعة استبعاد مصنفة؛ الفائدة والمصروفات المتعلقة بخصوم المجموعة تستمر.",
            "en": "No depreciation/amortisation of non-current asset while held for sale/distribution or included in such disposal group; interest/other liability-related expenses continue."
          },
          "ref": "IFRS 5:25"
        }
      ],
      "flow": [
        {
          "ar": "حدث الإهلاك والقياس حتى التاريخ.",
          "en": "Update depreciation/measurement to date."
        },
        {
          "ar": "قارن الدفترية وFVLCTS.",
          "en": "Compare carrying and FVLCTS."
        },
        {
          "ar": "اعترف بالخسارة إن وجدت وأوقف الإهلاك.",
          "en": "Recognise loss if any and stop depreciation."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "قبل التصنيف",
            "en": "Before classification"
          },
          "treatment": {
            "ar": "معيار الأصل المعتاد.",
            "en": "Normal asset standard."
          },
          "ref": "IFRS 5:18"
        },
        {
          "item": {
            "ar": "بعد التصنيف",
            "en": "After classification"
          },
          "treatment": {
            "ar": "الأقل ووقف الإهلاك.",
            "en": "Lower amount and cease depreciation."
          },
          "ref": "IFRS 5:15,25"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "آلة تصنف منتصف السنة",
            "en": "Machine classified midyear"
          },
          "prompt": {
            "ar": "آلة نموذج تكلفة قيمتها الدفترية أول السنة 480,000 ريال، عمر متبقٍ 8 سنوات وقيمة متبقية صفر. في 1 يوليو تحققت كل شروط البيع، FV 430,000 وتكاليف بيع مباشرة إضافية 15,000. لا انخفاض سابق؛ احسب الإهلاك حتى التصنيف والخسارة والقيمة الختامية؛ لا تغيرات لاحقة.",
            "en": "Cost-model machine opening carrying SAR 480,000, eight years remaining nil residual. All sale criteria met 1 July, FV 430,000 and direct incremental sale costs 15,000. No earlier impairment; calculate depreciation to classification, impairment and closing value; no subsequent changes."
          },
          "calculation": [
            {
              "math": "480,000 ÷ 8 × 6/12 = 30,000"
            },
            {
              "math": "480,000 − 30,000 = 450,000"
            },
            {
              "math": "430,000 − 15,000 = 415,000"
            },
            {
              "math": "450,000 − 415,000 = 35,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف إهلاك",
                "en": "Depreciation expense"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع إهلاك",
                "en": "Accumulated depreciation"
              },
              "debit": 0,
              "credit": 30000
            },
            {
              "account": {
                "ar": "أصل محتفظ به للبيع",
                "en": "Asset held for sale"
              },
              "debit": 415000,
              "credit": 0
            },
            {
              "account": {
                "ar": "خسارة قياس",
                "en": "Measurement loss (P/L)"
              },
              "debit": 35000,
              "credit": 0
            },
            {
              "account": {
                "ar": "المعدة الصافية",
                "en": "Machine net carrying"
              },
              "debit": 0,
              "credit": 450000
            }
          ],
          "ref": "IFRS 5:15,18,20,25"
        },
        {
          "title": {
            "ar": "أرض معاد تقييمها قبل التصنيف",
            "en": "Revalued land before classification"
          },
          "prompt": {
            "ar": "أرض IAS 16 نموذج إعادة تقييم، قيمة قبل التصنيف 500,000 ريال. في تاريخ تحقق التصنيف FV 560,000؛ لا خسارة إعادة تقييم سابقة في P/L، وأعيد تقييم الفئة حسب IAS 16. تكاليف البيع 20,000. سجل إعادة التقييم قبل التصنيف والقياس بعده، لا ضريبة.",
            "en": "IAS 16 revaluation-model land carrying 500,000 before classification. FV at qualifying date 560,000; no past P/L revaluation decrease and class revalued under IAS 16. Costs to sell 20,000. Journal preclassification revaluation and subsequent measurement; ignore tax."
          },
          "calculation": [
            {
              "math": "560,000 − 500,000 = 60,000"
            },
            {
              "math": "560,000 − 20,000 = 540,000"
            },
            {
              "math": "560,000 − 540,000 = 20,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أرض PPE",
                "en": "Land PPE"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "زيادة إعادة تقييم OCI",
                "en": "Revaluation increase (OCI)"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "أصل محتفظ للبيع",
                "en": "Held-for-sale asset"
              },
              "debit": 540000,
              "credit": 0
            },
            {
              "account": {
                "ar": "خسارة قياس IFRS 5",
                "en": "IFRS 5 loss (P/L)"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أرض PPE",
                "en": "Land PPE"
              },
              "debit": 0,
              "credit": 560000
            }
          ],
          "ref": "IFRS 5:18,20; IAS 16:39"
        }
      ],
      "takeaways": [
        {
          "ar": "آخر إهلاك قبل التصنيف لازم.",
          "en": "Last preclassification depreciation required."
        },
        {
          "ar": "FV ليس FVLCTS.",
          "en": "FV differs from FVLCTS."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المرحلة السابقة تضمن المقارنة مع الدفترية الصحيحة.",
          "en": "Preclassification ensures comparison with correct carrying amount."
        },
        "trap": {
          "ar": "لا توقف الإهلاك من تاريخ خطة لم تستوفِ الشروط.",
          "en": "Do not stop depreciation at unqualified plan date."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إهلاك ستة أشهر",
              "en": "Six months depreciation"
            },
            {
              "ar": "القيمة المحدثة",
              "en": "Updated carrying"
            },
            {
              "ar": "FVLCTS",
              "en": "FVLCTS"
            },
            {
              "ar": "الخسارة",
              "en": "Impairment"
            }
          ],
          "why": {
            "ar": "الإهلاك فقط إلى 1 يوليو؛ بعد التصنيف يوقف. الخسارة 35,000 بعد تحديث الدفترية، الختامي 415,000.",
            "en": "Depreciation only to 1 July, stopped subsequently. Loss 35,000 after updating carrying, closing 415,000."
          }
        },
        {
          "steps": [
            {
              "ar": "إعادة تقييم IAS 16",
              "en": "IAS 16 revaluation"
            },
            {
              "ar": "FVLCTS",
              "en": "FVLCTS"
            },
            {
              "ar": "خسارة IFRS 5",
              "en": "IFRS 5 loss"
            }
          ],
          "why": {
            "ar": "IAS 16 يرفع الأرض أولًا ثم IFRS 5 يخصم تكاليف البيع ويثبت الخسارة P/L. لا تخلط مرحلتي القياس ولا تعالج خسارة تكاليف البيع كإعادة تقييم OCI.",
            "en": "IAS 16 updates land first, then IFRS 5 deducts costs to sell with loss P/L. Distinct measurement stages; costs-to-sell loss not OCI revaluation."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الإهلاك والتقييم ثم خسارة IFRS 5.",
        "en": "SHOW depreciation/revaluation then IFRS 5 loss."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs5-disposal-group",
      "title": {
        "ar": "مجموعة الاستبعاد وتخصيص الخسارة",
        "en": "Disposal group and loss allocation"
      },
      "summary": {
        "ar": "تجمع الأصول المستبعدة في معاملة واحدة والخصوم المرتبطة مباشرة المنتقلة؛ حدث العناصر وفق معاييرها، ثم قِس المجموعة وخصص الخسارة لأصول IFRS 5 المشمولة بقياسه.",
        "en": "Disposal group comprises assets disposed of together and directly associated liabilities transferring; remeasure components under own standards then measure group and allocate loss to non-current assets within IFRS 5 measurement."
      },
      "rules": [
        {
          "title": {
            "ar": "استثناءات القياس",
            "en": "Measurement exceptions"
          },
          "detail": {
            "ar": "التصنيف والعرض يشملان المجموعة، لكن القياس الخاص لا يطبق على أصول ضريبية مؤجلة IAS 12، منافع الموظفين IAS 19، أصول مالية IFRS 9، عقارات استثمار FV IAS 40، أصول بيولوجية FV ناقص تكاليف البيع IAS 41، ومجموعات عقود ضمن IFRS 17 محددة. تحدث هذه وفق معاييرها أولًا وعند القياس اللاحق.",
            "en": "Classification/presentation covers group, but measurement exclusions include IAS 12 deferred tax assets, IAS 19 employee-benefit assets, IFRS 9 financial assets, IAS 40 FV investment property, IAS 41 FV less costs to sell biological assets and specified IFRS 17 groups. Remeasure under own standards first and on subsequent measurement."
          },
          "ref": "IFRS 5:2,5,18–19"
        },
        {
          "title": {
            "ar": "القياس والتوزيع",
            "en": "Measurement and allocation"
          },
          "detail": {
            "ar": "قارن صافي الدفترية للمجموعة بعد القياس السابق مع FVLCTS للمجموعة. خصص خسارة القياس للأصول غير المتداولة المشمولة فقط، بالترتيب IAS 36:104(a),(b): الشهرة أولًا ثم تناسبيًا بقيم الأصول الأخرى المشمولة.",
            "en": "Compare group net carrying amount after prior measurement and group FVLCTS. Allocate loss only to in-scope non-current assets using IAS 36:104(a),(b): goodwill first then pro rata in-scope other assets by carrying amounts."
          },
          "ref": "IFRS 5:19–20,23"
        },
        {
          "title": {
            "ar": "حد الأصول الفردية",
            "en": "Individual asset floor"
          },
          "detail": {
            "ar": "IFRS 5:23 يحيل إلى IAS 36:104 و122 لا الفقرة 105، لذلك لا يطبق حد الأصل الفردي الأعلى من FV ناقص تكاليف الاستبعاد أو VIU أو صفر بصيغة تلك الفقرة على تخصيص خسارة IFRS 5. قرار IFRIC يناير 2016 يؤكد أن الحد الفردي المأخوذ من IAS 36:105 لا يمنع تخصيص حصة الخسارة هنا؛ المثال محصور بخسارة لا تتجاوز قيمة الأصول المشمولة.",
            "en": "IFRS 5:23 references IAS 36:104 and 122, not 105, so individual-asset floor higher of FVLCD/VIU/zero in that paragraph does not govern IFRS 5 group allocation. IFRIC Jan 2016 agenda decision confirms IAS 36:105 does not restrict individual allocation here; example is limited to loss within in-scope assets' carrying amounts."
          },
          "ref": "IFRS 5:23; IAS 36:104,122; IFRIC Jan 2016"
        }
      ],
      "flow": [
        {
          "ar": "حدث استثناءات القياس حسب معاييرها.",
          "en": "Update measurement exclusions under own standards."
        },
        {
          "ar": "قارن صافي المجموعة مع FVLCTS.",
          "en": "Compare net group carrying and FVLCTS."
        },
        {
          "ar": "خصص الشهرة ثم الأصول المشمولة؛ لا حد 105.",
          "en": "Allocate goodwill first then in-scope assets; no para 105 floor."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "IAS 36 CGU",
            "en": "IAS 36 CGU"
          },
          "treatment": {
            "ar": "حد الأصل الفردي فقرة 105.",
            "en": "Individual asset floor para 105."
          },
          "ref": "IAS 36:105"
        },
        {
          "item": {
            "ar": "IFRS 5 disposal group",
            "en": "IFRS 5 disposal group"
          },
          "treatment": {
            "ar": "لا إحالة لفقرة 105.",
            "en": "No reference to para 105."
          },
          "ref": "IFRS 5:23"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تخصيص دون حد IAS 36:105",
            "en": "Allocation without IAS 36:105 floor"
          },
          "prompt": {
            "ar": "مجموعة استبعاد بعد تطبيق المعايير ذات الصلة: شهرة 40,000 ريال، معدات A 160,000، معدات B 80,000، ذمم IFRS 9 50,000، مخزون 30,000، خصوم منتقلة 60,000. FVLCTS لصافي المجموعة 200,000. A لو قيست فرديًا لها مبلغ استرداد 130,000 في IAS 36. افترض أن المجموعة لا تتجاوز خسارتها الأصول المشمولة. وزع خسارة IFRS 5 فقط.",
            "en": "Disposal group after relevant standards: goodwill SAR 40,000, equipment A 160,000, B 80,000, IFRS 9 receivables 50,000, inventory 30,000, transferring liabilities 60,000. FVLCTS net group 200,000. A individually would have IAS 36 recoverable amount 130,000. Assume group loss within in-scope assets. Allocate IFRS 5 loss only."
          },
          "calculation": [
            {
              "math": "40,000 + 160,000 + 80,000 + 50,000 + 30,000 − 60,000 = 300,000"
            },
            {
              "math": "300,000 − 200,000 = 100,000"
            },
            {
              "math": "100,000 − 40,000 = 60,000"
            },
            {
              "math": "60,000 × 160,000 ÷ 240,000 = 40,000"
            },
            {
              "math": "60,000 × 80,000 ÷ 240,000 = 20,000"
            },
            {
              "math": "0 + 120,000 + 60,000 + 50,000 + 30,000 − 60,000 = 200,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة قياس مجموعة الاستبعاد",
                "en": "Disposal group measurement loss"
              },
              "debit": 100000,
              "credit": 0
            },
            {
              "account": {
                "ar": "الشهرة",
                "en": "Goodwill"
              },
              "debit": 0,
              "credit": 40000
            },
            {
              "account": {
                "ar": "معدات A – انخفاض",
                "en": "Equipment A impairment"
              },
              "debit": 0,
              "credit": 40000
            },
            {
              "account": {
                "ar": "معدات B – انخفاض",
                "en": "Equipment B impairment"
              },
              "debit": 0,
              "credit": 20000
            }
          ],
          "ref": "IFRS 5:19–23; IFRIC Jan 2016"
        },
        {
          "title": {
            "ar": "قياس الذمم أولًا ثم خسارة المجموعة",
            "en": "Remeasure receivables first then group loss"
          },
          "prompt": {
            "ar": "مجموعة قبل التصنيف تشمل معدات 200,000 ريال وذمم 80,000، وخصوم منتقلة 50,000. تقتضي IFRS 9 زيادة مخصص ECL بمبلغ 10,000 قبل التصنيف؛ لا تعديلات أخرى، FVLCTS صافي المجموعة 180,000. لا شهرة. سجل تعديل الذمم السابق ثم خسارة المجموعة.",
            "en": "Preclassification group includes equipment SAR 200,000 and receivables 80,000, transferring liabilities 50,000. IFRS 9 requires incremental ECL provision 10,000 before classification; no other adjustments, group net FVLCTS 180,000. No goodwill. Journal prior receivable adjustment then group impairment."
          },
          "calculation": [
            {
              "math": "80,000 − 10,000 = 70,000"
            },
            {
              "math": "200,000 + 70,000 − 50,000 = 220,000"
            },
            {
              "math": "220,000 − 180,000 = 40,000"
            },
            {
              "math": "160,000 + 70,000 − 50,000 = 180,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة ECL",
                "en": "ECL loss"
              },
              "debit": 10000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص الذمم",
                "en": "Receivable allowance"
              },
              "debit": 0,
              "credit": 10000
            },
            {
              "account": {
                "ar": "خسارة IFRS 5",
                "en": "IFRS 5 group loss"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "انخفاض معدات",
                "en": "Equipment impairment"
              },
              "debit": 0,
              "credit": 40000
            }
          ],
          "ref": "IFRS 5:5,18–23; IFRS 9"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تخصص خسارة IFRS 5 للذمم أو المخزون.",
          "en": "Do not allocate IFRS 5 loss to receivables/inventory."
        },
        {
          "ar": "الشهرة أولًا.",
          "en": "Goodwill first."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المجموعة تقاس كوحدة صافي بيع لكن توزيع الخسارة له حدود نطاق.",
          "en": "Group measured as net disposal unit, but allocation scope restricted."
        },
        "trap": {
          "ar": "لا تستورد حد IAS 36:105 إلى IFRS 5.",
          "en": "Do not import IAS 36:105 floor into IFRS 5."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي الدفترية",
              "en": "Net carrying"
            },
            {
              "ar": "إجمالي الخسارة",
              "en": "Total loss"
            },
            {
              "ar": "بعد الشهرة",
              "en": "Remaining after goodwill"
            },
            {
              "ar": "A",
              "en": "A allocation"
            },
            {
              "ar": "B",
              "en": "B allocation"
            },
            {
              "ar": "الصافي الختامي",
              "en": "Closing net carrying"
            }
          ],
          "why": {
            "ar": "A تصبح 120,000 رغم مبلغ استرداد فردي 130,000؛ حد 105 IAS 36 لا يسري هنا وفق قرار IFRIC. لا تخصيص للمخزون أو الذمم ضمن خسارة IFRS 5 نفسها؛ ما زالت ضمن صافي المجموعة.",
            "en": "A becomes 120,000 despite individual recoverable 130,000; IAS 36:105 floor does not govern IFRS 5 per IFRIC. No IFRS 5 loss allocated to inventory or receivables; both remain in group net carrying."
          }
        },
        {
          "steps": [
            {
              "ar": "ذمم محدثة",
              "en": "Updated receivables"
            },
            {
              "ar": "صافي المجموعة قبل IFRS 5",
              "en": "Group net before IFRS 5"
            },
            {
              "ar": "خسارة المجموعة",
              "en": "Group impairment"
            },
            {
              "ar": "الصافي النهائي",
              "en": "Closing group net"
            }
          ],
          "why": {
            "ar": "تحديث الذمم IFRS 9 أولًا 10,000 مستقل عن 40,000 IFRS 5، التي تخصص بالكامل للمعدات الداخلة في القياس. الخصوم تظل مثبتة وفق معيارها.",
            "en": "IFRS 9 receivable update 10,000 first, independent of IFRS 5 loss 40,000 allocated wholly to in-scope equipment. Liabilities stay under own standard."
          }
        }
      ],
      "exam": {
        "ar": "SHOW القياس السابق وصافي المجموعة والتوزيع النهائي.",
        "en": "SHOW premeasurement, group net and final allocation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs5-subsequent-recovery",
      "title": {
        "ar": "القياس اللاحق وعكس الخسائر",
        "en": "Subsequent measurement and loss reversal"
      },
      "summary": {
        "ar": "اعكس زيادة FVLCTS بحد أقصى الخسائر التراكمية السابقة المعترف بها وفق IFRS 5 أو IAS 36، ولا تعكس الشهرة.",
        "en": "Recognise increase in FVLCTS capped at cumulative prior impairment losses recognised under IFRS 5 or IAS 36, and do not reverse goodwill."
      },
      "rules": [
        {
          "title": {
            "ar": "الخسائر اللاحقة",
            "en": "Subsequent losses"
          },
          "detail": {
            "ar": "أثبت خسارة أي تخفيض لاحق إلى FVLCTS إلى الحد الذي لم يثبت بقياس العناصر وفق المعايير الأخرى في المجموعة.",
            "en": "Recognise loss for subsequent write-down to FVLCTS to extent not already recognised by measuring other components under respective standards."
          },
          "ref": "IFRS 5:19–20"
        },
        {
          "title": {
            "ar": "عكس الخسارة",
            "en": "Reversal"
          },
          "detail": {
            "ar": "زيادة FVLCTS تُثبت مكسبًا لا يتجاوز الخسائر المتراكمة وفق IFRS 5 أو IAS 36. للمجموعة يكون الحد متعلقًا بالأصول غير المتداولة المشمولة التي يمكن عكس خسائرها؛ يراعى IAS 36:122 وعدم عكس الشهرة IAS 36:124.",
            "en": "Increase in FVLCTS recognised as gain capped at cumulative impairment under IFRS 5 or IAS 36. Group cap relates to in-scope reversible non-current asset losses; consider IAS 36:122 and prohibition on goodwill reversal IAS 36:124."
          },
          "ref": "IFRS 5:21–23; IAS 36:122,124"
        },
        {
          "title": {
            "ar": "لا إهلاك ولا مكسب زائد",
            "en": "No depreciation or excess gain"
          },
          "detail": {
            "ar": "لا يثبت إهلاك أثناء التصنيف. لا ترفع القيمة لمجرد ارتفاع سعر البيع فوق القيمة السابقة دون وجود خسارة قابلة للعكس.",
            "en": "No depreciation while classified. Do not uplift merely because exit price exceeds previous carrying amount absent reversible impairment."
          },
          "ref": "IFRS 5:21,25"
        }
      ],
      "flow": [
        {
          "ar": "حدث FVLCTS.",
          "en": "Update FVLCTS."
        },
        {
          "ar": "حدد الخسارة السابقة القابلة للعكس.",
          "en": "Identify reversible cumulative loss."
        },
        {
          "ar": "طبق السقف وتتبع الشهرة.",
          "en": "Apply cap and goodwill prohibition."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "أصل سابق منخفض",
            "en": "Previously impaired asset"
          },
          "treatment": {
            "ar": "عكس ضمن السقف المتراكم.",
            "en": "Reversal within cumulative loss cap."
          },
          "ref": "IFRS 5:21"
        },
        {
          "item": {
            "ar": "الشهرة",
            "en": "Goodwill"
          },
          "treatment": {
            "ar": "لا عكس.",
            "en": "No reversal."
          },
          "ref": "IAS 36:124"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تعافي مجموعة بعد خسارة شهرة ومعدات",
            "en": "Group recovery after goodwill/equipment impairment"
          },
          "prompt": {
            "ar": "مجموعة استبعاد عند التصنيف: شهرة 20,000 ريال ومعدات 150,000، دون عناصر أخرى. FVLCTS الأصلية 100,000 فسبق إثبات خسارة 70,000، كلها 20,000 شهرة و50,000 معدات. القيمة الحالية 100,000 كلها معدات. ارتفعت FVLCTS إلى 165,000، لا خسائر سابقة أخرى ولا قيد آخر. احسب مكسب العكس المسموح وقيمة المجموعة بعده.",
            "en": "Group at classification: goodwill SAR 20,000 and equipment 150,000, no other items. Initial FVLCTS 100,000, impairment 70,000 already posted: 20,000 goodwill and 50,000 equipment. Current carrying 100,000 all equipment. FVLCTS increases to 165,000, no other past impairment/movements. Compute permitted reversal and revised group amount."
          },
          "calculation": [
            {
              "math": "165,000 − 100,000 = 65,000"
            },
            {
              "math": "50,000"
            },
            {
              "math": "min(65,000, 50,000) = 50,000"
            },
            {
              "math": "100,000 + 50,000 = 150,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "معدات محتفظ بها للبيع",
                "en": "Equipment held for sale"
              },
              "debit": 50000,
              "credit": 0
            },
            {
              "account": {
                "ar": "عكس خسارة قياس (P/L)",
                "en": "Reversal gain (P/L)"
              },
              "debit": 0,
              "credit": 50000
            }
          ],
          "ref": "IFRS 5:22–25; IAS 36:122,124"
        }
      ],
      "takeaways": [
        {
          "ar": "السقف يشمل فقط خسارة قابلة للعكس.",
          "en": "Cap includes reversible losses only."
        },
        {
          "ar": "لا عكس للشهرة.",
          "en": "No goodwill reversal."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "زيادة السعر ليست إعادة تقييم مفتوحة.",
          "en": "Price increase not open-ended revaluation."
        },
        "trap": {
          "ar": "لا تسترد خسارة الشهرة عبر رفع أصل آخر فوق سقفه.",
          "en": "Do not recover goodwill loss through other asset above its cap."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الزيادة في FVLCTS",
              "en": "FVLCTS increase"
            },
            {
              "ar": "سقف عكس المعدات",
              "en": "Equipment reversal cap"
            },
            {
              "ar": "المكسب",
              "en": "Reversal gain"
            },
            {
              "ar": "قيمة المعدات والمجموعة",
              "en": "Closing equipment/group"
            }
          ],
          "why": {
            "ar": "لا تعكس 20,000 شهرة حتى مع تعافي قيمة المجموعة. سقف المعدات القابل للعكس 50,000، يبقى 15,000 فرقًا غير مثبتًا فوق الدفترية، ولا إهلاك أثناء التصنيف.",
            "en": "No reversal of 20,000 goodwill even with group recovery. Reversible equipment cap 50,000 leaves unrecognised 15,000 above carrying, no depreciation while classified."
          }
        }
      ],
      "exam": {
        "ar": "SHOW سقف كل أصل والزيادة والقيد.",
        "en": "SHOW each asset cap, increase and journal."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs5-declassification",
      "title": {
        "ar": "إلغاء التصنيف والعودة للاستخدام",
        "en": "Ceasing classification and return to use"
      },
      "summary": {
        "ar": "إذا لم تعد الشروط مستوفاة توقف التصنيف؛ قِس بالأقل من قيمة ما قبل التصنيف معدلة للإهلاك وغيره الذي كان سيعترف به، والمبلغ القابل للاسترداد بتاريخ القرار.",
        "en": "If criteria no longer met cease classification; measure at lower of preclassification carrying adjusted for depreciation etc that would have occurred, and recoverable amount at decision date."
      },
      "rules": [
        {
          "title": {
            "ar": "القياس عند الرجوع",
            "en": "Measurement at return"
          },
          "detail": {
            "ar": "خذ الأقل من القيمة الدفترية قبل التصنيف بعد تعديل الإهلاك/الإطفاء/إعادة التقييم الذي كان سيعترف به لو لم يصنف، والمبلغ القابل للاسترداد في تاريخ القرار بعدم البيع أو التوزيع.",
            "en": "Lower of carrying before classification adjusted for depreciation/amortisation/revaluations that would have been recognised if not classified, and recoverable amount when deciding not to sell/distribute."
          },
          "ref": "IFRS 5:26–27"
        },
        {
          "title": {
            "ar": "العرض",
            "en": "Presentation"
          },
          "detail": {
            "ar": "ثبت التسوية المطلوبة في P/L للعمليات المستمرة في الفترة التي لم تعد الشروط فيها مستوفاة، إلا أصل كان معاد تقييمه قبل التصنيف فتعالج كتغير إعادة تقييم. إذا كانت المجموعة أو الأصل تابعًا أو JO أو JV أو زميلًا أو جزءًا منها، تعدل قوائم فترات التصنيف وفق الفقرة 28.",
            "en": "Required adjustment in continuing P/L in period criteria cease, except previously revalued asset treated as revaluation. For subsidiary/JO/JV/associate or portion of interest in JV/associate ceasing classification, amend financial statements for periods since classification per para 28."
          },
          "ref": "IFRS 5:28"
        },
        {
          "title": {
            "ar": "العودة للإهلاك",
            "en": "Depreciation resumes"
          },
          "detail": {
            "ar": "بعد العودة للمعيار المعتاد احسب الإهلاك المستقبلي من القيمة المحددة والعمر المتبقي، وليس قيد الإهلاك مرتين عن الفترة المصنفة.",
            "en": "After resumption apply normal standard using determined amount and remaining life prospectively; do not double charge depreciation during former classification."
          },
          "ref": "IFRS 5:27–28; IAS 16"
        }
      ],
      "flow": [
        {
          "ar": "أكد توقف شروط التصنيف.",
          "en": "Confirm classification no longer met."
        },
        {
          "ar": "احسب مسار القيمة دون تصنيف واسترداد اليوم.",
          "en": "Compute no-classification path and current recovery."
        },
        {
          "ar": "اختر الأقل وطبق القياس والإهلاك المعتاد.",
          "en": "Take lower, resume ordinary measurement/depreciation."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "ما لو لم يصنف",
            "en": "Unclassified path"
          },
          "treatment": {
            "ar": "القيمة مع الإهلاك المفترض.",
            "en": "Carrying amount with hypothetical depreciation."
          },
          "ref": "IFRS 5:27(a)"
        },
        {
          "item": {
            "ar": "المبلغ القابل للاسترداد",
            "en": "Recoverable amount"
          },
          "treatment": {
            "ar": "الأقل بعد المقارنة.",
            "en": "Lower after comparison."
          },
          "ref": "IFRS 5:27(b)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "خطة بيع ألغيت بعد سنة",
            "en": "Sale plan withdrawn after one year"
          },
          "prompt": {
            "ar": "آلة تكلفة دفترها قبل تصنيف البيع 360,000 ريال، عمر متبق 6 سنوات وصفر متبقي. عند تصنيفها انخفضت إلى 300,000؛ بقيت مصنفة سنة بلا إهلاك. بعد سنة انسحبت خطة البيع وأصبحت شروطها غير مستوفاة؛ المبلغ القابل للاسترداد الآن 280,000. سجل عودتها PPE والتسوية فقط واحسب الإهلاك السنوي بعد ذلك.",
            "en": "Cost-model machine preclassification carrying SAR 360,000, remaining six-year life nil residual. Initially written down to 300,000; classified one year without depreciation. After one year sale plan withdrawn, criteria no longer met; current recoverable amount 280,000. Journal return to PPE and adjustment only; calculate subsequent annual depreciation."
          },
          "calculation": [
            {
              "math": "360,000 − 360,000 ÷ 6 = 300,000"
            },
            {
              "math": "min(300,000, 280,000) = 280,000"
            },
            {
              "math": "300,000 − 280,000 = 20,000"
            },
            {
              "math": "280,000 ÷ 5 = 56,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "معدات PPE",
                "en": "Equipment PPE"
              },
              "debit": 280000,
              "credit": 0
            },
            {
              "account": {
                "ar": "خسارة إلغاء التصنيف P/L",
                "en": "Declassification loss (P/L)"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "أصل محتفظ به للبيع",
                "en": "Held-for-sale asset"
              },
              "debit": 0,
              "credit": 300000
            }
          ],
          "ref": "IFRS 5:26–28"
        }
      ],
      "takeaways": [
        {
          "ar": "إلغاء التصنيف ليس عودة للتكلفة الأصلية مباشرة.",
          "en": "Declassification is not automatic original cost restoration."
        },
        {
          "ar": "لا تعيد الإهلاك السابق مرتين.",
          "en": "Do not double depreciation."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "العودة تمنع استفادة غير مبررة من إيقاف الإهلاك السابق.",
          "en": "Return prevents unjustified benefit from prior depreciation suspension."
        },
        "trap": {
          "ar": "لا تستخدم FVLCTS بدل المبلغ القابل للاسترداد.",
          "en": "Do not substitute FVLCTS for recoverable amount."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "ما لو لم يصنف",
              "en": "No-classification path"
            },
            {
              "ar": "القيمة الجديدة",
              "en": "New carrying"
            },
            {
              "ar": "الخسارة الحالية",
              "en": "Current adjustment loss"
            },
            {
              "ar": "الإهلاك المستقبلي",
              "en": "Prospective depreciation"
            }
          ],
          "why": {
            "ar": "نقارن القيمة الافتراضية بعد سنة مع مبلغ الاسترداد، لا FV ناقص البيع. التسوية الحالية 20,000 فقط، لا نسجل 60,000 إهلاكًا إضافيًا على 300,000 المصنفة بالفعل؛ الإهلاك يستأنف مستقبلًا.",
            "en": "Compare hypothetical depreciated path with recoverable amount, not FVLCTS. Adjustment only 20,000; do not add extra 60,000 depreciation to already-classified carrying 300,000; depreciation resumes prospectively."
          }
        }
      ],
      "exam": {
        "ar": "SHOW المقارنة والقيد ثم الإهلاك الجديد.",
        "en": "SHOW comparison, journal and revised depreciation."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs5-discontinued-operations",
      "title": {
        "ar": "العمليات المتوقفة والأثر بعد الضريبة",
        "en": "Discontinued operations and post-tax result"
      },
      "summary": {
        "ar": "العملية المتوقفة مكوّن يمكن تمييز عملياته وتدفقاته، تم استبعاده أو صنف بيعًا، ويمثل خط أعمال رئيسيًا مستقلًا أو منطقة جغرافية رئيسية أو جزءًا من خطة متناسقة لذلك، أو تابعًا اقتني حصريًا لإعادة البيع.",
        "en": "Discontinued operation is distinguishable component disposed of or held for sale, representing separate major line/geography, part of coordinated plan to dispose of such line/geography, or subsidiary acquired solely for resale."
      },
      "rules": [
        {
          "title": {
            "ar": "المكوّن",
            "en": "Component"
          },
          "detail": {
            "ar": "عمليات وتدفقات يمكن تمييزها تشغيليًا ولأغراض التقرير المالي من بقية المنشأة، وليس مجرد أصل منفرد أو فرع صغير تلقائيًا.",
            "en": "Operations/cash flows distinguishable operationally and for financial reporting from rest of entity, not mere individual asset or automatically every small branch."
          },
          "ref": "IFRS 5:31–32"
        },
        {
          "title": {
            "ar": "ثلاثة بدائل مؤهلة",
            "en": "Three qualifying alternatives"
          },
          "detail": {
            "ar": "مكوّن مستبعد أو محتفظ للبيع: خط أعمال رئيسي مستقل أو منطقة جغرافية رئيسية؛ أو جزء من خطة منسقة واحدة لاستبعادهما؛ أو تابعة مقتناة حصريًا لإعادة البيع. العملية المتخلى عنها قد تتأهل عند توقف الاستخدام وليس التصنيف بيعًا.",
            "en": "Disposed or held-for-sale component: separate major line/geography, part of single coordinated plan to dispose of line/geography, or subsidiary acquired exclusively for resale. Abandoned component may qualify upon ceasing use, not HFS classification."
          },
          "ref": "IFRS 5:13,32"
        },
        {
          "title": {
            "ar": "المبلغ الواحد",
            "en": "Single amount"
          },
          "detail": {
            "ar": "قدم مبلغًا واحدًا في P/L يضم نتيجة العمليات المتوقفة بعد الضريبة ومكسب/خسارة القياس إلى FVLCTS أو الاستبعاد بعد الضريبة؛ حلل الإيرادات والمصروفات والربح قبل الضريبة والضريبة وأثر الاستبعاد منفصلة وفق المتطلبات.",
            "en": "Present single P/L amount comprising post-tax discontinued result and post-tax gain/loss on measurement to FVLCTS/disposal; analyse revenue, expenses, pre-tax result/tax and disposal effects separately as required."
          },
          "ref": "IFRS 5:33(a)–(b)"
        }
      ],
      "flow": [
        {
          "ar": "حدد المكوّن وحدث الاستبعاد أو التصنيف.",
          "en": "Identify component and disposal/classification event."
        },
        {
          "ar": "اختبر خط أعمال أو جغرافيا رئيسية أو تابع إعادة بيع.",
          "en": "Test major line/geography or resale subsidiary."
        },
        {
          "ar": "اجمع النتيجتين بعد الضريبة.",
          "en": "Combine two post-tax amounts."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "آلة منفردة",
            "en": "Single machine"
          },
          "treatment": {
            "ar": "قد تكون محتفظًا للبيع دون عملية متوقفة.",
            "en": "May be HFS without discontinued operation."
          },
          "ref": "IFRS 5:32"
        },
        {
          "item": {
            "ar": "تابع مقتنى لإعادة البيع",
            "en": "Subsidiary acquired for resale"
          },
          "treatment": {
            "ar": "بديل مستقل للتأهل.",
            "en": "Separate qualifying alternative."
          },
          "ref": "IFRS 5:32(c)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "قطاع رئيسي متوقف: نتيجة العمليات والقياس",
            "en": "Major line discontinued: operating and measurement result"
          },
          "prompt": {
            "ar": "قطاع رئيسي مستقل تم تصنيفه محتفظًا للبيع قبل نهاية السنة، ومكوّنه تشغيليًا وماليًا مميز؛ إيراداته 600,000 ريال ومصروفاته التشغيلية 500,000، ضريبة تشغيل 25,000. خسارة إعادة قياس IFRS 5 مقدارها 60,000 ومنفعة ضريبية مرتبطة بها 15,000. كل الأرقام مثبتة فعلًا؛ احسب مبلغ العمليات المتوقفة في P/L والعرض دون قيود جديدة.",
            "en": "Separate major line classified held for sale before year end; distinguishable operationally and financially. Revenue SAR 600,000, operating expenses 500,000, operating tax 25,000. IFRS 5 measurement loss 60,000 with related tax benefit 15,000. All posted; calculate discontinued P/L amount and presentation without new entries."
          },
          "calculation": [
            {
              "math": "600,000 − 500,000 = 100,000"
            },
            {
              "math": "100,000 − 25,000 = 75,000"
            },
            {
              "math": "60,000 − 15,000 = 45,000"
            },
            {
              "math": "75,000 − 45,000 = 30,000 profit"
            }
          ],
          "journals": [],
          "ref": "IFRS 5:32–33"
        },
        {
          "title": {
            "ar": "اختبار أربعة مكونات",
            "en": "Screen four components"
          },
          "prompt": {
            "ar": "مكوّن A فرع صغير غير رئيسي مصنف HFS ونتيجته 20,000 ريال. B تابع اقتني حصريًا لإعادة البيع واستوفى التصنيف ونتيجته (10,000). C خط أعمال رئيسي مستقل تخلي عنه فعلًا وتوقف تشغيله في السنة ونتيجته (30,000). D منطقة جغرافية رئيسية لكن لم تستبعد ولا تحقق شروط HFS، نتيجتها 40,000. الأرقام بعد الضريبة ومثبتة بالكامل. حدد العمليات المتوقفة والمجموع.",
            "en": "Component A small non-major outlet HFS, result SAR 20,000. B subsidiary acquired exclusively for resale qualifies HFS, result (10,000). C separate major line actually abandoned and ceased use this year, result (30,000). D major geography neither disposed nor qualifies HFS, result 40,000. Post-tax results all posted. Identify discontinued operations and aggregate."
          },
          "calculation": [
            {
              "math": "−10,000 − 30,000 = −40,000"
            },
            {
              "math": "20,000 + 40,000 = 60,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 5:13,31–33"
        }
      ],
      "takeaways": [
        {
          "ar": "HFS لا يساوي عملية متوقفة دائمًا.",
          "en": "HFS not always discontinued operation."
        },
        {
          "ar": "اعرض النتيجة بعد الضريبة لا قبلها.",
          "en": "Present post-tax result, not pre-tax."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الفصل يساعد المستخدم على التمييز بين الأداء المستمر وغير المستمر.",
          "en": "Separation identifies continuing versus non-continuing performance."
        },
        "trap": {
          "ar": "لا تفترض نسبة ثابتة لمعنى خط رئيسي.",
          "en": "Do not assume fixed percentage for major line."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "ربح التشغيل قبل الضريبة",
              "en": "Operating PBT"
            },
            {
              "ar": "نتيجة التشغيل بعد الضريبة",
              "en": "Post-tax operating result"
            },
            {
              "ar": "خسارة القياس بعد الضريبة",
              "en": "Post-tax measurement loss"
            },
            {
              "ar": "المبلغ الواحد",
              "en": "Single amount"
            }
          ],
          "why": {
            "ar": "القطاع مؤهل، ويعرض المبلغ الواحد 30,000 ربح بعد الضريبة منفصلًا عن العمليات المستمرة مع تحليل المكونات. هذه إعادة عرض لا قيد جديد، لأن كل البنود مسجلة.",
            "en": "Qualifying major line; present single 30,000 post-tax profit separate from continuing operations with analysis. Presentation only, no new entry because all items posted."
          }
        },
        {
          "steps": [
            {
              "ar": "العمليات المتوقفة",
              "en": "Discontinued qualifying B and C"
            },
            {
              "ar": "المستمرة",
              "en": "Continuing A and D"
            }
          ],
          "why": {
            "ar": "B بديل مؤهل بذاته، C يؤهل عند توقف الاستخدام رغم عدم تصنيف بيع. A ليس خطًا رئيسيًا ولا جزءًا من خطة رئيسية بحسب الوقائع، D لم يصنف أو يستبعد. لا قيد، فقط عرض للنتائج المسجلة.",
            "en": "B qualifying independent alternative; C qualifies on ceasing use despite not held for sale. A not major or part of major plan on facts, D not disposed/classified. No journal, only presentation of booked results."
          }
        }
      ],
      "exam": {
        "ar": "SHOW أهلية المكوّن والنتيجة والتقييم بعد الضريبة.",
        "en": "SHOW component qualification and both post-tax parts."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs5-presentation-disclosure",
      "title": {
        "ar": "العرض والإفصاح والمقارنات",
        "en": "Presentation, disclosure and comparatives"
      },
      "summary": {
        "ar": "اعرض أصول البيع منفصلة عن الخصوم المرتبطة مباشرة المنتقلة دون مقاصة. أعد عرض نتائج العمليات المتوقفة المقارنة، لا تعيد تصنيف ميزان المقارنة لمجرد التصنيف الحالي.",
        "en": "Show sale assets separately from directly associated transferring liabilities without offset. Re-present comparative discontinued results but do not reclassify comparative SFP merely because classified now."
      },
      "rules": [
        {
          "title": {
            "ar": "المركز المالي",
            "en": "Financial position"
          },
          "detail": {
            "ar": "اعرض الأصل غير المتداول المصنف للبيع وأصول المجموعة منفصلة عن باقي الأصول، وخصوم المجموعة منفصلة عن باقي الخصوم؛ لا مقاصة. افصح عن الفئات الرئيسية ومبالغ الدخل الشامل الآخر التراكمي المرتبط منفصلة، مع استثناء الفئات الرئيسية للمجموعات التابعة المقتناة حصريًا لإعادة البيع.",
            "en": "Present HFS non-current asset and disposal group assets separately from other assets, group liabilities separately from other liabilities, no offset. Disclose major classes and separately cumulative related OCI; major-class exception for newly acquired subsidiary HFS on acquisition."
          },
          "ref": "IFRS 5:38–39"
        },
        {
          "title": {
            "ar": "المقارنات والتدفقات",
            "en": "Comparatives and cash flows"
          },
          "detail": {
            "ar": "أعد عرض إفصاحات العمليات المتوقفة للفترات السابقة المعروضة بحيث تشمل كل عمليات توقفت بنهاية الحالية. افصح عن صافي تدفقات التشغيل والاستثمار والتمويل لكل العمليات المتوقفة، واستثناءات التابعة الجديدة المعنية حسب 33. لا تعيد تصنيف أرصدة المركز المالي السابق HFS لمجرد تصنيف الحالية.",
            "en": "Re-present discontinued disclosures for prior periods shown so all operations discontinued by current period end are covered. Disclose net operating, investing and financing cash flows attributable to discontinued operations, with relevant newly acquired subsidiary exceptions under 33. Do not reclassify prior SFP balances as HFS merely due current classification."
          },
          "ref": "IFRS 5:33(c),34,40"
        },
        {
          "title": {
            "ar": "باقي الإفصاحات",
            "en": "Other disclosures"
          },
          "detail": {
            "ar": "أفصح عن وصف الأصل/المجموعة، وقائع وظروف البيع والتوقيت المتوقع وطريقته، المكسب/الخسارة وبند العرض إن لم يظهر منفصلًا، والقطاع عند الانطباق. إذا تحققت الشروط بعد تاريخ التقرير لا تصنف في هذا التقرير؛ الإفصاح إذا قبل اعتماد القوائم حسب الفقرة 12.",
            "en": "Disclose asset/group description, facts/circumstances and expected timing/manner of disposal, recognised gain/loss and line if not separately presented, and segment where applicable. If criteria met after reporting date do not classify in that report; disclose if before authorisation per para 12."
          },
          "ref": "IFRS 5:12,41–42"
        }
      ],
      "flow": [
        {
          "ar": "اعرض الأصول والخصوم منفصلين.",
          "en": "Show assets/liabilities separately."
        },
        {
          "ar": "أعد عرض المقارنة للأداء لا ميزان المركز الماضي.",
          "en": "Re-present performance comparative, not prior SFP."
        },
        {
          "ar": "أفصح عن التدفقات والخطة والظروف.",
          "en": "Disclose cash flows, plan and circumstances."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "SFP مقارنة",
            "en": "Comparative SFP"
          },
          "treatment": {
            "ar": "لا إعادة تصنيف للبيع بأثر رجعي.",
            "en": "Do not reclassify HFS retrospectively."
          },
          "ref": "IFRS 5:40"
        },
        {
          "item": {
            "ar": "P/L مقارنة",
            "en": "Comparative P/L"
          },
          "treatment": {
            "ar": "إعادة عرض العمليات المتوقفة.",
            "en": "Re-present discontinued results."
          },
          "ref": "IFRS 5:34"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "عرض المجموعة والمقارنة",
            "en": "Group presentation and comparative"
          },
          "prompt": {
            "ar": "مجموعة تمثل خط أعمال رئيسيًا أصبحت HFS في 2027، أصولها بعد القياس 300,000 ريال وخصومها المنتقلة 120,000. ربح 2027 بعد الضريبة من المجموعة 50,000 وخسارة القياس بعد الضريبة 20,000؛ في 2026 المكوّن حقق 40,000 بعد الضريبة وكانت حينها عملية مستمرة وأصوله 350,000 وخصومه 140,000. التدفقات الحالية المثبتة: تشغيل 30,000 واستثمار (8,000) وتمويل (5,000). احسب العرض والإفصاح فقط.",
            "en": "Group major line classified HFS in 2027, measured assets SAR 300,000 and transferring liabilities 120,000. 2027 post-tax group profit 50,000 and post-tax measurement loss 20,000. In 2026 component earned 40,000 post-tax then continuing, its assets 350,000 and liabilities 140,000. Posted current cash flows operating 30,000, investing (8,000), financing (5,000). Compute presentation/disclosure only."
          },
          "calculation": [
            {
              "math": "300,000 assets; 120,000 liabilities (not 180,000 net)"
            },
            {
              "math": "50,000 − 20,000 = 30,000"
            },
            {
              "math": "40,000"
            },
            {
              "math": "30,000 − 8,000 − 5,000 = 17,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 5:33–34,38–41"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تقاص أصول المجموعة وخصومها في العرض.",
          "en": "Do not net disposal group assets and liabilities."
        },
        {
          "ar": "إعادة العرض ليست دائمًا إعادة قياس أو قيد.",
          "en": "Re-presentation not always remeasurement or journal."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "متطلبات المقارنات تختلف حسب قائمة الأداء أو المركز.",
          "en": "Comparative rules differ by performance vs position statements."
        },
        "trap": {
          "ar": "لا تعدل ميزان مقارنة بسبب تصنيف 2027.",
          "en": "Do not alter prior SFP because of 2027 classification."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأصول والخصوم الحالية منفصلان",
              "en": "Current assets and liabilities separately"
            },
            {
              "ar": "عمليات متوقفة 2027",
              "en": "2027 discontinued result"
            },
            {
              "ar": "إعادة عرض 2026",
              "en": "Re-present 2026 discontinued result"
            },
            {
              "ar": "صافي التدفقات (للمصالحة)",
              "en": "Cash flows net (reconciliation)"
            }
          ],
          "why": {
            "ar": "اعرض 300,000 و120,000 منفصلين في SFP 2027؛ أرصدة SFP 2026 تبقى بتبويبها السابق لا HFS. قارن P/L المتوقف 30,000 و40,000 بعد إعادة عرض 2026. أفصح عن التدفقات الثلاثة منفصلة لا صافي 17,000 فقط، وبيانات الخطة. لا قيد جديد.",
            "en": "Present 300,000 and 120,000 separately in 2027 SFP; 2026 SFP remains previously classified, not HFS. Compare discontinued P/L 30,000 and re-presented 40,000 in 2026. Disclose three separate cash-flow categories, not only net 17,000, plus disposal-plan facts. No new journal."
          }
        }
      ],
      "exam": {
        "ar": "SHOW فصل العرض والنتائج والتدفقات والمقارنة.",
        "en": "SHOW separate presentation, results, cash flows and comparative."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
