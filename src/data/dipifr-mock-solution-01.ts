import type { Bilingual, MockQuestionSolution } from "../lib/dipifr-mock-types";

const b = (ar: string, en: string): Bilingual => ({ ar, en });
const n = (value: string): Bilingual => b(value, value);
const m = (id: string, marks: number, ar: string, en: string) => ({ id, marks, text: b(ar, en) });
const lesson = (standard: string, slug: string, ar: string, en: string) => ({
  standard, href: "/library/standards/" + slug, title: b(ar, en)
});
const glossary = {
  standard: "Glossary", href: "/library/glossary", title: b("فهرس المصطلحات المحاسبية", "Terminology index")
};

/** Original explanatory solution and self-marking rubric. Load only after submission. */
export const paper01Solutions: MockQuestionSolution[] = [
  {
    questionId: "q1",
    parts: [
      {
        partId: "q1a",
        show: [
          b("١. صافي الأصول المحددة عند الاستحواذ = 4,000 رأس المال + 2,100 أرباح محتجزة + 600 زيادة القيمة العادلة للآلة = 6,700.", "1. Identifiable net assets at acquisition = 4,000 share capital + 2,100 retained earnings + 600 machine fair value uplift = 6,700."),
          b("٢. الشهرة عند الاستحواذ = 7,200 المقابل + 1,400 القيمة العادلة للحصص غير المسيطرة − 6,700 صافي الأصول = 1,900 (طريقة الشهرة الكاملة).", "2. Acquisition goodwill = 7,200 consideration + 1,400 fair value of NCI − 6,700 identifiable net assets = 1,900 (full goodwill)."),
          b("٣. الشهرة في 31 ديسمبر = 1,900 − 250 خسارة الاضمحلال = 1,650. توزيع الخسارة: 250 × 80% = 200 للأم؛ و250 × 20% = 50 للحصص غير المسيطرة. جميع الأرقام بألف وحدة نقدية.", "3. Goodwill at 31 December = 1,900 − 250 impairment = 1,650. Allocate 250 × 80% = 200 to parent and 250 × 20% = 50 to NCI. Figures throughout are CU'000."),
          b("٤. زيادة الأرباح المحتجزة في التابعة بعد الاستحواذ قبل التعديلات = 3,000 − 2,100 = 900.", "4. Subsidiary's post-acquisition increase in retained earnings before adjustments = 3,000 − 2,100 = 900."),
          b("٥. الإهلاك الإضافي = 600 ÷ 5 × 6/12 = 60. الزيادة المتبقية في القيمة الدفترية للآلة = 600 − 60 = 540.", "5. Additional depreciation = 600 ÷ 5 × 6/12 = 60. Remaining machine fair-value uplift = 600 − 60 = 540."),
          b("٦. الربح في البيع الداخلي = 600 × 25/125 = 120. الربح غير المحقق في المخزون = 120 × 40% = 48. الربح المعدل بعد الاستحواذ = 900 − 60 − 48 = 792.", "6. Intragroup sale profit = 600 × 25/125 = 120. Unrealised inventory profit = 120 × 40% = 48. Adjusted post-acquisition profit = 900 − 60 − 48 = 792."),
          b("٧. أرباح المجموعة المحتجزة = 10,800 + (792 × 80%) − 200 = 11,233.6 (حصة الأم من الزيادة 633.6).", "7. Group retained earnings = 10,800 + (792 × 80%) − 200 = 11,233.6 (parent share of increase 633.6)."),
          b("٨. الحصص غير المسيطرة في نهاية السنة = 1,400 + (792 × 20%) − 50 = 1,508.4 (حصة الزيادة 158.4).", "8. Closing NCI = 1,400 + (792 × 20%) − 50 = 1,508.4 (share of increase 158.4)."),
          b("٩. الأصول غير المتداولة: العقارات والآلات والمعدات 18,600 + 7,200 + 540 = 26,340؛ الشهرة 1,650؛ الإجمالي 27,990. يُلغى بند الاستثمار في التابعة 7,200 بالكامل.", "9. Non-current assets: PPE 18,600 + 7,200 + 540 = 26,340; goodwill 1,650; subtotal 27,990. Eliminate the 7,200 investment in subsidiary in full."),
          b("١٠. الأصول المتداولة: المخزون 4,500 + 1,950 − 48 = 6,402؛ المدينون التجاريون 3,800 + 1,450 − 300 = 4,950؛ النقدية 900 + 400 = 1,300؛ الإجمالي 12,652. إجمالي الأصول = 27,990 + 12,652 = 40,642.", "10. Current assets: inventories 4,500 + 1,950 − 48 = 6,402; trade receivables 3,800 + 1,450 − 300 = 4,950; cash 900 + 400 = 1,300; subtotal 12,652. Total assets = 27,990 + 12,652 = 40,642."),
          b("١١. حقوق الملكية: رأس مال الأم 12,000 + الأرباح المحتجزة للمجموعة 11,233.6 = 23,233.6 حقوق مالكي الأم؛ غير المسيطرة 1,508.4؛ إجمالي حقوق الملكية 24,742.", "11. Equity: parent share capital 12,000 + group retained earnings 11,233.6 = 23,233.6 attributable to owners of the parent; NCI 1,508.4; total equity 24,742."),
          b("١٢. الالتزامات غير المتداولة: قروض 7,000 + 2,500 = 9,500. الالتزامات المتداولة: الدائنون التجاريون 5,200 + 1,500 − 300 = 6,400. إجمالي الالتزامات 15,900.", "12. Non-current liabilities: borrowings 7,000 + 2,500 = 9,500. Current liabilities: trade payables 5,200 + 1,500 − 300 = 6,400. Total liabilities 15,900."),
          b("١٣. فحص التوازن في قائمة المركز المالي المجمعة في 31 ديسمبر 20X7: الأصول 40,642 = حقوق الملكية 24,742 + الالتزامات 15,900. الفرق صفر.", "13. Consolidated statement of financial position at 31 December 20X7: total assets 40,642 = equity 24,742 + liabilities 15,900. Difference nil.")
        ],
        tables: [
          {
            title: b("Valeweld — قائمة المركز المالي المجمعة في 31 ديسمبر 20X7 (بالألف)","Valeweld group consolidated statement of financial position at 31 December 20X7 (CU'000)"),
            headers: [b("البند","Line item"),b("القيمة","Amount")],
            rows: [
              [b("الأصول غير المتداولة","Non-current assets"),n("")],
              [b("العقارات والآلات والمعدات","Property, plant and equipment"),n("26,340.0")],
              [b("الشهرة","Goodwill"),n("1,650.0")],
              [b("إجمالي الأصول غير المتداولة","Total non-current assets"),n("27,990.0")],
              [b("الأصول المتداولة","Current assets"),n("")],
              [b("المخزون","Inventories"),n("6,402.0")],
              [b("المدينون التجاريون","Trade receivables"),n("4,950.0")],
              [b("النقدية وما في حكمها","Cash and cash equivalents"),n("1,300.0")],
              [b("إجمالي الأصول المتداولة","Total current assets"),n("12,652.0")],
              [b("إجمالي الأصول","Total assets"),n("40,642.0")],
              [b("حقوق الملكية","Equity"),n("")],
              [b("رأس مال الأم","Parent’s share capital"),n("12,000.0")],
              [b("الأرباح المحتجزة للمجموعة","Group retained earnings"),n("11,233.6")],
              [b("حقوق مالكي الأم","Equity attributable to owners of the parent"),n("23,233.6")],
              [b("الحصص غير المسيطرة","Non-controlling interests"),n("1,508.4")],
              [b("إجمالي حقوق الملكية","Total equity"),n("24,742.0")],
              [b("الالتزامات غير المتداولة — قروض","Non-current liabilities — borrowings"),n("9,500.0")],
              [b("الالتزامات المتداولة — دائنون تجاريون","Current liabilities — trade payables"),n("6,400.0")],
              [b("إجمالي الالتزامات","Total liabilities"),n("15,900.0")],
              [b("إجمالي حقوق الملكية والالتزامات","Total equity and liabilities"),n("40,642.0")],
              [b("فرق التوازن","Balance check"),n("0.0")]
            ]
          }
        ],
        explain: [
          b("تاريخ الاستحواذ هو تاريخ الحصول على السيطرة، 1 يوليو. نستخدم القيمة العادلة للأصول المحددة في ذلك التاريخ، لا أرصدة نهاية السنة. قياس الحصص غير المسيطرة بالقيمة العادلة يعني أن الشهرة تتضمن حصة الطرفين (IFRS 3: 8، 18–19، 32).", "The acquisition date is the control date, 1 July. Use acquisition-date fair values of identifiable net assets, not year-end balances. Fair-value NCI means goodwill includes both ownership interests (IFRS 3: 8, 18–19, 32)."),
          b("خسارة اضمحلال الشهرة تُخفض قيمتها الدفترية ولا تُثبت باستثمار منفصل في القوائم المجمعة. في الشهرة الكاملة توزع الخسارة على مالكي الأم والحصص غير المسيطرة وفق حصصهم (IAS 36: 80، 90، 104، C6).", "Goodwill impairment reduces the goodwill carrying amount, rather than a separate investment in consolidated statements. With full goodwill the loss is attributed to the parent owners and NCI proportionately (IAS 36: 80, 90, 104, C6)."),
          b("فرق القيمة العادلة يُهلك من تاريخ الاستحواذ خلال العمر المتبقي، ستة أشهر؛ انخفاض قيمته بعد الاستحواذ يخفض الأرباح المعدلة للتابعة (IFRS 3: 18؛ IAS 16: 50–55).", "Depreciate the uplift from the acquisition date over its remaining life, six months here. The post-acquisition decline in the uplift reduces the subsidiary’s adjusted profits (IFRS 3: 18; IAS 16: 50–55)."),
          b("المجموعة ككيان اقتصادي واحد لم تحقق ربحاً في الجزء غير المباع لعميل خارجي. ولأن التابعة هي البائع (upstream sale)، يخفض الربح غير المحقق أرباحها، وبالتالي يؤثر في الأم والحصص غير المسيطرة (IFRS 10: B86(c)، B94).", "The group as one economic entity has not earned a profit on components not yet sold to outsiders. The subsidiary sold the goods (an upstream sale), so the unrealised profit reduces its profits and affects both the parent and NCI (IFRS 10: B86(c), B94)."),
          b("تستبعد أرباح التابعة السابقة للاستحواذ من أرباح المجموعة المحتجزة؛ فهي جزء من صافي الأصول المشتراة وليست أرباحاً مكتسبة بعد السيطرة.", "The subsidiary's pre-acquisition retained earnings form part of the acquired net assets, not post-control group retained earnings."),
          b("نجمع 100% من الأصول والالتزامات للتابعة الخاضعة للسيطرة، ونظهر نصيب غير المسيطرين داخل حقوق الملكية منفصلاً. تُلغى أرصدة الاستثمار ورأس مال التابعة والأرصدة الداخلية بين الطرفين (IFRS 10: 19، 22، B86).", "Combine 100% of controlled subsidiary assets and liabilities and show NCI separately within equity. Eliminate the investment, subsidiary equity and intragroup balances (IFRS 10: 19, 22, B86)."),
          b("التصنيف المتداول وغير المتداول حسب IFRS 18: 96، 99–103. استخدم بنداً منفصلاً للشهرة. لا تضف انخفاض الشهرة أو الربح غير المحقق مرة ثانية بعد نقله من الأعمال الحسابية السابقة.", "Classify current and non-current amounts under IFRS 18: 96, 99–103. Present goodwill separately. Do not repeat impairment or unrealised profit adjustments after applying the earlier workings.")
        ],
        marking: [
          m("q1a-1",1,"رأس المال والأرباح المحتجزة بتاريخ الاستحواذ 6,100.", "Acquisition-date share capital and retained earnings 6,100."),
          m("q1a-2",1,"إدخال زيادة القيمة العادلة: صافي الأصول 6,700.", "Fair value uplift included: identifiable net assets 6,700."),
          m("q1a-3",1,"المقابل 7,200 والحصص غير المسيطرة بالقيمة العادلة 1,400.", "Consideration 7,200 and acquisition-date fair-value NCI 1,400."),
          m("q1a-4",1,"شهرة الاستحواذ 1,900.", "Acquisition goodwill 1,900."),
          m("q1a-5",1,"خصم الاضمحلال للوصول إلى الشهرة 1,650.", "Deduct impairment to reach goodwill 1,650."),
          m("q1b-1",1,"الزيادة قبل التعديلات 900.", "Increase before adjustments 900."),
          m("q1b-2",1,"الإهلاك الإضافي 60 خلال ستة أشهر.", "Extra depreciation 60 for six months."),
          m("q1b-3",1,"استخدام هامش 25/125 والربح غير المحقق 48.", "Use mark-up conversion 25/125 and unrealised profit 48."),
          m("q1b-4",1,"صافي الزيادة المعدلة 792.", "Adjusted increase 792."),
          m("q1b-5",1,"حصة الأم 633.6، وحصة غير المسيطرين 158.4.", "Parent share 633.6 and NCI share 158.4."),
          m("q1b-6",1,"توزيع خسارة الشهرة 200/50.", "Allocate goodwill impairment 200/50."),
          m("q1b-7",1,"أرباح المجموعة المحتجزة 11,233.6.", "Group retained earnings 11,233.6."),
          m("q1b-8",1,"الحصص غير المسيطرة 1,508.4.", "Closing NCI 1,508.4."),
          m("q1c-1",2,"PPE 26,340 مع فرق القيمة العادلة المتبقي.", "PPE 26,340 using the remaining fair value uplift."),
          m("q1c-2",1,"نقل الشهرة 1,650 وإلغاء الاستثمار في التابعة.", "Transfer goodwill 1,650 and eliminate investment in subsidiary."),
          m("q1c-3",2,"المخزون 6,402 مع إزالة الربح غير المحقق.", "Inventories 6,402 after elimination of unrealised profit."),
          m("q1c-4",1,"المدينون 4,950 بعد إلغاء الرصيد الداخلي.", "Receivables 4,950 after intragroup balance elimination."),
          m("q1c-5",1,"النقدية 1,300 وإجمالي المتداول 12,652.", "Cash 1,300 and current assets subtotal 12,652."),
          m("q1c-6",1,"عرض رأس مال الأم فقط 12,000 ونقل الأرباح المحتجزة والحصص غير المسيطرة.", "Present only the parent's share capital 12,000, and transfer group retained earnings and NCI."),
          m("q1c-7",1,"عرض إجمالي حقوق الملكية 24,742، مع الفصل بين مالكي الأم وNCI.", "Total equity 24,742, separating parent owners and NCI."),
          m("q1c-8",1,"القروض طويلة الأجل 9,500 ضمن غير المتداولة.", "Long-term borrowings 9,500 classified non-current."),
          m("q1c-9",1,"الدائنون التجاريون 6,400 بعد إلغاء 300.", "Trade payables 6,400 after eliminating 300."),
          m("q1c-10",1,"ترتيب القائمة وتوازن الإجماليين 40,642 (أو توازن متسق مع أرقام العمل السابقة).", "Statement structure and equal totals 40,642 (or a consistent balance from prior workings).")
        ],
        traps: [
          b("لا تضرب صافي الأصول في 80% عند استخدام معادلة الشهرة الكاملة؛ اطرح صافي الأصول بالكامل.", "Do not multiply the net assets by 80% when using the full-goodwill formula; deduct the entire identifiable net assets."),
          b("لا تستخدم الأرباح المحتجزة 3,000 بتاريخ التقرير داخل معادلة الاستحواذ.", "Do not use reporting-date retained earnings of 3,000 in the acquisition calculation."),
          b("الـ25% نسبة زيادة على التكلفة (mark-up)، لا هامش ربح على سعر البيع؛ استخدم 25/125.", "The 25% is a mark-up on cost, not a profit margin on selling price; use 25/125."),
          b("في البيع من التابعة إلى الأم، لا تحمّل أرباح الأم وحدها بالربح غير المحقق.", "For a subsidiary-to-parent sale, do not charge all unrealised profit to parent earnings."),
          b("حصة 80% ليست نسبة تجميع الأصول والالتزامات؛ ندمج 100% ونفصل الحصص غير المسيطرة.", "The 80% share is not the proportion of assets/liabilities consolidated; consolidate 100% and show NCI separately."),
          b("إلغاء 300 من طرف واحد يخلق فرقاً وهمياً؛ ألغ المدين والدائن كليهما.", "Eliminating 300 on only one side creates a false imbalance; eliminate both receivable and payable.")
        ]
      }
    ],
    links: [
      lesson("IFRS 3","ifrs-3","تجميع الأعمال","Business combinations"),
      lesson("IFRS 10","ifrs-10","القوائم المالية المجمعة","Consolidated financial statements"),
      lesson("IAS 16","ias-16","العقارات والآلات والمعدات","Property, plant and equipment"),
      lesson("IAS 2","ias-2","المخزون","Inventories"),
      lesson("IAS 36","ias-36","اضمحلال قيمة الأصول","Impairment of assets"),
      lesson("IFRS 18","ifrs-18","عرض القوائم المالية والإفصاح فيها","Presentation and disclosure"), glossary
    ]
  },
  {
    questionId: "q2",
    parts: [
      {
        partId: "q2a",
        show: [
          b("١. قبل التعديل: إيراد الوحدات الأربع المنقولة = 4 × 600 = 2,400. المبلغ غير المكتسب من العقد الأصلي = 7,200 − 2,400 = 4,800.", "1. Before amendment: revenue on four delivered units = 4 × 600 = 2,400. Unearned original consideration = 7,200 − 2,400 = 4,800."),
          b("٢. تعديل 1 سبتمبر: الوحدات المتبقية 8 + 4 = 12؛ المقابل المتبقي = 4,800 + 1,200 = 6,000. توزيع المقابل على 12 وحدة متماثلة: 6,000 ÷ 12 = 500 للوحدة.", "2. On 1 September: remaining units 8 + 4 = 12; remaining consideration = 4,800 + 1,200 = 6,000. Allocate over 12 identical units: 6,000 ÷ 12 = 500 each."),
          b("٣. إيراد الوحدات الأربع الموردة بعد التعديل = 4 × 500 = 2,000. إجمالي الإيراد 2,400 + 2,000 = 4,400. التزام العقد (contract liability) = 8,400 نقداً محصلاً − 4,400 إيراداً = 4,000 (8 وحدات × 500).", "3. Revenue on four units delivered after amendment = 4 × 500 = 2,000. Total revenue = 2,400 + 2,000 = 4,400. Contract liability = 8,400 cash received − 4,400 revenue = 4,000 (8 units × 500)."),
          b("٤. تصحيح المسودة في 31 ديسمبر: مدين الإيراد 4,000؛ دائن التزام العقد 4,000. النقدية لا تتغير. الإيراد كان مبالغاً فيه والالتزامات منخفضة بمقدار 4,000.", "4. Draft correction at 31 December: Dr revenue 4,000; Cr contract liability 4,000. Cash is unchanged. Revenue was overstated and liabilities understated by 4,000.")
        ],
        explain: [
          b("العقد ملزم وأطرافه متفقة والحقوق والمقابل محددان والتحصيل غير متعثر. كل وحدة وعد مميز (distinct performance obligation) لأن العميل ينتفع بها مستقلة، ولا يوجد تكامل أو تعديل جوهري. الإيراد عند نقل السيطرة بالتسليم لا عند التحصيل (IFRS 15: 9، 22، 27، 31، 38).", "The contract is enforceable with agreed rights and consideration and no collectability problem. Each unit is a distinct performance obligation because the customer benefits separately and no major integration or modification is promised. Revenue is recognised when control transfers on delivery, not on payment (IFRS 15: 9, 22, 27, 31, 38)."),
          b("التعديل ملزم لكنه ليس عقداً منفصلاً: الوحدات المضافة مميزة إلا أن زيادة الثمن 300 للوحدة لا تعكس سعر البيع المستقل 600. بما أن كل المتبقي مميز عن الوحدات المنقولة، يعامل محاسبياً كإنهاء للعقد السابق وإنشاء عقد جديد بالنسبة للمتبقي فقط، بأثر مستقبلي دون تعديل إيراد الوحدات الأربع الأولى (IFRS 15: 18–21(a)).", "The amendment is enforceable but does not qualify as a separate contract: added units are distinct but the 300 increase per unit does not reflect the stand-alone selling price of 600. Because the remaining units are distinct from transferred goods, account prospectively as termination of the old contract and creation of a new contract for the remainder, without revising revenue on the first four units (IFRS 15: 18–21(a))."),
          b("الدفعات المقدمة تعكس التزاماً بتسليم الوحدات المتبقية. الجزء المحصل قبل الوفاء بالتزامات الأداء يعرض التزام عقد، حتى لو كانت الدفعة غير قابلة للاسترداد (IFRS 15: 105–106).", "Advance payments represent an obligation to deliver the remaining units. Cash collected before performance is a contract liability, even if non-refundable (IFRS 15: 105–106).")
        ],
        marking: [
          m("q2a-1",1,"تحديد العقد الملزم وتحقق شرط التحصيل.", "Identify enforceable contract and collectability."),
          m("q2a-2",1,"تحديد التزامات الأداء المميزة لكل وحدة.", "Identify distinct obligations per unit."),
          m("q2a-3",1,"نقل السيطرة عند التسليم؛ الإيراد الأول 2,400.", "Control at delivery; first revenue 2,400."),
          m("q2a-4",1,"زيادة النطاق بسلع مميزة مع تعديل معتمد.", "Approved modification increases scope by distinct goods."),
          m("q2a-5",1,"السعر الإضافي 300 لا يعكس 600 المستقل، لذا ليس عقداً منفصلاً.", "Added price 300 does not reflect 600 SSP, so not a separate contract."),
          m("q2a-6",1,"معالجة مستقبلية وفق IFRS 15:21(a)، ولا يعاد تسعير المنقول.", "Prospective IFRS 15:21(a) treatment; transferred goods unchanged."),
          m("q2a-7",1,"المقابل 6,000 الموزع على 12 وحدة بسعر 500.", "Remaining consideration 6,000 allocated across 12 at 500."),
          m("q2a-8",1,"إيراد بعد التعديل 2,000 وإجمالي 4,400.", "Post-amendment revenue 2,000 and total 4,400."),
          m("q2a-9",1,"التزام عقد 4,000؛ السبب هو الأداء المتبقي.", "Contract liability 4,000, representing remaining performance."),
          m("q2a-10",1,"قيد تصحيح الإيراد والالتزام بمبلغ 4,000.", "Correcting revenue/contract-liability entry of 4,000.")
        ],
        traps: [
          b("الدفعة غير المستردة ليست بالضرورة إيراداً مكتسباً.", "Non-refundable cash is not necessarily earned revenue."),
          b("لا تعد توزيع 8,400 على الوحدات الست عشرة بأثر رجعي؛ احتفظ بإيراد الأربع الأولى.", "Do not reallocate the 8,400 retrospectively across all sixteen units; preserve revenue on the first four.")
        ]
      },
      {
        partId: "q2b",
        show: [
          b("١. المبالغ الداخلة في المخصص: 320 تعويض إلغاء عقود التوريد + 180 رسوم الإنهاء المرتبطة حصراً بالإغلاق = 500.", "1. Include 320 supply-contract termination compensation + 180 closure-only termination charges = 500."),
          b("٢. تستبعد إعادة تدريب 120، الدعاية 90، خسائر التشغيل المتوقعة 110، وترقيات التقنية 60؛ مجموعها 380. لا يخصم ربح بيع المعدات 40 من المخصص.", "2. Exclude retraining 120, publicity 90, forecast operating losses 110 and IT upgrades 60, totalling 380. Do not deduct the 40 expected equipment disposal gain."),
          b("٣. المخصص الصحيح 500؛ المخصص بالمسودة 840؛ زيادة الالتزام والمصروف = 340. القيد التصحيحي: مدين مخصص إعادة الهيكلة 340؛ دائن مصروف إعادة الهيكلة 340.", "3. Correct provision 500; draft provision 840; liability and expense overstated by 340. Correcting entry: Dr restructuring provision 340; Cr restructuring expense 340.")
        ],
        explain: [
          b("ينشأ الالتزام الضمني (constructive obligation) عند وجود خطة رسمية مفصلة وإبلاغ المتأثرين بخصائصها الأساسية بما يخلق توقعاً صحيحاً بالتنفيذ. القرار الداخلي وحده لا يكفي. وقع الإبلاغ في 15 نوفمبر قبل نهاية الفترة، ولا يمكن الانسحاب واقعياً، والتدفقات الخارجة مرجحة ويمكن قياسها؛ لذلك المخصص واجب (IAS 37:14، 72، 75).", "A constructive obligation arises from a sufficiently detailed formal plan announced to affected parties so they validly expect implementation. An internal decision alone is insufficient. Announcement occurred on 15 November before year end; withdrawal is unrealistic and outflows are probable and measurable. A provision is required (IAS 37:14, 72, 75)."),
          b("يدخل فقط الإنفاق المباشر الذي تفرضه عملية إعادة الهيكلة ولا يتعلق بالنشاط المستمر. كلا التعويضين 320 و180 يستوفيان ذلك حسب الوقائع. التدريب والدعاية والتقنية للنشاط المستمر؛ لا تشكل جزءاً من مخصص الإغلاق (IAS 37:80–81).", "Only direct expenditures necessarily caused by restructuring and unrelated to continuing activities are included. The 320 and 180 charges meet those conditions under the facts. Training, publicity and IT relate to continuing operations; they are excluded (IAS 37:80–81)."),
          b("الخسائر التشغيلية المستقبلية ليست التزاماً حالياً لمجرد توقعها، ولا يُقاصّ المخصص بمكسب بيع أصل متوقع. يعالج الأصل وبيعه بمقتضى معاييره عند الاستحقاق (IAS 37:63، 82–83).", "Future operating losses do not constitute a present obligation merely because expected; anticipated disposal gains are not offset against the provision. The asset and disposal are accounted for under the applicable standards when appropriate (IAS 37:63, 82–83).")
        ],
        marking: [
          m("q2b-1",2,"الخطة المفصلة وإبلاغ المتأثرين قبل الإقفال يخلقان توقعاً صحيحاً بالتنفيذ.", "Detailed plan announced before year end creates a valid expectation."),
          m("q2b-2",1,"التدفق مرجح ويمكن تقديره؛ الاعتراف واجب.", "Probable measurable outflows require recognition."),
          m("q2b-3",1,"إدخال تعويض عقود التوريد 320 مع السبب.", "Include 320 supply-contract termination with reason."),
          m("q2b-4",1,"إدخال رسوم الإنهاء المباشرة 180 مع السبب.", "Include 180 direct closure termination charges with reason."),
          m("q2b-5",1,"استبعاد التدريب 120 والدعاية 90 لأنهما للنشاط المستمر.", "Exclude training 120 and publicity 90 as continuing activities."),
          m("q2b-6",1,"استبعاد التقنية 60 من مخصص الإغلاق.", "Exclude continuing-network IT 60 from closure provision."),
          m("q2b-7",1,"استبعاد الخسائر التشغيلية المتوقعة 110.", "Exclude forecast operating losses 110."),
          m("q2b-8",1,"عدم خصم ربح البيع المتوقع 40.", "Do not offset anticipated 40 disposal gain."),
          m("q2b-9",1,"500 هو المخصص الصحيح وتصحيح زيادة 340.", "Correct provision 500 and reverse excess 340.")
        ],
        traps: [
          b("تاريخ الإغلاق 31 مارس لا يؤجل الاعتراف بعد نشوء الالتزام قبل نهاية السنة.", "The March closure date does not delay recognition once the obligation exists before year end."),
          b("ربح بيع المعدات ليس مصدراً لتقليل المخصص.", "A gain on selling equipment is not a reduction of the restructuring provision.")
        ]
      },
      {
        partId: "q2c",
        show: [
          b("١. الإيراد الصحيح 4,400 لا 8,400؛ يجب إثبات التزام عقد 4,000 ومخصص إعادة هيكلة 500. حذف المخصص بدلاً من تصحيح المسودة سيخفض الالتزامات 500.", "1. Revenue should be 4,400, not 8,400; recognise the 4,000 contract liability and 500 restructuring provision. Removing the provision entirely would understate liabilities by 500."),
          b("٢. وثّق الحسابات والمستندات والمخاطر واعرض القيود التصحيحية كتابياً على المدير قبل الموعد. اطلب مراجعة مستقلة أو عرضها على لجنة المراجعة/المسؤولين عن الحوكمة وفق قنوات الجهة.", "2. Document calculations, supporting records and risks. Submit written corrections to the director before the deadline and seek independent review or escalation to the audit committee/those charged with governance through company channels."),
          b("٣. لا توقع أو تربط اسمك بتقرير تعلم أنه مضلل. إذا لم تُحل المسألة فاطلب مشورة مهنية أو قانونية، قيّم واجب الإبلاغ وفق النظام والشروط المهنية والسرية، وانسحب من المهمة عند اللزوم.", "3. Do not sign or associate your name with a report you know is misleading. If unresolved, seek professional/legal advice, assess reporting obligations subject to law and confidentiality and withdraw from the task if needed.")
        ],
        explain: [
          b("التهديد هو الترهيب (intimidation threat): احتمال تأثير المدير على اجتياز فترة التجربة والمكافأة، وتهديد المصلحة الشخصية (self-interest) نتيجة الحافز المالي أو الأمن الوظيفي. يمس ذلك الموضوعية والنزاهة والكفاءة والعناية المهنية.", "An intimidation threat arises from influence over probation and bonus; self-interest also arises from financial incentive and job security. These threaten objectivity, integrity, professional competence and due care."),
          b("عرض معلومات مضللة على المقرض يخالف السلوك المهني وقد يؤثر على قراره. ضغط الموعد لا يبرر تجاهل المعالجة الصحيحة ولا إفصاح غير مصرح. طبّق إطار تحديد وتقييم ومعالجة التهديدات واتبع إجراءات إعداد وعرض المعلومات والضغط على المحاسب (IESBA Code: 110–120، 220، 270).", "Misleading the lender is inconsistent with professional behaviour and may distort its decision. A deadline does not justify incorrect reporting or unauthorised disclosure. Apply the identify/evaluate/address framework and requirements on preparing information and pressure on accountants (IESBA Code: 110–120, 220, 270).")
        ],
        marking: [
          m("q2c-1",1,"ذكر تهديد الترهيب والمصلحة الشخصية وتطبيقهما على التجربة/المكافأة.", "Identify intimidation and self-interest and apply them to probation/bonus."),
          m("q2c-2",1,"النزاهة والموضوعية والعناية المهنية متأثرة؛ بيان أثر تضليل المقرض.", "Integrity, objectivity and due care at risk; explain misleading lender effect."),
          m("q2c-3",1,"توثيق الأرقام وشرح القيود والتواصل قبل الموعد.", "Document figures and corrections; communicate before deadline."),
          m("q2c-4",1,"تصعيد مناسب إلى الحوكمة أو طلب مشورة مستقلة.", "Appropriate escalation to governance or independent advice."),
          m("q2c-5",1,"رفض الارتباط بالمعلومات المضللة ومعالجة المخالفة وفق الواجبات والسرية؛ انسحاب عند الضرورة.", "Refuse association with inaccurate reporting; consider duties and confidentiality, withdrawing if necessary.")
        ],
        traps: [
          b("لا تكتفِ بسرد المبادئ الخمسة دون ربطها بوقائع الضغط والموعد.", "Do not merely list the five principles without connecting them to pressure and deadline."),
          b("لا توصي بالإفصاح الخارجي فوراً دون تقييم الصلاحية والواجبات النظامية والسرية.", "Do not recommend immediate public disclosure without assessing authorisation, applicable reporting obligations and confidentiality.")
        ]
      }
    ],
    links: [
      lesson("IFRS 15","ifrs-15","الإيراد من العقود مع العملاء","Revenue from contracts with customers"),
      lesson("IAS 37","ias-37","المخصصات والالتزامات والأصول المحتملة","Provisions and contingencies"),
      { standard: "IESBA", href: "https://www.ethicsboard.org/iesba-code", title: b("مدونة الأخلاقيات المهنية الرسمية","Official Code of Ethics") },
      glossary
    ]
  },
  {
    questionId: "q3",
    parts: [
      {
        partId: "q3a",
        show: [
          b("١. التزام الإيجار الأولي = 120 × (0.943396 + 0.889996 + 0.839619) = 320.761 ≈ 320.8. دفعة 8 في تاريخ البدء ليست ضمن الدفعات غير المدفوعة؛ خدمة الصيانة 12 لا تدخل في القياس.", "1. Initial lease liability = 120 × (0.943396 + 0.889996 + 0.839619) = 320.761 ≈ 320.8. The 8 paid at commencement is not an unpaid lease payment; maintenance 12 is excluded."),
          b("٢. أصل حق الاستخدام (ROU asset) = 320.761 + 8 − 2 حافز + 5 تكلفة مباشرة أولية + 4 التزام إعادة الموقع = 335.761 ≈ 335.8.", "2. Right-of-use asset = 320.761 + 8 − 2 incentive + 5 initial direct cost + 4 restoration provision = 335.761 ≈ 335.8."),
          b("٣. القيد المجمع في تاريخ البدء بألف وحدة نقدية: مدين حق الاستخدام 335.8؛ دائن التزام الإيجار 320.8؛ دائن النقدية (صافي 8+5−2) 11.0؛ دائن مخصص إعادة الموقع 4.0. مجموع الطرفين 335.8.", "3. Compound commencement entry CU'000: Dr ROU asset 335.8; Cr lease liability 320.8; Cr cash (net 8+5−2) 11.0; Cr restoration provision 4.0. Debits and credits 335.8.")
        ],
        explain: [
          b("الآلة أصل محدد (identified asset)، ولا يوجد حق استبدال جوهري للمورد؛ الشركة تحصل على المنافع الاقتصادية وتحدد كيفية وغرض الاستخدام. حقوق حماية الأصل والصيانة لا تمنح المورد السيطرة على استخدامه. إذن العقد ينقل الحق في التحكم باستخدام أصل خلال فترة لقاء مقابل (IFRS 16:9، B9، B13–B19، B21–B30).", "The machine is an identified asset with no substantive supplier substitution right. Hedgerow obtains economic benefits and determines how and for what purpose it is used. Protective and maintenance rights do not direct its use. The contract therefore conveys control of use for a period in exchange for consideration (IFRS 16:9, B9, B13–B19, B21–B30)."),
          b("لا يطبق استثناء الإيجار قصير الأجل أو منخفض القيمة. يقاس الالتزام في تاريخ البدء بالقيمة الحالية للدفعات غير المدفوعة باستخدام معدل الاقتراض الإضافي عندما يتعذر تحديد المعدل الضمني. وتفصل الخدمة بحسب الأسعار المستقلة (IFRS 16:5–6، 12–13، 22–27).", "Neither the short-term nor low-value exemption applies. Measure the liability at present value of unpaid payments at commencement using the incremental borrowing rate when the implicit rate is not readily determinable. Separate maintenance using stand-alone prices (IFRS 16:5–6, 12–13, 22–27)."),
          b("يتكون حق الاستخدام من الالتزام والمدفوعات عند البدء ناقص الحوافز، والتكلفة الإضافية التي لا تُدفع إلا عند نجاح العقد، وتكلفة إزالة أو إعادة الأصل/الموقع الواجبة. يعترف بمخصص إعادة الموقع منفصلاً (IFRS 16:24–25؛ IAS 37:14).", "The ROU asset incorporates the liability, commencement payments net of incentives, incremental costs contingent on obtaining the lease and required removal/restoration estimates. Recognise the restoration provision separately (IFRS 16:24–25; IAS 37:14).")
        ],
        marking: [
          m("q3a-1",1,"تحديد أصل معين وعدم وجود استبدال جوهري.", "Specified asset, no substantive substitution."),
          m("q3a-2",1,"الحصول على المنافع الاقتصادية.", "Obtains economic benefits."),
          m("q3a-3",1,"توجيه كيفية وغرض الاستخدام؛ حقوق المورد وقائية.", "Directs how/for what purpose; supplier rights protective."),
          m("q3a-4",1,"الخصم بمعدل الاقتراض الإضافي 6% لعدم معرفة المعدل الضمني.", "Incremental borrowing rate 6% because implicit rate unavailable."),
          m("q3a-5",2,"320.8 قيمة الالتزام واستبعاد الصيانة ودفعة البدء.", "320.8 liability and exclusion of service/upfront payment."),
          m("q3a-6",2,"335.8 حق استخدام مع إدخال صافي الدفعة والحافز والعمولة والإعادة.", "335.8 ROU with net initial payment, incentive, commission and restoration."),
          m("q3a-7",1,"قيد متوازن بمبلغ 335.8.", "Balanced journal 335.8.")
        ],
        traps: [
          b("لا تضع 8 المدفوعة فعلاً عند البدء مرتين داخل التزام الإيجار وحق الاستخدام.", "Do not include the already-paid 8 in both liability and ROU."),
          b("أتعاب الوكيل هنا مباشرة أولية لأنها مشروطة بنجاح العقد، بخلاف الأتعاب التي تدفع حتى لو لم يبرم.", "The agent fee is an initial direct cost because payment is contingent on securing the lease; unlike costs payable even if no lease is obtained.")
        ]
      },
      {
        partId: "q3b",
        show: [
          b("١. فائدة 20X7 = 320.761 × 6% = 19.246 ≈ 19.2. سداد 120 يشمل أصل الالتزام 100.754 ≈ 100.8 والفائدة 19.246. التزام الإيجار الختامي = 320.761 + 19.246 − 120 = 220.007 ≈ 220.0.", "1. 20X7 interest = 320.761 × 6% = 19.246 ≈ 19.2. Payment 120 comprises liability principal 100.754 ≈ 100.8 and interest 19.246. Closing liability = 320.761 + 19.246 − 120 = 220.007 ≈ 220.0."),
          b("٢. إهلاك حق الاستخدام = 335.761 ÷ 3 = 111.920 ≈ 111.9. قيمته الدفترية الختامية = 335.761 − 111.920 = 223.841 ≈ 223.8.", "2. ROU depreciation = 335.761 ÷ 3 = 111.920 ≈ 111.9. Closing carrying amount = 335.761 − 111.920 = 223.841 ≈ 223.8."),
          b("٣. في 31 ديسمبر قبل التغير: الفائدة على السنة التالية وفق الدفعة الأصلية = 220.007 × 6% = 13.200. الجزء المتداول من أصل الالتزام خلال 12 شهراً = 120 − 13.200 = 106.800 ≈ 106.8؛ غير المتداول = 220.007 − 106.800 = 113.207 ≈ 113.2.", "3. At 31 December before the change: next-year interest on original terms = 220.007 × 6% = 13.200. Current principal within 12 months = 120 − 13.200 = 106.800 ≈ 106.8; non-current = 220.007 − 106.800 = 113.207 ≈ 113.2.")
        ],
        tables: [
          {
            title: b("جدول التزام الإيجار قبل إعادة القياس (بالألف)","Lease liability before remeasurement (CU'000)"),
            headers: [b("الفترة","Period"),b("افتتاحي","Opening"),b("فائدة 6%","Interest 6%"),b("دفعة","Payment"),b("ختامي","Closing")],
            rows: [
              [n("20X7"),n("320.8"),n("19.2"),n("(120.0)"),n("220.0")],
              [b("20X8 وفق الشروط الأصلية","20X8 on original terms"),n("220.0"),n("13.2"),n("(120.0)"),n("113.2")]
            ]
          }
        ],
        explain: [
          b("تزيد القيمة الدفترية للالتزام بالفائدة وتخفضها المدفوعات. حق الاستخدام يُهلك منذ تاريخ البدء على مدى مدة الإيجار الأقصر (ثلاث سنوات) لأن الملكية لا تنتقل ولا يوجد خيار شراء مستوفٍ (IFRS 16:31–32، 36–38).", "Accrete the liability by interest and reduce it by payments. Depreciate the right of use from commencement over the shorter three-year lease term as ownership does not transfer and no qualifying purchase option exists (IFRS 16:31–32, 36–38)."),
          b("الجزء المتداول هو مبلغ أصل الالتزام المستحق خلال 12 شهراً وليس إجمالي الدفعة النقدية شاملاً فائدة مستقبلية لم تتراكم (IFRS 18:96، 101).", "Current classification covers the liability principal due within twelve months, not the gross cash payment including future unaccrued interest (IFRS 18:96, 101).")
        ],
        marking: [
          m("q3b-1",1,"الفائدة 19.2.", "Interest 19.2."),
          m("q3b-2",1,"الالتزام الختامي 220.0 بعد دفع 120.", "Closing liability 220.0 after payment 120."),
          m("q3b-3",1,"مدة الإهلاك 3 سنوات والسبب.", "Three-year depreciation period and rationale."),
          m("q3b-4",1,"الإهلاك 111.9 وأصل الحق 223.8.", "Depreciation 111.9 and ROU 223.8."),
          m("q3b-5",1,"الجزء المتداول من أصل الالتزام 106.8.", "Current principal 106.8."),
          m("q3b-6",1,"غير المتداول 113.2.", "Non-current balance 113.2.")
        ],
        traps: [
          b("لا تستخدم ست سنوات عمر الآلة هنا. حق الاستخدام لا يمتد بعد الثلاث سنوات.", "Do not use the machine's six-year life. The ROU does not extend beyond three years."),
          b("لا تعترف بفائدة لم تتراكم عند تقسيم الالتزام بين المتداول وغير المتداول.", "Do not recognise unaccrued interest when splitting the liability.")
        ]
      },
      {
        partId: "q3c",
        show: [
          b("١. التزام الإيجار في 1 يناير 20X8 بعد إعادة القياس = 132 × (0.943396 + 0.889996) = 242.008 ≈ 242.0، بخصم 6% الأصلي.", "1. Liability on 1 January 20X8 after remeasurement = 132 × (0.943396 + 0.889996) = 242.008 ≈ 242.0, discounted at the original 6%."),
          b("٢. زيادة الالتزام = 242.008 − 220.007 = 22.001 ≈ 22.0. مدين أصل حق الاستخدام 22.0؛ دائن التزام الإيجار 22.0. أصل الحق بعد التعديل = 223.841 + 22.001 = 245.842.", "2. Liability increase = 242.008 − 220.007 = 22.001 ≈ 22.0. Dr ROU 22.0; Cr lease liability 22.0. Adjusted ROU = 223.841 + 22.001 = 245.842."),
          b("٣. فائدة 20X8 = 242.008 × 6% = 14.520 ≈ 14.5. التزام 31 ديسمبر 20X8 = 242.008 + 14.520 − 132 = 124.528 ≈ 124.5؛ كله متداول إذ لا يتبقى سوى دفعة نهاية 20X9.", "3. 20X8 interest = 242.008 × 6% = 14.520 ≈ 14.5. Liability at 31 December 20X8 = 242.008 + 14.520 − 132 = 124.528 ≈ 124.5; entirely current because the only remaining payment is due at end of 20X9."),
          b("٤. إهلاك 20X8 = 245.842 ÷ 2 = 122.921 ≈ 122.9؛ أصل حق الاستخدام في نهاية السنة = 245.842 − 122.921 = 122.921 ≈ 122.9.", "4. 20X8 depreciation = 245.842 ÷ 2 = 122.921 ≈ 122.9; closing ROU = 245.842 − 122.921 = 122.921 ≈ 122.9.")
        ],
        tables: [
          {
            title: b("إعادة القياس وجدول الالتزام المعدل (بالألف)","Remeasurement and revised liability schedule (CU'000)"),
            headers: [b("البند أو الفترة","Item or period"),b("افتتاحي","Opening"),b("تعديل/فائدة","Adjustment/interest"),b("دفعة","Payment"),b("ختامي","Closing")],
            rows: [
              [b("1 يناير 20X8: إعادة القياس","1 January 20X8: remeasurement"),n("220.0"),n("22.0"),n("—"),n("242.0")],
              [n("20X8"),n("242.0"),n("14.5"),n("(132.0)"),n("124.5")],
              [n("20X9"),n("124.5"),n("7.5"),n("(132.0)"),n("0.0")]
            ]
          },
          {
            title: b("حركة أصل حق الاستخدام (بالألف)","Movement of ROU asset (CU'000)"),
            headers: [b("الفترة","Period"),b("افتتاحي","Opening"),b("إعادة القياس","Remeasurement"),b("الإهلاك","Depreciation"),b("ختامي","Closing")],
            rows: [
              [n("20X7"),n("335.8"),n("—"),n("(111.9)"),n("223.8")],
              [n("20X8"),n("223.8"),n("22.0"),n("(122.9)"),n("122.9")],
              [n("20X9"),n("122.9"),n("—"),n("(122.9)"),n("0.0")]
            ]
          }
        ],
        explain: [
          b("إعادة القياس (remeasurement) لازمة عندما يبدأ تغير الدفعات الناتج عن مؤشر في التأثير في التدفقات الفعلية. تغير مؤشر أسعار المستهلك ليس تغير سعر فائدة عائم، ولا تعديل نطاق أو مدة؛ لذلك يبقى معدل الخصم الأصلي 6%، لا معدل الاقتراض الجديد 8% (IFRS 16:39، 42(b)، 43).", "Remeasure when an index-linked payment change takes effect in actual cash flows. A consumer price index is not a floating interest-rate change or a scope/term modification, so retain the original 6%, not the new 8% borrowing rate (IFRS 16:39, 42(b), 43)."),
          b("أثر إعادة القياس يزيد أصل حق الاستخدام، ثم يوزع الإهلاك على السنتين المتبقيتين من 1 يناير 20X8، ولا يعاد احتساب إهلاك 20X7 (IFRS 16:31–32، 39).", "Remeasurement increases the ROU asset; depreciate over the two remaining years from 1 January 20X8 without restating 20X7 depreciation (IFRS 16:31–32, 39).")
        ],
        marking: [
          m("q3c-1",1,"تحديد بدء تغير مؤشر الدفعات في 1 يناير 20X8.", "Identify effective index change on 1 January 20X8."),
          m("q3c-2",1,"استخدام 6% وليس 8% وبيان السبب.", "Use 6% not 8%, with reason."),
          m("q3c-3",1,"الالتزام المعاد قياسه 242.0.", "Remeasured liability 242.0."),
          m("q3c-4",1,"22.0 زيادة الالتزام وحق الاستخدام بقيد صحيح.", "22.0 increase to liability and ROU with correct entry."),
          m("q3c-5",1,"فائدة 14.5 والالتزام الختامي 124.5.", "Interest 14.5 and closing liability 124.5."),
          m("q3c-6",1,"أصل حق الاستخدام المعدل 245.8 والإهلاك الجديد 122.9.", "Adjusted ROU 245.8 and revised depreciation 122.9."),
          m("q3c-7",1,"أصل حق الاستخدام الختامي 122.9 والالتزام المتداول.", "Closing ROU 122.9 and current liability classification.")
        ],
        traps: [
          b("لا تطبق 8% لمجرد أنه معدل الاقتراض الجديد. نوع سبب إعادة القياس هو ما يحكم معدل الخصم.", "Do not use 8% just because borrowing rates changed. The remeasurement trigger governs the discount rate."),
          b("لا تحمل الزيادة 22.0 على الربح والخسارة مباشرة؛ تُعدل حق الاستخدام في هذه الحالة.", "Do not expense the 22.0 increase immediately; adjust the ROU in this case.")
        ]
      },
      {
        partId: "q3d",
        show: [
          b("١. عند 31 ديسمبر 20X7: حق استخدام 223.8؛ التزام إيجار متداول 106.8 وغير متداول 113.2. في 31 ديسمبر 20X8: حق استخدام 122.9 والتزام متداول 124.5.", "1. At 31 December 20X7: ROU 223.8; current lease liability 106.8 and non-current 113.2. At 31 December 20X8: ROU 122.9 and current liability 124.5."),
          b("٢. أمثلة إفصاحات كمية لسنة 20X7: إهلاك حق الاستخدام 111.9؛ مصروف الفائدة 19.2؛ إضافات حق الاستخدام 335.8؛ رصيده الختامي 223.8؛ إجمالي التدفق النقدي المتعلق بالإيجار حسب المبالغ المدفوعة ومكوناته؛ تحليل آجال الالتزامات منفصل.", "2. Examples of 20X7 disclosures: ROU depreciation 111.9; interest expense 19.2; ROU additions 335.8; closing ROU 223.8; total lease cash outflow using actual payments and components; separate maturity analysis of liabilities.")
        ],
        explain: [
          b("يعرض حق الاستخدام والتزام الإيجار في بنود منفصلة أو تحدد البنود التي تتضمنهما في الإيضاحات؛ ويفصل المصروف الناتج عن الفائدة عن إهلاك حق الاستخدام (IFRS 16:47، 49). في شركة تصنيع Hedgerow يكون الإهلاك ضمن التشغيل (عند بيع الإنتاج) والفائدة ضمن التمويل (IFRS 18:52، 61، B54(c)).", "Present ROU and lease liabilities separately or disclose the line items containing them. Distinguish liability interest from ROU depreciation (IFRS 16:47, 49). For manufacturing entity Hedgerow, depreciation is operating (as output is sold) and liability interest is financing (IFRS 18:52, 61, B54(c))."),
          b("الإفصاحات تهدف إلى تمكين المستخدم من تقييم أثر الإيجارات على المركز والأداء والتدفقات؛ وتشمل القياسات الكمية لفئات حق الاستخدام والمصاريف والتدفقات، وتحليل الاستحقاق منفصلاً (IFRS 16:51، 53، 58).", "Disclosures allow assessment of lease effects on financial position, performance and cash flows; include quantitative asset-class measurements, expenses, cash outflows and a separate maturity analysis (IFRS 16:51, 53, 58).")
        ],
        marking: [
          m("q3d-1",1,"عرض حق الاستخدام والالتزام أو الإفصاح عن البنود المتضمنة مع التصنيف.", "Present ROU and liability or disclose containing lines and classifications."),
          m("q3d-2",1,"الفائدة تمويلية منفصلة عن الإهلاك التشغيلي.", "Interest financing, distinct from operating depreciation."),
          m("q3d-3",1,"ذكر إفصاحات كمية مناسبة (اثنان على الأقل) وتحليل الاستحقاق.", "State relevant quantitative disclosures (at least two) and maturity analysis.")
        ],
        traps: [
          b("لا تعرض كامل الدفعة السنوية 120 كمصروف إيجار تشغيلي.", "Do not report the entire annual payment 120 as operating rental expense."),
          b("الإفصاح عن الفائدة وحده لا يكفي؛ يلزم فهم أثر الأصل والالتزام والتدفقات ومواعيد الاستحقاق.", "Interest disclosure alone is insufficient; explain asset, liability, cash and maturity implications.")
        ]
      }
    ],
    links: [
      lesson("IFRS 16","ifrs-16","عقود الإيجار","Leases"),
      lesson("IAS 16","ias-16","العقارات والآلات والمعدات","Property, plant and equipment"),
      lesson("IFRS 18","ifrs-18","عرض القوائم المالية والإفصاح فيها","Presentation and disclosure"), glossary
    ]
  },
  {
    questionId: "q4",
    parts: [
      {
        partId: "q4a",
        show: [
          b("١. قبل إعادة التقييم: الفرق المؤقت الخاضع للضريبة = 2,400 − 1,800 = 600، والتزام الضريبة المؤجلة = 600 × 25% = 150. مقارنة بالافتتاحي 120، الزيادة 30 مصروف ضريبة مؤجلة في الربح أو الخسارة.", "1. Before revaluation: taxable temporary difference = 2,400 − 1,800 = 600, deferred tax liability = 600 × 25% = 150. Compared with the opening 120, increase 30 is deferred tax expense in profit or loss."),
          b("٢. بعد إعادة التقييم: القيمة الدفترية 2,800، الأساس الضريبي 1,800؛ الفرق 1,000 × 25% = 250 التزاماً ضريبياً مؤجلاً في نهاية السنة. أثر إعادة التقييم 400 × 25% = 100 مصروف ضريبة في الدخل الشامل الآخر (OCI)، وصافي زيادة التقييم في OCI = 300.", "2. After revaluation: carrying amount 2,800, tax base 1,800; difference 1,000 × 25% = closing DTL 250. Revaluation tax 400 × 25% = 100 expense in OCI, leaving net revaluation movement in OCI 300."),
          b("٣. مخصص الضمان: 160 − صفر (الأساس الضريبي للالتزام) = فرق مؤقت قابل للخصم 160؛ أصل ضريبي مؤجل 40 = 160 × 25%. زيادة الأصل 40 دخل ضريبة مؤجلة في الربح أو الخسارة.", "3. Warranty: 160 − nil liability tax base = deductible temporary difference 160; deferred tax asset = 160 × 25% = 40. Increase in DTA 40 gives deferred tax income in profit or loss."),
          b("٤. قيود السنة: مدين مصروف الضريبة (P&L) 30، ومدين ضريبة OCI 100، دائن التزام ضريبي مؤجل 130. مدين أصل ضريبي مؤجل 40، دائن دخل ضريبي مؤجل (P&L) 40. صافي أثر P&L = دخل ضريبي مؤجل 10. في المركز المالي يُعرض التزام 250 وأصل 40 منفصلين ضمن غير المتداول.", "4. Period entries: Dr deferred tax expense (P&L) 30 and Dr OCI tax 100; Cr DTL 130. Dr DTA 40; Cr deferred tax income (P&L) 40. Net P&L effect: deferred tax income 10. Present DTL 250 and DTA 40 separately as non-current.")
        ],
        tables: [
          {
            title: b("الضريبة المؤجلة في 31 ديسمبر (بالألف)","Deferred tax at 31 December (CU'000)"),
            headers: [b("البند","Line item"),b("القيمة الدفترية","Carrying amount"),b("الأساس الضريبي","Tax base"),b("الفرق المؤقت","Temporary difference"),b("الضريبة المؤجلة","Deferred tax")],
            rows: [
              [b("الأصل قبل إعادة التقييم","PPE before revaluation"),n("2,400"),n("1,800"),n("600"),b("التزام 150","DTL 150")],
              [b("الأصل بعد إعادة التقييم","PPE after revaluation"),n("2,800"),n("1,800"),n("1,000"),b("التزام 250","DTL 250")],
              [b("مخصص الضمان","Warranty provision"),n("160"),n("0"),n("160"),b("أصل 40","DTA 40")]
            ]
          },
          {
            title: b("حركة الضريبة المؤجلة ومكان إثباتها","Deferred tax movement and recognition"),
            headers: [b("البند","Line item"),b("افتتاحي","Opening"),b("الربح أو الخسارة","Profit or loss"),b("الدخل الشامل الآخر","OCI"),b("ختامي","Closing")],
            rows: [
              [b("التزام الضريبة المؤجلة","Deferred tax liability"),n("120"),n("30"),n("100"),n("250")],
              [b("أصل الضريبة المؤجلة","Deferred tax asset"),n("0"),n("40"),n("0"),n("40")],
              [b("أثر الضريبة في القوائم","Tax charge/(income)"),n("—"),b("دخل (10)","Income (10)"),b("مصروف 100","Expense 100"),b("عرض منفصل للأصل والالتزام","Separate presentation")]
            ]
          }
        ],
        explain: [
          b("لا يتعلق الاعتراف بالضريبة المؤجلة بسداد ضريبة اليوم. القيمة الدفترية هي القيمة المحاسبية، والأساس الضريبي هو المبلغ الذي يسمح به النظام الضريبي عند استرداد الأصل أو تسوية الالتزام. إذا تولدت ضريبة مستقبلية إضافية عند الاسترداد يكون الفرق خاضعاً للضريبة، والعكس فرق قابل للخصم (IAS 12:5، 7–8، 10، 15، 24).", "Deferred recognition does not depend on a current tax payment. Carrying amount is the accounting amount; tax base is the amount attributed for tax consequences of recovery or settlement. Recovery causing additional future tax creates a taxable difference, whereas a difference giving future deductions is deductible (IAS 12:5, 7–8, 10, 15, 24)."),
          b("زيادة التقييم في OCI، لذا أثرها الضريبي في OCI. التغيرات الأخرى تتبع الربح أو الخسارة؛ ويقاس المبلغ بمعدلات enacted/substantively enacted المتوقع تطبيقها عند الانعكاس، وهنا 25%. الاعتراف بالأصل الضريبي مشروط برجحان أرباح ضريبية مستقبلية كافية، متحقق هنا (IAS 12:24، 47، 58، 61A).", "Tax on the revaluation follows the gain into OCI; other changes follow profit or loss. Use enacted/substantively enacted rates expected at reversal, here 25%. DTA recognition requires probable future taxable profit, supported here (IAS 12:24, 47, 58, 61A)."),
          b("لا تتحقق شروط المقاصة لعدم وجود الحق القانوني القابل للتنفيذ بين الكيانين. تعرض الضريبة المؤجلة غير متداولة، ولو انعكس بعضها خلال سنة (IAS 12:74؛ IFRS 18:98).", "Offset criteria fail because there is no enforceable legal right between the entities. Deferred tax is classified non-current even if some reverses within a year (IAS 12:74; IFRS 18:98).")
        ],
        marking: [
          m("q4a-1",1,"بيان سبب الاعتراف بالضريبة المؤجلة بصرف النظر عن السداد الحالي.", "Explain why deferred tax is recognised irrespective of current payment."),
          m("q4a-2",1,"تمييز القيمة الدفترية والأساس الضريبي والفرق المؤقت.", "Distinguish carrying amount, tax base and temporary difference."),
          m("q4a-3",1,"قبل إعادة التقييم: فرق 600 والتزام 150.", "Pre-revaluation difference 600 and DTL 150."),
          m("q4a-4",1,"زيادة الالتزام 30 في الربح أو الخسارة.", "30 DTL increase in profit or loss."),
          m("q4a-5",1,"بعد التقييم: فرق 1,000 والتزام 250.", "Post-revaluation difference 1,000 and DTL 250."),
          m("q4a-6",1,"100 أثر ضريبي في OCI وصافي مكسب 300.", "100 tax in OCI, net gain 300."),
          m("q4a-7",1,"الضمان: فرق قابل للخصم 160.", "Warranty deductible difference 160."),
          m("q4a-8",1,"أصل 40 لوجود أرباح ضريبية مستقبلية مرجحة.", "DTA 40 supported by probable taxable profits."),
          m("q4a-9",1,"صافي دخل ضريبي 10 في P&L.", "Net deferred tax income 10 in P&L."),
          m("q4a-10",1,"أصل والتزام منفصلان غير متداولين؛ لا حق للمقاصة.", "Separate non-current asset and liability; no offset right.")
        ],
        traps: [
          b("لا تطرح الالتزام الضريبي 250 بالكامل من OCI؛ OCI يحمل فقط أثر الزيادة المرتبطة بإعادة التقييم 100.", "Do not charge the whole 250 DTL to OCI; only the 100 incremental revaluation-related tax belongs there."),
          b("لا تقاصّ الأصل 40 والالتزام 250 لأنهما ضريبتان مؤجلتان في كيانين لا حق مقاصة بينهما.", "Do not offset DTA 40 and DTL 250 across the two entities lacking an offset right.")
        ]
      },
      {
        partId: "q4b",
        show: [
          b("١. تحقق التصنيف في 30 سبتمبر 20X7. القيمة العادلة ناقص تكاليف البيع = 860 − 30 = 830. الأقل من القيمة الدفترية 900 و830 هو 830؛ خسارة القياس 70.", "1. Classification occurs on 30 September 20X7. Fair value less costs to sell = 860 − 30 = 830. Lower of carrying amount 900 and 830 = 830; measurement loss 70."),
          b("٢. في 31 ديسمبر: القيمة العادلة ناقص تكاليف البيع = 890 − 30 = 860. زيادة 30 من قيمة 830 تسترد من خسارة 70 السابقة، لذا يعترف بمكسب 30 (لا يتجاوز حد الخسارة) وتصبح قيمة الأصل 860.", "2. At 31 December: fair value less costs to sell = 890 − 30 = 860. Increase of 30 from 830 reverses part of the previous 70 loss without exceeding the cap, resulting in a carrying amount of 860."),
          b("٣. الأثر الصافي لسنة 20X7 بعد التصنيف = خسارة 70 − مكسب 30 = 40. لا إهلاك بعد 30 سبتمبر. عرض الأصل 860 منفصلاً ضمن الأصول المتداولة المحتفظ بها للبيع.", "3. Net post-classification effect in 20X7 = 70 loss − 30 gain = 40 loss. No depreciation after 30 September. Present asset 860 separately as held-for-sale current asset.")
        ],
        explain: [
          b("تتحقق شروط الاسترداد أساساً ببيع الأصل لا باستخدامه المستمر، وأنه متاح للبيع فوراً في حالته الراهنة وأن البيع مرجح بدرجة عالية: التزام الإدارة، تسويق فعلي بسعر مناسب، إكمال متوقع خلال سنة وعدم توقع تغيير جوهري. كل ذلك تحقق في 30 سبتمبر (IFRS 5:6–8).", "Recovery is principally through sale rather than continuing use; the asset is available for immediate sale in its present condition, and sale is highly probable: committed management, active marketing at a reasonable price, expected completion within one year and plan unlikely to change. All are met on 30 September (IFRS 5:6–8)."),
          b("يقاس الأصل قبل التصنيف وفق معياره السابق ثم بالأقل من القيمة الدفترية والقيمة العادلة ناقص تكاليف البيع. أي ارتفاع لاحق مقيد بالخسائر التراكمية السابقة. يتوقف الإهلاك فور التصنيف لا عند نقل الملكية قانوناً (IFRS 5:15، 18، 20–21، 25).", "Immediately before classification apply the previous standard, then measure at the lower of carrying amount and fair value less costs to sell. A subsequent gain is capped by cumulative prior impairment losses. Depreciation ceases on classification, not on legal transfer of title (IFRS 5:15, 18, 20–21, 25)."),
          b("يظهر منفصلاً في قائمة المركز المالي مع الإفصاح عن وصف الأصل وظروف البيع وتوقيته. ليس عملية غير مستمرة لأنه ليس خط عمل رئيسياً أو منطقة جغرافية رئيسية منفصلة (IFRS 5:32، 38، 41).", "Present separately in the statement of financial position and disclose asset description, circumstances and timing. This is not a discontinued operation because it is not a separate major business line or geographical area (IFRS 5:32, 38, 41).")
        ],
        marking: [
          m("q4b-1",2,"استرداد عن طريق البيع؛ تطبيق شروط الجاهزية والاحتمال العالي وخطة السنة على الوقائع.", "Recovery by sale; apply immediate availability, high probability and one-year plan to facts."),
          m("q4b-2",1,"تحديد 30 سبتمبر تاريخ التصنيف والقياس بالأقل.", "30 September classification with lower-of measurement."),
          m("q4b-3",1,"830 قيمة أولية وخسارة 70.", "Initial carrying amount 830, loss 70."),
          m("q4b-4",1,"زيادة لاحقة 30 وقيدها بالخسارة السابقة؛ القيمة 860.", "Later 30 gain capped by prior loss; carrying amount 860."),
          m("q4b-5",1,"توقف الإهلاك عند التصنيف، لا تاريخ البيع.", "Cease depreciation on classification, not sale."),
          m("q4b-6",1,"بند مستقل في المركز المالي مع وصف وظروف البيع.", "Separate balance-sheet line and disposal circumstances disclosure."),
          m("q4b-7",1,"ليست عملية غير مستمرة وفق الوقائع.", "Not a discontinued operation on the facts.")
        ],
        traps: [
          b("لا تستخدم القيمة العادلة 860 عند التصنيف دون خصم تكلفة البيع 30.", "Do not use fair value 860 at classification without deducting selling costs 30."),
          b("لا تستمر بالإهلاك أثناء انتظار التسجيل أو البيع.", "Do not continue depreciation while waiting for legal transfer or sale.")
        ]
      },
      {
        partId: "q4c",
        show: [
          b("١. التصفية في 22 يناير تؤكد حالة تعثر موجودة فعلاً في 31 ديسمبر. القيمة الإجمالية 230؛ المبلغ المتوقع تحصيله 30؛ مخصص الخسارة المطلوب 200. القيد الإضافي = 200 − 20 المسجل = 180: مدين خسارة ائتمانية 180، دائن مخصص خسارة ائتمانية 180. صافي المدين 30.", "1. The 22 January liquidation confirms existing year-end distress. Gross 230; expected recovery 30; required loss allowance 200. Additional entry = 200 − 20 already recognised = 180: Dr credit impairment loss 180, Cr loss allowance 180. Net receivable 30."),
          b("٢. الحريق في 9 فبراير نشأ بسبب حادث جديد بعد نهاية الفترة. لا تعديل على مبلغ الأصل أو الربح لعام 20X7. يذكر في الإيضاح وصف الحادث والخسارة المادية المقدرة 420؛ وإذا تعذر تقدير أثر حدث مماثل، يذكر عدم إمكان التقدير. الاستمرارية غير مهددة وفق الوقائع.", "2. Fire on 9 February was caused by a new post-year-end accident. No adjustment to 20X7 asset or profit. Disclose the nature and estimated material financial effect 420; if a similar event could not be estimated, state that fact. Going concern is not threatened on the facts.")
        ],
        explain: [
          b("يقصد بالأحداث بعد فترة التقرير الوقائع بين نهاية الفترة وتاريخ الترخيص بإصدار القوائم، وهنا حتى 20 فبراير. الحدث المعدل (adjusting event) يقدم دليلاً إضافياً عن وضع قائم في نهاية الفترة؛ غير المعدل (non-adjusting event) يدل على وضع نشأ بعدها (IAS 10:3، 8–10).", "Events after the reporting period occur between reporting end and authorisation for issue, here through 20 February. Adjusting events provide further evidence of existing year-end conditions; non-adjusting events indicate new conditions arising afterwards (IAS 10:3, 8–10)."),
          b("تصفية العميل تؤكد تعثره القائم في نهاية السنة وتعدل الخسارة الائتمانية وفق IAS 10:9(b)(i) وIFRS 9:5.5.15، 5.5.17. الحريق مثال على حدث غير معدل إذا نشأ بعد نهاية الفترة؛ الإفصاح واجب عندما تكون المعلومات مهمة (IAS 10:21–22).", "Customer liquidation confirms existing year-end impairment and updates the credit loss under IAS 10:9(b)(i) and IFRS 9:5.5.15, 5.5.17. A new post-year-end fire is non-adjusting; disclosure is required if material (IAS 10:21–22).")
        ],
        marking: [
          m("q4c-1",1,"تحديد نافذة الأحداث حتى 20 فبراير والتمييز بين الحالتين.", "Identify events window through 20 February and distinguish conditions."),
          m("q4c-2",1,"التصفية دليل على تعثر موجود في 31 ديسمبر، حدث معدل.", "Liquidation confirms year-end distress, adjusting."),
          m("q4c-3",1,"مخصص إجمالي 200 وصافي المدين 30.", "Required allowance 200 and net receivable 30."),
          m("q4c-4",1,"القيد الإضافي 180 (لا تسجيل 200 إضافية).", "Additional entry 180, not another 200."),
          m("q4c-5",1,"الحريق بسبب ظرف جديد، حدث غير معدل.", "Fire arises from new circumstances, non-adjusting."),
          m("q4c-6",1,"لا تعديل 20X7؛ الإفصاح عن نوع الحادث والأثر 420.", "No adjustment to 20X7; disclose nature and 420 effect."),
          m("q4c-7",1,"ربط الإفصاح بأهمية الأثر وتأكيد أن الحريق لا يهدد الاستمرارية هنا.", "Link disclosure to materiality and confirm the fire does not threaten going concern.")
        ],
        traps: [
          b("ليس تاريخ وقوع الحدث وحده عامل الحسم؛ السؤال هو: هل قدّم دليلاً على حالة قائمة في تاريخ التقرير؟", "Date alone is not decisive: does the event provide evidence about conditions existing at reporting date?"),
          b("لا تضف المخصص المطلوب 200 كله على المخصص 20؛ الزيادة فقط 180.", "Do not add the full required allowance 200 to the existing 20; only add 180.")
        ]
      }
    ],
    links: [
      lesson("IAS 12","ias-12","ضرائب الدخل","Income taxes"),
      lesson("IAS 16","ias-16","العقارات والآلات والمعدات","Property, plant and equipment"),
      lesson("IFRS 5","ifrs-5","الأصول غير المتداولة المحتفظ بها للبيع والعمليات غير المستمرة","Non-current assets held for sale and discontinued operations"),
      lesson("IAS 10","ias-10","الأحداث بعد فترة التقرير","Events after the reporting period"),
      lesson("IFRS 9","ifrs-9","الأدوات المالية","Financial instruments"),
      lesson("IFRS 18","ifrs-18","عرض القوائم المالية والإفصاح فيها","Presentation and disclosure"), glossary
    ]
  }
];
