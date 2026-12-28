import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IAS 24 workbook, issued IAS 24 and current ACCA DipIFR Dec 2026–Jun 2027 examinable documents/study guide section C5. Recognition follows underlying standards, not IAS 24. */
export const ias24Topics = [
  {
    "sheet": {
      "id": "ias24-objective-scope",
      "title": {
        "ar": "الهدف ونطاق الإفصاح",
        "en": "Objective and scope"
      },
      "summary": {
        "ar": "IAS 24 يلفت مستخدم القوائم إلى إمكانية تأثر النتائج والمركز المالي بالعلاقات والمعاملات والأرصدة والالتزامات التعاقدية مع الأطراف ذات العلاقة؛ ليس معيار قياس شاملًا.",
        "en": "IAS 24 alerts users to possible effects of relationships, transactions, balances and commitments with related parties; it is not a general measurement standard."
      },
      "rules": [
        {
          "title": {
            "ar": "جوهر العلاقة",
            "en": "Substance of relationship"
          },
          "detail": {
            "ar": "عند تحديد طرف ذي علاقة راع جوهر العلاقة لا شكلها القانوني وحده. قد تؤثر العلاقة حتى لو لم تحدث معاملة أو لم يفرض سعر.",
            "en": "Assess substance of relationship, not legal form alone. Relationship may influence entity even absent transaction or price charged."
          },
          "ref": "IAS 24:5–10"
        },
        {
          "title": {
            "ar": "تعريف المعاملة",
            "en": "Transaction definition"
          },
          "detail": {
            "ar": "نقل موارد أو خدمات أو التزامات بين المنشأة المعدة للتقرير وطرف ذي علاقة سواء فرض سعر أم لا.",
            "en": "Transfer of resources, services or obligations between reporting entity and related party regardless of whether price charged."
          },
          "ref": "IAS 24:9"
        },
        {
          "title": {
            "ar": "القياس والإفصاح",
            "en": "Recognition and disclosure"
          },
          "detail": {
            "ar": "يُطبق معيار المعاملة المختص على الاعتراف والقياس، ثم IAS 24 على الإفصاح. لا يفرض هذا المعيار تعديل كل معاملة مرتبطة إلى القيمة العادلة تلقائيًا.",
            "en": "Apply applicable transaction standard for recognition/measurement, then IAS 24 disclosures. IAS 24 does not automatically remeasure every related transaction to FV."
          },
          "ref": "IAS 24:1–3,18"
        }
      ],
      "flow": [
        {
          "ar": "حدد وحدة التقرير والطرف.",
          "en": "Identify reporting entity and counterparty."
        },
        {
          "ar": "اختبر العلاقة والمعاملة ولو مجانًا.",
          "en": "Test relationship and transaction even if free."
        },
        {
          "ar": "طبق معيار الاعتراف ثم الإفصاح.",
          "en": "Apply recognition standard then disclosure."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "معاملة بلا مقابل",
            "en": "No-price transaction"
          },
          "treatment": {
            "ar": "قد تكون متعلقة وتحتاج إفصاحًا.",
            "en": "May be related and require disclosure."
          },
          "ref": "IAS 24:9"
        },
        {
          "item": {
            "ar": "بيع عادي لطرف مرتبط",
            "en": "Ordinary sale to related party"
          },
          "treatment": {
            "ar": "معيار الإيراد للقياس وIAS 24 للإفصاح.",
            "en": "Revenue standard measures; IAS 24 discloses."
          },
          "ref": "IAS 24:18"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "بيع للمالك المسيطر بعقد صحيح",
            "en": "Valid sale to controlling owner"
          },
          "prompt": {
            "ar": "شركة تبيع معدات ضمن مخزونها إلى شركة مالكة مسيطرة لها مقابل 80,000 ريال مؤجلة، تكلفة المخزون 50,000. شروط IFRS 15 للاعتراف متحققة، سعر المعاملة 80,000 بلا عناصر تمويل أو توزيعات ملكية أو بنود أخرى، لا تحصيل بعد. السعر السوقي التقريبي 85,000 لكن لا دليل على مكون آخر. المطلوب قيد البيع في القوائم المنفصلة ومعلومات IAS 24، لا قيد تجميع.",
            "en": "Company sells equipment held as inventory to its controlling corporate owner for SAR 80,000 on credit; inventory cost 50,000. IFRS 15 recognition criteria met, transaction price 80,000 no financing, owner distribution or other component, no collection yet. Approximate market price 85,000 but no evidence of other component. Journal sale in separate statements and IAS 24 information; no consolidation journal requested."
          },
          "calculation": [
            {
              "math": "80,000"
            },
            {
              "math": "80,000 − 50,000 = 30,000"
            },
            {
              "math": "80,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "ذمم طرف ذي علاقة",
                "en": "Related-party receivable"
              },
              "debit": 80000,
              "credit": 0
            },
            {
              "account": {
                "ar": "الإيراد",
                "en": "Revenue"
              },
              "debit": 0,
              "credit": 80000
            },
            {
              "account": {
                "ar": "تكلفة المبيعات",
                "en": "Cost of sales"
              },
              "debit": 50000,
              "credit": 0
            },
            {
              "account": {
                "ar": "المخزون",
                "en": "Inventory"
              },
              "debit": 0,
              "credit": 50000
            }
          ],
          "ref": "IAS 24:18,23; IFRS 15; IAS 2"
        }
      ],
      "takeaways": [
        {
          "ar": "الإفصاح لا يستبدل الاعتراف.",
          "en": "Disclosure does not replace recognition."
        },
        {
          "ar": "غياب السعر لا يلغي العلاقة.",
          "en": "Absence of price does not remove relationship."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المستخدم يحتاج معرفة أثر النفوذ على الصفقات.",
          "en": "Users need know influence on transactions."
        },
        "trap": {
          "ar": "لا تنشئ قيد تقييم عام من IAS 24 وحده.",
          "en": "Do not invent blanket valuation adjustment from IAS 24 alone."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "مبلغ الإيراد",
              "en": "Recognised revenue"
            },
            {
              "ar": "مجمل الربح",
              "en": "Gross profit"
            },
            {
              "ar": "الرصيد المستحق",
              "en": "Outstanding receivable"
            }
          ],
          "why": {
            "ar": "القيود من IFRS 15 وIAS 2، لا IAS 24؛ إفصاح العلاقة والبيع 80,000 والرصيد وشروطه والضمانات والمخصصات عند انطباقها. لا رفع الإيراد إلى 85,000 لمجرد IAS 24، ولا يجوز الادعاء أنه بسعر السوق دون إثبات. في التجميع يعالج الداخلي وفق IFRS 10.",
            "en": "Entries under IFRS 15 and IAS 2, not IAS 24; disclose relationship, sale 80,000, balance/terms/security/allowance as applicable. Do not increase revenue to 85,000 merely under IAS 24 or assert arm's length without evidence. Consolidation intragroup elimination follows IFRS 10."
          }
        }
      ],
      "exam": {
        "ar": "SHOW المبلغ حسب المعيار المختص ثم EXPLAIN الإفصاح.",
        "en": "SHOW amount under applicable standard then EXPLAIN disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias24-person-family-kmp",
      "title": {
        "ar": "الأشخاص والعائلة والإدارة العليا",
        "en": "Persons, close family and KMP"
      },
      "summary": {
        "ar": "الشخص أو أحد المقربين من عائلته طرف مرتبط إذا كان الشخص يسيطر أو يشارك في السيطرة أو له تأثير مهم أو عضوًا في الإدارة العليا للمنشأة أو أمها.",
        "en": "A person or close family member related if person controls/jointly controls, significantly influences or is KMP of reporting entity or its parent."
      },
      "rules": [
        {
          "title": {
            "ar": "الإدارة العليا KMP",
            "en": "KMP"
          },
          "detail": {
            "ar": "أشخاص لديهم سلطة ومسؤولية التخطيط وتوجيه ومراقبة أنشطة المنشأة مباشرة أو غير مباشرة، بمن فيهم أي مدير عضو مجلس إدارة تنفيذيًا أو غير تنفيذي.",
            "en": "Persons with authority/responsibility for planning, directing and controlling activities directly/indirectly, including any director executive or non-executive."
          },
          "ref": "IAS 24:9"
        },
        {
          "title": {
            "ar": "المقربون من العائلة",
            "en": "Close family"
          },
          "detail": {
            "ar": "أفراد يتوقع أن يؤثروا في الشخص أو يتأثروا به في التعامل مع المنشأة؛ تشمل أبناؤه وزوجه/شريك حياته وأبناء الزوج/الشريك ومعاليه أو معالي الزوج/الشريك. القائمة لا تمنع أقارب آخرين إذا تحقّق معيار التأثير حسب الوقائع.",
            "en": "Family members expected to influence or be influenced by person in dealings with entity; include children, spouse/domestic partner, children of spouse/partner, and dependants of either. Other relatives may qualify if influence test met on facts."
          },
          "ref": "IAS 24:9"
        },
        {
          "title": {
            "ar": "الملكية والتأثير",
            "en": "Control and influence"
          },
          "detail": {
            "ar": "الشخص الذي يسيطر أو يشارك في السيطرة أو يمتلك تأثيرًا مهمًا على المنشأة مرتبط؛ KMP للمنشأة أو الأم مرتبط أيضًا. اختبر الحقوق لا المسمى الوظيفي أو الحصة وحدها.",
            "en": "Person controlling/jointly controlling or significantly influencing entity related; KMP of entity or parent also related. Assess rights, not just job label or share count."
          },
          "ref": "IAS 24:9(a)"
        }
      ],
      "flow": [
        {
          "ar": "حدد سلطة الشخص الحقيقية.",
          "en": "Identify person’s actual authority."
        },
        {
          "ar": "افحص العائلة والتأثير المتوقع.",
          "en": "Assess family/influence."
        },
        {
          "ar": "انظر لكيانات يسيطر عليها المرتبط.",
          "en": "Consider entities related person controls."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "عضو مجلس غير تنفيذي",
            "en": "Non-executive director"
          },
          "treatment": {
            "ar": "KMP وفق التعريف.",
            "en": "KMP under definition."
          },
          "ref": "IAS 24:9"
        },
        {
          "item": {
            "ar": "موظف إداري بلا سلطة KMP",
            "en": "Administrative employee, not KMP"
          },
          "treatment": {
            "ar": "لا ارتباط تلقائيًا.",
            "en": "Not automatically related."
          },
          "ref": "IAS 24:9"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مورد يسيطر عليه زوج مدير غير تنفيذي",
            "en": "Supplier controlled by director's spouse"
          },
          "prompt": {
            "ar": "مدير غير تنفيذي في الشركة لا يملك أسهمًا. زوجته تسيطر على مورد مستقل قانونيًا. اشترت الشركة منه مخزونًا 240,000 ريال وسددت 200,000، رصيد أول الفترة صفر. موظف آخر مسؤول عن مشتريات روتينية لا سلطة تخطيط أو توجيه أو سيطرة وليس قريبًا؛ متجره الخاص باع 50,000 للشركة. جميع القيود مثبتة. كان تعامل المتجر العادي دون روابط أخرى. حدد الإفصاح المرتبط.",
            "en": "Non-executive director owns no shares. Spouse controls legally separate supplier. Company purchased inventory from supplier SAR 240,000, paid 200,000, nil opening balance. Another routine procurement employee lacks planning/directing/control authority, not family; own shop sold 50,000 to entity. All posted. Normal shop transaction no other connections. Identify related disclosure."
          },
          "calculation": [
            {
              "math": "240,000"
            },
            {
              "math": "240,000 − 200,000 = 40,000"
            },
            {
              "math": "50,000"
            }
          ],
          "journals": [],
          "ref": "IAS 24:9(a)(iii),9(b)(vi),18"
        },
        {
          "title": {
            "ar": "تأثير مهم وعائلة وأفراد آخرون",
            "en": "Significant influence, family and other persons"
          },
          "prompt": {
            "ar": "فرد X يملك 25% من حقوق التصويت ولديه تمثيل ومشاركة في القرارات تؤكد التأثير المهم، لا سيطرة. ابنه البالغ يسيطر على شركة صيانة باعت للشركة 70,000 ريال. شقيق X لا يتوقع تأثير متبادل في معاملات المنشأة ولا سلطة أو علاقة أخرى، باع خدمات 20,000. دفعت مبالغ المعاملتين كلها، سبق إثباتها. حدد معاملات الإفصاح.",
            "en": "Individual X holds 25% voting rights and board participation confirming significant influence, not control. Adult son controls maintenance company selling services SAR 70,000 to entity. X's sibling not expected to influence/be influenced in dealings and has no other relevant authority/connection, sold services 20,000. All paid and posted. Identify transactions for related disclosure."
          },
          "calculation": [
            {
              "math": "70,000"
            },
            {
              "math": "70,000 − 70,000 = 0"
            }
          ],
          "journals": [],
          "ref": "IAS 24:9(a)(ii),9(b)(vi),18; IAS 28:5–6"
        }
      ],
      "takeaways": [
        {
          "ar": "عضوية مجلس الإدارة تشمل غير التنفيذي.",
          "en": "Board directors include non-executives."
        },
        {
          "ar": "صلة القرابة قد تتجاوز القائمة المذكورة حسب التأثير.",
          "en": "Close family can extend to other relatives based on influence."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الهدف كشف سلطة وتأثير قد يغيران شروط التعامل.",
          "en": "Purpose is identifying authority/influence that may alter dealings."
        },
        "trap": {
          "ar": "لا تعتبر كل موظف إدارة عليا.",
          "en": "Not every employee is KMP."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "مشتريات المورد المرتبط",
              "en": "Related supplier purchases"
            },
            {
              "ar": "الرصيد المستحق",
              "en": "Outstanding balance"
            },
            {
              "ar": "المتجر غير المرتبط",
              "en": "Unrelated shop transactions excluded"
            }
          ],
          "why": {
            "ar": "المدير غير التنفيذي KMP وزوجته قريبة، والمورد تحت سيطرتها مرتبط. لا ارتباط لمجرد عمل موظف مشتريات بلا سلطة KMP. أفصح عن 240,000 و40,000 وشروط الرصيد. لا تكرر القيود.",
            "en": "Non-executive director is KMP; spouse close family; controlled supplier related. Routine employee not related just due employment. Disclose 240,000 and 40,000 with terms. No duplicate entries."
          }
        },
        {
          "steps": [
            {
              "ar": "معاملة شركة الابن",
              "en": "Son-controlled company"
            },
            {
              "ar": "الرصيد الختامي",
              "en": "Closing balance"
            }
          ],
          "why": {
            "ar": "X ذو تأثير مهم مرتبط، وابنه داخل تعريف الأسرة، وشركته التي يسيطر عليها طرف مرتبط. الشقيق قد يكون مرتبطًا إذا تحققت وقائع التأثير لكن غير متحققة هنا؛ 20,000 ليست إفصاح طرف مرتبط. يُفصح عن المعاملة رغم الرصيد صفر.",
            "en": "X significantly influential related; child is defined close family and controlled company related. Sibling could qualify on influence facts but not here; 20,000 not related disclosure. Disclose transaction despite nil balance."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN مسار العلاقة ثم SHOW المعاملات والأرصدة.",
        "en": "EXPLAIN link then SHOW transactions and balances."
      }
    }
  },
  {
    "sheet": {
      "id": "ias24-entity-relationships",
      "title": {
        "ar": "العلاقات بين المنشآت",
        "en": "Relationships between entities"
      },
      "summary": {
        "ar": "تُختبر كل منشأة مقابل المنشأة المعدة للتقرير وفق مسارات المجموعة والزمالة والترتيبات المشتركة والأشخاص المرتبطين وخطط المنافع وخدمات الإدارة العليا.",
        "en": "Assess each entity relative to reporting entity through group, associate, joint arrangement, related persons, benefit plans and management service paths."
      },
      "rules": [
        {
          "title": {
            "ar": "المجموعة والزمالة",
            "en": "Group and associates"
          },
          "detail": {
            "ar": "الأم والتابعة والتابعة الشقيقة في مجموعة واحدة أطراف مرتبطة؛ الزميلة أو المشروع المشترك للمنشأة أو لعضو من مجموعتها مرتبط أيضًا.",
            "en": "Parent, subsidiary and fellow subsidiary in same group related; associate or joint venture of entity or member of its group also related."
          },
          "ref": "IAS 24:9(b)(i)–(ii)"
        },
        {
          "title": {
            "ar": "علاقات طرف ثالث",
            "en": "Third-entity links"
          },
          "detail": {
            "ar": "مشروعان مشتركان للطرف الثالث نفسه مرتبطان؛ وكذلك مشروع مشترك لطرف ثالث وزميلة له. لكن مجرد زميلتين لنفس المستثمر لا يكفي وحده.",
            "en": "Both JVs of same third party related; JV of third party and associate of that same third party also related. Mere fellow associates of same investor alone insufficient."
          },
          "ref": "IAS 24:9(b)(iii)–(iv)"
        },
        {
          "title": {
            "ar": "الأشخاص والخطط والإدارة",
            "en": "Persons, plans and management"
          },
          "detail": {
            "ar": "تشمل المنشأة التي يسيطر أو يشارك في السيطرة عليها شخص مرتبط حسب (a). كذلك المنشأة التي يمتلك شخص مسيطر أو مشارك في السيطرة على المنشأة المعدة للتقرير تأثيرًا مهمًا عليها أو هو KMP فيها أو أمها. خطة منافع ما بعد الخدمة لموظفي المنشأة أو منشأة مرتبطة طرف مرتبط؛ وكذلك منشأة (أو عضو مجموعتها) تقدم KMP للمنشأة أو أمها.",
            "en": "Includes entity controlled/jointly controlled by person related under (a). Also entity on which person controlling/jointly controlling reporting entity has significant influence or is KMP of that entity/parent. Post-employment plan for reporting or related entity employees is related; so is entity or group member providing KMP services to reporting entity or parent."
          },
          "ref": "IAS 24:9(b)(v)–(viii)"
        }
      ],
      "flow": [
        {
          "ar": "ارسم المجموعة والروابط المباشرة.",
          "en": "Map group and direct links."
        },
        {
          "ar": "افحص علاقات الطرف الثالث والأشخاص.",
          "en": "Assess third-party and person paths."
        },
        {
          "ar": "افحص خطط المنافع وخدمات KMP.",
          "en": "Assess benefit plans/KMP services."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "زميلة ومشروع مشترك لنفس المستثمر",
            "en": "Associate and JV of same investor"
          },
          "treatment": {
            "ar": "مرتبطان.",
            "en": "Related."
          },
          "ref": "IAS 24:9(b)(iv)"
        },
        {
          "item": {
            "ar": "زميلتان لنفس المستثمر فقط",
            "en": "Fellow associates only"
          },
          "treatment": {
            "ar": "لا يستوفيان بمجرد اشتراك المستثمر.",
            "en": "Not related merely by common investor."
          },
          "ref": "IAS 24:9(b)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "روابط المجموعة والاستثمار",
            "en": "Group and investor relationships"
          },
          "prompt": {
            "ar": "تعد S قوائمها المنفصلة. تتحكم P في S وT، وتمارس P تأثيرًا مهمًا على A، وسيطرة مشتركة في JV. اشترت S خدمات من T بـ80,000 ريال، ومن A بـ40,000 ومن JV بـ20,000، وكلها مثبتة ومدفوعة. ما تعرفه فقط يكفي لهذه الحالات؛ حدد إجمالي التعاملات المرتبطة لكن افصل فئات الإفصاح.",
            "en": "S prepares separate statements. P controls S and T, significantly influences A and jointly controls JV. S bought services from T SAR 80,000, A 40,000 and JV 20,000, all posted/paid. Facts sufficient; identify total related transactions but separate disclosure categories."
          },
          "calculation": [
            {
              "math": "80,000"
            },
            {
              "math": "40,000"
            },
            {
              "math": "20,000"
            },
            {
              "math": "80,000 + 40,000 + 20,000 = 140,000"
            }
          ],
          "journals": [],
          "ref": "IAS 24:9(b)(i)–(ii),19"
        },
        {
          "title": {
            "ar": "المشروع المشترك والزميلتان",
            "en": "Joint venture and fellow associates"
          },
          "prompt": {
            "ar": "المستثمر I له زميلتان A وB (تأثير مهم فقط في كل منهما) وله مشروع مشترك J يسيطر عليه مشتركًا. A باعت خدمات إلى B بقيمة 35,000 ريال وإلى J بقيمة 65,000، مدفوعة ومثبتة. لا روابط أخرى. من منظور A حدد المعاملات الواجب الإفصاح عنها باعتبارها ذات علاقة.",
            "en": "Investor I has associates A and B (significant influence only in each) and joint venture J. A sold services to B SAR 35,000 and J SAR 65,000, paid/posted. No other links. From A perspective identify related-party transactions."
          },
          "calculation": [
            {
              "math": "65,000"
            },
            {
              "math": "35,000"
            },
            {
              "math": "65,000 − 65,000 = 0"
            }
          ],
          "journals": [],
          "ref": "IAS 24:9(b)(iv),18"
        }
      ],
      "takeaways": [
        {
          "ar": "العلاقة قد تمر عبر عضو المجموعة.",
          "en": "Relationship may arise through group member."
        },
        {
          "ar": "لا تعمم كل استثمار مشترك في مستثمر واحد.",
          "en": "Do not generalise common investor to all investees."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "خريطة الروابط تمنع تفويت الأطراف غير المباشرة.",
          "en": "Mapping avoids missing indirect related parties."
        },
        "trap": {
          "ar": "مجرد زميلتين ليس كمشروعين مشتركين.",
          "en": "Fellow associates not equivalent to fellow JVs."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "تابعة شقيقة",
              "en": "Fellow subsidiary"
            },
            {
              "ar": "زميلة عضو المجموعة",
              "en": "Associate of group member"
            },
            {
              "ar": "مشروع مشترك لعضو المجموعة",
              "en": "JV of group member"
            },
            {
              "ar": "الإجمالي للمصالحة",
              "en": "Total reconciliation"
            }
          ],
          "why": {
            "ar": "كلها مرتبطة بـS؛ T عضو نفس المجموعة، A وJV روابط عضو من مجموعتها. الإفصاح يفصل بحسب الفئات الملائمة حسب IAS 24:19، لا مجرد مبلغ إجمالي، ولا تكرر مصروفات مثبتة.",
            "en": "All related to S: T same group, A/JV links through group member. Disclose in appropriate categories under IAS 24:19, not just total, and do not duplicate posted expense."
          }
        },
        {
          "steps": [
            {
              "ar": "قرابة زميلة ومشروع مشترك",
              "en": "Associate/JV link"
            },
            {
              "ar": "زميلتان فقط",
              "en": "Fellow associates alone excluded"
            },
            {
              "ar": "الرصيد المرتبط",
              "en": "Related closing balance"
            }
          ],
          "why": {
            "ar": "A وJ زميلة ومشروع مشترك لنفس الطرف الثالث I فتربطهما (iv). A وB مجرد زميلتين لنفس المستثمر، لا يكفي هذا وحده. إفصاح A عن 65,000 رغم ختام صفر.",
            "en": "A and J are associate/JV of same third party I and related under (iv). A/B merely fellow associates insufficient alone. A discloses 65,000 despite nil closing balance."
          }
        }
      ],
      "exam": {
        "ar": "SHOW خريطة العلاقة والفئة والمبلغ.",
        "en": "SHOW relationship path, category and amount."
      }
    }
  },
  {
    "sheet": {
      "id": "ias24-exclusions",
      "title": {
        "ar": "الحالات التي لا تكفي لإثبات العلاقة",
        "en": "Cases insufficient to establish relationship"
      },
      "summary": {
        "ar": "بعض العلاقات التجارية أو الإدارية لا تجعل الأطراف مرتبطة بمجرد وجودها؛ اختبر كامل شروط التعريف.",
        "en": "Certain business/management links are insufficient on their own; assess full definition."
      },
      "rules": [
        {
          "title": {
            "ar": "مدير مشترك",
            "en": "Common director"
          },
          "detail": {
            "ar": "منشأتان لا تصبحان مرتبطتين لمجرد مدير أو KMP مشترك، أو تأثير مهم لعضو KMP في إحدى المنشأتين على الأخرى دون شروط تعريف أخرى.",
            "en": "Two entities not related merely by common director/KMP, or significant influence by a KMP of one over other, absent other definition links."
          },
          "ref": "IAS 24:11(a)"
        },
        {
          "title": {
            "ar": "مشاركان في JV",
            "en": "Co-venturers"
          },
          "detail": {
            "ar": "مجرد اشتراك منشأتين في السيطرة المشتركة على مشروع مشترك لا يجعلهما مرتبطتين مع بعضهما.",
            "en": "Two venturers not related merely because they share joint control of a JV."
          },
          "ref": "IAS 24:11(b)"
        },
        {
          "title": {
            "ar": "العلاقات التجارية",
            "en": "Commercial relationships"
          },
          "detail": {
            "ar": "الممولون والنقابات والمرافق العامة والدوائر الحكومية غير المسيطرة أو ذات التأثير المهم لا تصبح مرتبطة فقط بتعاملها المعتاد. عميل/مورد كبير أو وكيل يعتمد عليه اقتصاديًا ليس مرتبطًا بمجرد الاعتماد.",
            "en": "Finance providers, unions, public utilities, government bodies without control/joint control/significant influence not related solely by normal dealings. Major customer/supplier/distributor/agent economically depended upon not related merely due dependence."
          },
          "ref": "IAS 24:11(c)–(d)"
        }
      ],
      "flow": [
        {
          "ar": "حدد الرابط المفترض.",
          "en": "Identify alleged link."
        },
        {
          "ar": "اختبر هل يقع ضمن الاستثناء وحده.",
          "en": "Test if link alone insufficient."
        },
        {
          "ar": "ابحث عن مسار آخر يحقق التعريف.",
          "en": "Look for other qualifying path."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مدير مشترك فقط",
            "en": "Common director only"
          },
          "treatment": {
            "ar": "لا ارتباط تلقائيًا.",
            "en": "No automatic relation."
          },
          "ref": "IAS 24:11(a)"
        },
        {
          "item": {
            "ar": "اعتماد اقتصادي فقط",
            "en": "Economic dependence only"
          },
          "treatment": {
            "ar": "لا ارتباط تلقائيًا.",
            "en": "No automatic relation."
          },
          "ref": "IAS 24:11(d)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "معاملات كبيرة ليست علاقات تلقائية",
            "en": "Large dealings do not automatically qualify"
          },
          "prompt": {
            "ar": "شركة A اشترت من مورد B مبلغ 600,000 ريال يمثل 80% من مشترياتها. اشتركت مع C في سيطرة مشروع مشترك، وتبادلت خدمات معها 100,000. شركة D لها مدير واحد مشترك مع A دون سيطرة/تأثير آخر، ومعاملاتها 40,000. بنك E موّلها بقرض سوقي 500,000 ضمن نشاطه المعتاد ولا يسيطر أو يؤثر مهمًا. لا روابط أخرى. حدد معاملات IAS 24 دون قيود.",
            "en": "A bought from supplier B SAR 600,000 representing 80% of purchases. Shares joint control of JV with C and services between A/C 100,000. D has one common director with A, no other control/influence, dealings 40,000. Bank E lent 500,000 at market in normal finance business and lacks control/significant influence. No other links. Identify IAS 24 transactions, no entries."
          },
          "calculation": [
            {
              "math": "600,000 ÷ 80% = 750,000"
            },
            {
              "math": "0"
            }
          ],
          "journals": [],
          "ref": "IAS 24:11"
        }
      ],
      "takeaways": [
        {
          "ar": "استثناء الرابط وحده لا يمنع علاقة أخرى مؤهلة.",
          "en": "Insufficient link alone does not exclude another qualifying relationship."
        },
        {
          "ar": "لا يوجد حد نسبة تعامل يخلق علاقة آليًا.",
          "en": "No automatic transaction-share threshold for related status."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "القياس القانوني والتجاري ليس بديلًا عن السيطرة والتأثير المحددين.",
          "en": "Legal/commercial association is not equivalent to specified control/influence."
        },
        "trap": {
          "ar": "لا تخلط أهمية المبلغ مع تعريف الطرف.",
          "en": "Do not confuse material amount with related-party definition."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إجمالي المشتريات الدال على الاعتماد",
              "en": "Total purchases implied"
            },
            {
              "ar": "المعاملات المشمولة من الأطراف المذكورة",
              "en": "Qualifying related dealings among listed"
            }
          ],
          "why": {
            "ar": "لا يكفي الاعتماد 80% أو الاشتراك في JV أو المدير المشترك أو التمويل السوقي وحده. قد تتطلب بنود جوهرية إفصاحًا بموجب معايير أخرى مثل تركّز مخاطر المورد/التمويل، لا IAS 24 لهذه العلاقات وحدها.",
            "en": "80% dependence, co-venture, common director and market finance alone insufficient. Material items may require other-standard disclosure e.g. concentration/funding risks, not IAS 24 on these links alone."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN لماذا الرابط وحده غير كافٍ.",
        "en": "EXPLAIN why link alone insufficient."
      }
    }
  },
  {
    "sheet": {
      "id": "ias24-parent-control",
      "title": {
        "ar": "الأم والسيطرة النهائية دون معاملات",
        "en": "Parent and ultimate control without transactions"
      },
      "summary": {
        "ar": "يجب الإفصاح عن الأم والطرف المسيطر النهائي ولو لم تحدث معاملات؛ وإذا لم ينتج أي منهما قوائم عامة متاحة فيلزم اسم أقرب أم أعلى تنتجها.",
        "en": "Disclose parent and ultimate controlling party even if no transactions; if neither produces publicly available consolidated statements, name next most senior parent that does."
      },
      "rules": [
        {
          "title": {
            "ar": "العلاقات دون معاملة",
            "en": "Relationship without transactions"
          },
          "detail": {
            "ar": "يفصح عن علاقات الأم وتوابعها بغض النظر عن وجود معاملات. اسم الأم والطرف المسيطر النهائي إذا كان مختلفًا.",
            "en": "Parent/subsidiary relationships disclosed irrespective of transactions. Name parent and ultimate controlling party if different."
          },
          "ref": "IAS 24:13–14"
        },
        {
          "title": {
            "ar": "الأم الأعلى",
            "en": "Next senior parent"
          },
          "detail": {
            "ar": "إذا لم تنتج الأم ولا الطرف المسيطر النهائي قوائم مجمعة متاحة للاستخدام العام، أفصح أيضًا عن اسم أقرب أم أعلى تنتج تلك القوائم، إن وجدت.",
            "en": "If neither parent nor ultimate controlling party produces publicly available consolidated statements, also name next most senior parent that does, if any."
          },
          "ref": "IAS 24:13"
        },
        {
          "title": {
            "ar": "منفصلة ومجمعة",
            "en": "Separate and consolidated"
          },
          "detail": {
            "ar": "المعاملات والأرصدة داخل المجموعة تظهر في القوائم المنفصلة إن انطبقت الإفصاحات؛ تلغى عادة في المجمع وفق IFRS 10، باستثناء معاملات الاستثمار مع التوابع المقاسة FVTPL وفق الاستثناءات. تبقى إفصاحات طبيعة الأم والسيطرة.",
            "en": "Intragroup transactions/balances disclosed in entity separate statements where applicable; generally eliminated in consolidated statements under IFRS 10 except investment entity transactions with subsidiaries measured FVTPL. Parent/control relationship disclosure remains."
          },
          "ref": "IAS 24:3–4,13; IFRS 10:B86"
        }
      ],
      "flow": [
        {
          "ar": "حدد المباشرة والنهائية.",
          "en": "Identify immediate and ultimate parent/control."
        },
        {
          "ar": "اختبر القوائم العامة للأمهات.",
          "en": "Check public consolidated statements."
        },
        {
          "ar": "ميز منظور العرض.",
          "en": "Distinguish reporting perspective."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "لا معاملات",
            "en": "No transactions"
          },
          "treatment": {
            "ar": "العلاقة الأم/التابعة تزال واجبة الإفصاح.",
            "en": "Parent relationship still disclosed."
          },
          "ref": "IAS 24:13"
        },
        {
          "item": {
            "ar": "داخل المجموعة",
            "en": "Intragroup"
          },
          "treatment": {
            "ar": "قيود الإلغاء من IFRS 10 لا من IAS 24.",
            "en": "Eliminations from IFRS 10, not IAS 24."
          },
          "ref": "IAS 24:4"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "سلسلة سيطرة دون مبيعات",
            "en": "Ownership chain with no dealings"
          },
          "prompt": {
            "ar": "S تابعة مملوكة 100% لـH، وهي تابعة 100% لـM، والمسيطر النهائي فرد U يسيطر على M من خلال 60% حقوق تصويت فعلية. H لا تنشر قوائم مجمعة، U لا ينتج قوائم مجمعة عامة، وM تنشر قوائمها المجمعة العامة. S لم تتعامل ماليًا مع أي منهم في السنة. المطلوب الإفصاح عن أسماء العلاقات فقط.",
            "en": "S wholly owned by H, itself wholly owned by M; individual U ultimately controls M via effective 60% votes. H does not publish consolidated statements; U produces no public consolidated statements; M publishes its consolidated statements publicly. S no financial transactions with any this year. Identify relationship names to disclose only."
          },
          "calculation": [
            {
              "math": "H (100%)"
            },
            {
              "math": "U"
            },
            {
              "math": "M"
            }
          ],
          "journals": [],
          "ref": "IAS 24:13–14"
        }
      ],
      "takeaways": [
        {
          "ar": "الأم المباشرة ليست دائمًا المسيطر النهائي.",
          "en": "Immediate parent may differ from ultimate controller."
        },
        {
          "ar": "لا معاملات لا تعني غياب الإفصاح.",
          "en": "No transactions does not mean no disclosure."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المستخدم يحتاج معرفة هيكل السيطرة القابل للتأثير.",
          "en": "User needs visibility of controlling structure."
        },
        "trap": {
          "ar": "لا تخلط القوائم المنفصلة بالمجمعة.",
          "en": "Do not confuse separate and consolidated statements."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأم المباشرة",
              "en": "Immediate parent"
            },
            {
              "ar": "المسيطر النهائي",
              "en": "Ultimate controller"
            },
            {
              "ar": "الأم الأعلى ذات قوائم عامة",
              "en": "Next senior public-reporting parent"
            }
          ],
          "why": {
            "ar": "تذكر S اسم H وU وكذلك M لغياب القوائم العامة من الأولين. غياب المعاملات لا يسقط هذا الإفصاح، ولا ينشأ قيد من مجرد العلاقة.",
            "en": "S names H/U and additionally M because first two lack publicly available consolidated statements. Nil transactions do not remove relationship disclosure, no journal solely for relationship."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN السلسلة وأي أم أعلى واجبة الذكر.",
        "en": "EXPLAIN chain and required senior parent disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias24-transactions-balances",
      "title": {
        "ar": "المعاملات والأرصدة والالتزامات",
        "en": "Transactions, balances and commitments"
      },
      "summary": {
        "ar": "إذا حدثت معاملات مع الأطراف المرتبطة أظهر طبيعة العلاقة والمبالغ والأرصدة بما فيها الالتزامات التعاقدية والشروط والضمانات وخسائر الائتمان ذات الصلة.",
        "en": "Where transactions occurred, disclose nature of relationship, amounts, outstanding balances including commitments, terms/security and related credit losses."
      },
      "rules": [
        {
          "title": {
            "ar": "المبالغ والشروط",
            "en": "Amounts and terms"
          },
          "detail": {
            "ar": "أفصح على الأقل عن مبالغ المعاملات والأرصدة القائمة بما فيها الالتزامات التعاقدية وشروطها، هل مؤمنة وطبيعة المقابل عند التسوية، وتفاصيل أي ضمانات ممنوحة أو مستلمة.",
            "en": "Disclose at minimum transaction amounts, outstanding balances including commitments and terms, whether secured and nature of settlement consideration, and any guarantees given/received."
          },
          "ref": "IAS 24:18(a)–(b)"
        },
        {
          "title": {
            "ar": "الأرصدة المتعثرة",
            "en": "Doubtful balances"
          },
          "detail": {
            "ar": "أفصح عن مخصصات الديون المشكوك فيها المرتبطة بالأرصدة القائمة ومصروف الفترة للديون المعدومة أو المشكوك فيها. قياس ECL وفق IFRS 9 لا IAS 24.",
            "en": "Disclose provisions for doubtful debts related to outstanding balances and period expense for bad/doubtful debts. IFRS 9 measures ECL, not IAS 24."
          },
          "ref": "IAS 24:18(c)–(d); IFRS 9"
        },
        {
          "title": {
            "ar": "الفئات",
            "en": "Categories"
          },
          "detail": {
            "ar": "افصل الإفصاح عن الأم، الجهات ذات السيطرة المشتركة أو التأثير المهم على المنشأة، التوابع، الزميلات، المشاريع المشتركة التي تشاركها المنشأة، KMP للمنشأة أو أمها، والأطراف الأخرى المرتبطة.",
            "en": "Disclose separately parent, entities with joint control/significant influence over entity, subsidiaries, associates, JV in which entity joint venturer, KMP of entity/parent, and other related parties as specified."
          },
          "ref": "IAS 24:19"
        }
      ],
      "flow": [
        {
          "ar": "حدد نوع المعاملة والفئة.",
          "en": "Identify transaction and category."
        },
        {
          "ar": "صالح الرصيد والالتزام والضمان.",
          "en": "Reconcile balance, commitment and guarantee."
        },
        {
          "ar": "أظهر مخصص ومصروف الائتمان إن وجد.",
          "en": "Show doubtful allowance and expense where applicable."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "رصيد قائم",
            "en": "Outstanding balance"
          },
          "treatment": {
            "ar": "المبلغ والشروط والضمانات.",
            "en": "Amount, terms and security."
          },
          "ref": "IAS 24:18(b)"
        },
        {
          "item": {
            "ar": "التزام تعاقدي",
            "en": "Commitment"
          },
          "treatment": {
            "ar": "الإفصاح عن المبلغ وطبيعته لا إثبات تلقائي.",
            "en": "Disclose amount/nature, not automatic recognition."
          },
          "ref": "IAS 24:18,21(i)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مبيعات زميلة ومخصص وتعاقد مستقبلي",
            "en": "Associate sales, allowance and future commitment"
          },
          "prompt": {
            "ar": "منشأة تبيع لزميلتها: ذمة افتتاحية 40,000 ريال، مبيعات آجلة 200,000، تحصيل 150,000 ولا مردودات. الرصيد غير مضمون، تسوية نقدية 60 يومًا. مخصص ECL افتتاحي للزميلة 2,000 وختامي مطلوب 7,000 طبق IFRS 9 ولم يسجل فرق السنة بعد. عقد شراء مستقبلي ملزم 50,000 مع الزميلة لم تسلم أي سلع وغير مثقل بالخسائر؛ لا التزام محاسبي آخر أو ضمان. سجل فرق ECL فقط وأكمل بيانات الإفصاح.",
            "en": "Entity sells to associate: opening receivable SAR 40,000, credit sales 200,000, collections 150,000 and no returns. Unsecured, cash settlement 60 days. Associate allowance opening 2,000 and required closing 7,000 under IFRS 9, period movement not posted. Future binding purchase commitment 50,000 with associate, no delivery and not onerous; no other recognition obligation/guarantee. Journal ECL movement only and provide disclosures."
          },
          "calculation": [
            {
              "math": "40,000 + 200,000 − 150,000 = 90,000"
            },
            {
              "math": "7,000 − 2,000 = 5,000"
            },
            {
              "math": "90,000 − 7,000 = 83,000"
            },
            {
              "math": "50,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة ECL",
                "en": "ECL expense"
              },
              "debit": 5000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص الذمم",
                "en": "Receivable allowance"
              },
              "debit": 0,
              "credit": 5000
            }
          ],
          "ref": "IAS 24:18–19,21; IFRS 9; IAS 37"
        },
        {
          "title": {
            "ar": "خدمات بلا مقابل وضمان للطرف المرتبط",
            "en": "Free services and guarantee"
          },
          "prompt": {
            "ar": "شركة أم تقدم دعمًا استشاريًا لابنتها مجانًا، 300 ساعة، وقيمة تقديرية سوقية 200 ريال للساعة ليست فاتورة ولم يحدد معيار الاعتراف ما إذا كانت معاملة مالك أو أصل/مصروف. التابعة ضمنت أيضًا قرضًا لأمها بحد تعاقدي 100,000 ريال. المطلوب تحديد وقائع الإفصاح فقط؛ قياس الضمان أو الخدمة وفق المعايير المختصة يحتاج معطيات إضافية، ولا يُطلب قيد.",
            "en": "Parent provides subsidiary free advisory support, 300 hours with estimated market rate SAR 200/hour not invoiced; recognition standard application whether owner transaction or asset/expense not determined. Subsidiary also guarantees parent's loan with contractual maximum 100,000. Identify disclosure facts only; measuring service/guarantee under underlying standards requires more information, no journal requested."
          },
          "calculation": [
            {
              "math": "0"
            },
            {
              "math": "300 × 200 = 60,000"
            },
            {
              "math": "100,000"
            }
          ],
          "journals": [],
          "ref": "IAS 24:9,18,21(g)–(i); IFRS 9"
        }
      ],
      "takeaways": [
        {
          "ar": "الالتزام التعاقدي ليس بالضرورة رصيد خصم مثبتًا.",
          "en": "Commitment not necessarily recognised liability."
        },
        {
          "ar": "الضمانات والخدمات المجانية تدخل الإفصاح حسب الوقائع.",
          "en": "Guarantees and free services enter disclosures as applicable."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الهدف إظهار التعرض وليس فقط التدفقات النقدية.",
          "en": "Objective includes exposures not simply cash flows."
        },
        "trap": {
          "ar": "لا تسجل قيمة ضمان قصوى كخصم تلقائيًا.",
          "en": "Do not recognise maximum guarantee as automatic liability."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الذمة الإجمالية",
              "en": "Gross receivable"
            },
            {
              "ar": "مصروف ECL",
              "en": "ECL expense"
            },
            {
              "ar": "صافي الذمة",
              "en": "Net receivable"
            },
            {
              "ar": "التزام تعاقدي مستقبلي",
              "en": "Future commitment"
            }
          ],
          "why": {
            "ar": "المبيعات 200,000، الرصيد 90,000 إجمالي وصافي83,000 مع مخصص7,000 ومصروف5,000، شروط60 يومًا غير مضمون والتزام50,000. قيد ECL وفق IFRS9؛ العقد العادي غير المنفذ لا يثبت خصمًا لمجرد IAS24. لا تكرر قيد المبيعات.",
            "en": "Disclose sales 200,000, gross balance 90,000/net 83,000 with allowance 7,000 and expense 5,000; unsecured 60-day terms and commitment 50,000. ECL entry IFRS 9; ordinary executory contract not recognised as liability solely due IAS24. Do not duplicate revenue."
          }
        },
        {
          "steps": [
            {
              "ar": "سعر الخدمة المفروض",
              "en": "Price charged"
            },
            {
              "ar": "القيمة التقديرية الوصفية",
              "en": "Indicative descriptive value"
            },
            {
              "ar": "حد الضمان",
              "en": "Guarantee maximum"
            }
          ],
          "why": {
            "ar": "الخدمة معاملة رغم سعر صفر؛ صف الطبيعة والساعات والقيمة التقديرية فقط إذا موثوقة ومميزة عن المعترف به، والضمان وحده التعاقدي وشروطه. لا تفترض قيد 60,000 أو 100,000 لمجرد الإفصاح؛ قياس الضمان IFRS 9 أو معيار آخر بحسب الشروط، ومعالجة الخدمة تحتاج الوقائع.",
            "en": "Service still transaction at nil price; describe nature/hours and indicative value only if supported/distinguished from amount recognised, disclose guarantee limit/terms. Do not assume journal 60,000/100,000 solely for disclosure; guarantee measurement under IFRS 9 or other applicable standard, service accounting requires facts."
          }
        }
      ],
      "exam": {
        "ar": "SHOW مبالغ المعاملات والأرصدة والالتزامات والشروط.",
        "en": "SHOW transactions, balances, commitments and terms."
      }
    }
  },
  {
    "sheet": {
      "id": "ias24-kmp-compensation",
      "title": {
        "ar": "إفصاح تعويضات الإدارة العليا",
        "en": "KMP compensation disclosures"
      },
      "summary": {
        "ar": "أفصح إجمالي تعويضات KMP وعن فئاتها الخمس، مع استثناء محدود للخدمة المقدمة بواسطة منشأة إدارة أخرى.",
        "en": "Disclose KMP compensation total and five categories, with limited exception for KMP services provided by separate management entity."
      },
      "rules": [
        {
          "title": {
            "ar": "الفئات الخمس",
            "en": "Five categories"
          },
          "detail": {
            "ar": "منافع قصيرة الأجل؛ ما بعد الخدمة؛ طويلة الأجل الأخرى؛ إنهاء الخدمة؛ والمدفوعات على أساس الأسهم. تتضمن التعويضات منافع IAS 19 وIFRS 2 ومقابلًا مدفوعًا بالنيابة عن المنشأة؛ لا تشمل مصروفات شخصية لا تخص KMP وفق الوقائع.",
            "en": "Short-term benefits; post-employment; other long-term; termination; share-based payments. Compensation includes IAS 19 and IFRS 2 benefits and consideration paid on entity's behalf; excludes unrelated personal expenditure on facts."
          },
          "ref": "IAS 24:9,17"
        },
        {
          "title": {
            "ar": "الإجمالي حسب الفئة",
            "en": "Total by categories"
          },
          "detail": {
            "ar": "اعرض التعويض الكلي وتفصيل الفئات، وليس راتبًا نقديًا فقط. الاعتراف والقياس وفق IAS 19/IFRS 2؛ IAS 24 لا يحدد مصروفًا إضافيًا.",
            "en": "Disclose total and categories, not cash salaries alone. Recognition/measurement follows IAS 19/IFRS 2; IAS 24 creates no additional expense."
          },
          "ref": "IAS 24:17"
        },
        {
          "title": {
            "ar": "شركة الإدارة",
            "en": "Management entity"
          },
          "detail": {
            "ar": "إذا حصلت المنشأة على خدمات KMP من منشأة إدارة منفصلة، لا يلزم تفصيل تعويضات العاملين/المديرين المدفوعة أو المستحقة بواسطة منشأة الإدارة وفق فقرة17؛ لكن تفصح عن مبالغ خدمات KMP المشتراة من منشأة الإدارة وفق17A/18A.",
            "en": "If KMP services obtained from separate management entity, no requirement under para 17 to disclose compensation paid/payable by management entity to its employees/directors; disclose amounts incurred for KMP services provided by management entity under 17A/18A."
          },
          "ref": "IAS 24:17A,18A"
        }
      ],
      "flow": [
        {
          "ar": "حدد المستفيدين KMP.",
          "en": "Identify KMP recipients."
        },
        {
          "ar": "صنف كل منفعة في الفئة الصحيحة.",
          "en": "Classify each benefit."
        },
        {
          "ar": "افصل خدمات شركة الإدارة.",
          "en": "Separate outsourced KMP services."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مكافأة قصيرة",
            "en": "Short-term bonus"
          },
          "treatment": {
            "ar": "منافع قصيرة الأجل.",
            "en": "Short-term benefit."
          },
          "ref": "IAS 24:17(a)"
        },
        {
          "item": {
            "ar": "خدمة إدارة خارجية",
            "en": "External KMP services"
          },
          "treatment": {
            "ar": "مبلغ الخدمة منفصل لا تعويضات العاملين بالمنشأة الأخرى.",
            "en": "Service amount separate, not other entity employee compensation."
          },
          "ref": "IAS 24:17A,18A"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إجمالي التعويض وفئاته",
            "en": "Total and compensation categories"
          },
          "prompt": {
            "ar": "مديرو KMP في السنة: رواتب 400,000 ريال، مكافآت نقدية تستحق خلال 6 أشهر 60,000، مساهمات معاش 45,000، مكافآت خدمة طويلة 25,000، منافع إنهاء خدمة 30,000، مصروف IFRS2 مثبت 80,000. رواتب موظفين غير KMP 600,000، كل المبالغ سبق قياسها وإثباتها وفق المعايير. احسب إفصاح الفئات والإجمالي فقط.",
            "en": "KMP directors during year: salaries SAR 400,000, cash bonuses due within 6 months 60,000, pension benefits 45,000, long-service awards 25,000, termination benefits 30,000, posted IFRS2 expense 80,000. Non-KMP staff salaries 600,000; all amounts already measured/recognised under relevant standards. Compute disclosure categories/total only."
          },
          "calculation": [
            {
              "math": "400,000 + 60,000 = 460,000"
            },
            {
              "math": "45,000"
            },
            {
              "math": "25,000"
            },
            {
              "math": "30,000"
            },
            {
              "math": "80,000"
            },
            {
              "math": "460,000 + 45,000 + 25,000 + 30,000 + 80,000 = 640,000"
            }
          ],
          "journals": [],
          "ref": "IAS 24:17"
        },
        {
          "title": {
            "ar": "شركة إدارة خارجية وتعويض مباشر",
            "en": "Outsourced management and direct compensation"
          },
          "prompt": {
            "ar": "تستعين المنشأة بشركة M لتقديم خدمات KMP، أنفقت عليها 300,000 ريال في السنة وسددت 250,000؛ لا رصيد افتتاحي. M تدفع لموظفيها مكافآت 200,000 لا تتحملها المنشأة مباشرة. المنشأة لديها أيضًا عضو KMP مباشر براتب 70,000 ومكافأة قصيرة 10,000. الكل مثبت. حدد مبالغ الإفصاح ولا تجمع الخدمة كتعويض مباشر.",
            "en": "Entity obtains KMP services from management entity M, incurred SAR 300,000 during year, paid 250,000, no opening payable. M pays own staff remuneration 200,000 not paid directly by reporting entity. Entity also has directly employed KMP with salary 70,000 and short-term bonus 10,000. All posted. Identify disclosures without combining service fees as direct compensation."
          },
          "calculation": [
            {
              "math": "300,000"
            },
            {
              "math": "300,000 − 250,000 = 50,000"
            },
            {
              "math": "70,000 + 10,000 = 80,000"
            }
          ],
          "journals": [],
          "ref": "IAS 24:9(b)(viii),17A,18A"
        }
      ],
      "takeaways": [
        {
          "ar": "KMP ليس بالضرورة موظفًا داخليًا.",
          "en": "KMP may be externally provided."
        },
        {
          "ar": "الإعفاء يخص تعويض العاملين بشركة الإدارة لا رسوم الخدمة.",
          "en": "Exception covers management entity employee compensation, not fees."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الإفصاح يقيس نطاق المنافع لمن يوجه العمليات.",
          "en": "Disclosure shows benefits of those directing activities."
        },
        "trap": {
          "ar": "لا تضاعف رسوم شركة الإدارة وأجور موظفيها.",
          "en": "Do not double-count fees and management entity wages."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "قصيرة الأجل",
              "en": "Short-term"
            },
            {
              "ar": "ما بعد الخدمة",
              "en": "Post-employment"
            },
            {
              "ar": "طويلة الأجل الأخرى",
              "en": "Other long-term"
            },
            {
              "ar": "إنهاء الخدمة",
              "en": "Termination"
            },
            {
              "ar": "على أساس الأسهم",
              "en": "Share-based"
            },
            {
              "ar": "إجمالي KMP",
              "en": "KMP total"
            }
          ],
          "why": {
            "ar": "إجمالي 640,000 لا يتضمن رواتب 600,000 لموظفين غير KMP. اعرض الفئات الخمس منفصلة مع الإجمالي؛ لا يعاد تسجيل مصروفات مثبتة، ولا تقتصر على النقد.",
            "en": "Total 640,000 excludes ordinary non-KMP salaries 600,000. Disclose five categories separately plus total; no duplicate entries, not limited to cash."
          }
        },
        {
          "steps": [
            {
              "ar": "رسوم خدمات KMP",
              "en": "KMP service expense"
            },
            {
              "ar": "رصيد M القائم",
              "en": "Outstanding payable M"
            },
            {
              "ar": "تعويض KMP المباشر (قصير)",
              "en": "Direct KMP short-term compensation"
            }
          ],
          "why": {
            "ar": "M مرتبط لأنه مقدم KMP. اعرض 300,000 لخدمات شركة الإدارة وأرصدة 50,000 وشروطها حسب IAS24؛ لا يلزم الإفصاح عن 200,000 التي دفعتها M لموظفيها وفق 17A. أظهر 80,000 تعويضًا مباشرًا ضمن17، دون خلط الفئتين. لا قيد جديد.",
            "en": "M related as KMP provider. Disclose 300,000 management services and 50,000 balance/terms; no para17A requirement to disclose M's 200,000 employee pay. Direct KMP 80,000 under para17, do not collapse categories. No new entry."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الفئات والإجمالي ورسوم الإدارة منفصلة.",
        "en": "SHOW categories/total and separate management fees."
      }
    }
  },
  {
    "sheet": {
      "id": "ias24-government-exemption",
      "title": {
        "ar": "المنشآت المرتبطة بالحكومة والإعفاء الجزئي",
        "en": "Government-related entities and partial exemption"
      },
      "summary": {
        "ar": "المنشأة المعنية معفاة من إفصاحات الفقرة 18 للمعاملات والأرصدة مع حكومة تسيطر أو تشارك في السيطرة أو تؤثر مهمًا عليها، أو منشأة مرتبطة لأن الحكومة نفسها لها علاقة السيطرة/التأثير بكليهما؛ تبقى إفصاحات محددة.",
        "en": "Entity exempt from para18 disclosures for transactions/balances with government controlling/jointly controlling/significantly influencing it or another entity related because same government controls/jointly controls/significantly influences both; specific disclosures remain."
      },
      "rules": [
        {
          "title": {
            "ar": "نطاق الإعفاء",
            "en": "Exemption scope"
          },
          "detail": {
            "ar": "ينطبق على الحكومة صاحبة السيطرة أو السيطرة المشتركة أو التأثير المهم، والمنشأة الأخرى المرتبطة بسبب العلاقة مع الحكومة نفسها. لا يمتد تلقائيًا إلى أطراف أخرى مرتبطة لأسباب مستقلة دون استيفاء الفقرة25.",
            "en": "Covers government with control/joint control/significant influence and other entity related due to same government relationship. Not automatic exemption for separately related parties outside para25 criteria."
          },
          "ref": "IAS 24:25"
        },
        {
          "title": {
            "ar": "الإفصاح البديل",
            "en": "Alternative disclosure"
          },
          "detail": {
            "ar": "عند استعمال الإعفاء، افصح عن اسم الحكومة وطبيعة علاقتها بالمنشأة (سيطرة، مشتركة أو تأثير مهم)، وطبيعة ومبلغ كل معاملة جوهرية منفردة؛ وصف كمي أو نوعي لمدى المعاملات الأخرى الجوهرية مجتمعة.",
            "en": "When exemption used, disclose government name/nature of relationship (control, joint control, significant influence), nature/amount of each individually significant transaction and qualitative/quantitative indication of extent of other collectively significant transactions."
          },
          "ref": "IAS 24:26"
        },
        {
          "title": {
            "ar": "الحكم",
            "en": "Judgement"
          },
          "detail": {
            "ar": "راع أهمية المعاملة وطبيعتها وعلاقتها بحجم المنشأة وعوامل مثل شروط غير سوقية أو غير عادية أو معاملات لفتت انتباه المنظمين أو اعتمدها أصحاب سلطة عليا. الإعفاء إفصاحي لا إعفاء إثبات أو قياس.",
            "en": "Consider significance/nature relative to entity size, factors such as off-market/unusual terms, regulatory attention or senior approvals. Exemption is disclosure-only, not recognition/measurement exemption."
          },
          "ref": "IAS 24:27"
        }
      ],
      "flow": [
        {
          "ar": "حدد الحكومة المشتركة وطبيعة العلاقة.",
          "en": "Identify common government and relationship."
        },
        {
          "ar": "اختبر الفقرة25 واستعمال الإعفاء.",
          "en": "Assess para25 and use of exemption."
        },
        {
          "ar": "أظهر كل فردية جوهرية والمجموعة الأخرى.",
          "en": "Disclose individually significant and other collective transactions."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "معاملة فردية جوهرية",
            "en": "Individually significant"
          },
          "treatment": {
            "ar": "طبيعة ومبلغ تحديدًا.",
            "en": "Specific nature and amount."
          },
          "ref": "IAS 24:26(b)(i)"
        },
        {
          "item": {
            "ar": "معاملات أخرى جوهرية معًا",
            "en": "Other collectively significant"
          },
          "treatment": {
            "ar": "مؤشر كمي أو نوعي عن المدى.",
            "en": "Quantitative or qualitative indication of extent."
          },
          "ref": "IAS 24:26(b)(ii)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مبيعات حكومية وإعفاء محدود",
            "en": "Government dealings and limited exemption"
          },
          "prompt": {
            "ar": "حكومة G تسيطر على الشركة A وعلى شركة B، وتمتلك تأثيرًا مهمًا على C. A باعت معدات إلى B بـ900,000 ريال تمثل معاملة جوهرية منفردة، وقدمت خدمات متكررة لـC بلغت 40 معاملة ×10,000 ريال كل واحدة، غير جوهرية منفردة لكن جوهرية مجتمعة. A تستخدم إعفاء25. مورد مستقل يسيطر عليه عضو KMP في A (لا علاقة بالحكومة) باع لها 70,000. القيود مثبتة. احسب المعلومات المطلوبة في الملاحظة.",
            "en": "Government G controls entity A and B and significantly influences C. A sold equipment to B SAR 900,000 individually significant and rendered recurrent services to C: 40 transactions ×10,000 each, not individually but collectively significant. A uses para25 exemption. Independent supplier controlled by A's KMP, no government link, sold A 70,000. All transactions posted. Determine required disclosure information."
          },
          "calculation": [
            {
              "math": "900,000"
            },
            {
              "math": "40 × 10,000 = 400,000"
            },
            {
              "math": "70,000"
            }
          ],
          "journals": [],
          "ref": "IAS 24:25–27,18"
        }
      ],
      "takeaways": [
        {
          "ar": "الإعفاء ليس حذف كل الإفصاح.",
          "en": "Exemption not elimination of all disclosure."
        },
        {
          "ar": "تحقق من ارتباط الحكومة نفسها بكلا المنشأتين.",
          "en": "Verify same-government qualifying relation to both."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الإعفاء يراعي عبء الإفصاح مع حماية معلومات جوهرية.",
          "en": "Relief reduces disclosure burden while retaining significant information."
        },
        "trap": {
          "ar": "لا تمد الإعفاء لكل أطراف إدارة A.",
          "en": "Do not extend relief to all management-related parties of A."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "B فردية جوهرية",
              "en": "B individually significant"
            },
            {
              "ar": "C جماعية جوهرية",
              "en": "C collectively significant"
            },
            {
              "ar": "المورد خارج الإعفاء",
              "en": "Supplier outside relief"
            }
          ],
          "why": {
            "ar": "اذكر G وعلاقتها سيطرة على A؛ طبيعة ومبلغ بيع B، ومدى خدمات C المتكررة جوهريًا (400,000 مثال كمي). المورد المرتبط بKMP خارج الإعفاء الحكومي ويحتاج إفصاح18 الاعتيادي مع الرصيد والشروط حسب الوقائع. لا قيد إضافي.",
            "en": "Name G and control of A; nature and amount for B sale, extent of recurrent collectively significant C services (400,000 quantitative example). KMP-related supplier outside government relief requires normal para18 disclosure, balances/terms as applicable. No additional journal."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الاسم والعلاقة والفردية والجماعية والاستثناءات.",
        "en": "SHOW name, relationship, individual/collective amounts and excluded links."
      }
    }
  },
  {
    "sheet": {
      "id": "ias24-disclosure-judgements",
      "title": {
        "ar": "أحكام التجميع وادعاء شروط السوق",
        "en": "Aggregation and arm's-length assertions"
      },
      "summary": {
        "ar": "يمكن تجميع بنود متشابهة إلا إذا كان الإفصاح المنفصل لازمًا لفهم أثرها؛ لا تصرح بأن شروط المعاملات مماثلة لتعامل مستقل إلا إذا أمكن إثبات ذلك.",
        "en": "Similar items may be aggregated unless separate disclosure needed to understand effect; assert arm's-length equivalence only if substantiated."
      },
      "rules": [
        {
          "title": {
            "ar": "ادعاء التعامل المستقل",
            "en": "Arm's-length assertion"
          },
          "detail": {
            "ar": "IAS 24 لا يفترض إثبات أو نفي السعر المستقل من مجرد العلاقة. تصريح أن الشروط مماثلة لشروط المعاملات المستقلة لا يذكر إلا إذا يمكن إثبات الشروط، وليس السعر الاسمي وحده.",
            "en": "IAS 24 does not assume arm's-length status merely from relationship. Assertion of terms equivalent to arm's-length transactions only if substantiated; nominal price alone insufficient."
          },
          "ref": "IAS 24:23"
        },
        {
          "title": {
            "ar": "التجميع والتفصيل",
            "en": "Aggregation"
          },
          "detail": {
            "ar": "يجوز تجميع بنود متشابهة في الطبيعة إلا إذا كان التفصيل لازمًا لفهم أثر المعاملات على القوائم؛ واحترم فئات الإفصاح المحددة وعدم حجب بند جوهري.",
            "en": "Items of similar nature may be aggregated except where separate disclosure needed for understanding effects; respect required categories and avoid obscuring material item."
          },
          "ref": "IAS 24:19,24; IFRS 18"
        },
        {
          "title": {
            "ar": "أمثلة المعاملات",
            "en": "Examples"
          },
          "detail": {
            "ar": "شراء وبيع سلع وأصول، تقديم/تلقي خدمات، عقود إيجار وترخيص، تمويل ورأس مال، ضمانات والتزامات وتسوية خصوم بالنيابة. لا تتجاهل المعاملة لمجرد دفعها بالنيابة أو كون الرصيد صفرًا.",
            "en": "Purchases/sales of goods/assets, services, leases/licences, finance/equity, guarantees/commitments and settlement of liabilities on behalf. Do not omit merely because paid on behalf or closing balance zero."
          },
          "ref": "IAS 24:21"
        }
      ],
      "flow": [
        {
          "ar": "جمع البنود المتشابهة بحسب الفئة.",
          "en": "Aggregate similar items within category."
        },
        {
          "ar": "افصل المعاملة غير المعتادة أو الجوهرية عند الحاجة.",
          "en": "Separate unusual/material items when needed."
        },
        {
          "ar": "اختبر دليل كل شرط قبل وصف التعامل مستقلًا.",
          "en": "Validate evidence of terms before arm's-length assertion."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "دليل قابل للإثبات",
            "en": "Substantiated evidence"
          },
          "treatment": {
            "ar": "قد يسمح بتصريح شروط مستقلة.",
            "en": "May permit arm's-length assertion."
          },
          "ref": "IAS 24:23"
        },
        {
          "item": {
            "ar": "سعر مشابه لكن تمويل مختلف",
            "en": "Similar price, different financing"
          },
          "treatment": {
            "ar": "لا دليل كافٍ على جميع الشروط.",
            "en": "Insufficient evidence for all terms."
          },
          "ref": "IAS 24:23"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تجميع مشتريات وضمان وقرض بشروط مختلفة",
            "en": "Aggregate purchases, guarantee and different loan terms"
          },
          "prompt": {
            "ar": "اشترت A من تابعتها B في القوائم المنفصلة 12 دفعة متشابهة ×50,000 ريال، سددت الكل. قدمت A ضمانًا غير معتاد وجوهريًا لتمويل B بحد 500,000. ومنحت قرضًا 200,000 بفائدة اسمية 2% بينما معاملات مستقلة مماثلة موثقة 7% وحيث لا أدلة على تماثل شروط المخاطر والضمانات. كل الاعترافات المطلوبة وفق المعايير المختصة مثبتة؛ المطلوب تصميم الملاحظة فقط. لا تحسب تعديل قياس القرض.",
            "en": "A in separate statements bought from subsidiary B 12 similar batches × SAR 50,000, all paid. A gave unusual material funding guarantee maximum 500,000; granted loan 200,000 at nominal 2% while documented comparable independent transactions 7%, with no evidence of equivalent risk/security terms. All underlying required recognition posted; design disclosure only. Do not calculate loan remeasurement."
          },
          "calculation": [
            {
              "math": "12 × 50,000 = 600,000"
            },
            {
              "math": "600,000 − 600,000 = 0"
            },
            {
              "math": "500,000"
            },
            {
              "math": "7% − 2% = 5 percentage points"
            },
            {
              "math": "200,000"
            }
          ],
          "journals": [],
          "ref": "IAS 24:18–19,21,23–24"
        }
      ],
      "takeaways": [
        {
          "ar": "التجميع لا يسمح بإخفاء الضمان الجوهري.",
          "en": "Aggregation must not obscure material guarantee."
        },
        {
          "ar": "لا تقل سعر سوق بلا إثبات كامل للشروط.",
          "en": "Do not assert market terms without substantiation."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التفصيل يعرض طبيعة ومقدار أثر العلاقة بدل رقم مضلل واحد.",
          "en": "Disaggregation shows nature/extent rather than one misleading total."
        },
        "trap": {
          "ar": "لا تخلط أصل القرض الاسمي بقيمته الدفترية.",
          "en": "Do not assume contractual principal equals carrying value."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إجمالي مشتريات مشابهة",
              "en": "Aggregate similar purchases"
            },
            {
              "ar": "رصيد مشتريات",
              "en": "Purchase balance"
            },
            {
              "ar": "حد الضمان",
              "en": "Guarantee maximum"
            },
            {
              "ar": "فرق معلومات الفائدة",
              "en": "Indicative rate difference"
            },
            {
              "ar": "أصل القرض التعاقدي",
              "en": "Contractual loan principal"
            }
          ],
          "why": {
            "ar": "المشتريات المتشابهة تجمع 600,000 داخل فئة التابعة، مع إفصاح الرصيد صفر. افصل الضمان الجوهري والقرض وطبيعته وشروطه وأرصدته المثبتة/مخصصه وفق البيانات الفعلية؛ 200,000 أصل تعاقدي لا قيمة دفترية مفترضة. لا تدّع شروط السوق لغياب إثبات التماثل بل وجود فرق واضح. لا قيد جديد؛ IFRS 9 هو معيار القياس المختص.",
            "en": "Aggregate similar purchases 600,000 within subsidiary category, disclose nil balance. Separately show material guarantee and loan nature/terms and actual carrying balance/allowance; 200,000 contractual principal not assumed carrying amount. No arm's-length assertion without evidence and clear rate difference. No new entry; IFRS 9 governs measurement."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الإجمالي والفئات غير العادية وسبب عدم ادعاء السوق.",
        "en": "SHOW totals/unusual categories and reason no arm's-length assertion."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
