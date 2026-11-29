import type { CmaDomain } from "@/data/cma-topics";

type Bilingual = { ar: string; en: string };
export interface CmaDomainRevision {
  principle: Bilingual;
  rule: Bilingual;
  trap: Bilingual;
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
    }
  }
};
