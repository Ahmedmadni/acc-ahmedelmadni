import type { CmaDomain } from "@/data/cma-topics";

type Bilingual = { ar: string; en: string };
export interface CmaDomainRevision {
  principle: Bilingual;
  rule: Bilingual;
  trap: Bilingual;
  prompt: Bilingual;
  answer: Bilingual;
}

/** Original domain-level review prompts; not official exam questions. */
export const CMA_DOMAIN_REVISION: Record<CmaDomain, CmaDomainRevision> = {
  "external-reporting": {
    "principle": {
      "ar": "الاعتراف يتبع شروط المعيار وليس توقيت التحصيل أو الدفع.",
      "en": "Recognition follows the applicable criteria, not the timing of cash receipts or payments."
    },
    "rule": {
      "ar": "الإهلاك بالقسط الثابت = (التكلفة − القيمة المتبقية) ÷ العمر الإنتاجي.",
      "en": "Straight-line depreciation = (cost − residual value) ÷ useful life."
    },
    "trap": {
      "ar": "لا تخلط بين القيمة العادلة وصافي القيمة القابلة للتحقق أو القيمة الدفترية.",
      "en": "Do not equate fair value with net realizable value or carrying amount."
    },
    "prompt": {
      "ar": "استلمت شركة 9,000 مقدمًا مقابل خدمة لم تبدأ بعد. هل يُعترف بالإيراد كاملًا عند القبض؟",
      "en": "A company receives 9,000 in advance for a service not yet started. Is all revenue recognized on receipt?"
    },
    "answer": {
      "ar": "لا. يُسجل التزام عقد، ثم يُعترف بالإيراد عند الوفاء بالتزام الأداء أو مع الوفاء به.",
      "en": "No. Record a contract liability and recognize revenue when or as the performance obligation is satisfied."
    }
  },
  "planning-budgeting": {
    "principle": {
      "ar": "الموازنة المرنة تعيد حساب التكاليف لمستوى النشاط الفعلي وفق افتراضات الموازنة.",
      "en": "A flexible budget recalculates costs for actual activity using budget assumptions."
    },
    "rule": {
      "ar": "الإنتاج المخطط = المبيعات المخططة + المخزون النهائي المستهدف − المخزون الأولي.",
      "en": "Planned production = planned sales + target ending inventory − beginning inventory."
    },
    "trap": {
      "ar": "لا تساوِ بين إيرادات المبيعات والمقبوضات النقدية؛ راعِ مواعيد التحصيل.",
      "en": "Do not equate sales revenue with cash receipts; consider collection timing."
    },
    "prompt": {
      "ar": "المبيعات المخططة 3,000 وحدة، والمخزون الأولي 450، والنهائي المستهدف 650. كم وحدة يجب إنتاجها؟",
      "en": "Planned sales are 3,000 units, beginning inventory is 450 and target ending inventory is 650. How many units must be produced?"
    },
    "answer": {
      "ar": "الإنتاج = 3,000 + 650 − 450 = 3,200 وحدة.",
      "en": "Production = 3,000 + 650 − 450 = 3,200 units."
    }
  },
  "performance-mgmt": {
    "principle": {
      "ar": "قيّم المدير على النتائج التي يستطيع التأثير فيها ضمن صلاحياته والفترة المحددة.",
      "en": "Evaluate managers on results they can influence within their authority and time horizon."
    },
    "rule": {
      "ar": "انحراف كفاءة العمل = (الساعات الفعلية − الساعات المعيارية للإنتاج الفعلي) × المعدل المعياري.",
      "en": "Labor efficiency variance = (actual hours − standard hours allowed for actual output) × standard rate."
    },
    "trap": {
      "ar": "انحراف التكلفة الموجب وفق اصطلاح الفعلي ناقص المعياري غير ملائم عادةً؛ تحقق من الاصطلاح وأسباب الانحراف.",
      "en": "A positive cost variance under actual-minus-standard is normally unfavorable; verify the convention and investigate its causes."
    },
    "prompt": {
      "ar": "أُنتجت 500 وحدة بمعيار ساعتين للوحدة، واستُخدمت 950 ساعة بمعدل معياري 12. احسب انحراف كفاءة العمل وفق اصطلاح الفعلي ناقص المعياري.",
      "en": "Output is 500 units at two standard hours per unit. Actual hours are 950 and the standard rate is 12. Calculate the labor efficiency variance using actual minus standard."
    },
    "answer": {
      "ar": "(950 − 1,000) × 12 = −600؛ أي 600 ملائم من حيث التكلفة، مع ضرورة مراجعة الجودة.",
      "en": "(950 − 1,000) × 12 = −600, or 600 favorable in cost terms; quality still requires review."
    }
  },
  "cost-mgmt": {
    "principle": {
      "ar": "تميّز التكلفة الثابتة الإجمالية عن نصيب الوحدة منها؛ افتراض الثبات مقيد بمدى النشاط الملائم.",
      "en": "Distinguish total fixed cost from fixed cost per unit; constancy is limited to the relevant range."
    },
    "rule": {
      "ar": "معدل النشاط = تكلفة مجمع النشاط ÷ حجم مسبب التكلفة، وفق أساس التحميل المحدد.",
      "en": "Activity rate = activity cost pool ÷ cost-driver volume, using the specified allocation basis."
    },
    "trap": {
      "ar": "التكاليف المشتركة قبل نقطة الانفصال ليست تفاضلية لقرار المعالجة اللاحقة إذا لم تتغير بين البدائل.",
      "en": "Pre-split-off joint costs are not differential to a further-processing decision if they do not change between alternatives."
    },
    "prompt": {
      "ar": "تكلفة مجمع نشاط إعداد الآلات 36,000 لعدد 180 عملية إعداد. كم يُحمّل على منتج يستخدم 25 عملية؟",
      "en": "A machine setup cost pool is 36,000 for 180 setups. How much is allocated to a product using 25 setups?"
    },
    "answer": {
      "ar": "معدل النشاط = 200 للعملية؛ التكلفة المحملة = 200 × 25 = 5,000.",
      "en": "Activity rate = 200 per setup; allocated cost = 200 × 25 = 5,000."
    }
  },
  "internal-controls": {
    "principle": {
      "ar": "توزيع الاعتماد والحيازة والتسجيل والمراجعة يقلل احتمال إخفاء الأخطاء والاحتيال.",
      "en": "Separating authorization, custody, recording and review reduces opportunities to conceal error and fraud."
    },
    "rule": {
      "ar": "الرقابة الوقائية تحد من وقوع الخطأ؛ والكاشفة تحدده بعد وقوعه؛ والتصحيحية تعالج آثاره أو أسبابه.",
      "en": "Preventive controls reduce occurrence; detective controls identify problems; corrective controls address effects or causes."
    },
    "trap": {
      "ar": "وجود إجراء رقابي مكتوب لا يثبت فعاليته التشغيلية ولا يوفر ضمانًا مطلقًا.",
      "en": "A documented control does not establish operating effectiveness or provide absolute assurance."
    },
    "prompt": {
      "ar": "اكتشف المراجع فاتورة مكررة عند مطابقة الحسابات بعد تسجيلها. هل المطابقة وقائية أم كاشفة؟",
      "en": "An auditor detects a duplicate invoice during a reconciliation after posting. Is the reconciliation preventive or detective?"
    },
    "answer": {
      "ar": "رقابة كاشفة؛ لأنها تحدد الخطأ بعد وقوعه. عكس القيد بعد التحقق إجراء تصحيحي.",
      "en": "Detective control because it identifies an error after occurrence. Reversing the verified duplicate is corrective."
    }
  },
  "technology-analytics": {
    "principle": {
      "ar": "التحليلات الوصفية تلخص ما حدث، والتنبؤية تقدّر ما قد يحدث، والتوجيهية تقترح إجراءات.",
      "en": "Descriptive analytics summarizes what happened, predictive analytics estimates possible outcomes, and prescriptive analytics recommends actions."
    },
    "rule": {
      "ar": "في نموذج خطي مبسط، القيمة المتوقعة = الثابت + المعامل × قيمة المتغير، ضمن نطاق ملاءمة النموذج.",
      "en": "In a simple linear model, prediction = intercept + coefficient × input, within the model's applicable range."
    },
    "trap": {
      "ar": "الارتباط لا يثبت السببية، والأتمتة لا تضمن صحة المدخلات أو الاستثناءات.",
      "en": "Correlation does not establish causation, and automation does not guarantee valid inputs or exception handling."
    },
    "prompt": {
      "ar": "أظهر نموذج ارتباطًا قويًا بين الإنفاق الإعلاني والمبيعات. هل يكفي ذلك لإثبات أن الإعلان تسبب في الزيادة؟",
      "en": "A model shows a strong association between advertising spending and sales. Does this establish that advertising caused the increase?"
    },
    "answer": {
      "ar": "لا. قد تؤثر الموسمية أو متغيرات أخرى؛ يتطلب الاستدلال السببي تصميمًا وتحليلًا مناسبين.",
      "en": "No. Seasonality or other factors may affect both; causal inference requires appropriate design and analysis."
    }
  },
  "financial-statement-analysis": {
    "principle": {
      "ar": "قارن النسب عبر الفترات والمنشآت مع مراعاة السياسات المحاسبية والصناعة والموسمية.",
      "en": "Compare ratios across periods and firms while considering accounting policies, industry and seasonality."
    },
    "rule": {
      "ar": "دورة التحويل النقدي = أيام المخزون + أيام التحصيل − أيام سداد الموردين.",
      "en": "Cash conversion cycle = inventory days + receivable days − trade payable days."
    },
    "trap": {
      "ar": "نسبة تداول مرتفعة لا تعني بالضرورة سيولة كافية؛ فقد يكون المخزون بطيء الحركة أو التحصيل متعثرًا.",
      "en": "A high current ratio does not necessarily imply sufficient liquidity; inventory may be slow-moving or receivables difficult to collect."
    },
    "prompt": {
      "ar": "أيام المخزون 45، وأيام التحصيل 35، وأيام سداد الموردين 55. احسب دورة التحويل النقدي.",
      "en": "Inventory days are 45, receivable days 35 and trade payable days 55. Calculate the cash conversion cycle."
    },
    "answer": {
      "ar": "45 + 35 − 55 = 25 يومًا؛ تُفسر النتيجة في سياق النشاط وشروط التجارة.",
      "en": "45 + 35 − 55 = 25 days; interpret the result in the business and trade-terms context."
    }
  },
  "corporate-finance": {
    "principle": {
      "ar": "تكلفة التمويل تعتمد على مخاطر التدفقات وهيكل التمويل، ولا تساوي تكلفة الدين وحدها.",
      "en": "Financing cost depends on cash-flow risk and capital structure; it is not simply the cost of debt."
    },
    "rule": {
      "ar": "في هيكل مبسط من الدين وحقوق الملكية: WACC = وزن الملكية × تكلفتها + وزن الدين × تكلفته بعد الضريبة.",
      "en": "For a simple debt-and-equity structure: WACC = equity weight × equity cost + debt weight × after-tax debt cost."
    },
    "trap": {
      "ar": "لا تستخدم أوزانًا دفترية بدل السوقية دون مبرر، ولا تطبق معدلًا واحدًا على مشروعات مختلفة المخاطر بلا تعديل.",
      "en": "Do not substitute book weights for market weights without justification or apply one rate to projects with different risk without adjustment."
    },
    "prompt": {
      "ar": "وزن حقوق الملكية بالقيمة السوقية 75% وتكلفتها 12%، ووزن الدين 25% وتكلفته بعد الضريبة 4%. احسب WACC.",
      "en": "Market-value equity weight is 75% at 12% cost, and debt weight is 25% at 4% after-tax cost. Calculate WACC."
    },
    "answer": {
      "ar": "WACC = 0.75 × 12% + 0.25 × 4% = 10%.",
      "en": "WACC = 0.75 × 12% + 0.25 × 4% = 10%."
    }
  },
  "decision-analysis": {
    "principle": {
      "ar": "التكاليف ذات الصلة مستقبلية وتختلف بين البدائل؛ أدرج تكلفة الفرصة البديلة عند وجودها.",
      "en": "Relevant costs are future and differ between alternatives; include opportunity costs where applicable."
    },
    "rule": {
      "ar": "نقطة التعادل بالوحدات = التكاليف الثابتة ÷ هامش مساهمة الوحدة، إذا كان الهامش موجبًا والافتراضات صالحة.",
      "en": "Break-even units = fixed costs ÷ unit contribution margin, if margin is positive and assumptions hold."
    },
    "trap": {
      "ar": "لا تعتبر التكلفة الغارقة أو كامل التكاليف الثابتة الموزعة وفرًا متوقعًا عند إغلاق قسم.",
      "en": "Do not treat sunk costs or all allocated fixed costs as savings from closing a department."
    },
    "prompt": {
      "ar": "سعر بيع الوحدة 70 وتكلفتها المتغيرة 45 والتكاليف الثابتة 50,000. احسب نقطة التعادل بالوحدات ضمن المدى الملائم.",
      "en": "Unit selling price is 70, variable cost is 45 and fixed costs are 50,000. Calculate break-even units within the relevant range."
    },
    "answer": {
      "ar": "هامش المساهمة = 25 للوحدة؛ نقطة التعادل = 50,000 ÷ 25 = 2,000 وحدة.",
      "en": "Unit contribution margin = 25; break-even volume = 50,000 ÷ 25 = 2,000 units."
    }
  },
  "risk-mgmt": {
    "principle": {
      "ar": "قيّم احتمال الخطر وأثره في ضوء الأهداف والضوابط ومعايير قبول الخطر.",
      "en": "Assess likelihood and impact against objectives, controls and risk acceptance criteria."
    },
    "rule": {
      "ar": "في نموذج خسارة واحدة مبسط: الخسارة المتوقعة = احتمال الخسارة × مبلغ الخسارة عند وقوعها.",
      "en": "In a simple single-loss model: expected loss = probability of loss × loss amount if it occurs."
    },
    "trap": {
      "ar": "تحليل الحساسية لا يقيس احتمالات النتائج بذاته، ونقل المخاطر لا يزيل بالضرورة جميع المخاطر.",
      "en": "Sensitivity analysis does not itself measure outcome probabilities, and risk transfer does not necessarily eliminate all risk."
    },
    "prompt": {
      "ar": "احتمال خسارة واحدة قدرها 80,000 هو 5%، ولا توجد خسارة في الحالة الأخرى. ما الخسارة المتوقعة؟",
      "en": "A single loss of 80,000 has a 5% probability, with no loss otherwise. What is the expected loss?"
    },
    "answer": {
      "ar": "0.05 × 80,000 = 4,000؛ وهو متوسط احتمالي وليس أقصى خسارة ممكنة.",
      "en": "0.05 × 80,000 = 4,000, a probability-weighted mean rather than the maximum possible loss."
    }
  },
  "investment-decisions": {
    "principle": {
      "ar": "قيّم التدفقات النقدية التفاضلية بعد الضريبة وتوقيت رأس المال العامل والتدفقات النهائية.",
      "en": "Evaluate incremental after-tax cash flows, working-capital timing and terminal flows."
    },
    "rule": {
      "ar": "صافي القيمة الحالية = مجموع القيم الحالية لصافي التدفقات المستقبلية − الاستثمار الأولي، في حالة استثمار أولي منفرد.",
      "en": "NPV = sum of present values of future net cash flows − initial outlay, for a single initial investment."
    },
    "trap": {
      "ar": "قد يتعارض ترتيب المشروعات المتنافية وفق IRR وNPV؛ عند تعظيم القيمة استخدم NPV بمعدل خصم ملائم.",
      "en": "IRR and NPV may rank mutually exclusive projects differently; for value maximization use NPV at an appropriate discount rate."
    },
    "prompt": {
      "ar": "استثمار أولي 20,000 وتدفق صافٍ واحد بعد سنة 23,100 بمعدل خصم 10%. احسب صافي القيمة الحالية.",
      "en": "Initial investment is 20,000 with one net inflow of 23,100 after a year and a 10% discount rate. Calculate NPV."
    },
    "answer": {
      "ar": "صافي القيمة الحالية = 23,100 ÷ 1.10 − 20,000 = 1,000.",
      "en": "NPV = 23,100 ÷ 1.10 − 20,000 = 1,000."
    }
  },
  "professional-ethics": {
    "principle": {
      "ar": "حافظ على الكفاءة والسرية والنزاهة والمصداقية، وافصح عن القيود المؤثرة والمصالح المتعارضة.",
      "en": "Maintain competence, confidentiality, integrity and credibility, and disclose material limitations and conflicts."
    },
    "rule": {
      "ar": "تحقق من الأدلة واتبع إجراءات معالجة التعارض والتصعيد المهنية الملائمة.",
      "en": "Verify evidence and follow applicable professional conflict-resolution and escalation procedures."
    },
    "trap": {
      "ar": "لا تعتبر توجيه المدير مبررًا لتقديم معلومات مضللة أو تجاوز الالتزامات المهنية.",
      "en": "Management instructions do not justify misleading reporting or overriding professional obligations."
    },
    "prompt": {
      "ar": "طلب مدير من المحاسب حذف إفصاح جوهري عن قيود البيانات حتى يبدو التقرير أكثر دقة. هل موافقة المدير تكفي؟",
      "en": "A manager asks an accountant to omit a material data limitation to make a report appear more precise. Is management approval sufficient?"
    },
    "answer": {
      "ar": "لا. يجب عدم تقديم معلومات مضللة، مع الإفصاح الملائم واتباع إجراءات التصعيد المهنية عند الحاجة.",
      "en": "No. Avoid misleading reporting, disclose appropriately and follow applicable professional escalation procedures when necessary."
    }
  }
};
