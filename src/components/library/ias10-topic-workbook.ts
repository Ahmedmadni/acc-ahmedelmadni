import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IAS 10 cases under ACCA DipIFR Dec 2026–Jun 2027; IAS10 and relevant underlying standards. No past/mock paper data. */
export const ias10Topics = [
  {
    "sheet": {
      "id": "ias10-scope-window",
      "title": {
        "ar": "نطاق الأحداث والفترة حتى الاعتماد",
        "en": "Scope and events window"
      },
      "summary": {
        "ar": "يشمل IAS10 الأحداث الإيجابية والسلبية بين نهاية التقرير وتاريخ اعتماد القوائم للإصدار؛ الحد الفاصل ليس تاريخ النشر أو اجتماع المساهمين بالضرورة.",
        "en": "IAS10 covers favourable/unfavourable events between reporting end and authorisation for issue; cutoff is not necessarily publication or shareholders' meeting."
      },
      "rules": [
        {
          "title": {
            "ar": "المفهوم",
            "en": "Definition"
          },
          "detail": {
            "ar": "الأحداث بعد فترة التقرير تقع بين تاريخ نهاية الفترة وتاريخ اعتماد القوائم للإصدار. تميز بين ظروف كانت موجودة في نهاية الفترة وأخرى نشأت بعدها.",
            "en": "Events occur between reporting end and authorisation. Distinguish conditions existing at reporting end from conditions arising later."
          },
          "ref": "IAS 10:3"
        },
        {
          "title": {
            "ar": "عملية الاعتماد",
            "en": "Authorisation process"
          },
          "detail": {
            "ar": "تختلف حسب هيكل الحوكمة والمتطلبات القانونية وإجراءات إعداد القوائم. إذا كانت جهة الإدارة صاحبة الاختصاص باعتماد الإصدار قبل اعتماد الملاك النهائي، يكون التاريخ الأول هو الحد في الوقائع المناسبة.",
            "en": "Varies by governance, legal requirements and preparation procedures. Where competent management authorises issue before subsequent shareholder approval, earlier authorisation is cutoff on relevant facts."
          },
          "ref": "IAS 10:4–7"
        },
        {
          "title": {
            "ar": "ما بعد الاعتماد",
            "en": "Events after authorisation"
          },
          "detail": {
            "ar": "ليست ضمن فترة IAS10 للقوائم المعتمدة؛ لا تمتد الفترة تلقائيًا حتى اجتماع الملاك أو النشر. الأخطاء المكتشفة لاحقًا قد تخضع IAS8 ومتطلبات محلية أخرى.",
            "en": "Outside IAS10 window for authorised statements; window does not extend automatically to shareholder meeting/publication. Errors discovered later may require IAS8 and other local obligations."
          },
          "ref": "IAS 10:3–7,17; IAS 8"
        }
      ],
      "flow": [
        {
          "ar": "حدد نهاية التقرير.",
          "en": "Identify reporting end."
        },
        {
          "ar": "حدد جهة واعتماد الإصدار الصحيح.",
          "en": "Identify authorisation body/date."
        },
        {
          "ar": "افصل الأحداث قبل وبعد الاعتماد.",
          "en": "Separate events before/after authorisation."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "قبل الاعتماد وبعد التقرير",
            "en": "Post-report before authorisation"
          },
          "treatment": {
            "ar": "ضمن نافذة IAS10.",
            "en": "Within IAS10 window."
          },
          "ref": "IAS 10:3"
        },
        {
          "item": {
            "ar": "بعد الاعتماد",
            "en": "After authorisation"
          },
          "treatment": {
            "ar": "خارج نافذة القوائم المعتمدة.",
            "en": "Outside authorised statements window."
          },
          "ref": "IAS 10:3–7"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "خط زمني للإصدار",
            "en": "Authorisation timeline"
          },
          "prompt": {
            "ar": "تقفل الشركة 31 ديسمبر. في 10 يناير اكتشفت خطأ جوهري في حساب ديسمبر، وفي 15 فبراير وقع حريق جديد غير متعلق بظروف ديسمبر. مجلس الإدارة المخول اعتمد القوائم للإصدار في 20 فبراير، نشرت 1 مارس، أقرت بالجمعية 20 مارس. في 25 فبراير وقع اعتداء جديد على أصل. حدد نطاق IAS10 فقط دون مبالغ أو قيود للخطأ غير المعطى.",
            "en": "Company closes 31 December. On 10 January discovers material error in December account; 15 February new fire unrelated to December conditions. Authorised board approves issue on 20 February, published 1 March, shareholder meeting 20 March. On 25 February new damage to asset. Determine IAS10 window only; error amounts not supplied, no entries."
          },
          "calculation": [
            {
              "math": "10 Jan + 15 Feb = 2 events"
            },
            {
              "math": "25 Feb > 20 Feb = 1 event outside"
            }
          ],
          "journals": [],
          "ref": "IAS 10:3–9,17"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد نهاية التقرير.",
          "en": "Identify reporting end."
        },
        {
          "ar": "افصل الأحداث قبل وبعد الاعتماد.",
          "en": "Separate events before/after authorisation."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "يشمل IAS10 الأحداث الإيجابية والسلبية بين نهاية التقرير وتاريخ اعتماد القوائم للإصدار؛ الحد الفاصل ليس تاريخ النشر أو اجتماع المساهمين بالضرورة.",
          "en": "IAS10 covers favourable/unfavourable events between reporting end and authorisation for issue; cutoff is not necessarily publication or shareholders' meeting."
        },
        "trap": {
          "ar": "لا تمد الفترة تلقائيًا إلى نشر القوائم أو موافقة الملاك.",
          "en": "Do not automatically extend cutoff to publication/shareholder approval."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأحداث داخل الفترة",
              "en": "Events within window"
            },
            {
              "ar": "بعد الاعتماد",
              "en": "Outside window"
            }
          ],
          "why": {
            "ar": "الحد 20 فبراير؛ الخطأ داخل الفترة معدِّل لأنه ديسمبر، الحريق غير معدِّل جديد ويقيَّم لإفصاح جوهري؛ حادث 25 فبراير خارج IAS10 للقوائم المعتمدة. لا قيد رقمي بلا بيانات.",
            "en": "Cutoff 20 February; error adjusting (December), new fire non-adjusting assessed for material disclosure; 25 February outside IAS10 for authorised statements. No numerical journal without data."
          }
        }
      ],
      "exam": {
        "ar": "حدد التاريخ والشرط والأدلة، طبق معيار القياس الأصلي، اعرض القيد أو سبب عدم القيد والإفصاح.",
        "en": "State dates, condition and evidence; apply underlying measurement standard and show journal or reason for none and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias10-adjusting-evidence",
      "title": {
        "ar": "الأحداث المعدلة: الدليل على ظروف قائمة",
        "en": "Adjusting events: evidence of existing conditions"
      },
      "summary": {
        "ar": "حدث لاحق قد يثبت وجود شرط في نهاية التقرير أو يحسن القياس له؛ عدل المبالغ المعترف بها أو اثبت بندًا واجبًا وفق المعيار الأساسي.",
        "en": "Later event may confirm condition existed at reporting or refine measurement; adjust recognised amounts or recognise required item under underlying IFRS."
      },
      "rules": [
        {
          "title": {
            "ar": "القاعدة",
            "en": "Rule"
          },
          "detail": {
            "ar": "تعدل المنشأة القوائم لتعكس الأحداث المعدلة؛ لا يشترط أن تكون كل تفاصيل الحدث معروفة في نهاية التقرير، المهم وجود الشرط آنذاك.",
            "en": "Adjust statements for adjusting events; not every detail need have been known at reporting, provided condition existed then."
          },
          "ref": "IAS 10:8–9"
        },
        {
          "title": {
            "ar": "أمثلة الدليل",
            "en": "Examples"
          },
          "detail": {
            "ar": "تسوية دعوى تؤكد التزامًا قائمًا، إفلاس عميل يؤكد تعثرًا قائمًا، بيع مخزون يكشف NRV في التقرير، تحديد تكلفة أصل مشترى أو متحصل أصل مباع قبل التقرير، أو تحديد مكافأة مستحقة من خدمة سابقة إذا الالتزام قائم.",
            "en": "Legal settlement confirming existing obligation, customer bankruptcy confirming existing distress, inventory sale evidencing reporting-date NRV, determining cost/proceeds of pre-report asset transaction, or employee bonus for prior service with existing obligation."
          },
          "ref": "IAS 10:9(a)–(d)"
        },
        {
          "title": {
            "ar": "لا تستخدم النظر اللاحق بلا أساس",
            "en": "No unrestricted hindsight"
          },
          "detail": {
            "ar": "حدد ما إذا كانت المعلومة اللاحقة دليلًا على الوضع السابق أم تغير الظروف بعده؛ المبالغ تظل خاضعة لمعيار القياس المناسب (IAS2/IFRS9/IAS37/IAS19 وغيرها).",
            "en": "Determine whether later information evidences prior condition or reflects changed later circumstances; underlying measurement standard applies (IAS2/IFRS9/IAS37/IAS19 etc)."
          },
          "ref": "IAS 10:3,8–10"
        }
      ],
      "flow": [
        {
          "ar": "حدد الشرط الموجود في التقرير.",
          "en": "Identify condition at reporting."
        },
        {
          "ar": "حدد ما يؤكده الدليل اللاحق.",
          "en": "Identify what later evidence confirms."
        },
        {
          "ar": "احسب التصحيح وفق معيار البند.",
          "en": "Calculate adjustment under item standard."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "دليل لاحق على شرط قائم",
            "en": "Later evidence of existing condition"
          },
          "treatment": {
            "ar": "معدل.",
            "en": "Adjusting."
          },
          "ref": "IAS 10:8"
        },
        {
          "item": {
            "ar": "شرط نشأ بعد التقرير",
            "en": "Condition arises after reporting"
          },
          "treatment": {
            "ar": "غير معدل.",
            "en": "Non-adjusting."
          },
          "ref": "IAS 10:10"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تكلفة أصل استلم قبل التقرير",
            "en": "Cost of asset delivered before reporting"
          },
          "prompt": {
            "ar": "آلة استلمت وانتقلت السيطرة في 20 ديسمبر، أُثبتت تكلفة مؤقتة 95,000 ريال ودائن مماثل. وصلت الفاتورة النهائية 12 يناير قبل الاعتماد وتؤكد السعر المتفق عليه في ديسمبر 104,000. لا تغييرات جديدة أو ضرائب أو إهلاك (الآلة غير جاهزة حتى يناير). سجل تعديل ديسمبر فقط.",
            "en": "Machine delivered/control transferred 20 December, provisional cost and payable SAR 95,000 recorded. Final invoice 12 January pre-authorisation confirms agreed December price 104,000. No new changes, tax or depreciation (not ready until January). Record December adjustment only."
          },
          "calculation": [
            {
              "math": "104,000"
            },
            {
              "math": "104,000 − 95,000 = 9,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "معدات قيد الإعداد",
                "en": "Equipment under preparation"
              },
              "debit": 9000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دائن مورد",
                "en": "Supplier payable"
              },
              "debit": 0,
              "credit": 9000
            }
          ],
          "ref": "IAS 10:8–9(c); IAS 16:15–17"
        },
        {
          "title": {
            "ar": "مكافأة عن خدمة ديسمبر",
            "en": "Bonus for December service"
          },
          "prompt": {
            "ar": "تعهد مكافأة ملزم من خدمة قبل التقرير، والتزام قائم بلا بديل واقعي وتقدير موثوق. مخصص مؤقت 20,000 ريال. قبل الاعتماد حُددت المكافأة وفق قاعدة ثابتة 5% من ربح محدد قبل المكافأة 600,000 عن السنة؛ لم تنشأ شروط جديدة في يناير. سجل فرق الاستحقاق.",
            "en": "Binding bonus for service before reporting, present obligation with no realistic alternative and reliable estimate. Provisional accrual SAR 20,000. Before authorisation final calculation under existing rule 5% of specified pre-bonus annual profit 600,000, no new January conditions. Post accrual adjustment."
          },
          "calculation": [
            {
              "math": "600,000 × 5% = 30,000"
            },
            {
              "math": "30,000 − 20,000 = 10,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف مكافأة",
                "en": "Bonus expense"
              },
              "debit": 10000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام مكافأة",
                "en": "Bonus liability"
              },
              "debit": 0,
              "credit": 10000
            }
          ],
          "ref": "IAS 10:9(d); IAS 19:19–24"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد الشرط الموجود في التقرير.",
          "en": "Identify condition at reporting."
        },
        {
          "ar": "احسب التصحيح وفق معيار البند.",
          "en": "Calculate adjustment under item standard."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "حدث لاحق قد يثبت وجود شرط في نهاية التقرير أو يحسن القياس له؛ عدل المبالغ المعترف بها أو اثبت بندًا واجبًا وفق المعيار الأساسي.",
          "en": "Later event may confirm condition existed at reporting or refine measurement; adjust recognised amounts or recognise required item under underlying IFRS."
        },
        "trap": {
          "ar": "لا تصنف الحدث حسب تاريخ استلام المستند فقط.",
          "en": "Do not classify solely by document-receipt date."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "التكلفة الصحيحة",
              "en": "Correct cost"
            },
            {
              "ar": "الفرق المعدل",
              "en": "Adjusting difference"
            }
          ],
          "why": {
            "ar": "الفاتورة حددت تكلفة معاملة قائمة قبل التقرير؛ عدل الأصل والدائن 9,000. لا تعترف بأصل جديد في يناير فقط بسبب تاريخ الفاتورة.",
            "en": "Invoice determined cost of pre-report transaction; adjust asset/payable 9,000. Do not recognise asset only in January due to invoice date."
          }
        },
        {
          "steps": [
            {
              "ar": "المكافأة الصحيحة",
              "en": "Correct bonus"
            },
            {
              "ar": "الزيادة",
              "en": "Increase"
            }
          ],
          "why": {
            "ar": "تحديد المبلغ لاحقًا يؤكد التزام خدمة كان قائمًا؛ عدل المخصص 10,000، لا تنتظر الدفع.",
            "en": "Later calculation confirms existing service obligation; adjust 10,000, not wait for payment."
          }
        }
      ],
      "exam": {
        "ar": "حدد التاريخ والشرط والأدلة، طبق معيار القياس الأصلي، اعرض القيد أو سبب عدم القيد والإفصاح.",
        "en": "State dates, condition and evidence; apply underlying measurement standard and show journal or reason for none and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias10-receivables-inventory",
      "title": {
        "ar": "العملاء والمخزون: متى يعدل الإفلاس أو البيع؟",
        "en": "Receivables and inventory: when bankruptcy/sale adjusts"
      },
      "summary": {
        "ar": "الإفلاس والبيع اللاحق قد يكشفان الوضع القائم، لكن ليسا معدلين بالضرورة إذا ظهرت ظروف جديدة لاحقًا.",
        "en": "Later bankruptcy/sale may reveal existing conditions but are not inherently adjusting when new circumstances arose."
      },
      "rules": [
        {
          "title": {
            "ar": "المدين وIFRS9",
            "en": "Receivable and IFRS9"
          },
          "detail": {
            "ar": "إفلاس العميل لاحقًا غالبًا يؤكد تدهورًا ائتمانيًا في نهاية الفترة؛ استخدمه مع الأدلة في قياس ECL. إذا سبب الإفلاس حادث جديد بعد التقرير دون ضعف سابق، لا تحمل خسارته الجديدة على الفترة السابقة.",
            "en": "Subsequent bankruptcy usually confirms credit deterioration at reporting; use with evidence in ECL measurement. New post-report damage causing bankruptcy without prior distress does not shift new loss to prior period."
          },
          "ref": "IAS 10:9(b)(i),10; IFRS 9:5.5"
        },
        {
          "title": {
            "ar": "المخزون وIAS2",
            "en": "Inventory and IAS2"
          },
          "detail": {
            "ar": "سعر البيع اللاحق قد يؤكد NRV في تاريخ التقرير إذا لم تتغير الظروف. NRV سعر بيع مقدر ناقص تكاليف الإكمال والبيع؛ خفض إلى الأقل من التكلفة وNRV.",
            "en": "Later sale price may evidence reporting-date NRV if conditions unchanged. NRV expected selling price less costs to complete/sell; write to lower of cost and NRV."
          },
          "ref": "IAS 10:9(b)(ii); IAS 2:6,9"
        },
        {
          "title": {
            "ar": "التمييز",
            "en": "Distinguish"
          },
          "detail": {
            "ar": "لا تُرجع تغير أسعار السوق أو حريقًا لاحقًا إلى التقرير دون دليل على ظروف سابقة؛ افصح إذا جوهري.",
            "en": "Do not backdate post-report market moves/fire absent evidence of prior conditions; disclose if material."
          },
          "ref": "IAS 10:10,21–22"
        }
      ],
      "flow": [
        {
          "ar": "حدد تاريخ التعثر أو انخفاض NRV.",
          "en": "Identify distress/NRV condition date."
        },
        {
          "ar": "حلل ما إذا كانت المعلومة تؤكد شرطًا سابقًا.",
          "en": "Assess whether later evidence confirms prior condition."
        },
        {
          "ar": "احسب المخصص أو الخفض بعد الرصيد القائم.",
          "en": "Compute allowance/write-down incremental to existing balance."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "إفلاس يؤكد تعثرًا سابقًا",
            "en": "Bankruptcy confirms prior distress"
          },
          "treatment": {
            "ar": "عدل ECL على الأدلة.",
            "en": "Adjust ECL using evidence."
          },
          "ref": "IAS 10:9(b)(i)"
        },
        {
          "item": {
            "ar": "بيع يؤكد NRV سابقًا",
            "en": "Sale confirms earlier NRV"
          },
          "treatment": {
            "ar": "عدل إلى الأقل من التكلفة وNRV.",
            "en": "Adjust to lower of cost and NRV."
          },
          "ref": "IAS 10:9(b)(ii); IAS 2:9"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "إفلاس يؤكد تعثر ديسمبر",
            "en": "Bankruptcy confirms December distress"
          },
          "prompt": {
            "ar": "ذمم عميل إجمالي 100,000 ريال، مخصص ECL قائم 15,000. قبل الاعتماد أفلس؛ تقرير المصفي ووقائع تعثر سابقة لديسمبر تؤكد أن PV التدفقات المتوقعة عند التقرير 20,000 (وفق IFRS9). لا تعديل آخر. احسب تعديل ECL.",
            "en": "Gross customer receivable SAR 100,000, existing ECL allowance 15,000. Bankruptcy before authorisation; liquidator report and pre-December distress evidence confirm reporting-date PV expected flows 20,000 under IFRS9. No other adjustments. Compute ECL adjustment."
          },
          "calculation": [
            {
              "math": "100,000 − 20,000 = 80,000"
            },
            {
              "math": "80,000 − 15,000 = 65,000"
            },
            {
              "math": "100,000 − 80,000 = 20,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة انخفاض ائتماني",
                "en": "Credit impairment expense"
              },
              "debit": 65000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص ECL",
                "en": "ECL allowance"
              },
              "debit": 0,
              "credit": 65000
            }
          ],
          "ref": "IAS 10:9(b)(i); IFRS 9:5.5"
        },
        {
          "title": {
            "ar": "بيع مخزون بعد التقرير",
            "en": "Inventory sale following year end"
          },
          "prompt": {
            "ar": "مخزون في 31 ديسمبر بتكلفة 80,000 ريال دون خفض. بيع 8 يناير قبل الاعتماد بـ75,000 وتكاليف بيع 5,000؛ لا تغير ظروف السوق أو حالة البضاعة منذ ديسمبر. في حالة مستقلة مخزون آخر 40,000 تلف بسبب حادث جديد يوم 9 يناير. حدد معالجة ديسمبر للحالتين، وافترض الحادث الثاني جوهريًا. افترض عدم وجود استردادات أو تعويضات مؤكدة للحادث الثاني.",
            "en": "31 December inventory cost SAR 80,000, no write-down. Sold 8 January before authorisation for 75,000, selling costs 5,000; no changes in market/condition since December. Independent inventory 40,000 destroyed due to new accident 9 January. Determine December treatment, second event material. Assume no confirmed recovery for second incident."
          },
          "calculation": [
            {
              "math": "75,000 − 5,000 = 70,000"
            },
            {
              "math": "80,000 − 70,000 = 10,000"
            },
            {
              "math": "0 December adjustment; disclose 40,000 effect if no recovery"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "خسارة خفض مخزون",
                "en": "Inventory write-down"
              },
              "debit": 10000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخزون",
                "en": "Inventory"
              },
              "debit": 0,
              "credit": 10000
            }
          ],
          "ref": "IAS 10:9(b)(ii),10,21; IAS 2:9"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد تاريخ التعثر أو انخفاض NRV.",
          "en": "Identify distress/NRV condition date."
        },
        {
          "ar": "احسب المخصص أو الخفض بعد الرصيد القائم.",
          "en": "Compute allowance/write-down incremental to existing balance."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الإفلاس والبيع اللاحق قد يكشفان الوضع القائم، لكن ليسا معدلين بالضرورة إذا ظهرت ظروف جديدة لاحقًا.",
          "en": "Later bankruptcy/sale may reveal existing conditions but are not inherently adjusting when new circumstances arose."
        },
        "trap": {
          "ar": "لا تعالج كل إفلاس أو بيع لاحق كحدث معدل تلقائيًا.",
          "en": "Do not mechanically treat every later bankruptcy/sale as adjusting."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "ECL المطلوب",
              "en": "Required ECL"
            },
            {
              "ar": "زيادة المخصص",
              "en": "Allowance increase"
            },
            {
              "ar": "صافي المدين",
              "en": "Net receivable"
            }
          ],
          "why": {
            "ar": "الإفلاس يؤكد تعثرًا سابقًا؛ عدل المخصص فقط بالفرق المثبت 65,000. ليس شطبًا إجماليًا دون تحليل التدفقات.",
            "en": "Bankruptcy confirms prior distress; increase allowance by 65,000 only. Not full write-off without cash-flow analysis."
          }
        },
        {
          "steps": [
            {
              "ar": "NRV الأول",
              "en": "First NRV"
            },
            {
              "ar": "خفض ديسمبر",
              "en": "December write-down"
            },
            {
              "ar": "تلف لاحق غير معدل",
              "en": "Later non-adjusting damage"
            }
          ],
          "why": {
            "ar": "البيع يكشف NRV قائمًا عند التقرير؛ تلف المخزون الثاني شرط جديد لا يخفض ديسمبر، افصح بطبيعته وأثره المالي المقدر مع مراعاة أي تعويضات.",
            "en": "Sale evidences reporting-date NRV; second inventory damage new condition, no December reduction; disclose nature and estimated effect considering recoveries."
          }
        }
      ],
      "exam": {
        "ar": "حدد التاريخ والشرط والأدلة، طبق معيار القياس الأصلي، اعرض القيد أو سبب عدم القيد والإفصاح.",
        "en": "State dates, condition and evidence; apply underlying measurement standard and show journal or reason for none and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias10-legal-fraud",
      "title": {
        "ar": "الدعاوى والأخطاء والاحتيال",
        "en": "Litigation, errors and fraud"
      },
      "summary": {
        "ar": "تسوية لاحقة لدعوى عن حادث سابق أو اكتشاف خطأ/احتيال يؤكد أن قوائم الفترة غير صحيحة؛ عدلها قبل الاعتماد.",
        "en": "Later settlement of pre-report litigation or discovery of error/fraud confirms current statements incorrect; adjust before authorisation."
      },
      "rules": [
        {
          "title": {
            "ar": "دعاوى",
            "en": "Litigation"
          },
          "detail": {
            "ar": "تسوية دعوى بعد التقرير تؤكد التزامًا حاليًا في التقرير، فتعدل المخصص القائم أو يثبت مخصص بدل إفصاح التزام محتمل، وفق IAS37.",
            "en": "Post-report court settlement confirming reporting-date present obligation leads to adjusting existing provision or recognising provision instead of contingent disclosure under IAS37."
          },
          "ref": "IAS 10:9(a); IAS 37:14,36"
        },
        {
          "title": {
            "ar": "خطأ واحتيال",
            "en": "Error and fraud"
          },
          "detail": {
            "ar": "اكتشاف خطأ أو احتيال يظهر عدم صحة قوائم التقرير حدث معدل. أصلح الفترة الحالية غير المعتمدة؛ إذا تعلق بفترات سابقة منشورة، طبق IAS8 بقواعد الأخطاء الجوهرية.",
            "en": "Discovery of error/fraud showing reporting statements incorrect is adjusting. Correct unauthorised current period; if relates to issued prior periods, apply IAS8 material prior-error rules."
          },
          "ref": "IAS 10:9(e); IAS 8"
        },
        {
          "title": {
            "ar": "دعوى جديدة",
            "en": "New claim"
          },
          "detail": {
            "ar": "لا مخصص في التقرير عن حادث وقع بعده؛ افصح عند جوهرية الحدث. لا يهم تاريخ الحكم وحده بل تاريخ الحدث الملزم.",
            "en": "No reporting-date provision for incident arising after reporting; disclose if material. Relevant is obligating event date, not court ruling date alone."
          },
          "ref": "IAS 10:3,10,21; IAS 37:14"
        }
      ],
      "flow": [
        {
          "ar": "حدد تاريخ الحادث أو المعاملة أو الخطأ.",
          "en": "Identify incident, transaction or error date."
        },
        {
          "ar": "طبق IAS37 للدعوى أو المعيار الأصلي للخطأ.",
          "en": "Apply IAS37 to claim or underlying rule to error."
        },
        {
          "ar": "صحح ديسمبر دون عكس تدفقات لاحقة.",
          "en": "Correct December without backdating later cash flows."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تسوية دعوى حادث سابق",
            "en": "Settlement of pre-report incident"
          },
          "treatment": {
            "ar": "عدل المخصص.",
            "en": "Adjust provision."
          },
          "ref": "IAS 10:9(a)"
        },
        {
          "item": {
            "ar": "خطأ في فترة غير معتمدة",
            "en": "Error in unauthorised period"
          },
          "treatment": {
            "ar": "صحح القوائم.",
            "en": "Correct statements."
          },
          "ref": "IAS 10:9(e)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تسوية دعوى سابقة",
            "en": "Settlement of earlier lawsuit"
          },
          "prompt": {
            "ar": "حادث في أكتوبر، مخصص دعوى عند ديسمبر 50,000 ريال. في 25 يناير قبل اعتماد القوائم تسوية ملزمة 90,000 تؤكد التزام ديسمبر، لا حادث جديد ولا تكلفة أخرى أو خصم جوهري. دفعت لاحقًا في يناير. سجل تعديل ديسمبر فقط.",
            "en": "October incident, December litigation provision SAR 50,000. Binding 25 January settlement pre-authorisation 90,000 confirms December obligation; no new event/other cost/material discount. Payment later in January. Record December adjustment only."
          },
          "calculation": [
            {
              "math": "90,000"
            },
            {
              "math": "90,000 − 50,000 = 40,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف دعوى",
                "en": "Claim expense"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص دعوى",
                "en": "Claim provision"
              },
              "debit": 0,
              "credit": 40000
            }
          ],
          "ref": "IAS 10:9(a); IAS 37:36"
        },
        {
          "title": {
            "ar": "اكتشاف إيراد مصطنع قبل الاعتماد",
            "en": "False revenue discovered before authorisation"
          },
          "prompt": {
            "ar": "في 5 فبراير قبل الاعتماد، كشف تحقيق موثق أن فاتورة ديسمبر 28,000 ريال سجلت ذمة وإيرادًا دون عقد أو تسليم، وإيراد فعلي منفصل 12,000 لسلعة سلمت في ديسمبر ولم يسجل بعد. لا تكاليف أو ضرائب في نطاق المطلوب. صحح إيراد وذمم ديسمبر.",
            "en": "On 5 February before authorisation, investigation shows December invoice SAR 28,000 booked receivable/revenue without contract or transfer; separate genuine December delivery revenue 12,000 omitted. No associated costs/tax in requested scope. Correct December revenue/receivables."
          },
          "calculation": [
            {
              "math": "28,000"
            },
            {
              "math": "12,000"
            },
            {
              "math": "−28,000 + 12,000 = −16,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "إيراد — عكس",
                "en": "Revenue — reversal"
              },
              "debit": 28000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مدين — عكس",
                "en": "Receivable — reversal"
              },
              "debit": 0,
              "credit": 28000
            },
            {
              "account": {
                "ar": "مدين — فعلي",
                "en": "Receivable — genuine"
              },
              "debit": 12000,
              "credit": 0
            },
            {
              "account": {
                "ar": "إيراد — فعلي",
                "en": "Revenue — genuine"
              },
              "debit": 0,
              "credit": 12000
            }
          ],
          "ref": "IAS 10:9(e); IFRS 15:31"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد تاريخ الحادث أو المعاملة أو الخطأ.",
          "en": "Identify incident, transaction or error date."
        },
        {
          "ar": "صحح ديسمبر دون عكس تدفقات لاحقة.",
          "en": "Correct December without backdating later cash flows."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "تسوية لاحقة لدعوى عن حادث سابق أو اكتشاف خطأ/احتيال يؤكد أن قوائم الفترة غير صحيحة؛ عدلها قبل الاعتماد.",
          "en": "Later settlement of pre-report litigation or discovery of error/fraud confirms current statements incorrect; adjust before authorisation."
        },
        "trap": {
          "ar": "لا تؤجل تصحيح الاحتيال المكتشف قبل الاعتماد باعتباره حادثًا في سنة لاحقة.",
          "en": "Do not defer pre-authorisation fraud discovery as next-year event."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "أفضل تقدير مؤكد",
              "en": "Confirmed best estimate"
            },
            {
              "ar": "زيادة المخصص",
              "en": "Provision increase"
            }
          ],
          "why": {
            "ar": "تسوية يناير تؤكد الالتزام السابق؛ زِد المخصص 40,000 دون تسجيل دفعة يناير في ديسمبر. لا تفصح فقط كتغير لاحق.",
            "en": "January settlement confirms prior obligation; increase provision 40,000, without backdating January payment. Not disclosure only."
          }
        },
        {
          "steps": [
            {
              "ar": "عكس الوهمي",
              "en": "Reverse bogus amount"
            },
            {
              "ar": "إثبات الفعلي",
              "en": "Record genuine"
            },
            {
              "ar": "الأثر الصافي",
              "en": "Net effect"
            }
          ],
          "why": {
            "ar": "الخطأ والاحتيال يتعلقان بوقائع ديسمبر؛ صحح القوائم قبل الاعتماد، وليس حدثًا جديدًا في فبراير. إجمالي الإيراد والذمم ينخفضان16,000.",
            "en": "Error/fraud relate to December conditions; correct before authorisation, not new February event. Revenue and receivables fall net16,000."
          }
        }
      ],
      "exam": {
        "ar": "حدد التاريخ والشرط والأدلة، طبق معيار القياس الأصلي، اعرض القيد أو سبب عدم القيد والإفصاح.",
        "en": "State dates, condition and evidence; apply underlying measurement standard and show journal or reason for none and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias10-nonadjusting-materiality",
      "title": {
        "ar": "الأحداث غير المعدلة والجوهرية",
        "en": "Non-adjusting events and materiality"
      },
      "summary": {
        "ar": "لا تعدل الأرصدة عندما نشأ الشرط بعد التقرير، لكن يجب الإفصاح عن الأحداث الجوهرية ذات الأثر على قرارات المستخدمين.",
        "en": "Do not adjust balances where condition arose after reporting; disclose material events relevant to user decisions."
      },
      "rules": [
        {
          "title": {
            "ar": "شرط جديد",
            "en": "New condition"
          },
          "detail": {
            "ar": "مثل انخفاض قيمة استثمار بعد التقرير نتيجة سوق جديدة، أو حريق كبير بعد التقرير، أو استحواذ بعده؛ لا تعدل قياسات التقرير إذا لم يقدم الحدث دليلًا على ظروف كانت قائمة.",
            "en": "Market decline in investment after reporting due to new market conditions, major fire or later acquisition; do not adjust reporting measurements unless evidence of existing conditions."
          },
          "ref": "IAS 10:10–11,22"
        },
        {
          "title": {
            "ar": "الإفصاح المادي",
            "en": "Material disclosure"
          },
          "detail": {
            "ar": "لكل فئة جوهرية من حدث غير معدل افصح عن طبيعة الحدث وتقدير أثره المالي أو بيان تعذر تقديره. لا تستخدم الجوهرية لقلب طبيعة الحدث إلى معدل.",
            "en": "For each material class of non-adjusting event disclose nature and estimated financial effect or statement estimate unavailable. Materiality does not turn new condition into adjusting."
          },
          "ref": "IAS 10:21"
        },
        {
          "title": {
            "ar": "أمثلة أخرى",
            "en": "Other examples"
          },
          "detail": {
            "ar": "إصدار أسهم كبير، إعلان خطة إعادة هيكلة كبيرة لاحقًا، تغير أسعار صرف/أصول كبير، التزامات أو دعاوى مهمة ناشئة فقط بعد التقرير. بعض المعايير تتطلب إفصاحًا إضافيًا مستقلًا.",
            "en": "Major share issue, later announcement of major restructuring, substantial FX/asset price changes, obligations/claims arising solely later. Other standards can require additional disclosure."
          },
          "ref": "IAS 10:22; IFRS 3; IAS 33"
        }
      ],
      "flow": [
        {
          "ar": "تأكد أن الظرف نشأ بعد التقرير.",
          "en": "Confirm condition arose after reporting."
        },
        {
          "ar": "اختبر الجوهرية لكل فئة.",
          "en": "Test materiality by class."
        },
        {
          "ar": "بيّن الطبيعة والأثر المقدر أو تعذر تقديره.",
          "en": "Disclose nature and estimated effect or inability to estimate."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "حريق جديد بعد التقرير",
            "en": "New post-report fire"
          },
          "treatment": {
            "ar": "لا تعديل للأرصدة السابقة.",
            "en": "No adjustment to prior balances."
          },
          "ref": "IAS 10:10,22"
        },
        {
          "item": {
            "ar": "حدث جديد جوهري",
            "en": "Material new event"
          },
          "treatment": {
            "ar": "افصح عن الطبيعة والأثر.",
            "en": "Disclose nature/effect."
          },
          "ref": "IAS 10:21"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "حريق وانخفاض سوق بعد ديسمبر",
            "en": "Fire and market decline after December"
          },
          "prompt": {
            "ar": "في 31 ديسمبر آلة CA 300,000 ريال سليمة ولا مؤشرات انخفاض، واستثمار FVTPL قيمته العادلة 120,000 مثبتة. حريق جديد 15 يناير أتلف الآلة بالكامل، تعويض متوقع 80,000 لم يؤكد اعترافه؛ وقعت صدمة سوق جديدة 20 يناير انخفض الاستثمار إلى 85,000. كلاهما قبل الاعتماد وجوهري. حدد قيم ديسمبر والإفصاح؛ لا تحسم مبلغ تعويض غير مؤكد.",
            "en": "At 31 December machine CA SAR 300,000 intact/no impairment indicator, FVTPL investment FV 120,000 correctly recorded. New 15 January fire destroys machine, expected compensation 80,000 not confirmed for recognition; new 20 January market shock reduces investment to 85,000. Both material and pre-authorisation. Determine December amounts/disclosures; do not assume uncertain compensation."
          },
          "calculation": [
            {
              "math": "300,000 + 120,000 = 420,000 (unchanged)"
            },
            {
              "math": "120,000 − 85,000 = 35,000"
            },
            {
              "math": "300,000"
            }
          ],
          "journals": [],
          "ref": "IAS 10:10–11,21–22(d),(g)"
        },
        {
          "title": {
            "ar": "استحواذ جديد جوهري",
            "en": "Material subsequent acquisition"
          },
          "prompt": {
            "ar": "تم التفاوض خلال ديسمبر دون حصول السيطرة أو التزام شراء ملزم حتى نهاية السنة. في 1 فبراير قبل الاعتماد اشترت الشركة 100% مقابل 600,000 ريال، دفعت 400,000 وبقي مقابل مؤجل 200,000 تقديره الموثق مؤقتًا. الحدث جوهري. حدد ديسمبر والإفصاح دون حساب شهرة غير متاح.",
            "en": "Negotiation in December but no control or binding purchase obligation by year-end. On 1 February before authorisation entity buys100% for SAR600,000, pays400,000 and remaining deferred consideration estimated provisionally at200,000. Material event. Determine December disclosure without inventing goodwill."
          },
          "calculation": [
            {
              "math": "400,000 + 200,000 = 600,000"
            },
            {
              "math": "0"
            }
          ],
          "journals": [],
          "ref": "IAS 10:10,21–22(a); IFRS 3:59,B64–B66"
        }
      ],
      "takeaways": [
        {
          "ar": "تأكد أن الظرف نشأ بعد التقرير.",
          "en": "Confirm condition arose after reporting."
        },
        {
          "ar": "بيّن الطبيعة والأثر المقدر أو تعذر تقديره.",
          "en": "Disclose nature and estimated effect or inability to estimate."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "لا تعدل الأرصدة عندما نشأ الشرط بعد التقرير، لكن يجب الإفصاح عن الأحداث الجوهرية ذات الأثر على قرارات المستخدمين.",
          "en": "Do not adjust balances where condition arose after reporting; disclose material events relevant to user decisions."
        },
        "trap": {
          "ar": "عدم تعديل الأرصدة لا يلغي الإفصاح عن حدث جوهري.",
          "en": "Non-adjustment does not waive material-event disclosure."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "قيم ديسمبر",
              "en": "December carrying values"
            },
            {
              "ar": "انخفاض لاحق للاستثمار",
              "en": "Later investment decline"
            },
            {
              "ar": "تأثير الحريق الإجمالي قبل أي تعويض مؤكد",
              "en": "Gross later fire exposure before confirmed recoveries"
            }
          ],
          "why": {
            "ar": "الحريق والصدمة نشآ بعد التقرير؛ الآلة والاستثمار بقيم ديسمبر. افصح عن الطبيعة والتأثير 300,000 إجماليًا ومعلومات التعويض المحتمل وعدم التأكد، والانخفاض 35,000. لا مخصص/خفض ديسمبر، والاعتراف الفعلي اللاحق وفق معاييرها.",
            "en": "New fire/shock after report; keep December amounts. Disclose nature, gross fire 300,000 with expected compensation uncertainty, decline35,000. No December provision/write-down; later accounting under respective IFRSs."
          }
        },
        {
          "steps": [
            {
              "ar": "المقابل الكلي",
              "en": "Total consideration estimate"
            },
            {
              "ar": "استحواذ مثبت في ديسمبر",
              "en": "Acquisition recognised in December"
            }
          ],
          "why": {
            "ar": "لا سيطرة عند التقرير فلا توحيد أو شهرة ديسمبر. افصح بطبيعة الاستحواذ وأثره المقدر ومتطلبات IFRS3 اللاحقة قبل الاعتماد؛ إذا تعذر بعض الإفصاحات بيّن المتعذر وسببه. لا قيد ديسمبر.",
            "en": "No control at reporting so no December consolidation/goodwill. Disclose nature/estimated effects and relevant IFRS3 subsequent acquisition disclosure; if information impracticable identify it and explain why. No December journal."
          }
        }
      ],
      "exam": {
        "ar": "حدد التاريخ والشرط والأدلة، طبق معيار القياس الأصلي، اعرض القيد أو سبب عدم القيد والإفصاح.",
        "en": "State dates, condition and evidence; apply underlying measurement standard and show journal or reason for none and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias10-dividends",
      "title": {
        "ar": "توزيعات الأرباح بعد فترة التقرير",
        "en": "Dividends after reporting period"
      },
      "summary": {
        "ar": "التوزيعات المعلنة بعد التقرير لحملة أدوات حقوق الملكية لا تثبت كالتزام في ختامه؛ الإفصاح لا يعني الاعتراف.",
        "en": "Dividends declared after reporting to equity holders are not reporting-date liabilities; disclosure does not imply recognition."
      },
      "rules": [
        {
          "title": {
            "ar": "القاعدة",
            "en": "Rule"
          },
          "detail": {
            "ar": "إذا أعلنت توزيعات بعد فترة التقرير قبل اعتماد القوائم، فلا يوجد التزام في تاريخ التقرير بسبب هذا الإعلان اللاحق؛ افصح وفق متطلبات العرض.",
            "en": "If dividends declared after reporting before authorisation, no liability at reporting due to later declaration; disclose under presentation requirements."
          },
          "ref": "IAS 10:12–13"
        },
        {
          "title": {
            "ar": "فرق الاعتماد",
            "en": "Authorisation of dividend"
          },
          "detail": {
            "ar": "إذا نشأ التزام توزيع غير قابل للسحب وفق الحوكمة والقانون قبل التقرير قد يكون مستحقًا في التقرير؛ لا تفترض ذلك لمجرد اقتراح الإدارة. افحص التصنيف حقوق ملكية أم التزام.",
            "en": "An irrevocable distribution obligation under governance/law before reporting may be payable at reporting; not merely a management proposal. Assess equity versus liability classification."
          },
          "ref": "IAS 10:12–13; IAS 32"
        },
        {
          "title": {
            "ar": "الإفصاح ومبلغ السهم",
            "en": "Disclosure and per-share amount"
          },
          "detail": {
            "ar": "الإفصاح عن مبلغ توزيعات اقترحت أو أعلنت قبل اعتماد القوائم ولم تثبت كتوزيع في الفترة، ومقدارها لكل سهم؛ لا تقلل أرباح الفترة أو الحقوق كما لو دفعت قبل التقرير.",
            "en": "Disclose dividends proposed/declared before authorisation but not recognised as distributions during period, and related per-share amount; do not reduce prior profit/equity as if paid before reporting."
          },
          "ref": "IAS 10:13; IFRS 18:132(a)"
        }
      ],
      "flow": [
        {
          "ar": "حدد تاريخ نشوء التزام التوزيع.",
          "en": "Identify date distribution obligation arises."
        },
        {
          "ar": "افصل الملزم قبل التقرير عما أعلن لاحقًا.",
          "en": "Separate pre-report binding from later declaration."
        },
        {
          "ar": "اعرض حقوق الملكية والإفصاح دون مصروف.",
          "en": "Present equity and disclosure, not expense."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "توزيع ملزم قبل التقرير",
            "en": "Binding pre-report dividend"
          },
          "treatment": {
            "ar": "التزام إذا استوفى شروطه.",
            "en": "Payable if criteria met."
          },
          "ref": "IAS 10:12–13"
        },
        {
          "item": {
            "ar": "معلن بعد التقرير",
            "en": "Declared after reporting"
          },
          "treatment": {
            "ar": "لا التزام عند التقرير؛ إفصاح.",
            "en": "No reporting-date liability; disclose."
          },
          "ref": "IAS 10:12–13"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "توزيع سابق وآخر لاحق",
            "en": "Pre-report and post-report dividends"
          },
          "prompt": {
            "ar": "لشركة 100,000 سهم عادي. قرار ملزم غير قابل للسحب بتاريخ 20 ديسمبر بتوزيع 0.40 ريال للسهم لم يسجل ولم يدفع حتى التقرير. في 5 فبراير قبل الاعتماد أعلنت توزيعًا إضافيًا 0.30 ريال للسهم لم يكن للشركة التزام به في ديسمبر. كلها حقوق ملكية. احسب قيد ديسمبر وإفصاح التوزيع اللاحق.",
            "en": "100,000 ordinary shares. Legally binding non-withdrawable dividend on 20 December SAR0.40/share unbooked and unpaid at report. Additional SAR0.30/share declared 5 February before authorisation; no December obligation for it. All equity shares. Compute December entry and later dividend disclosure."
          },
          "calculation": [
            {
              "math": "100,000 × 0.40 = 40,000"
            },
            {
              "math": "100,000 × 0.30 = 30,000"
            },
            {
              "math": "0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "توزيعات — حقوق الملكية",
                "en": "Dividends — equity"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "توزيعات مستحقة",
                "en": "Dividend payable"
              },
              "debit": 0,
              "credit": 40000
            }
          ],
          "ref": "IAS 10:12–13; IFRS 18:132(a)"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد تاريخ نشوء التزام التوزيع.",
          "en": "Identify date distribution obligation arises."
        },
        {
          "ar": "اعرض حقوق الملكية والإفصاح دون مصروف.",
          "en": "Present equity and disclosure, not expense."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التوزيعات المعلنة بعد التقرير لحملة أدوات حقوق الملكية لا تثبت كالتزام في ختامه؛ الإفصاح لا يعني الاعتراف.",
          "en": "Dividends declared after reporting to equity holders are not reporting-date liabilities; disclosure does not imply recognition."
        },
        "trap": {
          "ar": "لا تجعل تاريخ الإعلان اللاحق سببًا لتوزيع في سنة سابقة.",
          "en": "Do not backdate post-report declaration."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الملزم قبل التقرير",
              "en": "Pre-report binding distribution"
            },
            {
              "ar": "المعلن لاحقًا",
              "en": "Post-report declared distribution"
            },
            {
              "ar": "التزام نهاية ديسمبر لهذا اللاحق",
              "en": "December liability for latter"
            }
          ],
          "why": {
            "ar": "اعترف فقط بالتوزيع 40,000 حيث نشأ الالتزام قبل التقرير، مباشرة في الحقوق لا الربح. أفصح عن 30,000 (0.30 للسهم) المعلن لاحقًا، ولا تثبته في ديسمبر.",
            "en": "Recognise only 40,000 binding before report directly in equity, not P/L. Disclose 30,000 (0.30 per share) declared later; no December liability for it."
          }
        }
      ],
      "exam": {
        "ar": "حدد التاريخ والشرط والأدلة، طبق معيار القياس الأصلي، اعرض القيد أو سبب عدم القيد والإفصاح.",
        "en": "State dates, condition and evidence; apply underlying measurement standard and show journal or reason for none and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias10-going-concern",
      "title": {
        "ar": "الاستمرارية: أساس الإعداد بعد التقرير",
        "en": "Going concern: preparation basis after reporting"
      },
      "summary": {
        "ar": "إذا خلصت الإدارة بعد التقرير وقبل الاعتماد إلى نية تصفية أو توقف التداول أو لا بديل واقعي، لا تعد القوائم على أساس الاستمرارية؛ هذا تغيير أساسي لا مجرد إفصاح حدث.",
        "en": "If before authorisation management concludes it intends liquidation/cessation or has no realistic alternative, statements are not prepared on going concern basis; fundamental basis change, not mere subsequent-event disclosure."
      },
      "rules": [
        {
          "title": {
            "ar": "زوال أساس الاستمرارية",
            "en": "Going concern no longer appropriate"
          },
          "detail": {
            "ar": "ينطبق IAS10 حتى لو نشأت الظروف بعد التقرير، لأن أساس الاستمرارية لم يعد مناسبًا. لا يقتصر الأمر على تعديل مخصص أو خفض أصل واحد؛ يحدد أساس إعداد مناسب ويفصح عنه.",
            "en": "IAS10 applies even if circumstances arise after reporting, because going concern basis no longer appropriate. More than one provision/impairment adjustment; determine appropriate basis and disclose."
          },
          "ref": "IAS 10:14–15; IAS 8 (basis of preparation)"
        },
        {
          "title": {
            "ar": "شك جوهري مع استمرار الأساس",
            "en": "Material uncertainty with going concern retained"
          },
          "detail": {
            "ar": "إذا ظل الأساس مناسبًا لكن توجد شكوك جوهرية حول الاستمرار، يجب الإفصاح عنها. التدهور بعد التقرير قد يستلزم إعادة تقييم الحكم والإفصاحات، لا يغير كل القيم تلقائيًا.",
            "en": "If basis remains appropriate but material uncertainties about continuation exist, disclose them. Post-report deterioration may require reassessing judgement/disclosures, not automatically change all amounts."
          },
          "ref": "IAS 10:16; IAS 8"
        },
        {
          "title": {
            "ar": "لا تخترع أساس تصفية موحد",
            "en": "No invented universal liquidation basis"
          },
          "detail": {
            "ar": "IAS10 يقرر متى لا يجوز استخدام الاستمرارية، ولا يحدد قاعدة قياس شاملة موحدة بديلة لكل بند. افصح عن أساس الإعداد المختار والسبب، وطبق متطلبات أخرى حسب الوقائع.",
            "en": "IAS10 specifies when going concern not allowed, not universal substitute measurement rule for every item. Disclose chosen basis and reasons; apply other requirements as facts warrant."
          },
          "ref": "IAS 10:14–16; IAS 8"
        }
      ],
      "flow": [
        {
          "ar": "أعد تقييم الاستمرارية حتى اعتماد الإصدار.",
          "en": "Reassess going concern up to authorisation."
        },
        {
          "ar": "فرق بين لا بديل واقعي وعدم تأكد جوهري.",
          "en": "Distinguish no realistic alternative from material uncertainty."
        },
        {
          "ar": "حدد الأساس والإفصاح دون قيم غير معطاة.",
          "en": "Determine basis/disclosure without invented valuations."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "لا بديل عن التصفية",
            "en": "No realistic alternative to liquidation"
          },
          "treatment": {
            "ar": "لا أساس استمرارية.",
            "en": "No going-concern basis."
          },
          "ref": "IAS 10:14"
        },
        {
          "item": {
            "ar": "عدم تأكد مادي مع بدائل",
            "en": "Material uncertainty with alternatives"
          },
          "treatment": {
            "ar": "استمرارية إذا مناسبة مع إفصاح.",
            "en": "Going concern if appropriate plus disclosure."
          },
          "ref": "IAS 10:16"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "انهيار التمويل وعدم بديل",
            "en": "Funding collapse with no alternative"
          },
          "prompt": {
            "ar": "بعد 31 ديسمبر وقبل اعتماد القوائم، ينهار التمويل الوحيد بسبب حدث جديد؛ دائنون 700,000 ريال مستحقون خلال 3 أشهر، النقد المتاح 120,000، لا تدفقات أو تمويل واقعي ولا بديل عن التصفية، وتقرر الإدارة فعليًا إنهاء النشاط. لا بيانات عن قيم تصفية الأصول. حدد أساس إعداد ديسمبر، لا قيد رقمي مصطنع.",
            "en": "After 31 December before authorisation sole funding collapses due to new event; debts SAR700,000 due within 3 months, available cash120,000, no realistic inflows/funding, no alternative to liquidation and management concludes cessation. No liquidation values supplied. Determine December preparation basis, no invented journal."
          },
          "calculation": [
            {
              "math": "700,000 − 120,000 = 580,000"
            },
            {
              "math": "Not justified; alternative basis required"
            }
          ],
          "journals": [],
          "ref": "IAS 10:14–16; IAS 8"
        },
        {
          "title": {
            "ar": "عدم تأكد مادي وبديل واقعي",
            "en": "Material uncertainty but realistic alternatives"
          },
          "prompt": {
            "ar": "التزامات خلال 12 شهرًا 400,000 ريال، نقد 150,000. قبل اعتماد القوائم تفاوضت الإدارة على تسهيل تمويلي ممكن 300,000 لكن غير مؤكد، ولديها بدائل واقعية وتخلص بعد تقييم شامل إلى استمرار مناسب مع عدم تأكد جوهري قد يلقي شكًا كبيرًا. لا خرق شروط قائم عند التقرير ولا تغير في قياس الأرصدة المعطاة. ما المطلوب؟",
            "en": "Liabilities within 12 months SAR400,000, cash150,000. Before authorisation management negotiates possible but unconfirmed facility300,000; has realistic alternatives and comprehensive assessment concludes going concern appropriate with material uncertainty casting significant doubt. No reporting-date covenant breach or other given measurement change. What is required?"
          },
          "calculation": [
            {
              "math": "400,000 − 150,000 = 250,000"
            },
            {
              "math": "150,000 + 300,000 − 400,000 = 50,000"
            }
          ],
          "journals": [],
          "ref": "IAS 10:16; IAS 8"
        }
      ],
      "takeaways": [
        {
          "ar": "أعد تقييم الاستمرارية حتى اعتماد الإصدار.",
          "en": "Reassess going concern up to authorisation."
        },
        {
          "ar": "حدد الأساس والإفصاح دون قيم غير معطاة.",
          "en": "Determine basis/disclosure without invented valuations."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "إذا خلصت الإدارة بعد التقرير وقبل الاعتماد إلى نية تصفية أو توقف التداول أو لا بديل واقعي، لا تعد القوائم على أساس الاستمرارية؛ هذا تغيير أساسي لا مجرد إفصاح حدث.",
          "en": "If before authorisation management concludes it intends liquidation/cessation or has no realistic alternative, statements are not prepared on going concern basis; fundamental basis change, not mere subsequent-event disclosure."
        },
        "trap": {
          "ar": "زوال الاستمرارية ليس بند إفصاح غير معدل فقط؛ عدم التأكد وحده ليس تصفية حتمية.",
          "en": "Loss of going concern not merely non-adjusting disclosure; uncertainty alone not inevitable liquidation."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "فجوة سيولة توضيحية",
              "en": "Illustrative liquidity gap"
            },
            {
              "ar": "مخصص عام على أساس الفجوة",
              "en": "Generic provision from gap"
            }
          ],
          "why": {
            "ar": "لا يجوز أساس الاستمرارية، رغم أن الحدث جديد؛ هذا تغيير جوهري لأساس القوائم. الفجوة ليست مخصصًا تلقائيًا بقيمة580,000؛ لا تخترع قيم تصفية، اختر أساسًا مناسبًا وافصح عن السبب والآثار المتاحة.",
            "en": "Going concern basis prohibited despite new event; fundamental change to preparation basis. Gap not automatic580,000 provision; do not invent liquidation values, choose appropriate basis and disclose reasons/available effects."
          }
        },
        {
          "steps": [
            {
              "ar": "فجوة قبل التسهيل غير المؤكد",
              "en": "Gap before uncertain facility"
            },
            {
              "ar": "فائض افتراضي إن تم التمويل",
              "en": "Hypothetical surplus if funded"
            }
          ],
          "why": {
            "ar": "لا يعامل التمويل غير المؤكد نقدًا مثبتًا. الاستمرارية مناسبة حسب التقييم المفترض؛ افصح عن عدم التأكد الجوهري والخطط والمخاطر المؤثرة. لا قيد لمجرد فجوة افتراضية ولا تغيير أساس دون تحقق العتبة.",
            "en": "Unconfirmed financing not booked as cash. Given assessment retains going concern; disclose material uncertainty, plans and risks. No journal for hypothetical gap or change basis without trigger."
          }
        }
      ],
      "exam": {
        "ar": "حدد التاريخ والشرط والأدلة، طبق معيار القياس الأصلي، اعرض القيد أو سبب عدم القيد والإفصاح.",
        "en": "State dates, condition and evidence; apply underlying measurement standard and show journal or reason for none and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias10-disclosure-authorisation",
      "title": {
        "ar": "الإفصاح عن الاعتماد وتحديث المعلومات",
        "en": "Authorisation and updating disclosures"
      },
      "summary": {
        "ar": "اذكر تاريخ اعتماد القوائم ومن اعتمدها، وحدّث الإفصاحات عن الظروف القائمة وفق المعلومات اللاحقة. افصح عن الأحداث الجديدة الجوهرية.",
        "en": "Disclose authorisation date/by whom, update disclosures of existing conditions for later information, and disclose material new events."
      },
      "rules": [
        {
          "title": {
            "ar": "هوية جهة الاعتماد",
            "en": "Who authorises"
          },
          "detail": {
            "ar": "افصح عن تاريخ اعتماد القوائم للإصدار وهوية من منح الاعتماد، وإذا كان للملاك أو جهة أخرى سلطة تعديلها بعد الإصدار افصح عن ذلك. يساعد معرفة الحد الزمني للأحداث.",
            "en": "Disclose date authorised for issue, who authorised, and owners/others' power to amend after issue if applicable. Identifies event cutoff."
          },
          "ref": "IAS 10:17–18"
        },
        {
          "title": {
            "ar": "تحديث معلومات عن ظروف قائمة",
            "en": "Update reporting-date conditions"
          },
          "detail": {
            "ar": "إذا استلمت معلومات بعد التقرير عن ظروف قائمة آنذاك، حدّث الإفصاحات المتعلقة بها في ضوء المعلومات الجديدة حتى إذا لم تؤثر على مبالغ معترف بها.",
            "en": "Update disclosures about reporting-date conditions based on new information even when recognised amounts unaffected."
          },
          "ref": "IAS 10:19–20"
        },
        {
          "title": {
            "ar": "تعذر تقدير الأثر",
            "en": "Inability to estimate effect"
          },
          "detail": {
            "ar": "لكل فئة جوهرية من الأحداث غير المعدلة، اذكر الطبيعة وتقدير الأثر المالي أو بيان أنه لا يمكن تقديره؛ لا تخترع رقمًا ولا تجعل التعذر مبررًا للصمت.",
            "en": "For each material non-adjusting event class, disclose nature and estimated financial effect or state cannot estimate; do not fabricate number or use uncertainty to omit disclosure."
          },
          "ref": "IAS 10:21–22"
        }
      ],
      "flow": [
        {
          "ar": "حدد من اعتمد القوائم وتاريخ الاعتماد.",
          "en": "Identify authorising body/date."
        },
        {
          "ar": "حدّث إفصاحات الظروف القائمة.",
          "en": "Update reporting-condition disclosures."
        },
        {
          "ar": "افصح عن الأحداث الجديدة الجوهرية وقيود تقديرها.",
          "en": "Disclose material new events and estimation limitations."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "معلومة عن شرط قائم",
            "en": "Information about existing condition"
          },
          "treatment": {
            "ar": "حدّث الإفصاح.",
            "en": "Update disclosure."
          },
          "ref": "IAS 10:19"
        },
        {
          "item": {
            "ar": "حدث جديد وأثر غير قابل للتقدير",
            "en": "New event, effect not estimable"
          },
          "treatment": {
            "ar": "اذكر الطبيعة وتعذر التقدير.",
            "en": "State nature/inability to estimate."
          },
          "ref": "IAS 10:21"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تحديث التزام محتمل وحدث جديد غير مقدر",
            "en": "Update contingency and unquantifiable new event"
          },
          "prompt": {
            "ar": "دعوى عن سبتمبر لم تستوف الاعتراف في 31 ديسمبر (التدفق غير مرجح وغير بعيد)، تقدير أثر محتمل في الإيضاح 50,000 ريال. قبل الاعتماد دليل قانوني جديد عن ظروف سبتمبر يبقي التدفق غير مرجح وغير بعيد، لكنه يعدل التقدير إلى 75,000. حدث انقطاع سيبراني جديد جوهري في يناير لا يمكن تقدير أثره بعد بموثوقية. مجلس الإدارة المخول اعتمد 20 فبراير، والمالك يمكنه طلب تعديل بعد الإصدار وفق الحوكمة. أعِد مقتطف الإفصاح.",
            "en": "September claim failed recognition at Dec31 (outflow not probable/not remote), contingent effect disclosed at SAR50,000. Pre-authorisation new legal evidence on September conditions still not probable/not remote, estimate now75,000. New material January IT outage financial impact not reliably estimable yet. Authorised board approves Feb20, owner has power to amend after issue under governance. Draft disclosure extract."
          },
          "calculation": [
            {
              "math": "75,000"
            },
            {
              "math": "75,000 − 50,000 = 25,000"
            },
            {
              "math": "0"
            }
          ],
          "journals": [],
          "ref": "IAS 10:17–21; IAS 37:27–28,86"
        }
      ],
      "takeaways": [
        {
          "ar": "حدد من اعتمد القوائم وتاريخ الاعتماد.",
          "en": "Identify authorising body/date."
        },
        {
          "ar": "افصح عن الأحداث الجديدة الجوهرية وقيود تقديرها.",
          "en": "Disclose material new events and estimation limitations."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "اذكر تاريخ اعتماد القوائم ومن اعتمدها، وحدّث الإفصاحات عن الظروف القائمة وفق المعلومات اللاحقة. افصح عن الأحداث الجديدة الجوهرية.",
          "en": "Disclose authorisation date/by whom, update disclosures of existing conditions for later information, and disclose material new events."
        },
        "trap": {
          "ar": "عدم تغير المبالغ المعترف بها لا يعني عدم تحديث الإيضاح.",
          "en": "No change in recognised amounts does not mean no disclosure update."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "تقدير الاحتمالي المحدث",
              "en": "Updated contingent estimate"
            },
            {
              "ar": "تغير الإفصاح",
              "en": "Disclosure change"
            },
            {
              "ar": "تغير المبالغ المثبتة",
              "en": "Change in recognised amounts"
            }
          ],
          "why": {
            "ar": "حدّث الإفصاح عن الدعوى إلى75,000 لأن المعلومة عن ظرف سابق، ولا مخصص مع بقاء الاحتمال غير مرجح. الانقطاع الجديد غير معدل، افصح عن طبيعته وتعذر تقدير أثره. اذكر اعتماد 20 فبراير بواسطة المجلس وسلطة المالك للتعديل. لا قيد.",
            "en": "Update claim disclosure to75,000 because information about prior condition; no provision while outflow not probable. New outage non-adjusting; disclose nature and inability to estimate. Disclose Feb20 board authorisation and owner's amendment power. No journal."
          }
        }
      ],
      "exam": {
        "ar": "حدد التاريخ والشرط والأدلة، طبق معيار القياس الأصلي، اعرض القيد أو سبب عدم القيد والإفصاح.",
        "en": "State dates, condition and evidence; apply underlying measurement standard and show journal or reason for none and disclosure."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
