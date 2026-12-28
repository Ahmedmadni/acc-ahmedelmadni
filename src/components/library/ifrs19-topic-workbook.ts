import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IFRS 19 workbook: issued IFRS 19 and August 2025 catch-up amendments, IFRS Foundation implementation material, ACCA DipIFR Dec 2026/Jun 2027 examinable list/C8. No exam models imported. */
export const ifrs19Topics = [
  {
    "sheet": {
      "id": "ifrs19-purpose-effective",
      "title": {
        "ar": "هدف IFRS 19 وتاريخ التطبيق",
        "en": "IFRS 19 objective and effective date"
      },
      "summary": {
        "ar": "يسمح IFRS 19 للتابعة المؤهلة باستبدال متطلبات إفصاح محددة بمتطلبات مخفضة مع تطبيق باقي متطلبات IFRS الكاملة.",
        "en": "IFRS 19 permits eligible subsidiaries to substitute reduced disclosure requirements while applying remaining full IFRS requirements."
      },
      "rules": [
        {
          "title": {
            "ar": "الهدف",
            "en": "Objective"
          },
          "detail": {
            "ar": "تقليل ازدواج إعداد الإفصاحات للتابعة التي ترفع بياناتها للأم وفق IFRS، مع الحفاظ على معلومات مناسبة للمستخدمين. التطبيق اختياري وليس إطار قياس بديل.",
            "en": "Reduce duplicate disclosure work for subsidiaries reporting to parent under IFRS, retaining appropriate user information. Election optional, not alternative measurement framework."
          },
          "ref": "IFRS 19:1–6"
        },
        {
          "title": {
            "ar": "التاريخ",
            "en": "Effective date"
          },
          "detail": {
            "ar": "IFRS 19 نافذ للفترات السنوية التي تبدأ في أو بعد 1 يناير 2027، ويجوز التطبيق المبكر مع إفصاحه. قائمة ACCA ديسمبر 2026/يونيو 2027 تختبره ولو قبل النفاذ. إذا طبق IFRS19 قبل IFRS18، تستخدم أحكام الإفصاح الانتقالية ذات الصلة في الملحق B.",
            "en": "Effective annual periods beginning on/after 1 Jan 2027, early application permitted with disclosure. ACCA Dec 2026/Jun 2027 expressly examinable even before effective date. If IFRS19 applied before IFRS18, use applicable transition disclosure provisions in Appendix B."
          },
          "ref": "IFRS 19: Appendix A; ACCA examinable documents Dec 2026/Jun 2027"
        },
        {
          "title": {
            "ar": "تحديث أغسطس 2025",
            "en": "August 2025 catch-up"
          },
          "detail": {
            "ar": "أكمل IASB تخفيضات الإفصاح عن المعايير والتعديلات الصادرة فبراير 2021–مايو 2024 بما فيها IFRS 18 لتكون المتطلبات متوافقة مع تاريخ نفاذ 2027؛ ليس استبدالًا للاعتراف أو القياس.",
            "en": "IASB catch-up reduced disclosures for standards/amendments issued Feb 2021–May 2024 including IFRS 18, aligning with 2027 effect; not replacement of recognition or measurement."
          },
          "ref": "IFRS 19 amendments issued August 2025"
        }
      ],
      "flow": [
        {
          "ar": "حدد الفترة وقرار التطبيق.",
          "en": "Identify period and election."
        },
        {
          "ar": "افحص الأهلية عند نهاية الفترة.",
          "en": "Test eligibility at period end."
        },
        {
          "ar": "حدد متطلبات الإفصاح المعدلة المناسبة.",
          "en": "Identify applicable amended disclosures."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "IFRS 19",
            "en": "IFRS 19"
          },
          "treatment": {
            "ar": "إفصاحات مخفضة مع IFRS كاملة للقياس.",
            "en": "Reduced disclosure with full IFRS measurement."
          },
          "ref": "IFRS 19:1–6"
        },
        {
          "item": {
            "ar": "IFRS for SMEs",
            "en": "IFRS for SMEs"
          },
          "treatment": {
            "ar": "معيار مستقل بمتطلبات اعتراف وقياس خاصة؛ ليس IFRS 19.",
            "en": "Separate standard with its own recognition/measurement; not IFRS 19."
          },
          "ref": "IFRS 19:6"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تقرير 2026 واختبار 2026",
            "en": "2026 reporting versus 2026 exam"
          },
          "prompt": {
            "ar": "تابعة مؤهلة سنة تقويمية لا تختار التطبيق المبكر في 2026، وتدرس الاختيار في 2027. كلفة إعداد الإفصاحات العادية 80,000 ريال وتقدر كلفة المخفضة 50,000، مجرد ميزانية مستقبلية وليست عقدًا أو التزامًا. طالب يجلس لامتحان ديسمبر 2026 بالقائمة الحالية. حدد التوقيت والأثر التقديري دون قيد.",
            "en": "Eligible calendar-year subsidiary does not elect early application in 2026, considers election in 2027. Estimated normal disclosure preparation cost SAR 80,000 vs reduced 50,000, future budget only not contract/liability. Student sits Dec 2026 under current list. Identify timing and indicative saving without journal."
          },
          "calculation": [
            {
              "math": "1 January 2027"
            },
            {
              "math": "80,000 − 50,000 = 30,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 19:1–7, Appendix A; ACCA Dec 2026/Jun 2027"
        }
      ],
      "takeaways": [
        {
          "ar": "الاختيار لا يعني تخفيض كل أرقام القوائم.",
          "en": "Election does not reduce financial statement amounts."
        },
        {
          "ar": "الاختبار قد يسبق تاريخ النفاذ.",
          "en": "Exam may precede effective date."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الإفصاح المخفض يقلل العبء مع بقاء البيانات قابلة للمقارنة.",
          "en": "Reduced disclosures lessen burden while preserving measurement comparability."
        },
        "trap": {
          "ar": "لا تخلط معيار IFRS الكامل وSMEs.",
          "en": "Do not confuse full IFRS and SMEs."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "تاريخ النفاذ",
              "en": "Effective date"
            },
            {
              "ar": "التوفير التقديري",
              "en": "Indicative saving"
            }
          ],
          "why": {
            "ar": "2026 لا تطبق المنشأة IFRS19 لعدم الاختيار المبكر. 2027 يمكن الاختيار (لا إجبار) إذا استمرت الأهلية. امتحان ديسمبر 2026 يختبره وفق القائمة. التوفير المتوقع ليس أصلًا أو ربحًا محاسبيًا الآن.",
            "en": "2026 entity does not apply absent early election. 2027 may elect (not mandatory) if still eligible. Dec 2026 exam includes it per list. Budget saving not asset or recognised gain now."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN التاريخ والاختيار وحدود أثره.",
        "en": "EXPLAIN date, election and limits."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs19-subsidiary-eligibility",
      "title": {
        "ar": "شروط أهلية التابعة",
        "en": "Subsidiary eligibility conditions"
      },
      "summary": {
        "ar": "في نهاية فترة التقرير يجب أن تكون المنشأة تابعة بلا مساءلة عامة ولها أم نهائية أو وسيطة تنتج قوائم مجمعة متاحة للاستخدام العام ممتثلة IFRS.",
        "en": "At reporting period end entity must be subsidiary without public accountability and have ultimate or intermediate parent with publicly available IFRS-compliant consolidated statements."
      },
      "rules": [
        {
          "title": {
            "ar": "ثلاثة شروط مجتمعة",
            "en": "Three cumulative conditions"
          },
          "detail": {
            "ar": "تابعة وفق IFRS10، دون مساءلة عامة، أم نهائية أو وسيطة بقوائم مجمعة عامة IFRS. لا يوجد حد أصول أو عدد موظفين أو إيرادات آلي.",
            "en": "Subsidiary under IFRS10, no public accountability, qualifying ultimate/intermediate parent with public IFRS consolidated accounts. No automatic assets/staff/revenue threshold."
          },
          "ref": "IFRS 19:7"
        },
        {
          "title": {
            "ar": "وحدة التقرير",
            "en": "Reporting unit"
          },
          "detail": {
            "ar": "يجوز الانتخاب في القوائم المجمعة أو المنفصلة أو الفردية إذا استوفت الشروط. الأم الوسيطة قد تختار في المنفصلة حتى لو لم تطبق في مجمعها، مع تقييم المساءلة العامة للمنفصلة بغض النظر عن بقية المجموعة.",
            "en": "May elect in consolidated, separate or individual statements if criteria met. Intermediate parent may elect in separate even if not consolidated, assessing separate eligibility regardless of other group entities or group as whole having public accountability."
          },
          "ref": "IFRS 19:7,9–10"
        },
        {
          "title": {
            "ar": "تاريخ الاختبار",
            "en": "Test date"
          },
          "detail": {
            "ar": "تتحقق الشروط في نهاية فترة التقرير؛ الملكية الجزئية لا تستبعد التابعة ما دامت السيطرة وفق IFRS10. زميلة فقط ليست تابعة.",
            "en": "Conditions at period end; partial ownership not disqualifying if IFRS10 control. Mere associate not subsidiary."
          },
          "ref": "IFRS 19:7; IFRS 10:7"
        }
      ],
      "flow": [
        {
          "ar": "تحقق من السيطرة والتبعية.",
          "en": "Verify control/subsidiary status."
        },
        {
          "ar": "اختبر المساءلة العامة.",
          "en": "Assess public accountability."
        },
        {
          "ar": "تحقق من أم مؤهلة ونوع القوائم.",
          "en": "Check qualifying parent and statement type."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تابعة كبيرة خاصة",
            "en": "Large private subsidiary"
          },
          "treatment": {
            "ar": "قد تتأهل إذا الشروط متحققة.",
            "en": "May qualify if criteria met."
          },
          "ref": "IFRS 19:7"
        },
        {
          "item": {
            "ar": "منشأة صغيرة مستقلة",
            "en": "Small independent entity"
          },
          "treatment": {
            "ar": "لا تتأهل لمجرد الحجم.",
            "en": "Size alone does not qualify."
          },
          "ref": "IFRS 19:7"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "فرز ثلاث منشآت بمقاسات مختلفة",
            "en": "Screen three entities with differing size"
          },
          "prompt": {
            "ar": "P تنتج قوائم مجمعة IFRS متاحة للعامة. S كبيرة إيراداتها 50 مليون ريال ومملوكة 70% لـP مع سيطرة مؤكدة، بلا مساءلة عامة. A صغيرة إيراداتها 2 مليون وP تؤثر فيها مهمًا عبر حصة30% فقط. B مستقلة لا أم لها، إيراداتها مليون، بلا مساءلة عامة. حدد الأهلية فقط.",
            "en": "P produces publicly available full IFRS consolidated accounts. Large S revenue SAR 50m, P holds 70% with confirmed control, no public accountability. Small A revenue 2m, P only significantly influences through 30%. B independent no parent, revenue 1m, no public accountability. Determine eligibility only."
          },
          "calculation": [
            {
              "math": "3/3"
            },
            {
              "math": "30% significant influence only"
            },
            {
              "math": "0 qualifying parents"
            }
          ],
          "journals": [],
          "ref": "IFRS 19:7"
        },
        {
          "title": {
            "ar": "أم وسيطة وقوائم منفصلة",
            "en": "Intermediate parent separate statements"
          },
          "prompt": {
            "ar": "H تابعة خاصة لـP المؤهلة (قوائم P مجمعة IFRS عامة)، وH نفسها لا تصدر أدوات للعامة ولا تحتفظ بأصول ائتمانية. H تسيطر على بنك فرعي B له مساءلة عامة أساسية. H لا تطبق IFRS19 في مجمعها لوجود المساءلة العامة للمجموعة. هل تستطيع H الاختيار في قوائمها المنفصلة؟ أرصدتها المنفصلة 900,000 ريال استثمارات مثبتة وفق IAS27، ولا طلب لتغيير القياس.",
            "en": "H private subsidiary of qualifying P (public IFRS consolidated accounts), H itself has no public instruments or fiduciary business. H controls bank B with public accountability as primary business. H does not apply IFRS19 in consolidated statements due group public accountability. May H elect in separate financial statements? Separate investments carrying SAR 900,000 correctly measured IAS27, no measurement change requested."
          },
          "calculation": [
            {
              "math": "900,000"
            },
            {
              "math": "1 separate reporting unit"
            }
          ],
          "journals": [],
          "ref": "IFRS 19:7,9–10"
        }
      ],
      "takeaways": [
        {
          "ar": "لا حد حجم تلقائي.",
          "en": "No size threshold."
        },
        {
          "ar": "الأهلية تخص وحدة التقرير والفترة.",
          "en": "Eligibility is reporting-unit and period specific."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المعيار يركز على حاجة المستخدم والمساءلة لا الحجم.",
          "en": "Standard focuses on user needs/accountability rather than size."
        },
        "trap": {
          "ar": "لا تعتبر كل منشأة خاصة مؤهلة.",
          "en": "Not every private entity qualifies."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "S شروط الأهلية",
              "en": "S cumulative criteria"
            },
            {
              "ar": "A ليست تابعة",
              "en": "A not subsidiary"
            },
            {
              "ar": "B لا أم",
              "en": "B lacks parent"
            }
          ],
          "why": {
            "ar": "S وحدها قد تختار IFRS19 رغم كبر الإيرادات وعدم الملكية الكاملة. A زميلة لا تابعة، B بلا أم، فلا أهلية. لا قيد من تصنيف الإفصاح.",
            "en": "S alone may elect despite large size/non-wholly owned. A associate not subsidiary, B no parent; ineligible. No journal for disclosure classification."
          }
        },
        {
          "steps": [
            {
              "ar": "H منفصلة: الرصيد لا يتغير",
              "en": "H separate balance unchanged"
            },
            {
              "ar": "اختيار المجمع منفصل عن المنفصلة",
              "en": "Separate election assessment"
            }
          ],
          "why": {
            "ar": "تختبر أهلية H في قوائمها المنفصلة بصورة مستقلة وفق9–10؛ يمكنها الاختيار إن استوفت الشروط رغم مساءلة بقية المجموعة. لا تغيير بقيمة الاستثمار وفق IAS27. لا ينتقل الاختيار تلقائيًا للبنك أو الأم.",
            "en": "H assesses separate statements independently under9–10; may elect if conditions met despite accountability elsewhere. IAS27 investment amount unchanged. Election does not automatically pass to bank/parent."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN الشروط الثلاثة لكل منشأة.",
        "en": "EXPLAIN all three criteria for each entity."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs19-public-markets",
      "title": {
        "ar": "المساءلة العامة: أدوات الأسواق العامة",
        "en": "Public accountability: public-market instruments"
      },
      "summary": {
        "ar": "توجد مساءلة عامة إذا تتداول أدوات الدين أو الملكية في سوق عام أو كانت المنشأة في عملية إصدارها للتداول العام.",
        "en": "Public accountability exists if debt or equity instruments traded publicly or entity in process of issuing such instruments for public trading."
      },
      "rules": [
        {
          "title": {
            "ar": "الأسواق العامة",
            "en": "Public markets"
          },
          "detail": {
            "ar": "تشمل بورصة محلية/أجنبية وسوقًا خارج البورصة، بما فيها أسواق محلية وإقليمية؛ لا تقتصر على الأسهم أو البورصات الوطنية الكبرى.",
            "en": "Includes domestic/foreign exchanges or OTC markets including local/regional; not limited to equity or major national exchanges."
          },
          "ref": "IFRS 19:11(a)"
        },
        {
          "title": {
            "ar": "عملية الإصدار",
            "en": "In process of issuing"
          },
          "detail": {
            "ar": "حتى قبل بدء التداول، إذا كانت المنشأة في عملية إصدار أدوات للتداول العام فإنها ذات مساءلة عامة. نية أو دراسة مبدئية وحدها ليست بالضرورة عملية إصدار؛ تحقق من الوقائع.",
            "en": "Even before trading starts, being in process of issuing instruments for public trading means public accountability. Intent/preliminary study alone need not constitute issuance process; assess facts."
          },
          "ref": "IFRS 19:11(a)"
        },
        {
          "title": {
            "ar": "التمييز عن التمويل الخاص",
            "en": "Private financing"
          },
          "detail": {
            "ar": "القرض الثنائي الخاص أو أدوات غير متداولة عامًا لا تحقق هذا الشرط وحدها؛ افحص أيضًا نشاط الأمانة. إدراج الأم لا ينسب تلقائيًا إدراجًا للتابعة.",
            "en": "Private bilateral loan or non-public instruments do not alone meet this criterion; also test fiduciary business. Parent listing does not automatically list subsidiary."
          },
          "ref": "IFRS 19:7,11"
        }
      ],
      "flow": [
        {
          "ar": "افحص أدوات الدين والملكية.",
          "en": "Check debt and equity instruments."
        },
        {
          "ar": "افحص الأسواق والعملية الجارية.",
          "en": "Check market and issuance process."
        },
        {
          "ar": "تحقق من المساءلة عند نهاية الفترة.",
          "en": "Determine accountability at year end."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "سند عام",
            "en": "Public bond"
          },
          "treatment": {
            "ar": "مساءلة عامة حتى الأسهم غير مدرجة.",
            "en": "Public accountability even unlisted shares."
          },
          "ref": "IFRS 19:11(a)"
        },
        {
          "item": {
            "ar": "تمويل مصرفي خاص",
            "en": "Private bank loan"
          },
          "treatment": {
            "ar": "ليس تداولًا عامًا بذاته.",
            "en": "Not public trading itself."
          },
          "ref": "IFRS 19:11(a)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "سندات عامة وقرض خاص وإصدار جارٍ",
            "en": "Public bonds, private loan and issue in process"
          },
          "prompt": {
            "ar": "ثلاث تابعات لأم مؤهلة ولا نشاط ائتماني. A لديها سندات 4 ملايين ريال تتداول علنًا بسوق OTC إقليمي وأسهم غير مدرجة. B قرض بنكي خاص 6 ملايين لا تداول له. C قدمت مستندات إصدار وموافقة لازمة ضمن عملية فعلية لإصدار أسهم للتداول العام ولم يبدأ التداول بعد؛ الإصدار المتوقع 2 مليون. حدد الأهلية في التاريخ الحالي.",
            "en": "Three subsidiaries of qualifying parent, no fiduciary business. A has SAR 4m bonds publicly traded regional OTC and unlisted equity. B private bank loan 6m not traded. C filed offering documents and required approval as part of actual process of issue of shares for public trading though trading not yet started; expected issue 2m. Determine eligibility now."
          },
          "calculation": [
            {
              "math": "4,000,000 → public accountability"
            },
            {
              "math": "6,000,000 → no public-market criterion"
            },
            {
              "math": "2,000,000 planned through active process"
            }
          ],
          "journals": [],
          "ref": "IFRS 19:7,11(a)"
        }
      ],
      "takeaways": [
        {
          "ar": "الدين العام يوازي الأسهم العامة في الاختبار.",
          "en": "Public debt counts like public equity."
        },
        {
          "ar": "لا تنتظر بدء التداول إذا الإصدار جارٍ بالفعل.",
          "en": "Do not await trading if actual public issuance in process."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "السوق العام يخلق مستخدمين لا يطلبون تقارير خاصة بسهولة.",
          "en": "Public market creates users who cannot readily demand tailored reports."
        },
        "trap": {
          "ar": "لا تؤهل منشأة لمجرد عدم إدراج الأسهم.",
          "en": "Unlisted equity alone does not establish eligibility."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "A الدين العام",
              "en": "A public debt"
            },
            {
              "ar": "B التمويل الخاص",
              "en": "B private finance"
            },
            {
              "ar": "C الإصدار الجاري",
              "en": "C issuance process"
            }
          ],
          "why": {
            "ar": "A وC مساءلة عامة فلا اختيار IFRS19. B ليست كذلك بسبب القرض الخاص على هذه الوقائع، ومع تحقق بقية الشروط يمكن الاختيار. لا أثر قياس من تصنيف الإفصاح.",
            "en": "A/C publicly accountable and ineligible. B not publicly accountable merely from private loan; if remaining criteria met may elect. Disclosure classification has no measurement entry."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN الأداة والسوق والمرحلة لكل حالة.",
        "en": "EXPLAIN instrument, market and process stage."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs19-fiduciary-accountability",
      "title": {
        "ar": "المساءلة العامة: الأصول المحتفظ بها كأمين",
        "en": "Public accountability: fiduciary assets"
      },
      "summary": {
        "ar": "المساءلة العامة تتحقق أيضًا إذا تحتفظ المنشأة بأصول بصفة ائتمانية لمجموعة واسعة من الغير كأحد أنشطتها الأساسية. لا يكفي وجود مبالغ عملاء عرضية.",
        "en": "Public accountability also exists when holding assets in fiduciary capacity for broad outsiders as one primary business. Incidental customer money alone does not suffice."
      },
      "rules": [
        {
          "title": {
            "ar": "صفة الأمانة",
            "en": "Fiduciary capacity"
          },
          "detail": {
            "ar": "تدير المنشأة موارد ائتمنها عليها العملاء/الأعضاء أو الغير غير المشاركين في الإدارة. يلزم مجموعة واسعة من الغير وأن يكون ذلك من الأنشطة الأساسية.",
            "en": "Entity holds/manages resources entrusted by customers/members/outsiders not involved in management. Requires broad outsiders and activity as one primary business."
          },
          "ref": "IFRS 19:11(b)"
        },
        {
          "title": {
            "ar": "أنشطة نموذجية",
            "en": "Typical activities"
          },
          "detail": {
            "ar": "البنوك والاتحادات الائتمانية والتأمين والوسطاء وصناديق الاستثمار والمصارف الاستثمارية غالبًا تستوفي الشرط؛ افحص طبيعة النشاط الفعلية لا الاسم وحده.",
            "en": "Banks, credit unions, insurers, securities brokers/dealers, funds and investment banks often meet criterion; assess actual business, not label alone."
          },
          "ref": "IFRS 19:11(b)"
        },
        {
          "title": {
            "ar": "أنشطة عرضية",
            "en": "Incidental activities"
          },
          "detail": {
            "ar": "احتجاز مبالغ العملاء لسبب عرضي للنشاط الأساسي، مثل وكلاء السفر والعقار والمدارس وبعض الودائع الاسمية ومقدمي سلع/خدمات يتلقون دفعة مقدمة، لا يجعل المنشأة ذات مساءلة عامة بمفرده.",
            "en": "Holding funds incidental to primary business (e.g. travel/estate agents, schools, nominal deposits, sellers receiving advances) does not itself create public accountability."
          },
          "ref": "IFRS 19:12"
        }
      ],
      "flow": [
        {
          "ar": "حدد من يملك الموارد وطبيعة الحفظ.",
          "en": "Identify owners and holding nature."
        },
        {
          "ar": "قيّم ما إذا كان نشاطًا أساسيًا.",
          "en": "Assess primary business."
        },
        {
          "ar": "ميز النشاط العرضي والواسع.",
          "en": "Distinguish incidental and broad outsider relationships."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "ودائع بنك من الجمهور",
            "en": "Public bank deposits"
          },
          "treatment": {
            "ar": "نشاط أساسي ائتماني، مساءلة عامة غالبًا.",
            "en": "Primary fiduciary business; normally public accountability."
          },
          "ref": "IFRS 19:11(b)"
        },
        {
          "item": {
            "ar": "تأمين مقدم بيع سلعة",
            "en": "Advance for goods"
          },
          "treatment": {
            "ar": "قد يكون عرضيًا ولا ينشئ مساءلة وحده.",
            "en": "May be incidental, not accountability alone."
          },
          "ref": "IFRS 19:12"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "وسيط أموال الجمهور مقابل وكيل سفر",
            "en": "Public funds manager versus travel agency"
          },
          "prompt": {
            "ar": "تابعة M تدير أموال استثمار 80 مليون ريال من 2,000 مستثمر خارجي لا يديرون المنشأة، وهذه الإدارة عمل أساسي. تابعتها T وكيل سفر نشاطه الأساسي الحجز، يحتفظ مؤقتًا بمبالغ عملاء 500,000 قبل دفعها لمقدمي الخدمة؛ الحفظ عرضي وليس إدارة أموال كعمل أساسي. كلاهما بلا تداول أدوات وأمهما لها قوائم عامة IFRS؛ حدد الأهلية.",
            "en": "Subsidiary M manages SAR 80m investment funds from 2,000 outside investors not involved in its management; management is primary business. Subsidiary T travel agent main business booking, temporarily holds clients' 500,000 pending remittance; incidental holding, not primary fund-management business. Both lack public traded instruments and qualifying parent has public IFRS accounts; determine eligibility."
          },
          "calculation": [
            {
              "math": "80,000,000 from 2,000 outsiders"
            },
            {
              "math": "500,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 19:11(b),12"
        },
        {
          "title": {
            "ar": "نشاط ائتماني أساسي صغير نسبيًا",
            "en": "Relatively small but primary fiduciary business"
          },
          "prompt": {
            "ar": "تابعة D بلا تداول عام ولها أم مستوفية. تمتلك نشاطًا صناعيًا كبيرًا ونشاط حفظ وإدارة أصول لمجموعة واسعة من الغير ثابت بالعقد كأحد أنشطتها الأساسية، ولو أن دخل الإدارة 100,000 ريال فقط من إجمالي إيرادات 10 ملايين. هل نسبة 1% تتيح IFRS19 تلقائيًا؟ تحليل دون قيد.",
            "en": "Subsidiary D with qualifying parent and no public-market instruments. Large industrial activity and custody/management of broad outsiders' assets established as one primary business by facts, although management income SAR 100,000 out of 10m total revenues. Does 1% automatically permit IFRS19? Analysis without journal."
          },
          "calculation": [
            {
              "math": "100,000 ÷ 10,000,000 = 1%"
            }
          ],
          "journals": [],
          "ref": "IFRS 19:11(b)"
        }
      ],
      "takeaways": [
        {
          "ar": "صفة النشاط أهم من نسبة الإيراد وحدها.",
          "en": "Business nature more important than revenue percentage alone."
        },
        {
          "ar": "الأسماء التجارية ليست اختبارًا نهائيًا.",
          "en": "Business names not final test."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المستفيدون الواسعون من الأمانة يحتاجون إفصاحات غير مخفضة.",
          "en": "Broad fiduciary beneficiaries need full disclosures."
        },
        "trap": {
          "ar": "لا تعتبر كل دفعة مقدمة مساءلة عامة.",
          "en": "Do not treat every advance as public accountability."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "M موارد واسعة وائتمانية",
              "en": "M broad fiduciary resources"
            },
            {
              "ar": "T موارد عرضية",
              "en": "T incidental resources"
            }
          ],
          "why": {
            "ar": "M مساءلة عامة بسبب نشاط أساسي ائتماني واسع، فلا IFRS19. T لا تصبح مساءلة عامة لهذا الحفظ العرضي وحده، ويمكنها اختيار IFRS19 إذا الشروط الأخرى متحققة. الحجم ليس اختبارًا آليًا.",
            "en": "M publicly accountable due broad primary fiduciary activity; ineligible. T incidental holding alone does not create accountability, may elect if other conditions satisfied. Amount not automated test."
          }
        },
        {
          "steps": [
            {
              "ar": "نسبة إيراد النشاط",
              "en": "Activity revenue share"
            }
          ],
          "why": {
            "ar": "لا توجد عتبة إيراد في التعريف؛ حتى النشاط الأصغر إذا كان من الأنشطة الأساسية ويتضمن أصولًا بصفة ائتمانية لمجموعة واسعة يخلق مساءلة عامة. لا أهلية حسب الوقائع.",
            "en": "No revenue threshold in definition; even smaller activity if one primary business holding broad outsiders' fiduciary assets creates public accountability. Ineligible on facts."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN الصفة والغير والنشاط الأساسي/العرضي.",
        "en": "EXPLAIN capacity, outsiders and primary/incidental activity."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs19-parent-public-ifrs",
      "title": {
        "ar": "الأم المؤهلة والقوائم العامة الممتثلة",
        "en": "Qualifying parent and public IFRS consolidated statements"
      },
      "summary": {
        "ar": "يمكن أن تكون الأم المؤهلة نهائية أو أي أم وسيطة، شرط إنتاج قوائم مجمعة ممتثلة IFRS ومتاحة للاستخدام العام؛ لا يكفي تقرير إدارة داخلي.",
        "en": "Qualifying parent can be ultimate or any intermediate parent producing publicly available IFRS-compliant consolidated financial statements; internal management pack insufficient."
      },
      "rules": [
        {
          "title": {
            "ar": "الأم ليست بالضرورة المباشرة",
            "en": "Parent need not be immediate"
          },
          "detail": {
            "ar": "يكفي وجود أم نهائية أو وسيطة واحدة تستوفي الشرط حتى لو الأم المباشرة لا تنتج القوائم المطلوبة. يلزم وجود سيطرة تجعل المنشأة تابعة.",
            "en": "One qualifying ultimate/intermediate parent suffices even if immediate parent lacks required statements. Reporting entity must be controlled as subsidiary."
          },
          "ref": "IFRS 19:7(c); IFRS 10"
        },
        {
          "title": {
            "ar": "متاحة للجمهور ومجمعة",
            "en": "Public and consolidated"
          },
          "detail": {
            "ar": "يجب إنتاج القوائم المجمعة وفق IFRS وإتاحتها للاستخدام العام؛ التقرير المنفصل للأم أو حزمة داخلية أو قوائم محلية غير ممتثلة IFRS لا تحقق الشرط بمفردها.",
            "en": "Consolidated financial statements compliant with IFRS must be available for public use. Parent separate accounts, internal pack or non-IFRS local statements alone insufficient."
          },
          "ref": "IFRS 19:7(c)"
        },
        {
          "title": {
            "ar": "الإفصاح عن الأم المؤهلة",
            "en": "Qualifying parent disclosure"
          },
          "detail": {
            "ar": "تحدد هوية الأم والطرف المسيطر النهائي والأم التي تتيح قوائم IFRS العامة والتي تؤدي إلى الأهلية بحسب الإفصاحات المحددة؛ العلاقة لا تسقط لغياب معاملة.",
            "en": "Identify parent, ultimate controller and qualifying parent producing public IFRS accounts per specified disclosures; no transaction needed for relationship disclosure."
          },
          "ref": "IFRS 19:226; IFRS 19:7(c)"
        }
      ],
      "flow": [
        {
          "ar": "ارسم سلسلة السيطرة.",
          "en": "Map control chain."
        },
        {
          "ar": "تحقق من نوع القوائم لكل أم وإتاحتها.",
          "en": "Check each parent's statements and accessibility."
        },
        {
          "ar": "حدد أمًا مؤهلة ووثقها.",
          "en": "Identify/document qualifying parent."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "أم وسيطة بقوائم IFRS عامة",
            "en": "Intermediate public IFRS parent"
          },
          "treatment": {
            "ar": "مقبولة ولو النهائية/المباشرة غير مستوفية.",
            "en": "Qualifies even if ultimate/immediate does not."
          },
          "ref": "IFRS 19:7(c)"
        },
        {
          "item": {
            "ar": "تقرير IFRS داخلي",
            "en": "Internal IFRS pack"
          },
          "treatment": {
            "ar": "لا يحقق الإتاحة العامة وحده.",
            "en": "Does not meet public availability alone."
          },
          "ref": "IFRS 19:7(c)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "أم وسط السلسلة تكفي",
            "en": "Intermediate ancestor qualifies"
          },
          "prompt": {
            "ar": "S بلا مساءلة عامة؛ تسيطر عليها D بنسبة100%، وتسيطر على D شركة M بنسبة80%، وتسيطر على M شركة U بنسبة90%. D تعد قوائم منفصلة IFRS عامة فقط، M تنتج قوائم مجمعة ممتثلة IFRS عامة، U تنتج قوائم مجمعة محلية غير ممتثلة IFRS. حدد الأهلية وهوية الأم المؤهلة؛ لا قيد.",
            "en": "S no public accountability; D controls S at100%, M controls D at80%, U controls M at90%. D prepares public IFRS separate accounts only, M produces public IFRS-compliant consolidated accounts, U produces consolidated local-GAAP accounts not IFRS compliant. Identify eligibility and qualifying parent; no journal."
          },
          "calculation": [
            {
              "math": "Separate only → not qualifying"
            },
            {
              "math": "Public IFRS consolidated → qualifying"
            },
            {
              "math": "Non-IFRS consolidated → not qualifying"
            }
          ],
          "journals": [],
          "ref": "IFRS 19:7(c),226"
        }
      ],
      "takeaways": [
        {
          "ar": "إتاحة عامة شرط مستقل عن امتثال IFRS.",
          "en": "Public availability distinct from IFRS compliance."
        },
        {
          "ar": "ليست المباشرة وحدها المقصودة.",
          "en": "Not immediate parent alone."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "القوائم المجمعة العامة توفر سياق معلومات إضافيًا للمستخدم.",
          "en": "Public consolidated accounts provide context to users."
        },
        "trap": {
          "ar": "لا تخلط المجمعة والمنفصلة.",
          "en": "Do not confuse consolidated and separate accounts."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "D المباشرة",
              "en": "Immediate D"
            },
            {
              "ar": "M الوسيطة",
              "en": "Intermediate M"
            },
            {
              "ar": "U النهائية",
              "en": "Ultimate U"
            }
          ],
          "why": {
            "ar": "S تابعة مؤهلة إلى M عبر السيطرة رغم أن المباشرة أو النهائية ليست مؤهلة. وجود أم واحدة وسيطة مؤهلة يكفي. تفصح عن D وU بحسب تعريف المسيطر النهائي وعن M كالأم المؤهلة. لا قيد.",
            "en": "S is controlled subsidiary with M qualifying despite non-qualifying immediate/ultimate parents. Any qualifying intermediate sufficient. Disclose D/U as applicable parent/ultimate controller plus M as qualifying parent. No journal."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN أي أم تحقق الشرط ولماذا.",
        "en": "EXPLAIN which parent meets criterion and why."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs19-election-revocation",
      "title": {
        "ar": "الاختيار والإلغاء وفقد الأهلية",
        "en": "Election, revocation and loss of eligibility"
      },
      "summary": {
        "ar": "للتابعة المؤهلة اختيار IFRS19 وإلغاء الاختيار لاحقًا وإعادة الاختيار عند الأهلية. التغيير في الإفصاح وحده ليس انتقالًا لأول مرة إلى IFRS أو تغيير سياسة قياس IAS8.",
        "en": "Eligible subsidiary may elect, revoke later and re-elect when eligible. Disclosure-only switch is not first-time IFRS adoption or IAS8 measurement policy change."
      },
      "rules": [
        {
          "title": {
            "ar": "اختيار مرن",
            "en": "Flexible election"
          },
          "detail": {
            "ar": "يجوز انتخاب الإفصاح المخفض لأكثر من فترة، والإلغاء وإعادة الاختيار عند استيفاء الشروط. إذا لم تستوفِ الأهلية نهاية الفترة لا يجوز تطبيقه لهذه الفترة.",
            "en": "May elect more than one period, revoke and re-elect when eligible. If not eligible at reporting end cannot apply in that period."
          },
          "ref": "IFRS 19:7,13"
        },
        {
          "title": {
            "ar": "تغيير نطاق الإفصاح",
            "en": "Change in disclosure regime"
          },
          "detail": {
            "ar": "من كانت بالفعل تطبق IFRS كاملة ثم انتخبت IFRS19 أو ألغته مع استمرار IFRS لا تصبح متبنية لأول مرة ولا يطبق IAS8 لتغيير سياسة محاسبية لمجرد القرار.",
            "en": "Existing full IFRS reporter electing/revoking IFRS19 while remaining IFRS is not first-time adopter and does not apply IAS8 change-of-policy requirements solely for election/revocation."
          },
          "ref": "IFRS 19:18–19"
        },
        {
          "title": {
            "ar": "الامتثال",
            "en": "Compliance"
          },
          "detail": {
            "ar": "تذكر المنشأة المطبقة IFRS19 تطبيقه كجزء من تصريح امتثال صريح غير متحفظ لمعايير IFRS، حيث تتحقق جميع المتطلبات. إذا كانت متبنية IFRS لأول مرة أصلًا تطبق IFRS1 مع متطلبات IFRS19 ذات الصلة.",
            "en": "Entity applying IFRS19 states its use as part of explicit unreserved IFRS compliance statement where all requirements met. If genuinely first-time IFRS adopter, apply IFRS1 with relevant IFRS19 provisions."
          },
          "ref": "IFRS 19:16–18"
        }
      ],
      "flow": [
        {
          "ar": "حدد الأهلية في كل نهاية سنة.",
          "en": "Check eligibility at each year end."
        },
        {
          "ar": "حدد الانتخاب أو الإلغاء.",
          "en": "Identify election or revocation."
        },
        {
          "ar": "ميز IFRS1 الحقيقي عن تغيير الإفصاح.",
          "en": "Distinguish actual first adoption from disclosure switch."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "استمرار IFRS",
            "en": "Continuing IFRS"
          },
          "treatment": {
            "ar": "لا IFRS1 لمجرد تبديل الإفصاح.",
            "en": "No IFRS1 solely to switch disclosures."
          },
          "ref": "IFRS 19:18"
        },
        {
          "item": {
            "ar": "الانتقال من GAAP محلي غير IFRS",
            "en": "Transition from non-IFRS local GAAP"
          },
          "treatment": {
            "ar": "افحص IFRS1 أول مرة.",
            "en": "Assess IFRS1 first adoption."
          },
          "ref": "IFRS 19:17–18"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "دورة اختيار وإلغاء وإعادة اختيار",
            "en": "Election, revocation and re-election sequence"
          },
          "prompt": {
            "ar": "تابعة مؤهلة تطبق IFRS كاملة سنوات عديدة. تنتخب IFRS19 عام2027، تفقد الأهلية في نهاية2028 عند بدء عملية فعلية لإصدار أدوات دين عامة، ثم تلغى عملية الإصدار قبل نهاية2029 ويثبت عدم تداول أدوات وعدم مساءلة عامة وتظل بقية شروط الأهلية مستوفاة. ترغب في IFRS19 مجددًا. صافي ربح كل سنة المقاس IFRS 120,000 ريال قبل أي خدمات إعداد إفصاح؛ افترض عدم تغير التكاليف. حدد المسار.",
            "en": "Subsidiary eligible and full IFRS reporter for years. Elects IFRS19 in 2027; loses eligibility at end2028 on actual process of issuing public debt; issuance cancelled before end2029 and no public trading/accountability evidenced, other eligibility maintained. Wishes to re-elect. IFRS-measured profit each year SAR 120,000 before any disclosure preparation services; assume no cost change. Determine path."
          },
          "calculation": [
            {
              "math": "IFRS19 elected"
            },
            {
              "math": "Full IFRS disclosures required"
            },
            {
              "math": "IFRS19 re-election permitted"
            },
            {
              "math": "120,000 each year"
            }
          ],
          "journals": [],
          "ref": "IFRS 19:7,13–19"
        }
      ],
      "takeaways": [
        {
          "ar": "الاختيار ليس دائمًا أو ملزمًا للأبد.",
          "en": "Election not permanent."
        },
        {
          "ar": "فقد الأهلية ليس إلغاءً طوعيًا فقط.",
          "en": "Loss of eligibility is more than voluntary revocation."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المرونة تخفف العبء دون تغيير نموذج IFRS.",
          "en": "Flexibility changes disclosure burden not IFRS measurement model."
        },
        "trap": {
          "ar": "لا تكرر انتقال IFRS1 لمن يظل ممتثلًا IFRS.",
          "en": "Do not repeat IFRS1 for continuing IFRS reporter."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "2027",
              "en": "2027"
            },
            {
              "ar": "2028",
              "en": "2028"
            },
            {
              "ar": "2029",
              "en": "2029"
            },
            {
              "ar": "الربح دون تغيير من القرار",
              "en": "Profit unchanged by election"
            }
          ],
          "why": {
            "ar": "فقد الأهلية يمنع 2028، واستعادتها تتيح إعادة الاختيار 2029. لا إعادة قياس الربح أو تطبيق IFRS1/IAS8 لمجرد تغيير الإفصاح، لكن تطبق قاعدة المقارنة. أعد تصريح الامتثال المناسب لكل سنة.",
            "en": "Loss of eligibility prevents 2028 use; restored eligibility permits 2029 re-election. No profit remeasurement or IFRS1/IAS8 solely for disclosure change, but comparative rule applies. Appropriate compliance statement each year."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN المسار السنوي وسبب كل تغيير.",
        "en": "EXPLAIN period-by-period path and reason."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs19-comparative-disclosures",
      "title": {
        "ar": "المقارنات عند الانتخاب أو الإلغاء",
        "en": "Comparative disclosures on election/revocation"
      },
      "summary": {
        "ar": "قدم معلومات مقارنة للمبالغ المعروضة في الحالية وفق نظام الإفصاح المطبق في الحالية، ما لم يسمح/يطلب المعيار خلاف ذلك. قدم مقارنة وصفية إذا لازمة لفهم الحالية.",
        "en": "Provide preceding-period comparatives for current-period amounts under current disclosure regime unless standard permits/requires otherwise; provide narrative/descriptive comparatives if needed to understand current statements."
      },
      "rules": [
        {
          "title": {
            "ar": "عند الانتخاب",
            "en": "On election"
          },
          "detail": {
            "ar": "إذا انتخبت IFRS19 في الحالية لا السابقة، تقدم المقارنة لكل مبالغ الحالية إلا حيث IFRS19 أو معيار آخر يسمح أو يطلب خلافه. لا تستنسخ بالضرورة إفصاحات السنة الماضية التي لم تعد مطلوبة.",
            "en": "When electing IFRS19 in current not preceding period, comparative for all current reported amounts unless IFRS19/other IFRS permits/requires otherwise. Do not necessarily repeat prior disclosures no longer required."
          },
          "ref": "IFRS 19:14"
        },
        {
          "title": {
            "ar": "عند الإلغاء أو فقد الأهلية",
            "en": "On revocation/loss"
          },
          "detail": {
            "ar": "إذا توقفت عن IFRS19 في الحالية وتستمر IFRS، قدم معلومات السابقة لكل مبالغ الإفصاح الكامل المعروضة حاليًا إلا الاستثناء المسموح/المطلوب في معيار آخر؛ قد تحتاج بيانات لم تفصحها العام السابق.",
            "en": "If stop applying IFRS19 currently while continuing IFRS, provide preceding comparative for all amounts now reported under full IFRS unless exception in another standard. May need data not disclosed previously."
          },
          "ref": "IFRS 19:15"
        },
        {
          "title": {
            "ar": "لا إعادة قياس",
            "en": "No remeasurement"
          },
          "detail": {
            "ar": "تغيير الإفصاح لا يعيد قياس الأرقام المثبتة أو ينشئ تلقائيًا قيد إعادة عرض أرصدة. راجع الاستثناءات المحددة للمقارنة لكل إفصاح، والمعلومات الوصفية عند الحاجة.",
            "en": "Disclosure switch does not remeasure recognised amounts or automatically create ledger restatement. Assess each disclosure's comparative exceptions and narrative comparatives when needed."
          },
          "ref": "IFRS 19:14–15,18–19"
        }
      ],
      "flow": [
        {
          "ar": "حدد نظام الإفصاح في الحالية.",
          "en": "Identify current disclosure regime."
        },
        {
          "ar": "استخرج مقارنة المبالغ الحالية.",
          "en": "Retrieve comparatives for current reported amounts."
        },
        {
          "ar": "افحص الاستثناءات والمعلومات الوصفية.",
          "en": "Check exceptions and descriptive information."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إفصاح لم يعد مطلوبًا",
            "en": "Disclosure no longer required"
          },
          "treatment": {
            "ar": "لا تكرر تلقائيًا لأنه موجود سابقًا.",
            "en": "Do not automatically repeat because previously included."
          },
          "ref": "IFRS 19:14"
        },
        {
          "item": {
            "ar": "تفصيل مطلوب الآن",
            "en": "Detail now required"
          },
          "treatment": {
            "ar": "استخرج مقارنة ولو لم تظهر سابقًا.",
            "en": "Recover comparative even if not previously presented."
          },
          "ref": "IFRS 19:15"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مقارنة عند الانتخاب ثم الإلغاء",
            "en": "Comparatives on election then revocation"
          },
          "prompt": {
            "ar": "S تطبق IFRS19 لأول مرة 2027. إفصاح محدد في الحالية يتطلب مبلغ مخزون 500,000 ريال و2026 كان420,000، بلا إعفاء مقارنة. بند تفصيلي سابق آخر غير مطلوب حاليًا ولا جوهري لفهمها. في 2028 تلغي IFRS19، ويصبح إفصاح كامل محدد لمخاطر العهد واجبًا: المبلغ 2028 قدره 80,000 و2027 قدره65,000 موثق رغم أنه لم يعرض سابقًا، ولا إعفاء مقارنة. ما الأرقام؟ جميع القيود مثبتة.",
            "en": "S first elects IFRS19 in 2027. Current inventory amount disclosure requires SAR 500,000, 2026 was420,000, no comparative exemption. Another prior detail now not required or material to understanding current statements. In 2028 revokes IFRS19 and a specified full-disclosure covenant risk amount required: 2028 SAR80,000 and 2027 documented65,000 though previously omitted, no comparative exemption. What to present? All ledger entries already recorded."
          },
          "calculation": [
            {
              "math": "500,000 current / 420,000 comparative"
            },
            {
              "math": "80,000 current / 65,000 comparative"
            }
          ],
          "journals": [],
          "ref": "IFRS 19:14–15"
        }
      ],
      "takeaways": [
        {
          "ar": "التفصيل المقارن يتبع نظام الحالية.",
          "en": "Comparative detail follows current regime."
        },
        {
          "ar": "احتفظ ببيانات الإفصاح لتوقع فقد الأهلية.",
          "en": "Maintain disclosure data for potential loss of eligibility."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المقارنة تبقي الإفصاح مفيدًا عبر التحولات.",
          "en": "Comparatives maintain usefulness through switches."
        },
        "trap": {
          "ar": "لا تفترض أن الحذف السابق يعفي المقارنة الجديدة.",
          "en": "Do not assume prior omission excuses current comparatives."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "مقارنة 2027",
              "en": "2027 presentation"
            },
            {
              "ar": "مقارنة 2028",
              "en": "2028 presentation"
            }
          ],
          "why": {
            "ar": "انتخاب 2027 يتبع الإفصاح الحالي ومقارنة 420,000 ولا يكرر تلقائيًا البند غير المطلوب. إلغاء 2028 يسترجع الرقم65,000 للمقارنة رغم عدم نشره سابقًا. لا قيد ولا إعادة قياس؛ افترض أن الاستثناءات غير منطبقة حسب السؤال.",
            "en": "2027 election follows current disclosures plus 420,000 comparative, not automatically previous obsolete detail. 2028 revocation retrieves 65,000 comparative although not previously published. No journal or remeasurement; exemptions assumed inapplicable."
          }
        }
      ],
      "exam": {
        "ar": "SHOW المبالغ الحالية والمقارنة بكل فترة.",
        "en": "SHOW current/comparative amounts for each period."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs19-underlying-accounting",
      "title": {
        "ar": "ثبات الاعتراف والقياس والعرض",
        "en": "Recognition, measurement and presentation unchanged"
      },
      "summary": {
        "ar": "الاختيار لا يغير ما يجب الاعتراف به أو قياسه أو عرضه في القوائم الأساسية؛ القيود من المعايير المختصة. IFRS19 يخفض فقط الإفصاحات المحددة.",
        "en": "Election does not change required recognition, measurement or presentation in primary statements; journals arise from underlying standards. IFRS19 reduces specified disclosures only."
      },
      "rules": [
        {
          "title": {
            "ar": "IAS 16 وIAS 36",
            "en": "PPE and impairment"
          },
          "detail": {
            "ar": "طبق تكلفة الأصل وإهلاكه وانخفاضه وفق المعايير نفسها. اختلاف الإفصاح لا يبرر تخفيض مصروف أو رفع أصل.",
            "en": "Use same PPE cost, depreciation and impairment standards. Reduced disclosures do not justify lower expense or higher asset."
          },
          "ref": "IFRS 19:1–6; IAS 16; IAS 36"
        },
        {
          "title": {
            "ar": "IFRS 9 وIFRS 15",
            "en": "Financial instruments and revenue"
          },
          "detail": {
            "ar": "تصنيف وقياس الأدوات وخسائر الائتمان والإيرادات وفق IFRS9/15؛ انتقل بعدها لمتطلبات الإفصاح IFRS19 ذات الصلة. لا تستبدل نموذج القياس بمعيار SMEs.",
            "en": "Financial instrument classification/measurement, expected credit losses and revenue under IFRS9/15; then apply relevant IFRS19 disclosure requirements. Do not substitute SME measurement model."
          },
          "ref": "IFRS 19:1–6; IFRS 9; IFRS 15"
        },
        {
          "title": {
            "ar": "IFRS 18",
            "en": "Primary statements"
          },
          "detail": {
            "ar": "عند تطبيق IFRS18، تظل متطلبات عرض القوائم الأساسية واجبة، مع الإفصاحات المعدلة حسب IFRS19 وتحديثاته. لا تساوي متطلبات عرض بتفاصيل إيضاحات يمكن تخفيضها.",
            "en": "When IFRS18 applies, primary statement presentation remains required; notes adjusted per IFRS19 and amendments. Do not equate presentation requirements with reducible note details."
          },
          "ref": "IFRS 19:3–6; IFRS 18; Aug 2025 amendments"
        }
      ],
      "flow": [
        {
          "ar": "حدد المعيار المختص بالمعاملة.",
          "en": "Identify underlying transaction standard."
        },
        {
          "ar": "احسب القيمة وسجل القيد نفسه.",
          "en": "Compute amount and post same journal."
        },
        {
          "ar": "طبق الإفصاح المناسب فقط.",
          "en": "Apply appropriate disclosure regime separately."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إهلاك",
            "en": "Depreciation"
          },
          "treatment": {
            "ar": "نفس IAS16.",
            "en": "Same IAS16 measurement."
          },
          "ref": "IAS 16:43–62"
        },
        {
          "item": {
            "ar": "خسائر ECL",
            "en": "ECL"
          },
          "treatment": {
            "ar": "نفس IFRS9.",
            "en": "Same IFRS9 measurement."
          },
          "ref": "IFRS 9:5.5"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إهلاك لدى تابعة تختار IFRS19",
            "en": "Depreciation under IFRS19 election"
          },
          "prompt": {
            "ar": "تابعة مؤهلة تبدأ IFRS19. اشترت في 1 يناير آلة جاهزة نقدًا 240,000 ريال، عمر 6 سنوات خطي وقيمة متبقية صفر، لا انخفاض. المدير يقترح إلغاء الإهلاك مقابل تخفيض الإفصاح. سجل شراء وإهلاك سنة وفق IAS16.",
            "en": "Eligible subsidiary elects IFRS19. On 1 Jan buys ready machine cash SAR240,000, six-year straight-line, nil residual, no impairment. Manager proposes eliminating depreciation in exchange for reduced disclosure. Journal purchase and annual depreciation under IAS16."
          },
          "calculation": [
            {
              "math": "240,000"
            },
            {
              "math": "240,000 ÷ 6 = 40,000"
            },
            {
              "math": "240,000 − 40,000 = 200,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "معدات",
                "en": "Equipment"
              },
              "debit": 240000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 240000
            },
            {
              "account": {
                "ar": "مصروف إهلاك",
                "en": "Depreciation expense"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع إهلاك",
                "en": "Accumulated depreciation"
              },
              "debit": 0,
              "credit": 40000
            }
          ],
          "ref": "IFRS 19:1–6; IAS 16:15,50"
        },
        {
          "title": {
            "ar": "مبيعات وخسارة ائتمانية لدى تابعة مؤهلة",
            "en": "Revenue and ECL at eligible subsidiary"
          },
          "prompt": {
            "ar": "تابعة تطبق IFRS19 باعت بضاعة إلى طرف غير مرتبط على الائتمان 150,000 ريال (السيطرة انتقلت، IFRS15 متحقق، لا تمويل)، تكلفتها90,000. الذمم غير محصلة، ومخصص خسائر ائتمانية متوقعة مطلوب IFRS9 قدره4,000 من الصفر. سجل القيود؛ لا أثر ضريبي.",
            "en": "Subsidiary applies IFRS19, sells inventory on credit to unrelated party SAR150,000 (control transferred, IFRS15 criteria met, no financing), cost90,000. Receivable uncollected, IFRS9 ECL allowance required4,000 from nil. Journal entries, ignore tax."
          },
          "calculation": [
            {
              "math": "150,000 − 90,000 = 60,000 gross profit"
            },
            {
              "math": "150,000 − 4,000 = 146,000"
            },
            {
              "math": "60,000 − 4,000 = 56,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "ذمم مدينة",
                "en": "Receivables"
              },
              "debit": 150000,
              "credit": 0
            },
            {
              "account": {
                "ar": "الإيراد",
                "en": "Revenue"
              },
              "debit": 0,
              "credit": 150000
            },
            {
              "account": {
                "ar": "تكلفة مبيعات",
                "en": "Cost of sales"
              },
              "debit": 90000,
              "credit": 0
            },
            {
              "account": {
                "ar": "المخزون",
                "en": "Inventory"
              },
              "debit": 0,
              "credit": 90000
            },
            {
              "account": {
                "ar": "خسارة ECL",
                "en": "ECL expense"
              },
              "debit": 4000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص ذمم",
                "en": "Receivable allowance"
              },
              "debit": 0,
              "credit": 4000
            }
          ],
          "ref": "IFRS 19:1–6; IFRS 15:31; IFRS 9:5.5; IAS 2:34"
        }
      ],
      "takeaways": [
        {
          "ar": "القياس لا يتغير باختصار الإيضاحات.",
          "en": "Measurement not changed by shorter notes."
        },
        {
          "ar": "العرض الأساسي منفصل عن إفصاحات الإيضاحات المخفضة.",
          "en": "Primary presentation distinct from reduced note disclosure."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "قاعدة واحدة للاعتراف والقياس تسهل التقارير للمجموعة.",
          "en": "Same recognition/measurement facilitates group reporting."
        },
        "trap": {
          "ar": "لا تستخدم معيار SMEs بدل IFRS19.",
          "en": "Do not substitute SMEs for IFRS19."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "تكلفة الأصل",
              "en": "Asset cost"
            },
            {
              "ar": "إهلاك السنة",
              "en": "Annual depreciation"
            },
            {
              "ar": "القيمة الختامية",
              "en": "Closing carrying"
            }
          ],
          "why": {
            "ar": "IFRS19 لا يلغي إهلاك IAS16. نفس الأصل200,000 والمصروف40,000 في النظام الكامل أو المخفض. القيود IAS16؛ تفاصيل الإيضاح وفق IFRS19 عند انطباقه.",
            "en": "IFRS19 does not remove IAS16 depreciation. Same asset200,000 and expense40,000 under full or reduced regime. Journals IAS16; note details IFRS19 where applicable."
          }
        },
        {
          "steps": [
            {
              "ar": "إيراد وتكلفة",
              "en": "Revenue and cost"
            },
            {
              "ar": "صافي الذمة",
              "en": "Net receivable"
            },
            {
              "ar": "الأثر على الربح",
              "en": "Profit effect"
            }
          ],
          "why": {
            "ar": "الإيراد IFRS15 والتكلفة IAS2 وECL IFRS9 لا تتغير باختيار IFRS19. صافي الربح56,000 والذمم146,000، والإفصاح فقط يتبع المتطلبات المخفضة المناسبة.",
            "en": "IFRS15 revenue, IAS2 cost and IFRS9 ECL unchanged by IFRS19. Profit56,000 and receivable146,000; only applicable disclosures reduced."
          }
        }
      ],
      "exam": {
        "ar": "SHOW قيد المعيار الأساسي وEXPLAIN فرق الإفصاح.",
        "en": "SHOW underlying journal and EXPLAIN disclosure distinction."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs19-disclosure-boundaries",
      "title": {
        "ar": "حدود التخفيض والإفصاحات الإضافية",
        "en": "Disclosure boundaries and additional information"
      },
      "summary": {
        "ar": "استبدل فقط المتطلبات المحددة في IFRS19، وطبق ما يبقى من متطلبات المعايير الأخرى. عند عدم كفاية الإفصاح لفهم القوائم، قدم معلومات إضافية لتحقيق العرض العادل.",
        "en": "Substitute only specified IFRS19 requirements and apply other disclosure requirements that remain applicable. Where disclosures insufficient for understanding financial statements, provide additional information for fair presentation."
      },
      "rules": [
        {
          "title": {
            "ar": "الإفصاحات الباقية",
            "en": "Retained disclosures"
          },
          "detail": {
            "ar": "IFRS19 يحدد متطلبات إفصاح من المعايير الأخرى تظل منطبقة ويشير إليها تحت عناوينها. إذا طبقت المنشأة IFRS8 أو IFRS17 أو IAS33 تطبق جميع متطلبات الإفصاح في تلك المعايير وفق القاعدة الخاصة؛ لا يلغي الإفصاح المخفض النطاق الأساسي لكل معيار.",
            "en": "IFRS19 specifies other IFRS disclosure requirements that remain applicable under relevant headings. Where entity applies IFRS8, IFRS17 or IAS33 it applies all disclosure requirements of those standards under specific rule; reduction does not override underlying standard scope."
          },
          "ref": "IFRS 19:3"
        },
        {
          "title": {
            "ar": "العرض العادل والإضافي",
            "en": "Fair presentation/additional disclosures"
          },
          "detail": {
            "ar": "قيّم إذا كان مجرد الامتثال لمتطلبات IFRS19 يكفي لفهم تأثير المعاملات والأحداث والظروف على المركز والأداء والتدفقات النقدية؛ قدم إفصاحات إضافية عند عدم الكفاية. الأهمية النسبية تظل منطبقة.",
            "en": "Assess whether IFRS19 compliance sufficient to understand effects of transactions, events and conditions on financial position, performance, cash flows; provide additional disclosures where insufficient. Materiality still applies."
          },
          "ref": "IFRS 19:4–6; IAS 8"
        },
        {
          "title": {
            "ar": "التحديث وتتبّع المتطلبات",
            "en": "Updates and tracing requirements"
          },
          "detail": {
            "ar": "استخدم نسخة IFRS19 المعدلة عند النفاذ مع تتبع المتطلبات الخاصة بكل معيار؛ أكملت تعديلات أغسطس2025 العمل بشأن متطلبات صدرت فبراير2021–مايو2024. لا تعامل مقترحًا غير صادر كقاعدة واجبة، ولا تفترض أن كل الإفصاحات اختفت.",
            "en": "Use amended IFRS19 version when effective, trace standard-specific requirements; August2025 amendments completed catch-up for Feb2021–May2024 issued material. Do not treat unissued proposals as binding or assume all disclosures gone."
          },
          "ref": "IFRS 19 amendments Aug2025; IFRS Foundation disclosure tracker"
        }
      ],
      "flow": [
        {
          "ar": "حدد متطلبات الإفصاح المخفضة والباقية.",
          "en": "Identify reduced and retained requirements."
        },
        {
          "ar": "راجع الأهمية وفهم المستخدم للمخاطر.",
          "en": "Review materiality and users' understanding of risks."
        },
        {
          "ar": "أضف المعلومات اللازمة ولا تغير القياس.",
          "en": "Provide necessary additional information without remeasurement."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إفصاح باقٍ بحسب IFRS19",
            "en": "Retained requirement"
          },
          "treatment": {
            "ar": "يطبق حيث منطبق.",
            "en": "Apply where applicable."
          },
          "ref": "IFRS 19:3"
        },
        {
          "item": {
            "ar": "إفصاحات غير كافية",
            "en": "Insufficient note information"
          },
          "treatment": {
            "ar": "أضف ما يلزم للعرض العادل.",
            "en": "Provide additional disclosures needed for fair presentation."
          },
          "ref": "IFRS 19:4–6"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إفصاح إضافي عند خطر تمويل جوهري",
            "en": "Additional information for material financing risk"
          },
          "prompt": {
            "ar": "تابعة مؤهلة اختارت IFRS19. دين بنكي خاص صحيح القياس 800,000 ريال مستحق خلال سنة؛ نقد متاح 150,000 وتدفقات داخلة متوقعة موثوقة 500,000، وبقية التدفقات الخارجة المفترضة صفر في التحليل المبسط. افترض أن تطبيق الحد الأدنى للإفصاح وحده لا يوضح أثر مخاطر السيولة الجوهري على المستخدمين، وأن المنشأة تطبق IAS33 اختيارًا بعد تحقق الأحكام ذات الصلة. حدد المطلوب دون قيد جديد أو افتراض قرض مستقبلي.",
            "en": "Eligible subsidiary elects IFRS19. Correctly measured private bank debt SAR800,000 due within year; available cash150,000 and reliably forecast inflows500,000, other outflows nil for simplified analysis. Assume minimum disclosure alone fails to explain material liquidity risk to users, and entity voluntarily applies IAS33 consistently with relevant requirements. Identify required approach without new journal or assumed future loan."
          },
          "calculation": [
            {
              "math": "150,000 + 500,000 = 650,000"
            },
            {
              "math": "800,000 − 650,000 = 150,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 19:3–6; IAS 8; IAS 33"
        }
      ],
      "takeaways": [
        {
          "ar": "التخفيض ليس مبررًا لإخفاء خطر جوهري.",
          "en": "Reduction no justification to obscure material risk."
        },
        {
          "ar": "الرجوع للنص المحدد يمنع إسقاط الإفصاحات الباقية.",
          "en": "Trace specific standard to avoid omitting retained disclosures."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الهدف معلومات مناسبة وليس أقصر ملاحظات ممكنة.",
          "en": "Objective suitable information, not shortest possible notes."
        },
        "trap": {
          "ar": "لا تعتبر جميع الإفصاحات مستبدلة تلقائيًا.",
          "en": "Do not assume all disclosures automatically replaced."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "موارد متوقعة",
              "en": "Forecast available resources"
            },
            {
              "ar": "فجوة السيولة",
              "en": "Liquidity shortfall"
            }
          ],
          "why": {
            "ar": "الإفصاح المخفض ليس سقفًا؛ قدم معلومات إضافية لفهم فجوة السيولة150,000 وخطط الإدارة والافتراضات عند اللزوم، وراجع الاستمرارية وفق IAS8. عند تطبيق IAS33 تطبق جميع إفصاحاته المحددة؛ القياس القائم800,000 لا يتغير من الملاحظة ولا تسجل تمويلًا غير حاصل.",
            "en": "Reduced disclosure not ceiling; provide additional information explaining 150,000 shortfall, management plans/assumptions as applicable, assess going concern under IAS8. If applying IAS33 use all its specified disclosures; existing 800,000 measurement unchanged by note, no unrealised funding entry."
          }
        }
      ],
      "exam": {
        "ar": "SHOW أثر المعلومة وEXPLAIN سبب الإفصاح الإضافي.",
        "en": "SHOW information effect and EXPLAIN additional disclosure rationale."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
