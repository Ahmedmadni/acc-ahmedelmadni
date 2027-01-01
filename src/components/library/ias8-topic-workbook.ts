import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IAS 8 workbook. Basis of Preparation of Financial Statements upon IFRS 18 application, ACCA DipIFR Dec 2026/Jun 2027 examinable list. No exam model imported. */
export const ias8Topics = [
  {
    "sheet": {
      "id": "ias8-basis-presentation",
      "title": {
        "ar": "أساس إعداد القوائم والعرض العادل",
        "en": "Basis of preparation and fair presentation"
      },
      "summary": {
        "ar": "IAS 8 بعنوان أساس إعداد القوائم المالية مع تطبيق IFRS 18؛ الاختبار الحالي يتضمن التسمية والمتطلبات الجديدة، وإن كان تاريخ النفاذ الإلزامي لفترات تبدأ 1 يناير 2027 مع السماح المبكر.",
        "en": "IAS 8 is Basis of Preparation of Financial Statements when IFRS 18 is applied; current exam includes renamed requirements although mandatory effective date is annual periods beginning 1 January 2027, early application permitted."
      },
      "rules": [
        {
          "title": {
            "ar": "التسمية والتاريخ",
            "en": "Title and effective date"
          },
          "detail": {
            "ar": "نقلت IFRS 18 متطلبات من IAS 1 إلى IAS 8 وأعادت تسميته. قائمة ACCA ديسمبر 2026/يونيو 2027 تدرج IAS 8 بالعنوان الجديد وIFRS 18؛ قد تختبر وثائق قبل نفاذها. عمليًا يتبع التقرير تاريخ تطبيق IFRS 18.",
            "en": "IFRS 18 moved requirements from IAS 1 into IAS 8 and renamed it. ACCA Dec 2026/Jun 2027 list names new IAS 8 and IFRS 18; examinable documents may precede effective date. Actual reporting follows IFRS 18 application date."
          },
          "ref": "IAS 8: title, scope; IFRS 18:C1"
        },
        {
          "title": {
            "ar": "العرض العادل والامتثال",
            "en": "Fair presentation and compliance"
          },
          "detail": {
            "ar": "القوائم تعرض بصورة عادلة المركز والأداء والتدفقات؛ تطبيق IFRS مع إفصاحات إضافية عند الحاجة يفترض أنه يحقق ذلك. لا يجوز إعلان امتثال صريح غير متحفظ إلا إذا استوفيت جميع المتطلبات المنطبقة.",
            "en": "Statements fairly present position, performance and cash flows; applying IFRS with additional disclosures as needed presumed to achieve that. Explicit unreserved compliance statement only if all applicable requirements met."
          },
          "ref": "IAS 8:6A–6D (previous IAS 1:15–18)"
        },
        {
          "title": {
            "ar": "الانحراف النادر",
            "en": "Rare departure"
          },
          "detail": {
            "ar": "الإفصاح لا يصحح سياسة غير مناسبة. في ظروف نادرة جدًا يكون الالتزام بمتطلب مضللًا لدرجة يتعارض مع هدف القوائم؛ الانحراف فقط إذا سمح الإطار التنظيمي أو لم يمنعه، مع الإفصاحات المحددة، وإلا تخفف الآثار المضللة بالإفصاح قدر الإمكان.",
            "en": "Disclosure cannot cure inappropriate accounting. In extremely rare circumstances compliance so misleading it conflicts with financial statement objective, departure only if regulatory framework requires or does not prohibit it, with specified disclosures; otherwise mitigate misleading effects through disclosures to maximum extent possible."
          },
          "ref": "IAS 8:6E–6J (previous IAS 1:19–24)"
        }
      ],
      "flow": [
        {
          "ar": "حدد تاريخ التطبيق الفعلي.",
          "en": "Identify actual application date."
        },
        {
          "ar": "اختبر الامتثال لجميع المتطلبات.",
          "en": "Assess compliance with applicable requirements."
        },
        {
          "ar": "لا تعوض قياسًا خاطئًا بالإفصاح فقط.",
          "en": "Do not replace proper accounting with disclosure alone."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "التقرير 2026 بدون تطبيق مبكر",
            "en": "2026 reporting without early adoption"
          },
          "treatment": {
            "ar": "IAS 1 القديم مع IAS 8 السابق.",
            "en": "Previous IAS 1 and previous IAS 8."
          },
          "ref": "IFRS 18:C1"
        },
        {
          "item": {
            "ar": "التقرير بعد التطبيق",
            "en": "Reporting after application"
          },
          "treatment": {
            "ar": "IAS 8 المعدل والمتطلبات المنقولة إليه.",
            "en": "Amended IAS 8 with transferred requirements."
          },
          "ref": "IFRS 18:C1"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تقرير واختبار بتواريخ مختلفة",
            "en": "Reporting versus examination dates"
          },
          "prompt": {
            "ar": "منشأة سنة تقويمية لا تطبق IFRS 18 مبكرًا، تقريرها لسنة 2026 وتقريرها التالي لسنة 2027. طالب يجلس في دورة ديسمبر 2026 وفق قائمة ACCA الحالية. وإذا تجاهلت المنشأة متطلبًا جوهريًا في أي تقرير بذريعة أنها شرحت الانحراف في الملاحظات دون ظرف نادر مسموح به، فهل تصرح بالامتثال؟ المطلوب تحليل لا قيد.",
            "en": "Calendar-year entity does not early adopt IFRS 18; reports 2026 and 2027. Student sits Dec 2026 under current ACCA document list. If entity omits a material requirement in either report citing note disclosure without extremely rare permitted departure, may it assert compliance? Analysis only."
          },
          "calculation": [
            {
              "math": "2027 (starts 1 Jan 2027)"
            },
            {
              "math": "2026 → examinable IFRS 18 and renamed IAS 8"
            }
          ],
          "journals": [],
          "ref": "IFRS 18:C1; IAS 8:6A–6J"
        }
      ],
      "takeaways": [
        {
          "ar": "اختبر النفاذ الفعلي لا تاريخ الامتحان للمنشأة.",
          "en": "Use actual effective date, not exam date for entity."
        },
        {
          "ar": "العرض العادل لا يساوي إفصاحًا عن خطأ دون إصلاح.",
          "en": "Fair presentation not merely disclosing an error."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الامتثال يتطلب تطبيق جميع المعايير المناسبة.",
          "en": "Compliance requires applying all relevant standards."
        },
        "trap": {
          "ar": "لا تفترض أن IFRS 18 إلزامي منذ صدوره في 2024.",
          "en": "Do not assume IFRS 18 mandatory since issuance in 2024."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "أول سنة إلزامية",
              "en": "First mandatory year"
            },
            {
              "ar": "سنة الاختبار قبل النفاذ",
              "en": "Exam before mandatory date"
            }
          ],
          "why": {
            "ar": "تقرير 2026 يتبع المتطلبات القديمة في هذه الوقائع، و2027 المعدلة. دورة الامتحان تتبع قائمة ACCA ولو سبق النفاذ. لا إعلان امتثال مع مخالفة جوهرية عادية؛ الإفصاح لا يعوض سياسة خاطئة. لا قيد محدد من الوقائع.",
            "en": "2026 report uses old requirements here; 2027 amended. Exam follows ACCA list even before effective date. No compliance statement for ordinary material departure; disclosure does not cure wrong policy. No specific journal from facts."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN التاريخ ومتطلبات الامتثال والعرض.",
        "en": "EXPLAIN date, compliance and presentation rules."
      }
    }
  },
  {
    "sheet": {
      "id": "ias8-going-concern-accrual",
      "title": {
        "ar": "الاستمرارية وأساس الاستحقاق",
        "en": "Going concern and accrual basis"
      },
      "summary": {
        "ar": "تطبق المنشأة أساس الاستمرارية إلا نية تصفية أو توقف أو عدم وجود بديل واقعي؛ وتستخدم الاستحقاق عدا معلومات التدفقات النقدية.",
        "en": "Use going concern unless intent to liquidate/cease or no realistic alternative; accrual basis except cash flow information."
      },
      "rules": [
        {
          "title": {
            "ar": "الاستمرارية",
            "en": "Going concern"
          },
          "detail": {
            "ar": "تقيّم الإدارة جميع المعلومات المتاحة عن المستقبل، لفترة اثني عشر شهرًا على الأقل من نهاية فترة التقرير لا حدًا أقصى؛ ويؤخذ ما يحدث حتى تاريخ اعتماد القوائم في الاعتبار.",
            "en": "Management assesses all available future information for at least twelve months from reporting end, not a maximum; consider events through authorisation date."
          },
          "ref": "IAS 8:6K–6L; IAS 10:14"
        },
        {
          "title": {
            "ar": "عدم اليقين",
            "en": "Uncertainty"
          },
          "detail": {
            "ar": "إذا وجدت حالات عدم يقين جوهرية تثير شكًا كبيرًا بشأن الاستمرارية، أفصح عنها حتى لو بقي الأساس مناسبًا. إذا لم يكن مناسبًا أفصح عن الأساس البديل وسبب عدم الاستمرارية. الأحكام الجوهرية في الحالات القريبة تستلزم إفصاحات مناسبة.",
            "en": "Disclose material uncertainties casting significant doubt even if basis remains appropriate. If inappropriate disclose alternative basis and why not going concern. Significant close-call judgements require appropriate disclosure."
          },
          "ref": "IAS 8:6K,27A–27I"
        },
        {
          "title": {
            "ar": "الاستحقاق",
            "en": "Accrual"
          },
          "detail": {
            "ar": "استخدم الاستحقاق باستثناء معلومات التدفقات النقدية؛ أثبت الأصول والخصوم والملكية والدخل والمصروف عند تحقق تعريفات وشروط الاعتراف، لا عند النقد وحده.",
            "en": "Use accrual accounting except cash flow information; recognise elements when definitions and criteria met, not merely cash receipt/payment."
          },
          "ref": "IAS 8:6M–6N (previous IAS 1:27–28)"
        }
      ],
      "flow": [
        {
          "ar": "قيّم التمويل والتدفقات والبدائل.",
          "en": "Assess funding, cash flows and alternatives."
        },
        {
          "ar": "حدد أساس الاستمرارية والإفصاح.",
          "en": "Identify going concern basis and disclosure."
        },
        {
          "ar": "طبق الاستحقاق على البنود المستلمة/المستحقة.",
          "en": "Apply accrual to received/due items."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "شك جوهري مع بديل واقعي",
            "en": "Material uncertainty with realistic alternative"
          },
          "treatment": {
            "ar": "الاستمرارية مناسبة مع إفصاح جوهري.",
            "en": "Going concern appropriate with material uncertainty disclosure."
          },
          "ref": "IAS 8:6K"
        },
        {
          "item": {
            "ar": "لا بديل واقعي للتوقف",
            "en": "No realistic alternative to closure"
          },
          "treatment": {
            "ar": "لا استمرارية؛ إفصاح عن الأساس والسبب.",
            "en": "Not going concern; disclose basis and reason."
          },
          "ref": "IAS 8:6K"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "سيولة ضعيفة وعدم يقين جوهري",
            "en": "Weak liquidity and material uncertainty"
          },
          "prompt": {
            "ar": "في نهاية السنة تتوقع الإدارة تدفقات خارجة 350,000 ريال خلال 12 شهرًا وداخلة 220,000 مع نقد متاح 50,000. تفاوض فعليًا على تمويل بديل 100,000 غير معتمد لكنه بديل واقعي في ضوء أدلة موثوقة، وتقدير الإدارة أن الاستمرار مناسب مع عدم يقين جوهري في نجاح التمويل. المطلوب قياس الفجوة وشرح الأساس والإفصاح فقط.",
            "en": "At year end management forecasts outflows SAR 350,000 over 12 months and inflows 220,000 plus available cash 50,000. Actively negotiates alternative 100,000 funding not approved but realistic on reliable evidence, concludes going concern appropriate with material uncertainty over financing success. Calculate gap and explain basis/disclosure only."
          },
          "calculation": [
            {
              "math": "220,000 + 50,000 = 270,000"
            },
            {
              "math": "350,000 − 270,000 = 80,000"
            },
            {
              "math": "100,000 − 80,000 = 20,000"
            }
          ],
          "journals": [],
          "ref": "IAS 8:6K–6L; IAS 10:14"
        },
        {
          "title": {
            "ar": "مصروف مستحق غير مدفوع",
            "en": "Unpaid accrued expense"
          },
          "prompt": {
            "ar": "استلمت المنشأة خدمة في ديسمبر بمبلغ 40,000 ريال، مستحقة الدفع في يناير التالي. دفعت في ديسمبر 12,000 عن خدمة مختلفة تبدأ يناير وتمثل دفعة مؤهلة كأصل. سجل الاستحقاق والدفعة المقدمة في ديسمبر فقط.",
            "en": "Entity receives December service SAR 40,000 payable next January. In December pays 12,000 for separate service starting January, qualifying prepayment asset. Journal December accrual and prepayment only."
          },
          "calculation": [
            {
              "math": "40,000"
            },
            {
              "math": "12,000"
            },
            {
              "math": "12,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف خدمة",
                "en": "Service expense"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف مستحق الدفع",
                "en": "Accrued expense payable"
              },
              "debit": 0,
              "credit": 40000
            },
            {
              "account": {
                "ar": "دفعة مقدمة",
                "en": "Prepayment asset"
              },
              "debit": 12000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 12000
            }
          ],
          "ref": "IAS 8:6M–6N"
        }
      ],
      "takeaways": [
        {
          "ar": "الاستمرارية حكم وليس نتيجة رقم واحد.",
          "en": "Going concern is judgement, not one number."
        },
        {
          "ar": "النقد لا يحكم الاستحقاق.",
          "en": "Cash timing does not govern accrual."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "القوائم تميز التوقيت الاقتصادي عن حركة النقد.",
          "en": "Statements distinguish economic timing from cash movement."
        },
        "trap": {
          "ar": "لا تعترف بقرض محتمل لم يستلم.",
          "en": "Do not recognise unreceived potential loan."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "النقد المتاح قبل تمويل جديد",
              "en": "Available cash before new funding"
            },
            {
              "ar": "الفجوة",
              "en": "Shortfall"
            },
            {
              "ar": "الفائض إذا تحقق التمويل",
              "en": "Headroom if funding secured"
            }
          ],
          "why": {
            "ar": "التمويل المحتمل بديل واقعي حسب الفرض فلا تصفية تلقائية، لكنه غير مضمون ويولد عدم يقين جوهري يلزم وصفه مع خطة الإدارة وتقييمها. لا يثبت قرض لم يحصل. راجع فترة لا تقل عن 12 شهرًا وكل الأحداث المتاحة.",
            "en": "Potential funding realistic per facts, so no automatic liquidation; unapproved financing creates material uncertainty requiring disclosure with plans/assessment. Do not record unreceived loan. Assess at least 12 months and all available events."
          }
        },
        {
          "steps": [
            {
              "ar": "مصروف ديسمبر",
              "en": "December expense"
            },
            {
              "ar": "أصل دفعة مقدمة",
              "en": "Prepayment asset"
            },
            {
              "ar": "التدفق النقدي الحالي",
              "en": "Current cash outflow"
            }
          ],
          "why": {
            "ar": "المصروف يثبت عند تلقي الخدمة لا الدفع. دفع 12,000 لا يصبح مصروفًا قبل استلام الخدمة؛ التدفقات النقدية تعرض النقد وحده وفق معيارها. القيد ليس تغيير سياسة.",
            "en": "Expense as service received, not payment. 12,000 paid is not expense before receipt; cash flow reports actual cash under its standard. Entry not policy change."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الفجوة أو الاستحقاق ثم EXPLAIN الأساس والإفصاح.",
        "en": "SHOW gap/accrual then EXPLAIN basis and disclosure."
      }
    }
  },
  {
    "sheet": {
      "id": "ias8-materiality",
      "title": {
        "ar": "الأهمية النسبية ومعلومات السياسات",
        "en": "Materiality and accounting policy information"
      },
      "summary": {
        "ar": "المعلومة جوهرية إذا أمكن توقع تأثير حذفها أو تحريفها أو حجبها بصورة معقولة في قرارات المستخدمين الأساسيين للقوائم؛ الحكم كمي ونوعي.",
        "en": "Information material if omission, misstatement or obscuring could reasonably be expected to influence primary users' decisions; judgement quantitative and qualitative."
      },
      "rules": [
        {
          "title": {
            "ar": "الأهمية والجوهر",
            "en": "Magnitude and nature"
          },
          "detail": {
            "ar": "راع حجم وطبيعة المعلومة منفردة ومجتمعة ضمن القوائم. لا حد نسبة إلزامي عالمي، ولا يُبرر انحراف غير جوهري متعمد لتحقيق عرض محدد.",
            "en": "Consider size and nature individually/collectively in context. No universal bright-line percentage; deliberate immaterial departures to achieve particular presentation inappropriate."
          },
          "ref": "IAS 8:5,8; IFRS 18:Appendix A"
        },
        {
          "title": {
            "ar": "السياسات الجوهرية",
            "en": "Material policy information"
          },
          "detail": {
            "ar": "أفصح عن معلومات السياسات المحاسبية الجوهرية لا كل السياسات المعيارية العامة. ركز على الاختيارات والأحكام والتطبيق الخاص بالمنشأة، ولا تحجب المعلومة الجوهرية بإفصاحات زائدة غير جوهرية.",
            "en": "Disclose material accounting policy information, not blanket standard summaries. Focus on choices, judgements and entity-specific application; avoid obscuring material information with immaterial volume."
          },
          "ref": "IAS 8:27A–27G"
        },
        {
          "title": {
            "ar": "القياس مقابل العرض",
            "en": "Measurement versus presentation"
          },
          "detail": {
            "ar": "لا يستخدم التجميع في العرض لتبرير عدم تصحيح خطأ جوهري، ولا تستخدم الأهمية لتجميل متعمد للنتائج. راجع الأخطاء مجتمعة دون التعويل على المقاصة لإزالة خطأ جوهري منفرد.",
            "en": "Aggregation in presentation does not excuse material error correction; materiality not a tool for intentional window-dressing. Assess errors collectively without relying on offsetting to erase an individually material one."
          },
          "ref": "IAS 8:8,41–42; IFRS Practice Statement 2"
        }
      ],
      "flow": [
        {
          "ar": "حدد المستخدم والقرار المحتمل.",
          "en": "Identify users and decision."
        },
        {
          "ar": "قيم الحجم والطبيعة والمجموع.",
          "en": "Assess magnitude, nature and aggregate."
        },
        {
          "ar": "صحح الخطأ وافصح عن السياسات الجوهرية.",
          "en": "Correct error and disclose material policies."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "خطأ صغير متعمد",
            "en": "Small deliberate error"
          },
          "treatment": {
            "ar": "لا يبرر عدم التصحيح لتحقيق صورة معينة.",
            "en": "Not justified to achieve portrayal."
          },
          "ref": "IAS 8:8,41"
        },
        {
          "item": {
            "ar": "إفصاح جوهري",
            "en": "Material disclosure"
          },
          "treatment": {
            "ar": "محدد للمنشأة ولا يحجب بمعلومات عامة.",
            "en": "Entity-specific, not obscured by boilerplate."
          },
          "ref": "IAS 8:27A–27G"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "خطأ صغير يغير الامتثال لعهد تمويلي",
            "en": "Small error changes covenant result"
          },
          "prompt": {
            "ar": "مسودة سنة حالية أرباح قبل الضريبة 1,005,000 ريال وتتطلب اتفاقية تمويل حدًا أدنى معلنًا 1,000,000. أغفلت مصروفًا مستحقًا مؤكدًا 8,000 ريال قبل اعتماد القوائم. لا أثر ضريبي أو بنود أخرى في المثال. قيّم الأهمية وأثبت التصحيح فقط، دون استنتاج تصنيف القرض من هذه البيانات وحدها.",
            "en": "Current-year draft PBT SAR 1,005,000; lending covenant stated minimum 1,000,000. Confirmed accrued expense 8,000 omitted before financial statements authorised. Ignore tax and other items. Assess materiality and record correction only, without deciding loan classification solely from these facts."
          },
          "calculation": [
            {
              "math": "1,005,000 − 8,000 = 997,000"
            },
            {
              "math": "997,000 − 1,000,000 = −3,000"
            },
            {
              "math": "8,000 ÷ 1,005,000 ≈ 0.8%"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف مستحق",
                "en": "Accrued expense"
              },
              "debit": 8000,
              "credit": 0
            },
            {
              "account": {
                "ar": "التزام مستحق",
                "en": "Accrued liability"
              },
              "debit": 0,
              "credit": 8000
            }
          ],
          "ref": "IAS 8:5,8,41; IFRS Practice Statement 2"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تعتمد حدًا مثل 5% تلقائيًا.",
          "en": "Do not rely automatically on a 5% threshold."
        },
        {
          "ar": "أثر نوعي قد يجعل بندًا صغيرًا جوهريًا.",
          "en": "Qualitative impact can make small item material."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الأهمية تعتمد قرار المستخدم لا المبلغ فقط.",
          "en": "Materiality depends on user decisions, not amount alone."
        },
        "trap": {
          "ar": "لا تترك خطأ متعمدًا لتحقيق عهد تمويلي.",
          "en": "Do not leave intentional error to meet covenant."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الربح المصحح",
              "en": "Corrected profit"
            },
            {
              "ar": "الفرق عن حد العهد",
              "en": "Covenant margin"
            },
            {
              "ar": "حجم الخطأ نسبيًا",
              "en": "Relative error"
            }
          ],
          "why": {
            "ar": "الأثر نوعي لأنه يقلب الامتثال رغم انخفاض النسبة؛ الخطأ حالي قبل الاعتماد فيصحح في P/L الحالي. افحص شروط القرض والإفصاح وفق المعايير ذات الصلة دون افتراضات إضافية.",
            "en": "Qualitative importance because it flips covenant compliance despite small percentage. Current error pre-authorisation corrected in current P/L. Assess loan terms and disclosures under relevant standards without added assumptions."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الأثر على القرار وEXPLAIN الحكم.",
        "en": "SHOW impact on decision and EXPLAIN judgement."
      }
    }
  },
  {
    "sheet": {
      "id": "ias8-policy-hierarchy",
      "title": {
        "ar": "اختيار السياسات وتسلسل الأدلة",
        "en": "Policy selection and hierarchy"
      },
      "summary": {
        "ar": "عند وجود معيار محدد يجب تطبيقه؛ عند غيابه تستخدم الإدارة حكمًا لإنتاج معلومات ملائمة وموثوقة وفق تسلسل مصادر واضح.",
        "en": "Apply specifically relevant standard; absent one use judgement producing relevant and reliable information in ordered source hierarchy."
      },
      "rules": [
        {
          "title": {
            "ar": "المعيار المحدد",
            "en": "Specific standard"
          },
          "detail": {
            "ar": "اتبع IFRS الذي ينطبق تحديدًا على المعاملة، بما في ذلك إرشادات التطبيق التي تعد جزءًا منه. الإرشادات غير المتكاملة لا تنشئ متطلبات بذاتها.",
            "en": "Apply IFRS specifically addressing transaction, including integral application guidance. Non-integral guidance does not itself create requirements."
          },
          "ref": "IAS 8:7–9"
        },
        {
          "title": {
            "ar": "التسلسل",
            "en": "Hierarchy"
          },
          "detail": {
            "ar": "عند الغياب انظر أولًا لمتطلبات IFRS المماثلة والمتصلة، ثم تعريفات الأصول والخصوم والدخل والمصروف ومعايير الاعتراف ومفاهيم القياس في الإطار المفاهيمي. يجوز مراعاة أحدث إصدارات جهات وضع معايير بأطر مماثلة أو أدبيات وممارسات مقبولة فقط إذا لا تتعارض مع الأعلى.",
            "en": "Absent direct standard refer first to requirements for similar/related matters, then Conceptual Framework definitions, recognition criteria and measurement concepts. May consider recent similar-framework standard-setter pronouncements and accepted literature/practice only if no conflict with higher sources."
          },
          "ref": "IAS 8:10–12"
        },
        {
          "title": {
            "ar": "الاتساق",
            "en": "Consistency"
          },
          "detail": {
            "ar": "طبق سياسة متسقة للمعاملات المتماثلة إلا إذا أجاز معيار تصنيف فئات مناسبة بسياسات مختلفة؛ وطبق السياسة الملائمة لكل فئة باتساق.",
            "en": "Apply consistent policies to similar transactions unless IFRS requires/permits appropriate categories with different policies; apply selected policy consistently within category."
          },
          "ref": "IAS 8:13"
        }
      ],
      "flow": [
        {
          "ar": "ابحث عن معيار مباشر.",
          "en": "Search direct IFRS."
        },
        {
          "ar": "في غيابه طبق التسلسل.",
          "en": "Absent direct standard apply hierarchy."
        },
        {
          "ar": "وثق الحكم والاتساق.",
          "en": "Document judgement and consistency."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "متطلب مباشر",
            "en": "Direct requirement"
          },
          "treatment": {
            "ar": "له الأولوية على ممارسة الصناعة.",
            "en": "Overrides industry practice."
          },
          "ref": "IAS 8:7"
        },
        {
          "item": {
            "ar": "لا معيار مباشر",
            "en": "No direct standard"
          },
          "treatment": {
            "ar": "متطلبات مشابهة ثم الإطار ثم المصادر الأخرى دون تعارض.",
            "en": "Similar requirements, then Framework, then non-conflicting other sources."
          },
          "ref": "IAS 8:10–12"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "ثلاثة مصادر لسياسة جديدة",
            "en": "Three sources for new policy"
          },
          "prompt": {
            "ar": "معاملة جديدة غير محددة مباشرة في IFRS. مصدر IFRS لمعاملة مشابهة يعطي معالجة مدعومة 90,000 ريال، الإطار المفاهيمي يؤيد طبيعة الاعتراف نفسها؛ ممارسة صناعة تعطي 100,000 لكنها تتعارض معها. افترض أن التماثل مناسب وأن الفروقات الأخرى لا تغير التقييم. حدد ترتيب المصادر والمبلغ المرجح للتحليل فقط؛ لم تحدد حسابات المقابل أو توقيت الاعتراف.",
            "en": "New transaction not directly addressed by IFRS. IFRS source for similar matter supports measurement SAR 90,000; Conceptual Framework supports same recognition nature. Industry practice gives 100,000 but conflicts. Assume analogy appropriate and other differences immaterial to assessment. Identify source ordering and supported amount for analysis only; counteraccounts/recognition timing unspecified."
          },
          "calculation": [
            {
              "math": "90,000"
            },
            {
              "math": "100,000 − 90,000 = 10,000"
            }
          ],
          "journals": [],
          "ref": "IAS 8:10–12"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تستخدم GAAP آخر إذا تعارض مع IFRS.",
          "en": "Do not use other GAAP where conflicting with IFRS."
        },
        {
          "ar": "الاتساق يعني المعاملات المتشابهة لا كل المعاملات.",
          "en": "Consistency applies to similar transactions, not all transactions regardless of facts."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التسلسل يحد من اختيار سياسات انتقائية.",
          "en": "Hierarchy limits opportunistic policy selection."
        },
        "trap": {
          "ar": "الإطار المفاهيمي ليس بديلًا عن معيار مباشر.",
          "en": "Conceptual Framework does not override specific IFRS."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المبلغ وفق المصدر الأعلى",
              "en": "Higher-source supported amount"
            },
            {
              "ar": "الفرق مع ممارسة الصناعة",
              "en": "Difference from industry practice"
            }
          ],
          "why": {
            "ar": "لا تتجاوز IFRS المماثلة بممارسة متعارضة. الإطار داعم بعد المتطلبات المماثلة؛ المصدر الصناعي الأدنى لا يغير القرار. لا يمكن إثبات قيد دون تفاصيل الاعتراف والمقابل.",
            "en": "Do not override analogous IFRS with conflicting industry practice. Framework is supportive after similar requirements; lower source cannot override. No journal without recognition/counterpart facts."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN الأولوية والتماثل والحكم.",
        "en": "EXPLAIN priority, analogy and judgement."
      }
    }
  },
  {
    "sheet": {
      "id": "ias8-policy-change-transition",
      "title": {
        "ar": "تغيير السياسة والانتقال بأثر رجعي",
        "en": "Policy change and retrospective transition"
      },
      "summary": {
        "ar": "تغيير السياسة فقط عند متطلب IFRS أو أن ينتج معلومات ملائمة وموثوقة أكثر؛ طبق أحكام الانتقال الخاصة أولًا، وإلا بأثر رجعي حيث يمكن.",
        "en": "Policy changes only when IFRS requires or produces more relevant and reliable information; apply specific transition first, otherwise retrospective where practicable."
      },
      "rules": [
        {
          "title": {
            "ar": "المسموح",
            "en": "Permitted changes"
          },
          "detail": {
            "ar": "لا تغير سياسة لمجرد اختيار نتيجة أفضل. تطبيق سياسة لمعاملة تختلف جوهريًا أو لم تحدث سابقًا ليس تغيير سياسة. تطبيق نموذج إعادة تقييم أول مرة IAS 16/38 يعالج وفقهما لا وفق قواعد تغيير السياسة العامة.",
            "en": "Do not change merely for preferred results. Applying policy to substantively different/new transactions is not policy change. Initial application of IAS 16/38 revaluation model accounted for under those standards, not general policy-change rules."
          },
          "ref": "IAS 8:14,16–17"
        },
        {
          "title": {
            "ar": "الانتقال",
            "en": "Transition"
          },
          "detail": {
            "ar": "إذا تغيرت السياسة عند التطبيق الأول لمعيار، اتبع أحكام انتقاله المحددة إن وجدت. التطبيق المبكر ليس تغييرًا طوعيًا. إذا غابت الأحكام أو التغيير طوعي مؤهل، طبق بأثر رجعي ما لم يتعذر.",
            "en": "Initial application follows specific transition provisions if available. Early application not voluntary change. If no provisions or qualifying voluntary change use retrospective application unless impracticable."
          },
          "ref": "IAS 8:19–23"
        },
        {
          "title": {
            "ar": "المقارنة والافتتاح",
            "en": "Comparatives and opening"
          },
          "detail": {
            "ar": "عدل رصيد افتتاح كل مكون ملكية متأثر لأقدم فترة معروضة والمبالغ المقارنة كما لو كانت السياسة مطبقة دائمًا. آثار ما قبل أقدم مقارنة في الافتتاح، لا P/L الحالية.",
            "en": "Adjust opening each affected equity component of earliest presented period and comparatives as if policy always applied. Effects before earliest comparative in opening, not current P/L."
          },
          "ref": "IAS 8:22,26"
        }
      ],
      "flow": [
        {
          "ar": "حدد سببًا مشروعًا للتغيير.",
          "en": "Identify valid reason."
        },
        {
          "ar": "اتبع الأحكام الخاصة إن وجدت.",
          "en": "Follow specific transition provisions."
        },
        {
          "ar": "احسب الأثر التراكمي والمقارنات.",
          "en": "Calculate cumulative and comparative adjustments."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "انتقال محدد",
            "en": "Specific transition"
          },
          "treatment": {
            "ar": "يسبق القاعدة العامة.",
            "en": "Takes priority over general rule."
          },
          "ref": "IAS 8:19(a)"
        },
        {
          "item": {
            "ar": "تغيير طوعي مؤهل",
            "en": "Qualifying voluntary change"
          },
          "treatment": {
            "ar": "بأثر رجعي حيث يمكن.",
            "en": "Retrospective where practicable."
          },
          "ref": "IAS 8:19(b)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "انتقال IFRS محدد لا يعاد فيه اختراع المقارنة",
            "en": "Specific IFRS transition overrides general rule"
          },
          "prompt": {
            "ar": "معيار جديد مفترض ينطبق إلزاميًا على معاملة محددة ويطلب صراحة تطبيقًا عند أول سنة مع تعديل افتتاح تلك السنة دون إعادة المقارنة. الأثر الموثق في الأصول افتتاحيًا 30,000 ريال زيادة، والالتزامات 5,000 زيادة، بلا ضريبة. سجل تعديل الانتقال الافتتاحي وفق الأحكام المفترضة فقط، من دون نسب ذلك إلى معيار مذكور بعينه.",
            "en": "Hypothetical new IFRS mandatory for specified transaction explicitly requires initial-year adoption with opening adjustment and no comparative restatement. Documented opening asset increase SAR 30,000 and liability increase 5,000, no tax. Record opening transition per hypothetical specific provisions only; not attributed to any named IFRS."
          },
          "calculation": [
            {
              "math": "30,000 − 5,000 = 25,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "تصحيح افتتاحي: أصول – تعديل انتقال افتتاحي",
                "en": "Opening correction: Assets – opening transition adjustment"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تصحيح افتتاحي: خصوم – تعديل انتقال افتتاحي",
                "en": "Opening correction: Liabilities – opening transition adjustment"
              },
              "debit": 0,
              "credit": 5000
            },
            {
              "account": {
                "ar": "تصحيح افتتاحي: أرباح محتجزة افتتاحية – انتقال",
                "en": "Opening correction: Opening retained earnings – transition"
              },
              "debit": 0,
              "credit": 25000
            }
          ],
          "ref": "IAS 8:19–20"
        },
        {
          "title": {
            "ar": "تغيير صيغة تكلفة المخزون بأثر رجعي",
            "en": "Retrospective inventory cost formula change"
          },
          "prompt": {
            "ar": "في سنة 2027 (مقارنة واحدة 2026)، غيّرت المنشأة من FIFO إلى المتوسط المرجح لسبب موثق ينتج معلومات موثوقة أكثر ملاءمة، والعمل بأثر رجعي ممكن. في 1 يناير 2026 كان المخزون تحت السياسة القديمة 100,000 ريال وتحت الجديدة 110,000، وفي 31 ديسمبر 2026 القيم 140,000 و155,000. كل المدخلات الأخرى ثابتة، لا ضرائب. احسب افتتاح المقارنة وأثر ربح 2026 والجرد الختامي وتعديل افتتاح دفاتر 2027. لا قيد مضاعف لورقة المقارنة.",
            "en": "In 2027 (one comparative 2026) changes FIFO to weighted average for documented more relevant and reliable information, retrospectively practicable. At 1 Jan 2026 inventory old 100,000/new 110,000; at 31 Dec 2026 old 140,000/new 155,000. Other inputs unchanged, no tax. Compute comparative opening and 2026 profit effect and closing inventory plus 2027 ledger opening adjustment; no duplicate comparative worksheet journal."
          },
          "calculation": [
            {
              "math": "110,000 − 100,000 = 10,000"
            },
            {
              "math": "155,000 − 140,000 = 15,000"
            },
            {
              "math": "15,000 − 10,000 = 5,000"
            },
            {
              "math": "10,000 + 5,000 = 15,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "تصحيح افتتاحي: المخزون – افتتاح 2027",
                "en": "Opening correction: Inventory – 2027 opening"
              },
              "debit": 15000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تصحيح افتتاحي: أرباح محتجزة افتتاحية – 2027",
                "en": "Opening correction: Opening retained earnings – 2027"
              },
              "debit": 0,
              "credit": 15000
            }
          ],
          "ref": "IAS 8:14,19–22; IAS 2:25"
        }
      ],
      "takeaways": [
        {
          "ar": "الاختيار الطوعي يحتاج مبرر جودة المعلومات.",
          "en": "Voluntary change needs information-quality rationale."
        },
        {
          "ar": "المقارنات تختلف عن قيد دفتر السنة الحالية.",
          "en": "Comparative presentation differs from current ledger entry."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الأثر الرجعي يعزز قابلية المقارنة عبر الزمن.",
          "en": "Retrospection improves comparability across periods."
        },
        "trap": {
          "ar": "لا تمرر الأثر التراكمي القديم عبر P/L الحالية السنة.",
          "en": "Do not book old cumulative effect in current P/L."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "صافي الأثر على الملكية",
              "en": "Net equity effect"
            }
          ],
          "why": {
            "ar": "الأحكام المفترضة تطلب الافتتاح فقط؛ لا تعيد المقارنة لأن القاعدة الخاصة تسود، ولا يثبت 25,000 كدخل السنة الجارية. المثال افتراضي لا ينسب هذا الانتقال إلى معيار بعينه.",
            "en": "Hypothetical specific transition requires opening only; no comparative restatement because specific rule prevails, and 25,000 not current-year income. Not claiming particular issued standard has this transition."
          }
        },
        {
          "steps": [
            {
              "ar": "أثر افتتاح المقارنة",
              "en": "Earliest comparative opening effect"
            },
            {
              "ar": "أثر الختام 2026",
              "en": "2026 closing inventory effect"
            },
            {
              "ar": "أثر ربح 2026",
              "en": "2026 profit effect"
            },
            {
              "ar": "تعديل افتتاح 2027",
              "en": "2027 opening adjustment"
            }
          ],
          "why": {
            "ar": "المقارنة تعدّل افتتاح 2026 +10,000 وربح 2026 +5,000 والختام +15,000؛ قيد افتتاح 2027 تراكمي واحد. لا يسجل 5,000 أو 15,000 في P/L 2027 ولا تكرر تعديل العرض كقيد دفتر.",
            "en": "Restate comparative opening 2026 +10,000, 2026 profit +5,000 and closing +15,000; one cumulative 2027 opening journal. Neither 5,000 nor 15,000 goes to 2027 P/L; do not post presentation restatement twice."
          }
        }
      ],
      "exam": {
        "ar": "SHOW أقدم افتتاح وحركة المقارنة والختام والقيد الحالي.",
        "en": "SHOW earliest opening, comparative movement, closing and current ledger entry."
      }
    }
  },
  {
    "sheet": {
      "id": "ias8-estimates",
      "title": {
        "ar": "تغيير التقديرات والتطبيق المستقبلي",
        "en": "Changes in estimates and prospective recognition"
      },
      "summary": {
        "ar": "التقدير مبلغ نقدي يخضع لعدم يقين القياس؛ تحديثه بسبب معلومات/تطورات جديدة ليس تصحيح خطأ سابقًا، ويطبق مستقبلًا.",
        "en": "Estimate is monetary amount subject to measurement uncertainty; updating for new information/developments is not correction of prior error and is prospective."
      },
      "rules": [
        {
          "title": {
            "ar": "التقدير",
            "en": "Accounting estimate"
          },
          "detail": {
            "ar": "تستخدم المنشأة تقنيات ومدخلات القياس لتطوير تقدير مثل ECL وNRV وFV والإهلاك والمخصصات. تغير المدخل أو التقنية نتيجة معلومة جديدة عادة تغيير تقدير إلا لتصحيح خطأ سابق.",
            "en": "Use measurement techniques and inputs to develop estimates such as ECL, NRV, FV, depreciation and provisions. Change in input/technique from new information generally estimate change unless correction of prior error."
          },
          "ref": "IAS 8:32–34A"
        },
        {
          "title": {
            "ar": "تمييز السياسة",
            "en": "Policy distinction"
          },
          "detail": {
            "ar": "تغير أساس القياس تطبيقٌ لسياسة مختلفة وليس تقديرًا. إذا صعب التمييز بين تغيير السياسة والتقدير بعد التحليل، تعامل معه كتغيير تقدير.",
            "en": "Change in measurement basis is policy change rather than estimate. If distinction remains difficult after analysis, treat as estimate change."
          },
          "ref": "IAS 8:35"
        },
        {
          "title": {
            "ar": "التطبيق والإفصاح",
            "en": "Recognition/disclosure"
          },
          "detail": {
            "ar": "أثبت أثر تغيير التقدير في P/L للفترة الحالية إذا أثر فيها فقط أو الحالية والمستقبلية عند الانطباق. إذا أدى لتغير أصل/التزام أو ملكية عدل الدفترية في فترة التغير. أفصح عن الطبيعة والمبلغ المؤثر حاليًا أو متوقع مستقبلًا، إلا إذا تعذر تقدير الأثر المستقبلي أفصح عن ذلك.",
            "en": "Recognise estimate-change effect in current P/L if current only or current/future as applicable. If changes asset/liability/equity adjust carrying in change period. Disclose nature and amount current or expected future impact; disclose when future impact impracticable to estimate."
          },
          "ref": "IAS 8:36–40"
        }
      ],
      "flow": [
        {
          "ar": "حدد معلومة جديدة أو خطأ قديم.",
          "en": "Identify new information or past error."
        },
        {
          "ar": "احسب القيمة الحالية المعدلة.",
          "en": "Compute revised current measurement."
        },
        {
          "ar": "طبق على المستقبل والإفصاح.",
          "en": "Apply prospectively and disclose."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "عمر متبقٍ مراجع",
            "en": "Revised remaining life"
          },
          "treatment": {
            "ar": "تغيير تقدير؛ إهلاك من الدفترية الحالية.",
            "en": "Estimate change; depreciation from current carrying amount."
          },
          "ref": "IAS 8:36–38"
        },
        {
          "item": {
            "ar": "أساس قياس مختلف",
            "en": "Different measurement basis"
          },
          "treatment": {
            "ar": "تغيير سياسة حسب الشروط.",
            "en": "Policy change subject to criteria."
          },
          "ref": "IAS 8:35"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تغيير عمر آلة وقيمتها المتبقية",
            "en": "Machine life and residual revision"
          },
          "prompt": {
            "ar": "آلة تكلفة 600,000 ريال وصفر قيمة متبقية وعمر أولي 6 سنوات بالقسط الثابت. بعد سنتين كاملتين أثبت إهلاك 200,000 بناء على أفضل معلومات وقتها. في بداية سنة3 ظهرت معلومات فنية جديدة موثوقة، تقدير العمر المتبقي 5 سنوات وقيمة متبقية 25,000. لا انخفاض أو ضريبة. سجل إهلاك سنة3 فقط.",
            "en": "Machine cost SAR 600,000 nil residual initially, six-year straight-line life. After two posted years depreciation 200,000 based on best then information. At start year3 reliable new technical information revises remaining life to five years and residual to 25,000. No impairment/tax. Journal year3 depreciation only."
          },
          "calculation": [
            {
              "math": "600,000 − 200,000 = 400,000"
            },
            {
              "math": "400,000 − 25,000 = 375,000"
            },
            {
              "math": "375,000 ÷ 5 = 75,000"
            },
            {
              "math": "400,000 − 75,000 = 325,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف إهلاك سنة3",
                "en": "Year3 depreciation expense"
              },
              "debit": 75000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع إهلاك",
                "en": "Accumulated depreciation"
              },
              "debit": 0,
              "credit": 75000
            }
          ],
          "ref": "IAS 8:32–40; IAS 16:51,61"
        },
        {
          "title": {
            "ar": "مخصص ضمان مع معلومات جديدة",
            "en": "Warranty provision with new information"
          },
          "prompt": {
            "ar": "مخصص ضمان افتتاحي 48,000 ريال حسب معلومات مناسبة وقتها. في نهاية السنة ظهرت بيانات جديدة عن تكاليف الإصلاح المتوقعة التزامًا بضمان قائم، فأصبح أفضل تقدير IAS 37 يساوي 65,000. لا مطالبات مدفوعة أو التزامات جديدة أو خصم. احسب تعديل المخصص، لا تغيير سياسة ولا خطأ.",
            "en": "Opening warranty provision SAR 48,000 based on appropriate past information. New year-end evidence of expected repair costs for existing warranty obligation increases IAS 37 best estimate to 65,000. No paid claims, new obligations or discounting. Calculate adjustment, not policy change/error."
          },
          "calculation": [
            {
              "math": "65,000"
            },
            {
              "math": "65,000 − 48,000 = 17,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "مصروف ضمان",
                "en": "Warranty expense"
              },
              "debit": 17000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مخصص ضمان",
                "en": "Warranty provision"
              },
              "debit": 0,
              "credit": 17000
            }
          ],
          "ref": "IAS 8:32–40; IAS 37:36,59"
        }
      ],
      "takeaways": [
        {
          "ar": "تغير التقدير طبيعي مع المعلومات الجديدة.",
          "en": "Estimate change normal with new information."
        },
        {
          "ar": "التطبيق المستقبلي يبدأ من القيمة الحالية.",
          "en": "Prospective treatment starts with current carrying amount."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "لا تخلط تحسن المعلومات مع سوء استخدام معلومات كانت متاحة سابقًا.",
          "en": "Do not confuse better information with misuse of information previously available."
        },
        "trap": {
          "ar": "لا تعدل إهلاك سنوات سابقة بسبب عمر جديد.",
          "en": "Do not revise past depreciation due to new life estimate."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "القيمة قبل التعديل",
              "en": "Carrying before revision"
            },
            {
              "ar": "المبلغ القابل للإهلاك المراجع",
              "en": "Revised depreciable amount"
            },
            {
              "ar": "إهلاك السنة3",
              "en": "Year3 depreciation"
            },
            {
              "ar": "الختام",
              "en": "Closing carrying"
            }
          ],
          "why": {
            "ar": "التقدير السابق كان معقولًا، لا تعديل لسنتي 1 و2. الإهلاك الجديد 75,000 بدل 100,000 لو لم يتغير التقدير، أثر السنة الحالية +25,000 للربح قبل الضريبة، ويستمر وفق التقديرات الجديدة.",
            "en": "Past estimate reasonable; no adjustment years1/2. New charge 75,000 vs 100,000 unchanged, current PBT +25,000; continue under new estimate."
          }
        },
        {
          "steps": [
            {
              "ar": "المخصص المطلوب",
              "en": "Required provision"
            },
            {
              "ar": "زيادة المصروف",
              "en": "Expense increase"
            }
          ],
          "why": {
            "ar": "معلومات جديدة عن تقدير عدم اليقين وليس خطأ سابقًا؛ يثبت الفرق في P/L الحالية دون تعديل المقارنة. يُفصح عن أثر التغير بما يلزم.",
            "en": "New evidence about uncertain estimate, not old error; difference current P/L without restating comparative. Disclose change effect as required."
          }
        }
      ],
      "exam": {
        "ar": "SHOW القيمة الحالية والتقدير الجديد والأثر.",
        "en": "SHOW current carrying, estimate and effect."
      }
    }
  },
  {
    "sheet": {
      "id": "ias8-prior-errors",
      "title": {
        "ar": "أخطاء الفترات السابقة وإعادة العرض",
        "en": "Prior-period errors and retrospective restatement"
      },
      "summary": {
        "ar": "الخطأ السابق حذف أو تحريف بسبب عدم استعمال أو إساءة استعمال معلومات موثوقة متاحة عند اعتماد القوائم السابقة ويمكن توقع الحصول عليها بصورة معقولة؛ الخطأ الجوهري يعاد عرضه بأثر رجعي.",
        "en": "Prior error omission/misstatement from failure/misuse of reliable information available at prior authorisation and reasonably obtainable; material errors retrospectively restated."
      },
      "rules": [
        {
          "title": {
            "ar": "تمييز الخطأ",
            "en": "Identify error"
          },
          "detail": {
            "ar": "أخطاء حسابية أو تطبيق خاطئ للسياسة أو سهو أو تفسير خاطئ للحقائق أو احتيال. التقدير المعقول وقتها لا يتحول لخطأ بسبب تطورات لاحقة.",
            "en": "Math mistakes, policy misapplication, omissions, misinterpretation or fraud. Reasonable prior estimate does not become an error merely because of later developments."
          },
          "ref": "IAS 8:5,41"
        },
        {
          "title": {
            "ar": "أثر رجعي",
            "en": "Retrospective restatement"
          },
          "detail": {
            "ar": "صحح الأخطاء الجوهرية في أول قوائم تعتمد بعد اكتشافها بإعادة عرض المقارنة للفترة التي وقع فيها الخطأ؛ إذا سبق أقدم مقارنة، عدل الأصول والخصوم والملكية في افتتاح أقدم فترة معروضة.",
            "en": "Correct material errors in first statements authorised after discovery by restating comparative period when error occurred; if before earliest comparative restate opening assets/liabilities/equity of earliest period presented."
          },
          "ref": "IAS 8:42–43"
        },
        {
          "title": {
            "ar": "الإفصاح",
            "en": "Disclosure"
          },
          "detail": {
            "ar": "أفصح عن طبيعة الخطأ ومبلغ التصحيح لكل بند لكل فترة معروضة ولربحية السهم إذا IAS 33 ينطبق، ومبلغ التصحيح أول أقدم فترة معروضة؛ وإذا تعذر الأثر الرجعي أفصح عن الظروف وكيف ومتى تم التصحيح.",
            "en": "Disclose nature, correction per line item for each presented period and EPS if IAS 33 applies, and opening correction earliest period; if retrospective restatement impracticable disclose circumstances and how/when corrected."
          },
          "ref": "IAS 8:49"
        }
      ],
      "flow": [
        {
          "ar": "تأكد من توافر المعلومات عند الاعتماد السابق.",
          "en": "Confirm information available at prior authorisation."
        },
        {
          "ar": "حدد فترة الخطأ بالنسبة للمقارنات.",
          "en": "Locate error relative to comparative periods."
        },
        {
          "ar": "أعد العرض والافتتاح والإفصاح.",
          "en": "Restate comparatives/opening and disclose."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "خطأ جوهري في سنة مقارنة",
            "en": "Material error in comparative"
          },
          "treatment": {
            "ar": "تعديل المقارنة وأثر افتتاح الحالية السنة.",
            "en": "Restate comparative and current-year opening."
          },
          "ref": "IAS 8:42(a)"
        },
        {
          "item": {
            "ar": "خطأ قبل أقدم مقارنة",
            "en": "Error before earliest comparative"
          },
          "treatment": {
            "ar": "تعديل افتتاح أقدم فترة.",
            "en": "Restate earliest opening."
          },
          "ref": "IAS 8:42(b)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "فاتورة سابقة مهملة",
            "en": "Omitted prior-period invoice"
          },
          "prompt": {
            "ar": "في 2027 اكتشفت المنشأة فاتورة خدمة ديسمبر 2026 بمبلغ 35,000 ريال كانت مستلمة ومتاحة قبل اعتماد قوائم 2026 لكن أهملت جوهريًا. الفاتورة لا تزال غير مدفوعة في 1 يناير 2027؛ أقدم مقارنة 2026. الربح المعلن 2026 كان 200,000 قبل الضريبة، لا ضريبة في المثال. احسب تصحيح المقارنة وقيد افتتاح دفتر 2027 فقط.",
            "en": "In 2027 entity discovers December 2026 service invoice SAR 35,000 received and available before 2026 authorisation but materially omitted. Invoice unpaid at 1 Jan 2027; earliest comparative 2026. Reported 2026 PBT 200,000, ignore tax. Calculate comparative correction and 2027 ledger opening journal only."
          },
          "calculation": [
            {
              "math": "35,000"
            },
            {
              "math": "200,000 − 35,000 = 165,000"
            },
            {
              "math": "35,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "تصحيح افتتاحي: أرباح محتجزة افتتاحية 2027",
                "en": "Opening correction: Opening retained earnings 2027"
              },
              "debit": 35000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تصحيح افتتاحي: ذمم دائنة خدمة",
                "en": "Opening correction: Service payable"
              },
              "debit": 0,
              "credit": 35000
            }
          ],
          "ref": "IAS 8:5,42,49"
        },
        {
          "title": {
            "ar": "خطأ سبق أقدم مقارنة",
            "en": "Error predating earliest comparative"
          },
          "prompt": {
            "ar": "في 2027 اكتشف خطأ جوهريًا متاح البيانات منذ 2024: أصل معدة تكلفته 120,000 ريال دفع واعتبر مصروفًا في 1 يناير 2024 بدلاً من أصل واجب الرسملة. عمر 6 سنوات، صفر متبقي، إهلاك خطي. أقدم مقارنة 2026، ولم تسجل أي إهلاكات. الأثر بلا ضريبة. احسب رصيد افتتاح 2026 المعاد عرضه، إهلاك مقارنة 2026، وقيد افتتاح دفتر 2027 (مع إجمالي الأصل والمجمع).",
            "en": "In 2027 discovers material error whose data available since 2024: SAR 120,000 equipment paid and expensed on 1 Jan 2024 instead of qualifying capitalisation. Six-year life nil residual straight-line. Earliest comparative 2026, no depreciation ever posted. Ignore tax. Compute restated 2026 opening, comparative depreciation and 2027 ledger opening journal with gross asset/accumulated depreciation."
          },
          "calculation": [
            {
              "math": "120,000 ÷ 6 = 20,000"
            },
            {
              "math": "20,000 × 2 = 40,000"
            },
            {
              "math": "120,000 − 40,000 = 80,000"
            },
            {
              "math": "20,000"
            },
            {
              "math": "40,000 + 20,000 = 60,000"
            },
            {
              "math": "120,000 − 60,000 = 60,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "تصحيح افتتاحي: معدات – تصحيح افتتاح 2027",
                "en": "Opening correction: Equipment – opening 2027 correction"
              },
              "debit": 120000,
              "credit": 0
            },
            {
              "account": {
                "ar": "تصحيح افتتاحي: مجمع إهلاك – افتتاح 2027",
                "en": "Opening correction: Accumulated depreciation – opening 2027"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "تصحيح افتتاحي: أرباح محتجزة افتتاحية",
                "en": "Opening correction: Opening retained earnings"
              },
              "debit": 0,
              "credit": 60000
            }
          ],
          "ref": "IAS 8:42(b),49; IAS 16"
        }
      ],
      "takeaways": [
        {
          "ar": "الخطأ الجوهري السابق يعاد عرضه لا تحميله السنة الحالية.",
          "en": "Material prior error restated, not charged current year."
        },
        {
          "ar": "المعلومات المتاحة آنذاك معيار التمييز.",
          "en": "Information available then drives distinction."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "إعادة العرض تصحح تاريخ المقارنة من دون تشويه الأداء الحالي.",
          "en": "Restatement corrects past comparison without distorting current performance."
        },
        "trap": {
          "ar": "لا تجعل كل خطأ تغيير تقدير.",
          "en": "Do not label every error an estimate change."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "مصروف إضافي في مقارنة 2026",
              "en": "Additional 2026 comparative expense"
            },
            {
              "ar": "الربح المصحح 2026",
              "en": "Corrected 2026 profit"
            },
            {
              "ar": "زيادة الالتزام والخصم من الملكية",
              "en": "Liability increase/equity deduction"
            }
          ],
          "why": {
            "ar": "المقارنة 2026 تعاد بمصروف وربح أقل 35,000 والتزام أعلى. قيد دفتر 2027 في الافتتاح لا المصروف الحالي. عند دفع الفاتورة يخفض الالتزام مقابل النقد دون مصروف مكرر.",
            "en": "2026 comparative expense up and profit down 35,000, liability up. 2027 ledger journal at opening rather than current expense. On payment reduce liability for cash, no duplicate expense."
          }
        },
        {
          "steps": [
            {
              "ar": "الإهلاك السنوي",
              "en": "Annual depreciation"
            },
            {
              "ar": "افتتاح 2026: مجمع",
              "en": "Opening 2026 accumulated"
            },
            {
              "ar": "أثر افتتاح 2026",
              "en": "Opening 2026 net correction"
            },
            {
              "ar": "إهلاك المقارنة",
              "en": "2026 comparative depreciation"
            },
            {
              "ar": "مجمع افتتاح 2027",
              "en": "Opening 2027 accumulated"
            },
            {
              "ar": "التصحيح التراكمي 2027",
              "en": "Cumulative 2027 correction"
            }
          ],
          "why": {
            "ar": "افتتاح 2026 يعاد بإضافة صافي أصل وملكية 80,000؛ 2026 يضاف مصروف إهلاك20,000 في المقارنة فقط. قيد افتتاح 2027 يصلح الرصيد التراكمي 60,000 وليس مصروفًا جديدًا أو قيدًا مكررًا لكل سنة. إهلاك 2027 العادي منفصل.",
            "en": "Restate 2026 opening net asset and equity +80,000; 2026 comparative depreciation +20,000 only. 2027 opening journal fixes cumulative 60,000, not new expense or duplicate each year. Normal 2027 depreciation separate."
          }
        }
      ],
      "exam": {
        "ar": "SHOW افتتاح أقدم مقارنة، أثر السنوات وقيد الافتتاح الحالي فقط.",
        "en": "SHOW earliest opening, period effects and current opening journal only."
      }
    }
  },
  {
    "sheet": {
      "id": "ias8-impracticability-disclosures",
      "title": {
        "ar": "التعذر العملي والإفصاح عن التغييرات",
        "en": "Impracticability and change disclosures"
      },
      "summary": {
        "ar": "التعذر لا يعني صعوبة أو تكلفة فقط؛ هو عدم القدرة بعد بذل كل جهد معقول، وتطبق السياسة أو تصحح الأخطاء من أقدم تاريخ عملي ممكن دون استخدام أثر رجعي للمعلومات الجديدة.",
        "en": "Impracticability is inability after every reasonable effort, not mere difficulty/cost; apply changes or correct errors from earliest practicable date without hindsight."
      },
      "rules": [
        {
          "title": {
            "ar": "تعريف التعذر",
            "en": "Definition"
          },
          "detail": {
            "ar": "يتعذر التطبيق أو إعادة العرض لفترة معينة إذا تعذر تحديد آثارها أو تطلب افتراض نوايا الإدارة وقتها أو تقديرات مهمة يتعذر فصل معلومات الظروف السابقة المتاحة حين اعتماد القوائم عن المعلومات اللاحقة بصورة موضوعية.",
            "en": "Retrospective application/restatement impracticable for a period if effects not determinable or requires prior management-intention assumptions or significant estimation unable objectively to distinguish information about prior conditions available at authorisation from later information."
          },
          "ref": "IAS 8:5,50–53"
        },
        {
          "title": {
            "ar": "أقدم تاريخ عملي",
            "en": "Earliest practicable date"
          },
          "detail": {
            "ar": "إذا تعذر تحديد الأثر الخاص بفترة مقارنة، عدل الافتتاح لأول فترة يمكن فيها التطبيق أو إعادة العرض، وقد تكون الحالية. وإذا تعذر تحديد الأثر التراكمي في بداية الحالية، طبق مستقبلًا من أقدم تاريخ عملي ممكن؛ لا تخترع أرقامًا.",
            "en": "If period-specific effects impracticable, adjust opening of earliest period for which application/restatement practicable, possibly current. If cumulative effect at current beginning impracticable, apply prospectively from earliest practicable date; do not invent numbers."
          },
          "ref": "IAS 8:23–25,43–45"
        },
        {
          "title": {
            "ar": "إفصاح السياسات والتقديرات والأخطاء",
            "en": "Policy, estimate and error disclosures"
          },
          "detail": {
            "ar": "عند تغيير السياسة أفصح عن طبيعته وأحكام الانتقال أو سبب جودة المعلومات والتعديلات لكل بند وفترة مع ربحية السهم عند انطباقها، وأسباب التعذر وكيف ومتى طبق. تقدير: طبيعة ومبلغ أثر حالي/مستقبلي أو تعذر تقديره؛ خطأ: طبيعة وتصحيح المقارنة والافتتاح وأسباب التعذر.",
            "en": "For policy change disclose nature, transition terms or improved information rationale, adjustments by line/period with EPS where applicable, reasons for impracticability and how/when applied. Estimates: nature and current/future effect or impracticability; errors: nature, comparative and opening corrections, and reasons impracticable."
          },
          "ref": "IAS 8:28–31,39–40,49"
        }
      ],
      "flow": [
        {
          "ar": "ابذل كل جهد معقول للحصول على بيانات الفترة.",
          "en": "Make every reasonable effort to obtain historical data."
        },
        {
          "ar": "حدد أقدم تاريخ يمكن فيه القياس الموثوق دون معلومات لاحقة.",
          "en": "Identify earliest reliable date without hindsight."
        },
        {
          "ar": "وثق ما تعذر وأفصح عن طبيعة التطبيق وتصحيحه.",
          "en": "Document limitations and disclose how applied/corrected."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "تحديد الأثر التراكمي ممكن",
            "en": "Cumulative effect practicable"
          },
          "treatment": {
            "ar": "عدل افتتاح أقدم فترة عملية ممكنة.",
            "en": "Adjust earliest practicable opening."
          },
          "ref": "IAS 8:24,44"
        },
        {
          "item": {
            "ar": "الأثر التراكمي غير ممكن",
            "en": "Cumulative effect impracticable"
          },
          "treatment": {
            "ar": "طبق من أقدم تاريخ عملي دون اختلاق المقارنة.",
            "en": "Apply from earliest practicable date without invented comparative."
          },
          "ref": "IAS 8:25,45"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تعذر فترة مقارنة مع إمكان الأثر التراكمي",
            "en": "Impracticable comparative but cumulative effect available"
          },
          "prompt": {
            "ar": "في 2027 تغيرت سياسة مؤهلة لمخزون. أقدم مقارنة 2026. رغم كل جهد معقول، بيانات افتتاح 2026 وحركات سنة 2026 غير قابلة للاستعادة، ولا يمكن فصل التقديرات المبنية على معلومات لاحقة، لذا الأثر الخاص بفترة 2026 متعذر. جرد موثق عند 1 يناير 2027 يحدد بشكل مستقل الأثر التراكمي الممكن دون أثر لاحق: رصيد مخزون قديم 300,000 ريال وجديد 325,000. لا ضريبة. احسب التعديل الافتتاحي الحالي واشرح الإفصاح عن التعذر؛ لا قيد مقارن مختلق.",
            "en": "In 2027 qualifying inventory policy change. Earliest comparative 2026. Despite every reasonable effort, 2026 opening and movement data unrecoverable, cannot separate later-informed estimates, so period-specific 2026 effects impracticable. Independently documented 1 Jan 2027 stock establishes cumulative effect without hindsight: old inventory SAR 300,000, new 325,000. Ignore tax. Compute current opening adjustment and explain impracticability disclosure; no fabricated comparative journal."
          },
          "calculation": [
            {
              "math": "325,000 − 300,000 = 25,000"
            },
            {
              "math": "Not determinable; no fabricated amount"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "Opening correction: مخزون افتتاح 2027",
                "en": "Opening correction: inventory 2027"
              },
              "debit": 25000,
              "credit": 0
            },
            {
              "account": {
                "ar": "Opening correction: أرباح محتجزة",
                "en": "Opening correction: retained earnings"
              },
              "debit": 0,
              "credit": 25000
            }
          ],
          "ref": "IAS 8:23–25,29,50–53"
        }
      ],
      "takeaways": [
        {
          "ar": "الكلفة وحدها لا توضح التعذر.",
          "en": "Cost alone does not demonstrate impracticability."
        },
        {
          "ar": "لا تستخدم معلومات ظهرت لاحقًا لإعادة بناء نوايا سابقة.",
          "en": "Do not use later information to reconstruct prior intentions."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التعذر يحمي من مصالحة ظاهرية مبنية على بيانات غير قابلة للإثبات.",
          "en": "Impracticability prevents false reconciliation using unsupported data."
        },
        "trap": {
          "ar": "لا تتوقف عن التطبيق كله إذا وجدت فترة لاحقة عملية.",
          "en": "Do not abandon all application if a later date is practicable."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأثر التراكمي عند التاريخ العملي",
              "en": "Cumulative effect at practicable date"
            },
            {
              "ar": "أثر 2026 المفصل",
              "en": "Period-specific 2026 effect"
            }
          ],
          "why": {
            "ar": "يعدل افتتاح أقدم فترة عملية ممكنة وهي 2027 بمبلغ 25,000، ولا يخترع حركة مقارنة 2026. يوضح سبب التعذر وطبيعة التغيير وكيف ومتى طبق وأثره الموثوق. لو تعذر الأثر التراكمي أيضًا طبق مستقبلًا من أقدم تاريخ عملي ممكن.",
            "en": "Adjust earliest practicable opening, 2027, by 25,000; do not invent 2026 comparative movement. Disclose reasons and nature, how/when applied and reliable effect. If cumulative effect also impracticable apply prospectively from earliest practicable date."
          }
        }
      ],
      "exam": {
        "ar": "SHOW أقدم تاريخ ممكن وأثره، EXPLAIN التعذر والإفصاح.",
        "en": "SHOW earliest practicable date/effect, EXPLAIN limitation and disclosure."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
