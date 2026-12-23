import type { Bilingual, MockQuestionSolution } from "../lib/dipifr-mock-types";

const b = (ar: string, en: string): Bilingual => ({ ar, en });
const n = (value: string): Bilingual => b(value, value);
const m = (id: string, marks: number, ar: string, en: string) => ({ id, marks, text: b(ar, en) });
const glossary = { standard: "Glossary", href: "/library/glossary", title: b("فهرس المصطلحات المحاسبية", "Terminology index") };
const lesson = (standard: string, slug: string, ar: string, en: string) => ({ standard, href: "/library/standards/" + slug, title: b(ar, en) });
const ias16 = { standard: "IAS 16", href: "/library/standards/ias-16", title: b("العقارات والآلات والمعدات", "Property, plant and equipment") };

/** Original explanatory solution. Keep in the deferred solution module. */
export const paper04Solutions: MockQuestionSolution[] = [
  {
    questionId: "q1",
    parts: [{
      partId: "q1a",
      show: [
        b("١. تضمَّن القوائم دخل التابعة ومصروفاتها حتى فقد السيطرة في 30 يونيو فقط: الإيراد 4,800؛ تكلفة المبيعات 3,000؛ التوزيع 400؛ الإدارة 500؛ التمويل 100؛ الضريبة 200؛ الربح 600.", "1. Include Alderwake only to loss of control on 30 June: revenue 4,800; cost of sales 3,000; distribution 400; administration 500; finance 100; tax 200; profit 600."),
        b("٢. صافي الأصول عند فقد السيطرة = 6,000 + 600 = 6,600. الشهرة بعد الاضمحلال = 800 − 200 = 600.", "2. Net assets at loss of control = 6,000 + 600 = 6,600. Goodwill after impairment = 800 − 200 = 600."),
        b("٣. الحصص غير المسيطرة قبيل البيع = 1,300 + 20% × 600 − 20% × 200 = 1,380؛ نصيبها من ربح الفترة = 80.", "3. NCI immediately before disposal = 1,300 + 20% × 600 − 20% × 200 = 1,380; its share of period profit is 80."),
        b("٤. خسارة السيطرة: المقابل 6,500 + القيمة العادلة للحصة المحتفظ بها 1,300 + الحصص غير المسيطرة 1,380 − صافي الأصول 6,600 − الشهرة 600 = ربح 1,980.", "4. Loss of control: consideration 6,500 + retained interest fair value 1,300 + NCI 1,380 − net assets 6,600 − goodwill 600 = gain 1,980."),
        b("٥. استبعد مبيعات داخل المجموعة 1,200 من الإيراد وتكلفة المبيعات. تكلفة البضاعة الأصلية 900 محسوبة بالفعل؛ لا ربح غير محقق لأن جميع البضاعة بيعت للخارج قبل البيع.", "5. Eliminate intragroup sales of 1,200 from revenue and cost of sales. The original cost 900 is already included; no unrealised profit remains since all goods were sold externally before disposal."),
        b("٦. استبعد رسوم الدعم 200 من إيرادات الأم ومصروفات الإدارة للتابعة. الإيراد المجمع = 24,000 + 4,800 − 1,200 − 200 = 27,400؛ تكلفة المبيعات = 15,000 + 3,000 − 1,200 = 16,800؛ الإدارة = 2,500 + 500 − 200 = 2,800.", "6. Eliminate the 200 support charge from parent revenue and subsidiary administration. Group revenue = 24,000 + 4,800 − 1,200 − 200 = 27,400; cost of sales = 15,000 + 3,000 − 1,200 = 16,800; administration = 2,500 + 500 − 200 = 2,800."),
        b("٧. الربح التشغيلي = 27,400 − 16,800 − (1,700 + 400) − 2,800 − 200 + 1,980 = 7,480. لا دخل استثماري لاحق ولا تغير في قيمة الحصة؛ ربح ما قبل التمويل والضريبة 7,480. ربح قبل الضريبة = 7,480 − 700 = 6,780؛ ربح السنة = 6,780 − 1,000 = 5,780.", "7. Operating profit = 27,400 − 16,800 − (1,700 + 400) − 2,800 − 200 + 1,980 = 7,480. No later investment income or fair-value movement; profit before financing and income taxes is 7,480. Profit before tax = 7,480 − 700 = 6,780; profit for the year = 6,780 − 1,000 = 5,780."),
        b("٨. الحصص غير المسيطرة 80؛ مالكو الأم 5,780 − 80 = 5,700. فحص مستقل: 3,400 + 600 − 200 + 1,980 = 5,780 = 5,700 + 80.", "8. NCI 80; parent owners 5,780 − 80 = 5,700. Independent bridge: 3,400 + 600 − 200 + 1,980 = 5,780 = 5,700 + 80.")
      ],
      tables: [{
        title: b("Varnock — قائمة الربح أو الخسارة المجمعة للسنة المنتهية في 31 ديسمبر 20X7 (بالألف)", "Varnock — consolidated statement of profit or loss for the year ended 31 December 20X7 (CU'000)"),
        headers: [b("البند", "Line item"), b("المبلغ", "Amount")],
        rows: [
          [b("الإيراد", "Revenue"), n("27,400")], [b("تكلفة المبيعات", "Cost of sales"), n("(16,800)")], [b("مجمل الربح", "Gross profit"), n("10,600")],
          [b("تكاليف التوزيع", "Distribution costs"), n("(2,100)")], [b("مصروفات الإدارة", "Administrative expenses"), n("(2,800)")], [b("اضمحلال الشهرة", "Goodwill impairment"), n("(200)")], [b("ربح فقد السيطرة", "Gain on loss of control"), n("1,980")],
          [b("الربح التشغيلي", "Operating profit"), n("7,480")], [b("الفئة الاستثمارية", "Investing category"), n("—")], [b("الربح قبل التمويل وضريبة الدخل", "Profit before financing and income taxes"), n("7,480")],
          [b("مصروفات الفائدة الخارجية", "External interest expense"), n("(700)")], [b("الربح قبل الضريبة", "Profit before tax"), n("6,780")], [b("مصروف ضريبة الدخل", "Income tax expense"), n("(1,000)")], [b("ربح السنة", "Profit for the year"), n("5,780")], [b("نصيب مالكي الأم", "Attributable to parent owners"), n("5,700")], [b("نصيب الحصص غير المسيطرة", "Attributable to NCI"), n("80")]
        ]
      }],
      explain: [
        b("يتوقف التجميع بمجرد فقد السيطرة حتى لو بقيت حصة ملكية؛ نجمع 100% حتى ذلك التاريخ (IFRS 10: 20، 25، B88). لا نستخدم 80% من كل بند ولا نضم النصف الثاني.", "Consolidation ends on loss of control even if an interest remains; combine 100% until then (IFRS 10: 20, 25, B88). Neither multiply every line by 80% nor include the second half."),
        b("الاضمحلال سابق للتصرف ويخفض الشهرة الكاملة ويُوزع على الطرفين 160 و40 وفق IAS 36: 104، C6. لا تطرح خسارة 200 مرة أخرى من الشهرة عند التصرف.", "Impairment predates disposal, reduces full goodwill and is attributed 160/40 under IAS 36: 104, C6. Do not deduct the 200 from goodwill again on disposal."),
        b("عند فقد السيطرة نستبعد صافي الأصول والشهرة والحصص غير المسيطرة بالقيم الدفترية ونثبت المقابل والحصة المتبقية بالقيمة العادلة؛ يذهب الفرق لمالكي الأم في الربح أو الخسارة (IFRS 10: 25، B98–B99). الحصة 15% أداة حقوق ملكية بموجب IFRS 9: 4.1.4؛ لا تغير في القيمة بعد البيع.", "On loss of control derecognise carrying amounts of net assets, goodwill and NCI; recognise consideration and retained interest at fair value; attribute the resulting gain to parent owners in profit or loss (IFRS 10: 25, B98–B99). The 15% is an equity instrument under IFRS 9: 4.1.4, with no later value change."),
        b("وفق IFRS 10: B86(c) تُلغى جميع الإيرادات والمصروفات الداخلية قبل البيع؛ لا تعديل مخزون هنا. التكاليف الخارجية الأصلية تبقى في القائمة، والإلغاءات المتقابلة لا تغير مجموع الربح أو نصيب غير المسيطرين من أرباح التابعة المحققة.", "Eliminate all pre-disposal internal income and expense under IFRS 10: B86(c); no inventory adjustment here. Original external costs remain. Equal eliminations do not change aggregate profit or NCI's share of realised subsidiary profit."),
        b("ربح بيع التابعة ضمن التشغيل لأن أصولها كانت تولّد دخلاً تشغيلياً (IFRS 18: B63–B64(a))؛ لا عملية متوقفة لأن الشروط غير متحققة (IFRS 5: 32). الفائدة الخارجية تمويلية، وتعرض المجاميع المطلوبة وفق IFRS 18: 47، 69.", "The subsidiary disposal gain is operating because its assets generated operating income (IFRS 18: B63–B64(a)); it is not a discontinued operation (IFRS 5: 32). External interest is financing; present required subtotals under IFRS 18: 47, 69.")
      ],
      marking: [
        m("q1a-1", 4, "احتساب بنود التابعة الستة عن ستة أشهر وإثبات الربح 600.", "Six-month subsidiary line amounts and profit 600."),
        m("q1a-2", 2, "صافي الأصول 6,600 والشهرة بعد الاضمحلال 600.", "Net assets 6,600 and impaired goodwill 600."),
        m("q1a-3", 3, "حساب حركة NCI من رصيد الافتتاح حتى 1,380 مع توزيع الاضمحلال.", "NCI roll-forward to 1,380 including impairment allocation."),
        m("q1a-4", 4, "مكونات ربح فقد السيطرة كاملة وحساب 1,980؛ الحصة المتبقية بالقيمة العادلة.", "Complete loss-of-control gain working 1,980, including retained fair value."),
        m("q1a-5", 4, "إلغاء البيع الداخلي والدعم بالقيم الصحيحة؛ لا ربح مخزون غير محقق.", "Correct elimination of goods and support; no unrealised profit."),
        m("q1a-6", 4, "بنود الإيراد والتكلفة والتوزيع والإدارة والاضمحلال والتصرف وعرض الربح التشغيلي.", "Revenue, cost, distribution, administration, impairment, disposal and operating presentation."),
        m("q1a-7", 2, "التمويل والضريبة والمجاميع الصحيحة إلى ربح السنة.", "Correct finance, tax and profit subtotals."),
        m("q1a-8", 2, "توزيع 5,780 بين 5,700 و80؛ فحص جمع الأرباح.", "Profit attribution 5,700 and 80; reconciliation.")
      ],
      traps: [
        b("لا تطرح سوى القيم الدفترية عند تاريخ البيع، ولا تعامل البيع كمعاملة حقوق ملكية لأن السيطرة فُقدت.", "Use carrying amounts at disposal, not opening figures; this is not an equity transaction because control is lost."),
        b("لا تضاعف الاضمحلال أو تخصم أرباح النصف الثاني؛ لا تصنف بيع التابعة تلقائياً كاستثماري.", "Do not double-count impairment or include second-half earnings; disposal is not automatically investing.")
      ]
    }],
    links: [lesson("IFRS 10", "ifrs-10", "القوائم المالية المجمعة", "Consolidated financial statements"), lesson("IAS 36", "ias-36", "اضمحلال قيمة الأصول", "Impairment of assets"), lesson("IFRS 18", "ifrs-18", "عرض القوائم المالية والإفصاح فيها", "Presentation and disclosure"), lesson("IFRS 9", "ifrs-9", "الأدوات المالية", "Financial instruments"), glossary]
  },
  {
    questionId: "q2",
    parts: [
      {
        partId: "q2a",
        show: [
          b("١. السند = تكلفة مطفأة؛ نموذج الأعمال التحصيل، والتدفقات أصل المبلغ وفائدة عادية فقط (SPPI). الفائدة 2,000 × 5% = 100؛ بعد استلامها يظل الإجمالي 2,000.", "1. Bond = amortised cost: hold-to-collect model and SPPI contractual payments. Interest 2,000 × 5% = 100; after receipt gross amount remains 2,000."),
          b("٢. انتقل السند للمرحلة الثانية بسبب زيادة جوهرية في مخاطر الائتمان دون اضمحلال ائتماني. خسارة العمر المرجحة = 70% × 0 + 20% × 120 + 10% × 700 = 94.", "2. Stage 2 due to significant increase in credit risk, without credit impairment. Weighted lifetime loss = 70% × 0 + 20% × 120 + 10% × 700 = 94."),
          b("٣. مصروف السنة الكلي للخسائر الائتمانية = 94 (منها 20 مثبتة بالفعل)؛ قيد نهاية السنة = مدين خسائر ائتمانية متوقعة 74، دائن مخصص خسائر 74. القيمة الصافية 2,000 − 94 = 1,906. قيد الفائدة: مدين نقدية 100، دائن دخل فائدة 100.", "3. Full-year ECL expense = 94 (20 already recorded); year-end entry: debit impairment expense 74, credit loss allowance 74. Net carrying amount 2,000 − 94 = 1,906. Coupon entry: debit cash 100, credit interest income 100."),
          b("٤. الأسهم أصول متداولة للمتاجرة بالقيمة العادلة من خلال الربح أو الخسارة (FVTPL). الربح 570 − 500 = 70؛ مدين استثمار أسهم 70، دائن ربح قيمة عادلة 70؛ رصيد 570. صافي أثر الاستثمارين على ربح السنة = 100 − 94 + 70 = 76.", "4. Shares held for trading are FVTPL. Gain 570 − 500 = 70; debit equity investment 70, credit fair-value gain 70; balance 570. Net annual profit effect of both investments = 100 − 94 + 70 = 76.")
        ],
        explain: [
          b("اختبار نموذج الأعمال وSPPI مستقلان؛ عند اجتماعهما يُقاس أصل الدين بالتكلفة المطفأة (IFRS 9: 4.1.2). الفائدة على الرصيد الإجمالي ما دام غير متدهور ائتمانياً (5.4.1).", "Business model and SPPI are distinct conditions; jointly they lead to amortised cost (IFRS 9: 4.1.2). Interest applies to the gross amount while the asset is not credit-impaired (5.4.1)."),
          b("الخسائر متوقعة لا تنتظر التعثر؛ زيادة المخاطر الجوهرية تتطلب خسارة العمر كله، مرجحة بالاحتمالات والقيمة الزمنية (IFRS 9: 5.5.3، 5.5.5، 5.5.17). الشروط أوفت بالخصم مسبقاً فلا تكرره.", "ECL does not wait for default. Significant risk increase requires lifetime ECL, probability-weighted and time-adjusted (IFRS 9: 5.5.3, 5.5.5, 5.5.17). Shortfalls are already discounted."),
          b("اختيار OCI لحقوق الملكية عند الاعتراف الأول غير متاح للأداة المحتفظ بها للمتاجرة (IFRS 9: 5.7.1، 5.7.5). لا مخصص ECL منفصل للأسهم.", "OCI election at initial recognition is unavailable for equity held for trading (IFRS 9: 5.7.1, 5.7.5). No separate ECL allowance for these shares.")
        ],
        marking: [
          m("q2a-1", 2, "نموذج التحصيل واختبار SPPI وتصنيف التكلفة المطفأة.", "Hold to collect, SPPI, amortised cost."),
          m("q2a-2", 2, "الفائدة 100 والرصيد الإجمالي 2,000 بالقيد.", "Interest 100 and gross 2,000 with entry."),
          m("q2a-3", 3, "مرحلة ثانية وخسارة العمر 94، تعديل 74 وقيمة صافية 1,906.", "Stage 2 lifetime ECL 94, adjustment 74, net 1,906."),
          m("q2a-4", 2, "رفض OCI وتصنيف الأسهم وقيد 70 ورصيد 570.", "Trading FVTPL, no OCI, gain entry 70 and closing 570."),
          m("q2a-5", 1, "تجميع الأثر السنوي 76 وتمييزه عن التعديل.", "Annual impact 76 distinguished from adjustment.")
        ],
        traps: [b("لا تُحمّل مصروف 94 مرة ثانية فوق مخصص 20 المثبت. ولا تستخدم 12 شهراً بعد زيادة المخاطر الجوهرية.", "Do not charge 94 again on top of recorded 20; do not retain 12-month ECL after a significant risk increase.")]
      },
      {
        partId: "q2b",
        show: [
          b("١. في 1 يناير: زيادة القيمة = 900 − 720 = 180. مدين الأصل 180، دائن الربح أو الخسارة 60 لاسترداد خسارة سابقة، دائن OCI / فائض إعادة التقييم 120.", "1. At 1 January uplift = 900 − 720 = 180. Debit PPE 180, credit profit or loss 60 reversing prior loss, credit OCI / revaluation surplus 120."),
          b("٢. الإهلاك بعد التقييم = 900 ÷ 5 = 180. مدين مصروف إهلاك 180، دائن مجمع الإهلاك 180. القيمة قبل تقييم 31 ديسمبر = 720.", "2. Depreciation after revaluation = 900 ÷ 5 = 180. Debit depreciation expense 180, credit accumulated depreciation 180. Carrying amount before 31 December revaluation = 720."),
          b("٣. النقص = 720 − 650 = 70. مدين OCI (خفض فائض الأصل ذاته) 70، دائن الأصل 70. الرصيد النهائي للأصل 650 والفائض 120 − 70 = 50.", "3. Decrease = 720 − 650 = 70. Debit OCI (reduce same-asset surplus) 70, credit PPE 70. Closing PPE 650; surplus 120 − 70 = 50."),
          b("٤. الأثر في ربح السنة 60 − 180 = −120؛ صافي OCI = 120 − 70 = 50؛ الأثر الإجمالي −70، يطابق 650 − 720.", "4. Profit effect 60 − 180 = −120; net OCI 120 − 70 = 50; total comprehensive effect −70, matching 650 − 720.")
        ],
        explain: [
          b("إعادة التقييم تشمل فئة الأصل كلها وبانتظام كافٍ (IAS 16: 31، 34، 36). تعرض القيود هنا بصافي القيمة الدفترية؛ تعالج الأرصدة الإجمالية ومجمع الإهلاك وفق 35.", "Revalue the entire class sufficiently regularly (IAS 16: 31, 34, 36). Entries use net carrying amount; apply paragraph 35 to gross and accumulated depreciation balances."),
          b("زيادة إعادة التقييم تعكس أولاً خسائر نفس الأصل السابقة المثبتة في الربح أو الخسارة ثم OCI؛ الانخفاض يستنفد فائض الأصل نفسه ثم أي زائد إلى الربح أو الخسارة (IAS 16: 39–40).", "A gain first reverses prior losses for the same asset in profit or loss, then OCI; a decrease consumes same-asset surplus, then any excess goes to profit or loss (IAS 16: 39–40)."),
          b("يُحسب الإهلاك من القيمة المعدلة على العمر المتبقي (IAS 16: 50–55). تحويل الفائض تدريجياً مسموح وليس مطلوباً (41)، ولم تختره الشركة.", "Depreciate the adjusted amount over remaining useful life (IAS 16: 50–55). Progressive surplus transfer is permitted, not mandatory (41); no election here.")
        ],
        marking: [
          m("q2b-1", 2, "شروط نموذج إعادة التقييم ومعالجة فئة كاملة.", "Revaluation model and entire class."),
          m("q2b-2", 3, "زيادة 180 موزعة 60 و120 وقيد.", "Increase 180 split 60/120 with entry."),
          m("q2b-3", 2, "إهلاك 180 وقيمة قبل التقييم 720.", "Depreciation 180 and carrying amount 720."),
          m("q2b-4", 2, "نقص 70 إلى OCI وقيمة 650 وفائض 50.", "Decrease 70 to OCI, PPE 650, surplus 50."),
          m("q2b-5", 1, "فحص أثر الربح وOCI وعدم تحويل الفائض.", "Profit/OCI reconciliation and no transfer.")
        ],
        traps: [b("لا تضع كامل الزيادة في OCI قبل رد الخسارة السابقة، ولا تحسب النقص قبل إهلاك السنة.", "Do not put the full gain in OCI before reversing prior loss, or calculate the decrease before annual depreciation.")]
      },
      {
        partId: "q2c",
        show: [
          b("١. تجاهل ECL يبالغ في الأصل والربح 74، وتسجيل مكسب المتاجرة في OCI يشوه عرض الربح والخسارة 70.", "1. Omitting ECL overstates asset and profit by 74; placing trading gain in OCI misstates profit presentation by 70."),
          b("٢. ارفض الطلب، ثبّت نتائج التدقيق، واعرض القيود بالأدلة على رئيسة المالية. احتفظ بسجل مهني سري؛ لا تحذف مراسلات فريق المخاطر.", "2. Refuse, document findings and present supported corrections to the head of finance. Keep a confidential professional record; preserve risk correspondence."),
          b("٣. صعّد الأمر إلى رئيس لجنة التدقيق والجهات المكلفة بالحوكمة إذا لم تُصحح الحسابات. اطلب مشورة أخلاقية مستقلة؛ قيّم الالتزامات القانونية والمهنية والإفصاح المصرح به للمراجعين. إذا استمر الضغط فافصل نفسك عن المعلومات المضللة وفكر في الانسحاب دون اعتباره علاجاً بديلاً للواجبات.", "3. Escalate to the audit committee chair/those charged with governance if unresolved. Seek independent ethics advice; consider legal and professional reporting duties and authorised disclosure to auditors. If pressure persists, dissociate from misleading information and consider withdrawal without treating it as a substitute for duties.")
        ],
        explain: [
          b("النزاهة والموضوعية والكفاءة والعناية المهنية تمنع تقديم تقارير مضللة؛ التهديد مصلحة ذاتية بسبب المكافأة والترقية، وترهيب بسبب سلطة المديرة. السرية لا تبرر إخفاء أدلة مطلوبة مهنياً (IESBA Code: 110، 220، 270).", "Integrity, objectivity and professional competence and due care oppose misleading reports: self-interest from bonus/promotion and intimidation from management authority. Confidentiality does not justify withholding required evidence (IESBA Code: 110, 220, 270).")
        ],
        marking: [
          m("q2c-1", 1, "المخاطر المحددة للتضليل وأثرها.", "Specific reporting misstatements."),
          m("q2c-2", 1, "ربط النزاهة والموضوعية والكفاءة بالواقعة.", "Link integrity/objectivity/competence to facts."),
          m("q2c-3", 1, "المصلحة الذاتية والترهيب وربطهما بالمكافأة والترقية.", "Self-interest and intimidation linked to reward and promotion."),
          m("q2c-4", 1, "رفض الطلب، حفظ الأدلة والتصحيح المدعوم.", "Refuse, preserve evidence, propose correction."),
          m("q2c-5", 1, "تصعيد مناسب ومشورة والتزامات المراجعة أو الانسحاب.", "Escalation, advice and reporting or withdrawal.")
        ],
        traps: [b("لا تبدأ باتهام علني أو إفشاء غير مصرح، ولا توافق على حذف الأدلة.", "Do not start with public accusations or unauthorised disclosure; never delete evidence.")]
      }
    ],
    links: [lesson("IFRS 9", "ifrs-9", "الأدوات المالية", "Financial instruments"), ias16, glossary]
  },
  {
    questionId: "q3",
    parts: [
      {
        partId: "q3a",
        show: [
          b("١. الآلة: القيمة الدفترية 1,400؛ الأساس الضريبي 1,000 (الخصومات المتبقية)؛ فرق خاضع 400 × 25% = التزام ضريبي مؤجل 100.", "1. Machinery: carrying amount 1,400; tax base 1,000 (remaining deductions); taxable difference 400 × 25% = DTL 100."),
          b("٢. الأرض: القيمة الدفترية 2,400؛ الأساس 1,800؛ استردادها بالبيع يجعل فرق 600 خاضعاً عند الاسترداد؛ DTL 150.", "2. Land: carrying amount 2,400; tax base 1,800; recovery by sale exposes difference 600 to tax; DTL 150."),
          b("٣. المخصص: القيمة الدفترية للالتزام 220؛ الأساس = 220 − 220 خصم مستقبلي = صفر. فرق قابل للخصم 220 × 25% = أصل ضريبي مؤجل 55.", "3. Warranty liability: carrying amount 220; tax base = 220 − 220 future deduction = nil. Deductible difference 220 × 25% = DTA 55."),
          b("٤. التزام العقد: الأساس الضريبي = 160 − 160 إيراد لا يخضع للضريبة مستقبلاً = صفر؛ فرق قابل للخصم 160 × 25% = أصل 40.", "4. Contract liability: tax base = 160 − 160 revenue not taxable in future = nil; deductible difference 160 × 25% = DTA 40."),
          b("٥. قبل الخسائر: إجمالي DTL = 100 + 150 = 250؛ إجمالي DTA = 55 + 40 = 95، مدعوم بفروق خاضعة للضريبة متاحة للمقاصة في الفترات المناسبة وفق الشروط.", "5. Before losses: gross DTL = 100 + 150 = 250; gross DTA = 55 + 40 = 95, supported by available taxable differences reversing in matching periods under the conditions.")
        ],
        tables: [{
          title: b("جدول الفروق المؤقتة في نهاية السنة", "Year-end temporary differences"),
          headers: [b("البند", "Item"), b("القيمة الدفترية", "Carrying amount"), b("الأساس الضريبي", "Tax base"), b("الفرق", "Difference"), b("الضريبة المؤجلة", "Deferred tax")],
          rows: [
            [b("الآلات", "Machinery"), n("1,400"), n("1,000"), b("400 خاضع", "400 taxable"), b("100 التزام", "100 liability")],
            [b("الأرض", "Land"), n("2,400"), n("1,800"), b("600 خاضع", "600 taxable"), b("150 التزام", "150 liability")],
            [b("مخصص الضمان", "Warranty"), n("220"), n("0"), b("220 قابل للخصم", "220 deductible"), b("55 أصل", "55 asset")],
            [b("التزام العقد", "Contract liability"), n("160"), n("0"), b("160 قابل للخصم", "160 deductible"), b("40 أصل", "40 asset")]
          ]
        }],
        explain: [
          b("الضريبة المؤجلة ليست ضريبة نقدية حالية؛ الفرق المؤقت بين القيمة الدفترية والأساس الضريبي يحدد آثار الاسترداد أو التسوية مستقبلاً (IAS 12: 5، 7–8، 15، 24).", "Deferred tax is not current cash tax; the temporary difference between carrying amount and tax base measures the future consequences of recovery or settlement (IAS 12: 5, 7–8, 15, 24)."),
          b("لقيمة الأصل يُحسب الأساس من الخصومات الضريبية عند استرداده. للالتزام يخصم منه المبلغ القابل للخصم مستقبلاً؛ وعند الإيراد المقبوض مقدماً يخصم الجزء غير الخاضع للضريبة مستقبلاً. يتحقق أصل مؤجل بقدر احتمال توفر أرباح خاضعة يمكن استخدامها (IAS 12: 24، 28–29).", "For an asset, tax base reflects deductions on recovery. For a liability subtract future deductions; for advance revenue subtract the portion not taxable later. DTA recognition requires probable taxable profits (IAS 12: 24, 28–29)."),
          b("معدل 25% مُشرّع عند الفترة ويطبق وفق طريقة الاسترداد أو التسوية المتوقعة (IAS 12: 47، 51). لا نفترض أن إعادة التقييم غير خاضعة لمجرد عدم البيع الآن.", "The enacted 25% rate reflects expected recovery or settlement (IAS 12: 47, 51). Revaluation is not exempt just because sale has not yet occurred.")
        ],
        marking: [
          m("q3a-1", 2, "شرح الفرق المؤقت وأساس الأصل والالتزام.", "Explain temporary difference and tax bases."),
          m("q3a-2", 2, "الآلة: أساس 1,000، فرق خاضع 400، التزام 100.", "Machinery: tax base 1,000, taxable 400, DTL 100."),
          m("q3a-3", 2, "الأرض: أساس 1,800، فرق 600، التزام 150.", "Land: tax base 1,800, taxable 600, DTL 150."),
          m("q3a-4", 2, "المخصص: أساس صفر، فرق خصم 220، أصل 55.", "Warranty: base nil, deductible 220, DTA 55."),
          m("q3a-5", 2, "التزام العقد: أساس صفر، أصل 40؛ إجمالي 250 و95.", "Contract liability base nil, DTA 40; totals 250 and 95.")
        ],
        traps: [b("في الالتزام قد يؤدي كون القيمة الدفترية أكبر من الأساس إلى أصل ضريبي لا التزام؛ لا تُعامل الالتزام كالأصل.", "A liability carrying amount above tax base may give a DTA, not DTL; do not apply the asset rule blindly.")]
      },
      {
        partId: "q3b",
        show: [
          b("١. الخسائر 800 × 25% = منفعة محتملة 200. الجزء المدعوم بربح خاضع محتمل 300 × 25% = أصل معترف به 75.", "1. Losses 800 × 25% = potential benefit 200. Supported probable taxable profit 300 × 25% = recognised DTA 75."),
          b("٢. الخسائر غير المدعومة = 800 − 300 = 500؛ منفعة غير معترف بها = 125. إجمالي الأصول المؤجلة بعد الخسائر = 95 + 75 = 170.", "2. Unsupported losses = 800 − 300 = 500; unrecognised benefit 125. Gross DTA including losses = 95 + 75 = 170."),
          b("٣. لا تستخدم التزامات الضريبة المؤجلة الأخرى لدعم هذه الخسائر لأن النشاط مقيد ضريبياً ولا يمكن خصم خسائره من دخل الأنشطة الأخرى.", "3. Do not use other DTLs to support these losses: the ring-fenced activity cannot deduct losses from other taxable income.")
        ],
        explain: [
          b("IAS 12: 34–36: الاعتراف بأصل الخسائر مشروط باحتمال أرباح خاضعة قبل الانتهاء. سجل الخسائر يزيد عبء الإثبات؛ العقود والميزانية المستقلة دليل مقنع للـ300، ولا يوجد دليل للـ500 المتبقية.", "IAS 12: 34–36: recognise a loss DTA only to extent probable taxable profit exists before expiry. Recent losses demand convincing evidence; contracts and independent budgets support 300 but not the remaining 500."),
          b("يفصح عن مقدار الخسائر غير المعترف بها 500 وتاريخ الانتهاء خلال سنتين (IAS 12: 81(e)). ويبين مقدار الأصل المعترف به 75 وطبيعة الدليل الداعم في ضوء الخسائر الحديثة (82). يعاد تقييم الأصل وغير المعترف به كل تاريخ تقرير (37، 56).", "Disclose unrecognised loss amount 500 and expiry within two years (IAS 12: 81(e)), and DTA 75 plus nature of supporting evidence given recent losses (82). Reassess recognised and unrecognised amounts at each reporting date (37, 56).")
        ],
        marking: [
          m("q3b-1", 2, "قاعدة الاحتمال والأدلة المقنعة مع تاريخ الخسائر.", "Probability criterion and convincing evidence in recent-loss case."),
          m("q3b-2", 2, "احتساب أصل 75 ومنفعة غير معترف بها 125.", "Recognised 75 and unrecognised benefit 125."),
          m("q3b-3", 1, "شرح قيد النشاط وعدم استخدام فروق أخرى.", "Ring-fencing excludes other temporary differences."),
          m("q3b-4", 2, "الإفصاح عن 500 والانتهاء والأصل والأدلة وإعادة التقييم.", "Disclose 500, expiry, recognised DTA/evidence and reassessment.")
        ],
        traps: [b("لا تعترف آلياً بالمنفعة 200 لمجرد وجود خسائر؛ ولا تستند إلى أرباح بلا دليل قبل الانتهاء.", "Do not automatically recognise full potential benefit 200; unsupported profit forecasts before expiry are insufficient.")]
      },
      {
        partId: "q3c",
        show: [
          b("١. الافتتاح: DTL 80 − DTA 25 = صافي التزام 55. الإقفال: DTL 250 − DTA 170 = صافي التزام 80. زيادة الالتزام الصافي 25.", "1. Opening: DTL 80 − DTA 25 = net liability 55. Closing: DTL 250 − DTA 170 = net liability 80. Net liability increases 25."),
          b("٢. ضريبة إعادة تقييم الأرض في OCI = 600 × 25% = 150 مصروف. حركة الربح أو الخسارة = 25 − 150 = −125، أي دخل ضريبة مؤجلة 125.", "2. Revaluation tax in OCI = 600 × 25% = 150 expense. Profit or loss movement = 25 − 150 = −125, a deferred tax credit of 125."),
          b("٣. تفصيل الحركة: DTL يزيد 170؛ منه 150 في OCI و20 مصروف P&L. DTA يزيد 145 بالكامل كدخل P&L. المدين أصل مؤجل 145، المدين OCI 150، الدائن التزام مؤجل 170، الدائن دخل ضريبة مؤجلة في P&L 125؛ المجموع لكل طرف 295.", "3. Detailed movement: DTL increases 170, of which 150 OCI and 20 P&L expense. DTA increases 145 entirely as P&L credit. Debit DTA 145 and OCI tax 150; credit DTL 170 and P&L deferred tax credit 125; both sides 295."),
          b("٤. مصروف ضريبة الدخل في الربح أو الخسارة = ضريبة حالية 180 − دخل ضريبة مؤجلة 125 = 55. أثر إعادة التقييم الصافي في OCI = 600 − 150 = 450.", "4. Income tax expense in profit or loss = current tax 180 − deferred tax credit 125 = 55. Net revaluation OCI = 600 − 150 = 450.")
        ],
        explain: [
          b("تُعترف الضريبة في مكان قيد المعاملة الأساسية، سواء الربح أو الخسارة أو OCI (IAS 12: 58، 61A). لا يُنقل مصروف OCI إلى P&L.", "Tax follows the location of the underlying transaction, in profit or loss or OCI (IAS 12: 58, 61A). Do not route OCI tax into P&L."),
          b("يُعرض صافي التزام مؤجل غير متداول 80 لأن الشروط القانونية والضريبية للمقاصة متحققة (IAS 12: 74؛ IFRS 18: 98). يظل الإفصاح حسب أنواع الفروق مهماً.", "Present a net non-current deferred tax liability of 80 because legal and tax offset requirements are met (IAS 12: 74; IFRS 18: 98). Disclosures by temporary-difference type remain important."),
          b("IAS 12: 53 يمنع الخصم. الالتزام يُثبت حتى لو التسوية مؤجلة؛ الاستثناءات المحددة لا تنطبق على المعطيات. افصل الضريبة الحالية والمؤجلة في الإيضاحات.", "IAS 12: 53 prohibits discounting. Recognise the liability even if settlement is remote; no stated recognition exception applies. Disclose current and deferred components separately.")
        ],
        marking: [
          m("q3c-1", 2, "صافي افتتاح 55 وإقفال 80 وتغير 25.", "Opening net 55, closing net 80, increase 25."),
          m("q3c-2", 2, "مصروف OCI 150 ودخل P&L 125 مع تخصيص صحيح.", "OCI charge 150 and P&L credit 125 allocated correctly."),
          m("q3c-3", 1, "قيد متوازن أو تحليل الحركات 170 و145.", "Balanced entry or gross movements 170/145."),
          m("q3c-4", 1, "مصروف ضريبة الربح 55 وصافي OCI 450.", "P&L tax expense 55 and net OCI 450."),
          m("q3c-5", 2, "المقاصة والتصنيف غير المتداول وعدم الخصم أو الإغفال.", "Offset, non-current classification, no discount or omission.")
        ],
        traps: [b("زيادة الصافي 25 ليست مصروف P&L؛ عالج OCI أولاً. أصل الضريبة المؤجلة ليس نقداً ولا يخصم.", "Net increase 25 is not the P&L expense; allocate OCI first. DTA is not cash and is not discounted.")]
      }
    ],
    links: [lesson("IAS 12", "ias-12", "ضرائب الدخل", "Income taxes"), ias16, glossary]
  },
  {
    questionId: "q4",
    parts: [
      {
        partId: "q4a",
        show: [
          b("١. التشغيل = 840 − 570 − 50 = 220 تدفق داخل صافٍ.", "1. Operating cash flow = 840 − 570 − 50 = net inflow 220."),
          b("٢. الاستثمار = −200 + 90 + 12 + 8 = −90 تدفق خارج صافٍ.", "2. Investing cash flow = −200 + 90 + 12 + 8 = net outflow 90."),
          b("٣. التمويل = 300 − 110 − 30 − 40 = 120 تدفق داخل صافٍ.", "3. Financing cash flow = 300 − 110 − 30 − 40 = net inflow 120."),
          b("٤. صافي تغير النقد = 220 − 90 + 120 = 250. النقد الختامي = 75 + 250 = 325. لا تُدخل 150 الخاصة بالمعدة المؤجرة بلا نقد.", "4. Net cash movement = 220 − 90 + 120 = 250. Closing cash = 75 + 250 = 325. Exclude the 150 non-cash leased equipment.")
        ],
        tables: [{
          title: b("قائمة التدفقات النقدية المختصرة — بالألف", "Summarised statement of cash flows — CU'000"),
          headers: [b("التصنيف", "Category"), b("المبلغ", "Amount")],
          rows: [
            [b("التحصيلات من العملاء", "Customer receipts"), n("840")],
            [b("مدفوعات الموردين والموظفين", "Suppliers/staff payments"), n("(570)")],
            [b("ضرائب الدخل المدفوعة", "Income taxes paid"), n("(50)")],
            [b("صافي التشغيل", "Net operating"), n("220")],
            [b("اقتناء معدات", "Purchase of equipment"), n("(200)")],
            [b("متحصلات بيع المعدات", "Equipment sale proceeds"), n("90")],
            [b("فائدة مستلمة", "Interest received"), n("12")],
            [b("توزيعات مستلمة", "Dividends received"), n("8")],
            [b("صافي الاستثمار", "Net investing"), n("(90)")],
            [b("متحصلات القرض", "Loan proceeds"), n("300")],
            [b("سداد أصل القرض", "Repayment of principal"), n("(110)")],
            [b("الفائدة المدفوعة", "Interest paid"), n("(30)")],
            [b("توزيعات الأرباح المدفوعة", "Dividends paid"), n("(40)")],
            [b("صافي التمويل", "Net financing"), n("120")],
            [b("صافي التغير", "Net change"), n("250")], [b("نقدية أول المدة", "Opening cash"), n("75")],
            [b("نقدية آخر المدة", "Closing cash"), n("325")]
          ]
        }],
        explain: [
          b("IAS 7: 14، 16–17، 35: تشغيل من النشاط الرئيس والضريبة غير القابلة للتخصيص؛ استثمار من اقتناء/بيع الأصول طويلة الأجل؛ تمويل من القروض ورأس المال.", "IAS 7: 14, 16–17, 35: principal operations and unallocable income taxes are operating; purchases/sales of long-term assets are investing; loans and equity financing are financing."),
          b("بعد تعديلات IFRS 18 على IAS 7: 31–34A، ولمنشأة ليس لها نشاط استثمار أو تمويل محدد، الفوائد والتوزيعات المستلمة استثمارية؛ الفوائد والتوزيعات المدفوعة تمويلية، وتعرض منفصلة. ولو استُخدمت الطريقة غير المباشرة يبدأ التشغيل من الربح التشغيلي (IAS 7: 18(b)).", "Under IFRS 18 amendments to IAS 7: 31–34A, for an entity without a specified investing/financing main business, interest and dividends received are investing; interest and dividends paid are financing, separately disclosed. If using indirect method, begin with operating profit (IAS 7: 18(b))."),
          b("عقد الإيجار 150 دون حركة نقدية فلا يدخل القائمة، لكن يُفصح عنه في موضع آخر بما يوضح أثر الاستثمار والتمويل (IAS 7: 43–44).", "The lease 150 is non-cash, excluded from cash flow totals but disclosed elsewhere to explain investing and financing effects (IAS 7: 43–44).")
        ],
        marking: [
          m("q4a-1", 2, "تصنيف التدفقات التشغيلية وصافي 220.", "Operating items and net 220."),
          m("q4a-2", 2, "تصنيف الاستثمار وصافي −90.", "Investing items and net −90."),
          m("q4a-3", 2, "تصنيف التمويل وصافي 120.", "Financing items and net 120."),
          m("q4a-4", 1, "التغير 250 والإقفال 325.", "Net change 250 and closing 325."),
          m("q4a-5", 1, "الإيجار غير النقدي والإفصاح.", "Non-cash lease exclusion/disclosure."),
          m("q4a-6", 1, "شرح قاعدة الفوائد والتوزيعات بعد IFRS 18.", "Explain amended interest/dividend classification.")
        ],
        traps: [b("لا تستخدم الخيارات القديمة للفوائد والتوزيعات؛ ولا تُدرج عقداً لم يتحرك بسببه النقد.", "Do not apply superseded interest/dividend options or include a transaction without cash movement.")]
      },
      {
        partId: "q4b",
        show: [
          b("١. المديرة من كبار موظفي الإدارة؛ زوجها عضو أسرة مقرب؛ شركة النقل الخاضعة لسيطرته طرف ذو علاقة. أفصح عن طبيعة العلاقة، خدمات 380، رصيد مستحق 90، شروطه 30 يوماً بلا ضمان وتسويته النقدية. لا التزامات أو مخصصات هنا.", "1. Director is KMP; spouse is close family; spouse-controlled transport company is related. Disclose relationship nature, services 380, outstanding 90, 30-day unsecured cash terms. No commitments or allowances here."),
          b("٢. الشركة الأم والمسيطر النهائي يغطيهما الإفصاح حتى لو لم توجد معاملات. يبين ضمان قرض 600 وطبيعته دون مقابل، ورصيد مستحق للأم صفر، وأي شروط مهمة؛ عدم وجود نقد لا يلغي المعاملة.", "2. Disclose parent and ultimate controlling party even without transactions. Disclose guarantee over loan 600, its no-fee nature, zero outstanding balance due to parent and relevant terms; no cash does not remove the transaction."),
          b("٣. التعويض الكلي لكبار الإدارة = 520 + 60 + 80 = 660؛ إفصاح إجمالي مع الفئات (قصير الأجل 520، ما بعد التوظيف 60، مدفوعات بالأسهم 80؛ باقي الفئات صفر).", "3. Total KMP compensation = 520 + 60 + 80 = 660; disclose total and categories (short-term 520, post-employment 60, share-based 80; others nil)."),
          b("٤. العميل الكبير 32% ليس طرفاً ذا علاقة بمجرد الاعتماد الاقتصادي. لا تُفصح عن أن شروط النقل مماثلة للسوق دون إثبات.", "4. The 32% major customer is not related just because of economic dependence. Do not assert market-equivalent transport terms without substantiation.")
        ],
        explain: [
          b("IAS 24: 9 يربط كبار الإدارة وأقرباءهم والمنشآت التي يسيطرون عليها؛ جوهر العلاقة أهم من شكلها. IAS 24: 13 يوجب اسم الأم والمسيطر النهائي؛ 17 يحدد تعويض كبار الإدارة؛ 18–19، 21 تتناول المعاملات والأرصدة والضمانات والفئات.", "IAS 24: 9 connects KMP, close family and controlled entities; substance matters. IAS 24: 13 requires parent and ultimate controlling party identification; 17 sets KMP compensation; 18–19, 21 cover transactions, balances, guarantees and categories."),
          b("الاعتماد الاقتصادي في حد ذاته ليس علاقة (IAS 24: 11(d))؛ لا يقال إن المعاملة تجارية مستقلة إلا إذا أمكن إثباتها (23).", "Economic dependence alone does not establish related status (IAS 24: 11(d)); arm's length claims require substantiation (23).")
        ],
        marking: [
          m("q4b-1", 2, "تحديد الإدارة والزوج وشركة النقل مع أساس العلاقة.", "Identify director, spouse and controlled transport entity."),
          m("q4b-2", 2, "الخدمات 380 والرصيد 90 والشروط وطبيعة العلاقة.", "Services 380, balance 90, terms and relationship."),
          m("q4b-3", 1, "الأم/المسيطر النهائي والضمان 600 دون مقابل.", "Parent/ultimate controller and 600 no-fee guarantee."),
          m("q4b-4", 2, "تعويض 660 والفئات المناسبة.", "Compensation 660 by categories."),
          m("q4b-5", 1, "استبعاد العميل ورفض ادعاء السوق غير المثبت.", "Exclude major customer and reject unsupported arm's length claim.")
        ],
        traps: [b("الضمان بلا مقابل معاملة طرف ذي علاقة؛ والنسبة الكبيرة من المبيعات ليست وحدها علاقة.", "A no-fee guarantee is a related-party transaction; a large sales share alone is not a related party.")]
      },
      {
        partId: "q4c",
        show: [
          b("١. مدين أصل 1,200، دائن نقدية 1,200؛ مدين نقدية 360، دائن دخل مؤجل 360. اعتراف بالمنحة بعد تحقق التأكد المعقول.", "1. Debit PPE 1,200, credit cash 1,200; debit cash 360, credit deferred income 360. Recognition follows reasonable assurance."),
          b("٢. إهلاك السنة = 1,200 ÷ 6 × 6/12 = 100؛ مدين إهلاك 100، دائن مجمع إهلاك 100. آلة في نهاية السنة 1,100.", "2. Depreciation = 1,200 ÷ 6 × 6/12 = 100; debit depreciation 100, credit accumulated depreciation 100. Closing PPE 1,100."),
          b("٣. دخل المنحة = 360 ÷ 6 × 6/12 = 30؛ مدين دخل مؤجل 30، دائن دخل منحة في الربح أو الخسارة 30. دخل مؤجل ختامي 330؛ الأثر الصافي على الربح −70.", "3. Grant income = 360 ÷ 6 × 6/12 = 30; debit deferred income 30, credit grant income 30. Closing deferred income 330; net profit effect −70."),
          b("٤. دعم خسائر سابقة 90: مدين منحة مستحقة القبض 90، دائن دخل منحة 90 فوراً. إجمالي أثر البنود كلها = −100 + 30 + 90 = +20.", "4. Past-loss subsidy 90: debit grant receivable 90, credit grant income 90 immediately. Aggregate profit effect = −100 + 30 + 90 = +20."),
          b("٥. طريقة خصم المنحة من الأصل: 1,200 − 360 = 840 تكلفة صافية؛ الإهلاك 840 ÷ 6 × 6/12 = 70؛ القيمة الختامية 770، دون دخل مؤجل منفصل. يساوي 1,100 − 330 = 770؛ نفس صافي أثر الآلة والمنحة −70.", "5. Deduction-from-asset method: 1,200 − 360 = 840 net initial carrying amount; depreciation 840 ÷ 6 × 6/12 = 70; closing PPE 770, no separate deferred income. Equals 1,100 − 330 = 770; identical net machine/grant profit effect −70.")
        ],
        explain: [
          b("IAS 20: 7، 12: يلزم تأكد معقول من الالتزام بالشروط وتلقي المنحة؛ الاعتراف بالدخل منهجي على فترات التكاليف المرتبطة، لا كامل المنحة بمجرد القبض. IAS 20: 24، 26–27 يسمح بطريقتي العرض للمنحة الرأسمالية.", "IAS 20: 7, 12: reasonable assurance of compliance and receipt; recognise systematically when related costs arise rather than immediately on cash receipt. IAS 20: 24, 26–27 permits deferred income or asset deduction."),
          b("منحة تعويض خسائر سابقة دون تكاليف مستقبلية تسجل في الربح أو الخسارة عندما تصبح مستحقة القبض (IAS 20: 20). أفصح عن السياسة وطبيعة ومبلغ المنح والشروط غير المنفذة إن وجدت (39).", "Grant for past losses without future related costs enters profit or loss when receivable (IAS 20: 20). Disclose policy, nature and extent of grants and any unfulfilled conditions (39).")
        ],
        marking: [
          m("q4c-1", 2, "شروط الاعتراف وقيد اقتناء الأصل والمنحة.", "Recognition criteria and acquisition/grant entries."),
          m("q4c-2", 2, "إهلاك 100 وأصل 1,100 ودخل منحة 30.", "Depreciation 100, PPE 1,100 and grant income 30."),
          m("q4c-3", 1, "دخل مؤجل 330 وأثر −70.", "Deferred income 330 and net profit effect −70."),
          m("q4c-4", 1, "قيد دخل منحة 90 عن الخسائر السابقة وذمة مدينة.", "Prior-loss grant 90 income and receivable."),
          m("q4c-5", 2, "بديل الخصم 840، إهلاك 70، إقفال 770، أثر مماثل.", "Net method 840, depreciation 70, closing 770, equivalent net effect.")
        ],
        traps: [b("لا تسجل منحة الأصل 360 كلها كدخل في يوليو، ولا تخصمها من الأصل ثم تعترف أيضاً بدخل مؤجل.", "Do not recognise all 360 as July income, or deduct grant from PPE and also record deferred income.")]
      }
    ],
    links: [lesson("IAS 7", "ias-7", "قائمة التدفقات النقدية", "Statement of cash flows"), lesson("IAS 24", "ias-24", "الإفصاح عن الأطراف ذات العلاقة", "Related party disclosures"), lesson("IAS 20", "ias-20", "المنح والمساعدات الحكومية", "Government grants and assistance"), lesson("IFRS 18", "ifrs-18", "عرض القوائم المالية والإفصاح فيها", "Presentation and disclosure"), ias16, glossary]
  }
];
