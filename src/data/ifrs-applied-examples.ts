import type { StandardStudyExpansion, StudyText } from "./ifrs-standard-study-expansions";

const text = (ar: string, en: string): StudyText => ({ ar, en });

/** Original applied worked examples for priority standards (contracting and finance focus). */
export const IFRS_APPLIED_EXAMPLES: Partial<Record<string, StandardStudyExpansion>> = {
  "IFRS 15": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 48 «الإيراد من العقود مع العملاء» الصادر بـقرار 69 لسنة 2019، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 48 (\u0642\u0631\u0627\u0631 69 \u0644\u0633\u0646\u0629 2019), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 48: الإيراد من العقود مع العملاء.", "Egyptian Standard No. 48.")],
      reference: "EAS 48; IFRS 15",
    }],
    workedExamples: [{
      title: text("عقد مقاولات: التزام أداء على مدى زمني", "Construction contract: over-time performance obligation"),
      facts: text("عقد إنشاء بسعر 2,000,000، تكاليف متكبدة 600,000 وإجمالي متوقع 1,500,000، وفواتير مرحلية 500,000.", "Construction contract price 2,000,000, costs incurred 600,000, total expected 1,500,000, progress billings 500,000."),
      calculations: [
        text("نسبة الإنجاز بالمدخلات = 600,000÷1,500,000=40%", "Input progress = 600,000/1,500,000=40%"),
        text("الإيراد التراكمي = 2,000,000×40%=800,000", "Cumulative revenue = 2,000,000\u00d740%=800,000"),
        text("أصل العقد = 800,000−500,000=300,000 قبل أي خسائر متوقعة", "Contract asset = 800,000\u2212500,000=300,000 before expected-loss assessment"),
      ],
      conclusion: text("إذا استوفى العقد معيار الاعتراف على مدى زمني، يعترف بالإيراد بحسب التقدم لا الفوترة؛ وراجع فورًا أي خسارة متوقعة على كامل العقد.", "If the over-time criterion is met, revenue follows progress, not billing; immediately assess any expected loss on the whole contract."),
      journalEntries: [],
      reference: "IFRS 15.35, 39-45, B9; IAS 37.66-69",
    }],
  },
  "IFRS 16": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 49 «عقود التأجير» الصادر بـقرار 69 لسنة 2019، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 49 (\u0642\u0631\u0627\u0631 69 \u0644\u0633\u0646\u0629 2019), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 49: عقود التأجير.", "Egyptian Standard No. 49.")],
      reference: "EAS 49; IFRS 16",
    }],
    workedExamples: [{
      title: text("إيجار معدات: التزام وأصل حق استخدام", "Equipment lease: liability and right-of-use asset"),
      facts: text("إيجار آلة 3 سنوات بدفعة سنوية 120,000 في نهاية كل سنة، ومعدل خصم 8%، دون خيارات أو دفعات مقدمة.", "Three-year machine lease, annual payment 120,000 at each year-end, discount rate 8%, no options or prepayments."),
      calculations: [
        text("القيمة الحالية = 120,000×2.5771≈309,252", "Present value = 120,000\u00d72.5771\u2248309,252"),
        text("فائدة السنة الأولى = 309,252×8%≈24,740", "Year-1 interest = 309,252\u00d78%\u224824,740"),
        text("الالتزام بعد دفعة السنة الأولى ≈309,252+24,740−120,000=213,992", "Liability after year-1 payment \u2248309,252+24,740\u2212120,000=213,992"),
      ],
      conclusion: text("يعترف المستأجر بأصل حق استخدام والتزام بالقيمة الحالية، ثم يوزع المصروف بين إهلاك وفائدة؛ لا يعامل الدفعات كمصروف إيجار مستقيم.", "The lessee recognises a right-of-use asset and liability at present value, then splits expense between depreciation and interest; payments are not straight-line rent."),
      journalEntries: [],
      reference: "IFRS 16.22-28, 36-38",
    }],
  },
  "IAS 16": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 10 «الأصول الثابتة وإهلاكها» الصادر بـقرار 883 لسنة 2023، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 10 (\u0642\u0631\u0627\u0631 883 \u0644\u0633\u0646\u0629 2023), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 10: الأصول الثابتة وإهلاكها.", "Egyptian Standard No. 10.")],
      reference: "EAS 10; IAS 16",
    }],
    workedExamples: [{
      title: text("مكونات أصل واستبدال جزء رئيسي", "Component accounting and major replacement"),
      facts: text("كسّارة تكلفتها 1,200,000 منها محرك بمكون منفصل 300,000 عمره 5 سنوات، وباقي الهيكل 900,000 عمره 15 سنة، دون قيمة متبقية.", "A crusher costs 1,200,000 including a separately identified motor of 300,000 with 5-year life; the frame is 900,000 over 15 years, no residual value."),
      calculations: [
        text("إهلاك المحرك سنويًا = 300,000÷5=60,000", "Motor depreciation = 300,000/5=60,000 a year"),
        text("إهلاك الهيكل سنويًا = 900,000÷15=60,000", "Frame depreciation = 900,000/15=60,000 a year"),
        text("إجمالي الإهلاك السنوي = 120,000", "Total annual depreciation = 120,000"),
      ],
      conclusion: text("عند استبدال المحرك يستبعد المكون القديم بدفتره ويرسمل الجديد؛ إهلاك الأصل كوحدة واحدة على 15 سنة يقلل المصروف ويشوه القيمة الدفترية.", "On motor replacement, derecognise the old component carrying amount and capitalise the new one; depreciating the whole asset over 15 years understates expense."),
      journalEntries: [],
      reference: "IAS 16.43-47, 70",
    }],
  },
  "IAS 36": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 31 «اضمحلال قيمة الأصول» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 31 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 31: اضمحلال قيمة الأصول.", "Egyptian Standard No. 31.")],
      reference: "EAS 31; IAS 36",
    }],
    workedExamples: [{
      title: text("اضمحلال وحدة توليد نقد", "Impairment of a cash-generating unit"),
      facts: text("وحدة معدات قيمتها الدفترية 900,000، قيمتها العادلة ناقص تكاليف البيع 760,000، وقيمتها في الاستخدام 820,000.", "An equipment unit carries at 900,000; fair value less costs of disposal is 760,000 and value in use 820,000."),
      calculations: [
        text("القيمة القابلة للاسترداد = الأعلى من 760,000 و820,000 = 820,000", "Recoverable amount = higher of 760,000 and 820,000 = 820,000"),
        text("خسارة الاضمحلال = 900,000−820,000=80,000", "Impairment loss = 900,000\u2212820,000=80,000"),
      ],
      conclusion: text("توزع الخسارة على أصول الوحدة بحسب قواعد المعيار مع حماية الشهرة أولًا إن وجدت، ولا تخفض أصلًا دون قيمته القابلة للاسترداد منفردًا.", "Allocate the loss to unit assets under the standard, goodwill first if any, without reducing an asset below its individual recoverable amount."),
      journalEntries: [],
      reference: "IAS 36.18-19, 59-64, 104",
    }],
  },
  "IAS 12": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 24 «ضرائب الدخل» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 24 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 24: ضرائب الدخل.", "Egyptian Standard No. 24.")],
      reference: "EAS 24; IAS 12",
    }],
    workedExamples: [{
      title: text("أصل ضريبي مؤجل على مخصص", "Deferred tax asset on a provision"),
      facts: text("مخصص ضمان 200,000 غير قابل للخصم ضريبيًا إلا عند الدفع، ومعدل الضريبة 20%، وأرباح مستقبلية خاضعة محتملة كافية.", "Warranty provision 200,000 deductible only when paid; tax rate 20%; sufficient probable future taxable profit."),
      calculations: [
        text("الفرق المؤقت القابل للخصم = 200,000", "Deductible temporary difference = 200,000"),
        text("الأصل الضريبي المؤجل = 200,000×20%=40,000", "Deferred tax asset = 200,000\u00d720%=40,000"),
      ],
      conclusion: text("يعترف بالأصل فقط بقدر احتمال توفر ربح خاضع يستوعب الخصم؛ راجع القابلية للاسترداد كل فترة.", "Recognise only to the extent probable taxable profit will absorb the deduction; review recoverability each period."),
      journalEntries: [],
      reference: "IAS 12.24, 34, 56",
    }],
  },
  "IAS 2": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 2 «المخزون» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 2 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 2: المخزون.", "Egyptian Standard No. 2.")],
      reference: "EAS 2; IAS 2",
    }],
    workedExamples: [{
      title: text("صافي القيمة القابلة للتحقق", "Net realisable value"),
      facts: text("مخزون مواد تكلفته 150,000، وسعر بيعه المتوقع بعد التصنيع والبيع يعطي صافي قيمة قابلة للتحقق 132,000.", "Materials inventory costs 150,000; expected selling price less completion and selling costs gives NRV of 132,000."),
      calculations: [
        text("القيمة الدفترية = الأدنى من التكلفة وNRV = 132,000", "Carrying amount = lower of cost and NRV = 132,000"),
        text("خسارة تخفيض = 150,000−132,000=18,000", "Write-down = 150,000\u2212132,000=18,000"),
      ],
      conclusion: text("إذا ارتفع NRV لاحقًا يعكس التخفيض بحد التخفيض الأصلي؛ لا يقاس المخزون فوق التكلفة.", "If NRV later rises, reverse the write-down up to the original amount; inventory is never carried above cost."),
      journalEntries: [],
      reference: "IAS 2.9, 28-33",
    }],
  },
  "IAS 37": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 28 «المخصصات والالتزامات المحتملة والأصول المحتملة» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 28 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 28: المخصصات والالتزامات المحتملة والأصول المحتملة.", "Egyptian Standard No. 28.")],
      reference: "EAS 28; IAS 37",
    }],
    workedExamples: [{
      title: text("عقد مرهق", "Onerous contract"),
      facts: text("عقد توريد بسعر ثابت إيراده المتبقي 500,000 وتكلفة الوفاء التي لا يمكن تجنبها 580,000، وغرامة إنهاء 60,000.", "Fixed-price supply contract: remaining revenue 500,000, unavoidable fulfilment cost 580,000, termination penalty 60,000."),
      calculations: [
        text("خسارة الوفاء = 580,000−500,000=80,000", "Fulfilment loss = 580,000\u2212500,000=80,000"),
        text("تكلفة الإنهاء = 60,000", "Exit cost = 60,000"),
        text("المخصص = الأدنى = 60,000 بعد الاعتراف بأي اضمحلال أصول مخصصة", "Provision = lower amount = 60,000, after impairing dedicated assets"),
      ],
      conclusion: text("يقاس المخصص بأقل تكلفة للخروج من العقد، ويراجع عند تغير الأسعار أو التكاليف.", "Measure at the least net cost of exiting the contract and review as prices or costs change."),
      journalEntries: [],
      reference: "IAS 37.66-69",
    }],
  },
  "IFRS 9": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 47 «الأدوات المالية» الصادر بـقرار 69 لسنة 2019، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 47 (\u0642\u0631\u0627\u0631 69 \u0644\u0633\u0646\u0629 2019), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 47: الأدوات المالية.", "Egyptian Standard No. 47.")],
      reference: "EAS 47; IFRS 9",
    }],
    workedExamples: [{
      title: text("خسائر ائتمانية متوقعة مبسطة للذمم", "Simplified expected credit losses on receivables"),
      facts: text("ذمم تجارية 1,000,000: 800,000 غير مستحقة بمعدل خسارة 1%، و200,000 متأخرة أكثر من 90 يومًا بمعدل 15%.", "Trade receivables 1,000,000: 800,000 current at 1% loss rate, 200,000 over 90 days past due at 15%."),
      calculations: [
        text("مخصص الحالي = 800,000×1%=8,000", "Current allowance = 800,000\u00d71%=8,000"),
        text("مخصص المتأخر = 200,000×15%=30,000", "Past-due allowance = 200,000\u00d715%=30,000"),
        text("إجمالي المخصص = 38,000", "Total allowance = 38,000"),
      ],
      conclusion: text("النهج المبسط يعترف بخسائر العمر كاملة للذمم التجارية دون تتبع مراحل؛ حدّث المعدلات بمعلومات مستقبلية معقولة.", "The simplified approach recognises lifetime losses for trade receivables without staging; update rates with reasonable forward-looking information."),
      journalEntries: [],
      reference: "IFRS 9.5.5.15-5.5.17, B5.5.35",
    }],
  },
  "IAS 19": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 38 «مزايا العاملين» الصادر بـقرار 69 لسنة 2019، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 38 (\u0642\u0631\u0627\u0631 69 \u0644\u0633\u0646\u0629 2019), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 38: مزايا العاملين.", "Egyptian Standard No. 38.")],
      reference: "EAS 38; IAS 19",
    }],
    workedExamples: [{
      title: text("مكافأة نهاية خدمة: وحدة ائتمان متوقعة", "End-of-service benefit: projected unit credit"),
      facts: text("موظف يستحق شهر راتب عن كل سنة، راتبه الحالي 10,000 ومتوقع عند التقاعد بعد 10 سنوات 16,000، وخدمته حتى الآن 6 سنوات، بافتراض مبسط دون خصم أو دوران.", "An employee earns one month per year; current salary 10,000, projected at retirement in 10 years 16,000, service to date 6 years, simplified with no discounting or turnover."),
      calculations: [
        text("الاستحقاق عن الخدمة السابقة = 6×16,000=96,000 قبل الخصم", "Past-service obligation = 6\u00d716,000=96,000 before discounting"),
        text("تكلفة الخدمة الحالية لسنة = 16,000 قبل الخصم", "Current service cost for one year = 16,000 before discounting"),
      ],
      conclusion: text("في التطبيق الفعلي يخصم الالتزام بمعدل سندات عالية الجودة وتراعى الزيادات والدوران والوفيات؛ الراتب الحالي وحده يقلل الالتزام.", "In practice discount with high-quality bond yields and allow for increases, turnover and mortality; current salary alone understates the obligation."),
      journalEntries: [],
      reference: "IAS 19.67-69, 83-86",
    }],
  },
  "IAS 7": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 4 «قائمة التدفقات النقدية» الصادر بـقرار 69 لسنة 2019، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 4 (\u0642\u0631\u0627\u0631 69 \u0644\u0633\u0646\u0629 2019), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 4: قائمة التدفقات النقدية.", "Egyptian Standard No. 4.")],
      reference: "EAS 4; IAS 7",
    }],
    workedExamples: [{
      title: text("تصنيف تدفقات شركة مقاولات", "Classifying a contractor's cash flows"),
      facts: text("تحصيلات عملاء 3,000,000، شراء معدات 700,000، سداد قرض 400,000، فوائد مدفوعة 60,000 بسياسة تصنيفها تشغيلية.", "Customer receipts 3,000,000, equipment purchases 700,000, loan repayment 400,000, interest paid 60,000 classified as operating by policy."),
      calculations: [
        text("شراء المعدات تدفق استثماري خارج 700,000", "Equipment purchase is an investing outflow of 700,000"),
        text("سداد أصل القرض تدفق تمويلي خارج 400,000", "Loan principal repayment is a financing outflow of 400,000"),
        text("الفوائد تشغيلية وفق السياسة المعلنة بثبات", "Interest follows the consistently applied disclosed policy"),
      ],
      conclusion: text("افصل أصل القرض عن فائدته، وثبّت سياسة تصنيف الفوائد والتوزيعات مع الإفصاح عنها.", "Separate loan principal from interest and apply a consistent disclosed policy for interest and dividends."),
      journalEntries: [],
      reference: "IAS 7.14, 16, 17, 31-34",
    }],
  },
  "IFRS 13": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 45 «قياس القيمة العادلة» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 45 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 45: قياس القيمة العادلة.", "Egyptian Standard No. 45.")],
      reference: "EAS 45; IFRS 13",
    }],
    workedExamples: [{
      title: text("تسلسل القيمة العادلة", "Fair value hierarchy"),
      facts: text("عقار استثماري قُيّم بنموذج تدفقات بإيجارات سوقية قابلة للملاحظة ومعدل رسملة تقديري جوهري غير قابل للملاحظة.", "An investment property is valued by cash flows using observable market rents and a significant unobservable capitalisation rate."),
      calculations: [
        text("مدخلات مختلطة المستويات", "Inputs span levels"),
        text("القياس يصنف بمستوى أدنى مدخل جوهري", "Classification follows the lowest significant input"),
        text("النتيجة: المستوى الثالث مع إفصاح حساسية", "Result: Level 3 with sensitivity disclosure"),
      ],
      conclusion: text("وجود مدخلات سوقية لا يجعل القياس مستوى ثانيًا إذا كان مدخل غير قابل للملاحظة جوهريًا في النتيجة.", "Observable inputs do not make it Level 2 if an unobservable input is significant to the measurement."),
      journalEntries: [],
      reference: "IFRS 13.72-75, 93",
    }],
  },
  "IAS 23": {
    sections: [{
      title: text("المقابل في معايير المحاسبة المصرية", "Egyptian Accounting Standards counterpart"),
      explanation: text("يقابل هذا المعيار في معايير المحاسبة المصرية المعيار رقم 14 «تكاليف الاقتراض» الصادر بـقرار 110 لسنة 2015، وهو مستمد من المعيار الدولي مع تعديلات مصرية عند الاقتضاء. عند إعداد قوائم مصرية راجع نص المعيار المصري وقرار إصداره، ولا تفترض تطابقًا كاملًا مع النص الدولي الحالي.", "The Egyptian counterpart is Egyptian Accounting Standard No. 14 (\u0642\u0631\u0627\u0631 110 \u0644\u0633\u0646\u0629 2015), derived from the international standard with local adaptations where applicable. For Egyptian statements, consult the Egyptian text and its issuing decree rather than assuming full identity with current IFRS."),
      keyPoints: [text("المعيار المصري رقم 14: تكاليف الاقتراض.", "Egyptian Standard No. 14.")],
      reference: "EAS 14; IAS 23",
    }],
    workedExamples: [{
      title: text("رسملة تكاليف اقتراض أصل مؤهل", "Capitalising borrowing costs on a qualifying asset"),
      facts: text("إنشاء مستودع يستغرق 18 شهرًا، متوسط إنفاق 2,000,000 ممول بقرض عام معدله المرجح 6%، وفترة الرسملة سنة كاملة.", "Warehouse construction takes 18 months; average expenditure 2,000,000 funded from general borrowings at weighted-average 6%; capitalisation period one full year."),
      calculations: [
        text("تكاليف مؤهلة للرسملة = 2,000,000×6%=120,000", "Eligible borrowing costs = 2,000,000\u00d76%=120,000"),
        text("تتوقف الرسملة عند جاهزية الأصل للاستخدام المقصود", "Capitalisation ceases when the asset is ready for intended use"),
      ],
      conclusion: text("توقف الرسملة في فترات التوقف الطويلة النشط، ولا ترسمل فوائد مخزون روتيني أو أصل جاهز.", "Suspend during extended inactive periods; never capitalise interest on routine inventory or ready assets."),
      journalEntries: [],
      reference: "IAS 23.8, 14, 17-26",
    }],
  },
};
