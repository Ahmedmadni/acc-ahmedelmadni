// Original, bilingual IAS 23 practice material. Answer offsets are zero-based.
export const ias23ExamContent = {
  "ar": {
    "title": "IAS 23 | ورقة كيف تجاوب",
    "intro": "تدريب أصلي على الاسترجاع والتطبيق، وليس محاكاة لشكل امتحان DipIFR. استخدم أسئلة الاختيار لتشخيص الفجوات، ثم حوّل الإجابة الصحيحة إلى شرح مدعوم بحساب ووقائع.",
    "answerSteps": [
      "ابدأ بالمطلوب: هل يريد السؤال شرح المعالجة، حساب المبلغ، إعداد قيد، أم الإفصاح؟",
      "حدّد هل الأصل مؤهل، واكتب من الوقائع لماذا يستغرق تجهيزه فترة جوهرية.",
      "ارسم التواريخ التي تتحقق فيها الشروط الثلاثة، ثم اطرح فترات التعليق وحدّد الإيقاف لكل جزء مستقل.",
      "افصل الاقتراض المخصص عن العام. ابدأ بالمخصص واخصم دخل الاستثمار المؤقت المؤهل. للعام، وثّق أساس النفقات والمعدل المرجح واختبر سقف التكاليف.",
      "اختم بالمبلغ المُرسمل وما يُحمّل على الفترة، ثم بيّن القيد أو الإفصاح بحسب المطلوب. راجع الوحدات والتقريب وتحقق أن مجموع المدين يساوي الدائن إذا أعددت قيدًا."
    ],
    "source": {
      "standard": "https://www.ifrs.org/issued-standards/list-of-standards/ias-23-borrowing-costs/",
      "fx": "https://www.ifrs.org/content/dam/ifrs/supporting-implementation/agenda-decisions/2008/ias-23-foreign-exchange-and-capitalisable-borrowing-costs-january-2008.pdf",
      "format": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf"
    },
    "patterns": [
      {
        "pattern": "تحديد الأصل المؤهل",
        "clue": "هل يحتاج الأصل فترة جوهرية ليصبح جاهزًا؟",
        "approach": "صف ما يلزم لتجهيزه، ثم فرّق بين التجهيز الفعلي وتأخير الاستخدام.",
        "ref": "IAS 23:4–7"
      },
      {
        "pattern": "خط زمني فيه بدء وتوقف واستئناف",
        "clue": "تواريخ إنفاق وفائدة وأنشطة، أو فترات لا يجري فيها العمل",
        "approach": "ضع كل حدث على خط واحد، واذكر سبب إدخال كل فترة في الرسملة أو استبعادها.",
        "ref": "IAS 23:17–25"
      },
      {
        "pattern": "اقتراض مخصص مقابل عام",
        "clue": "حصيلة مخصصة لم تُستخدم كلها، أو أكثر من اقتراض عام بمعدلات مختلفة",
        "approach": "اطرح دخل الاستثمار المؤقت من تكاليف المخصص. وللعام احسب المعدل المرجح وطبّقه على النفقات المؤهلة واختبر السقف.",
        "ref": "IAS 23:12–14, 18"
      },
      {
        "pattern": "فائدة فعلية وفروق عملة",
        "clue": "المبلغ المستلم غير القيمة الاسمية، أو الدين بعملة أجنبية",
        "approach": "أعد جدول التكلفة المطفأة أولًا. ثم افصل من فرق الصرف الجزء الذي تبرره الحالة كتعديل للفائدة.",
        "ref": "IAS 23:6(a), 6(e), 8; IFRS 9, Appendix A"
      },
      {
        "pattern": "أصل جاهز أو أجزاء قابلة للاستخدام",
        "clue": "التسليم الجزئي، بدء التشغيل أو بقاء أعمال إدارية طفيفة",
        "approach": "حدّد أين تنتهي الرسملة ومتى يبدأ الإهلاك للأصل المعني. اكتب الإفصاح المطلوب إن شمله السؤال.",
        "ref": "IAS 23:22–26; IAS 16:55"
      }
    ],
    "habits": [
      {
        "problem": "أبدأ بضرب الفائدة قبل قراءة الحالة",
        "habit": "أكتب جملة تحدد الأصل المؤهل، ثم أوثّق شروط البدء الثلاثة."
      },
      {
        "problem": "أنسى بعض التواريخ أو أقلبها",
        "habit": "أعمل خطًا زمنيًا وأؤشر فيه البدء والتعليق والاستئناف والإيقاف."
      },
      {
        "problem": "أخلط بين القاعدة وتطبيقها",
        "habit": "أكتب لكل مطلب: القاعدة، واقعة من السؤال، حساب قصير، ثم النتيجة."
      },
      {
        "problem": "أكتفي برقم الرسملة",
        "habit": "أطابق المبلغ مع السقف عند انطباقه، وأحدد أثر المعالجة على الأصل والربح أو الخسارة وما يلزم الإفصاح عنه."
      }
    ],
    "mistakes": [
      {
        "mistake": "استخدام متوسط بسيط للمعدلات",
        "effect": "معدل غير ممثل لتكلفة الاقتراض العام",
        "correction": "زِن تكاليف الاقتراض بأرصدة المبالغ القائمة وفتراتها؛ استبعد الاقتراض المخصص خلال المدة التي يطلب فيها المعيار استبعاده."
      },
      {
        "mistake": "الترجيح من أول السنة رغم تأخر تحقق الشروط",
        "effect": "احتساب تكاليف عن فترة لا تجوز فيها الرسملة",
        "correction": "اعزل نافذة الرسملة أولًا؛ لا تخلط بين تاريخ النفقة وتاريخ بدء الرسملة، ولا تستبعد تلقائيًا النفقات المؤهلة السابقة للتمويل من أساس الاقتراض العام بعد البدء."
      },
      {
        "mistake": "رسملة كل خسارة الصرف",
        "effect": "تضخيم تكلفة الأصل بمبالغ لا تعد تعديلًا للفائدة",
        "correction": "اعرض الفائدة الفعلية أو المترجمة وفروق الصرف منفصلة، وأضف فقط الجزء الذي تبرره المقارنة أو أسلوب التقدير المعتمد في الحالة."
      },
      {
        "mistake": "اعتبار تاريخ سداد الدين نهاية الرسملة",
        "effect": "استمرار زيادة تكلفة أصل جاهز",
        "correction": "أوقف الرسملة عند اكتمال الأنشطة اللازمة جوهريًا، وقيّم الجاهزية للإهلاك على حدة."
      },
      {
        "mistake": "اعتبار المصروف المسجل بالسجل أو مبلغ الفائدة المدفوع هو السقف دون فحص",
        "effect": "الخلط بين النقد وتكاليف الاقتراض المتكبدة",
        "correction": "اختبر سقف التكاليف المتكبدة في الفترة وفق IAS 23:14، واستخدم الفائدة الفعلية حين تنطبق."
      }
    ],
    "questions": [
      {
        "prompt": "اشترت منشأة آلة جاهزة للتشغيل فور التسليم، لكنها اختارت تأجيل استخدامها ستة أشهر. هل تصبح أصلًا مؤهلًا؟",
        "options": [
          "نعم، لأن الشراء ممول",
          "نعم، لأن الانتظار تجاوز ربع سنة",
          "لا، لأن الآلة لا تتطلب وقتًا جوهريًا لتجهيزها",
          "نعم، إذا تجاوز عمرها خمس سنوات"
        ],
        "answer": 2,
        "why": "معيار التأهّل هو مدة التجهيز اللازمة، لا التأخر الاختياري في الاستخدام ولا مدة العمر الإنتاجي.",
        "reference": "IAS 23:5, 7"
      },
      {
        "prompt": "بدأ إعداد تصميم لازم في يناير، وحدث أول إنفاق مؤهل في فبراير، وتُكبّدت أول تكلفة اقتراض في مارس. استمرت الأنشطة اللازمة في الأشهر الثلاثة. متى تبدأ الرسملة؟",
        "options": [
          "مارس",
          "يناير",
          "فبراير",
          "عند اكتمال التصميم"
        ],
        "answer": 0,
        "why": "مارس هو أول شهر تجتمع فيه النفقات وتكاليف الاقتراض والأنشطة اللازمة؛ وجود نشاط فني قبل البناء المادي لا يكفي وحده.",
        "reference": "IAS 23:17, 19"
      },
      {
        "prompt": "خلال نافذة رسملة كاملة، بلغت فائدة اقتراض مخصص 36,000 ودخل الاستثمار المؤقت لأمواله غير المصروفة 4,500. ما المبلغ المؤهل؟",
        "options": [
          "36,000",
          "4,500",
          "40,500",
          "31,500"
        ],
        "answer": 3,
        "why": "تُخصم 4,500 من 36,000 في احتساب التكلفة المؤهلة للاقتـراض المخصص.",
        "reference": "IAS 23:12–13"
      },
      {
        "prompt": "رصيد الاقتراض العام 200,000 بمعدل 5% و300,000 بمعدل 8%، وكلاهما قائم طوال السنة. ما المعدل المرجح؟",
        "options": [
          "6.5%",
          "6.8%",
          "8.0%",
          "5.0%"
        ],
        "answer": 1,
        "why": "تكاليف المجموعة 10,000 + 24,000 = 34,000. القسمة على 500,000 تعطي 6.8%، لا متوسط المعدلين البسيط.",
        "reference": "IAS 23:14"
      },
      {
        "prompt": "توقّف العمل في مشروع أربعة أشهر بسبب نزاع غير معتاد، ولم يُنفّذ خلالها عمل فني أو إداري جوهري لازم للتجهيز. كيف تعالج تكاليف الاقتراض خلال التوقف؟",
        "options": [
          "تُرسمل إذا بقي التمويل قائمًا",
          "تُرسمل لأن المشروع ما زال غير مكتمل",
          "تُعلّق الرسملة وتُحمّل تكاليف فترة التعليق على المصروف",
          "تُرسمل بأثر رجعي عند عودة العمال"
        ],
        "answer": 2,
        "why": "التوقف الممتد وغير اللازم للتجهيز، مع غياب النشاط الجوهري، ليس جزءًا من فترة الرسملة.",
        "reference": "IAS 23:20–21"
      },
      {
        "prompt": "يُبنى مركزان من مشروع واحد. المركز الأول جاهز في سبتمبر ويعمل مستقلًا، والثاني يجهز في ديسمبر. متى تتوقف رسملة تكاليف المركز الأول؟",
        "options": [
          "سبتمبر",
          "ديسمبر",
          "عند سداد الاقتراض",
          "عند أول إيراد من المركز الأول"
        ],
        "answer": 0,
        "why": "يتوقف احتساب الرسملة للجزء القابل للاستخدام المستقل عند اكتمال الأنشطة اللازمة له جوهريًا؛ لا يُنتظر الجزء الآخر.",
        "reference": "IAS 23:22, 24–25"
      },
      {
        "prompt": "تحصّلت المنشأة في البداية على 96,000 صافيًا من أداة بسعر التكلفة المطفأة، وتدفع 105,600 إجمالًا بعد سنة. تشمل التسوية أصل الدين والفائدة، ولا توجد تدفقات أخرى. ما تكلفة الفائدة الفعلية للسنة؟",
        "options": [
          "5,600",
          "4,000",
          "10,560",
          "9,600"
        ],
        "answer": 3,
        "why": "معدل الفائدة الفعلي 10% لأن 105,600 ÷ 96,000 = 1.10، وتكلفة الفائدة 96,000 × 10% = 9,600. مبلغ الرسملة يُختبر على حدة.",
        "reference": "IAS 23:6(a), 8; IFRS 9, Appendix A"
      },
      {
        "prompt": "فائدة اقتراض أجنبي مخصص تعادل 24,000، وخسارة الصرف 9,000. المقارنة مع اقتراض محلي مماثل (تكلفته 29,000) أسلوب تقدير المنشأة في هذه الحالة. ما جزء خسارة الصرف الذي يُعامل كتعديل للفائدة وفق هذه المقارنة؟",
        "options": [
          "9,000",
          "5,000",
          "29,000",
          "0"
        ],
        "answer": 1,
        "why": "فارق التكلفة 29,000 − 24,000 = 5,000، وهو أقل من خسارة الصرف 9,000. هذا تطبيق لافتراض المقارنة في السؤال، لا طريقة إلزامية يفرضها المعيار.",
        "reference": "IAS 23:6(e), 8; IAS 21:28"
      },
      {
        "prompt": "صرف المشروع 650,000 وتسلّم 80,000 من عميل كدفعة تقدم و20,000 منحة مرتبطة بالأصل. تفترض الحالة أن الحركات الثلاث حدثت في اليوم نفسه. ما أساس النفقات الصافي قبل الترجيح الزمني؟",
        "options": [
          "650,000",
          "630,000",
          "570,000",
          "550,000"
        ],
        "answer": 3,
        "why": "تُخفض النفقات بدفعة التقدم والمنحة المرتبطتين بالأصل: 650,000 − 80,000 − 20,000 = 550,000.",
        "reference": "IAS 23:18"
      },
      {
        "prompt": "عند استخدام معدل رسملة للاقتراض العام، أي إفصاحين يطلبهما IAS 23 تحديدًا؟",
        "options": [
          "المبلغ المُرسمل خلال الفترة ومعدل الرسملة المستخدم",
          "المبلغ المُرسمل وصافي القيمة الحالية للمشروع",
          "إجمالي رصيد الاقتراض والقيمة العادلة للأصل",
          "دفعات أصل الدين وجدول إهلاك الأصل"
        ],
        "answer": 0,
        "why": "يفصل المعيار بين مقدار الرسملة خلال الفترة وأداة تحديد المقدار، وهي معدل الرسملة المستخدم.",
        "reference": "IAS 23:26(a)–(b)"
      }
    ]
  },
  "en": {
    "title": "IAS 23 | How to answer",
    "intro": "Original retrieval and application practice, not a mock-up of DipIFR's exam format. Use multiple-choice questions to find gaps, then turn your chosen answer into an explanation backed by calculations and facts.",
    "answerSteps": [
      "Read the requirement first. Does it ask for the treatment, a calculation, a journal entry or disclosure?",
      "Decide whether the asset qualifies and cite facts showing why it takes a substantial period to prepare.",
      "Chart when all three commencement conditions are met, remove any suspension periods and determine cessation for each independently usable part.",
      "Separate specific and general borrowings. Start with specific borrowing and deduct eligible temporary investment income. For general borrowing, show the expenditure base and weighted rate and test the actual-cost cap.",
      "Conclude with amounts capitalised and expensed, then supply entries or disclosures as required. Check units, rounding and whether any journal entries balance."
    ],
    "source": {
      "standard": "https://www.ifrs.org/issued-standards/list-of-standards/ias-23-borrowing-costs/",
      "fx": "https://www.ifrs.org/content/dam/ifrs/supporting-implementation/agenda-decisions/2008/ias-23-foreign-exchange-and-capitalisable-borrowing-costs-january-2008.pdf",
      "format": "https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf"
    },
    "patterns": [
      {
        "pattern": "Qualifying-asset assessment",
        "clue": "Does the asset take a substantial period to get ready?",
        "approach": "Describe the work needed, then distinguish preparation from postponed use.",
        "ref": "IAS 23:4–7"
      },
      {
        "pattern": "Start, suspension and resumption",
        "clue": "Dates for expenditure, interest and activities, or work stoppages",
        "approach": "Put each event on one timeline. Explain why each period is included or excluded.",
        "ref": "IAS 23:17–25"
      },
      {
        "pattern": "Specific versus general financing",
        "clue": "Unused specific proceeds, or several general borrowings at different rates",
        "approach": "Net temporary investment income against specific costs. For general financing, weight borrowing costs, apply the rate to eligible expenditure and test the cap.",
        "ref": "IAS 23:12–14, 18"
      },
      {
        "pattern": "Effective interest and FX",
        "clue": "Net proceeds differ from face value, or borrowings are in a foreign currency",
        "approach": "Build the amortised cost schedule first. Then isolate any exchange difference justified by the case as an interest adjustment.",
        "ref": "IAS 23:6(a), 6(e), 8; IFRS 9, Appendix A"
      },
      {
        "pattern": "Ready asset or usable parts",
        "clue": "Phased handover, commissioning or minor administration remains",
        "approach": "Identify when capitalisation ends and when depreciation begins for the asset concerned. Give the required disclosures if asked.",
        "ref": "IAS 23:22–26; IAS 16:55"
      }
    ],
    "habits": [
      {
        "problem": "Calculating interest before reading the facts",
        "habit": "Write one sentence identifying the qualifying asset, then document the three commencement conditions."
      },
      {
        "problem": "Missing or reversing dates",
        "habit": "Mark commencement, suspension, resumption and cessation on a timeline."
      },
      {
        "problem": "Mixing the rule and its application",
        "habit": "For each requirement write the rule, a relevant fact, a short calculation and a conclusion."
      },
      {
        "problem": "Stopping at the capitalised amount",
        "habit": "Check the amount against the applicable cap and identify the effect on the asset, profit or loss and disclosures."
      }
    ],
    "mistakes": [
      {
        "mistake": "Averaging rates without weights",
        "effect": "The rate does not represent the cost of general funding",
        "correction": "Weight borrowing costs by outstanding amounts and periods; exclude specific borrowing for the time required by the Standard."
      },
      {
        "mistake": "Weighting from the start of the year before all conditions are met",
        "effect": "Costs are capitalised outside the permitted window",
        "correction": "Isolate the eligible window first. Distinguish the expenditure date from commencement, and do not automatically exclude qualifying pre-borrowing expenditure from the general borrowing base after commencement."
      },
      {
        "mistake": "Capitalising the entire exchange loss",
        "effect": "Asset cost includes amounts that are not interest adjustments",
        "correction": "Show effective or translated interest and exchange differences separately. Add only the portion justified by the comparison or estimation method used in the case."
      },
      {
        "mistake": "Using debt repayment as the end of capitalisation",
        "effect": "A ready asset keeps accumulating borrowing costs",
        "correction": "Cease capitalisation when preparation is substantially complete, and assess availability for depreciation separately."
      },
      {
        "mistake": "Treating the cash interest paid or an unverified ledger amount as the cap",
        "effect": "Cash settlement is confused with borrowing costs incurred",
        "correction": "Test the period's borrowing costs incurred under IAS 23:14, applying effective interest where relevant."
      }
    ],
    "questions": [
      {
        "prompt": "An entity buys a machine ready for immediate operation on delivery but chooses not to use it for six months. Does it become a qualifying asset?",
        "options": [
          "Yes, because the purchase is financed",
          "Yes, because the wait exceeded a quarter",
          "No, because the machine does not take a substantial period to get ready",
          "Yes, if its useful life exceeds five years"
        ],
        "answer": 2,
        "why": "Qualification depends on the time needed to get ready, not voluntary delay or useful life.",
        "reference": "IAS 23:5, 7"
      },
      {
        "prompt": "Necessary design began in January, the first eligible expenditure arose in February and the first borrowing cost was incurred in March. Necessary activities continued throughout. When does capitalisation begin?",
        "options": [
          "March",
          "January",
          "February",
          "On completion of design"
        ],
        "answer": 0,
        "why": "March is the first month with expenditure, borrowing costs and necessary activities together; pre-construction design alone is insufficient.",
        "reference": "IAS 23:17, 19"
      },
      {
        "prompt": "Throughout the eligible capitalisation window, specific borrowing interest is 36,000 and temporary investment income on unused proceeds is 4,500. What amount qualifies?",
        "options": [
          "36,000",
          "4,500",
          "40,500",
          "31,500"
        ],
        "answer": 3,
        "why": "Deduct 4,500 from 36,000 to calculate the eligible cost of specific borrowing.",
        "reference": "IAS 23:12–13"
      },
      {
        "prompt": "General borrowings of 200,000 at 5% and 300,000 at 8% are outstanding for the full year. What is the weighted-average rate?",
        "options": [
          "6.5%",
          "6.8%",
          "8.0%",
          "5.0%"
        ],
        "answer": 1,
        "why": "Pool costs are 10,000 + 24,000 = 34,000. Divide by 500,000 for 6.8%, rather than taking a simple mean.",
        "reference": "IAS 23:14"
      },
      {
        "prompt": "Work on a project stopped for four months due to an unusual dispute. No substantial technical or administrative work necessary to prepare the asset took place. How are borrowing costs during the stoppage treated?",
        "options": [
          "Capitalise if financing remains outstanding",
          "Capitalise because the project is incomplete",
          "Suspend capitalisation and expense costs for the suspension period",
          "Capitalise retrospectively when workers return"
        ],
        "answer": 2,
        "why": "An extended interruption that is not necessary to get ready, with no substantial activity, is outside the capitalisation period.",
        "reference": "IAS 23:20–21"
      },
      {
        "prompt": "Two facilities form one project. The first is ready and independently usable in September; the second is ready in December. When does capitalisation for the first facility stop?",
        "options": [
          "September",
          "December",
          "When the borrowing is repaid",
          "When the first facility generates revenue"
        ],
        "answer": 0,
        "why": "Capitalisation for the separately usable part ceases when its necessary activities are substantially complete; there is no wait for the other part.",
        "reference": "IAS 23:22, 24–25"
      },
      {
        "prompt": "An entity initially receives net proceeds of 96,000 on an instrument measured at amortised cost and pays 105,600 in one year, including principal and interest. There are no other flows. What is the annual effective interest expense?",
        "options": [
          "5,600",
          "4,000",
          "10,560",
          "9,600"
        ],
        "answer": 3,
        "why": "The effective interest rate is 10% because 105,600 ÷ 96,000 = 1.10; interest expense is 96,000 × 10% = 9,600. Eligibility for capitalisation is tested separately.",
        "reference": "IAS 23:6(a), 8; IFRS 9, Appendix A"
      },
      {
        "prompt": "Interest on specific foreign-currency borrowing is equivalent to 24,000 and the exchange loss is 9,000. The entity estimates the adjustment in this case by comparison with like-for-like local borrowing costing 29,000. What part of the exchange loss is treated as an interest adjustment under that comparison?",
        "options": [
          "9,000",
          "5,000",
          "29,000",
          "0"
        ],
        "answer": 1,
        "why": "The cost gap is 29,000 − 24,000 = 5,000, which is below the 9,000 exchange loss. This applies the stated comparison assumption, not a method prescribed by the Standard.",
        "reference": "IAS 23:6(e), 8; IAS 21:28"
      },
      {
        "prompt": "A project expends 650,000 and receives an 80,000 customer progress payment and a 20,000 asset-related grant. All three movements occur on the same day. What is the net expenditure base before time weighting?",
        "options": [
          "650,000",
          "630,000",
          "570,000",
          "550,000"
        ],
        "answer": 3,
        "why": "Reduce expenditure by both asset-related receipts: 650,000 − 80,000 − 20,000 = 550,000.",
        "reference": "IAS 23:18"
      },
      {
        "prompt": "When a general borrowing capitalisation rate is used, which two specific disclosures does IAS 23 require?",
        "options": [
          "The amount capitalised during the period and the capitalisation rate used",
          "Amount capitalised and the project's net present value",
          "Total borrowing balance and the asset's fair value",
          "Principal repayments and asset depreciation schedule"
        ],
        "answer": 0,
        "why": "The disclosure distinguishes the amount capitalised in the period from the capitalisation rate used to determine it.",
        "reference": "IAS 23:26(a)–(b)"
      }
    ]
  }
} as const;
