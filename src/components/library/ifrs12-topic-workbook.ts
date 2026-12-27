import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IFRS 12 disclosure worksheets; primary IFRS12, IFRS10/11, IAS28 and ACCA DipIFR D4 Dec 2026–Jun 2027. All recognised amounts assumed posted; no disclosure-only journal. No mock/past paper data. */
export const ifrs12Topics = [
  {
    "sheet": {
      "id": "ifrs12-scope-judgements",
      "title": {
        "ar": "النطاق والأحكام الجوهرية",
        "en": "Scope and significant judgements"
      },
      "summary": {
        "ar": "IFRS 12 معيار إفصاح عن طبيعة المصالح ومخاطرها وأثرها المالي؛ لا يستبدل قواعد الاعتراف والقياس.",
        "en": "IFRS 12 discloses the nature, risks and financial effects of interests; it does not replace recognition and measurement rules."
      },
      "rules": [
        {
          "title": {
            "ar": "هدف ومجال الإفصاح",
            "en": "Objective and scope"
          },
          "detail": {
            "ar": "يشمل المصالح في الشركات التابعة والزميلة والترتيبات المشتركة والكيانات المهيكلة غير الموحدة، مع استثناءات نطاق محددة؛ افصل فئات المصالح عند التجميع ولا تطمس المعلومات الجوهرية.",
            "en": "Covers subsidiaries, associates, joint arrangements and unconsolidated structured entities, subject to scope exceptions; distinguish categories when aggregating and do not obscure material information."
          },
          "ref": "IFRS 12:1–6, B2–B6"
        },
        {
          "title": {
            "ar": "أحكام العلاقة",
            "en": "Relationship judgements"
          },
          "detail": {
            "ar": "افصح عن الأحكام والافتراضات الجوهرية وتغيراتها بشأن السيطرة، السيطرة المشتركة، التأثير الهام، ونوع ترتيب مشترك مهيكل بوسيط منفصل.",
            "en": "Disclose significant judgements/assumptions and changes about control, joint control, significant influence and type of joint arrangement structured through a separate vehicle."
          },
          "ref": "IFRS 12:7–9"
        },
        {
          "title": {
            "ar": "النتائج غير البديهية",
            "en": "Non-obvious conclusions"
          },
          "detail": {
            "ar": "اشرح الحالات التي تختلف فيها النتيجة عن قرينة نسبة الأصوات، ومنها السيطرة دون أغلبية أو عدم السيطرة مع الأغلبية، ومبدأ الأصيل والوكيل، والتأثير الهام فوق/تحت 20%.",
            "en": "Explain outcomes differing from voting-power presumptions: control without majority, no control with majority, principal/agent, significant influence above/below 20%."
          },
          "ref": "IFRS 12:9; IFRS 10; IAS 28"
        }
      ],
      "flow": [
        {
          "ar": "حدد نوع المصلحة والمعيار الذي حدد التصنيف.",
          "en": "Identify interest and standard determining classification."
        },
        {
          "ar": "حدد الحكم الجوهري والافتراض والأدلة المناقضة للقرينة.",
          "en": "Identify significant judgement, assumption and contrary presumption evidence."
        },
        {
          "ar": "افصح عن أسباب النتيجة والتغيرات دون تغيير القياس.",
          "en": "Disclose reasons and changes without changing measurement."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "سيطرة دون أغلبية",
            "en": "Control without majority"
          },
          "treatment": {
            "ar": "اشرح السلطة والعوائد والقدرة على التأثير.",
            "en": "Explain power, returns and linkage."
          },
          "ref": "IFRS 12:9"
        },
        {
          "item": {
            "ar": "تأثير هام أقل من 20%",
            "en": "Influence below 20%"
          },
          "treatment": {
            "ar": "اشرح الدليل النوعي الذي يدحض القرينة.",
            "en": "Describe qualitative evidence rebutting presumption."
          },
          "ref": "IFRS 12:9"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تأثير وسيطرة رغم نسب غير معتادة",
            "en": "Influence and control despite unusual percentages"
          },
          "prompt": {
            "ar": "شركة تملك 45,000 من 100,000 صوت في منشأة أ؛ الباقي موزع جدًا، وحقوقها الحالية تمنحها فعليًا توجيه الأنشطة ذات الصلة منفردة، تتعرض للعوائد المتغيرة وتستطيع التأثير فيها. وتملك 15,000 من 100,000 صوت في ب مع مشاركة ثابتة ومؤثرة في السياسة دون سيطرة أو سيطرة مشتركة. المعالجات المحاسبية أُثبتت؛ اكتب إفصاح الحكم وحدد نسب الأصوات، بلا قيود.",
            "en": "Investor owns 45,000 of 100,000 votes in A; remaining holdings highly dispersed, current rights give unilateral practical power over relevant activities, variable returns and ability to affect them. It owns 15,000 of 100,000 votes in B with demonstrated material policy participation, without control/joint control. Accounting already recorded. Draft judgement disclosures and voting percentages, no journal."
          },
          "calculation": [
            {
              "math": "45,000 ÷ 100,000 = 45%"
            },
            {
              "math": "15,000 ÷ 100,000 = 15%"
            }
          ],
          "journals": [],
          "ref": "IFRS 12:7–9; IFRS 10:7; IAS 28:5–6"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد نوع المصلحة والمعيار الذي حدد التصنيف.",
          "en": "Identify interest and standard determining classification."
        },
        {
          "ar": "افصح عن أسباب النتيجة والتغيرات دون تغيير القياس.",
          "en": "Disclose reasons and changes without changing measurement."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "IFRS 12 معيار إفصاح عن طبيعة المصالح ومخاطرها وأثرها المالي؛ لا يستبدل قواعد الاعتراف والقياس.",
          "en": "IFRS 12 discloses the nature, risks and financial effects of interests; it does not replace recognition and measurement rules."
        },
        "trap": {
          "ar": "لا تجعل نسبة الأصوات هي الإفصاح الوحيد.",
          "en": "Do not disclose voting percentage alone."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "أ",
              "en": "A"
            },
            {
              "ar": "ب",
              "en": "B"
            }
          ],
          "why": {
            "ar": "أ: إفصاح السيطرة رغم 45% مع أساس السلطة الفعلية والعوائد والربط. ب: إفصاح التأثير الهام رغم 15% ودليل المشاركة. لا يقرر IFRS12 التصنيف بنفسه؛ الإفصاح يفسر الحكم تحت IFRS10/IAS28.",
            "en": "A: disclose control despite 45%, explaining practical power, returns and linkage. B: disclose influence despite 15% and policy participation evidence. IFRS12 does not determine classification; disclosure explains IFRS10/IAS28 judgement."
          }
        }
      ],
      "exam": {
        "ar": "اكتب مقتطف الإفصاح المطلوب مع المبالغ الصحيحة والأساس الذي أُعدت عليه؛ لا تخترع قيدًا لمجرد الإفصاح.",
        "en": "Draft the required note extract with the correct amounts and preparation basis; do not invent a journal merely for disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs12-group-nci",
      "title": {
        "ar": "تكوين المجموعة وحقوق غير المسيطرين",
        "en": "Group composition and non-controlling interests"
      },
      "summary": {
        "ar": "تمكن الإفصاحات المستخدم من فهم تكوين المجموعة ومصلحة غير المسيطرين في الأنشطة والتدفقات.",
        "en": "Disclosures let users understand group composition and NCI participation in activities and cash flows."
      },
      "rules": [
        {
          "title": {
            "ar": "مصلحة غير مسيطرة جوهرية",
            "en": "Material NCI"
          },
          "detail": {
            "ar": "لكل تابعة ذات NCI جوهرية للمنشأة المعدة للتقرير: الاسم، مكان العمل الرئيسي والتأسيس إن اختلف، نسب الملكية وحقوق التصويت إن اختلفت، الربح المنسوب، NCI المتراكم ومعلومات مالية ملخصة.",
            "en": "For each subsidiary with material NCI to reporting entity: name, principal place of business/incorporation if different, ownership and voting percentages if different, attributable P/L, accumulated NCI and summarised financial information."
          },
          "ref": "IFRS 12:10–12"
        },
        {
          "title": {
            "ar": "أساس المعلومات المالية",
            "en": "Basis of summary"
          },
          "detail": {
            "ar": "الملخص عن التابعة يتضمن الأصول والالتزامات والربح أو الخسارة والتدفقات ومعلومات تساعد على فهم مصلحة NCI، ومنها توزيعات NCI. المبالغ الملخصة قبل إلغاءات داخل المجموعة بين التابعة وبقية المجموعة؛ الربح المنسوب وNCI المتراكم من القوائم الموحدة بعد التسويات اللازمة. استخدم أساس القيم المعترف بها عند الاستحواذ والتعديلات ذات الصلة قبل الإلغاءات مع بقية المجموعة.",
            "en": "Subsidiary summary includes assets, liabilities, P/L and cash flows relevant to NCI, and NCI dividends. Summary amounts before intragroup eliminations between subsidiary and rest of group; attributable P/L and accumulated NCI from consolidated statements after relevant adjustments. Use the acquisition-date recognised-value basis and related adjustments before eliminations with the rest of the group."
          },
          "ref": "IFRS 12:12(e)–(g), B10–B11"
        },
        {
          "title": {
            "ar": "عدم طمس المعلومات",
            "en": "Disaggregation"
          },
          "detail": {
            "ar": "تعرض المعلومات بما يحقق الهدف لكل تابعة ذات NCI جوهرية؛ قد يكون أساس المجموعة الفرعية مناسبًا حسب الوقائع، مع بيان أساس العرض دون طمس المخاطر المختلفة.",
            "en": "Present information meeting objective for each material-NCI subsidiary; subgroup basis may be appropriate depending on facts, explaining basis without obscuring differing risks."
          },
          "ref": "IFRS 12:4, B2–B6; IFRIC Jan 2015"
        }
      ],
      "flow": [
        {
          "ar": "حدد التوابع ذات NCI الجوهرية للمنشأة المعدة للتقرير.",
          "en": "Identify subsidiaries with NCI material to reporting entity."
        },
        {
          "ar": "افصل أساس الملخص قبل إلغاءات بقية المجموعة عن NCI بعد التسويات.",
          "en": "Distinguish summary before wider group eliminations from NCI after adjustments."
        },
        {
          "ar": "اعرض المبالغ والتوزيعات ومعلومات العلاقة والتدفقات.",
          "en": "Present amounts, dividends, relationship information and cash flows."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الملخص B10–B11",
            "en": "B10–B11 summary"
          },
          "treatment": {
            "ar": "قبل إلغاءات المعاملات مع بقية المجموعة.",
            "en": "Before eliminations with rest of group."
          },
          "ref": "IFRS 12:B11"
        },
        {
          "item": {
            "ar": "ربح NCI المنسوب والمتراكم",
            "en": "NCI attributable profit and accumulated balance"
          },
          "treatment": {
            "ar": "من القوائم الموحدة بعد التسويات اللازمة.",
            "en": "From consolidated financial statements after adjustments."
          },
          "ref": "IFRS 12:12(e)–(f)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ملخص تابعة قبل الإلغاء",
            "en": "Subsidiary summary before elimination"
          },
          "prompt": {
            "ar": "تابعة ذات NCI جوهرية 25%. المبالغ التالية تتضمن بالفعل تعديلات أساس القيم المعترف بها عند الاستحواذ، قبل الإلغاءات مع بقية المجموعة. أصول متداولة 200,000 ريال (تشمل ذمة داخلية 20,000)، غير متداولة 400,000، التزامات متداولة 100,000 وغير متداولة 150,000. الإيراد 500,000 يتضمن بيعًا داخليًا 50,000؛ الربح قبل إلغاء الربح غير المحقق 80,000، وOCI 10,000. الانخفاض المطلوب في ربح التابعة عند التجميع 12,000 بسبب ربح مخزون داخلي غير محقق، لا أثر ضريبي. توزيعات إجمالية 24,000. NCI متراكم بعد التسويات 84,500 مثبت بالفعل. التدفقات تشغيل 65,000 واستثمار −30,000 وتمويل −15,000. أعِد ورقة الإفصاح دون قيد.",
            "en": "Subsidiary has material 25% NCI. Amounts below already include acquisition-basis adjustments, before eliminations with rest of group. Current assets SAR 200,000 including intercompany receivable 20,000, non-current assets 400,000; current liabilities 100,000 and non-current 150,000. Revenue 500,000 includes intercompany sale 50,000; profit before unrealised-profit elimination 80,000; OCI 10,000. Consolidation reduction in subsidiary profit 12,000 for unrealised inventory profit, no tax. Total dividends 24,000. Accumulated NCI after adjustments of 84,500 already recorded. Cash flows operating 65,000, investing −30,000, financing −15,000. Prepare disclosure worksheet, no journal."
          },
          "calculation": [
            {
              "math": "200,000 + 400,000 − 100,000 − 150,000 = 350,000"
            },
            {
              "math": "500,000 (before elimination)"
            },
            {
              "math": "80,000 + 10,000 = 90,000"
            },
            {
              "math": "(80,000 − 12,000) × 25% = 17,000"
            },
            {
              "math": "24,000 × 25% = 6,000"
            },
            {
              "math": "65,000 − 30,000 − 15,000 = 20,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 12:12, B10–B11"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد التوابع ذات NCI الجوهرية للمنشأة المعدة للتقرير.",
          "en": "Identify subsidiaries with NCI material to reporting entity."
        },
        {
          "ar": "اعرض المبالغ والتوزيعات ومعلومات العلاقة والتدفقات.",
          "en": "Present amounts, dividends, relationship information and cash flows."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تمكن الإفصاحات المستخدم من فهم تكوين المجموعة ومصلحة غير المسيطرين في الأنشطة والتدفقات.",
          "en": "Disclosures let users understand group composition and NCI participation in activities and cash flows."
        },
        "trap": {
          "ar": "لا تضرب كل بيانات الملخص في نسبة NCI أو تخصم منها المعاملات الداخلية.",
          "en": "Do not multiply all summary figures by NCI percentage or eliminate intragroup items from them."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي أصول الملخص قبل الإلغاء",
              "en": "Pre-elimination summary net assets"
            },
            {
              "ar": "الإيراد الملخص",
              "en": "Summary revenue"
            },
            {
              "ar": "الربح الملخص والإجمالي الشامل",
              "en": "Summary profit and TCI"
            },
            {
              "ar": "الربح المنسوب لـNCI بعد التسوية",
              "en": "Attributable consolidated profit"
            },
            {
              "ar": "توزيعات NCI",
              "en": "NCI dividends"
            },
            {
              "ar": "صافي تغير النقد في الملخص",
              "en": "Net summary cash movement"
            }
          ],
          "why": {
            "ar": "اعرض الملخص كاملًا قبل الإلغاء: الأصول والالتزامات كما أعطيت، الإيراد 500,000 دون طرح 50,000، الربح 80,000 وOCI 10,000 وTCI 90,000، التدفقات حسب نوعها. IFRS12:12(e),(f) يعرض الربح المنسوب 17,000 وNCI المتراكم 84,500 بعد التسويات، لا 25% من صافي الأصول الملخصة تلقائيًا؛ توزيعات 6,000. أفصح أيضًا عن الاسم والموقع ونسب الملكية والتصويت. لا قيد؛ الأرصدة مثبتة.",
            "en": "Full summary before eliminations: given assets/liabilities, revenue 500,000 not less 50,000, profit 80,000/OCI 10,000/TCI 90,000, cash flows by type. IFRS12:12(e),(f) attributable profit 17,000 and accumulated NCI 84,500 after adjustments, not mechanically 25% of summary net assets; dividends 6,000. Also disclose name/location and ownership/voting percentages. No journal; figures recognised."
          }
        }
      ],
      "exam": {
        "ar": "اكتب مقتطف الإفصاح المطلوب مع المبالغ الصحيحة والأساس الذي أُعدت عليه؛ لا تخترع قيدًا لمجرد الإفصاح.",
        "en": "Draft the required note extract with the correct amounts and preparation basis; do not invent a journal merely for disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs12-restrictions-support",
      "title": {
        "ar": "القيود والمخاطر والدعم",
        "en": "Restrictions, risks and support"
      },
      "summary": {
        "ar": "افصح عن القيود الجوهرية على الوصول لأصول المجموعة وتسوية التزاماتها، والتعرض لمخاطر الكيانات المهيكلة الموحدة والدعم.",
        "en": "Disclose significant restrictions on access to group assets and settlement of liabilities, consolidated structured-entity risks and support."
      },
      "rules": [
        {
          "title": {
            "ar": "قيود مهمة",
            "en": "Significant restrictions"
          },
          "detail": {
            "ar": "اشرح القيود القانونية والتعاقدية والتنظيمية على نقل النقد أو الأصول، سداد القروض أو تحويل التوزيعات؛ حقوق الحماية لـNCI إذا تقيد قدرة المجموعة، والقيم الدفترية للأصول والالتزامات التي تنطبق عليها القيود.",
            "en": "Explain statutory/contractual/regulatory restrictions on transferring assets/cash, settling loans or distributions; NCI protective rights restricting group ability, and carrying amounts of affected assets/liabilities."
          },
          "ref": "IFRS 12:13"
        },
        {
          "title": {
            "ar": "ترتيبات الدعم",
            "en": "Support arrangements"
          },
          "detail": {
            "ar": "اشرح شروط الترتيبات التي قد تلزم الأم أو التابعة بدعم كيان مهيكل موحد، والأحداث التي قد تعرض المنشأة لخسارة. إن قدم دعم بلا التزام تعاقدي، افصح عن نوعه ومبلغه وأسبابه، وعن النية الحالية لتقديم دعم عند الاقتضاء.",
            "en": "Explain contractual arrangements requiring support to consolidated structured entities and triggers exposing loss. If support given without contractual obligation, disclose type, amount and reasons; disclose current intentions to support as applicable."
          },
          "ref": "IFRS 12:14–17"
        },
        {
          "title": {
            "ar": "لا خلط بين الأرصدة والالتزامات المحتملة",
            "en": "Do not confuse balances with potential exposure"
          },
          "detail": {
            "ar": "قد تكون الأصول المقيدة موجودة فعليًا؛ القيد ليس إزالة للأصل. الإفصاح عن دعم مستقبلي لا يستلزم وحده الاعتراف بالتزام؛ استخدم المعيار المختص للقياس.",
            "en": "Restricted assets still exist; restriction does not derecognise them. Disclosure of prospective support alone does not establish liability; apply relevant recognition standard."
          },
          "ref": "IFRS 12:13–17"
        }
      ],
      "flow": [
        {
          "ar": "حدد القيود القانونية والتعاقدية وحقوق الحماية.",
          "en": "Identify legal, contractual and protective-right restrictions."
        },
        {
          "ar": "حدد القيم الدفترية ذات العلاقة ومدى القيد.",
          "en": "Identify related carrying amounts and extent of restriction."
        },
        {
          "ar": "افصل الدعم الطوعي عن التعاقدي والنيات.",
          "en": "Separate voluntary support from contractual commitments and intentions."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "قيد تحويل نقد",
            "en": "Cash transfer restriction"
          },
          "treatment": {
            "ar": "افصح عن الطبيعة والقيمة المقيدة.",
            "en": "Disclose nature and amount affected."
          },
          "ref": "IFRS 12:13"
        },
        {
          "item": {
            "ar": "دعم طوعي",
            "en": "Voluntary support"
          },
          "treatment": {
            "ar": "النوع والمبلغ والسبب.",
            "en": "Type, amount and reasons."
          },
          "ref": "IFRS 12:15"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "نقد مقيد وتحويل توزيعات",
            "en": "Restricted cash and dividends"
          },
          "prompt": {
            "ar": "إجمالي نقد المجموعة 500,000 ريال، تتضمن تابعة 120,000 خاضعة لقيد تنظيمي يمنع التحويل للأم. وللتابعة أصول مرهونة CA 300,000 والتزام قرض CA 180,000 يمنع عقده توزيعات دون موافقة؛ لا تداخل بين النقد والأصول المذكورة. الأرصدة معترف بها. وضح الإفصاح عن القيود.",
            "en": "Group cash SAR 500,000 includes subsidiary cash 120,000 subject to regulatory prohibition on transfers to parent. Subsidiary has pledged assets CA 300,000 and loan CA 180,000, covenant prohibits dividends without approval; cash and pledged assets do not overlap. Balances recorded. Address restriction disclosures."
          },
          "calculation": [
            {
              "math": "120,000 ÷ 500,000 = 24%"
            },
            {
              "math": "500,000 − 120,000 = 380,000"
            },
            {
              "math": "300,000 assets; 180,000 liability"
            }
          ],
          "journals": [],
          "ref": "IFRS 12:13"
        },
        {
          "title": {
            "ar": "دعم كيان مهيكل موحد",
            "en": "Support to consolidated structured entity"
          },
          "prompt": {
            "ar": "كيان مهيكل موحد؛ قدمت الأم خلال السنة دعمًا نقديًا طوعيًا 40,000 ريال وتنازلت عن مطالبة 10,000 دون التزام تعاقدي بغرض منع اضطراب التمويل. يوجد التزام تعاقدي مستقل محتمل الدعم حتى 100,000 عند محفز محدد، ونية معلنة لمواصلة تقديم دعم إضافي إن لزم بلا مبلغ محدد. تم تسجيل كل المعاملات وفق معاييرها. اكتب الإفصاح.",
            "en": "Consolidated structured entity; parent voluntarily contributes SAR 40,000 cash and waives claim 10,000 without contractual obligation to prevent funding disruption. Separate contractual support up to 100,000 on specified trigger, plus present intention to provide additional support if needed, amount unspecified. Transactions already recorded. Draft disclosure."
          },
          "calculation": [
            {
              "math": "40,000 cash + 10,000 waiver = 50,000"
            },
            {
              "math": "100,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 12:14–17"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد القيود القانونية والتعاقدية وحقوق الحماية.",
          "en": "Identify legal, contractual and protective-right restrictions."
        },
        {
          "ar": "افصل الدعم الطوعي عن التعاقدي والنيات.",
          "en": "Separate voluntary support from contractual commitments and intentions."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "افصح عن القيود الجوهرية على الوصول لأصول المجموعة وتسوية التزاماتها، والتعرض لمخاطر الكيانات المهيكلة الموحدة والدعم.",
          "en": "Disclose significant restrictions on access to group assets and settlement of liabilities, consolidated structured-entity risks and support."
        },
        "trap": {
          "ar": "الدعم المقدم والإمكانات المستقبلية ليسا نفس المبلغ.",
          "en": "Actual support and future possible exposures are different amounts."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "حصة النقد المقيد",
              "en": "Restricted cash share"
            },
            {
              "ar": "بقية النقد حسابيًا وليس حكم توفر",
              "en": "Other cash arithmetically, not availability conclusion"
            },
            {
              "ar": "القيم الدفترية المرتبطة بالقيد",
              "en": "Affected carrying amounts"
            }
          ],
          "why": {
            "ar": "افصح عن طبيعة القيد التنظيمي 120,000 والقيد التعاقدي وأصول 300,000 وقرض 180,000. نسبة 24% تحليل مساعد، ولا تعني 380,000 متاحة دون قيود أخرى. لا قيد جديد.",
            "en": "Disclose regulatory restriction on 120,000 and covenant with assets 300,000/loan 180,000. 24% is analytical; 380,000 is not necessarily freely available. No new journal."
          }
        },
        {
          "steps": [
            {
              "ar": "الدعم الطوعي بحسب النوع",
              "en": "Voluntary support by type"
            },
            {
              "ar": "السقف التعاقدي المستقل",
              "en": "Separate contractual limit"
            }
          ],
          "why": {
            "ar": "افصح عن نوع ومبلغ 50,000 وأسباب الدعم، وشروط محفز وسقف تعاقدي مستقل 100,000، والنية الإضافية غير المحددة. لا تجمعها في رقم خسارة مؤكدة ولا تكرر القيود المثبتة.",
            "en": "Disclose type and amount 50,000, reasons, separate trigger terms and contractual 100,000 limit, and unspecified extra intention. Do not aggregate as certain loss or repost recorded entries."
          }
        }
      ],
      "exam": {
        "ar": "اكتب مقتطف الإفصاح المطلوب مع المبالغ الصحيحة والأساس الذي أُعدت عليه؛ لا تخترع قيدًا لمجرد الإفصاح.",
        "en": "Draft the required note extract with the correct amounts and preparation basis; do not invent a journal merely for disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs12-ownership-changes",
      "title": {
        "ar": "تغير الملكية وفقد السيطرة",
        "en": "Ownership changes and loss of control"
      },
      "summary": {
        "ar": "الإفصاح عن تغير الملكية دون فقد السيطرة يوضح أثره في حقوق مالكي الأم؛ أما فقد السيطرة فيوضح المكسب أو الخسارة وإعادة قياس الحصة المتبقية.",
        "en": "Disclosure for ownership change without loss explains effect on owners' equity; loss of control explains gain/loss and remeasurement of retained interest."
      },
      "rules": [
        {
          "title": {
            "ar": "بقاء السيطرة",
            "en": "Control retained"
          },
          "detail": {
            "ar": "قدم جدولًا يوضح أثر تغيرات نسبة ملكية الأم التي لا ينتج عنها فقد السيطرة على حقوق الملكية العائدة لمالكي الأم.",
            "en": "Present a schedule showing effects of ownership changes without loss of control on equity attributable to owners of parent."
          },
          "ref": "IFRS 12:18"
        },
        {
          "title": {
            "ar": "فقد السيطرة",
            "en": "Loss of control"
          },
          "detail": {
            "ar": "افصح عن المكسب أو الخسارة الناتجة، الجزء المنسوب لإعادة قياس الاستثمار المتبقي بالقيمة العادلة، والبند في الربح أو الخسارة إذا لم يعرض منفصلًا.",
            "en": "Disclose gain/loss from loss of control, portion attributable to fair-value remeasurement of retained investment, and P/L line item if not separately presented."
          },
          "ref": "IFRS 12:19"
        },
        {
          "title": {
            "ar": "القياس في IFRS10",
            "en": "Measurement under IFRS10"
          },
          "detail": {
            "ar": "المحاسبة عن بقاء السيطرة أو فقدها تحدد في IFRS10، لا IFRS12. افصل أي OCI يتطلب إعادة تصنيف وفق معيار البند.",
            "en": "IFRS10 determines accounting with retained/lost control, not IFRS12. Consider OCI reclassification under underlying standard."
          },
          "ref": "IFRS 10:23, 25, B96–B99"
        }
      ],
      "flow": [
        {
          "ar": "حدد هل السيطرة مستمرة أم فقدت.",
          "en": "Determine whether control retained or lost."
        },
        {
          "ar": "إذا بقيت، صالح أثر حقوق ملكية الأم؛ وإلا احسب المكسب.",
          "en": "If retained reconcile parent's equity effect; otherwise calculate gain."
        },
        {
          "ar": "افصل جزء إعادة قياس الحصة المتبقية والبند المعروض.",
          "en": "Separate retained-interest remeasurement portion and displayed line item."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "استمرار السيطرة",
            "en": "Control continues"
          },
          "treatment": {
            "ar": "جدول أثر حقوق مالكي الأم.",
            "en": "Schedule effects on owners' equity."
          },
          "ref": "IFRS 12:18"
        },
        {
          "item": {
            "ar": "فقد السيطرة",
            "en": "Control lost"
          },
          "treatment": {
            "ar": "مكسب/خسارة وجزء إعادة القياس.",
            "en": "Gain/loss and remeasurement portion."
          },
          "ref": "IFRS 12:19"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تغيير ملكية دون فقد السيطرة",
            "en": "Ownership change without loss"
          },
          "prompt": {
            "ar": "أم تملك 80% من تابعة. اشترت 10 نقاط مئوية من NCI مقابل 70,000 ريال؛ تخفيض القيمة الدفترية لـNCI 55,000. حق السيطرة مستمر والمعالجة المحاسبية المثبتة صحيحة. أعد جدول أثر العملية على حقوق مالكي الأم دون قيد.",
            "en": "Parent owns 80% of subsidiary, buys 10 percentage points from NCI for SAR 70,000; reduction in NCI carrying amount 55,000. Control retained and accounting correctly posted. Prepare schedule of effect on parent owners' equity, no journal."
          },
          "calculation": [
            {
              "math": "80% + 10% = 90%"
            },
            {
              "math": "55,000 − 70,000 = −15,000"
            },
            {
              "math": "−55,000 − 15,000 = −70,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 12:18; IFRS 10:B96"
        },
        {
          "title": {
            "ar": "إفصاح عند فقد السيطرة",
            "en": "Disclosure on loss of control"
          },
          "prompt": {
            "ar": "أم تفقد السيطرة بالبيع؛ المتحصل 450,000 ريال، قيمة صافي أصول التابعة بما فيها الشهرة 500,000، NCI 70,000، حصة متبقية FV 100,000. مقدار الحصة المتبقية المرجعي قبل إعادة القياس ضمن جدول التسوية الموثق 80,000. لا OCI أو ضرائب أو تكاليف. المكسب المحاسبي مثبت في بند دخل الاستبعاد. احسب الإفصاحات المطلوبة.",
            "en": "Parent loses control on sale; proceeds SAR 450,000, subsidiary net assets incl goodwill 500,000, NCI 70,000, retained holding FV 100,000. Retained-interest reference carrying amount in documented disposal worksheet before remeasurement 80,000. No OCI, taxes or costs. Gain recorded in disposal-income line. Calculate disclosure amounts."
          },
          "calculation": [
            {
              "math": "450,000 + 100,000 + 70,000 − 500,000 = 120,000"
            },
            {
              "math": "100,000 − 80,000 = 20,000"
            },
            {
              "math": "120,000 − 20,000 = 100,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 12:19; IFRS 10:B98"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد هل السيطرة مستمرة أم فقدت.",
          "en": "Determine whether control retained or lost."
        },
        {
          "ar": "افصل جزء إعادة قياس الحصة المتبقية والبند المعروض.",
          "en": "Separate retained-interest remeasurement portion and displayed line item."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الإفصاح عن تغير الملكية دون فقد السيطرة يوضح أثره في حقوق مالكي الأم؛ أما فقد السيطرة فيوضح المكسب أو الخسارة وإعادة قياس الحصة المتبقية.",
          "en": "Disclosure for ownership change without loss explains effect on owners' equity; loss of control explains gain/loss and remeasurement of retained interest."
        },
        "trap": {
          "ar": "لا تخلط معاملة حقوق ملكية بمكسب فقد السيطرة.",
          "en": "Do not confuse equity transaction with loss-of-control gain."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الملكية الجديدة",
              "en": "New ownership"
            },
            {
              "ar": "أثر حقوق مالكي الأم",
              "en": "Effect on parent owners' equity"
            },
            {
              "ar": "صافي تغير إجمالي الحقوق",
              "en": "Total equity change"
            }
          ],
          "why": {
            "ar": "اعرض في الجدول تخفيض NCI 55,000 والمقابل 70,000 والأثر على حقوق مالكي الأم −15,000. ليس مكسبًا أو خسارة في الربح ولا تفسيرًا جديدًا لقيد.",
            "en": "Schedule NCI reduction 55,000, consideration 70,000 and parent owners' equity effect −15,000. No P/L gain/loss; not a fresh journal."
          }
        },
        {
          "steps": [
            {
              "ar": "مكسب فقد السيطرة",
              "en": "Total loss-of-control gain"
            },
            {
              "ar": "جزء إعادة قياس الاستثمار المتبقي",
              "en": "Retained-interest remeasurement component"
            },
            {
              "ar": "بقية المكسب",
              "en": "Remaining gain"
            }
          ],
          "why": {
            "ar": "المكسب 120,000، الجزء الناشئ من إعادة القياس وفق ورقة التسوية 20,000، وافصح عن بند دخل الاستبعاد إذا لم يعرض المكسب منفصلًا. لا قيد هنا ولا تستخدم 80,000 كقيمة أولية للحصة المتبقية؛ FV 100,000.",
            "en": "Disclose gain 120,000, remeasurement portion 20,000 per documented worksheet and disposal-income line if not separate. No journal here; 80,000 is not retained asset's initial amount, FV 100,000 is."
          }
        }
      ],
      "exam": {
        "ar": "اكتب مقتطف الإفصاح المطلوب مع المبالغ الصحيحة والأساس الذي أُعدت عليه؛ لا تخترع قيدًا لمجرد الإفصاح.",
        "en": "Draft the required note extract with the correct amounts and preparation basis; do not invent a journal merely for disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs12-investment-entity",
      "title": {
        "ar": "المنشآت الاستثمارية والتابعات غير الموحدة",
        "en": "Investment entities and unconsolidated subsidiaries"
      },
      "summary": {
        "ar": "عندما تستوفي المنشأة تعريف منشأة استثمارية وتطبق استثناء التوحيد، تتطلب إفصاحات خاصة عن الحكم والتابعات المقاسة بالقيمة العادلة والمخاطر.",
        "en": "When an investment entity qualifies for consolidation exception, special disclosures cover judgement, fair-valued subsidiaries and risks."
      },
      "rules": [
        {
          "title": {
            "ar": "تعريف وحكم",
            "en": "Definition and judgement"
          },
          "detail": {
            "ar": "أموال من مستثمرين لخدمات إدارة الاستثمار؛ الغرض الاستثماري حصراً لتحقيق عوائد من نمو رأسمالي أو دخل أو كليهما؛ قياس وتقييم الأداء لكل الاستثمارات الجوهرية تقريبًا بالقيمة العادلة. افصح عن الأحكام والافتراضات، وأسباب الاستنتاج إن غابت سمات نموذجية محددة.",
            "en": "Obtains funds from investors for investment management; business purpose solely investment returns through capital appreciation/income/both; measures and evaluates substantially all investments on FV basis. Disclose judgements/assumptions and reasons if specified typical characteristics absent."
          },
          "ref": "IFRS 10:27–28; IFRS 12:9A–9B"
        },
        {
          "title": {
            "ar": "استثناء التوحيد",
            "en": "Consolidation exception"
          },
          "detail": {
            "ar": "افصح عن تطبيق الاستثناء وعن اسم التابعات غير الموحدة ومكان العمل الرئيسي والتأسيس إن اختلف ونسب الملكية/التصويت. التابعة التي تقدم خدمات استثمارية وفق شروط IFRS10 قد يلزم توحيدها.",
            "en": "Disclose exception and unconsolidated subsidiaries' names, principal business/incorporation if different, ownership/voting percentages. A qualifying investment-service subsidiary may still require consolidation under IFRS10."
          },
          "ref": "IFRS 12:19A–19C; IFRS 10:31–32"
        },
        {
          "title": {
            "ar": "قيود ودعم ومخاطر",
            "en": "Restrictions, support and risks"
          },
          "detail": {
            "ar": "افصح عن القيود الجوهرية على تحويل الأموال، الالتزامات أو النيات لدعم التابعات، والدعم المقدم دون التزام وأسبابه؛ وطبق إفصاحات التغير في الحالة عند تغير التصنيف.",
            "en": "Disclose significant fund-transfer restrictions, commitments or intentions to support subsidiaries, support without contractual obligation and reasons; apply status-change disclosures if classification changes."
          },
          "ref": "IFRS 12:9B, 19D–19G"
        }
      ],
      "flow": [
        {
          "ar": "ثبت حكم المنشأة الاستثمارية وسبب الاستثناء.",
          "en": "Establish investment-entity judgement and exception basis."
        },
        {
          "ar": "حدد التابعات غير الموحدة وخدمات الاستثمار المستثناة من الاستثناء.",
          "en": "Identify unconsolidated subsidiaries and consolidation-exception carveout for services."
        },
        {
          "ar": "اعرض الملكية والتصويت والقيود والدعم.",
          "en": "Disclose ownership, voting, restrictions and support."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تابعة استثمارية FVTPL",
            "en": "Fair-valued investment subsidiary"
          },
          "treatment": {
            "ar": "افصاح عن الاستثناء والمصلحة.",
            "en": "Disclose exception and interest."
          },
          "ref": "IFRS 12:19A–19B"
        },
        {
          "item": {
            "ar": "تابعة خدمات استثمار مؤهلة",
            "en": "Qualifying investment-service subsidiary"
          },
          "treatment": {
            "ar": "قد يلزم توحيدها رغم الاستثناء.",
            "en": "May require consolidation despite exception."
          },
          "ref": "IFRS 10:32"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تابعتان غير موحدتين",
            "en": "Two unconsolidated subsidiaries"
          },
          "prompt": {
            "ar": "منشأة استثمارية مؤهلة حسب IFRS10؛ استثمارها في شركة نمو أ 90% وقيمته العادلة 270,000 ريال، وفي شركة ب 60% وقيمته العادلة 120,000؛ كلاهما ليس تابعة خدمات مؤهلة للتوحيد. حقوق التصويت 90% و55% تباعًا. التابع ب عليه قيد تحويل أرباح، والتزام مستقل للدعم حتى 30,000. القياس FVTPL مثبت بالفعل. حدد إفصاح النطاق والأرقام.",
            "en": "Qualified IFRS10 investment entity; holding in growth company A 90%, FV SAR 270,000, and B 60%, FV 120,000; neither qualifies as investment-service subsidiary requiring consolidation. Voting rights 90% and 55% respectively. B subject to distribution restriction and separate support commitment up to 30,000. FVTPL already recognised. Determine disclosure and figures."
          },
          "calculation": [
            {
              "math": "270,000 + 120,000 = 390,000"
            },
            {
              "math": "60% − 55% = 5 percentage points"
            },
            {
              "math": "30,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 12:9A, 19A–19G; IFRS 10:27, 31–32"
        }
      ],
      "takeaways": [
        {
          "ar": "ثبت حكم المنشأة الاستثمارية وسبب الاستثناء.",
          "en": "Establish investment-entity judgement and exception basis."
        },
        {
          "ar": "اعرض الملكية والتصويت والقيود والدعم.",
          "en": "Disclose ownership, voting, restrictions and support."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "عندما تستوفي المنشأة تعريف منشأة استثمارية وتطبق استثناء التوحيد، تتطلب إفصاحات خاصة عن الحكم والتابعات المقاسة بالقيمة العادلة والمخاطر.",
          "en": "When an investment entity qualifies for consolidation exception, special disclosures cover judgement, fair-valued subsidiaries and risks."
        },
        "trap": {
          "ar": "الاستثناء لا يعني غياب الإفصاح عن التابعات.",
          "en": "Exception does not waive subsidiary disclosures."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إجمالي قيم الاستثمار للربط بالقياس",
              "en": "Total investment FV for measurement context"
            },
            {
              "ar": "فرق حق التصويت عن الملكية في ب",
              "en": "B voting vs ownership gap"
            },
            {
              "ar": "التزام دعم منفصل",
              "en": "Separate support commitment"
            }
          ],
          "why": {
            "ar": "افصح عن تطبيق الاستثناء ونوع الحكم والأسباب وأسماء ومواقع أ وب ونسب الملكية والتصويت منفصلة في ب. 390,000 سياق القياس ولا يعني أنه إفصاح ملخص إلزامي مثل NCI؛ صف قيد التحويل والتزام 30,000. لا توحدهما لمجرد الأغلبية تحت الاستثناء ولا تضف قيدًا.",
            "en": "Disclose use of exception, judgement/reasons, names/locations of A/B and differing B ownership/voting shares. 390,000 gives measurement context, not mandatory NCI-style summary; describe distribution restriction and commitment 30,000. Do not consolidate solely due to majority under exception or add journal."
          }
        }
      ],
      "exam": {
        "ar": "اكتب مقتطف الإفصاح المطلوب مع المبالغ الصحيحة والأساس الذي أُعدت عليه؛ لا تخترع قيدًا لمجرد الإفصاح.",
        "en": "Draft the required note extract with the correct amounts and preparation basis; do not invent a journal merely for disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs12-associates-jv",
      "title": {
        "ar": "الزميلات والمشروعات المشتركة: المعلومات الملخصة",
        "en": "Associates and JVs: summarised information"
      },
      "summary": {
        "ar": "لكل مشروع مشترك أو زميلة جوهرية ملخص معلومات كامل للمنشأة، معدل لأسس طريقة حقوق الملكية، مع تسوية إلى رصيد الاستثمار.",
        "en": "For each material JV or associate, provide full investee summary adjusted for equity-method basis and reconcile to investment carrying amount."
      },
      "rules": [
        {
          "title": {
            "ar": "الإفصاح لكل مصلحة جوهرية",
            "en": "Each material interest"
          },
          "detail": {
            "ar": "الاسم وطبيعة العلاقة ومكان العمل الرئيسي والتأسيس إن اختلف ونسبة الملكية أو التصويت، وطريقة القياس؛ إن كانت بطريقة حقوق الملكية وسعر سوق معلن متاح، افصح عن القيمة العادلة.",
            "en": "Name, nature of relationship, principal business and incorporation if different, ownership/voting proportions and measurement method; if equity-accounted and quoted market price exists, disclose FV."
          },
          "ref": "IFRS 12:20–21"
        },
        {
          "title": {
            "ar": "المعلومات الأساسية B12 وB14",
            "en": "Core B12/B14 information"
          },
          "detail": {
            "ar": "توزيعات مقبوضة، أصول متداولة وغير متداولة، التزامات متداولة وغير متداولة، إيراد، ربح/خسارة عمليات مستمرة وبعد ضريبة المتوقفة، OCI وإجمالي الشامل. الأرقام للمنشأة بالكامل لا حصتك؛ عند طريقة الحقوق عدل للقيم العادلة والسياسات وصالح للقيمة الدفترية.",
            "en": "Dividends received; current/non-current assets and liabilities, revenue, continuing P/L and post-tax discontinued P/L, OCI and TCI. Use investee full amounts, not your share; for equity method adjust FV and policies and reconcile to carrying amount."
          },
          "ref": "IFRS 12:B12, B14"
        },
        {
          "title": {
            "ar": "المشروع المشترك والمصالح غير الجوهرية",
            "en": "JV additions and immaterial interests"
          },
          "detail": {
            "ar": "أضف للمشروع المشترك الجوهري النقد، الالتزامات المالية المتداولة وغير المتداولة (باستبعاد الدائنين التجاريين وغيرهم من الدائنين والمخصصات)، الإهلاك والإطفاء، دخل ومصروف الفوائد والضريبة. للمصالح غير الجوهرية منفردة، اجمع القيمة الدفترية وحصص النتائج بحسب فئة الزميلات أو المشروعات المشتركة منفصلة.",
            "en": "For material JV add cash, current/non-current financial liabilities (excluding trade/other payables and provisions), depreciation/amortisation, interest income/expense and income tax. For individually immaterial interests, aggregate carrying amounts and result shares separately by associate versus JV category."
          },
          "ref": "IFRS 12:B13, B16"
        }
      ],
      "flow": [
        {
          "ar": "افصل الزميلات والمشروعات المشتركة الجوهرية لكل منها.",
          "en": "Identify material associates and JVs individually."
        },
        {
          "ar": "اعرض ملخص كامل معدل وفق طريقة حقوق الملكية.",
          "en": "Present full summary adjusted to equity-method basis."
        },
        {
          "ar": "صالح القيمة الدفترية وأضف متطلبات JV.",
          "en": "Reconcile carrying investment and add JV-specific fields."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "زميلة جوهرية",
            "en": "Material associate"
          },
          "treatment": {
            "ar": "ملخص B12 ومصالحة B14.",
            "en": "B12 summary and B14 reconciliation."
          },
          "ref": "IFRS 12:B12,B14"
        },
        {
          "item": {
            "ar": "JV جوهري",
            "en": "Material JV"
          },
          "treatment": {
            "ar": "أضف B13 حقول التمويل والضريبة.",
            "en": "Add B13 finance and tax fields."
          },
          "ref": "IFRS 12:B13"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "زميلة جوهرية وتسوية القيمة الدفترية",
            "en": "Material associate carrying-value reconciliation"
          },
          "prompt": {
            "ar": "زميلة جوهرية 30%. قبل تعديل أساس الطريقة أصول متداولة 180,000 ريال وغير متداولة 320,000؛ التزامات متداولة 120,000 وغير متداولة 80,000. تعديل القيمة العادلة المتبقي لأصل غير متداول 40,000 ومؤجل غير متداول 8,000. إيراد 450,000، ربح مستمر بعد الضريبة 70,000 قبل إهلاك إضافي 10,000 وعكس مؤجل 2,000؛ خسارة متوقفة بعد الضريبة 4,000، OCI زيادة 6,000، توزيعات مقبوضة للمستثمر 9,000. الشهرة الضمنية 15,000 ولا انخفاض أو تعديلات أخرى. استخرج الإفصاح وصالح القيمة الدفترية المثبتة سلفًا.",
            "en": "Material 30% associate. Before equity-method basis adjustment CA SAR 180,000/NCA 320,000, CL 120,000/NCL 80,000. Remaining FV adjustment to NCA 40,000 and NCL deferred tax 8,000. Revenue 450,000; continuing after-tax profit 70,000 before extra depreciation 10,000 and DTL release 2,000; discontinued post-tax loss 4,000, OCI gain 6,000, dividends received by investor 9,000. Implicit goodwill 15,000; no impairment or other adjustments. Extract note and reconcile already-recorded carrying amount."
          },
          "calculation": [
            {
              "math": "320,000 + 40,000 = 360,000"
            },
            {
              "math": "80,000 + 8,000 = 88,000"
            },
            {
              "math": "180,000 + 360,000 − 120,000 − 88,000 = 332,000"
            },
            {
              "math": "70,000 − 10,000 + 2,000 = 62,000"
            },
            {
              "math": "62,000 − 4,000 + 6,000 = 64,000"
            },
            {
              "math": "332,000 × 30% + 15,000 = 114,600"
            }
          ],
          "journals": [],
          "ref": "IFRS 12:21(b), B12, B14; IAS 28:32"
        },
        {
          "title": {
            "ar": "مشروع مشترك وإفصاحات إضافية",
            "en": "Material JV additional disclosures"
          },
          "prompt": {
            "ar": "JV جوهري 40%، معلومات معدلة أساسًا: أصول متداولة 200,000 ريال (منها نقد 45,000)، غير متداولة 500,000؛ التزامات متداولة 150,000 (منها مالية غير دائنين ومخصصات 60,000)، غير متداولة 250,000 (منها مالية مؤهلة 220,000). إيراد 600,000، مستمر بعد الضريبة 90,000 ولا متوقف، OCI خسارة 10,000؛ توزيعات مقبوضة 8,000. الإهلاك والإطفاء 30,000، دخل فوائد 4,000، مصروف فوائد 12,000، ضريبة 20,000. لا شهرة أو انخفاض أو فروق أخرى. أعِد الإفصاح.",
            "en": "Material JV 40%, already adjusted: CA SAR 200,000 (cash 45,000), NCA 500,000; CL 150,000 (qualifying financial liabilities excluding trade/other payables/provisions 60,000), NCL 250,000 (qualifying financial liabilities 220,000). Revenue 600,000, continuing after-tax profit 90,000, no discontinued, OCI loss 10,000; dividends received 8,000. D&A 30,000, interest income 4,000, interest expense 12,000, tax 20,000. No goodwill, impairment or other differences. Draft note."
          },
          "calculation": [
            {
              "math": "200,000 + 500,000 − 150,000 − 250,000 = 300,000"
            },
            {
              "math": "300,000 × 40% = 120,000"
            },
            {
              "math": "90,000 − 10,000 = 80,000"
            },
            {
              "math": "60,000 + 220,000 = 280,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 12:B12–B14"
        }
      ],
      "takeaways": [
        {
          "ar": "افصل الزميلات والمشروعات المشتركة الجوهرية لكل منها.",
          "en": "Identify material associates and JVs individually."
        },
        {
          "ar": "صالح القيمة الدفترية وأضف متطلبات JV.",
          "en": "Reconcile carrying investment and add JV-specific fields."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "لكل مشروع مشترك أو زميلة جوهرية ملخص معلومات كامل للمنشأة، معدل لأسس طريقة حقوق الملكية، مع تسوية إلى رصيد الاستثمار.",
          "en": "For each material JV or associate, provide full investee summary adjusted for equity-method basis and reconcile to investment carrying amount."
        },
        "trap": {
          "ar": "لا تعرض حصة المستثمر بدل ملخص كامل، ولا تهمل المصالحة.",
          "en": "Do not replace full investee summary by investor share or omit reconciliation."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأصول غير المتداولة المعدلة",
              "en": "Adjusted NCA"
            },
            {
              "ar": "الالتزامات غير المتداولة المعدلة",
              "en": "Adjusted NCL"
            },
            {
              "ar": "صافي أصول معدل",
              "en": "Adjusted net assets"
            },
            {
              "ar": "الربح المستمر المعدل",
              "en": "Adjusted continuing profit"
            },
            {
              "ar": "إجمالي الشامل",
              "en": "Total comprehensive income"
            },
            {
              "ar": "تسوية رصيد الاستثمار",
              "en": "Investment reconciliation"
            }
          ],
          "why": {
            "ar": "اعرض الأصول المتداولة 180,000 وغير المتداولة 360,000، الخصوم 120,000 و88,000، الإيراد 450,000، المستمر 62,000 والمتوقف −4,000 وOCI 6,000 والشامل 64,000؛ توزيعات مقبوضة 9,000. لا تضرب مبالغ الملخص في 30%؛ استخدم 30% فقط لتسوية الرصيد 114,600 بما فيه الشهرة. الاسم وطبيعة العلاقة والموقع وطريقة القياس أيضًا. لا قيد.",
            "en": "Disclose CA 180,000/NCA 360,000, CL 120,000/NCL 88,000, revenue 450,000, continuing 62,000/discontinued −4,000/OCI 6,000/TCI 64,000; dividends received 9,000. Do not multiply summary by 30%; use share for carrying reconciliation 114,600 including goodwill. Also name, relationship, location and method. No journal."
          }
        },
        {
          "steps": [
            {
              "ar": "صافي الأصول",
              "en": "Net assets"
            },
            {
              "ar": "القيمة الدفترية",
              "en": "Carrying investment"
            },
            {
              "ar": "إجمالي الدخل الشامل",
              "en": "Total comprehensive income"
            },
            {
              "ar": "الالتزامات المالية الإضافية مجمعة للتحقق",
              "en": "Financial liabilities check"
            }
          ],
          "why": {
            "ar": "اعرض القيم الأساسية كاملة للـJV، والتوزيعات 8,000، ثم B13: نقد 45,000؛ التزامات مالية متداولة 60,000 وغير متداولة 220,000 منفصلة، لا يكفي 280,000 مجمعًا؛ D&A 30,000؛ دخل فوائد 4,000 ومصروف 12,000 وضريبة 20,000. صالح الرصيد 120,000. لا قيد.",
            "en": "Present full core JV figures and dividends 8,000, plus B13 cash 45,000, current financial liabilities 60,000 and non-current 220,000 separately (not merely combined 280,000); D&A 30,000, interest income 4,000 and expense 12,000 and tax 20,000. Reconcile investment 120,000. No journal."
          }
        }
      ],
      "exam": {
        "ar": "اكتب مقتطف الإفصاح المطلوب مع المبالغ الصحيحة والأساس الذي أُعدت عليه؛ لا تخترع قيدًا لمجرد الإفصاح.",
        "en": "Draft the required note extract with the correct amounts and preparation basis; do not invent a journal merely for disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs12-jo-commitments",
      "title": {
        "ar": "العمليات المشتركة والالتزامات والتعرض للخسائر",
        "en": "Joint operations, commitments and contingencies"
      },
      "summary": {
        "ar": "افصل إفصاح طبيعة العلاقة عن قياس IFRS11، والتزامات JV غير المعترف بها عن الالتزامات أو المخصصات المثبتة.",
        "en": "Distinguish relationship disclosure from IFRS11 measurement, and unrecognised JV commitments from recognised liabilities/provisions."
      },
      "rules": [
        {
          "title": {
            "ar": "نوع الترتيب",
            "en": "Type of arrangement"
          },
          "detail": {
            "ar": "إفصاح الأحكام عند تحديد JO أو JV لوسيط منفصل، وطبيعة العلاقة والموقع والنسب لكل ترتيب جوهري. لا تطبق ملخص JV على JO تلقائيًا: الاعتراف بالحقوق والالتزامات المباشرة تحت IFRS11.",
            "en": "Disclose judgements classifying JO/JV through separate vehicle and relationship, location and proportions for each material arrangement. Do not automatically use JV summary for JO; direct recognition under IFRS11."
          },
          "ref": "IFRS 12:7(c), 21(a); IFRS 11:20,24"
        },
        {
          "title": {
            "ar": "التزامات JV غير مثبتة",
            "en": "Unrecognised JV commitments"
          },
          "detail": {
            "ar": "افصح عن مجموع الالتزامات غير المثبتة المتعلقة بالمشروعات المشتركة، بما فيها حصتك في التعهدات المشتركة؛ افصل عن الالتزامات الأخرى وتجنب عدّ ما ثبت بالفعل.",
            "en": "Disclose total unrecognised commitments relating to JVs including share of jointly-made commitments; separately from other commitments, excluding amounts already recognised."
          },
          "ref": "IFRS 12:23(a), B18–B20"
        },
        {
          "title": {
            "ar": "التعرضات والقيود",
            "en": "Contingencies and restrictions"
          },
          "detail": {
            "ar": "افصح وفق IAS37 عن الالتزامات المحتملة المتعلقة بالزميلات أو JV منفصلة عن الأخرى إلا إذا احتمال التدفق بعيد؛ افصح عن قيود تحويل الأموال، اختلاف تاريخ التقرير، والخسائر غير المعترف بها للفترة وتراكميًا عند الاقتضاء.",
            "en": "Disclose IAS37 contingent liabilities relating to associates/JVs separately unless outflow remote; disclose transfer restrictions, differing reporting date and unrecognised losses for period/cumulative as applicable."
          },
          "ref": "IFRS 12:22–23"
        }
      ],
      "flow": [
        {
          "ar": "حدد JO/JV من الحقوق والالتزامات.",
          "en": "Identify JO/JV from rights and obligations."
        },
        {
          "ar": "احصر التعهدات غير المثبتة دون تكرار الأرصدة المثبتة.",
          "en": "Collect unrecognised commitments without double counting recorded balances."
        },
        {
          "ar": "افصل التعرض المحتمل والقيود والخسائر غير المعترف بها.",
          "en": "Separate contingencies, restrictions and unrecognised losses."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تعهد غير مثبت لـJV",
            "en": "Unrecognised JV commitment"
          },
          "treatment": {
            "ar": "يُفصح عن الإجمالي بما فيه حصة التعهدات المشتركة.",
            "en": "Disclose total incl share of joint commitments."
          },
          "ref": "IFRS 12:B18"
        },
        {
          "item": {
            "ar": "تعرض محتمل وفق IAS37",
            "en": "IAS37 contingency"
          },
          "treatment": {
            "ar": "يُفصح منفصلًا ما لم يكن التدفق بعيدًا.",
            "en": "Disclose separately unless outflow remote."
          },
          "ref": "IFRS 12:23(b)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حقوق عملية وتعهدات مشروع مستقل",
            "en": "JO rights and separate JV commitments"
          },
          "prompt": {
            "ar": "ترتيب أ عبر وسيط مستقل جوهري؛ للمشارك 40% من الحقوق في الأصول والتزامات الخصوم وفق عقد ملزم، وليس حقًا في صافي الأصول فقط؛ أصول مشتركة 300,000 ريال والتزامات مشتركة 100,000، والحصص معترف بها فعليًا. JV ب منفصل بنسبة 30%: التزام استثماري فردي غير مثبت 24,000، تعهد مشترك 60,000 إجماليًا غير مثبت، حصة المستثمر 30%؛ ذمة مثبتة 10,000 لا تعد تعهدًا إضافيًا. تعرض مستقل محتمل 12,000 من JV وفق IAS37 ليس بعيد الاحتمال ولا يفي بشروط المخصص. أعد ورقة إفصاح فقط.",
            "en": "Material arrangement A through separate vehicle; participant has 40% contractual direct asset rights/liability obligations, not merely net assets; joint assets SAR 300,000/liabilities 100,000, shares already recognised. Separate 30% JV B: own unrecognised investment commitment 24,000, joint commitment total unrecognised 60,000, investor share 30%; recognised payable 10,000 is not an additional commitment. Separate possible JV-related contingent liability 12,000 under IAS37, not remote but no provision criteria. Prepare disclosure worksheet only."
          },
          "calculation": [
            {
              "math": "300,000 × 40% = 120,000"
            },
            {
              "math": "100,000 × 40% = 40,000"
            },
            {
              "math": "60,000 × 30% = 18,000"
            },
            {
              "math": "24,000 + 18,000 = 42,000"
            },
            {
              "math": "12,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 12:7(c),21(a),23,B18–B20; IFRS 11:20; IAS 37:86"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد JO/JV من الحقوق والالتزامات.",
          "en": "Identify JO/JV from rights and obligations."
        },
        {
          "ar": "افصل التعرض المحتمل والقيود والخسائر غير المعترف بها.",
          "en": "Separate contingencies, restrictions and unrecognised losses."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "افصل إفصاح طبيعة العلاقة عن قياس IFRS11، والتزامات JV غير المعترف بها عن الالتزامات أو المخصصات المثبتة.",
          "en": "Distinguish relationship disclosure from IFRS11 measurement, and unrecognised JV commitments from recognised liabilities/provisions."
        },
        "trap": {
          "ar": "لا تضم رصيدًا مثبتًا إلى التعهد غير المثبت ولا تعامل JO كحق في صافي الأصول.",
          "en": "Do not add recognised balance to unrecognised commitment or treat JO as net asset interest."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "حصة الأصول في JO (مثبتة)",
              "en": "JO asset share already recognised"
            },
            {
              "ar": "حصة الخصوم في JO (مثبتة)",
              "en": "JO liability share already recognised"
            },
            {
              "ar": "حصة التعهد المشترك",
              "en": "Joint commitment share"
            },
            {
              "ar": "التزامات JV غير المعترف بها",
              "en": "Unrecognised JV commitments"
            },
            {
              "ar": "تعرض محتمل منفصل",
              "en": "Separate contingency"
            }
          ],
          "why": {
            "ar": "أ: وضح حكم JO رغم الوسيط، الحقوق والالتزامات المباشرة 120,000 و40,000 تعكس IFRS11 بالفعل، ليست ملخص JV إضافيًا. ب: إفصاح تعهدات غير مثبتة 42,000 دون ضم ذمة 10,000، والتزام محتمل 12,000 منفصل مع طبيعته وعدم التأكد حسب IAS37. لا قيد جديد.",
            "en": "A: explain JO judgement despite vehicle; direct rights 120,000/liabilities 40,000 already reflect IFRS11, not an additional JV summary. B: disclose unrecognised commitments 42,000 excluding payable 10,000; separately disclose contingency 12,000 with nature and uncertainty per IAS37. No new entry."
          }
        }
      ],
      "exam": {
        "ar": "اكتب مقتطف الإفصاح المطلوب مع المبالغ الصحيحة والأساس الذي أُعدت عليه؛ لا تخترع قيدًا لمجرد الإفصاح.",
        "en": "Draft the required note extract with the correct amounts and preparation basis; do not invent a journal merely for disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ifrs12-structured-entities",
      "title": {
        "ar": "الكيانات المهيكلة غير الموحدة: المخاطر والرعاية",
        "en": "Unconsolidated structured entities: risk and sponsorship"
      },
      "summary": {
        "ar": "توضح IFRS12 طبيعة الكيان المهيكل غير الموحد وتمويله ومدى تعرض المنشأة للخسائر، بما في ذلك بعض علاقات الرعاية السابقة والدعم الطوعي.",
        "en": "IFRS12 explains nature and funding of unconsolidated structured entities and exposure to loss, including certain prior sponsorship and voluntary support."
      },
      "rules": [
        {
          "title": {
            "ar": "طبيعة الكيان",
            "en": "Nature"
          },
          "detail": {
            "ar": "كيان صمم بحيث لا تكون حقوق التصويت أو المماثلة العامل المهيمن لتحديد السيطرة، مثل أنشطة محددة تعاقديًا؛ افصح عن الطبيعة والغرض والحجم والأنشطة والتمويل للمصالح غير الموحدة.",
            "en": "Entity designed so voting/similar rights are not dominant in deciding control, e.g. contractually directed activities; disclose nature, purpose, size, activities and funding of unconsolidated interests."
          },
          "ref": "IFRS 12:24–26, Appendix A"
        },
        {
          "title": {
            "ar": "التعرض الأقصى",
            "en": "Maximum exposure"
          },
          "detail": {
            "ar": "قدم جدول القيم الدفترية لأصول والتزامات المنشأة المرتبطة بتلك المصالح وبنود عرضها، والتعرض الأقصى للخسارة وكيف حدد، والمقارنة بينهما. إن تعذر تحديد التعرض الأقصى افصح عن ذلك وأسبابه.",
            "en": "Provide table of own related recognised assets/liabilities and statement lines, maximum exposure to loss and method, and comparison. If maximum cannot be quantified disclose that and reasons."
          },
          "ref": "IFRS 12:29"
        },
        {
          "title": {
            "ar": "الرعاية السابقة والدعم",
            "en": "Prior sponsorship and support"
          },
          "detail": {
            "ar": "إذا رعت كيانًا ولا توجد مصلحة عند التقرير بحيث لا تتوفر معلومات 29، افصح عن طريقة تحديد الكيانات التي رعتها، والدخل منها وأنواعه، والقيمة الدفترية عند تحويل الأصول خلال الفترة، في شكل جدولي ما لم يكن آخر أوضح. افصح عن دعم طوعي قدم خلال الفترة ونوعه ومبلغه وأسبابه والنيات الحالية.",
            "en": "If sponsored an entity with no interest at reporting date so paragraph 29 information not provided, disclose sponsorship identification method, income/types, carrying amount of assets transferred during period, in table unless another format clearer. Disclose type, amount and reasons for voluntary support provided in period and current support intentions."
          },
          "ref": "IFRS 12:25,27–28,30–31"
        }
      ],
      "flow": [
        {
          "ar": "حدد الكيان المهيكل وسبب عدم توحيده وطريقة تمويله.",
          "en": "Identify structure, non-consolidation reason and funding."
        },
        {
          "ar": "اعرض أرصدتك والتعرض الأقصى وطريقة تحديده.",
          "en": "Present own balances, maximum exposure and determination method."
        },
        {
          "ar": "افصح عن الرعاية والدعم السابق والحالي والنيات.",
          "en": "Disclose sponsorship, prior/current support and intentions."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مصلحة حالية",
            "en": "Current interest"
          },
          "treatment": {
            "ar": "جدول الأرصدة والتعرض الأقصى.",
            "en": "Balances and maximum exposure table."
          },
          "ref": "IFRS 12:29"
        },
        {
          "item": {
            "ar": "رعاية بلا مصلحة عند التقرير",
            "en": "Sponsorship without reporting-date interest"
          },
          "treatment": {
            "ar": "أساس تحديد الرعاية والدخل والأصول المحولة.",
            "en": "Sponsorship identification, income and transferred assets."
          },
          "ref": "IFRS 12:27–28"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تعرض للخطر دون توحيد",
            "en": "Exposure without consolidation"
          },
          "prompt": {
            "ar": "مستثمر في كيان توريق مهيكل غير موحد، يمتلك أوراقًا CA 80,000 ريال في الأصول المالية، وله التزام ضمان مستقل CA 6,000 في الالتزامات المالية. الحد الأقصى التعاقدي لخسارة الضمان 50,000 إجماليًا يشمل الالتزام المثبت، وهو مستقل عن الورقة؛ لا تعويض أو حماية إضافية. لا التزامات أخرى. افترض خسارة الورقة القصوى قيمتها الدفترية، اكتب جدول IFRS12 ولا قيد.",
            "en": "Investor in unconsolidated structured securitisation entity has notes CA SAR 80,000 in financial assets, separate guarantee liability CA 6,000 in financial liabilities. Maximum contractual guarantee loss 50,000 gross including recognised liability, distinct from notes; no recoveries/additional protection. No other commitments. Assume maximum note loss equals CA. Draft IFRS12 table, no journal."
          },
          "calculation": [
            {
              "math": "80,000"
            },
            {
              "math": "6,000"
            },
            {
              "math": "80,000 + 50,000 = 130,000"
            },
            {
              "math": "50,000 − 6,000 = 44,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 12:26,29"
        },
        {
          "title": {
            "ar": "رعاية سابقة ودعم غير تعاقدي",
            "en": "Previous sponsorship and non-contractual support"
          },
          "prompt": {
            "ar": "منشأة رعت كيانًا مهيكلًا غير موحد بتصميم برنامج تمويل وترتيب تسويق وحداته، وليس لها مصلحة فيه عند التقرير. خلال الفترة حولت إليه أصولًا بقيمة دفترية عند التحويل 210,000 ريال، وكسبت رسوم هيكلة 12,000 وإدارة 8,000. في حالة مستقلة قدمت دعمًا طوعيًا لكيان مهيكل غير موحد كانت لها مصلحة سابقة فيه، نقدًا 15,000 وأصولًا بقيمة الدعم 5,000 لتجنب ضرر سمعة؛ لا تغير سيطرة أو التزام تعاقدي، وتنوي دعمًا إضافيًا عند الحاجة بلا مبلغ محدد. المعالجات مثبتة. حدد الإفصاح.",
            "en": "Entity sponsored unconsolidated structured entity by designing financing programme and arranging unit marketing; no interest at reporting date. During period it transferred assets carrying amount at transfer SAR 210,000 and earned structuring fees 12,000/management fees 8,000. Separately it voluntarily supported another unconsolidated structured entity in which it previously held an interest, cash 15,000 and assets representing support 5,000 to avoid reputational damage; no control change/contractual requirement and intends extra support if needed, amount unspecified. Accounting recorded. Determine disclosures."
          },
          "calculation": [
            {
              "math": "12,000 + 8,000 = 20,000"
            },
            {
              "math": "210,000"
            },
            {
              "math": "15,000 + 5,000 = 20,000"
            }
          ],
          "journals": [],
          "ref": "IFRS 12:25,27–28,30–31"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد الكيان المهيكل وسبب عدم توحيده وطريقة تمويله.",
          "en": "Identify structure, non-consolidation reason and funding."
        },
        {
          "ar": "افصح عن الرعاية والدعم السابق والحالي والنيات.",
          "en": "Disclose sponsorship, prior/current support and intentions."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "توضح IFRS12 طبيعة الكيان المهيكل غير الموحد وتمويله ومدى تعرض المنشأة للخسائر، بما في ذلك بعض علاقات الرعاية السابقة والدعم الطوعي.",
          "en": "IFRS12 explains nature and funding of unconsolidated structured entities and exposure to loss, including certain prior sponsorship and voluntary support."
        },
        "trap": {
          "ar": "لا تختزل خطر الكيان المهيكل في الأصل المثبت أو تفترض اختفاء الرعاية بانتهاء العقد.",
          "en": "Do not reduce structured-entity risk to recognised asset or assume sponsorship risk vanishes on contract expiry."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القيمة الدفترية للأصل",
              "en": "Recognised asset"
            },
            {
              "ar": "القيمة الدفترية للالتزام",
              "en": "Recognised liability"
            },
            {
              "ar": "التعرض الأقصى المستقل",
              "en": "Maximum exposure"
            },
            {
              "ar": "جزء سقف الضمان فوق الالتزام المثبت",
              "en": "Guarantee ceiling above recognised liability"
            }
          ],
          "why": {
            "ar": "اشرح طبيعة التوريق وغرضه وحجمه وتمويله إن توافرت؛ اعرض الأصول 80,000 والالتزامات 6,000 وبنود القوائم منفصلة، والتعرض الأقصى الإجمالي 130,000 ومكوناته. لا تضف 6,000 مرة ثانية إلى 50,000 ولا تساوِ التعرض بخسارة متوقعة أو قيد.",
            "en": "Explain securitisation nature, purpose, size and funding when data available; show assets 80,000, liabilities 6,000 and statement lines separately, gross max exposure 130,000 and components. Do not add 6,000 again to 50,000 or equate max exposure with expected loss or journal."
          }
        },
        {
          "steps": [
            {
              "ar": "دخل الرعاية",
              "en": "Sponsorship income"
            },
            {
              "ar": "قيمة الأصول المحولة عند التحويل",
              "en": "Carrying amount at transfer"
            },
            {
              "ar": "الدعم الطوعي",
              "en": "Voluntary support"
            }
          ],
          "why": {
            "ar": "كيان الرعاية: وصف طريقة التحديد (تصميم البرنامج وتسويقه)، دخل 20,000 مفصولًا حسب النوع 12,000 و8,000، والأصول المحولة 210,000 في جدول. الكيان الآخر: نوع ومقدار 20,000 دعم وأسبابه، والنية الإضافية غير المحددة. لا تفترض أن غياب المصلحة الحالية يلغي مخاطر الرعاية، ولا قيد جديد.",
            "en": "Sponsored entity: identify sponsorship method (programme design and marketing), income 20,000 split 12,000/8,000 by type, transferred assets CA 210,000 in table. Other entity: type and amount 20,000 voluntary support, reasons and unspecified future intention. No current interest does not eliminate sponsorship risk; no new journal."
          }
        }
      ],
      "exam": {
        "ar": "اكتب مقتطف الإفصاح المطلوب مع المبالغ الصحيحة والأساس الذي أُعدت عليه؛ لا تخترع قيدًا لمجرد الإفصاح.",
        "en": "Draft the required note extract with the correct amounts and preparation basis; do not invent a journal merely for disclosure."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
