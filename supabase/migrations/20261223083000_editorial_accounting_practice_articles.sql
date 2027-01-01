-- 23 December 2026: four original editorial articles for Muse review.
-- No deployment or auto-publication. Uses the existing knowledge schema/RLS.
-- Idempotent: existing rows and article status are never replaced.
BEGIN;
CREATE TEMP TABLE editorial_batch_20261223 (data jsonb NOT NULL) ON COMMIT DROP;
INSERT INTO editorial_batch_20261223(data) VALUES ($editorial_batch$
[
  {
    "slug": "ifrs18-ias7-cash-flow-transition-bridge",
    "category_slug": "ifrs",
    "title_ar": "قائمة التدفقات النقدية في أول تطبيق لـIFRS 18: جسر عملي لإعادة عرض مقارنة 2026",
    "title_en": "IFRS 18 and IAS 7: A Worked Cash-Flow Bridge for the 2026 Comparative",
    "excerpt_ar": "كيف ينتقل المحاسب من صافي الربح إلى الربح التشغيلي كنقطة بداية للطريقة غير المباشرة؟ مثال تطبيقي يعيد تصنيف الفوائد والتوزيعات، ويطابق رصيد النقد عند الانتقال في 2027.",
    "excerpt_en": "A worked transition schedule shows how the indirect cash-flow method starts from operating profit, reclassifies interest and dividends, and reconciles unchanged cash balances in 2027.",
    "meta_title": "IFRS 18 وIAS 7 | إعادة عرض التدفقات النقدية 2027 بمثال عملي",
    "meta_description": "دليل لإعادة عرض قائمة التدفقات النقدية المقارنة لعام 2026 وفق تعديلات IAS 7 المصاحبة لـIFRS 18، مع مثال تشغيلي واستثماري وتمويلي مطابق للنقد.",
    "keywords": [
      "IFRS 18",
      "IAS 7",
      "قائمة التدفقات النقدية",
      "الربح التشغيلي",
      "الطريقة غير المباشرة",
      "إعادة عرض المقارنة 2026",
      "التدفقات التشغيلية"
    ],
    "reading_minutes": 8,
    "content_ar": [
      {
        "heading": "ما الذي يتغير في أول إقفال؟",
        "paragraphs": [
          "قد تكون الأرقام في كشف البنك صحيحة تمامًا، لكن صافي التدفق التشغيلي في المقارنة يتغير حين تطبق المنشأة IFRS 18 لأول مرة. السبب أن المعيار الجديد لا يغيّر مجرد ترتيب قائمة الربح أو الخسارة؛ بل جاءت معه تعديلات على IAS 7 تؤثر في نقطة البداية للطريقة غير المباشرة وفي تصنيف تدفقات الفوائد وتوزيعات الأرباح.",
          "يسري IFRS 18 على فترات التقرير السنوية التي تبدأ في 1 يناير 2027 أو بعده، مع السماح بالتطبيق المبكر والإفصاح عنه (IFRS 18، الفقرة C1). وقد اعتمدته الهيئة السعودية للمراجعين والمحاسبين ضمن وثيقة اعتماد المعايير الدولية للتقرير المالي، مع تعديلات الاعتماد المحلية التي ينبغي الرجوع إليها عند إعداد القوائم في المملكة.",
          "هذا المقال يركز على منشأة صناعية تطبق المجموعة الكاملة من معايير IFRS، ولا يُعد تقديم التمويل للعملاء أو الاستثمار في الأصول نشاطًا رئيسيًا لها. ليس هذا نموذجًا عامًا يصلح للبنوك أو شركات الاستثمار أو المنشآت المطبقة لمعيار المنشآت الصغيرة والمتوسطة دون دراسة الإطار المناسب لها."
        ]
      },
      {
        "heading": "فصل خريطة الربح أو الخسارة عن خريطة النقد",
        "paragraphs": [
          "1. **ابدأ بالربح التشغيلي وفق IFRS 18** وليس بصافي الربح أو EBITDA. تعديل IAS 7، الفقرة 18(b)، يجعل الربح التشغيلي نقطة الانطلاق عند إعداد التدفقات التشغيلية بالطريقة غير المباشرة. ويحدد IFRS 18، الفقرات 47 و52 و69–70، الفئات ومجموع الربح التشغيلي.",
          "2. **اضبط الاستحقاق:** أضف المصروفات غير النقدية التي خفضت الربح التشغيلي مثل إهلاك الأصول التشغيلية، واطرح الزيادة في الذمم التجارية والمخزون وأضف الزيادة في الدائنين التجاريين، بعد عزل الحركات غير النقدية وغير التشغيلية منها.",
          "3. **لا تفترض تطابق الفئتين في القائمتين.** قد يكون ربح بيع آلة تُستخدم في الإنتاج ضمن الربح التشغيلي، لكن المتحصل النقدي من بيعها يُعرض في النشاط الاستثماري وفق IAS 7، الفقرة 16(b). لذا يُستبعد الربح من تسوية التشغيل ويُدرج المقابل النقدي الكامل للبيع ضمن الاستثمار.",
          "4. **صنّف الفوائد والتوزيعات بحسب طبيعة النشاط:** للمنشأة المفترضة في هذا المقال، تُعرض الفوائد وتوزيعات الأرباح المقبوضة في الاستثمار، والفوائد المدفوعة في التمويل (IAS 7 المعدل، الفقرة 34A). كما تُعرض توزيعات الأرباح المدفوعة في التمويل (الفقرة 33A). لا تخلط بين مصروف الفائدة المسجل والمبلغ المدفوع نقدًا. وتعرض الفوائد والتوزيعات المقبوضة والمدفوعة كلٌّ على حدة وفق الفقرة 31.",
          "5. **أظهر ضريبة الدخل المدفوعة منفصلة:** تُصنّف عادةً تشغيلية ما لم يمكن ربطها بصورة محددة بنشاط استثماري أو تمويلي وفق IAS 7، الفقرتين 35–36. وبما أنك بدأت من الربح التشغيلي قبل الضريبة، فلا تضف مصروف الضريبة مرة أخرى. كما أن الطريقة المباشرة ما زالت مسموحة."
        ]
      },
      {
        "heading": "مثال أصلي: مصنع رواسي، مقارنة سنة 2026",
        "paragraphs": [
          "جميع المبالغ التالية بآلاف الريالات السعودية، وافتراضات الضريبة والفوائد تعليمية وليست معدلات قانونية. تغلق المنشأة حساباتها في 31 ديسمبر، وستطبق IFRS 18 أول مرة في 2027. لا توجد عمليات متوقفة أو فروق عملة أو استحواذات أو تحويلات غير نقدية في أرصدة رأس المال العامل في هذا المثال.",
          "تتكون قائمة الربح أو الخسارة المقارنة بعد إعادة عرضها من إيرادات 2,800، وتكلفة مبيعات 1,900، ومصروفات إدارية وتشغيلية 290، وربح بيع آلة إنتاج 30. إذن الربح التشغيلي = 2,800 − 1,900 − 290 + 30 = 640. ويشمل ما سبق إهلاكًا قدره 120.",
          "الفوائد المستحقة من ودائع غير تشغيلية تبلغ 40، وتوزيعات الأرباح المستحقة من استثمار غير رئيسي 24. الربح قبل التمويل وضريبة الدخل = 640 + 40 + 24 = 704. مصروف الفوائد على قرض تمويلي 75، فيكون الربح قبل الضريبة 629. مصروف ضريبة الدخل 110، وصافي الربح 519.",
          "زاد رصيد الذمم التجارية 90، وزاد المخزون 50، وزاد الدائنون التجاريون 70. بلغت ضريبة الدخل المدفوعة 100، والفائدة المقبوضة 36، والتوزيعات المقبوضة 24، والفائدة المدفوعة 70. باعت المنشأة آلة مقابل 130 بقيمة دفترية صافية 100، ودفعت 290 لشراء معدات، وقبضت قرضًا جديدًا 240 وسددت من أصل القروض 180 ودفعت توزيعات للمساهمين 60."
        ]
      },
      {
        "heading": "الحساب: إعادة العرض وفق IAS 7 المعدل",
        "paragraphs": [
          "1. **التشغيل:** الربح التشغيلي 640 + الإهلاك 120 − ربح بيع الآلة 30 − زيادة الذمم 90 − زيادة المخزون 50 + زيادة الدائنين 70 = 660 نقدًا متولدًا قبل ضريبة الدخل. بعد خصم الضريبة المدفوعة 100 يصبح صافي التدفق التشغيلي 560.",
          "2. **الاستثمار:** بيع الآلة +130 − شراء المعدات 290 + الفوائد المقبوضة 36 + توزيعات الأرباح المقبوضة 24 = −100.",
          "3. **التمويل:** القرض الجديد +240 − سداد أصل القروض 180 − الفوائد المدفوعة 70 − توزيعات الأرباح المدفوعة 60 = −70.",
          "4. **النقد:** صافي التغير = 560 − 100 − 70 = +390. إذا كان رصيد النقد وما في حكمه أول السنة 210، فإن الرصيد الختامي يساوي 600. يجب أن يطابق هذا الرقم تسوية النقد وما في حكمه والقائمة المالية، وليس مجرد رصيد حساب بنكي واحد.",
          "لاحظ أن ربح بيع الآلة البالغ 30 ليس متحصلًا نقديًا مستقلًا عن حصيلة البيع 130. كذلك الفائدة المستحقة 40 لا تساوي المقبوض 36؛ والفرق 4 يظل مستحقًا حسب فرضية المثال. مصروف الفائدة 75 والمدفوع 70، والفرق 5 غير مسدد؛ ومصروف الضريبة 110 والمدفوع 100، والفرق 10 غير مسدد. افترض عدم وجود أرصدة افتتاحية أو تسويات أخرى لهذه البنود غير التشغيلية."
        ]
      },
      {
        "heading": "جسر المقارنة: لماذا تغير التشغيل ولم يتغير النقد؟",
        "paragraphs": [
          "افترض أن السياسة السابقة لسنة 2026 كانت تصنف الفوائد المدفوعة والفوائد والتوزيعات المقبوضة ضمن التشغيل، مع تصنيف توزيعات المساهمين المدفوعة ضمن التمويل. كانت هذه خيارات عرض متاحة قبل نفاذ تعديلات IFRS 18 المصاحبة لـIAS 7؛ لا يعني ذلك أن كل منشأة كانت تطبق السياسة نفسها.",
          "كان من الممكن بناء التدفق التشغيلي القديم من صافي الربح 519: أضف مصروف الضريبة 110 ومصروف الفوائد 75 واطرح إيراد الفوائد 40 والتوزيعات المستحقة 24، لتحصل على 640، ثم طبق تعديلات التشغيل لتحصل على 660. اطرح الضريبة المدفوعة 100 والفائدة المدفوعة 70 وأضف الفائدة المقبوضة 36 والتوزيعات المقبوضة 24 لتصل إلى **550**.",
          "جسر التشغيل القديم 550 + 70 (نقل الفوائد المدفوعة إلى التمويل) − 36 − 24 (نقل المقبوضات إلى الاستثمار) = التشغيل المعدل 560؛ الفرق +10.",
          "جسر الاستثمار القديم −160 + 36 + 24 = الاستثمار المعدل −100؛ الفرق +60. جسر التمويل القديم صفر − 70 = التمويل المعدل −70؛ الفرق −70.",
          "مجموع فروق العرض = +10 + 60 − 70 = صفر. ظل التغير الإجمالي في النقد +390 والرصيد الختامي 600 في كلا العرضين. لو ظهرت زيادة في صافي النقد بسبب هذا النقل وحده، فابحث عن ازدواج احتساب أو بند مفقود.",
          "التصنيف وحده ليس عملية مالية جديدة، ولذلك لا تُنشئ قيودًا يومية لترحيل هذا الجسر. على سبيل المثال، قيد بيع الآلة الأصلي بالمبالغ الصافية (للتبسيط) من حـ/ النقد 130 إلى حـ/ الأصل بصافي قيمته الدفترية 100 وإلى حـ/ ربح البيع 30؛ وفي سجل الأصول الفعلي تُستبعد التكلفة الإجمالية ومجمع الإهلاك كلٌّ على حدة. أما إعادة توزيع مبلغ 130 وطرح ربح 30 في القائمة فهي تسوية عرض لا حركة نقدية ثانية."
        ]
      },
      {
        "heading": "خطة عملية للمقارنة 2026 قبل اعتماد تقارير 2027",
        "paragraphs": [
          "يتطلب IFRS 18 في الفقرة C2 التطبيق بأثر رجعي وفق IAS 8، كما تتطلب C3 الإفصاح عن تسوية لكل بند في قائمة الربح أو الخسارة للفترة المقارنة السابقة مباشرةً بين ما سبق عرضه وفق IAS 1 وما أُعيد عرضه وفق IFRS 18. وتوجد متطلبات انتقالية إضافية للقوائم الأولية وفق C4–C6 عند انطباقها. لا تخلط بين إفصاح C3 الإلزامي لقائمة الربح أو الخسارة وبين جسر التدفقات النقدية الذي نقترحه هنا كأداة عمل ورقابة لإعادة عرض المقارنة.",
          "1. استخرج ميزان المراجعة المقارن لعام 2026 ودليل الحسابات، ثم اربط الحسابات بالفئات المناسبة في كل قائمة على حدة.",
          "2. اجمع كشوف البنوك وحركات القروض ومدفوعات الفوائد وأرباح الأسهم والإقرارات والمستندات الضريبية، وافصل مبالغ الاستحقاق عن التدفقات المسددة.",
          "3. جهّز جدولًا بأربعة أعمدة لكل بند: العرض السابق، العرض المعدل، الفرق، ومرجع المستند. عالج عوامل غير نقدية مثل شراء معدات مباشرة بتمويل غير نقدي خارج جسم القائمة مع الإفصاح المناسب وفق IAS 7، الفقرة 43.",
          "4. طابق التدفقات التمويلية مع حركة التزامات التمويل وكشوف القروض؛ راجع الإفصاحات اللازمة وفق IAS 7، الفقرات 44A–44E، بما فيها التغيرات النقدية وغير النقدية.",
          "5. اختبر أن مجموع فروق التصنيف صفر، وأن النقد الافتتاحي والتغير في النقد والنقد الختامي متطابقة؛ ثم اعتمد المقارنة بعد مراجعة مستقلة. حدّث مؤشرات التدفق التشغيلي والمقارنات التاريخية قبل استخدامها في تقييم الأداء."
        ]
      },
      {
        "heading": "أخطاء شائعة عند التحول",
        "paragraphs": [
          "• إضافة مصروف الفائدة والضريبة إلى ربح تشغيلي لم يتضمنهما أصلًا.",
          "• حذف ربح بيع المعدات دون إدراج حصيلة البيع، أو إدراج الربح والحصيلة معًا كتدفقين نقديين.",
          "• استخدام الزيادة في إجمالي الدائنين دون عزل الفوائد والضريبة والالتزامات الاستثمارية أو الحركات غير النقدية.",
          "• اعتماد تصنيف القائمة القديمة للفائدة والتوزيعات دون التحقق من النشاط الرئيسي للمنشأة والمتطلبات المعدلة.",
          "• وصف ارتفاع التدفقات التشغيلية الناتج عن إعادة تصنيف بأنه تحسن حقيقي في التحصيل أو الإنتاجية. التفسير الصحيح يحتاج جسرًا يفرق أثر العرض عن تغير التدفق الفعلي."
        ]
      },
      {
        "heading": "الخلاصة وحدود التطبيق",
        "paragraphs": [
          "تبدأ جودة التحول من جدول مقارنة قابل للتتبع، لا من القالب الجديد وحده. بالنسبة للمنشأة الصناعية المفترضة، نبدأ من الربح التشغيلي، ونفصل المقبوضات الاستثمارية والمدفوعات التمويلية، ونطابق النقد حتى يصل فرق إعادة التصنيف إلى صفر.",
          "تم التحقق من النصوص والمصادر الرسمية بتاريخ 23 ديسمبر 2026. ويجب التمييز بين التعديلات الصادرة التي ترافق تطبيق IFRS 18 وبين مشروعات IASB الأخرى المتعلقة بالتدفقات النقدية؛ فالقرارات الأولية التي أعلنها المجلس في ديسمبر 2026 لا تصبح قواعد نافذة بمجرد إعلانها.",
          "المثال تعليمي عام ولا يُعد استشارة محاسبية أو ضريبية ملزمة. راجع الإطار المعتمد للمنشأة ونصوص المعايير السارية ووثائق SOCPA ومتطلبات الجهات المختصة قبل اعتماد قوائم فعلية، خاصة إذا كانت للمنشأة أنشطة تمويل أو استثمار رئيسية أو التزامات زكوية وضريبية ذات معالجة خاصة."
        ]
      }
    ],
    "content_en": [
      {
        "heading": "What changes at the first close?",
        "paragraphs": [
          "The bank statement may reconcile perfectly, yet the comparative operating cash-flow subtotal can change when IFRS 18 is first applied. The new standard does more than reorganise profit or loss: consequential IAS 7 amendments also change the starting point of the indirect method and the classification of interest and dividend cash flows.",
          "IFRS 18 applies to annual reporting periods beginning on or after 1 January 2027; early application is permitted and must be disclosed (IFRS 18, paragraph C1). The Saudi Organisation for Chartered and Professional Accountants (SOCPA) has endorsed it in its IFRS endorsement document, including local modifications that should be consulted for Saudi financial statements.",
          "This article assumes a manufacturing entity applying full IFRS Accounting Standards that neither provides financing to customers nor invests in assets as a main business activity. It is not a universal model for banks, investment businesses or entities using the IFRS for SMEs Accounting Standard."
        ]
      },
      {
        "heading": "Keep profit or loss mapping separate from cash-flow mapping",
        "paragraphs": [
          "1. **Start from IFRS 18 operating profit**, not net profit or EBITDA. Amended IAS 7 paragraph 18(b) requires this subtotal as the starting point for indirect operating cash flows. IFRS 18 paragraphs 47, 52 and 69–70 establish the categories and operating profit subtotal.",
          "2. **Adjust for accruals:** add back non-cash expenses that reduced operating profit, such as depreciation of operating assets; subtract increases in trade receivables and inventories and add increases in trade payables, after excluding non-operating and non-cash movements.",
          "3. **Do not assume the two statements' categories are identical.** A gain on selling a machine used in production may be included in operating profit, while the actual cash proceeds belong to investing activities under IAS 7 paragraph 16(b). Remove the gain from the operating reconciliation and include the full cash proceeds under investing.",
          "4. **Classify interest and dividends according to the entity's business activities:** for the entity assumed here, interest and dividends received belong to investing and interest paid belongs to financing (amended IAS 7 paragraph 34A). Dividends paid are financing cash flows (paragraph 33A). Do not confuse recognised interest expense with cash interest paid. Present interest and dividend receipts and payments separately under paragraph 31.",
          "5. **Show income tax paid separately:** it is generally operating unless specifically identifiable with investing or financing activities under IAS 7 paragraphs 35–36. Because the starting point is operating profit before tax, do not add back income tax expense again. The direct method remains permitted."
        ]
      },
      {
        "heading": "Original case: Rawasi Factory's 2026 comparative",
        "paragraphs": [
          "All amounts below are in thousands of Saudi riyals; the tax and interest assumptions are illustrative, not statutory rates. The entity closes its accounts on 31 December and will first apply IFRS 18 in 2027. Assume no discontinued operations, exchange differences, acquisitions or non-cash changes in the stated working-capital movements.",
          "The restated comparative profit or loss includes revenue of 2,800, cost of sales of 1,900, administrative and operating expenses of 290, and a gain on selling a production machine of 30. Operating profit = 2,800 − 1,900 − 290 + 30 = 640. These operating expenses include depreciation of 120.",
          "Accrued interest from non-operating deposits is 40, and dividends recognised from a non-main-business investment are 24. Profit before financing and income taxes = 640 + 40 + 24 = 704. Interest expense on financing borrowings is 75, giving profit before tax of 629. Income tax expense is 110 and net profit is 519.",
          "Trade receivables increased by 90, inventory by 50 and trade payables by 70. Income tax paid was 100, interest received 36, dividends received 24 and interest paid 70. The entity sold a machine for 130 with a net carrying amount of 100, paid 290 for equipment purchases, received new borrowings of 240, repaid loan principal of 180 and paid shareholder dividends of 60."
        ]
      },
      {
        "heading": "Calculation: restatement under amended IAS 7",
        "paragraphs": [
          "1. **Operating:** operating profit 640 + depreciation 120 − gain on machine disposal 30 − receivables increase 90 − inventory increase 50 + payables increase 70 = 660 generated before income tax. Subtract tax paid of 100 to obtain net operating cash flow of 560.",
          "2. **Investing:** machine proceeds +130 − equipment purchases 290 + interest received 36 + dividends received 24 = −100.",
          "3. **Financing:** new loan +240 − principal repayments 180 − interest paid 70 − dividends paid 60 = −70.",
          "4. **Cash:** net movement = 560 − 100 − 70 = +390. If opening cash and cash equivalents are 210, closing cash and cash equivalents are 600. Reconcile that amount to the cash and cash equivalents reconciliation and statement of financial position, not just a single bank account.",
          "The 30 machine disposal gain is not a separate cash receipt in addition to proceeds of 130. Likewise, accrued interest income of 40 differs from cash received of 36; the difference of 4 is still receivable. Interest expense of 75 exceeds cash paid of 70 by 5; tax expense of 110 exceeds the 100 paid by 10. Assume no opening balances or other adjustments for these non-operating accruals."
        ]
      },
      {
        "heading": "Comparative bridge: why operating cash flow changes without changing cash",
        "paragraphs": [
          "Assume the entity's previous 2026 policy treated interest paid, interest received and dividends received as operating, while shareholder dividends paid were financing. Those presentation choices were available before the IAS 7 amendments accompanying IFRS 18 took effect; not every entity used the same policy.",
          "Starting the old operating reconciliation from net profit of 519, add income tax expense of 110 and accrued interest expense of 75, then subtract accrued interest income of 40 and dividend income of 24 to obtain 640. Apply the operating adjustments to reach 660, subtract cash tax of 100 and interest paid of 70 and add cash interest of 36 and dividends of 24 to obtain **550**.",
          "Old operating cash flow 550 + 70 (interest paid moved to financing) − 36 − 24 (receipts moved to investing) = restated operating cash flow 560; change +10.",
          "Old investing cash flow −160 + 36 + 24 = restated investing cash flow −100; change +60. Old financing cash flow zero − 70 = restated financing cash flow −70; change −70.",
          "The sum of presentation differences = +10 + 60 − 70 = zero. Total cash movement remains +390 and closing cash remains 600 under both presentations. If total cash rises just because of this reclassification, investigate duplicated or missing items.",
          "Reclassification alone is not a new transaction, so do not post new journal entries for this bridge. For example, the original simplified disposal entry on a net carrying amount basis debits cash 130, credits the asset's net carrying amount 100 and credits a disposal gain of 30; in the actual fixed asset ledger, derecognise gross cost and accumulated depreciation separately. Presenting proceeds of 130 and reversing the 30 gain from the operating reconciliation are reporting adjustments, not a second cash movement."
        ]
      },
      {
        "heading": "Practical 2026 comparative checklist before approving 2027 reports",
        "paragraphs": [
          "IFRS 18 paragraph C2 requires retrospective application under IAS 8. Paragraph C3 requires a line-by-line statement of profit or loss reconciliation for the immediately preceding comparative period between amounts previously presented under IAS 1 and amounts restated under IFRS 18. Additional first-year interim requirements in paragraphs C4–C6 apply where relevant. Distinguish the mandatory C3 profit or loss reconciliation from the cash-flow bridge suggested here as an internal working paper and control for the restated comparative.",
          "1. Obtain the 2026 comparative trial balance and chart of accounts; map accounts to the appropriate categories in each statement independently.",
          "2. Gather bank statements, borrowing movements, interest and dividend payment records and tax supporting documents. Separate accrued amounts from actual cash flows.",
          "3. Prepare a four-column schedule for each item: former presentation, restated presentation, difference and documentary reference. Exclude non-cash transactions such as acquiring equipment directly through non-cash financing from the cash flow statement itself, with appropriate disclosure under IAS 7 paragraph 43.",
          "4. Reconcile financing cash flows against changes in financing liabilities and loan records; review necessary disclosures under IAS 7 paragraphs 44A–44E, including cash and non-cash changes.",
          "5. Check that reclassification differences sum to zero and that opening cash, net movement and closing cash reconcile. Approve the comparative after independent review and update historic operating cash-flow indicators before using them to assess performance."
        ]
      },
      {
        "heading": "Common transition mistakes",
        "paragraphs": [
          "• Adding back interest and tax expenses to an operating profit subtotal that excluded them in the first place.",
          "• Removing the gain on equipment disposal without reporting cash proceeds, or treating the gain and proceeds as two separate cash flows.",
          "• Using total payables movements without isolating interest, tax, investing liabilities and non-cash changes.",
          "• Carrying forward the former interest and dividend classifications without considering the entity's main business activities and the amended requirements.",
          "• Describing a reclassification-driven increase in operating cash flow as better collections or productivity. A proper bridge separates the presentation effect from changes in actual cash generation."
        ]
      },
      {
        "heading": "Conclusion and limits",
        "paragraphs": [
          "A sound transition begins with a traceable comparative schedule, not merely a new template. For the assumed industrial entity, start from operating profit, separate investing receipts from financing payments and reconcile cash until the total reclassification difference is zero.",
          "Official sources were checked on 23 December 2026. Distinguish the issued amendments accompanying the application of IFRS 18 from IASB's other cash-flow projects: tentative decisions reported in December 2026 are not operative requirements simply because the Board reported them.",
          "This example is general educational material, not binding accounting or tax advice. Consult the applicable reporting framework, issued requirements, SOCPA endorsement documents and relevant authorities before approving actual statements, particularly for investment or customer-financing main businesses or circumstances requiring specific zakat or tax treatment."
        ]
      }
    ],
    "faq": [
      {
        "q": "هل تلغى الطريقة المباشرة عند تطبيق IFRS 18؟",
        "a": "لا. التغيير في نقطة البداية يخص الطريقة غير المباشرة وفق تعديل IAS 7، الفقرة 18(b). تبقى الطريقة المباشرة متاحة."
      },
      {
        "q": "هل يسجل المحاسب قيدًا عند نقل الفوائد المدفوعة من التشغيل إلى التمويل؟",
        "a": "لا، إذا اقتصر التغيير على تصنيف العرض. تُحتفظ بالقيود الأصلية وتُعاد مطابقة التدفقات في ورقة إعداد القائمة دون إنشاء دفعة جديدة."
      },
      {
        "q": "هل تغير التدفقات التشغيلية يعني أن المنشأة أصبحت أكثر سيولة؟",
        "a": "ليس بالضرورة. في المثال زاد التشغيل 10 نتيجة إعادة التصنيف، بينما ظل مجموع التغير في النقد 390 والرصيد الختامي 600. يجب عزل أثر العرض عند مقارنة الأداء."
      }
    ],
    "faq_en": [
      {
        "q": "Does IFRS 18 eliminate the direct method?",
        "a": "No. The starting-point change applies to the indirect method under amended IAS 7 paragraph 18(b). The direct method remains available."
      },
      {
        "q": "Is a journal entry required to move interest paid from operating to financing?",
        "a": "No, when the change is purely presentational. Keep the original entries and reconcile classifications in the cash-flow working paper without recording a new payment."
      },
      {
        "q": "Does a change in operating cash flow imply improved liquidity?",
        "a": "Not necessarily. In this case operating cash flow rose by 10 because of reclassification, while net cash movement remained 390 and closing cash remained 600. Isolate presentation effects when comparing performance."
      }
    ],
    "references": [
      {
        "label": "IFRS Foundation — IFRS 18، صفحة المعيار وتاريخ السريان (الرجوع إلى الفقرات 47 و52 و69–70 وC1–C6 في النص)",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/"
      },
      {
        "label": "IFRS Foundation — IAS 7 Statement of Cash Flows، نظرة عامة وتعديلات IFRS 18",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows.html/"
      },
      {
        "label": "IFRS Foundation — IFRS 18 Effects Analysis، صفحة 27: تصنيف الفوائد والتوزيعات",
        "url": "https://www.ifrs.org/content/dam/ifrs/publications/amendments/english/2024/effect-analysis-ifrs18-april2024.pdf#page=27"
      },
      {
        "label": "IFRS Foundation — IFRS 18 Project Summary، الصفحتان 14–15",
        "url": "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf#page=14"
      },
      {
        "label": "IFRS Foundation — ورقة مجلس المعايير 20C، مارس 2025، صفحة 3: توضيح الفقرتين 33A و34A من IAS 7 المعدل",
        "url": "https://www.ifrs.org/content/dam/ifrs/meetings/2025/march/iasb/ap20c-analysis-financial-statements.pdf#page=3"
      },
      {
        "label": "SOCPA — وثيقة اعتماد المعايير الدولية للتقرير المالي، قسم IFRS 18",
        "url": "https://www.socpa.org.sa/SOCPA/files/a6/a601d8e2-b506-4816-897b-a582e31c5f4e.pdf#page=43"
      },
      {
        "label": "IASB Update December 2026 — الحالة الأولية للمشروعات الأخرى المتعلقة بالتدفقات النقدية",
        "url": "https://www.ifrs.org/news-and-events/updates/iasb/2026/iasb-update-december-2026/"
      }
    ],
    "related_links": [
      {
        "label": "اقرأ أيضًا على الموقع: مستجدات IASB ومعايير IFRS لشهر أغسطس 2026",
        "url": "https://ahmedelmadni.com/knowledge/ifrs/ifrs-18",
        "slug": "ifrs-18"
      },
      {
        "label": "اقرأ أيضًا على الموقع: تحليل التدفقات النقدية: إشارات تحذيرية",
        "url": "https://ahmedelmadni.com/knowledge/financial-statements/cash-flow-analysis-red-flags",
        "slug": "cash-flow-analysis-red-flags"
      }
    ]
  },
  {
    "slug": "zatca-electronic-credit-note-vat-reconciliation",
    "category_slug": "vat",
    "title_ar": "الإشعار الدائن الإلكتروني في السعودية: من الفاتورة إلى تسوية إقرار ضريبة القيمة المضافة",
    "title_en": "Saudi Electronic Credit Notes: From the Original Invoice to VAT Return Reconciliation",
    "excerpt_ar": "دليل عملي لإصدار الإشعار الدائن الإلكتروني وربطه بالفاتورة الأصلية، وتحديد فترة تعديل الضريبة وفق زاتكا، مع قيود محاسبية متوازنة ومثال إقرار شهري.",
    "excerpt_en": "A practical guide to electronic credit notes, their original invoice references, the correct ZATCA VAT adjustment period, balanced journal entries and a monthly return reconciliation.",
    "content_ar": [
      {
        "heading": "لماذا لا يكفي تخفيض رصيد العميل؟",
        "paragraphs": [
          "قد تتفق المنشأة على خصم بعد الفوترة، ثم يخصم المحاسب المبلغ من رصيد العميل بقيد يدوي. يبدو الحساب صحيحاً، لكن الفاتورة الإلكترونية الأصلية وبيانات منصة فاتورة والإقرار الضريبي قد تبقى بقيمتها قبل الخصم. الهدف هنا هو ربط ثلاثة سجلات: المستند الإلكتروني، ودفتر الأستاذ، وإقرار ضريبة القيمة المضافة.",
          "الإشعار الدائن مستند تصحيح مستقل يصدره المورد لتخفيض مقابل توريد سبق توثيقه عندما تنطبق الأحكام النظامية. وهو ليس فاتورة جديدة بمبيعات إضافية، ولا مجرد قيد في حساب العميل. الأصل محفوظ؛ والتخفيض موثق بمستند آخر يمكن تتبعه."
        ]
      },
      {
        "heading": "متى تصدر إشعاراً دائناً؟",
        "paragraphs": [
          "تحدد المادة 40(1) من اللائحة التنفيذية لنظام ضريبة القيمة المضافة الحالات التي تتغير فيها قيمة التوريد بعد وقوعه، وتشمل إلغاءه كلياً أو جزئياً، أو تغيير طبيعته على نحو يؤثر في ضريبته، أو تعديل المقابل المتفق عليه، أو قبول المورد المرتجع. وعندما يؤدي ذلك بعد إصدار الفاتورة إلى زيادة الضريبة الواردة فيها عما أصبح مستحقاً عن التوريد، يلزم المورد بإصدار إشعار دائن وفق المادة 54(1). أما زيادة الضريبة المستحقة فتستلزم النظر إلى الإشعار المدين وفق المادة 54(2).",
          "وقد تسمح المادة 54(3) بإشعار لتصحيح بيانات المورد أو العميل دون تغيير قيمة التوريد. عند تصحيح البيانات فقط لا تخفض الإيراد أو الضريبة تلقائياً. كذلك لا تجعل تأخر التحصيل أو المخصص المحاسبي سبباً آلياً لإصدار إشعار دائن؛ لتعديل الديون غير المحصلة شروط مستقلة في المادة 40."
        ]
      },
      {
        "heading": "المواعيد والفرق بين الاعتماد والإرسال",
        "paragraphs": [
          "بدأ إلزام الإصدار والحفظ الإلكتروني في 4 ديسمبر 2021، وبدأت مرحلة الربط والتكامل في 1 يناير 2023 على مجموعات وفق إشعارات الهيئة. ووفق المادة 54(6) من اللائحة التنفيذية، التي أضيفت بقرار مجلس إدارة الهيئة رقم (24-06-01) النافذ من تاريخ نشره في 18 أبريل 2025 (أم القرى، العدد 5082)، أقصى موعد لإصدار الإشعار الواجب هو اليوم الخامس عشر من الشهر التالي لوقوع سببه. مثلاً، إذا وقع السبب في 28 نوفمبر 2026، يكون الموعد الأقصى 15 ديسمبر 2026. لا يعني ذلك تأجيل تسجيل الواقعة أو إرسال المستند بعد إصداره.",
          "في مرحلة الربط والتكامل، اتبع نوع الفاتورة الأصلية، وليس حجم التخفيض فقط. الإشعار المرتبط بفاتورة ضريبية عادية (غالباً B2B) يخضع للاعتماد لدى الهيئة (Clearance) قبل مشاركته مع العميل. وفي حالة الفاتورة الضريبية المبسطة (غالباً B2C)، يصدر الإشعار من الحل الإلكتروني المتوافق بختم التشفير المطلوب، وترسل بياناته للهيئة (Reporting) خلال 24 ساعة من إصداره. وتقدم نسخة للعميل وفق متطلبات المشاركة المعمول بها.",
          "هذه متطلبات مستقلة: أجل إصدار الإشعار، وأجل إرساله أو اعتمادُه، وفترة ظهوره في إقرار VAT. المرجع الفني هو قرار الضوابط المحدث المنشور في 19 مايو 2023، البند ثانياً (3 و4) وملحقاه."
        ]
      },
      {
        "heading": "خطوات عملية من المستند إلى منصة فاتورة",
        "paragraphs": [
          "1. استخرج الفاتورة الأصلية وسجل رقمها وتاريخها ونوعها وفئة الضريبة ومبالغها. احتفظ باتفاق الخصم أو مستند المرتجع المعتمد.",
          "2. حدد قيمة التخفيض قبل الضريبة، ثم مبلغ الضريبة الناتج حسب فئة ونسبة التوريد الأصلي. إذا كانت الفاتورة متعددة النسب فلا تطبق نسبة واحدة على جميع بنودها دون تحليل.",
          "3. أنشئ الإشعار في الحل الإلكتروني برقم مستقل وبيانات عربية واجبة (ويمكن إضافة الإنجليزية)، مع بيان السبب والمرجع الواضح إلى الفاتورة أو الفواتير ذات الصلة ومبلغ التعديل. تنطبق تفاصيل المادة 53 بحسب نوع الفاتورة، والمادة 54(4 و5) والمتطلبات الفنية للهيئة؛ المثال المحاسبي هنا ليس نموذج XML جاهزاً.",
          "4. احفظ الأصل والإشعار والصيغة الإلكترونية النظامية ونتيجة الاعتماد أو الإرسال وموافقة العميل عند الحاجة. راقب الحالات المرفوضة والتحذيرات وعالجها وفق دليل الهيئة بدلاً من حذف المستندات المُصدرة أو إعادة ترقيمها.",
          "5. اربط كل إشعار بقيد واحد فقط وبفترة الإقرار الصحيحة، ثم سوِّ تقرير الفوترة الإلكترونية مع حسابات VAT وحساب العميل."
        ]
      },
      {
        "heading": "مثال عملي: خصم لاحق على بيع آجل",
        "paragraphs": [
          "افترض أن شركة افتراضية في الرياض تبيع لعميل مسجل ضريبياً، وكلاهما يعمل على أساس الفاتورة ويقدم إقراراً شهرياً. في 8 أكتوبر 2026 تم توريد بضاعة وفوترتها بقيمة 12,500 ريال قبل VAT بنسبة 15%. ضريبة المخرجات 1,875 ريال، والفاتورة الآجلة الإجمالية 14,375 ريال. لا يوجد مبلغ مدفوع، ولا خصم سابق متوقع في المثال.",
          "قُدم إقرار أكتوبر في 25 نوفمبر. وفي 3 ديسمبر اتفق الطرفان على تخفيض سعر البضاعة بمقدار 2,500 ريال قبل الضريبة بسبب تفاوض تجاري لاحق غير متوقع عند البيع، دون إرجاع بضاعة أو تغير في تكلفة المخزون، وصدر واعتمد إشعار دائن في اليوم نفسه قبل مشاركته مع العميل.",
          "الحساب: قيمة التخفيض 2,500 ريال؛ VAT على التخفيض = 2,500 × 15% = 375 ريال؛ الإجمالي الدائن = 2,875 ريال. وبعد التسوية، صافي قيمة البيع 10,000 ريال، وضريبته 1,500 ريال، ورصيد العميل 11,500 ريال. تحقق من أن 14,375 − 2,875 = 11,500.",
          "قيد البيع الأصلي لدى المورد: من حـ/ العملاء 14,375؛ إلى حـ/ إيرادات المبيعات 12,500؛ وإلى حـ/ ضريبة المخرجات 1,875. المدين يساوي الدائن: 14,375 ريال.",
          "قيد الإشعار لدى المورد: من حـ/ خصومات المبيعات (تخفيض الإيراد) 2,500؛ ومن حـ/ ضريبة المخرجات 375؛ إلى حـ/ العملاء 2,875. المدين يساوي الدائن: 2,875 ريال. لا يثبت قيد حركة مخزون؛ لم تعد البضاعة.",
          "لدى العميل إذا سبق أن خصم كامل ضريبة المدخلات، وكانت البضاعة باقية في مخزونه، يكون قيد التخفيض: من حـ/ الموردين 2,875؛ إلى حـ/ المخزون 2,500؛ وإلى حـ/ ضريبة المدخلات 375. إذا بيعت البضاعة بالفعل فيحل تخفيض تكلفة المبيعات، بحسب الوقائع، محل تخفيض المخزون."
        ]
      },
      {
        "heading": "كيف يظهر التخفيض في إقرار VAT؟",
        "paragraphs": [
          "تميّز المادة 40(4 و5) بين تغير يزيد VAT وتغير يخفضها. في حالة التخفيض بعد تقديم إقرار التوريد الأصلي، تكون الفترة ذات الصلة هي فترة الحدث الذي استوجب التخفيض أو فترة إصدار الإشعار، أيهما أحدث. إذا وقعت الواقعة في نوفمبر وصدر الإشعار في ديسمبر، فإن تخفيض المورد يكون في ديسمبر في هذا السيناريو. وبالنسبة إلى الإشعار المدين اللاحق، تعتمد الزيادة على فترة الواقعة التي أوجبتها، لا مجرد تاريخ إصدار الإشعار.",
          "إن كان الإشعار في نفس فترة التوريد الأصلية، تعرض المخرجات بالصافي بحسب حالة الإقرار. وإذا كان قبل تقديم الإقرار الأصلي ولكن خارج فترته، راجع المادة 40 وقاعدة تطبيق الفترة المبينة في دليل الفواتير والسجلات، القسم 7.1.1، ولا تستخدم تاريخ تقديم الإقرار وحده. وإذا كان ثمة خطأ في إقرار سبق تقديمه، فهذه حالة تصحيح إقرار وفق المادة 63 لا يجوز تحويلها آلياً إلى إشعار دائن.",
          "في المثال، كان إقرار أكتوبر صحيحاً عند تقديمه؛ يبقى مبلغ 1,875 ريال كما أقر به المورد آنذاك، ويظهر تخفيض 375 ريال في فترة ديسمبر من خلال معالجة التعديل المناسبة. العميل الذي سبق أن خصم VAT يعدل مدخلاته في فترة إصدار الإشعار وفق المادة 40(6).",
          "لنفترض أن مبيعات ديسمبر العادية منفصلة عن الإشعار تبلغ 60,000 ريال قبل VAT، وضريبتها 9,000 ريال، والمدخلات القابلة للخصم في ديسمبر 2,400 ريال. التسوية الضريبية بالريال: 9,000 − 375 = 8,625 صافي مخرجات؛ 8,625 − 2,400 = 6,225 صافي VAT مستحقة للفترة. هذه فرضية مبسطة دون ترحيلات أو تسويات أخرى. أدخل بيانات الأساس أو التعديل وفق حقول النموذج الساري؛ لا تخصم 375 مرتين، مرة من المبيعات العادية ومرة من خانة تعديل الضريبة."
        ]
      },
      {
        "heading": "قائمة مراجعة قبل الإقفال وأخطاء شائعة",
        "paragraphs": [
          "• طابق القيمة الأصلية قبل الضريبة، وقيمة التخفيض، والضريبة، والإجمالي؛ واستبعد أي إشعار تم استيعابه مسبقاً في القيد أو الإقرار.",
          "• افصل تاريخ الواقعة عن تاريخ إصدار الإشعار، وتاريخ وصول نتيجة الاعتماد أو الإرسال، وفترة الإقرار. إن اختلفت الفترة المحاسبية عن الضريبية، وثق فرق التوقيت في جدول المطابقة بدلاً من نقل الإيراد إلى شهر الإقرار بلا سند.",
          "• تأكد من ظهور رقم الإشعار مرة واحدة في سجلات الترحيل، وأن المستند الأصلي باقٍ وأن رصيد العميل يعكس إجمالي التخفيض بما فيه VAT.",
          "• لا تخلط مهلة إصدار الإشعار مع مهلة إرسال المبسط، ولا تعمم 15% على التوريدات ذات المعاملة الضريبية المختلفة أو القديمة دون مراجعة.",
          "• لا تعتبر الاعتماد الفني قراراً من الهيئة بجواز التخفيض الضريبي؛ احتفظ بالمستند المؤيد وحل فروق المطابقة مع المسؤول الضريبي قبل الإرسال."
        ]
      },
      {
        "heading": "الخلاصة",
        "paragraphs": [
          "الملف المحاسبي السليم يبدأ بسبب مستند وينتهي بتسوية واضحة: فاتورة أصلية + إشعار مرتبط بها + قيد متوازن + إقرار في الفترة الصحيحة. والمطابقة على مستوى كل إشعار تجعل المراجعة الشهرية أسرع وتكشف التكرار قبل تقديم الإقرار.",
          "المراجع النظامية أدناه راجعتها بتاريخ 23 ديسمبر 2026. النسبة الأساسية 15% نافذة منذ 1 يوليو 2020، واستند الشرح إلى النسخة العربية العاشرة من اللائحة (أبريل 2025) وإلى أدلة الهيئة ذات الصلة المتاحة بتاريخ التحقق. المحتوى تعليمي وليس فتوى ضريبية أو بديلاً عن فحص واقع المنشأة وآخر القرارات النظامية."
        ]
      }
    ],
    "content_en": [
      {
        "heading": "Why reducing the customer balance is not enough",
        "paragraphs": [
          "A business may agree a discount after invoicing and its accountant may deduct the amount from the customer's balance manually. The balance may look right, but the original electronic invoice, Fatoora platform data and VAT return may still retain the original price. The purpose is to reconcile three sets of records: the electronic document, the general ledger and the VAT return.",
          "A credit note is a separate corrective document issued by the supplier to decrease the consideration for a previously documented supply when the legal conditions apply. It is not a new sale invoice or simply a customer-account entry. Preserve the original and record the reduction in a traceable new document."
        ]
      },
      {
        "heading": "When should a credit note be issued?",
        "paragraphs": [
          "Article 40(1) of the VAT Implementing Regulations covers changes in the value of a completed supply, including full or partial cancellation, a change in its nature affecting the tax, a change in the agreed consideration or the supplier's acceptance of returned goods or services. If the VAT in an issued invoice exceeds the amount now due because of such an event, the supplier must issue a credit note under Article 54(1). An increase in VAT due instead calls for consideration of a debit note under Article 54(2).",
          "Article 54(3) also permits a note to correct supplier or customer information without changing the consideration. Do not automatically reduce revenue or VAT for a data-only correction. A late payment or an accounting loss allowance is not an automatic reason for a credit note either; Article 40 provides separate conditions for uncollected debts."
        ]
      },
      {
        "heading": "Deadlines, clearance and reporting",
        "paragraphs": [
          "Mandatory electronic generation and storage started on 4 December 2021; phased integration began on 1 January 2023 in groups notified by ZATCA. Under Article 54(6), introduced by Board Decision 24-06-01 effective on publication on 18 April 2025 (Umm Al-Qura, issue 5082), a required note must be issued no later than the fifteenth day of the month after the triggering event. For example, an event on 28 November 2026 has an issuance deadline of 15 December 2026. This does not defer accounting for the event or the deadline to transmit an issued note.",
          "During integration, follow the type of the original invoice, not merely the size of the reduction. A note associated with a standard tax invoice (usually B2B) is subject to ZATCA clearance before customer sharing. For a simplified tax invoice (usually B2C), the compliant solution generates the associated note with the required cryptographic stamp, and submits it for reporting within 24 hours of issue. Give the customer a copy in accordance with applicable sharing requirements.",
          "These are separate requirements: issuance deadline, transmission or clearance deadline, and reporting period for VAT. See the updated implementation resolution published on 19 May 2023, second clause (3 and 4) and its annexes."
        ]
      },
      {
        "heading": "Practical workflow from document to Fatoora",
        "paragraphs": [
          "1. Retrieve the original invoice and record its number, date, type, VAT category and amounts. Retain the approved discount agreement or returns documentation.",
          "2. Determine the reduction excluding VAT and calculate the VAT impact using the category and rate of the original supply. Where an invoice includes several rates, analyse its lines instead of applying one rate to all.",
          "3. Create the note using the compliant electronic solution with its own identifying number, required Arabic fields (English can also be included), a reason, clear reference to the affected invoice or invoices and the amount adjusted. Article 53's details apply by invoice type, along with Article 54(4 and 5) and ZATCA's technical requirements. This accounting illustration is not an XML invoice template.",
          "4. Retain the original, note, prescribed electronic format, clearance or reporting response and customer acceptance where needed. Monitor rejected transactions and warnings and resolve them under ZATCA guidance rather than deleting issued documents or renumbering them.",
          "5. Link each note to a single accounting posting and the appropriate VAT period, then reconcile electronic billing, VAT ledgers and the customer's account."
        ]
      },
      {
        "heading": "Worked example: a retrospective discount on a credit sale",
        "paragraphs": [
          "Assume a fictional Riyadh company sells to a VAT-registered customer. Both use invoice-basis VAT accounting and submit monthly returns. Goods supplied and invoiced on 8 October 2026 cost the customer SAR 12,500 before VAT at 15%. Output VAT is SAR 1,875 and the gross credit invoice SAR 14,375. Nothing has been paid and the discount was not previously expected.",
          "The October return was filed on 25 November. On 3 December the parties agree a SAR 2,500 discount excluding VAT following an unexpected commercial negotiation, with no goods returned and no change in inventory cost. A credit note is issued and cleared on that date before being shared with the customer.",
          "The calculation: reduction SAR 2,500; VAT = 2,500 × 15% = SAR 375; gross credit SAR 2,875. After the adjustment, net sales are SAR 10,000, VAT SAR 1,500 and the customer balance SAR 11,500. Verify 14,375 − 2,875 = 11,500.",
          "Original supplier entry: debit receivables 14,375; credit sales revenue 12,500 and output VAT 1,875. Debits equal credits at SAR 14,375.",
          "Supplier credit-note entry: debit sales discounts (revenue reduction) 2,500 and output VAT 375; credit receivables 2,875. Debits equal credits at SAR 2,875. There is no inventory movement because no goods were returned.",
          "If the customer previously deducted the full input VAT and the goods remain in inventory, the adjustment is: debit payables 2,875; credit inventory 2,500 and input VAT 375. If the goods have already been sold, reduce cost of sales rather than inventory as appropriate to the facts."
        ]
      },
      {
        "heading": "How the reduction enters the VAT return",
        "paragraphs": [
          "Article 40(4 and 5) distinguishes VAT increases from decreases. For a decrease after filing the original return, the supplier's relevant period is the later of the triggering event and issuance of the note. If the event were in November and the note issued in December, the supplier's decrease would fall in December in this scenario. A subsequent debit note increasing VAT follows the period of the triggering event, not just the note date.",
          "If the note is within the original supply's tax period, report the net output VAT as appropriate. If it is issued before filing the original return but in a different tax period, check Article 40 and the period guidance in the Tax Invoicing and Records Guideline, section 7.1.1, and do not rely on the filing date alone. An error in a filed return is a return-correction matter under Article 63 and should not automatically become a credit note.",
          "Here the October return was correct when filed; the supplier retains the SAR 1,875 originally reported and reflects the SAR 375 decrease in December through the appropriate adjustment. A customer who previously deducted VAT corrects input VAT in the note's issuance period under Article 40(6).",
          "Assume separate ordinary December taxable sales of SAR 60,000 before VAT, giving SAR 9,000 of output VAT, and deductible December input VAT of SAR 2,400. Reconcile in riyals: 9,000 − 375 = 8,625 net output VAT; 8,625 − 2,400 = 6,225 net VAT due for the period. This simplified case excludes prior credits and other adjustments. Enter bases and adjustments according to the active return form; do not subtract SAR 375 twice, from ordinary sales and again in the VAT adjustment."
        ]
      },
      {
        "heading": "Month-end checklist and frequent errors",
        "paragraphs": [
          "• Reconcile the original base, reduction, VAT and gross amounts, and exclude notes already picked up by a journal or return.",
          "• Keep the event date, note date, clearance or reporting response date and return period distinct. If the accounting period differs from the tax period, document that timing difference in the reconciliation rather than moving revenue to the VAT-return month without justification.",
          "• Verify each note appears once in posting records, the original remains available and the customer balance reflects the gross reduction including VAT.",
          "• Do not confuse the issuance deadline with the reporting deadline for simplified notes, or apply 15% to supplies with different or historical VAT treatment without checking.",
          "• Technical clearance is not in itself approval of a substantive VAT reduction. Retain supporting evidence and resolve discrepancies with the tax lead before filing."
        ]
      },
      {
        "heading": "Conclusion",
        "paragraphs": [
          "A reliable accounting file starts with a documented reason and ends in a clear reconciliation: original invoice, linked note, balanced posting and the correct tax period. Note-level checks make monthly review faster and reveal duplicate deductions before filing.",
          "The official references below were checked on 23 December 2026. The 15% standard rate has applied since 1 July 2020; this explanation uses the tenth Arabic edition of the Implementing Regulations (April 2025) and related ZATCA guidance available on the verification date. This material is educational, not binding tax advice or a substitute for reviewing the entity's facts and current regulatory decisions."
        ]
      }
    ],
    "meta_title": "الإشعار الدائن الإلكتروني في السعودية وتسوية VAT | شرح وقيود محاسبية",
    "meta_description": "متى تصدر الإشعار الدائن الإلكتروني؟ تعرّف على مهلة الإصدار والاعتماد والإرسال وفق زاتكا، وقيود الخصم ومطابقة إقرار VAT بمثال عملي.",
    "keywords": [
      "الإشعار الدائن الإلكتروني",
      "الإشعار المدين",
      "ضريبة القيمة المضافة",
      "VAT",
      "زاتكا",
      "فاتورة",
      "المادة 54",
      "المادة 40",
      "تسوية إقرار ضريبة القيمة المضافة",
      "القيود المحاسبية"
    ],
    "reading_minutes": 7,
    "faq": [
      {
        "q": "هل يجوز تعديل الفاتورة الإلكترونية الأصلية بعد إصدارها؟",
        "a": "احتفظ بالفاتورة والإشعار المرتبط بها. عالج التغيير عن طريق الإشعار المناسب إذا توفرت شروطه، ولا تحذف الفاتورة المُصدرة أو تغير بياناتها. راجع المادة 54 وقرار الفوترة."
      },
      {
        "q": "هل مهلة 15 يوماً هي مهلة إرسال الإشعار المبسط؟",
        "a": "لا. المادة 54(6) تحدد أجل إصدار الإشعار حتى اليوم الخامس عشر من الشهر التالي لوقوع سببه؛ وفي مرحلة الربط يجب إرسال المبسط وما يرتبط به خلال 24 ساعة من إصداره. أما العادي فيخضع للاعتماد قبل المشاركة."
      },
      {
        "q": "هل أعيد تقديم إقرار الشهر الأصلي عند كل خصم لاحق؟",
        "a": "ليس بالضرورة. التخفيض اللاحق بعد تقديم الإقرار الصحيح يعالج وفق المادة 40(5)، بحسب أحدث فترة للواقعة أو إصدار الإشعار. الخطأ في إقرار سبق تقديمه له قواعد المادة 63."
      }
    ],
    "faq_en": [
      {
        "q": "Can I edit the original electronic invoice after issue?",
        "a": "Keep both the invoice and the related note. Use the appropriate corrective note when conditions are satisfied and do not delete or alter issued invoices. See Article 54 and the e-invoicing resolution."
      },
      {
        "q": "Is the fifteenth-day deadline the simplified-note reporting deadline?",
        "a": "No. Article 54(6) sets issuance by the fifteenth day of the following month; during integration, report simplified notes within 24 hours of issue. Standard notes require clearance before sharing."
      },
      {
        "q": "Must I refile the original return for each later discount?",
        "a": "Not automatically. A decrease after filing a correct return follows Article 40(5), using the later period of the event or note issuance. Errors in filed returns follow Article 63."
      }
    ],
    "references": [
      {
        "label": "زاتكا — اللائحة التنفيذية لنظام ضريبة القيمة المضافة، النسخة العربية العاشرة (أبريل 2025)، المواد 40 و53 و54 و63 و66",
        "url": "https://zatca.gov.sa/ar/RulesRegulations/Taxes/Documents/Implmenting%20Regulations%20of%20the%20VAT%20Law.pdf"
      },
      {
        "label": "أم القرى — العدد 5082، قرار 24-06-01 وتاريخ النفاذ 18 أبريل 2025 (ص 1)",
        "url": "https://www.uqn.gov.sa/details?p=27121"
      },
      {
        "label": "زاتكا — الدليل الإرشادي للفواتير الضريبية وحفظ السجلات، القسم 7، ص 29–31",
        "url": "https://zatca.gov.sa/ar/HelpCenter/guidelines/Documents/Guideline-for-Tax-Invoicing-and-Records-under-VAT-Provisions.pdf#page=29"
      },
      {
        "label": "زاتكا — قرار ضوابط الفوترة الإلكترونية المحدث في 19 مايو 2023، البند الثاني والملحقان",
        "url": "https://zatca.gov.sa/ar/E-Invoicing/Introduction/LawsAndRegulations/Documents/20230519_E-Invoicing%20Resolution.pdf"
      },
      {
        "label": "زاتكا — اللوائح والقرارات وتواريخ بدء مرحلتي الفوترة",
        "url": "https://zatca.gov.sa/ar/E-Invoicing/Introduction/LawsAndRegulations/Pages/default.aspx"
      },
      {
        "label": "زاتكا — النسبة الأساسية لضريبة القيمة المضافة وتاريخ نفاذها",
        "url": "https://zatca.gov.sa/ar/rulesregulations/vat/pages/about-vat.aspx"
      }
    ],
    "related_links": [
      {
        "label": "اقرأ أيضًا على الموقع: الفوترة الإلكترونية للمنشآت الصغيرة",
        "url": "https://ahmedelmadni.com/knowledge/vat/zatca-e-invoicing-small-business",
        "slug": "zatca-e-invoicing-small-business"
      },
      {
        "label": "اقرأ أيضًا على الموقع: أخطاء شائعة في إقرار ضريبة القيمة المضافة",
        "url": "https://ahmedelmadni.com/knowledge/vat/vat-return-common-mistakes",
        "slug": "vat-return-common-mistakes"
      },
      {
        "label": "اقرأ أيضًا على الموقع: فاتورة 2026: المرحلة الثانية والامتثال",
        "url": "https://ahmedelmadni.com/knowledge/vat/vat-e-invoicing-phase2-ksa",
        "slug": "vat-e-invoicing-phase2-ksa"
      }
    ]
  },
  {
    "slug": "ifrs15-construction-change-orders-claims",
    "category_slug": "financial-accounting",
    "title_ar": "أوامر التغيير ومطالبات المقاولين وفق IFRS 15: متى تعدّل الإيراد ومتى تقيّده؟",
    "title_en": "Construction change orders and claims under IFRS 15: when to adjust and constrain revenue",
    "excerpt_ar": "دليل عملي لتمييز تعديل العقد المعتمد عن المطالبة المتنازع عليها، مع مثال لتسوية الإيراد التراكمي عند تغيير النطاق والسعر والتكلفة وقياس العوض المتغير.",
    "excerpt_en": "A practical decision guide distinguishes an approved contract modification from a disputed claim, with a worked cumulative revenue adjustment and variable consideration constraint.",
    "meta_title": "أوامر التغيير ومطالبات المقاولين وفق IFRS 15 | مثال عملي",
    "meta_description": "كيف تعالج أوامر التغيير ومطالبات المقاولين والإيراد المتغير وفق IFRS 15؟ تعلم طرق تعديل العقود وقيد العوض المتغير وتسوية الإيراد التراكمي بالقيود.",
    "keywords": [
      "IFRS 15",
      "أوامر التغيير",
      "مطالبات المقاولين",
      "تعديل العقد",
      "العوض المتغير",
      "قيد الإيراد",
      "محاسبة المقاولات",
      "Cumulative catch-up"
    ],
    "reading_minutes": 9,
    "content_ar": [
      {
        "heading": "طلب تغيير الأعمال ليس دائمًا إيرادًا جديدًا",
        "paragraphs": [
          "خلال تنفيذ مشروع تشييد، طلب العميل تعديل مسار الأعمال وإضافة تجهيزات مدمجة بالمشروع. اعتمد التغيير وأصبح جزءًا من العقد، لكن المهندس المالي فوجئ بأن الإيراد التراكمي الواجب إثباته انخفض، رغم زيادة قيمة العقد. وفي الوقت نفسه قدم المقاول مطالبة بسبب تأخر تسليم الموقع، ولم يحصل بعد على إقرار كامل بها. التعامل مع الحالتين بالطريقة نفسها قد يضخم الإيراد والربحية أو يخفي التزامًا متبقيًا.",
          "يركز هذا المقال على أوامر التغيير (Change orders)، وتعديل العقد (Contract modification)، والمطالبات ذات المقابل غير المؤكد، لا على حساب نسبة الإنجاز في حد ذاتها. تمت مراجعة المراجع في 23 ديسمبر 2026. أصبح IFRS 15 إلزاميًا دوليًا للفترات السنوية التي تبدأ في 1 يناير 2018 أو بعده، مع السماح بالتطبيق المبكر؛ واعتمدته الهيئة السعودية للمراجعين والمحاسبين في وثيقة المرحلة الرابعة بتاريخ 19 سبتمبر 2016. تطبق الأمثلة المعايير الدولية الكاملة، وليس معيار المنشآت الصغيرة والمتوسطة."
        ]
      },
      {
        "heading": "بوابة القرار الأولى: هل نشأت حقوق والتزامات جديدة قابلة للنفاذ؟",
        "paragraphs": [
          "وفق الفقرتين 18–19 من IFRS 15، يمكن أن يكون تعديل العقد اعتمادًا لتغيير النطاق أو السعر أو كليهما. العبرة بوجود اتفاق يؤدي إلى حقوق أو التزامات قابلة للنفاذ، مع مراعاة أحكام العقد والبيئة القانونية. لا يقتصر ذلك على توقيع ورقة؛ قد يكون الاعتماد شفهيًا أو مستفادًا من ممارسات معتمدة، إذا كان ملزمًا للأطراف بالفعل.",
          "1. إذا كانت المفاوضات جارية ولم يعتمد أي تغيير ملزم بعد، يستمر تطبيق العقد القائم. لا تحول قيمة عرض المقاول أو محضر التفاوض إلى إيراد بمجرد إصداره.",
          "2. إذا اعتمد نطاق العمل وأصبح التزام الطرفين نافذًا لكن السعر لم يُحسم، فقد يوجد تعديل معتمد رغم عدم الاتفاق على الرقم النهائي. قدّر تغير المقابل وطبّق قيد العوض المتغير وفق IFRS 15: 50–59.",
          "3. إذا نشأت المطالبة بموجب بند موجود أصلاً، مثل مقابل إضافي عن تأخر إتاحة الموقع، فقد تكون تحديثًا لسعر المعاملة المتغير في العقد القائم لا تغييرًا في نطاق أعماله. افحص أساس الحق؛ ليست كل مطالبة على العميل جزءًا من إيراد IFRS 15."
        ]
      },
      {
        "heading": "بوابة القرار الثانية: أي مسار محاسبي يناسب التعديل؟",
        "paragraphs": [
          "**عقد منفصل (IFRS 15: 20):** إذا أضاف التعديل سلعًا أو خدمات متميزة، وزاد السعر بما يعكس أسعار بيعها المستقلة مع أي تعديل مناسب لظروف العقد، يعالج التعديل بعقد منفصل. مثال: خدمة معايرة مستقلة بعد تسليم المنشأة، متاحة من مزود آخر، أضيفت بسعر بيع مستقل قدره 80,000 ريال. لا تعدل الإيرادات السابقة للعقد الأول، بل أثبت إيراد المعايرة عند أداء الخدمة.",
          "**معالجة مستقبلية (IFRS 15: 21(a)):** إذا كانت السلع أو الخدمات المتبقية متميزة عما تم نقله، لكن شروط العقد المنفصل غير مستوفاة، عالج التعديل كما لو أن العقد السابق أنهِي وأنشئ عقد جديد. لنفترض أن عقد صيانة مكوّن من خمس زيارات منفصلة، بواقع 10,000 ريال لكل زيارة، أتم زيارتين ثم أضيفت زيارة واحدة بسعر 6,000 ريال لا يعكس سعر البيع المستقل. تتساوى أسعار البيع المستقلة للزيارات المتبقية الأربع. المبلغ المخصص لها = 30,000 غير معترف بها + 6,000 إضافية = 36,000 ريال؛ أي 9,000 ريال لكل زيارة لاحقة. إيراد الزيارتين المنجزتين 20,000 لا يتغير.",
          "**تعديل تراكمي فوري (IFRS 15: 21(b)):** إذا لم تكن الأعمال الجديدة متميزة عن الأعمال التي سبق نقلها، بل تندمج معها في التزام أداء واحد جارٍ تنفيذه، حدّث سعر المعاملة وقياس التقدم وأثبت الفرق في الإيراد بتاريخ التعديل. هذا هو السيناريو الرئيسي في المثال أدناه.",
          "قد يجمع التعديل بين أعمال متميزة وأخرى غير متميزة؛ حينها تعالج الالتزامات غير المستوفاة وما تم استيفاؤه جزئيًا وفق ما يتناسب مع متطلبات الفقرة 21(c). لا تختَر المسار لمجرد تحقيق هامش ربح مستهدف."
        ]
      },
      {
        "heading": "بوابة القرار الثالثة: ما قيمة المطالبة التي يجوز إدخالها في الإيراد؟",
        "paragraphs": [
          "العوض المتغير (Variable consideration) يشمل، بحسب شروط المعاملة، المكافآت وغرامات الأداء والخصومات والمطالبات ذات المقابل غير المؤكد. تميّز الفقرتان 53–54 بين تقدير المتوسط المرجح بالاحتمالات عندما يعبر عن النتائج على نحو أفضل، والمبلغ الأكثر احتمالًا عندما يكون هو الأنسب لتوقع الاستحقاق، وقد يلائم مطالبة لها نتائج محدودة.",
          "لكن التقدير لا يساوي المبلغ المعترف به تلقائيًا. الفقرتان 56–57 تحددان قيدًا على ما يدخل سعر المعاملة: لا تضمّن سوى الجزء الذي توجد بشأنه درجة عالية من الاحتمال بأن الإيراد التراكمي المثبت لن يتعرض لعكس جوهري عند زوال عدم التأكد. لا يوجد معدل رقمي ثابت يلائم جميع المطالبات.",
          "اسأل: هل توجد مراسلات معتمدة أو حد أدنى تعاقدي نافذ؟ هل الطرف الآخر ينازع أساس الحق أم المبلغ؟ هل يعتمد الحسم على جهة خارج سيطرة المنشأة؟ ما حجم العكس المحتمل وخبرة المنشأة في مطالبات مشابهة؟ أعد تقدير المقابل والقيد في كل فترة تقرير (IFRS 15: 59). مطالبة بلا سند نافذ ليست حقًا ثابتًا؛ والانتظار حتى الفاتورة أو التحصيل ليس بديلًا آليًا عن اختبار القيد."
        ]
      },
      {
        "heading": "المثال الرقمي: تعديل أعمال محطة ضخ يقلل الإيراد التراكمي",
        "paragraphs": [
          "لنفترض أن مقاولًا اتفق مع العميل على تحديث محطة ضخ قائمة مقابل 3,000,000 ريال، بتكلفة تقديرية 2,400,000 ريال. يوجد التزام أداء واحد مدمج، ويتحكم العميل في الأصل أثناء تحسينه؛ لذلك يثبت المقاول الإيراد على مدى الزمن. طريقة التكلفة إلى التكلفة تعبر بأمانة عن الأداء، ولا تشمل التكاليف هدرًا غير طبيعي أو مواد غير مركبة تتطلب معالجة خاصة. تجاهل الضريبة وخسائر الائتمان والتمويل في هذا المثال.",
          "قبل التعديل، بلغت التكلفة المنجزة 960,000 ريال. التقدم = 960,000 ÷ 2,400,000 = 40%؛ الإيراد التراكمي المثبت = 3,000,000 × 40% = 1,200,000 ريال. وللتوضيح، بلغت الذمم الناشئة عن المقابل غير المشروط 900,000 ريال قبل أي تحصيل، وأصل العقد 300,000 ريال.",
          "وافق العميل على تعديل ملزم لتصميم الشبكة وتغيير تجهيزاتها، بقيمة إضافية ثابتة 750,000 ريال وزيادة تكلفة الإتمام المتوقعة 800,000 ريال. لا ينتج التعديل خدمة متميزة؛ يتكامل مع الالتزام الجاري نفسه. لا يوجد عمل إضافي نفذ في لحظة الاعتماد، ولذلك تبقى التكلفة الفعلية 960,000 ريال."
        ]
      },
      {
        "heading": "الحل: التعديل التراكمي في تاريخ الموافقة",
        "paragraphs": [
          "1. سعر المعاملة المحدّث = 3,000,000 + 750,000 = 3,750,000 ريال.",
          "2. التكلفة الإجمالية المتوقعة الجديدة = 2,400,000 + 800,000 = 3,200,000 ريال. نسبة التقدم المحدّثة = 960,000 ÷ 3,200,000 = 30%.",
          "3. الإيراد التراكمي الصحيح بعد التعديل = 3,750,000 × 30% = 1,125,000 ريال. الفرق عن الإيراد المثبت قبل التعديل = 1,125,000 − 1,200,000 = نقص 75,000 ريال.",
          "4. بما أن أصل العقد القائم في المثال يكفي للحسم والذمم غير المشروطة لم تتغير: من حـ/ الإيراد 75,000 ريال، إلى حـ/ أصل العقد 75,000 ريال. يصبح رصيد أصل العقد 225,000 ريال. وتؤيد التسوية: 1,125,000 = 900,000 ذمم + 225,000 أصل عقد. لا يوجد تحصيل ولا فاتورة ضريبية جديدة مفترضة في هذه اللحظة.",
          "مجمل الربح التراكمي قبل التعديل 240,000 ريال (1,200,000 − 960,000)، وبعده 165,000 ريال (1,125,000 − 960,000). هامش الربح الكلي المتوقع للمشروع قبل التعديل كان 600,000 ريال (20%)، وبعده 550,000 ريال (14.67% تقريبًا). ارتفاع قيمة العقد لم يمنع انخفاض النتيجة بسبب تغير التكاليف والتقدم. التعديل ليس بالضرورة خطأ فترة سابقة؛ فهو يعكس حقًا جديدًا معتمدًا في التاريخ الحالي."
        ]
      },
      {
        "heading": "ماذا نفعل مع مطالبة التأخير في المشروع نفسه؟",
        "paragraphs": [
          "قدّم المقاول مطالبة قدرها 300,000 ريال بموجب بند موجود في العقد الأصلي لتعويضه عن تأخير تسبب فيه العميل. لا تغير المطالبة نطاق الأداء. عند إقفال تاريخ تعديل العقد أعلاه، قدر المقاول المبلغ الأكثر احتمالًا بـ220,000 ريال استنادًا إلى وقائع الحالة. لكن العميل نازع المسؤولية، ولم تتوافر أدلة تكفي لتوقع عدم حدوث عكس جوهري لأي جزء؛ لذلك كان الجزء المسموح بإضافته إلى سعر المعاملة صفرًا في هذا المثال، رغم وجود تقدير.",
          "في الإقفال التالي أصبحت التكلفة المنجزة التراكمية 1,600,000 ريال، ولم يتغير تقدير إجمالي التكلفة البالغ 3,200,000 ريال. اتفق الطرفان على حد أدنى نافذ للمقابل الإضافي قدره 150,000 ريال، يستند إلى مراسلات ونهائية عدم الرجوع في هذا الجزء، في حين ظل الباقي محل نزاع ولم يستوفِ اختبار القيد. تفترض الحالة أن الـ150,000 تخص الالتزام المدمج الواحد ولا توجد مبالغ أخرى واجبة الدفع بعد.",
          "1. التقدم = 1,600,000 ÷ 3,200,000 = 50%، وسعر المعاملة = 3,750,000 + 150,000 = 3,900,000 ريال.",
          "2. الإيراد التراكمي الجديد = 3,900,000 × 50% = 1,950,000 ريال. إيراد الفترة = 1,950,000 − 1,125,000 = 825,000 ريال، يتكون من 750,000 تقدمًا إضافيًا محسوبًا بالسعر السابق و75,000 أثر إدراج الجزء المسموح من المطالبة (150,000 × 50%).",
          "3. بافتراض أن الحق في مقابل الأداء المنجز إضافيًا ما زال مشروطًا بأداء لاحق، ولا توجد فواتير أو تحصيلات جديدة، يكون القيد: من حـ/ أصل العقد 825,000 ريال، إلى حـ/ الإيراد 825,000 ريال؛ ومن حـ/ تكلفة الإيراد 640,000 ريال، إلى حـ/ الموردين أو البنك 640,000 ريال، بحسب التسوية الفعلية.",
          "4. تحقق من التسوية: أصل العقد = 225,000 + 825,000 = 1,050,000 ريال، والذمم غير المشروطة 900,000 ريال؛ مجموعهما 1,950,000 ريال. مجمل الربح التراكمي = 1,950,000 − 1,600,000 = 350,000 ريال. ليس معنى إدراج 150,000 في سعر المعاملة إثباته كله فورًا؛ هنا يوجد التزام واحد تحقّق بنسبة 50%. إذا اختلفت الوقائع ووجدت التزامات متميزة تستوفي شروط تخصيص العوض المتغير، راجع الفقرات 84–86 و87–90."
        ]
      },
      {
        "heading": "أخطاء شائعة وكيفية توثيق الملف",
        "paragraphs": [
          "1. لا تعترف بقيمة المطالبة الإجمالية لمجرد إرسال خطاب المطالبة. احتفظ بالمبلغ المطلوب والتقدير المحاسبي والجزء الذي اجتاز القيد في أعمدة مستقلة، مع تاريخ التحقق.",
          "2. لا تخلط اعتماد النطاق مع الاتفاق على السعر، ولا تفرض التوقيع كشرط معياري إذا كان الاتفاق ملزمًا بطريقة أخرى. اطلب رأي المسؤول القانوني أو الاختصاصي عند تنازع قابلية النفاذ.",
          "3. عند تعديل التزام مدمج، حدث السعر وتكلفة الإتمام والتقدم معًا، وقارن الإيراد التراكمي الجديد بما سبق تسجيله بدل إضافة قيمة الأمر مباشرة. وإذا أسفر تغير التقديرات عن مؤشرات عقد مثقل بالتزامات، افحص IAS 37 بصورة منفصلة.",
          "4. لا تسجل المبلغ مرة ثانية كإيراد عند اعتماد المستخلص أو السداد بعد سبق إدراجه في الإيراد. افصل أيضًا خطر عدم استحقاق المطالبة أو تنازل السعر (IFRS 15) عن خطر عدم تحصيل حق قائم (IFRS 9).",
          "5. راجع الإفصاحات ذات الأهمية النسبية عن العوض المتغير والأحكام والتغيرات في قياس التقدم (IFRS 15: 123–126). الأسعار في مثالنا قبل ضريبة القيمة المضافة؛ راجع مع مختص اللوائح الضريبية السارية وتاريخ الاستحقاق والفواتير والإشعارات اللازمة إذا تغير المقابل."
        ]
      },
      {
        "heading": "الخلاصة العملية",
        "paragraphs": [
          "سجل أوامر التغيير والمطالبات وفق ثلاث قرارات موثقة: هل يوجد اتفاق أو حق نافذ؟ هل التعديل عقد منفصل أم تعديل مستقبلي أم تسوية تراكمية؟ وما قيمة العوض التي تجتاز قيد الإيراد؟ أعد القياس عند تغير الوقائع وراجع أثره على الإيراد والهامش. هذا المثال مصمم للتعلم ولا يغني عن دراسة العقد والبيئة القانونية أو استشارة محاسبية وضريبية مهنية عند الحاجة."
        ]
      }
    ],
    "content_en": [
      {
        "heading": "A change request does not always create additional revenue",
        "paragraphs": [
          "During a construction project, the customer requested integrated equipment and route changes. The modification became binding, but the financial team discovered that cumulative revenue had decreased even as the contract price rose. At the same time, a claim for delayed site access had not been fully accepted. Treating these events alike risks overstating profit or overlooking remaining contractual obligations.",
          "This article focuses on change orders, contract modifications and uncertain claims, rather than the calculation of percentage completion itself. References were reviewed on 23 December 2026. IFRS 15 is mandatory internationally for annual periods beginning on or after 1 January 2018, with early application permitted; SOCPA endorsed it in its fourth-stage document of 19 September 2016. The cases apply full IFRS, not the IFRS for SMEs Standard."
        ]
      },
      {
        "heading": "Decision gate one: have new enforceable rights and obligations arisen?",
        "paragraphs": [
          "Under IFRS 15 paragraphs 18–19, a modification may change scope, price or both. The question is whether agreement creates enforceable rights or obligations, considering the contract and legal environment. A signed document is not the only possibility: oral agreement or established business practice may suffice if binding in the circumstances.",
          "1. If negotiation is ongoing and no binding change has been approved, continue accounting for the existing contract. A contractor's quotation or negotiation record does not itself create revenue.",
          "2. If scope is approved and the parties are bound but price remains unsettled, an approved modification may exist nonetheless. Estimate the price change applying the variable consideration constraint in IFRS 15: 50–59.",
          "3. If a claim arises under an original clause, such as extra consideration for delayed site access, it may be an update to variable consideration rather than a scope modification. Assess the basis of the right; not every claim against a customer is IFRS 15 revenue."
        ]
      },
      {
        "heading": "Decision gate two: choose the modification accounting",
        "paragraphs": [
          "**Separate contract (IFRS 15: 20):** where the modification adds distinct goods or services and its price reflects their stand-alone selling prices, including appropriate adjustments for contract circumstances, account for it separately. Example: independent post-handover calibration, available from other providers, added at stand-alone selling price of SAR 80,000. Existing revenue is unchanged; recognise calibration revenue when that service is performed.",
          "**Prospective treatment (IFRS 15: 21(a)):** if remaining goods or services are distinct from those transferred but the separate-contract conditions fail, treat the old contract as terminated and a new contract created. Suppose a maintenance contract consists of five distinct visits, each allocated 10,000. Two are complete; one further visit is added for 6,000, which does not reflect its stand-alone selling price. The remaining four visits have equal stand-alone selling prices. Allocate remaining consideration of 30,000 plus 6,000 = 36,000, or 9,000 per future visit. Revenue of 20,000 already recognised is unchanged.",
          "**Immediate cumulative catch-up (IFRS 15: 21(b)):** if additional work is not distinct from work already transferred but forms part of the single partially satisfied obligation, update the transaction price and measure of progress, recognising the revenue difference at the modification date. This is the main worked example below.",
          "A modification may combine distinct and non-distinct items. Account for unsatisfied and partially satisfied obligations consistently with paragraph 21(c). Do not select a treatment to meet a desired margin."
        ]
      },
      {
        "heading": "Decision gate three: how much of the claim belongs in revenue?",
        "paragraphs": [
          "Variable consideration may include bonuses, penalties, discounts and uncertain claims depending on the arrangement. Paragraphs 53–54 distinguish a probability-weighted expected value from a most likely amount approach; use whichever better predicts entitlement. A claim with limited possible outcomes may suit the latter.",
          "An estimate is not automatically recognised. Paragraphs 56–57 constrain inclusion to the extent that a major downward adjustment of cumulative revenue is highly unlikely when uncertainty resolves. There is no universal numerical percentage suitable for every claim.",
          "Ask whether there is approved correspondence or an enforceable minimum; whether the customer contests liability or amount; whether third parties determine the outcome; and how large a potential revenue reversal could be. Consider experience with comparable claims. Reassess the estimate and constraint at each reporting date (IFRS 15: 59). A claim without enforceable support is not an established right, and waiting for an invoice or payment is not a substitute for assessing the constraint."
        ]
      },
      {
        "heading": "Worked example: a pumping station modification reduces cumulative revenue",
        "paragraphs": [
          "A contractor undertakes an integrated upgrade of an existing pumping station for SAR 3,000,000, initially expected to cost 2,400,000. The customer controls the asset as it is enhanced, so the single obligation is satisfied over time. Cost-to-cost faithfully depicts progress; there is no abnormal waste or uninstalled material requiring separate treatment. The example excludes VAT, credit losses and financing.",
          "Before modification, performance costs are 960,000. Progress = 960,000 ÷ 2,400,000 = 40%; cumulative revenue previously recognised = 3,000,000 × 40% = 1,200,000. For illustration, unconditional receivables stand at 900,000 with no collections, and the contract asset at 300,000.",
          "The customer approves a binding design modification for additional fixed consideration of 750,000 and an increase in expected completion costs of 800,000. It does not create a distinct service; it integrates into the existing single obligation. No additional work occurs at approval, so costs incurred remain 960,000."
        ]
      },
      {
        "heading": "Solution: the cumulative catch-up at approval",
        "paragraphs": [
          "1. Updated transaction price = 3,000,000 + 750,000 = 3,750,000.",
          "2. Updated estimated total cost = 2,400,000 + 800,000 = 3,200,000. Revised progress = 960,000 ÷ 3,200,000 = 30%.",
          "3. Corrected cumulative revenue after modification = 3,750,000 × 30% = 1,125,000. Difference from earlier recognised revenue = 1,125,000 − 1,200,000 = decrease of 75,000.",
          "4. Since the existing contract asset can absorb the reduction and unconditional receivables are unchanged: Dr Revenue 75,000; Cr Contract asset 75,000. Contract asset becomes 225,000. Reconciliation: 1,125,000 = receivables 900,000 + contract asset 225,000. No cash receipt or new tax invoice is assumed at that moment.",
          "Cumulative gross profit falls from 240,000 (1,200,000 − 960,000) to 165,000 (1,125,000 − 960,000). Expected total project profit falls from 600,000 (20%) to 550,000 (approximately 14.67%). A higher contract price does not prevent lower results because cost estimates and progress have changed. This does not necessarily represent a prior-period error; a newly approved obligation is reflected at the current date."
        ]
      },
      {
        "heading": "What happens to the delay claim on the same project?",
        "paragraphs": [
          "The contractor submits a claim of 300,000 under an original clause compensating client-caused delay. It does not change performance scope. At the modification reporting date above, management's most likely estimate is 220,000 based on case evidence, but the client contests liability and there is insufficient support to conclude that any portion would avoid a significant revenue reversal. In this case the constrained amount included in the transaction price is zero despite the estimate.",
          "At the next reporting date, cumulative performance costs reach 1,600,000; total expected cost remains 3,200,000. The parties agree an enforceable minimum additional amount of 150,000, supported by correspondence and final agreement for that portion; the rest remains disputed and fails the constraint. The 150,000 relates to the single integrated obligation, with no other amounts becoming payable yet in this case.",
          "1. Progress = 1,600,000 ÷ 3,200,000 = 50%. Transaction price = 3,750,000 + 150,000 = 3,900,000.",
          "2. New cumulative revenue = 3,900,000 × 50% = 1,950,000. Current-period revenue = 1,950,000 − 1,125,000 = 825,000. This comprises 750,000 of additional performance at the previous transaction price and 75,000 of revenue arising from the included claim (150,000 × 50%).",
          "3. Assuming additional performance remains conditional on further work and there are no new invoices or receipts: Dr Contract asset 825,000; Cr Revenue 825,000. Dr Cost of revenue 640,000; Cr Trade payables or Bank 640,000 depending on actual settlement.",
          "4. Reconciliation: contract asset = 225,000 + 825,000 = 1,050,000, with unconditional receivables 900,000; total equals 1,950,000. Cumulative gross profit = 1,950,000 − 1,600,000 = 350,000. Inclusion of 150,000 in the transaction price does not mean immediate recognition of all 150,000; the single obligation is 50% complete. For distinct obligations with specific allocation criteria, assess paragraphs 84–86 and 87–90."
        ]
      },
      {
        "heading": "Common errors and the documentation checklist",
        "paragraphs": [
          "1. Do not recognise the gross submitted claim simply because a letter is issued. Keep separate, dated columns for amount claimed, accounting estimate and amount meeting the constraint.",
          "2. Distinguish scope approval from price settlement; do not assume a signature is mandated by the standard when another form of agreement is binding. Seek specialist input where enforceability is disputed.",
          "3. When modifying an integrated obligation, update price, cost to complete and progress together and compare revised cumulative revenue with the amount already booked rather than simply adding the order value. If revised estimates indicate an onerous contract, assess IAS 37 separately.",
          "4. Do not recognise the same revenue again at certification or collection. Distinguish uncertain entitlement or price concessions (IFRS 15) from credit losses on established rights (IFRS 9).",
          "5. Review material disclosures of variable consideration, judgments and progress measures (IFRS 15: 123–126). The case excludes VAT. Consult current tax rules, applicable tax points, invoices and credit/debit notes where consideration changes."
        ]
      },
      {
        "heading": "Practical takeaway",
        "paragraphs": [
          "Document three decisions for change orders and claims: whether an enforceable agreement or right exists, which modification treatment applies, and what consideration meets the constraint. Reassess on changing facts and review both revenue and margin. The example is hypothetical and educational, not a substitute for reviewing the contract, legal environment or obtaining professional accounting and tax advice as needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "هل يجب اعتماد سعر أمر التغيير نهائيًا قبل محاسبته؟",
        "a": "ليس دائمًا؛ إذا كان نطاق التعديل المعتمد نافذًا ولكن السعر لم يُحسم، يقدر المقابل وفق IFRS 15: 19 مع تطبيق قيد العوض المتغير."
      },
      {
        "q": "هل كل أمر تغيير يعامل كعقد منفصل؟",
        "a": "لا؛ يجب أن تكون الإضافات متميزة وأن تعكس زيادة المقابل أسعار البيع المستقلة مع التعديلات المناسبة. وإلا افحص مسارات الفقرة 21."
      },
      {
        "q": "هل يكفي أن تكون مطالبة المقاول محتملة لإدراجها في سعر المعاملة؟",
        "a": "لا؛ يجب تقدير حق المقابل ثم تطبيق قيد يمنع إدراج مبلغ معرض لعكس جوهري للإيراد عند زوال عدم التأكد، وإعادة التقدير كل فترة."
      },
      {
        "q": "لماذا قد ينخفض الإيراد عند اعتماد أمر تغيير يزيد السعر؟",
        "a": "إذا كان التعديل جزءًا من الالتزام المدمج الجاري، فقد ترتفع التكلفة المتوقعة بدرجة تخفض التقدم والإيراد التراكمي، فيثبت الفرق فورًا في تاريخ التعديل."
      }
    ],
    "faq_en": [
      {
        "q": "Must a change order's price be finally agreed before accounting for it?",
        "a": "Not always. If the approved scope is enforceable but price remains unsettled, estimate the consideration under IFRS 15: 19 and apply the variable consideration constraint."
      },
      {
        "q": "Is every change order a separate contract?",
        "a": "No. Additions must be distinct and the price increase reflect their stand-alone selling prices with appropriate adjustments; otherwise assess the paragraph 21 treatments."
      },
      {
        "q": "Is a probable contractor claim sufficient for inclusion in the transaction price?",
        "a": "No. Estimate entitlement, apply the constraint against significant revenue reversal on resolution, and reassess at each reporting date."
      },
      {
        "q": "Why can revenue decrease when an approved modification increases price?",
        "a": "When it forms part of a single integrated obligation, expected costs may rise enough to reduce progress and cumulative revenue. Recognise the resulting catch-up immediately at the modification date."
      }
    ],
    "references": [
      {
        "label": "IFRS Foundation — IFRS 15 (المعيار، تاريخ السريان والفقرات 18–21 و50–59 و84–90)",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/"
      },
      {
        "label": "IFRS Foundation — مراجعة تطبيق IFRS 15، تقرير النتائج الصادر في سبتمبر 2024، ولا سيما العوض المتغير وتقديره",
        "url": "https://www.ifrs.org/content/dam/ifrs/project/pir-ifrs-15/pir-ifrs15-feedbackstatement-portrait-sept2024.pdf"
      },
      {
        "label": "IASB — ورقة مراجعة تحديد سعر المعاملة، مارس 2024، ص 16 وما بعدها (شرح لا يحل محل نص المعيار)",
        "url": "https://www.ifrs.org/content/dam/ifrs/meetings/2024/march/iasb/ap6a-ifrs15-pir-transaction-price.pdf"
      },
      {
        "label": "IFRS Interpretations Committee — قرار أجندة الاعتراف بالإيراد والحق القابل للنفاذ، مارس 2018",
        "url": "https://www.ifrs.org/news-and-events/updates/ifric/2018/ifric-update-march-2018/"
      },
      {
        "label": "IFRS Foundation — IFRS 9 Financial Instruments",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments/"
      },
      {
        "label": "IFRS Foundation — IAS 37 Provisions, Contingent Liabilities and Contingent Assets",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-37-provisions-contingent-liabilities-and-contingent-assets/"
      },
      {
        "label": "SOCPA — وثيقة اعتماد المعايير الدولية للتطبيق في المملكة، المرحلة الرابعة، 19 سبتمبر 2016، ص 6",
        "url": "https://socpa.org.sa/SOCPA/files/3d/3d34a947-ca98-40f2-a48f-6d013140740a.pdf#page=6"
      }
    ],
    "related_links": [
      {
        "label": "اقرأ أيضًا على الموقع: محاسبة المقاولات ونسبة الإنجاز",
        "url": "https://ahmedelmadni.com/knowledge/financial-accounting/construction-accounting-percentage-of-completion",
        "slug": "construction-accounting-percentage-of-completion"
      },
      {
        "label": "اقرأ أيضًا على الموقع: إدارة التدفقات النقدية للمنشآت الصغيرة",
        "url": "https://ahmedelmadni.com/knowledge/financial-accounting/cash-flow-management-small-businesses",
        "slug": "cash-flow-management-small-businesses"
      },
      {
        "label": "اقرأ أيضًا على الموقع: إقفال السنة المالية: قائمة مراجعة",
        "url": "https://ahmedelmadni.com/knowledge/financial-statements/year-end-closing-checklist",
        "slug": "year-end-closing-checklist"
      }
    ]
  },
  {
    "slug": "ias16-equipment-major-inspection-component-replacement",
    "category_slug": "ifrs",
    "title_ar": "صيانة المعدات الثقيلة أم رسملتها؟ الإحلال والفحص الرئيسي وفق IAS 16",
    "title_en": "Heavy equipment: expense or capitalise? Component replacement and major inspections under IAS 16",
    "excerpt_ar": "دليل عملي لمحاسب المقاولات يوضح متى تُحمّل صيانة المعدات على المصروفات ومتى تُرسمل، وكيف يُستبعد المحرك والفحص السابق ويُحسب الإهلاك الجديد، بمثال وقيود محاسبية متوازنة.",
    "excerpt_en": "A practical guide for construction accountants on expensing maintenance, capitalising qualifying replacements and inspections, removing old components and recalculating depreciation with a reconciled worked example.",
    "content_ar": [
      {
        "heading": "المشكلة التي تظهر في حسابات المعدات",
        "paragraphs": [
          "عندما تتوقف حفارة في موقع العمل من أجل تغيير محركها وإجراء فحص شامل، قد تصل إلى المحاسب فاتورة واحدة تحمل وصف «صيانة معدات». ترحيل الفاتورة كاملة إلى مصروفات المشروع قد يبالغ في تكلفة الفترة، بينما رسملتها بالكامل قد تضخم قيمة الأصول. الحل هو تحليل الأعمال المنفذة، لا الاكتفاء بوصف الفاتورة أو قيمتها.",
          "نتناول هنا معدات تملكها منشأة مقاولات تطبق المعايير الدولية الكاملة للتقرير المالي، وتستخدم نموذج التكلفة. ونفترض أن المعدة مخصصة للتشغيل وليست بضاعة معدة للبيع. المعلومات المعيارية روجعت في 23 ديسمبر 2026؛ فالمعيار المنقح IAS 16 سارٍ دولياً للفترات السنوية التي تبدأ في 1 يناير 2005 أو بعده وفق الفقرة 81، وقواعد الإحلال والفحص ليست تغييراً جديداً خاصاً بعام 2027."
        ]
      },
      {
        "heading": "خريطة قرار: ثلاثة أنواع من الأعمال لا تحمل المعالجة نفسها",
        "paragraphs": [
          "1. **صيانة دورية:** زيوت ومرشحات وتشحيم وإصلاحات اعتيادية تعيد المعدة إلى حالتها التشغيلية المعتادة. تُعالج تكاليف الصيانة اليومية عند تكبدها ولا تضاف إلى تكلفة المعدة؛ انظر IAS 16:12.",
          "2. **استبدال مكون:** تركيب محرك أو مجموعة تشغيل مهمة تحل محل مكون سابق. تُرسمل تكلفة المكون الجديد إذا استوفت معيار الإثبات: وجود منافع اقتصادية مستقبلية مرجحة وإمكان قياس التكلفة بموثوقية. ثم يُلغى إثبات القيمة الدفترية للمكون القديم؛ انظر IAS 16:7 و13 و70.",
          "3. **فحص رئيسي:** فحص شامل يمثل شرطاً لاستمرار تشغيل المعدة في الدورة التالية، حتى لو لم ينتج عنه تغيير أي جزء مادي. إذا استوفى شروط الإثبات، يُعامل كعنصر من تكلفة الأصل، مع إلغاء إثبات المتبقي من تكلفة الفحص السابق؛ انظر IAS 16:14.",
          "ليس من الضروري أن يزيد المحرك البديل الطاقة الإنتاجية حتى يُرسمل. لكن لا تكفي القيمة المرتفعة أو تكرار العمل على فترات طويلة وحدهما؛ يجب إثبات طبيعة العمل وشروط الاعتراف. افصل كذلك الأعمال المؤهلة للرسملة عن الخدمة الروتينية داخل أمر العمل الواحد."
        ]
      },
      {
        "heading": "كيف تُبنى بطاقة الأصل من اليوم الأول؟",
        "paragraphs": [
          "تتطلب الفقرات 43–47 من IAS 16 إهلاك الأجزاء المهمة من تكلفة الأصل بصورة منفصلة. ويمكن جمع المكونات المهمة التي لها العمر الإنتاجي وطريقة الإهلاك نفسيهما. عملياً، يحتفظ سجل الأصول ببطاقة رئيسية للمعدة وبسجلات مكونات مرتبطة بها، تشمل المحرك ومكون الفحص الرئيسي وغيرهما بحسب الأهمية النسبية.",
          "يمكن استخدام تفاصيل فاتورة المورد أو تقديرات هندسية مدعومة لتوزيع تكلفة الاقتناء بين الأجزاء. لا تُضف تقدير الفحص الأول على إجمالي السعر مرة ثانية إذا كان مشمولاً في السعر؛ الهدف توزيع تكلفة واحدة ومنع التكرار. ويبدأ الإهلاك عندما تصبح المعدة أو المكون جاهزاً للاستخدام، ويُراجع العمر الإنتاجي والقيمة المتبقية وطريقة الإهلاك في نهاية كل سنة على الأقل (IAS 16:51 و55 و61)."
        ]
      },
      {
        "heading": "مثال عملي — تكلفة حفارة ومكوناتها",
        "paragraphs": [
          "اقتنت شركة افتراضية حفارة وأصبحت جاهزة للاستخدام في 1 يناير 2023 بتكلفة إجمالية 1,200,000 ريال. وقدرت الشركة بحسب بيانات فنية أن الهيكل وباقي الأجزاء مخصص لها 780,000 ريال بعمر 10 سنوات، والمحرك 300,000 ريال بعمر 5 سنوات، والفحص الرئيس الأول المشمول في سعر الاقتناء 120,000 ريال حتى الفحص التالي بعد 4 سنوات.",
          "يفترض المثال طريقة القسط الثابت وقيمة متبقية صفراً لكل مكون، وعدم وجود خسائر هبوط أو إيراد من بيع الأجزاء المستبعدة. جميع المبالغ بالريال، ولا تشمل ضريبة قيمة مضافة قابلة للاسترداد. ولتبسيط القيود نفترض أن الإهلاك والصيانة مصروفان في الفترة وليسا جزءاً من تكلفة أصل آخر وفق معيار آخر.",
          "قيد الاقتناء: من حـ/ معدات – الهيكل 780,000؛ ومن حـ/ معدات – المحرك 300,000؛ ومن حـ/ معدات – الفحص الرئيس 120,000؛ إلى حـ/ النقدية أو الموردين 1,200,000.",
          "الإهلاك السنوي حتى نهاية 2025: الهيكل 780,000 ÷ 10 = 78,000؛ المحرك 300,000 ÷ 5 = 60,000؛ الفحص 120,000 ÷ 4 = 30,000؛ الإجمالي 168,000 ريال. والقيد السنوي: من حـ/ مصروف الإهلاك 168,000 إلى حـ/ مجمع إهلاك المعدات 168,000 موزعاً بحسب المكونات.",
          "بعد ثلاث سنوات، يبلغ مجمع الإهلاك 504,000 ريال. القيمة الدفترية في 31 ديسمبر 2025 = 1,200,000 − 504,000 = 696,000 ريال، موزعة إلى 546,000 للهيكل و120,000 للمحرك و30,000 للفحص السابق."
        ]
      },
      {
        "heading": "الإحلال المبكر في 2026: لا تحتفظ بمحركين في السجل",
        "paragraphs": [
          "في 1 يناير 2026 استُبدل المحرك بسبب عطل، وأُنجز فحص رئيسي مبكر قبل الموعد المخطط. أصبح المحرك الجديد والفحص الجديد جاهزين في التاريخ نفسه. بلغت تكلفة المحرك 330,000 ريال (عمر 5 سنوات)، والفحص 132,000 ريال (حتى الفحص التالي بعد 4 سنوات)، والصيانة الروتينية المصاحبة 18,000 ريال. يفترض أن العملين الأولين استوفيا شروط الإثبات وأن العمر المتبقي للهيكل لم يتغير.",
          "1. **رسملة الجديد:** من حـ/ معدات – المحرك الجديد 330,000؛ ومن حـ/ معدات – الفحص الجديد 132,000؛ إلى حـ/ الموردين 462,000.",
          "2. **إلغاء إثبات المحرك القديم:** من حـ/ مجمع إهلاك المحرك 180,000؛ ومن حـ/ خسارة استبعاد مكون 120,000؛ إلى حـ/ معدات – المحرك القديم 300,000.",
          "3. **إلغاء إثبات الفحص السابق:** من حـ/ مجمع إهلاك الفحص 90,000؛ ومن حـ/ خسارة استبعاد مكون 30,000؛ إلى حـ/ معدات – الفحص السابق 120,000.",
          "4. **الصيانة الدورية:** من حـ/ مصروف صيانة المعدات 18,000؛ إلى حـ/ الموردين 18,000. وعند سداد الفاتورة بالكامل: من حـ/ الموردين 480,000؛ إلى حـ/ النقدية 480,000.",
          "النتيجة فور إتمام العملية: خسارة استبعاد 150,000 ريال، وتكلفة مرسملة جديدة 462,000 ريال، ومصروف صيانة 18,000 ريال. صافي القيمة الدفترية للمعدة = 696,000 − 150,000 + 462,000 = 1,008,000 ريال. لا تضاف خسارة الاستبعاد إلى المحرك الجديد؛ تُعالج في الربح أو الخسارة وفق IAS 16:68 و71."
        ]
      },
      {
        "heading": "إهلاك 2026 والتحقق من الحسابات",
        "paragraphs": [
          "بقي للهيكل 7 سنوات بقيمة دفترية 546,000؛ إهلاكه 546,000 ÷ 7 = 78,000. المحرك الجديد 330,000 ÷ 5 = 66,000، والفحص الجديد 132,000 ÷ 4 = 33,000. بما أن المكونات الجديدة كانت جاهزة من أول السنة، فإن إهلاك 2026 يساوي 177,000 ريال.",
          "قيد الإهلاك في 2026: من حـ/ مصروف الإهلاك 177,000؛ إلى حـ/ مجمع إهلاك الهيكل 78,000، ومجمع إهلاك المحرك الجديد 66,000، ومجمع إهلاك الفحص الجديد 33,000.",
          "اختبار التسوية في 31 ديسمبر 2026: صافي الأصل = 1,008,000 − 177,000 = 831,000 ريال. وبطريقة مستقلة، إجمالي التكلفة = 1,200,000 − 420,000 + 462,000 = 1,242,000؛ مجمع الإهلاك = 504,000 − 270,000 + 177,000 = 411,000؛ الفرق = 831,000 ريال. إجمالي مصروفات 2026 المتعلقة بهذه المعدة في المثال = 150,000 + 18,000 + 177,000 = 345,000 ريال، قبل الضرائب.",
          "في التطبيق الواقعي، راجع تواريخ الجاهزية الفعلية: قد يختلف الإهلاك إذا جرى الإحلال خلال السنة. كما أن توقف المعدات مؤقتاً لا يوقف إهلاك القسط الثابت تلقائياً؛ وقد يكون الإهلاك صفراً في فترة عدم الإنتاج إذا كانت طريقة الاستخدام مناسبة (IAS 16:55)."
        ]
      },
      {
        "heading": "أخطاء شائعة وحالات تحتاج حكماً مهنياً",
        "paragraphs": [
          "• رسملة كل فاتورة صيانة كبيرة رغم أنها تتضمن أعمالاً يومية، أو رفض رسملة الفحص الرئيسي لمجرد عدم استبدال قطعة مادية.",
          "• إضافة المحرك الجديد مع استمرار إهلاك المحرك القديم؛ عند إحلال جزء يجب استبعاد قيمته الدفترية حتى لو لم يكن مسجلاً كمكون منفصل. إذا تعذر تحديدها عملياً، تسمح IAS 16:70 باستخدام تكلفة البديل كمؤشر لتقدير تكلفة الجزء القديم عند اقتنائه، ثم حساب إهلاكه المتراكم. لا تعتبر تكلفة البديل الحالية بذاتها القيمة الدفترية القديمة. وللفحص السابق توجد إرشادات مماثلة في الفقرة 14.",
          "• الاعتقاد بأن الإحلال يعيد العمر الإنتاجي لكل المعدة إلى نقطة الصفر؛ تتم مراجعة التقديرات الفنية والمحاسبية بحسب الحقائق، ولا يُمدد عمر الهيكل تلقائياً. إذا كشف العطل عن مؤشر هبوط، يُنظر كذلك في IAS 36، خارج حسابات المثال المبسطة.",
          "• خلط تكلفة الأصل مع الضريبة. الضريبة القابلة للاسترداد لا تدخل في تكلفة الأصل، أما الضرائب غير القابلة للاسترداد المرتبطة بتكلفة اقتناء مؤهلة فتدخل فيها وفق IAS 16:16. استحقاق استرداد ضريبة المدخلات في السعودية والتعامل الزكوي والضريبي والإهلاك لأغراضهما تُحدد بصورة منفصلة حسب القواعد السارية للمنشأة، وليس بهذا المثال."
        ]
      },
      {
        "heading": "التوصيات العملية لمحاسب المقاولات",
        "paragraphs": [
          "1. اطلب من مهندس المعدات تقريراً يحدد الجزء المستبدل، وأسباب الإحلال، ونطاق الفحص، وتاريخ الجاهزية، والعمر المتوقع لكل مكون.",
          "2. افصل بنود الصيانة اليومية عن الإحلال في أمر الشراء وفاتورة المورد. وثّق أساس توزيع البنود المشتركة إن وجدت.",
          "3. طابق المكونات السابقة مع سجل الأصول، وافصل تكلفتها التاريخية ومجمع إهلاكها والقيمة الدفترية المتبقية قبل إلغاء إثباتها.",
          "4. أنشئ بطاقات المكونات الجديدة بأرقام مرتبطة بالمعدة، وراجع أعمارها والقيم المتبقية وطريقة الإهلاك، ثم طابق حركة الأصول ومجمعاتها مع الأستاذ العام في الإقفال. راجع أيضاً الإفصاحات المطلوبة في IAS 16:73 بحسب فئة الأصل.",
          "5. تحقق من إطار التقرير المالي المطبق على المنشأة؛ في السعودية يرجع من يطبق المعايير الدولية الكاملة إلى المعايير المعتمدة من الهيئة السعودية للمراجعين والمحاسبين (SOCPA) وأي متطلبات محلية سارية. وقد تكون بعض المنشآت على معيار المنشآت الصغيرة ومتوسطة الحجم بدلاً من IAS 16."
        ]
      },
      {
        "heading": "الخلاصة",
        "paragraphs": [
          "القرار المحاسبي الصحيح يبدأ بتحديد طبيعة العمل. الصيانة المعتادة مصروف، أما الإحلال والفحص الرئيسي فيُرسملان عند استيفاء شروط الإثبات ويُستبعد المقابل القديم من السجل. بذلك يعكس الإهلاك الاستهلاك المتوقع لكل مكون دون مضاعفة الأصول أو تحميل الفترة بتكلفة لا تخصها وحدها.",
          "المثال تعليمي بأرقام افتراضية، وليس رأياً مهنياً ملزماً أو إرشاداً ضريبياً. افحص مستندات المنشأة والسياسات والتقديرات والمعايير المعتمدة محلياً عند التطبيق."
        ]
      }
    ],
    "content_en": [
      {
        "heading": "The issue in equipment accounts",
        "paragraphs": [
          "When an excavator stops at a worksite for an engine replacement and a comprehensive inspection, the accountant may receive one invoice labelled equipment maintenance. Posting everything to project expenses may overstate the period’s costs, while capitalising the whole invoice may overstate assets. The solution is to analyse the work performed rather than relying on the invoice description or amount.",
          "This article considers equipment owned by a contractor applying full IFRS Accounting Standards and using the cost model. The machine is held for operation, not as inventory for sale. The guidance was checked on 23 December 2026. Revised IAS 16 has been internationally effective for annual periods beginning on or after 1 January 2005 (paragraph 81); the replacement and inspection principles are not a new rule for 2027."
        ]
      },
      {
        "heading": "Decision map: three kinds of work, three accounting treatments",
        "paragraphs": [
          "1. **Routine servicing:** oils, filters, lubrication and ordinary repairs that maintain normal working condition. Day-to-day servicing costs are recognised when incurred and not added to the equipment balance (IAS 16:12).",
          "2. **Component replacement:** installing an engine or significant operating assembly that replaces an existing component. Capitalise its cost if future economic benefits are probable and cost can be measured reliably. Derecognise the carrying amount of the old component (IAS 16:7, 13 and 70).",
          "3. **Major inspection:** a comprehensive inspection required for the equipment to operate in its next cycle, even if no physical part is replaced. If the recognition criteria are met, treat it as a component of asset cost and derecognise the remaining cost of the previous inspection (IAS 16:14).",
          "A replacement engine need not increase output capacity to qualify for capitalisation. However, a high price or a long interval between work orders is not enough: establish the nature of the work and recognition criteria. Separate eligible work from routine servicing on the same job order."
        ]
      },
      {
        "heading": "Building the asset record from day one",
        "paragraphs": [
          "IAS 16:43–47 requires separate depreciation of significant parts of an asset’s cost. Significant parts with the same useful lives and depreciation methods may be grouped. An asset register can use a main equipment card with linked component records for the engine, major inspection and other material parts.",
          "Supplier invoice details or supported engineering estimates can allocate acquisition cost between components. Do not add the first inspection estimate to the total purchase price again if it is already included; allocate a single total. Depreciation starts when the equipment or component is available for use. Review useful lives, residual values and depreciation methods at least at each financial year-end (IAS 16:51, 55 and 61)."
        ]
      },
      {
        "heading": "Worked example — excavator cost and components",
        "paragraphs": [
          "An imaginary company purchases an excavator available for use on 1 January 2023 for SAR 1,200,000. Technical information supports allocating SAR 780,000 to the chassis and remaining parts with a ten-year life; SAR 300,000 to the engine with a five-year life; and SAR 120,000 to the initial major inspection included in the purchase price, with the next inspection due after four years.",
          "Assume straight-line depreciation, zero residual values for all components, no impairment losses and no disposal proceeds. All amounts are in Saudi riyals and exclude recoverable VAT. For simplicity, depreciation and routine servicing are period expenses rather than part of another asset's cost under another standard.",
          "Acquisition entry: Dr PPE – chassis 780,000; Dr PPE – engine 300,000; Dr PPE – major inspection 120,000; Cr cash or suppliers 1,200,000.",
          "Annual depreciation through 2025: chassis 780,000 ÷ 10 = 78,000; engine 300,000 ÷ 5 = 60,000; inspection 120,000 ÷ 4 = 30,000; total 168,000. Annual entry: Dr depreciation expense 168,000; Cr accumulated depreciation – equipment 168,000 allocated to the components.",
          "After three years accumulated depreciation is 504,000. Carrying amount at 31 December 2025 = 1,200,000 − 504,000 = 696,000, comprising chassis 546,000, engine 120,000 and previous inspection 30,000."
        ]
      },
      {
        "heading": "Early replacement in 2026: do not retain two engines in the register",
        "paragraphs": [
          "On 1 January 2026 the engine fails and is replaced. A major inspection is performed ahead of schedule. The new engine and new inspection are both available for use on that date. The new engine costs 330,000 (five-year life), the major inspection 132,000 (next inspection after four years) and accompanying routine maintenance 18,000. The first two items meet the recognition criteria and the remaining chassis life is unchanged.",
          "1. **Capitalise the new components:** Dr PPE – new engine 330,000; Dr PPE – new inspection 132,000; Cr suppliers 462,000.",
          "2. **Derecognise the old engine:** Dr accumulated depreciation – engine 180,000; Dr component disposal loss 120,000; Cr PPE – old engine 300,000.",
          "3. **Derecognise the previous inspection:** Dr accumulated depreciation – inspection 90,000; Dr component disposal loss 30,000; Cr PPE – previous inspection 120,000.",
          "4. **Routine maintenance:** Dr equipment maintenance expense 18,000; Cr suppliers 18,000. On paying the whole invoice: Dr suppliers 480,000; Cr cash 480,000.",
          "Immediately after the work, the disposal loss is 150,000, new capitalised cost is 462,000 and maintenance expense is 18,000. Carrying amount = 696,000 − 150,000 + 462,000 = 1,008,000. Do not add the disposal loss to new engine cost; account for it in profit or loss (IAS 16:68, 71)."
        ]
      },
      {
        "heading": "2026 depreciation and arithmetic checks",
        "paragraphs": [
          "The chassis has seven years remaining and carrying amount 546,000; depreciation is 546,000 ÷ 7 = 78,000. New engine 330,000 ÷ 5 = 66,000; new inspection 132,000 ÷ 4 = 33,000. Since the components were ready at the start of the year, total 2026 depreciation is 177,000.",
          "2026 entry: Dr depreciation expense 177,000; Cr accumulated depreciation – chassis 78,000, accumulated depreciation – new engine 66,000, and accumulated depreciation – new inspection 33,000.",
          "Reconciliation at 31 December 2026: carrying amount = 1,008,000 − 177,000 = 831,000. Independently: gross cost = 1,200,000 − 420,000 + 462,000 = 1,242,000; accumulated depreciation = 504,000 − 270,000 + 177,000 = 411,000; difference = 831,000. Total 2026 expenses associated with the equipment in this example = 150,000 + 18,000 + 177,000 = 345,000, before taxes.",
          "For actual work, check the dates assets become available for use: depreciation may differ for a mid-year replacement. Temporary inactivity does not automatically stop straight-line depreciation; under an appropriate usage-based method the charge can be zero during a period with no production (IAS 16:55)."
        ]
      },
      {
        "heading": "Common errors and matters requiring judgement",
        "paragraphs": [
          "• Capitalising an entire large maintenance invoice that includes routine work, or refusing to capitalise a qualifying major inspection because no physical part was replaced.",
          "• Adding the new engine while continuing to depreciate the old one. Derecognise the old component even if it was not originally identified separately. Where practical determination of its carrying amount is not possible, IAS 16:70 permits the replacement cost as an indicator for estimating the old component’s acquisition cost, followed by an estimate of accumulated depreciation. The current replacement cost is not itself the old carrying amount. Paragraph 14 offers comparable inspection guidance.",
          "• Resetting the useful life of the whole machine when a component is replaced. Review technical and accounting estimates using actual facts; the chassis life is not automatically extended. If failure indicates impairment, consider IAS 36 separately from this simplified example.",
          "• Mixing asset cost with taxation. Recoverable VAT is excluded from asset cost, whereas non-refundable purchase taxes relating to qualifying acquisition cost are included under IAS 16:16. Eligibility for Saudi input VAT recovery, Zakat and tax treatment and depreciation for those purposes are determined separately under applicable rules, not by this example."
        ]
      },
      {
        "heading": "Practical recommendations for construction accountants",
        "paragraphs": [
          "1. Obtain an equipment engineer’s report identifying the replaced part, reason, scope of inspection, date available for use and expected component life.",
          "2. Separate routine maintenance from replacement in purchase orders and supplier invoices. Document any allocation of shared charges.",
          "3. Match old components to the asset register and identify original cost, accumulated depreciation and carrying amount before derecognition.",
          "4. Create new linked asset cards, review lives, residual values and depreciation methods, and reconcile gross cost and accumulated depreciation to the general ledger at close. Review disclosures by asset class under IAS 16:73.",
          "5. Confirm the entity's reporting framework. In Saudi Arabia, full-IFRS entities should consult the standards endorsed by the Saudi Organization for Chartered and Professional Accountants (SOCPA) and applicable local requirements. Some entities may apply the IFRS for SMEs Accounting Standard instead of IAS 16."
        ]
      },
      {
        "heading": "Conclusion",
        "paragraphs": [
          "The correct accounting decision begins with the nature of the work. Routine maintenance is expensed; qualifying replacement and major inspection costs are capitalised, and the previous corresponding components are removed. This reflects the consumption of each component without double-counting assets or assigning future-period costs entirely to the current period.",
          "The figures are illustrative and fictional, not binding professional or tax advice. Review the entity's documentation, policies, estimates and locally endorsed standards before applying the model."
        ]
      }
    ],
    "meta_title": "رسملة صيانة وإحلال المعدات الثقيلة وفق IAS 16 | أحمد المدني",
    "meta_description": "متى تُرسمل صيانة المعدات؟ مثال محاسبي متكامل للمحرك والفحص الرئيسي وفق IAS 16 مع قيود الاستبعاد والإهلاك والتسوية في شركات المقاولات.",
    "keywords": [
      "IAS 16",
      "رسملة الصيانة",
      "إحلال المعدات الثقيلة",
      "الفحص الرئيسي",
      "إهلاك المكونات",
      "استبعاد الأصول",
      "محاسبة المقاولات",
      "component replacement",
      "major inspection",
      "component depreciation"
    ],
    "reading_minutes": 8,
    "faq": [
      {
        "q": "هل يُرسمل المحرك البديل فقط إذا زاد إنتاج المعدة؟",
        "a": "لا؛ تُرسمل تكلفة الإحلال إذا تحققت شروط IAS 16:7 و13، ومنها المنافع الاقتصادية المستقبلية المرجحة والقياس الموثوق. ويُلغى إثبات الجزء المستبدل."
      },
      {
        "q": "هل يمكن رسملة الفحص الشامل دون تغيير قطع غيار؟",
        "a": "نعم إذا كان فحصاً رئيسياً من النوع الذي يمثل شرطاً لاستمرار التشغيل واستوفى شروط الاعتراف. ثم يُستبعد المتبقي من قيمة الفحص السابق وفق IAS 16:14."
      },
      {
        "q": "ماذا لو لم يسجل المحرك القديم منفصلاً؟",
        "a": "لا يعفي ذلك من إلغاء إثبات قيمته الدفترية. يجب تقديرها على أساس موثق، ويمكن استخدام تكلفة المكون البديل مؤشراً لتقدير التكلفة التاريخية عندما يتعذر تحديد القيمة الدفترية عملياً (IAS 16:70)."
      }
    ],
    "faq_en": [
      {
        "q": "Must a replacement engine increase production before its cost can be capitalised?",
        "a": "No. Capitalise the replacement if the criteria in IAS 16:7 and 13 are met, including probable future benefits and reliable measurement, and derecognise the part replaced."
      },
      {
        "q": "Can a comprehensive inspection be capitalised if no physical part is replaced?",
        "a": "Yes, if it is a major inspection required for continued operation and meets recognition criteria. Derecognise the remaining carrying amount of the previous inspection under IAS 16:14."
      },
      {
        "q": "What if the old engine was not separately recorded?",
        "a": "It still needs to be derecognised. Estimate its carrying amount on a supported basis; where determining it is impracticable, replacement cost may indicate the historical cost (IAS 16:70)."
      }
    ],
    "references": [
      {
        "label": "IFRS Foundation — IAS 16 Property, Plant and Equipment: نظرة عامة وتاريخ المعيار",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/"
      },
      {
        "label": "IFRS Foundation — IAS 16، النص الرسمي: الفقرات 7، 12–14، 16، 43–61، 67–73 و81",
        "url": "https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2022/issued/part-a/ias-16-property-plant-and-equipment.pdf?bypass=on#page=7"
      },
      {
        "label": "الهيئة السعودية للمراجعين والمحاسبين (SOCPA) — الترجمة العربية لمعيار IAS 16",
        "url": "https://socpa.org.sa/SOCPA/files/a3/a3877b93-a1da-415f-8f5d-926bd10c4628.pdf#page=3"
      },
      {
        "label": "IFRS Foundation — إطار تطبيق المعايير الدولية للتقرير المالي في السعودية",
        "url": "https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/saudi-arabia/"
      }
    ],
    "related_links": [
      {
        "label": "اقرأ أيضًا على الموقع: محاسبة المقاولات ونسبة الإنجاز",
        "url": "https://ahmedelmadni.com/knowledge/financial-accounting/construction-accounting-percentage-of-completion",
        "slug": "construction-accounting-percentage-of-completion"
      },
      {
        "label": "اقرأ أيضًا على الموقع: إقفال السنة المالية: قائمة مراجعة",
        "url": "https://ahmedelmadni.com/knowledge/financial-statements/year-end-closing-checklist",
        "slug": "year-end-closing-checklist"
      },
      {
        "label": "اقرأ أيضًا على الموقع: محاسبة التكاليف: التصنيف والتحليل",
        "url": "https://ahmedelmadni.com/knowledge/cost-accounting/cost-accounting-essentials",
        "slug": "cost-accounting-essentials"
      }
    ]
  }
]
$editorial_batch$::jsonb);

-- Fail closed rather than creating a second category or guessing a category ID.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM editorial_batch_20261223 b
    CROSS JOIN LATERAL jsonb_array_elements(b.data) item
    LEFT JOIN public.kb_categories c ON c.slug = item->>'category_slug'
    WHERE c.id IS NULL
  ) THEN RAISE EXCEPTION 'Editorial batch: expected existing category missing'; END IF;
END $$;

WITH incoming AS (
  SELECT item, c.id AS category_id
  FROM editorial_batch_20261223 b
  CROSS JOIN LATERAL jsonb_array_elements(b.data) item
  JOIN public.kb_categories c ON c.slug = item->>'category_slug'
), inserted AS (
  INSERT INTO public.kb_articles (
    slug, category_id, title_ar, title_en, excerpt_ar, excerpt_en, content_ar, content_en,
    meta_title, meta_description, keywords, reading_minutes, faq, faq_en, "references",
    external_sources, author_name, is_featured, status, generation_source, published_at
  )
  SELECT item->>'slug', category_id, item->>'title_ar', item->>'title_en',
    item->>'excerpt_ar', item->>'excerpt_en', item->'content_ar', item->'content_en',
    item->>'meta_title', item->>'meta_description',
    ARRAY(SELECT jsonb_array_elements_text(item->'keywords')),
    (item->>'reading_minutes')::integer, item->'faq', item->'faq_en',
    (item->'references') || (
      SELECT coalesce(jsonb_agg(jsonb_build_object('label',x->>'label','url',x->>'url')),'[]'::jsonb)
      FROM jsonb_array_elements(item->'related_links') x
    ),
    (SELECT coalesce(jsonb_agg(jsonb_build_object('name',r->>'label','url',r->>'url')),'[]'::jsonb)
     FROM jsonb_array_elements(item->'references') r),
    'أحمد المدني', false, 'pending_review'::public.article_status, 'editorial', now()
  FROM incoming
  ON CONFLICT (slug) DO NOTHING
  RETURNING id, slug, category_id
)
INSERT INTO public.kb_internal_links(article_id,target_article_id,anchor_text)
SELECT i.id, target.id, link->>'label'
FROM inserted i
JOIN incoming n ON n.item->>'slug'=i.slug
CROSS JOIN LATERAL jsonb_array_elements(n.item->'related_links') link
JOIN public.kb_articles target ON target.slug=link->>'slug'
  AND target.category_id=i.category_id AND target.status='published';

COMMIT;
