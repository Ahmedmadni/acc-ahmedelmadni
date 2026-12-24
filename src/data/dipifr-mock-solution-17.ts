import type { Bilingual, MockQuestionSolution } from "../lib/dipifr-mock-types";

const b = (ar: string, en: string): Bilingual => ({ ar, en });
const n = (value: string) => b(value, value);
const m = (id: string, marks: number, ar: string, en: string) => ({ id, marks, text: b(ar, en) });
const l = (standard: string, slug: string, ar: string, en: string) => ({ standard, href: "/library/standards/" + slug, title: b(ar, en) });
const g = { standard: "Glossary", href: "/library/glossary", title: b("فهرس المصطلحات", "Terminology index") };

export const paper17Solutions: MockQuestionSolution[] = [
  { questionId: "q1", parts: [{ partId: "q1a", show: [
    b("1. تبدأ السيطرة في 1 يوليو؛ ندرج نتائج Juniper عن الأشهر الستة التالية. الإيراد 9,600 × 6/12 = 4,800؛ تكلفة المبيعات 5,600 × 6/12 = 2,800؛ مصروفات التوزيع 800 × 6/12 = 400؛ المصروفات الإدارية 900 × 6/12 + 160 = 610؛ تكاليف التمويل 80 × 6/12 = 40؛ الضريبة 400 × 6/12 = 200. ربح الفترة بعد الاستحواذ = 750.", "1. Control starts on 1 July; take six months of Juniper's results. Revenue 9,600 × 6/12 = 4,800; cost of sales 5,600 × 6/12 = 2,800; distribution 800 × 6/12 = 400; administration 900 × 6/12 + 160 = 610; finance 80 × 6/12 = 40; tax 400 × 6/12 = 200. Post-acquisition profit = 750."),
    b("2. بيع المخزون الموجود في تاريخ الاستحواذ إلى أطراف خارج المجموعة: تضاف زيادة القيمة العادلة البالغة 120 كاملةً إلى تكلفة المبيعات. إهلاك إضافي لمعدات المكتب = 320 ÷ 4 × 6/12 = 40 ضمن المصروفات الإدارية. ربح التابعة المعدل = 750 − 120 − 40 = 590.", "2. Acquisition-date inventory sold externally: charge the entire 120 fair-value uplift to cost of sales. Extra office depreciation = 320 ÷ 4 × 6/12 = 40 in administration. Adjusted subsidiary profit = 750 − 120 − 40 = 590."),
    b("3. تلغى إيرادات الدعم الفني 160 للأم ومصروف الإدارة 160 للتابعة؛ لا يبقى أصل ولا ربح غير محقق. تبقى تكاليف تنفيذ الخدمة الفعلية التي تحملتها الأم.", "3. Eliminate parent's 160 technical-support revenue and subsidiary's matching administration charge of 160; no surviving asset or unrealised profit. Retain the parent's actual service delivery costs."),
    b("4. القرض الداخلي: يُلغى دخل الفائدة لدى الأم البالغ 90 ويُستبعد مبلغ 90 من تكاليف المشروع المرسملة لدى التابعة، وليس من مصروف التمويل لدى التابعة. ثم ترسمل تكلفة التمويل الخارجي المؤهلة 72: مدين مشروع تحت الإنشاء 72، دائن مصروف التمويل 72. صافي خفض المشروع 18. لا إهلاك قبل الجاهزية؛ لا تدخل الفائدة بين شركات المجموعة في الربح المجمع.", "4. Internal loan: remove parent's 90 interest income against 90 capitalised in subsidiary's project, NOT against subsidiary finance expense. Capitalise qualifying external borrowing cost 72: Dr construction in progress 72, Cr finance expense 72. Net project reduction 18. No depreciation before availability; internal interest is not consolidated profit."),
    b("5. الإيراد 18,000 + 4,800 − 160 = 22,640؛ تكلفة المبيعات 10,500 + 2,800 + 120 = 13,420؛ مجمل الربح 9,220؛ التوزيع 1,000 + 400 = 1,400؛ الإدارة 1,500 + 610 − 160 + 40 = 1,990؛ الربح التشغيلي = 5,830.", "5. Revenue 18,000 + 4,800 − 160 = 22,640; cost of sales 10,500 + 2,800 + 120 = 13,420; gross profit 9,220; distribution 1,000 + 400 = 1,400; administration 1,500 + 610 − 160 + 40 = 1,990; operating profit = 5,830."),
    b("6. صافي فئة الاستثمار صفر بعد استبعاد دخل الفائدة الداخلي؛ الربح قبل التمويل وضريبة الدخل 5,830. مصروف التمويل 300 + 40 − 72 = 268؛ الربح قبل الضريبة 5,562؛ الضريبة 900 + 200 = 1,100؛ الربح 4,462.", "6. Investing category nil after eliminating internal interest income; profit before financing and income taxes 5,830. Finance expense 300 + 40 − 72 = 268; profit before tax 5,562; tax 900 + 200 = 1,100; profit 4,462."),
    b("7. الحصص غير المسيطرة = 20% × 590 = 118؛ مالكو الأم = 4,462 − 118 = 4,344. تحقق مستقل: ربح الأم 3,890 + ربح التابعة المعدل 590 − دخل الفائدة الداخلي 90 + التمويل الخارجي المرسمل 72 = 4,462. مالكو الشركة الأم 3,890 + 80% × 590 − 90 + 72 = 4,344؛ الفرق بين الربح وتوزيعه صفر.", "7. NCI = 20% × 590 = 118; owners = 4,462 − 118 = 4,344. Independent check: parent profit 3,890 + adjusted subsidiary 590 − internal interest income 90 + external interest capitalised 72 = 4,462. Parent owners 3,890 + 80% × 590 − 90 + 72 = 4,344; profit attribution residual zero.")
  ], tables: [{ title: b("قائمة الربح أو الخسارة المجمعة — 20X7 (ألف وحدة نقدية)", "Consolidated statement of profit or loss — 20X7 (CU'000)"),
    headers: [b("البند", "Item"), b("المبلغ", "Amount")], rows: [
      [b("الإيراد", "Revenue"), n("22,640")],
      [b("تكلفة المبيعات", "Cost of sales"), n("(13,420)")],
      [b("مجمل الربح", "Gross profit"), n("9,220")],
      [b("مصروف التوزيع", "Distribution expenses"), n("(1,400)")],
      [b("مصروف الإدارة", "Administrative expenses"), n("(1,990)")],
      [b("الربح التشغيلي", "Operating profit"), n("5,830")],
      [b("فئة الاستثمار", "Investing category"), n("–")],
      [b("الربح قبل التمويل وضريبة الدخل", "Profit before financing and income taxes"), n("5,830")],
      [b("مصروف التمويل", "Finance expense"), n("(268)")],
      [b("الربح قبل الضريبة", "Profit before tax"), n("5,562")],
      [b("مصروف الضريبة", "Income tax expense"), n("(1,100)")],
      [b("ربح السنة", "Profit for the year"), n("4,462")],
      [b("مالكو الأم", "Owners of parent"), n("4,344")],
      [b("الحصص غير المسيطرة", "Non-controlling interests"), n("118")]
    ] }],
    explain: [
      b("IFRS 10:20،B86(c)،B88،B94: يبدأ إدراج نتائج التابعة من تاريخ السيطرة؛ تُدرج 100% من النتائج ذات الصلة، وتُحذف المعاملات الداخلية. يستند نصيب الحصص غير المسيطرة إلى ربح التابعة بعد تعديلات القيمة العادلة؛ رسوم الخدمة الحقيقية على التابعة تؤثر في نصيبها، بينما حذف الإيراد والمصروف لا يغير ربح المجموعة ككل. تُنسَب رسملة التمويل الخارجي وإزالة دخل الفائدة الداخلي إلى الشركة الأم، ولا تُعدّلان ربح التابعة في هذه الوقائع.", "IFRS 10:20, B86(c), B88, B94: consolidate 100% of relevant subsidiary results from control and eliminate intragroup transactions. NCI is based on subsidiary results after fair-value adjustments; the actual service charge affects its share, while elimination of matching income/expense leaves group profit unchanged. External finance and internal interest corrections relate to parent results and do not adjust subsidiary profit on these facts."),
      b("IFRS 3:18 وIAS 2:34 وIAS 16:55–56: تعكس التكلفة عند البيع القيمة العادلة في تاريخ الاستحواذ، ويحسب الإهلاك اللاحق على الأساس المعدل خلال فترة السيطرة. IAS 23:8،10–13،17،22: تُرسمل تكاليف الاقتراض الخارجي المؤهلة والمنسوبة مباشرة إلى أصل يتطلب فترة زمنية طويلة ليصبح جاهزًا؛ على مستوى المجموعة لا تمثل فائدة داخلية تكلفة اقتراض خارجية. IFRS 18:47،52–69: تُعرض الإيرادات والمصروفات في الفئات المناسبة، ويُعرض المجموعان الفرعيان الإلزاميان المحددان.", "IFRS 3:18, IAS 2:34 and IAS 16:55–56: cost on sale reflects acquisition-date fair value and subsequent depreciation uses adjusted basis over the control period. IAS 23:8,10–13,17,22: capitalise external borrowing costs directly attributable to the qualifying asset; internal interest is not an external cost to the group. IFRS 18:47,52–69: classify income/expense in relevant categories and present the specified mandatory subtotals.")
    ], marking: [
      m("p17-q1a-01",1,"فترة السيطرة ستة أشهر ودمج كامل","Six-month control period and full consolidation"),
      m("p17-q1a-02",1,"إيراد التابعة 4,800","Subsidiary revenue 4,800"),
      m("p17-q1a-03",1,"تكلفة التابعة 2,800","Subsidiary cost 2,800"),
      m("p17-q1a-04",1,"المصروفات الإدارية للتابعة 610 بما فيها البند غير المتكرر","Subsidiary administration 610 including exceptional"),
      m("p17-q1a-05",1,"توزيع 400 وتمويل 40 وضريبة 200","Distribution 400, finance 40 and tax 200"),
      m("p17-q1a-06",1,"ربح التابعة بعد الاستحواذ 750","Post-acquisition subsidiary profit 750"),
      m("p17-q1a-07",1,"زيادة تكلفة المخزون 120 المباعة بالكامل","120 inventory uplift fully expensed"),
      m("p17-q1a-08",1,"الإهلاك الإضافي في الإدارة 40","Additional administration depreciation 40"),
      m("p17-q1a-09",1,"ربح التابعة المعدل 590","Adjusted subsidiary profit 590"),
      m("p17-q1a-10",1,"حذف إيراد الدعم 160","Remove support revenue 160"),
      m("p17-q1a-11",1,"حذف مصروف الإدارة 160","Remove administration charge 160"),
      m("p17-q1a-12",1,"حذف دخل الفائدة 90 وليس مصروفًا لدى التابعة","Eliminate 90 interest income, not subsidiary expense"),
      m("p17-q1a-13",1,"إلغاء 90 من المشروع","Remove 90 from project"),
      m("p17-q1a-14",1,"رسملة التمويل الخارجي 72","Capitalise external finance 72"),
      m("p17-q1a-15",1,"خفض المشروع 18 وعدم إهلاك المشروع","Project decreases 18; no project depreciation"),
      m("p17-q1a-16",1,"الإيراد النهائي 22,640","Final revenue 22,640"),
      m("p17-q1a-17",1,"تكلفة المبيعات 13,420 ومجمل 9,220","Cost 13,420 and gross profit 9,220"),
      m("p17-q1a-18",1,"التوزيع 1,400 والإدارة 1,990","Distribution 1,400 and administration 1,990"),
      m("p17-q1a-19",1,"الربح التشغيلي 5,830","Operating profit 5,830"),
      m("p17-q1a-20",1,"لا دخل استثمار وربح قبل التمويل والضريبة 5,830","Nil investing income and 5,830 before financing/tax"),
      m("p17-q1a-21",1,"التمويل 268","Finance expense 268"),
      m("p17-q1a-22",1,"الربح قبل الضريبة 5,562","Profit before tax 5,562"),
      m("p17-q1a-23",1,"الضريبة 1,100","Tax 1,100"),
      m("p17-q1a-24",1,"ربح السنة 4,462","Profit for year 4,462"),
      m("p17-q1a-25",1,"توزيع 118 و4,344 ومجموع صحيح","Attribution 118 and 4,344, correct sum")
    ], traps: [
      b("لا تضرب بنود التابعة في 80%؛ تستعمل 80% للتوزيع فقط. لا تنصف رسوم الخدمة البالغة 160 لأنه حدث بعد الاستحواذ كله.", "Do not multiply subsidiary lines by 80%; use ownership only for attribution. Do not halve the 160 charge occurring entirely after acquisition."),
      b("لا تخصم 90 من مصروف التمويل المجمع: الفائدة الداخلية رُسملت في الأصل. احذفها من المشروع ثم رسمل 72 من التمويل الخارجي، دون إنشاء إيراد أو رصيد وهمي.", "Do not deduct 90 from consolidated finance expense: internal interest was capitalised. Remove it from the project, then capitalise 72 external interest without creating fictitious income or balance.")
    ]
  }], links: [l("IFRS 10","ifrs-10","القوائم المالية الموحدة","Consolidated financial statements"),l("IFRS 3","ifrs-3","تجميع الأعمال","Business combinations"),l("IAS 23","ias-23","تكاليف الاقتراض","Borrowing costs"),l("IAS 16","ias-16","العقارات والآلات والمعدات","Property, plant and equipment"),l("IAS 2","ias-2","المخزون","Inventories"),l("IFRS 18","ifrs-18","العرض والإفصاح","Presentation and disclosure"),g]},
  { questionId: "q2", parts: [
    { partId: "q2a", show: [
      b("1. عند بدء الإيجار قيمة حق الاستخدام 480 وأساسه الضريبي صفر: فرق مؤقت خاضع للضريبة 480 والتزام ضريبة مؤجلة 120. قيمة التزام الإيجار 480 وأساسه الضريبي صفر: فرق قابل للخصم 480 وأصل ضريبة مؤجلة 120، مع توافر أرباح كافية خاضعة للضريبة.", "1. At commencement ROU carrying amount 480, tax base nil: taxable temporary difference 480; DTL 120. Lease liability carrying amount 480, tax base nil: deductible temporary difference 480; DTA 120, with probable sufficient taxable profit."),
      b("2. القيد الأولي للضريبة: مدين أصل ضريبة مؤجلة 120، دائن التزام ضريبة مؤجلة 120. لا يطبق استثناء الاعتراف الأولي بسبب الفرقين المتساويين الناشئين في معاملة واحدة. لا أثر صافٍ على الربح عند الاعتراف الأولي.", "2. Initial tax entry: Dr DTA 120 Cr DTL 120. The initial recognition exemption does not apply because the single transaction gives rise to equal taxable and deductible differences. No net initial profit effect."),
      b("3. في نهاية السنة: حق الاستخدام 480 − 80 = 400، الالتزام 480 + 24 − 84 = 420. مع أساس ضريبي صفر لكليهما، التزام الضريبة 400 × 25% = 100 وأصل الضريبة 420 × 25% = 105.", "3. At year end: ROU 480 − 80 = 400; liability 480 + 24 − 84 = 420. With nil tax bases, DTL 400 × 25% = 100 and DTA 420 × 25% = 105."),
      b("4. انخفاض الالتزام المؤجل 20: مدين التزام ضريبة مؤجلة 20، دائن دخل ضريبة مؤجلة 20. انخفاض أصل الضريبة المؤجلة 15: مدين مصروف ضريبة مؤجلة 15، دائن أصل ضريبة مؤجلة 15. صافي دخل الضريبة المؤجلة في الربح أو الخسارة = 5.", "4. DTL decreases 20: Dr DTL 20 Cr deferred tax income 20. DTA decreases 15: Dr deferred tax expense 15 Cr DTA 15. Net deferred tax credit in profit or loss = 5."),
      b("5. يجوز العرض بالصافي هنا لوجود حق قانوني واجب النفاذ في مقاصة أصول والتزامات الضريبة الحالية والضريبة المؤجلة تخص المنشأة نفسها والسلطة نفسها. يُعرض صافي أصل الضريبة المؤجلة 5 وغير متداول؛ لا يلغي ذلك القياس المنفصل للفرقين.", "5. Offset here since legally enforceable current-tax offset rights exist and deferred taxes relate to the same entity and authority. Present net non-current DTA 5; this does not eliminate separate measurement of the differences.")
    ], explain: [
      b("IAS 12:15،22A،24: تمنع تعديلات المعاملة الواحدة تطبيق إعفاء الاعتراف الأولي على معاملات تنشئ فروقاً خاضعة وقابلة للخصم متساوية، مثل الإيجار ضمن الوقائع المحددة. IAS 12:47،58،74: معدلات نافذة، يُعترف بالضريبة في الربح أو الخسارة إلا إذا نشأت عن معاملة معترف بها خارجهما، والمقاصة بشروط الحق القانوني والسلطة والمنشأة.", "IAS 12:15,22A,24: single-transaction amendments prevent application of the initial recognition exemption when equal taxable and deductible temporary differences arise, as for the lease on these facts. IAS 12:47,58,74: enacted rates; tax follows underlying profit or loss/other recognition; offset only with the specified legal-right/authority/entity criteria.")
    ], marking: [
      m("p17-q2a-01",1,"فرق مؤقت خاضع للضريبة للأصل 480 والتزام مؤجل 120","Taxable asset difference 480 and DTL 120"),
      m("p17-q2a-02",1,"فرق مؤقت قابل للخصم للالتزام 480 وأصل مؤجل 120","Deductible liability difference 480 and DTA 120"),
      m("p17-q2a-03",2,"استثناء الاعتراف لا ينطبق مع التعديل، والقيد الأولي الصحيح","Exemption inapplicable under amendment; correct initial entry"),
      m("p17-q2a-04",1,"رصيدا الإيجار 400 و420","Closing lease balances 400 and 420"),
      m("p17-q2a-05",1,"التزام الضريبة المؤجلة 100 (DTL)","DTL 100"),
      m("p17-q2a-06",1,"أصل الضريبة المؤجلة 105 (DTA)","DTA 105"),
      m("p17-q2a-07",1,"قيد خفض الضريبة المؤجلة 20 و15","Closing tax release entries 20 and 15"),
      m("p17-q2a-08",1,"دخل ضريبي صافٍ 5","Net deferred tax credit 5"),
      m("p17-q2a-09",1,"شروط المقاصة وعرض أصل صافٍ 5","Offset conditions and net DTA 5")
    ], traps: [b("عدم تأثر الربح عند بدء الإيجار لا يعني انعدام الضريبة المؤجلة؛ لا تستبعد أصل الضريبة المؤجلة والتزامها بسبب تساويهما فقط.", "No profit effect at inception does not mean no deferred tax; do not omit DTA and DTL merely because equal.")] },
    { partId: "q2b", show: [
      b("1. تصنف Spruce Loom المعاملة على أنها دفع على أساس الأسهم تُسوّى بأدوات حقوق الملكية؛ تتلقى الخدمة ولا تتحمل التزاماً بالسداد. الأم تسدد بأدوات حقوق ملكيتها الخاصة؛ قياس تاريخ المنح CU6 وليس سعر السهم CU9 عند الاستحقاق.", "1. Spruce Loom classifies as equity-settled: it receives services but has no settlement obligation. Parent settles in its own equity instruments; use grant-date CU6, not vesting share price CU9."),
      b("2. 20X5: المبلغ التراكمي = 135 × 200 × 6 × 1/3 = 54,000؛ المصروف 54,000.", "2. 20X5: cumulative = 135 × 200 × 6 × 1/3 = 54,000; expense 54,000."),
      b("3. 20X6: المبلغ التراكمي = 126 × 200 × 6 × 2/3 = 100,800؛ المصروف = 100,800 − 54,000 = 46,800.", "3. 20X6: cumulative = 126 × 200 × 6 × 2/3 = 100,800; expense = 100,800 − 54,000 = 46,800."),
      b("4. 20X7: المبلغ النهائي = 120 × 200 × 6 = 144,000؛ المصروف = 144,000 − 100,800 = 43,200. إجمالي الأسهم المكتسبة 24,000. شرط الخدمة غير سوقي، فيُعدّل عدد الأسهم المتوقع استحقاقها حتى يطابق العدد المستحق فعليًا.", "4. 20X7: final cumulative = 120 × 200 × 6 = 144,000; expense = 144,000 − 100,800 = 43,200. Shares vested = 24,000. Service is a non-market condition; revise expected number to actual."),
      b("5. قيد التابعة كل سنة: مدين مصروف إداري، دائن مساهمة من الأم في حقوق الملكية بمبلغ مصروف السنة. في دفاتر الأم: مدين استثمار في التابعة، دائن حقوق ملكية بالمبلغ نفسه. عند إصدار الأسهم، أي إعادة تصنيف داخل حقوق الملكية لا تنشئ مصروفاً جديداً.", "5. Subsidiary annually: Dr administration expense, Cr parent capital contribution in equity for annual charge. Parent: Dr investment in subsidiary, Cr equity for the same amount. Share issue may reclassify within equity without a fresh expense."),
      b("6. في المجموعة تلغى مساهمة الأم داخل حقوق ملكية التابعة مقابل الزيادة في الاستثمار، وتبقى مصروفات خدمات الموظفين مقابل حقوق ملكية المجموعة بالقيم ذاتها.", "6. On consolidation eliminate the subsidiary's parent-contribution equity against parent's increased investment; employee service expense and group equity remain at those same amounts.")
    ], explain: [
      b("IFRS 2:10–15،19–20،23،43A–43C وB53–B54: على الكيان المتلقي تحديد المعالجة بناءً على التزامه؛ إذا لم يلتزم بتسوية المعاملة، يستخدم أساس حقوق الملكية. وتسجل الأم التي تمنح أسهمها الخاصة لموظفي التابعة مساهمة في الاستثمار. شرط خدمة غير سوقي يؤثر على العدد فقط إلى تاريخ الاستحقاق؛ لا يُعاد قياس القيمة العادلة في تاريخ المنح للمعاملات المسوّاة بحقوق الملكية.", "IFRS 2:10–15,19–20,23,43A–43C and B53–B54: the recipient classifies based on its own settlement obligation; no obligation leads to equity-settled treatment. Parent granting own shares to subsidiary employees records investment contribution. Non-market service conditions affect quantity until vesting; equity grant-date values are not remeasured.")
    ], marking: [
      m("p17-q2b-01",2,"تصنيف المعاملة في دفاتر التابعة والأم على أنها مسوّاة بحقوق الملكية وسبب عدم الالتزام","Equity classification of subsidiary and parent with no recipient obligation"),
      m("p17-q2b-02",1,"تثبيت CU6 وعدم استخدام CU9","Grant-date CU6, not CU9"),
      m("p17-q2b-03",1,"54,000 سنة أولى","54,000 year one"),
      m("p17-q2b-04",1,"تراكمي 100,800 ومصروف 46,800","100,800 cumulative and 46,800 expense"),
      m("p17-q2b-05",1,"144,000 ومصروف 43,200","144,000 cumulative and 43,200 expense"),
      m("p17-q2b-06",1,"24,000 سهم وشرط الخدمة غير السوقي","24,000 shares and non-market service condition"),
      m("p17-q2b-07",1,"قيد مصروف ومساهمة في التابعة","Subsidiary expense/contribution entry"),
      m("p17-q2b-08",1,"قيد استثمار وحقوق ملكية الأم","Parent investment/equity entry"),
      m("p17-q2b-09",1,"حذف المساهمة والاستثمار في التجميع مع بقاء المصروف","Consolidation contribution/investment elimination; retain expense")
    ], traps: [b("لا تتخذ من عدم السداد النقدي من التابعة سببًا لعدم الاعتراف بمصروف الموظفين، ولا تسجل المصروف مرتين في المجموعة.", "No cash settlement by subsidiary does not mean no employee expense, and do not double-charge it in the group.")] },
    { partId: "q2c", show: [
      b("1. الكفاءة المهنية والعناية الواجبة: التحقق من نسخة IAS 12 النافذة وتطبيقها على الوقائع، وعدم اعتماد جواب آلي لمجرد الثقة بصياغته أو نجاحه السابق.", "1. Professional competence and due care: verify the operative IAS 12 requirements and apply them to the facts; do not approve an automated answer because of confident prose or past success."),
      b("2. النزاهة والسلوك المهني: تقديم معلومات قد تكون مضللة أو غير متوافقة مع المعيار يعرّض مستخدمي القوائم لاتخاذ قرارات خاطئة. ضغط الموعد قد يضعف الموضوعية؛ لا يجعل الخطأ مقبولاً.", "2. Integrity and professional behaviour: filing possibly misleading/non-compliant information risks stakeholder harm. Deadline pressure may impair objectivity; it does not justify error."),
      b("3. أوقف اعتماد القيد الآلي، احصل على نص المعايير الحالي وتحقق من الحساب بنفسك، واطلب مراجعة مستقلة من الزميل المؤهل مع تحديد مسؤولية الموافقة.", "3. Hold automated approval, obtain current standards, independently recalculate and request qualified peer review with clear approval responsibility."),
      b("4. وثّق مصدر النص وحساب المعاملة وسبب تغيير القيد ونتيجة المراجعة؛ أخبر الإدارة قبل الموعد، واتفق على تأجيل أو تصحيح ضمن الإجراءات إن تعذر التحقق.", "4. Document the standard version, calculation, journal correction rationale and review; notify management before the deadline and arrange delay or correction through applicable procedures if verification is incomplete."),
      b("5. لا تعتمد قيدًا تعلم أنه مضلل، ولا تربط اسمك به. صعّد الأمر إلى المسؤولين عن الحوكمة وفق سياسات المنشأة، وراع السرية إذا استشرت خبيراً خارجياً.", "5. Do not approve or associate with a journal known to be misleading. Escalate through governance channels as needed and respect confidentiality if consulting an external expert.")
    ], explain: [b("المبادئ الأساسية لقواعد IESBA/ACCA تتطلب النزاهة والموضوعية والكفاءة والعناية والسرية والسلوك المهني. مسؤولية المحاسب لا تنتقل إلى النظام الآلي؛ حدّد التهديد وقيّمه واتخذ إجراءً لمعالجته أو ارفض المهمة عند تعذر خفضه إلى مستوى مقبول.", "IESBA/ACCA fundamental principles require integrity, objectivity, competence/due care, confidentiality and professional behaviour. Accountability does not transfer to an automated system; identify, evaluate and address threats or decline if not reduced to an acceptable level.")],
    marking: [
      m("p17-q2c-01",1,"الكفاءة والعناية وتطبيق النسخة النافذة","Competence and due care with applicable standard"),
      m("p17-q2c-02",1,"النزاهة والموضوعية وتهديد ضغط الموعد","Integrity, objectivity and deadline threat"),
      m("p17-q2c-03",1,"تعليق القيد والتحقق ومراجعة مختصة","Hold, verify and obtain competent review"),
      m("p17-q2c-04",1,"توثيق وإبلاغ الإدارة ومعالجة الموعد","Document, inform management and address deadline"),
      m("p17-q2c-05",1,"رفض المضلل والتصعيد مع السرية","Refuse misleading approval, escalate confidentially")
    ], traps: [b("لا تسرد المبادئ وحدها؛ اربط كل مبدأ بحقيقة وخطوة عملية. لا تحمل البرنامج مسؤولية القرار.", "Do not merely list principles; link each to a fact and practical action. Software is not responsible for the approval.")] }
  ], links: [l("IAS 12","ias-12","ضرائب الدخل","Income taxes"),l("IFRS 2","ifrs-2","الدفع على أساس الأسهم","Share-based payment"),g]},
  { questionId: "q3", parts: [
    { partId: "q3a", show: [
      b("1. Cedar Span مؤجّر وسيط: يظل طرفًا مستأجرًا في عقد الإيجار الرئيسي. يصنف عقد الإيجار من الباطن بالنسبة إلى أصل حق الاستخدام في العقد الرئيسي، لا العمر الاقتصادي للمستودع الأصلي. يمتد طوال عمر حق الاستخدام المتبقي، وهو أربع سنوات، ومن ثم ينقل تقريبًا كل المخاطر والمنافع المرتبطة به: إيجار تمويلي.", "1. Cedar Span is an intermediate lessor: the head lease remains as lessee. Classify the sublease by reference to the right-of-use asset from the head lease, not the warehouse's underlying economic life. It covers the entire four remaining years, transferring substantially all related risks and rewards: finance sublease."),
      b("2. صافي الاستثمار = 110 × 3.54595 = 390.0545. القيمة الدفترية للحق 420؛ خسارة عند بدء التأجير من الباطن قدرها 29.9455. القيد: مدين صافي استثمار في التأجير 390.0545، مدين خسارة 29.9455، دائن أصل حق الاستخدام 420. لا يُلغى التزام العقد الرئيسي 410؛ يبقى التزاماً تعاقدياً مستقلاً.", "2. Net investment = 110 × 3.54595 = 390.0545. ROU carrying amount 420; inception loss 29.9455. Dr net investment in sublease 390.0545, Dr loss 29.9455, Cr ROU asset 420. Do not remove head lease liability 410; it remains an independent contractual obligation."),
      b("3. دخل تمويل الإيجار من الباطن = 390.0545 × 5% = 19.5027 (بأربع منازل عشرية، والمبالغ بألف وحدة نقدية)؛ مدين صافي الاستثمار ودائن دخل التمويل 19.5027؛ عند قبض 110 مدين نقدية، دائن صافي الاستثمار 110. الرصيد آخر 20X7 = 390.0545 + 19.5027 − 110 = 299.5572 (299.56 عند العرض بمنزلتين).", "3. Sublease finance income = 390.0545 × 5% = 19.5027 (four decimals in CU'000); Dr net investment, Cr finance income 19.5027; on receipt 110 Dr cash Cr net investment 110. End-20X7 balance = 390.0545 + 19.5027 − 110 = 299.5572 (299.56 at two decimals)."),
      b("4. في العقد الرئيسي: تكلفة التمويل = 410 × 6% = 24.60؛ مدين مصروف تمويل ودائن التزام 24.60. مدين التزام 108 ودائن نقدية 108. التزام نهاية السنة = 410 + 24.60 − 108 = 326.60. لا يستمر إهلاك أصل حق الاستخدام الذي أُلغي الاعتراف به بالكامل.", "4. Head lease financing expense = 410 × 6% = 24.60; Dr finance expense Cr liability 24.60. Dr liability 108 Cr cash 108. Closing liability = 410 + 24.60 − 108 = 326.60. No continued depreciation of the derecognised entire ROU asset."),
      b("5. لا تجوز المقاصة لمجرد ارتباط التدفقات النقدية بعقود إيجار؛ يُعرض صافي الاستثمار ضمن الأصول ويُعرض الالتزام على حدة. أثر الربح أو الخسارة قبل أي بنود أخرى: −29.9455 + 19.5027 − 24.6000 = خسارة 35.0428.", "5. Do not offset simply because both cash flows arise from leases; present net investment as an asset and separate liability. Profit or loss effect excluding other items: −29.9455 + 19.5027 − 24.6000 = loss 35.0428.")
    ], explain: [b("IFRS 16:B58،61–67،75–76: يصنف المؤجّر الوسيط عقد الإيجار من الباطن بالرجوع إلى أصل حق الاستخدام، إلا إذا عولج العقد الرئيسي كإيجار قصير الأجل مع الإعفاء. الإيجار التمويلي ينتج صافي استثمار وإيراد تمويل يحقق معدل عائد دوري ثابت. IFRS 16:36: التزام العقد الرئيسي يستمر بالفائدة والتسويات المتعاقد عليها.", "IFRS 16:B58,61–67,75–76: intermediate lessor classifies sublease by reference to ROU unless head lease qualifies for elected short-term exemption. Finance lease creates net investment and finance income at a constant periodic return. IFRS 16:36: head lease liability continues under interest and contractual settlements.")],
    marking: [
      m("p17-q3a-01",2,"التصنيف بالرجوع إلى حق الاستخدام لا عمر الأصل، والنتيجة إيجار تمويلي","ROU reference, not underlying life; finance classification"),
      m("p17-q3a-02",1,"صافي استثمار 390.0545","Net investment 390.0545"),
      m("p17-q3a-03",1,"خسارة 29.9455 وقيد إلغاء الاعتراف بحق الاستخدام","29.9455 loss and ROU derecognition entry"),
      m("p17-q3a-04",1,"استمرار التزام العقد الرئيسي","Retain head lease liability"),
      m("p17-q3a-05",1,"دخل تمويل 19.5027","Finance income 19.5027"),
      m("p17-q3a-06",1,"تحصيل 110 ورصيد 299.5572","Receipt 110 and balance 299.5572"),
      m("p17-q3a-07",1,"مصروف تمويل 24.60","Finance expense 24.60"),
      m("p17-q3a-08",1,"دفعة 108 ورصيد 326.60","Payment 108 and closing liability 326.60"),
      m("p17-q3a-09",1,"وقف إهلاك حق الاستخدام وعرض الأصل والالتزام منفصلين","Stop ROU depreciation and separate gross presentation")
    ], traps: [b("لا تستخدم عمر المستودع 20 عاماً لاختبار التصنيف؛ لا تلغ التزام العقد الرئيسي لمجرد نقل حق الاستخدام للغير.", "Do not use the warehouse's 20-year life in the classification test; do not derecognise the head liability merely because the ROU transfers to another entity.")] },
    { partId: "q3b", show: [
      b("1. تغير جوهري يقع ضمن سيطرة المستأجر يجعل ممارسة خيار التجديد مؤكدة بدرجة معقولة؛ تُدرج السنتان الإضافيتان اللتان يشملهما الخيار في مدة الإيجار المتبقية لتصبح أربع سنوات. يعاد قياس الالتزام على أساس الدفعات الثابتة بمعدل خصم مُعدّل عند إعادة التقييم.", "1. Significant event within lessee control makes exercise of renewal reasonably certain; include two optional years, giving four remaining years. Remeasure the liability using fixed payments at a revised discount rate at reassessment."),
      b("2. الالتزام المعدل = 100 × 3.46511 = 346.511 ≈ 346.51؛ زيادة = 166.511. مدين أصل حق الاستخدام 166.511، دائن التزام الإيجار 166.511. حق الاستخدام المعدل = 160 + 166.511 = 326.511.", "2. Revised liability = 100 × 3.46511 = 346.511 ≈ 346.51; increase 166.511. Dr ROU asset 166.511, Cr lease liability 166.511. Revised ROU = 160 + 166.511 = 326.511."),
      b("3. الفائدة لعام 20X7 = 346.511 × 6% = 20.79066 ≈ 20.79. مدين مصروف تمويل ودائن التزام 20.79؛ تسجيل سداد الدفعة الثابتة: مدين التزام 100، دائن نقدية 100. الالتزام الختامي = 267.30166 ≈ 267.30.", "3. 20X7 interest = 346.511 × 6% = 20.79066 ≈ 20.79. Dr finance expense Cr liability 20.79; fixed rent payment Dr liability 100 Cr cash 100. Closing liability = 267.30166 ≈ 267.30."),
      b("4. إهلاك حق الاستخدام على أربع سنوات متبقية = 326.511 ÷ 4 = 81.62775 ≈ 81.63؛ مدين مصروف إهلاك، دائن مجمع الإهلاك. رصيد الأصل 244.88325 ≈ 244.88. لا تؤثر إعادة القياس فورًا في الربح أو الخسارة لأن الزيادة تقابل الأصل.", "4. Depreciation over four remaining years = 326.511 ÷ 4 = 81.62775 ≈ 81.63; Dr depreciation Cr accumulated depreciation. Closing ROU 244.88325 ≈ 244.88. No immediate remeasurement profit effect as increase adjusts the asset.")
    ], explain: [b("IFRS 16:18–21،39–40،26،32: يُعاد تقييم الخيارات عند وقوع حدث جوهري ضمن سيطرة المستأجر، وإعادة القياس بمعدل خصم مُعدّل عندما تتغير مدة الإيجار، مع تعديل الأصل. تكون مدة الإهلاك المتبقية هي الأقصر من العمر النافع أو مدة العقد إذا لم تنتقل الملكية ولم تكن ممارسة خيار الشراء مؤكدة بدرجة معقولة.", "IFRS 16:18–21,39–40,26,32: reconsider options following significant events under lessee control; remeasure with revised discount rate when term changes and adjust ROU. Remaining depreciation uses shorter useful life or lease term absent ownership transfer/reasonably certain purchase.")],
    marking: [
      m("p17-q3b-01",2,"حدث مهم داخل السيطرة وتأكيد التجديد وأربع سنوات","Significant controllable event, reasonably certain renewal, four years"),
      m("p17-q3b-02",1,"معدل خصم مُعدّل 6%","Revised 6% discount rate"),
      m("p17-q3b-03",1,"التزام 346.51","Liability 346.51"),
      m("p17-q3b-04",1,"قيد زيادة 166.51","Increase entry 166.51"),
      m("p17-q3b-05",1,"حق استخدام 326.51","Revised ROU 326.51"),
      m("p17-q3b-06",1,"فائدة 20.79 وقيد الدفعة 100","Interest 20.79 and payment 100 entries"),
      m("p17-q3b-07",1,"التزام ختامي 267.30","Closing liability 267.30"),
      m("p17-q3b-08",1,"إهلاك 81.63 وأصل ختامي 244.88","Depreciation 81.63 and closing ROU 244.88")
    ], traps: [b("لا تستخدم المعدل الأصلي عند تغير مدة العقد ولا تعالج الزيادة مباشرة كمصروف. لا تبدأ الإهلاك من جديد على العمر الاقتصادي الكلي.", "Do not use original rate when lease term changes or immediately expense the increase. Do not restart depreciation over entire economic life.")] },
    { partId: "q3c", show: [
      b("1. الدفعة المرتبطة بالإنتاج = CU2 × 8,000 = CU16,000 أي 16 بالألف. لا تُدرج الدفعات المتغيرة القائمة فقط على الاستخدام ضمن الالتزام؛ يُعترف بها كمصروف عند حدوث الاستخدام لعدم وجود أصل مؤهل: مدين مصروف إيجار متغير 16، دائن نقدية أو مستحقات 16.", "1. Production-based payment = CU2 × 8,000 = CU16,000, i.e. 16 in thousands. Pure usage rentals are excluded from liability; expense when usage occurs since no qualifying asset: Dr variable lease expense 16, Cr cash or payable 16."),
      b("2. لا تُدرج دفعات الإنتاج المتوقعة خلال مدة التجديد ضمن الأصل أو الالتزام؛ ولا تغير أرقام الدفعات الثابتة في (b).", "2. Do not include forecast production rentals during renewal in asset or liability; fixed-payment figures in (b) remain unchanged."),
      b("3. لو اعتمدت الدفعات على مؤشر أو معدل (مثل مؤشر الأسعار)، تُدرج أولاً على أساس قيمة المؤشر أو المعدل عند بدء الإيجار، لا توقعات تغيره مستقبلاً.", "3. If payments depend on an index or rate (e.g. price index), include them initially using that index/rate at commencement, not forecasts of future changes."),
      b("4. عند تغير التدفقات التعاقدية بسبب تغير المؤشر/المعدل يعاد قياس الالتزام، ويعدل حق الاستخدام، وعادة يستخدم معدل الخصم غير المعدل إلا إذا تغيرت الدفعات بسبب معدل فائدة عائم، فيستخدم معدل خصم مُعدّل. لا قيد لمجرد توقع تغير المؤشر.", "4. When contractual cash flows change due to index/rate changes, remeasure liability and adjust ROU, normally at unchanged discount rate except for floating-interest-rate changes, when a revised rate is used. No entry for merely expected index changes.")
    ], explain: [b("IFRS 16:27(b)،38(b)،42(b)،43: المدفوعات المعتمدة على مؤشر أو معدل تختلف عن المدفوعات المتغيرة بسبب استخدام الأصل؛ يعترف بالأخيرة عند وقوع حدث الدفع وفق المعالجة المناسبة، أما الأولى فيُعاد قياس الالتزام عند تغير التدفقات النقدية التعاقدية فعليًا.", "IFRS 16:27(b),38(b),42(b),43: index/rate-dependent rentals differ from variable usage rents; recognise latter on triggering event as appropriate, while remeasure liabilities for former when cash flows actually change.")],
    marking: [
      m("p17-q3c-01",1,"استبعاد دفعات الاستخدام من الالتزام","Exclude usage payments from liability"),
      m("p17-q3c-02",1,"الحساب 16 ألفاً والقيد مصروف","16 thousand and expense entry"),
      m("p17-q3c-03",1,"عدم رسملة التوقعات أو تعديل حساب (b)","No forecast capitalisation or adjustment of (b)"),
      m("p17-q3c-04",1,"المؤشر أو المعدل أولياً في تاريخ البدء","Initial index/rate at commencement"),
      m("p17-q3c-05",1,"إعادة القياس فقط عند تغير الدفعات وتعديل الأصل","Remeasure on cash-flow change and adjust asset"),
      m("p17-q3c-06",1,"المعدل دون تعديل عادة واستثناء الفائدة العائمة","Unchanged discount rate normally; floating rate exception")
    ], traps: [b("فصل الدفعات المتغيرة بسبب الاستخدام عن الدفعات التي تعتمد على مؤشر أو معدل؛ لا تعمم استبعاد كل الدفعات المتغيرة.", "Distinguish usage-dependent variable rentals from index/rate payments; do not exclude every variable payment.")] }
  ], links: [l("IFRS 16","ifrs-16","عقود الإيجار","Leases"),g]},
  { questionId: "q4", parts: [
    { partId: "q4a", show: [
      b("1. القرض التزام مالي، وليس منحة بكامله. قيمته العادلة عند الاستلام = 600 × 0.88900 = 533.40. منفعة قرض بفائدة أقل من السوق = 600 − 533.40 = 66.60؛ وتُعامل على أنها منحة حكومية مرتبطة بالأصل، مع توافر التأكد المعقول في الوفاء بالشروط واستلام المساعدة.", "1. Loan is a financial liability, not wholly a grant. Initial fair value = 600 × 0.88900 = 533.40. Below-market benefit = 600 − 533.40 = 66.60; treat as asset-related government grant, with reasonable assurance of receipt/compliance."),
      b("2. مدين نقدية 600، دائن التزام قرض 533.40، دائن دخل مؤجل للمنحة 66.60. اقتناء الآلة: مدين معدات 600، دائن نقدية 600.", "2. Dr cash 600, Cr loan liability 533.40, Cr deferred grant income 66.60. Purchase: Dr equipment 600, Cr cash 600."),
      b("3. 20X7: فائدة فعالة 533.40 × 4% = 21.336 ≈ 21.34؛ مدين مصروف تمويل، دائن التزام. رصيد القرض 554.736 ≈ 554.74. لم تسدد دفعات خلال السنة.", "3. 20X7: effective interest 533.40 × 4% = 21.336 ≈ 21.34; Dr finance expense Cr liability. Loan balance 554.736 ≈ 554.74; no payment during year."),
      b("4. الإهلاك السنوي 600/5 = 120؛ القيمة الدفترية 480. دخل المنحة بطريقة الدخل المؤجل = 66.60/5 = 13.32؛ مدين دخل مؤجل، دائن دخل منحة 13.32. رصيد المنحة المؤجل 53.28. صافي المصروفات في الربح أو الخسارة 120 + 21.34 − 13.32 = 128.02.", "4. Annual depreciation 600/5 = 120; carrying amount 480. Grant income under deferred-income method = 66.60/5 = 13.32; Dr deferred income Cr grant income 13.32. Deferred grant balance 53.28. Net P&L expense 120 + 21.34 − 13.32 = 128.02."),
      b("5. يعرض رصيد القرض وفق أجل السداد؛ تبقى سنتان على السداد في نهاية 20X7، لذا فالالتزام غير متداول. تعرض المنحة المؤجلة بمبلغ 53.28 مع تمييز الجزء المتوقع الاعتراف به خلال سنة 13.32 والباقي 39.96 وفق طبيعة العرض. يُفصح عن السياسة المحاسبية للمنحة وطبيعتها وشروطها.", "5. Loan classification follows maturity; two years remain at end-20X7, non-current. Present deferred grant balance 53.28, distinguishing 13.32 to be released within one year and 39.96 thereafter as appropriate. Disclose grant policy, nature and conditions.")
    ], explain: [b("IAS 20:7،10A،12،24–28،39: تثبت منفعة القرض الحكومي دون سعر السوق كمنحة، ويقاس القرض وفق IFRS 9 ابتداءً ثم بالتكلفة المطفأة. يُعترف بدخل المنحة على أساس منتظم طوال عمر الأصل بالتزامن مع المصروفات ذات الصلة. IAS 16:50،55: إهلاك عند الجاهزية للاستخدام.", "IAS 20:7,10A,12,24–28,39: benefit of below-market government loan is grant; measure loan under IFRS 9 initially and subsequently at amortised cost. Recognise grant systematically over the asset life alongside related expense. IAS 16:50,55: depreciate once available for use.")],
    marking: [
      m("p17-q4a-01",1,"تحديد شرط التأكد المعقول والتمييز بين منحة وقرض","Reasonable assurance and grant/loan distinction"),
      m("p17-q4a-02",1,"قيمة أولية للقرض 533.40","Initial loan 533.40"),
      m("p17-q4a-03",1,"منحة منفعة 66.60","Grant benefit 66.60"),
      m("p17-q4a-04",1,"قيود الاعتراف الأولي والآلة","Initial loan/grant and machine entries"),
      m("p17-q4a-05",1,"فائدة 21.34 ورصيد 554.74","Interest 21.34 and closing loan 554.74"),
      m("p17-q4a-06",1,"إهلاك 120 وأصل 480","Depreciation 120 and asset 480"),
      m("p17-q4a-07",1,"دخل المنحة 13.32 ورصيد 53.28","Grant income 13.32 and balance 53.28"),
      m("p17-q4a-08",1,"أثر ربح أو خسارة −128.02","P&L effect −128.02"),
      m("p17-q4a-09",1,"عرض القرض وإفصاح المنحة","Loan presentation and grant disclosures")
    ], traps: [b("لا تثبت 600 إيرادًا؛ فالمبلغ يجب سداده. ولا تخصم المنحة من الأصل إذا اختارت المنشأة طريقة الدخل المؤجل.", "Do not recognise 600 as income: principal is repayable. Do not deduct grant from asset under the selected deferred-income policy.")] },
    { partId: "q4b", show: [
      b("1. إصدار أسهم مجانية بنسبة 1 إلى 4 يزيد العدد 25% دون موارد جديدة؛ تعاد أعداد الأسهم السابقة إلى أساس قابل للمقارنة بأثر رجعي. العدد الأصلي 2 مليون × 1.25 = 2.5 مليون كما لو كان طوال 20X7 وفترة المقارنة.", "1. One-for-four bonus increases count by 25% without new resources; retrospectively restate prior share counts onto comparable basis. Original 2m × 1.25 = 2.5m as if throughout 20X7 and comparative."),
      b("2. أما 500,000 سهم الصادرة مقابل النقد بالقيمة العادلة من أكتوبر فتدخل فقط بوزن ثلاثة أشهر. التحقق من المقام الذي احتسبه الفريق = 2,500,000 + 500,000 × 3/12 = 2,625,000؛ EPS 630,000 ÷ 2,625,000 = CU0.24 (24 سنتاً)، وهو صحيح.", "2. The 500,000 full-price cash shares issued in October enter only for three months. Check team's denominator: 2,500,000 + 500,000 × 3/12 = 2,625,000; EPS 630,000 ÷ 2,625,000 = CU0.24 (24 cents), correct."),
      b("3. المقارنة تعاد إلى 450,000 ÷ 2,500,000 = CU0.18 (18 سنتاً)، أو 22.5 ÷ 1.25 = 18 سنتاً. لا يجوز الإبقاء على 22.5 سنتاً.", "3. Restate comparative to 450,000 ÷ 2,500,000 = CU0.18 (18 cents), or 22.5 ÷ 1.25 = 18 cents. The 22.5 cents must not be retained."),
      b("4. رغم زيادة الأرباح 40%، زيادة EPS المتسقة = (24−18) ÷18 = 33⅓% فقط؛ زيادة الأسهم المدفوعة وسعت قاعدة الأرباح، ما يفسر اختلاف الاتجاهين. لا توجد أوراق محتملة فتتساوى ربحية السهم الأساسية والمخفضة متى وجب عرضهما.", "4. Although earnings increased 40%, comparable EPS rose (24−18) ÷18 = 33⅓% only; new paid-up shares broadened the earnings base, explaining different trends. No potential ordinary shares: basic and diluted EPS coincide when both presented.")
    ], explain: [b("IAS 33:10،19–21،26–28،64: المقام متوسط مرجح للأسهم القائمة؛ تدخل الأسهم الصادرة بالقيمة العادلة في المتوسط المرجح من تاريخ استحقاق المقابل، بينما الإصدار المجاني دون تغير مماثل في الموارد يقتضي إعادة الأرقام الماضية للمقارنة. ربحية السهم مقياس للأرباح المنسوبة لكل سهم وليست نسبة نمو إجمالي الربح بالضرورة.", "IAS 33:10,19–21,26–28,64: denominator is weighted-average shares outstanding; full-value shares enter from consideration date, while bonus issues without matching resource changes require restatement for comparability. EPS measures earnings attributable per share, not necessarily growth in aggregate profit.")],
    marking: [
      m("p17-q4b-01",2,"الإصدار المجاني دون موارد والمقارنة بأثر رجعي","Bonus without resources and retrospective comparability"),
      m("p17-q4b-02",1,"عدد 2.5 مليون كأساس منقح","2.5m adjusted base"),
      m("p17-q4b-03",1,"الأسهم الصادرة مقابل نقد من أكتوبر بوزن 3/12","Paid shares from October weighted 3/12"),
      m("p17-q4b-04",1,"تأكيد 2.625 مليون و24 سنتاً","Confirm 2.625m and 24 cents"),
      m("p17-q4b-05",1,"رفض 22.5 وإعادة المقارنة 18 سنتاً","Reject 22.5 and restate 18 cents"),
      m("p17-q4b-06",1,"اتجاه ربحية السهم 33⅓% مقابل 40% للربح","EPS trend 33⅓% versus 40% profit"),
      m("p17-q4b-07",1,"تفسير أثر زيادة الأسهم على الربح لكل سهم","Explain new equity effect on earnings per share")
    ], traps: [b("لا تحتسب الأسهم المجانية بوزن الفترة من يوليو فقط؛ لا تعيد الأسهم المدفوعة للسنة السابقة. افصل نمو الربح الإجمالي عن الربح لكل سهم.", "Do not time-weight bonus shares only from July; do not restate paid shares into prior year. Distinguish profit growth from per-share earnings growth.")] },
    { partId: "q4c", show: [
      b("1. القيمة العادلة هي سعر الخروج عند بيع الأصل في معاملة منظمة بين مشاركي السوق في السوق الرئيسية المتاحة في تاريخ القياس. عرض التصفية القسرية 11.90 غير ممثل؛ لا تستخدمه لمجرد أنه متاح.", "1. Measurement is exit price on an orderly sale between market participants in the accessible principal market at the measurement date. Forced liquidation quote 11.90 is unrepresentative; availability alone does not justify using it."),
      b("2. IFRS 13 لا يفرض استخدام سعر العرض حصراً؛ يجوز استخدام السعر داخل نطاق العرض والطلب الذي يمثل القيمة العادلة بصورة أفضل، بما في ذلك المتوسط عندما يتسق مع تسعير السوق. السياسة ومعطيات السوق تدعم 12.50؛ القيمة العادلة = 60,000 × 12.50 = CU750,000.", "2. IFRS 13 does not mandate bid alone; price within spread most representative of fair value, including midpoint if consistent with market pricing, is appropriate. Facts/policy support 12.50; fair value = 60,000 × 12.50 = CU750,000."),
      b("3. قياس المستوى 1: أسعار سوق نشط متاحة لأصول متطابقة في تاريخ القياس؛ يجوز اختيار سعر ضمن نطاق العرض والطلب ولا يوجد مدخل غير ملحوظ جوهري. لا يُطبق خصم بسبب حجم حيازة Marble Dart وحده.", "3. Level 1 measurement: accessible active-market prices for identical assets at measurement date; permitted price-within-spread convention, no significant unobservable input. No blockage discount because of Marble Dart's holding size alone."),
      b("4. عمولة السمسار 0.10 تكلفة معاملة لا خاصية للأصل، فلا تخصم من القيمة العادلة. مقترح الإدارة 60,000 × (11.90 − 0.10) = 708,000، أي أقل من القياس المناسب بـ42,000. تكاليف المعاملة تخضع للمعيار المناسب عند وقوعها.", "4. Broker fee 0.10 is a transaction cost, not asset characteristic, so exclude from fair value. Management proposal 60,000 × (11.90 − 0.10) = 708,000: 42,000 below appropriate measurement. Account for transaction costs separately under applicable standard when incurred.")
    ], explain: [b("IFRS 13:9،16،24–26،69–71،76–80: القياس سوقي مبني على سعر الخروج المنظم، لا سعر التصفية الاضطرارية. لا تُعدّل الأسعار المتاحة للأداة المتطابقة بسبب حجم حيازتها ولا تُدخل تكاليف المعاملة في القيمة العادلة؛ يمكن استعمال السعر داخل فرق العرض والطلب وفق ظروف السوق.", "IFRS 13:9,16,24–26,69–71,76–80: market-based orderly exit price rather than distressed liquidation. Do not adjust identical instrument prices for holding size or include transaction costs in fair value; use representative price within bid-ask spread.")],
    marking: [
      m("p17-q4c-01",2,"سعر خروج ومعاملة منظمة والسوق الرئيسية المتاحة","Orderly exit price and accessible principal market"),
      m("p17-q4c-02",1,"رفض سعر التصفية القسرية","Reject forced-liquidation quote"),
      m("p17-q4c-03",1,"متوسط 12.50 مدعوم بالوقائع","12.50 midpoint supported by facts"),
      m("p17-q4c-04",1,"750,000 قيمة مناسبة","750,000 appropriate fair value"),
      m("p17-q4c-05",1,"المستوى الأول ومعاييره","Level 1 and criteria"),
      m("p17-q4c-06",1,"رفض الخصم بسبب حجم الحيازة","Reject blockage discount"),
      m("p17-q4c-07",1,"استبعاد العمولة ومقارنة 708,000/فرق 42,000","Exclude fee; 708,000 comparison/42,000 gap")
    ], traps: [b("لا تجعل حجم الحيازة وحده سببًا لتصنيف القياس ضمن المستوى الثالث؛ افصل سعر الخروج عن عمولة تنفيذ المعاملة.", "Do not turn a large position alone into Level 3; separate exit price from execution fee.")] }
  ], links: [l("IAS 20","ias-20","المنح الحكومية","Government grants"),l("IFRS 9","ifrs-9","الأدوات المالية","Financial instruments"),l("IAS 16","ias-16","العقارات والآلات والمعدات","Property, plant and equipment"),l("IAS 33","ias-33","ربحية السهم","Earnings per share"),l("IFRS 13","ifrs-13","قياس القيمة العادلة","Fair value measurement"),g]}
];
