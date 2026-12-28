import type { IfrsTopic } from "./ifrs-topic-workbooks";

/** Original bilingual IAS 20 study cases. References: issued IAS 20, SIC-10, IAS 41, IAS 36, IFRS 9 and ACCA DipIFR examinable documents (Dec 2026–Jun 2027). No examination model imported. */
export const ias20Topics = [
  {
    "sheet": {
      "id": "ias20-scope-assurance",
      "title": {
        "ar": "النطاق والضمان المعقول",
        "en": "Scope and reasonable assurance"
      },
      "summary": {
        "ar": "المنحة الحكومية نقل موارد مقابل الالتزام بشروط مرتبطة بأنشطة المنشأة؛ لا تثبت إلا بضمان معقول للالتزام والاستلام.",
        "en": "A government grant transfers resources for compliance with operating-related conditions; recognise only with reasonable assurance of compliance and receipt."
      },
      "rules": [
        {
          "title": {
            "ar": "المنحة والمساعدة",
            "en": "Grant and assistance"
          },
          "detail": {
            "ar": "المساعدة إجراء حكومي يوفر منفعة اقتصادية محددة لمنشأة أو مجموعة مؤهلة. المنحة نقل موارد مقابل الالتزام السابق أو المستقبلي بالشروط؛ تستبعد المساعدات التي لا يمكن قياسها بصورة معقولة والمعاملات غير المميزة عن التداول المعتاد.",
            "en": "Assistance is government action providing specific economic benefit to qualifying entities. Grant is transfer of resources for past/future compliance; excludes assistance not reasonably measurable and transactions indistinguishable from normal trading."
          },
          "ref": "IAS 20:3–4"
        },
        {
          "title": {
            "ar": "شرطان للاعتراف",
            "en": "Two recognition conditions"
          },
          "detail": {
            "ar": "ضمان معقول أن المنشأة ستلتزم بالشروط وأن المنحة ستستلم؛ الاستلام النقدي وحده لا يثبت الالتزام. أساس نقدي أو تخفيض واجب حكومي لا يغير طريقة المعالجة.",
            "en": "Reasonable assurance of compliance with conditions and grant receipt; cash receipt alone not conclusive of compliance. Cash or reduction of government liability does not change treatment."
          },
          "ref": "IAS 20:7–9"
        },
        {
          "title": {
            "ar": "حدود النطاق",
            "en": "Scope boundaries"
          },
          "detail": {
            "ar": "لا يشمل المزايا في تحديد الربح الضريبي أو التزام ضريبة الدخل، مشاركة الحكومة في الملكية بصفتها مالكًا، والمنح التي يشملها IAS 41. منحة لأصل بيولوجي مقاس FV ناقص تكاليف البيع وفق IAS 41: غير مشروطة عند الاستحقاق، مشروطة عند تحقق الشرط؛ للأصل البيولوجي وفق التكلفة IAS 20، والنباتات المثمرة IAS 16 ومنحها IAS 20.",
            "en": "Excludes benefits available in determining taxable profit or income tax liability, government ownership participation as owner, and grants covered by IAS 41. Grant for biological asset at FV less costs to sell under IAS 41: unconditional when receivable, conditional when conditions met; cost-measured biological assets use IAS 20, bearer plants IAS 16 and their grants IAS 20."
          },
          "ref": "IAS 20:2; IAS 41:34–38; IAS 16:3"
        },
        {
          "title": {
            "ar": "دعم قطاع أو منطقة",
            "en": "Sector/region assistance"
          },
          "detail": {
            "ar": "الدعم الحكومي بهدف تشجيع نشاط منطقة أو قطاع لا يثبت مباشرة في حقوق الملكية حتى إذا لم توجد شروط مرتبطة بتفاصيل التشغيل؛ يطبق IAS 20 عند الانطباق.",
            "en": "Government support encouraging activity in a region/industry not credited directly to equity even without specific operating conditions; apply IAS 20 as applicable."
          },
          "ref": "SIC-10"
        }
      ],
      "flow": [
        {
          "ar": "حدد هل يوجد نقل موارد من حكومة.",
          "en": "Identify government transfer of resources."
        },
        {
          "ar": "اختبر الاستثناءات والشرطين.",
          "en": "Assess exclusions and both assurance criteria."
        },
        {
          "ar": "حدد وقت الاعتراف وطبيعة المنحة.",
          "en": "Determine recognition timing and grant type."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "دعم معدات مؤهل",
            "en": "Qualifying equipment subsidy"
          },
          "treatment": {
            "ar": "IAS 20 عند ضمان الاستلام والالتزام.",
            "en": "IAS 20 with assurance of receipt/compliance."
          },
          "ref": "IAS 20:7"
        },
        {
          "item": {
            "ar": "منفعة ضريبة دخل",
            "en": "Income-tax benefit"
          },
          "treatment": {
            "ar": "خارج IAS 20؛ راجع IAS 12.",
            "en": "Outside IAS 20; consider IAS 12."
          },
          "ref": "IAS 20:2(b)"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "وعد بالدعم قبل تحقق الضمان",
            "en": "Promise before assurance"
          },
          "prompt": {
            "ar": "أعلنت الحكومة دعمًا محتملًا 100,000 ريال لشراء معدات بشرط تشغيل 30 موظفًا لمدة سنتين. المنشأة لم تستكمل دراسة القدرة المالية، ولا يوجد ضمان معقول للوفاء أو الحصول على الدعم، ولا مبلغ مستلم؛ كما تستفيد من استشارات حكومية مجانية لا يمكن قياسها بصورة معقولة. هل يوجد قيد منحة الآن؟",
            "en": "Government announces potential SAR 100,000 equipment subsidy conditional on employing 30 staff for two years. Entity has not completed viability assessment, no reasonable assurance of compliance or receipt and no cash received; free government consultancy also not reasonably measurable. Is a grant entry made now?"
          },
          "calculation": [
            {
              "math": "100,000"
            },
            {
              "math": "0"
            }
          ],
          "journals": [],
          "ref": "IAS 20:3,7,34–36; IAS 37"
        }
      ],
      "takeaways": [
        {
          "ar": "الضمان المعقول ليس مجرد استلام النقد.",
          "en": "Reasonable assurance more than cash receipt."
        },
        {
          "ar": "لا تثبت كل مساعدة كمنحة قابلة للقياس.",
          "en": "Not every assistance is measurable grant."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الشروط تحدد توقيت الاعتراف بموارد قابلة للتحقق.",
          "en": "Conditions determine recognition timing."
        },
        "trap": {
          "ar": "لا تسجل وعدًا حكوميًا غير مؤكد كإيراد.",
          "en": "Do not recognise uncertain promise as income."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المبلغ المحتمل",
              "en": "Potential grant"
            },
            {
              "ar": "المبلغ المعترف به الآن",
              "en": "Recognised now"
            }
          ],
          "why": {
            "ar": "شرطا الاعتراف غير متحققين. لا يثبت الإيراد أو ذمة عن مبلغ محتمل. الاستشارات قد تتطلب إفصاحًا عن المساعدة إذا جوهرية دون قياس مصطنع. راجع IAS 37 إن وجدت أصول محتملة بموجب شروطه.",
            "en": "Both recognition conditions not met. No income/receivable for potential amount. Consultancy may warrant material assistance disclosure without artificial valuation. Consider IAS 37 for contingent assets where applicable."
          }
        }
      ],
      "exam": {
        "ar": "EXPLAIN نقل الموارد والشرطين والاستثناء قبل الحساب.",
        "en": "EXPLAIN resource transfer, assurance and scope before calculation."
      }
    }
  },
  {
    "sheet": {
      "id": "ias20-income-matching",
      "title": {
        "ar": "منح الإيراد والمقابلة المنهجية",
        "en": "Income grants and systematic matching"
      },
      "summary": {
        "ar": "اعترف في P/L على أساس منهجي خلال الفترات التي تثبت فيها التكاليف التي تعوضها المنحة، لا على أساس التحصيل.",
        "en": "Recognise grant in P/L systematically over periods of related expenses compensated, not on cash collection."
      },
      "rules": [
        {
          "title": {
            "ar": "المقابلة",
            "en": "Matching"
          },
          "detail": {
            "ar": "المنحة المتعلقة بالدخل هي غير المرتبطة بالأصول؛ يثبت أثرها على الفترات المرتبطة بالمصروفات بطريقة منهجية، ولا تثبت مباشرة في حقوق الملكية.",
            "en": "Income grants are grants other than asset-related; match systematically to related expense periods, not directly to equity."
          },
          "ref": "IAS 20:12,15–17"
        },
        {
          "title": {
            "ar": "العرض",
            "en": "Presentation"
          },
          "detail": {
            "ar": "يجوز عرض منحة الدخل في P/L دخلًا مستقلًا أو ضمن دخل آخر، أو طرحها من المصروف الذي تعوضه؛ النتيجة الصافية متساوية مع سياسة وإفصاح مناسبين.",
            "en": "May present income grant separately/other income or deduct from related expense; same net result with appropriate policy/disclosure."
          },
          "ref": "IAS 20:29–31"
        },
        {
          "title": {
            "ar": "خسائر سابقة أو دعم فوري",
            "en": "Past losses or immediate support"
          },
          "detail": {
            "ar": "منحة تصبح مستحقة لتعويض خسائر أو مصروفات سابقة أو دعم فوري بلا تكاليف مستقبلية مرتبطة، تعترف في P/L في فترة استحقاقها لا تعيد فتح فترة سابقة.",
            "en": "Grant becoming receivable to compensate prior losses/expenses or provide immediate support with no future related costs recognised in P/L in period receivable; no reopening prior period."
          },
          "ref": "IAS 20:20–22"
        }
      ],
      "flow": [
        {
          "ar": "حدد المصروف المعوض وفتراته.",
          "en": "Identify compensated costs and periods."
        },
        {
          "ar": "افصل الاستلام عن الاستحقاق في P/L.",
          "en": "Separate receipt from P/L recognition."
        },
        {
          "ar": "اختر طريقة العرض المطبقة.",
          "en": "Apply chosen presentation method."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "الدخل الإجمالي",
            "en": "Gross income"
          },
          "treatment": {
            "ar": "إيراد المنحة مستقل والمصروف كامل.",
            "en": "Separate grant income and full expense."
          },
          "ref": "IAS 20:29"
        },
        {
          "item": {
            "ar": "صافي المصروف",
            "en": "Net expense"
          },
          "treatment": {
            "ar": "يخصم دخل المنحة من المصروف المرتبط.",
            "en": "Deduct grant income from related expense."
          },
          "ref": "IAS 20:29"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "تدريب على مدى سنتين",
            "en": "Two-year training subsidy"
          },
          "prompt": {
            "ar": "منحة تدريب 90,000 ريال استلمت في أول سنة مع ضمان معقول للالتزام. تكاليف تدريب السنة الأولى المحققة 60,000 والثانية المخططة والمرتبطة 120,000؛ المنحة تعوض 50% من التكاليف المؤهلة. تكاليف السنة الأولى دفعت نقدًا. المنشأة تعرض المنحة كدخل مستقل. سجل السنة الأولى فقط، واحسب صافي المصروف وفق العرض البديل.",
            "en": "Training grant SAR 90,000 received at start of year1 with reasonable assurance of compliance. Training costs incurred Y1 60,000 and planned related Y2 120,000; grant compensates 50% of eligible costs. Y1 costs paid cash. Entity presents grant as separate income. Journal Y1 only, compute equivalent net expense under alternative presentation."
          },
          "calculation": [
            {
              "math": "60,000 × 50% = 30,000"
            },
            {
              "math": "90,000 − 30,000 = 60,000"
            },
            {
              "math": "60,000 − 30,000 = 30,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 90000,
              "credit": 0
            },
            {
              "account": {
                "ar": "منحة مؤجلة",
                "en": "Deferred grant"
              },
              "debit": 0,
              "credit": 90000
            },
            {
              "account": {
                "ar": "مصروف تدريب",
                "en": "Training expense"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "منحة مؤجلة",
                "en": "Deferred grant"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل منحة",
                "en": "Grant income"
              },
              "debit": 0,
              "credit": 30000
            }
          ],
          "ref": "IAS 20:12,29–31"
        },
        {
          "title": {
            "ar": "تعويض خسائر ودعم فوري",
            "en": "Past-loss compensation and immediate support"
          },
          "prompt": {
            "ar": "في أول سنة حالية استوفت المنشأة شروط منحتين وأصبح استلامهما مضمونًا معقولًا: تعويض 45,000 ريال لخسارة تشغيل أثبتت في السنة السابقة، ودعم فوري 25,000 بلا تكاليف مستقبلية مرتبطة. المبلغان مستحقان ولم يستلما بعد. سجل الاعتراف الحالي.",
            "en": "In current year entity qualifies for two grants with reasonable receipt assurance: SAR 45,000 compensation for operating loss recognised last year, and 25,000 immediate support with no related future costs. Both receivable, not yet collected. Journal current recognition."
          },
          "calculation": [
            {
              "math": "45,000"
            },
            {
              "math": "25,000"
            },
            {
              "math": "45,000 + 25,000 = 70,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "منح حكومية مستحقة القبض",
                "en": "Government grants receivable"
              },
              "debit": 70000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل منحة تعويض خسارة سابقة",
                "en": "Past-loss grant income"
              },
              "debit": 0,
              "credit": 45000
            },
            {
              "account": {
                "ar": "دخل دعم فوري",
                "en": "Immediate support income"
              },
              "debit": 0,
              "credit": 25000
            }
          ],
          "ref": "IAS 20:20–22"
        }
      ],
      "takeaways": [
        {
          "ar": "التحصيل ليس أساس المقابلة.",
          "en": "Cash receipt is not matching basis."
        },
        {
          "ar": "العرض الإجمالي والصافي نتيجة واحدة.",
          "en": "Gross/net presentation gives same net effect."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الاعتراف يطابق تكلفة النشاط التي دعمتها المنحة.",
          "en": "Recognition matches costs supported."
        },
        "trap": {
          "ar": "لا تعدّل سنة سابقة لتعويض أصبح مستحقًا اليوم.",
          "en": "Do not revise prior year for compensation becoming receivable now."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "استحقاق دخل السنة الأولى",
              "en": "Year1 grant income"
            },
            {
              "ar": "رصيد مؤجل",
              "en": "Deferred grant"
            },
            {
              "ar": "صافي تكلفة التدريب",
              "en": "Net training cost"
            }
          ],
          "why": {
            "ar": "دخل السنة الأولى 30,000 مرتبط بالتكاليف المحققة لا بالتحصيل 90,000، ويؤجل 60,000. العرض البديل يخفض المصروف إلى 30,000، لا قيد ثانٍ لنفس المعاملة.",
            "en": "Recognise Y1 grant income 30,000 matching actual costs, not cash 90,000, defer 60,000. Alternative presentation net expense 30,000, not an extra journal for same transaction."
          }
        },
        {
          "steps": [
            {
              "ar": "التعويض السابق",
              "en": "Past-loss compensation"
            },
            {
              "ar": "الدعم الفوري",
              "en": "Immediate support"
            },
            {
              "ar": "دخل الفترة",
              "en": "Current-period income"
            }
          ],
          "why": {
            "ar": "يعترف الآن عند الاستحقاق؛ ليست تسوية خطأ سنة سابقة ولا دخلًا مؤجلًا لمصروفات مستقبلية غير موجودة. يُفصح عن الأثر وفق أهميته.",
            "en": "Recognise now when receivable; not prior-year error correction or deferred income for non-existent future costs. Disclose effect as appropriate."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الاستحقاق والمؤجل وصافي المصروف.",
        "en": "SHOW earned grant, deferral and net expense."
      }
    }
  },
  {
    "sheet": {
      "id": "ias20-asset-gross-net",
      "title": {
        "ar": "منح الأصول: المؤجل وخصم الأصل",
        "en": "Asset grants: deferred income and asset deduction"
      },
      "summary": {
        "ar": "عندما يكون الشرط الأساسي اقتناء أو بناء أصل طويل الأجل، يجوز عرضه دخلًا مؤجلًا أو خصمًا من الدفترية، مع المقابلة المنهجية.",
        "en": "When primary condition is acquisition/construction of long-term asset, present as deferred income or deduction from carrying amount, matched systematically."
      },
      "rules": [
        {
          "title": {
            "ar": "المنحة المرتبطة بأصل",
            "en": "Asset-related grant"
          },
          "detail": {
            "ar": "شرطها الأساسي شراء أو إنشاء أو اقتناء أصل طويل الأجل؛ قد ترافقها شروط موقع أو مدة احتفاظ. أثبتها عند توفر ضمان معقول استلامًا والتزامًا.",
            "en": "Primary condition to buy/build/acquire long-term asset; subsidiary location/holding conditions may apply. Recognise with reasonable assurance of receipt and compliance."
          },
          "ref": "IAS 20:3,7"
        },
        {
          "title": {
            "ar": "طريقتا العرض",
            "en": "Both presentation methods"
          },
          "detail": {
            "ar": "دخل مؤجل يثبت في P/L منهجيًا خلال العمر النافع؛ أو خصم المنحة من القيمة الدفترية وإثباتها ضمنًا بانخفاض الإهلاك. الأثر الصافي واحد مع تطابق التقديرات.",
            "en": "Deferred income recognised in P/L systematically over useful life, or deduct grant from carrying amount and recognise implicitly via reduced depreciation. Same net result if estimates consistent."
          },
          "ref": "IAS 20:24–27"
        },
        {
          "title": {
            "ar": "الأصول غير القابلة للإهلاك",
            "en": "Non-depreciable assets"
          },
          "detail": {
            "ar": "المنح لأصل غير قابل للإهلاك قد تتطلب الوفاء بالتزامات معينة؛ يثبت الدخل خلال الفترات التي تتحمل تكلفة الوفاء بها، مثل أرض مشروطة ببناء مبنى.",
            "en": "Grants for non-depreciable assets may require obligations; recognise over periods bearing costs of meeting obligations, e.g. land conditional on building."
          },
          "ref": "IAS 20:18"
        }
      ],
      "flow": [
        {
          "ar": "حدد الأصل وشروط الدعم والعمر.",
          "en": "Identify asset, conditions and life."
        },
        {
          "ar": "اختر المؤجل أو صافي الأصل.",
          "en": "Choose deferred or net asset."
        },
        {
          "ar": "احسب المصروف الصافي وقيمة الختام.",
          "en": "Compute net expense and closing amounts."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "طريقة المؤجل",
            "en": "Deferred method"
          },
          "treatment": {
            "ar": "أصل بالقيمة الإجمالية ومنحة مؤجلة منفصلة.",
            "en": "Gross asset with separate deferred grant."
          },
          "ref": "IAS 20:26"
        },
        {
          "item": {
            "ar": "طريقة الخصم",
            "en": "Deduction method"
          },
          "treatment": {
            "ar": "الأصل بعد خصم المنحة وإهلاك أقل.",
            "en": "Asset net of grant with lower depreciation."
          },
          "ref": "IAS 20:27"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "نموذج المؤجل: شراء آلة",
            "en": "Deferred-income model for machine"
          },
          "prompt": {
            "ar": "آلة اشتريت نقدًا 500,000 ريال أول السنة، عمر 5 سنوات وقيمة متبقية صفر وإهلاك خطي. منحة معدات 100,000 نقدًا استلمت عند الشراء مع ضمان معقول للوفاء. طبق المؤجل الإجمالي، سجل الشراء والمنحة وإغلاق السنة الأولى فقط.",
            "en": "Machine bought cash SAR 500,000 at year start, five-year life nil residual straight-line. Asset grant cash 100,000 received at purchase with reasonable assurance. Apply gross deferred method, journal purchase, grant and Y1 close only."
          },
          "calculation": [
            {
              "math": "500,000 ÷ 5 = 100,000"
            },
            {
              "math": "100,000 ÷ 5 = 20,000"
            },
            {
              "math": "100,000 − 20,000 = 80,000"
            },
            {
              "math": "500,000 − 100,000 = 400,000; 100,000 − 20,000 = 80,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "معدات",
                "en": "Equipment"
              },
              "debit": 500000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 500000
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 100000,
              "credit": 0
            },
            {
              "account": {
                "ar": "منحة أصل مؤجلة",
                "en": "Deferred asset grant"
              },
              "debit": 0,
              "credit": 100000
            },
            {
              "account": {
                "ar": "مصروف إهلاك",
                "en": "Depreciation expense"
              },
              "debit": 100000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع إهلاك",
                "en": "Accumulated depreciation"
              },
              "debit": 0,
              "credit": 100000
            },
            {
              "account": {
                "ar": "منحة أصل مؤجلة",
                "en": "Deferred asset grant"
              },
              "debit": 20000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل منحة",
                "en": "Grant income"
              },
              "debit": 0,
              "credit": 20000
            }
          ],
          "ref": "IAS 20:12,24–26"
        },
        {
          "title": {
            "ar": "المعالجة البديلة بصافي الأصل",
            "en": "Alternative net-asset model"
          },
          "prompt": {
            "ar": "حالة مستقلة بنفس الأرقام للمقارنة: آلة 500,000 ريال نقدًا أول السنة، منحة 100,000 نقدًا مع ضمان معقول. العمر خمس سنوات والقيمة المتبقية صفر. سياسة المنشأة خصم المنحة من الأصل. سجل الشراء والمنحة والإهلاك للسنة الأولى.",
            "en": "Independent same-number comparison: SAR 500,000 cash machine at year start, cash grant 100,000 with reasonable assurance. Five-year life, nil residual. Entity policy deduct grant from asset. Journal purchase, grant and Y1 depreciation."
          },
          "calculation": [
            {
              "math": "500,000 − 100,000 = 400,000"
            },
            {
              "math": "400,000 ÷ 5 = 80,000"
            },
            {
              "math": "400,000 − 80,000 = 320,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "معدات",
                "en": "Equipment"
              },
              "debit": 500000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 500000
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 100000,
              "credit": 0
            },
            {
              "account": {
                "ar": "معدات – خصم منحة",
                "en": "Equipment – grant deduction"
              },
              "debit": 0,
              "credit": 100000
            },
            {
              "account": {
                "ar": "مصروف إهلاك",
                "en": "Depreciation expense"
              },
              "debit": 80000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مجمع إهلاك",
                "en": "Accumulated depreciation"
              },
              "debit": 0,
              "credit": 80000
            }
          ],
          "ref": "IAS 20:24,27"
        }
      ],
      "takeaways": [
        {
          "ar": "الأثر الصافي واحد للطريقتين.",
          "en": "Same net P/L for both methods."
        },
        {
          "ar": "لا تجمع بين الخصم ودخل المنحة.",
          "en": "Do not combine deduction and grant income."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الاعتراف المنهجي يظهر تكلفة الأصل بعد الدعم على مدى منفعة الأصل.",
          "en": "Matching reflects supported asset cost over useful life."
        },
        "trap": {
          "ar": "لا تعترف بمنحة الأصل فورًا بالكامل إذا هناك تكلفة مستقبلية.",
          "en": "Do not recognise entire asset grant upfront where costs arise later."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "إهلاك السنة",
              "en": "Annual depreciation"
            },
            {
              "ar": "دخل المنحة",
              "en": "Grant income"
            },
            {
              "ar": "صافي مصروف السنة",
              "en": "Net expense"
            },
            {
              "ar": "الأصل والمؤجل ختامًا",
              "en": "Closing asset and deferral"
            }
          ],
          "why": {
            "ar": "تبقى المعدات 400,000 والمؤجل 80,000 منفصلين، وأثر P/L مصروف صافي 80,000. لا يثبت كامل دخل المنحة عند الشراء.",
            "en": "Equipment 400,000 and deferred 80,000 remain separate; P/L net expense 80,000. Do not recognise full grant income upon purchase."
          }
        },
        {
          "steps": [
            {
              "ar": "صافي التكلفة",
              "en": "Net cost"
            },
            {
              "ar": "الإهلاك",
              "en": "Depreciation"
            },
            {
              "ar": "القيمة الختامية",
              "en": "Closing carrying amount"
            }
          ],
          "why": {
            "ar": "صافي مصروف 80,000 مطابق لطريقة المؤجل؛ صافي الأصل 320,000 يوافق أصل إجمالي ختامي 400,000 ناقص مؤجل 80,000. لا تثبت دخل منحة مرة أخرى.",
            "en": "Net expense 80,000 equals deferred method; net carrying 320,000 matches gross closing 400,000 less deferred 80,000. No additional grant income entry."
          }
        }
      ],
      "exam": {
        "ar": "SHOW كل طريقة وفرق العرض دون تكرار قيود.",
        "en": "SHOW both methods and presentation difference without duplicate entries."
      }
    }
  },
  {
    "sheet": {
      "id": "ias20-nonmonetary",
      "title": {
        "ar": "المنحة غير النقدية",
        "en": "Non-monetary grants"
      },
      "summary": {
        "ar": "قد تكون المنحة أصلًا غير نقدي كأرض أو آلة؛ المعتاد تقييم الأصل والمنحة بالقيمة العادلة ويجوز تسجيل كليهما بمبلغ اسمي.",
        "en": "Grant may be non-monetary e.g. land or machine; usual practice FV asset/grant, alternative both at nominal amount."
      },
      "rules": [
        {
          "title": {
            "ar": "القيمة العادلة أو الاسمية",
            "en": "FV or nominal"
          },
          "detail": {
            "ar": "قيمة عادلة للأصل والمنحة هي المعتادة وفق القياس الملائم؛ يجوز مبلغ اسمي للأصل والمنحة معًا، لا خليط بينهما.",
            "en": "FV for asset and grant usual, using applicable measurement; nominal amount also permitted for both asset and grant, not mixed bases."
          },
          "ref": "IAS 20:23"
        },
        {
          "title": {
            "ar": "الشروط والاعتراف",
            "en": "Conditions and recognition"
          },
          "detail": {
            "ar": "تطبق شروط الضمان المعقول حتى إذا حُوّل الأصل بالفعل. إذا ارتبطت منحة أرض بإنشاء مبنى أو التزامات تشغيلية، وزعها على الفترات المتعلقة بتكاليف الوفاء.",
            "en": "Reasonable assurance still required even if asset transferred. If land grant linked to construction or operating obligations, recognise over periods with costs of meeting them."
          },
          "ref": "IAS 20:7,18"
        },
        {
          "title": {
            "ar": "السياسة",
            "en": "Policy"
          },
          "detail": {
            "ar": "حدد طريقة العرض المناسبة لمنح الأصول مع الإفصاح عن السياسة. راجع IFRS 13 لقياس FV وليس أصل كل منحة بالضرورة قابلًا للإهلاك.",
            "en": "Apply asset-grant presentation policy and disclose it. Consider IFRS 13 for FV; not every granted asset is depreciable."
          },
          "ref": "IAS 20:23–27,39; IFRS 13"
        }
      ],
      "flow": [
        {
          "ar": "حدد الأصل غير النقدي والشروط.",
          "en": "Identify non-monetary asset and conditions."
        },
        {
          "ar": "اختر الأساس المتسق.",
          "en": "Use consistent measurement basis."
        },
        {
          "ar": "حدد فترات المقابلة.",
          "en": "Identify matching periods."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "FV",
            "en": "Fair value"
          },
          "treatment": {
            "ar": "الأصل والمنحة بالقيمة نفسها.",
            "en": "Asset/grant at same FV."
          },
          "ref": "IAS 20:23"
        },
        {
          "item": {
            "ar": "اسمي",
            "en": "Nominal"
          },
          "treatment": {
            "ar": "الأصل والمنحة بالمبلغ الاسمي نفسه.",
            "en": "Both asset/grant same nominal amount."
          },
          "ref": "IAS 20:23"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "أرض مجانية مع التزام تشغيل",
            "en": "Free land with operating obligation"
          },
          "prompt": {
            "ar": "منحت الحكومة أرضًا FV 120,000 ريال دون مقابل بشرط تشغيل منشأة لخمس سنوات؛ يوجد ضمان معقول للالتزام. تفترض المسألة تحمل تكاليف الوفاء بالتساوي على خمس سنوات، أتمت المنشأة سنة واحدة. تستخدم المنشأة FV والمؤجل. احسب الاعتراف والإفراج في السنة الأولى، وقارن فقط بديل المبلغ الاسمي المفترض 1 ريال اختيارًا مستقلاً (لا قيد له).",
            "en": "Government grants land FV SAR 120,000 free conditional on five-year facility operation; reasonable assurance exists. Assume costs of satisfying obligation incurred evenly over five years; one year completed. Entity uses FV/deferred income. Journal recognition/release in Y1, compare independent nominal amount alternative SAR 1 only (no journal for alternative)."
          },
          "calculation": [
            {
              "math": "120,000"
            },
            {
              "math": "120,000 ÷ 5 = 24,000"
            },
            {
              "math": "120,000 − 24,000 = 96,000"
            },
            {
              "math": "1 ÷ 5 = 0.20"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "أرض",
                "en": "Land"
              },
              "debit": 120000,
              "credit": 0
            },
            {
              "account": {
                "ar": "منحة أصل مؤجلة",
                "en": "Deferred asset grant"
              },
              "debit": 0,
              "credit": 120000
            },
            {
              "account": {
                "ar": "منحة أصل مؤجلة",
                "en": "Deferred asset grant"
              },
              "debit": 24000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل منحة",
                "en": "Grant income"
              },
              "debit": 0,
              "credit": 24000
            }
          ],
          "ref": "IAS 20:18,23,26"
        }
      ],
      "takeaways": [
        {
          "ar": "غير نقدي لا يعني دون قيمة.",
          "en": "Non-monetary does not mean valueless."
        },
        {
          "ar": "شرط تشغيل قد يمتد لأصل لا يهلك.",
          "en": "Operating obligation may extend over non-depreciable asset."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "القياس يحدد الأثر على الدفترية والدخل المؤجل.",
          "en": "Measurement determines carrying asset and deferred income."
        },
        "trap": {
          "ar": "لا تقيس الأصل FV والمنحة اسميًا معًا.",
          "en": "Do not combine FV asset with nominal grant."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "الأصل والمنحة",
              "en": "Asset and grant"
            },
            {
              "ar": "دخل السنة الأولى",
              "en": "Year1 grant income"
            },
            {
              "ar": "المؤجل الختامي",
              "en": "Closing deferral"
            },
            {
              "ar": "بديل اسمي (للمقارنة فقط)",
              "en": "Nominal alternative (comparison only)"
            }
          ],
          "why": {
            "ar": "لا إهلاك للأرض في المثال؛ المنحة تعترف على مدة تحمل تكاليف الوفاء، لا عمر أرض. البديل الاسمي اختيار لكلا الأصل والمنحة فقط وليس قيدًا إضافيًا.",
            "en": "Land not depreciated; recognise grant over obligation cost period, not land useful life. Nominal alternative is choice for both asset/grant, not additional journal."
          }
        }
      ],
      "exam": {
        "ar": "SHOW الأصل والمنحة وفترة الوفاء.",
        "en": "SHOW asset, grant and obligation period."
      }
    }
  },
  {
    "sheet": {
      "id": "ias20-government-loans",
      "title": {
        "ar": "القروض الحكومية المدعومة والقابلة للإعفاء",
        "en": "Below-market and forgivable government loans"
      },
      "summary": {
        "ar": "منفعة قرض بفائدة دون السوق تقاس بالفرق بين المتحصل والقيمة الأولية وفق IFRS 9، وتعالج منحة IAS 20. القرض القابل للإعفاء يعامل كمنحة عند ضمان معقول لاستيفاء شروط الإعفاء.",
        "en": "Below-market loan benefit equals proceeds less IFRS 9 initial carrying amount and is IAS 20 grant. Forgivable loan treated as grant when reasonable assurance of meeting forgiveness terms."
      },
      "rules": [
        {
          "title": {
            "ar": "القيمة الأولية",
            "en": "Initial amount"
          },
          "detail": {
            "ar": "قِس القرض وفق IFRS 9 أولًا؛ منفعة الدعم = الفرق بين المتحصل والقيمة الدفترية الأولية للقرض. حدد طبيعة المنحة وشروطها ومصروفاتها المعوضة؛ لا دخل فوري تلقائي.",
            "en": "Measure loan under IFRS 9 first; benefit = proceeds less initial carrying amount. Identify grant conditions and costs compensated; no automatic immediate income."
          },
          "ref": "IAS 20:10A; IFRS 9:5.1.1"
        },
        {
          "title": {
            "ar": "الزيادة اللاحقة",
            "en": "Subsequent accretion"
          },
          "detail": {
            "ar": "القرض يبقى التزامًا ويقاس حسب IFRS 9، وفائدة المعدل الفعلي تثبت خلال المدة. أثر المنحة منفصل وفق IAS 20.",
            "en": "Loan stays liability measured under IFRS 9; effective interest recognised over term. Grant accounted for separately under IAS 20."
          },
          "ref": "IAS 20:10A; IFRS 9:5.3.1"
        },
        {
          "title": {
            "ar": "الإعفاء",
            "en": "Forgiveness"
          },
          "detail": {
            "ar": "يعامل القرض القابل للإعفاء كمنحة عندما يتوافر ضمان معقول بأن المنشأة ستفي بشروط الإعفاء؛ طبق المقابلة مثل المنح الأخرى ولا تؤجل حتى الإعفاء القانوني إذا تحقق معيار الاعتراف.",
            "en": "Treat forgivable government loan as grant when reasonable assurance of meeting forgiveness terms; apply matching as other grants, not automatically delay to legal waiver once recognition criterion met."
          },
          "ref": "IAS 20:10,12"
        }
      ],
      "flow": [
        {
          "ar": "ميز القرض العادي والمنفعة والإعفاء.",
          "en": "Distinguish loan, subsidy benefit and forgiveness."
        },
        {
          "ar": "قس القرض أولًا ثم الفرق.",
          "en": "Measure loan first then difference."
        },
        {
          "ar": "حدد توقيت دخل المنحة وسداد القرض.",
          "en": "Determine grant income timing and loan settlement."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "قرض دون سوق",
            "en": "Below-market loan"
          },
          "treatment": {
            "ar": "التزام IFRS 9 + منحة فرق IAS 20.",
            "en": "IFRS 9 liability plus IAS 20 benefit."
          },
          "ref": "IAS 20:10A"
        },
        {
          "item": {
            "ar": "قرض قابل للإعفاء",
            "en": "Forgivable loan"
          },
          "treatment": {
            "ar": "منحة عند ضمان معقول للإعفاء.",
            "en": "Grant upon reasonable assurance of forgiveness."
          },
          "ref": "IAS 20:10"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "قرض دون فائدة لدعم فوري",
            "en": "Interest-free loan for immediate support"
          },
          "prompt": {
            "ar": "قرض حكومي بلا فائد ة 121,000 ريال نقدًا في بداية السنة، يسدد كاملًا بعد سنتين. معدل سوق لقرض مشابه 10%، لا رسوم، وقد ثبت أن الفرق منحة دعم فوري بلا تكاليف مستقبلية مرتبطة وضمان معقول. التزام القرض بالتكلفة المطفأة. سجل الاعتراف والفائدة للسنتين والسداد.",
            "en": "Interest-free government loan SAR 121,000 received at year start, principal repaid after two years. Market rate comparable loan 10%, no fees. Difference qualifies as immediate support grant with no related future costs and reasonable assurance. Loan at amortised cost. Journal initial recognition, both years' interest and repayment."
          },
          "calculation": [
            {
              "math": "121,000 ÷ 1.21 = 100,000"
            },
            {
              "math": "121,000 − 100,000 = 21,000"
            },
            {
              "math": "100,000 × 10% = 10,000"
            },
            {
              "math": "110,000 × 10% = 11,000"
            },
            {
              "math": "100,000 + 10,000 + 11,000 = 121,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 121000,
              "credit": 0
            },
            {
              "account": {
                "ar": "قرض حكومي",
                "en": "Government loan"
              },
              "debit": 0,
              "credit": 100000
            },
            {
              "account": {
                "ar": "دخل منحة دعم فوري",
                "en": "Immediate support grant income"
              },
              "debit": 0,
              "credit": 21000
            },
            {
              "account": {
                "ar": "مصروف فائدة سنة1",
                "en": "Year1 interest expense"
              },
              "debit": 10000,
              "credit": 0
            },
            {
              "account": {
                "ar": "قرض حكومي",
                "en": "Government loan"
              },
              "debit": 0,
              "credit": 10000
            },
            {
              "account": {
                "ar": "مصروف فائدة سنة2",
                "en": "Year2 interest expense"
              },
              "debit": 11000,
              "credit": 0
            },
            {
              "account": {
                "ar": "قرض حكومي",
                "en": "Government loan"
              },
              "debit": 0,
              "credit": 11000
            },
            {
              "account": {
                "ar": "قرض حكومي",
                "en": "Government loan"
              },
              "debit": 121000,
              "credit": 0
            },
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 0,
              "credit": 121000
            }
          ],
          "ref": "IAS 20:10A,20; IFRS 9:5.1.1"
        },
        {
          "title": {
            "ar": "قرض قابل للإعفاء لبرنامج تدريب",
            "en": "Forgivable loan for training"
          },
          "prompt": {
            "ar": "دفعت الحكومة 60,000 ريال بموجب قرض قابل للإعفاء بالكامل إذا أتمت المنشأة برنامج تدريب لعامين. عند الاستلام يوجد ضمان معقول باستيفاء الشروط لذا يعامل كمنحة، والبرنامج يتكبد تكاليف مؤهلة 30,000 سنويًا مغطاة بالكامل، أتمت السنة الأولى. سجل استلام المنحة ودخل سنة1 فقط؛ تكاليف التدريب مثبتة بالفعل.",
            "en": "Government advances SAR 60,000 under fully forgivable loan if entity completes two-year training programme. At receipt reasonable assurance of meeting forgiveness terms exists, so treated as grant. Eligible programme costs SAR 30,000 per year fully compensated, first year completed. Journal receipt and Y1 grant income only; training expense already recorded."
          },
          "calculation": [
            {
              "math": "60,000"
            },
            {
              "math": "30,000 × 100% = 30,000"
            },
            {
              "math": "60,000 − 30,000 = 30,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "النقد",
                "en": "Cash"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "منحة مؤجلة",
                "en": "Deferred grant"
              },
              "debit": 0,
              "credit": 60000
            },
            {
              "account": {
                "ar": "منحة مؤجلة",
                "en": "Deferred grant"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "دخل منحة تدريب",
                "en": "Training grant income"
              },
              "debit": 0,
              "credit": 30000
            }
          ],
          "ref": "IAS 20:10,12"
        }
      ],
      "takeaways": [
        {
          "ar": "ليس كل متحصل قرض منحة.",
          "en": "Not all loan proceeds are grant."
        },
        {
          "ar": "لا تخلط فائدة القرض ودخل الدعم.",
          "en": "Distinguish loan interest and grant income."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "فصل المنفعة عن الالتزام يعكس تمويل السوق والدعم الحكومي.",
          "en": "Separating benefit from liability reflects financing and assistance."
        },
        "trap": {
          "ar": "القرض القابل للإعفاء لا يصبح دخلًا كله تلقائيًا.",
          "en": "Forgivable loan does not automatically become all income."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "قيمة القرض الأولية",
              "en": "Initial liability"
            },
            {
              "ar": "منفعة المنحة",
              "en": "Grant benefit"
            },
            {
              "ar": "فائدة سنة1",
              "en": "Year1 interest"
            },
            {
              "ar": "فائدة سنة2",
              "en": "Year2 interest"
            },
            {
              "ar": "الرصيد عند السداد",
              "en": "Repayment balance"
            }
          ],
          "why": {
            "ar": "فرق القياس 21,000 منحة فورية حسب حقائق الدعم؛ القرض يعاد بالتكلفة المطفأة وفائدة فعلية رغم عدم دفع كوبون. لا يعفى الدين.",
            "en": "21,000 initial difference immediate grant per support facts; loan amortised and accrues effective interest despite no coupon. Debt not forgiven."
          }
        },
        {
          "steps": [
            {
              "ar": "المنحة",
              "en": "Grant amount"
            },
            {
              "ar": "دخل سنة1",
              "en": "Year1 income"
            },
            {
              "ar": "رصيد المؤجل",
              "en": "Deferred balance"
            }
          ],
          "why": {
            "ar": "رغم التسمية قرض، ضمان معقول بالإعفاء يستدعي معاملة المنحة. لا يثبت المبلغ كاملًا دخلًا لأن هناك سنة تدريب متبقية. لا تكرر مصروف التدريب المثبت.",
            "en": "Despite loan label, reasonable assurance of forgiveness triggers grant treatment. Do not recognise all income because one training year remains; no duplicate already-recorded training cost."
          }
        }
      ],
      "exam": {
        "ar": "SHOW القيمة الأولية والفرق ثم فائدة القرض ومقابلة المنحة.",
        "en": "SHOW initial liability, benefit, interest and matching."
      }
    }
  },
  {
    "sheet": {
      "id": "ias20-repayment-income",
      "title": {
        "ar": "رد منح الدخل",
        "en": "Repayment of income grants"
      },
      "summary": {
        "ar": "عندما تصبح المنحة واجبة الرد، عالج تغير التقدير وفق IAS 8؛ منحة الدخل تستخدم أي رصيد مؤجل غير مستهلك أولًا، وما يزيد P/L فورًا.",
        "en": "When grant becomes repayable, treat as change in estimate under IAS 8; income grant repayment applied to unamortised deferral first, excess immediately in P/L."
      },
      "rules": [
        {
          "title": {
            "ar": "حدث الرد",
            "en": "Repayment event"
          },
          "detail": {
            "ar": "إذا أصبحت المنحة واجبة السداد، المعالجة تغير تقدير محاسبي لا إعادة عرض تلقائية لفترات سابقة، مع مراعاة شروط IAS 8 الخاصة بالأخطاء إذا كانت الوقائع مختلفة.",
            "en": "When grant becomes repayable treat as change in accounting estimate, not automatic prior-period restatement; IAS 8 error rules apply if facts differ."
          },
          "ref": "IAS 20:32; IAS 8"
        },
        {
          "title": {
            "ar": "منحة دخل",
            "en": "Income grant"
          },
          "detail": {
            "ar": "طبق المبلغ على أي رصيد مؤجل غير مستهلك للمنحة. بقدر تجاوز الرد الرصيد أو عدم وجود مؤجل، أثبت الفرق فورًا في P/L.",
            "en": "Apply repayment against remaining unamortised deferred credit for grant. Excess over that credit or absent deferral recognised immediately in P/L."
          },
          "ref": "IAS 20:32"
        },
        {
          "title": {
            "ar": "الإفصاح",
            "en": "Disclosure"
          },
          "detail": {
            "ar": "أفصح عن الشروط غير المحققة والاحتمالات الأخرى المتعلقة بالمساعدة المثبتة، وقد تتطلب الالتزامات أو الأصول المحتملة IAS 37.",
            "en": "Disclose unfulfilled conditions and other contingencies attaching to recognised assistance, and apply IAS 37 as appropriate."
          },
          "ref": "IAS 20:11,39(c)"
        }
      ],
      "flow": [
        {
          "ar": "تحقق أن الرد أصبح واجبًا.",
          "en": "Confirm repayment now required."
        },
        {
          "ar": "حدد الرصيد المؤجل المتبقي.",
          "en": "Identify remaining deferred credit."
        },
        {
          "ar": "اطرحه من الرد وسجل الفرق.",
          "en": "Apply deferral and expense remainder."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مؤجل يغطي الرد",
            "en": "Deferral covers repayment"
          },
          "treatment": {
            "ar": "لا مصروف إضافي حتى قدر الرصيد.",
            "en": "No further expense up to credit."
          },
          "ref": "IAS 20:32"
        },
        {
          "item": {
            "ar": "الرد يتجاوز المؤجل",
            "en": "Repayment exceeds credit"
          },
          "treatment": {
            "ar": "الزائد P/L فورًا.",
            "en": "Excess immediately in P/L."
          },
          "ref": "IAS 20:32"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "منحة تدريب أصبحت واجبة الرد",
            "en": "Training grant now repayable"
          },
          "prompt": {
            "ar": "منحة دخل أصلية 100,000 ريال؛ أثبتت منشأة سابقًا 70,000 دخلًا واحتفظت بـ30,000 مؤجلًا. لظروف جديدة خالفت شرطًا وأصبح 80,000 واجب الرد فورًا، لم تدفع بعد؛ بقية المنحة 20,000 غير مستردة من الحكومة وقد استوفيت الشروط المتعلقة بها في الفترات السابقة. سجل الالتزام في تاريخ الرد الواجب فقط.",
            "en": "Original income grant SAR 100,000; previously recognised income 70,000 and deferred 30,000. New circumstances cause condition breach and 80,000 becomes immediately repayable, unpaid; remaining 20,000 not refundable and its conditions met previously. Journal liability at repayment obligation date only."
          },
          "calculation": [
            {
              "math": "min(80,000, 30,000) = 30,000"
            },
            {
              "math": "80,000 − 30,000 = 50,000"
            },
            {
              "math": "30,000 − 30,000 = 0"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "منحة دخل مؤجلة",
                "en": "Deferred income grant"
              },
              "debit": 30000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف رد منحة",
                "en": "Grant repayment expense"
              },
              "debit": 50000,
              "credit": 0
            },
            {
              "account": {
                "ar": "منحة واجبة السداد",
                "en": "Repayable grant"
              },
              "debit": 0,
              "credit": 80000
            }
          ],
          "ref": "IAS 20:32"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تعترف بكامل الرد مصروفًا مع وجود مؤجل.",
          "en": "Do not expense full repayment when deferral exists."
        },
        {
          "ar": "افصل تاريخ واجب السداد عن الدفع.",
          "en": "Separate obligation date from cash payment."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "المصروف يعكس استرداد فوائد سبق الاعتراف بها.",
          "en": "Expense reflects clawback of previously recognised benefits."
        },
        "trap": {
          "ar": "لا تعدل الفترات السابقة لمجرد تغير الظروف الآن.",
          "en": "Do not restate past periods for new circumstances."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "استخدام المؤجل",
              "en": "Use deferral"
            },
            {
              "ar": "مصروف فائض الرد",
              "en": "Excess repayment expense"
            },
            {
              "ar": "الرصيد المؤجل المتبقي",
              "en": "Closing deferred grant"
            }
          ],
          "why": {
            "ar": "المؤجل يستنفد أولًا، والزائد 50,000 P/L الآن. صافي دخل المنحة على مدى الفترات 70,000−50,000=20,000 يساوي المنحة المحتفظ بها. عند الدفع يخصم الالتزام مقابل النقد، وليس قيدًا جديدًا للمصروف.",
            "en": "Use deferral first, excess 50,000 P/L now. Lifetime net grant income 70,000−50,000=20,000 equals retained amount. On payment debit liability/credit cash, not further expense."
          }
        }
      ],
      "exam": {
        "ar": "SHOW مبلغ الرد والمؤجل والفرق ومتى يثبت.",
        "en": "SHOW repayment, deferral, excess and timing."
      }
    }
  },
  {
    "sheet": {
      "id": "ias20-repayment-asset",
      "title": {
        "ar": "رد منح الأصول والإهلاك التراكمي",
        "en": "Repayment of asset grants and cumulative depreciation"
      },
      "summary": {
        "ar": "رد منحة أصل يعالج كتغير تقدير: زيادة الدفترية للأصل أو تخفيض الدخل المؤجل وفق الطريقة الأصلية، مع الإهلاك الإضافي التراكمي الذي كان سيعترف به دون المنحة في P/L فورًا.",
        "en": "Asset grant repayment changes estimate: increase asset carrying amount or reduce deferred income depending on original method, with cumulative additional depreciation that would have been recognised without grant immediately in P/L."
      },
      "rules": [
        {
          "title": {
            "ar": "المؤجل",
            "en": "Deferred method"
          },
          "detail": {
            "ar": "خفض رصيد الدخل المؤجل بمقدار الرد؛ إذا نفد، ثبت المتبقي في P/L. الإهلاك الإجمالي كان مثبتًا دون خصم أصل ولذلك لا تكرار لإهلاك إضافي على الأصل الإجمالي.",
            "en": "Reduce deferred balance by repayment; if exhausted recognise remaining amount in P/L. Gross depreciation already recorded on full asset so no duplicate extra depreciation on gross asset."
          },
          "ref": "IAS 20:32"
        },
        {
          "title": {
            "ar": "خصم الأصل",
            "en": "Net-asset method"
          },
          "detail": {
            "ar": "زد القيمة الدفترية للأصل بمقدار الرد، وأثبت فورًا الإهلاك التراكمي الإضافي الذي كان سيثبت دون المنحة المستردة، ثم صحح الإهلاك المستقبلي على العمر المتبقي.",
            "en": "Increase asset carrying amount by repayment, recognise immediately cumulative extra depreciation that would have arisen without repaid grant, then revise prospective depreciation over remaining life."
          },
          "ref": "IAS 20:32"
        },
        {
          "title": {
            "ar": "الانخفاض",
            "en": "Impairment"
          },
          "detail": {
            "ar": "الظروف التي تسبب رد منحة الأصل قد تستدعي فحص انخفاض القيمة الدفترية الجديدة للأصل. راجع IAS 36 بعد تعديل الدفترية.",
            "en": "Circumstances triggering repayment may require assessment of impairment of new carrying amount. Consider IAS 36 after adjustment."
          },
          "ref": "IAS 20:33; IAS 36"
        }
      ],
      "flow": [
        {
          "ar": "حدد طريقة إثبات المنحة الأصلية.",
          "en": "Identify original grant method."
        },
        {
          "ar": "احسب المبلغ الواجب والمؤجل أو زيادة الأصل.",
          "en": "Compute repayment and deferred/asset adjustment."
        },
        {
          "ar": "احسب الإهلاك التراكمي اللازم والجديد مستقبلًا.",
          "en": "Compute catch-up depreciation and future charge."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "المؤجل",
            "en": "Deferred"
          },
          "treatment": {
            "ar": "تخفيض المؤجل ثم فائض P/L.",
            "en": "Reduce credit then P/L excess."
          },
          "ref": "IAS 20:32"
        },
        {
          "item": {
            "ar": "صافي الأصل",
            "en": "Net asset"
          },
          "treatment": {
            "ar": "زيادة الأصل وإهلاك تراكمي إضافي فورًا.",
            "en": "Increase asset and immediate cumulative added depreciation."
          },
          "ref": "IAS 20:32"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "رد كامل بمنهج المؤجل",
            "en": "Full repayment under deferred method"
          },
          "prompt": {
            "ar": "آلة تكلفتها 500,000 ريال، منحة أصل 100,000، عمر خمس سنوات وصفر متبقي وإهلاك خطي. بعد سنتين كاملتين مثبتتين، الدفترية الإجمالية 300,000 ورصيد المنحة المؤجلة 60,000؛ دخل المنحة المثبت 40,000. بسبب واقعة جديدة أصبحت المنحة 100,000 كاملة واجبة الرد، لم تسدد بعد. سجل قيد الرد فقط؛ لا انخفاض بعد الفحص.",
            "en": "Machine cost SAR 500,000, asset grant 100,000; five-year life nil residual straight-line. After two fully posted years gross carrying 300,000, deferred grant 60,000; recognised grant income 40,000. New circumstances cause full 100,000 grant repayable, unpaid yet. Journal repayment only; no impairment after assessment."
          },
          "calculation": [
            {
              "math": "60,000"
            },
            {
              "math": "100,000 − 60,000 = 40,000"
            },
            {
              "math": "300,000 ÷ 3 = 100,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "منحة أصل مؤجلة",
                "en": "Deferred asset grant"
              },
              "debit": 60000,
              "credit": 0
            },
            {
              "account": {
                "ar": "مصروف رد منحة",
                "en": "Grant repayment expense"
              },
              "debit": 40000,
              "credit": 0
            },
            {
              "account": {
                "ar": "منحة واجبة السداد",
                "en": "Repayable grant"
              },
              "debit": 0,
              "credit": 100000
            }
          ],
          "ref": "IAS 20:32–33"
        },
        {
          "title": {
            "ar": "رد كامل بمنهج صافي الأصل",
            "en": "Full repayment under net-asset method"
          },
          "prompt": {
            "ar": "حالة مستقلة بنفس الوقائع: آلة 500,000 ريال منحة 100,000 خُصمت من الأصل، عمر خمس سنوات وصفر متبقي. بعد سنتين مثبتتين، صافي التكلفة 400,000 ومجمع الإهلاك 160,000 والدفترية 240,000. أصبحت المنحة كاملة واجبة الرد 100,000 ولم تُدفع. لا انخفاض بعد الفحص. سجل تعديل الرد والإهلاك التراكمي فقط.",
            "en": "Independent same facts: machine SAR 500,000, grant 100,000 deducted from asset, five-year life nil residual. After two posted years net cost 400,000, accumulated depreciation 160,000 and carrying 240,000. Full grant 100,000 now repayable, unpaid. No impairment after assessment. Journal repayment adjustment and catch-up depreciation only."
          },
          "calculation": [
            {
              "math": "100,000"
            },
            {
              "math": "100,000 ÷ 5 = 20,000"
            },
            {
              "math": "20,000 × 2 = 40,000"
            },
            {
              "math": "240,000 + 100,000 − 40,000 = 300,000"
            },
            {
              "math": "300,000 ÷ 3 = 100,000"
            }
          ],
          "journals": [
            {
              "account": {
                "ar": "معدات – إعادة مبلغ المنحة",
                "en": "Equipment – restore grant"
              },
              "debit": 100000,
              "credit": 0
            },
            {
              "account": {
                "ar": "منحة واجبة السداد",
                "en": "Repayable grant"
              },
              "debit": 0,
              "credit": 100000
            },
            {
              "account": {
                "ar": "مصروف إهلاك تراكمي إضافي",
                "en": "Additional cumulative depreciation expense"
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
          "ref": "IAS 20:32–33"
        }
      ],
      "takeaways": [
        {
          "ar": "رد المنحة ليس تلقائيًا خسارة كامل المبلغ.",
          "en": "Grant repayment not automatically full expense."
        },
        {
          "ar": "افحص انخفاض القيمة بعد تعديل الأصل.",
          "en": "Assess impairment after asset adjustment."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "التعديل يعيد أساس الأصل لما كان سيكون دون المنحة المستردة.",
          "en": "Adjustment restores asset basis absent repaid grant."
        },
        "trap": {
          "ar": "لا تكرر إهلاكًا سبق إثباته بطريقة المؤجل.",
          "en": "Do not duplicate depreciation already recognised in deferred method."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المؤجل المستخدم",
              "en": "Deferred credit used"
            },
            {
              "ar": "مصروف الرد",
              "en": "Repayment expense"
            },
            {
              "ar": "الإهلاك المستقبلي",
              "en": "Future depreciation"
            }
          ],
          "why": {
            "ar": "الأصل الإجمالي يظل 300,000 والإهلاك 100,000 سنويًا، إذ سبق إهلاك الأصل الكامل. مصروف الرد 40,000 يعوض دخل المنحة السابق، ولا يضاف إهلاك مكرر.",
            "en": "Gross asset stays 300,000 and future depreciation 100,000 annually, as full depreciation already charged. Repayment expense 40,000 offsets prior grant income; no duplicate depreciation."
          }
        },
        {
          "steps": [
            {
              "ar": "الزيادة بالأصل",
              "en": "Asset increase"
            },
            {
              "ar": "إهلاك إضافي سنوي",
              "en": "Extra annual depreciation"
            },
            {
              "ar": "التراكمي الإضافي",
              "en": "Cumulative catch-up"
            },
            {
              "ar": "القيمة الجديدة",
              "en": "New carrying amount"
            },
            {
              "ar": "الإهلاك المستقبلي",
              "en": "Future depreciation"
            }
          ],
          "why": {
            "ar": "إعادة مبلغ المنحة ترفع الأصل ثم يخفض الإهلاك التراكمي الدفترية 40,000 فورًا، لا بأثر رجعي في سنوات سابقة. النتيجة والأثر الحالي 40,000 يوافقان المؤجل في الرد الكامل.",
            "en": "Restore grant then immediately reduce carrying amount by catch-up depreciation 40,000, not retrospective restatement. Closing amount and current 40,000 effect match gross method on full repayment."
          }
        }
      ],
      "exam": {
        "ar": "SHOW المؤجل أو زيادة الأصل ثم الإهلاك التراكمي والرصيد.",
        "en": "SHOW deferral or asset increase then catch-up depreciation and balance."
      }
    }
  },
  {
    "sheet": {
      "id": "ias20-disclosures",
      "title": {
        "ar": "العرض والإفصاحات والمساعدة غير المقدّرة",
        "en": "Presentation and disclosures of assistance"
      },
      "summary": {
        "ar": "الإفصاح يوضح سياسة المنح وطبيعتها ومدى المساعدات المعترف بها وغير القابلة للقياس والشروط غير المستوفاة.",
        "en": "Disclose grant policy, nature and extent of recognised and unmeasurable assistance and unfulfilled conditions."
      },
      "rules": [
        {
          "title": {
            "ar": "السياسة",
            "en": "Accounting policy"
          },
          "detail": {
            "ar": "افصح عن السياسة لمنح الحكومة بما فيها طرق العرض المتبعة في القوائم.",
            "en": "Disclose accounting policy for grants including presentation methods adopted in statements."
          },
          "ref": "IAS 20:39(a)"
        },
        {
          "title": {
            "ar": "الطبيعة والمدى",
            "en": "Nature and extent"
          },
          "detail": {
            "ar": "افصح عن طبيعة ومدى المنح الحكومية المثبتة والإشارة لأشكال أخرى من المساعدة التي استفادت منها المنشأة مباشرة. المساعدة غير القابلة للقياس مثل استشارات مجانية أو ضمان قد يتطلب الإفصاح عن الطبيعة والمدى والمدة عند أهميتها.",
            "en": "Disclose nature/extent of grants recognised and indication of other government assistance directly benefiting entity. Unmeasurable support such as free advice or guarantee may require nature, extent and duration disclosure when significant."
          },
          "ref": "IAS 20:34–36,39(b)"
        },
        {
          "title": {
            "ar": "الشروط والاحتمالات",
            "en": "Conditions and contingencies"
          },
          "detail": {
            "ar": "افصح عن شروط غير مستوفاة واحتمالات ترتبط بمساعدة حكومية مثبتة. راجع IAS 37 عند وجود التزام أو أصل محتمل حسب الشروط؛ لا تخترع مبلغًا لمساعدة لا تقدر بموثوقية.",
            "en": "Disclose unfulfilled conditions and other contingencies attaching to recognised assistance; consider IAS 37 where contingent asset/liability conditions met. Do not invent amount for unmeasurable assistance."
          },
          "ref": "IAS 20:11,39(c)"
        }
      ],
      "flow": [
        {
          "ar": "حدد السياسة والمبلغ المعترف به.",
          "en": "Identify policy and recognised amount."
        },
        {
          "ar": "حدد الشروط والمساعدة الأخرى.",
          "en": "Identify conditions and other assistance."
        },
        {
          "ar": "افصل المصالحة عن القيد.",
          "en": "Separate reconciliation from journal."
        }
      ],
      "compare": [
        {
          "item": {
            "ar": "مساعدة غير قابلة للقياس",
            "en": "Unmeasurable assistance"
          },
          "treatment": {
            "ar": "إفصاح مناسب دون قيد اعتراف مصطنع.",
            "en": "Appropriate disclosure without invented recognition."
          },
          "ref": "IAS 20:34–36"
        },
        {
          "item": {
            "ar": "منحة مثبتة",
            "en": "Recognised grant"
          },
          "treatment": {
            "ar": "طبيعة ومدى وشروط غير مستوفاة.",
            "en": "Nature, extent and unfulfilled conditions."
          },
          "ref": "IAS 20:39"
        }
      ],
      "cases": [
        {
          "title": {
            "ar": "مصالحة المنح المثبتة والإفصاح عن شرط",
            "en": "Reconcile recorded grants and disclose condition"
          },
          "prompt": {
            "ar": "رصيد مؤجل افتتاحي 80,000 ريال؛ استلمت وأثبتت منح أصول إضافية 60,000، وأثبتت دخلًا من المؤجل 35,000؛ تلقت أيضًا منحة دعم فوري 10,000 مثبتة دخلًا، لا ردود. استفادت من استشارات مجانية حكومية لمدة ستة أشهر لا يمكن قياسها بموثوقية وهي مهمة، ومن شروط المنحة المؤجلة استمرار تشغيل المصنع ثلاث سنوات لم تكتمل بعد مع ضمان معقول للوفاء. جميع القيود مثبتة. احسب معلومات الملاحظة.",
            "en": "Opening deferred grants SAR 80,000; received and posted additional asset grants 60,000; posted release from deferral 35,000; also received immediate grant 10,000 already posted as income, no repayments. Material free government consultancy for six months cannot be reliably measured. Deferred grant requires three years' continuing factory operation, not yet fully completed but reasonable assurance of compliance remains. All journals posted. Compute note information."
          },
          "calculation": [
            {
              "math": "80,000 + 60,000 − 35,000 = 105,000"
            },
            {
              "math": "35,000 + 10,000 = 45,000"
            }
          ],
          "journals": [],
          "ref": "IAS 20:34–36,39"
        }
      ],
      "takeaways": [
        {
          "ar": "لا تقيد معلومة غير قابلة للقياس لمجرد الإفصاح.",
          "en": "Disclosure of unmeasurable support does not require journal."
        },
        {
          "ar": "الشرط غير المكتمل ليس بالضرورة غياب ضمان الوفاء.",
          "en": "Outstanding condition need not mean lack of reasonable assurance."
        }
      ]
    },
    "review": {
      "lens": {
        "why": {
          "ar": "الإفصاح يكمل القياس بتحديد الدعم والشروط.",
          "en": "Disclosure complements recognition by showing assistance and conditions."
        },
        "trap": {
          "ar": "لا تجمع الرصيد المؤجل مع دخل الفترة كدخل كامل.",
          "en": "Do not aggregate deferred balance with period income as income."
        }
      },
      "working": [
        {
          "steps": [
            {
              "ar": "المؤجل الختامي",
              "en": "Closing deferred credit"
            },
            {
              "ar": "دخل المنح الحالي",
              "en": "Current grant income"
            }
          ],
          "why": {
            "ar": "افصح عن سياسة المؤجل، الرصيد 105,000 ودخل المنح 45,000 وطبيعتها. صف الاستشارات ومدة الستة أشهر بدون قيمة مختلقة، والشرط غير المكتمل مع بقاء الضمان المعقول. ليست هناك واقعة جديدة توجب قيدًا.",
            "en": "Disclose deferred policy, balance 105,000, grant income 45,000 and nature. Describe consultancy and six-month period without invented value, and outstanding condition with reasonable assurance. No new event requiring journal."
          }
        }
      ],
      "exam": {
        "ar": "SHOW المصالحة والدخل، EXPLAIN السياسة والشروط والمساعدة الأخرى.",
        "en": "SHOW reconciliation/income; EXPLAIN policy, conditions, other assistance."
      }
    }
  }
] as const satisfies readonly IfrsTopic[];
