import type { Bilingual, MockQuestionSolution } from "../lib/dipifr-mock-types";
const b = (ar: string, en: string): Bilingual => ({ ar, en });
const n = (value: string): Bilingual => b(value, value);
const m = (id: string, marks: number, ar: string, en: string) => ({
  id: "p18-" + id,
  marks,
  text: b(ar, en),
});
const l = (standard: string, slug: string, ar: string, en: string) => ({
  standard,
  href: "/library/standards/" + slug,
  title: b(ar, en),
});
const g = {
  standard: "Glossary",
  href: "/library/glossary",
  title: b("فهرس المصطلحات", "Terminology index"),
};

export const paper18Solutions: MockQuestionSolution[] = [
  {
    questionId: "q1",
    parts: [
      {
        partId: "q1a",
        show: [
          b(
            "1. صافي أصول ريد عند الاستحواذ = 2,000 رأس مال + 1,000 محتجز + 400 فرق قيمة عادلة = 3,400. الحصة غير المسيطرة عند الاستحواذ = 20% × 3,400 = 680. الشهرة = 3,600 + 680 − 3,400 = 880.",
            "1. Reed's acquisition net assets = share capital 2,000 + retained earnings 1,000 + fair-value uplift 400 = 3,400. Acquisition NCI = 20% × 3,400 = 680. Goodwill = 3,600 + 680 − 3,400 = 880.",
          ),
          b(
            "2. الإهلاك الإضافي سنة كاملة = 400 ÷ 4 = 100. المتبقي من فرق القيمة 300. صافي الأصول المعدلة عند الإقفال = 2,000 + 1,500 + 300 = 3,800؛ الحركة بعد الاستحواذ = 400. نصيب الأم = 320، ونصيب غير المسيطرين 80؛ رصيد NCI = 760.",
            "2. Full-year incremental depreciation = 400 ÷ 4 = 100; remaining uplift 300. Adjusted closing net assets = 2,000 + 1,500 + 300 = 3,800; post-acquisition movement 400. Parent's share 320, NCI share 80; closing NCI 760.",
          ),
          b(
            "3. زميلة ووفن: صافي الأصول المحدد عند الشراء = 2,500 + 900 + 200 = 3,600؛ حصة 30% = 1,080؛ شهرة ضمن الاستثمار = 1,200 − 1,080 = 120. لا تدرج منفصلة. فرق إهلاك 6 أشهر = 200 ÷ 5 × 6/12 = 20. نصيب المجموعة من الربح المعدل = (300 − 20) × 30% = 84.",
            "3. Associate Woven: identifiable acquisition net assets = 2,500 + 900 + 200 = 3,600; 30% share = 1,080; goodwill embedded in investment = 1,200 − 1,080 = 120, not separately presented. Six-month extra depreciation = 200 ÷ 5 × 6/12 = 20. Group share of adjusted profit = (300 − 20) × 30% = 84.",
          ),
          b(
            "4. حصة التوزيع 60 × 30% = 18 تخفض الاستثمار؛ أزل إيراد 18 من محتجز الأم لأنه أُثبت بطريقة التكلفة. الربح غير المحقق من بيع إلى الزميلة = 100 × 30% = 30 فقط من منظور المجموعة؛ يخفض محتجز المجموعة والاستثمار. الاستثمار الختامي = 1,200 + 84 − 18 − 30 = 1,236.",
            "4. Dividend share 60 × 30% = 18 reduces investment; remove dividend income 18 from parent retained earnings under the equity method. Unrealised downstream gain = 100 × 30% = 30 from the group perspective; reduce group retained earnings and investment. Closing investment = 1,200 + 84 − 18 − 30 = 1,236.",
          ),
          b(
            "5. بضاعة الطريق: صحح دفاتر ريد أولاً (مدين مخزون 160، دائن دائنون 160) لأن السيطرة انتقلت قبل نهاية السنة. ألغ المقابلة 160 بين مديني فلينت ودائني ريد المعدلين. ثم مدين محتجز الأم 40، دائن المخزون 40 لإلغاء ربح البيع الداخلي بالكامل. القيمة المضافة للمخزون المجمع = 160 − 40 = 120؛ لا تعديل على نصيب الأقلية لأن البيع من الأم.",
            "5. Goods in transit: first correct Reed (Dr inventory 160, Cr payables 160), as control passed before year end. Eliminate Flint's receivable 160 against Reed's adjusted payable. Then Dr parent retained earnings 40, Cr inventory 40 to eliminate all intragroup profit. Group inventory addition = 160 − 40 = 120; no NCI adjustment because the seller is the parent.",
          ),
          b(
            "6. المحتجز المجمع = 7,400 + 320 + 84 − 18 − 30 − 40 = 7,716. العقارات والآلات والمعدات = 10,500 + 4,000 + 300 = 14,800. المخزون = 1,800 + 1,000 + 120 = 2,920؛ المدينون = 1,400 + 900 − 160 = 2,140؛ الدائنون = 2,100 + 1,200 + 160 − 160 = 3,300. التوازن 22,776 = 14,476 + 8,300، والفرق صفر.",
            "6. Group retained earnings = 7,400 + 320 + 84 − 18 − 30 − 40 = 7,716. PPE = 10,500 + 4,000 + 300 = 14,800. Inventories = 1,800 + 1,000 + 120 = 2,920; receivables = 1,400 + 900 − 160 = 2,140; payables = 2,100 + 1,200 + 160 − 160 = 3,300. Balance 22,776 = 14,476 + 8,300; residual nil.",
          ),
        ],
        tables: [
          {
            title: b(
              "قائمة المركز المالي المجمعة في 31 ديسمبر 20X9",
              "Consolidated statement of financial position, 31 December 20X9",
            ),
            headers: [b("البند", "Line item"), b("ألف CU", "CU000")],
            rows: [
              [b("عقارات وآلات ومعدات", "Property, plant and equipment"), n("14,800")],
              [b("الشهرة", "Goodwill"), n("880")],
              [b("استثمار في شركة زميلة", "Investment in associate"), n("1,236")],
              [b("إجمالي الأصول غير المتداولة", "Total non-current assets"), n("16,916")],
              [b("المخزون", "Inventories"), n("2,920")],
              [b("المدينون", "Receivables"), n("2,140")],
              [b("النقد", "Cash"), n("800")],
              [b("إجمالي الأصول المتداولة", "Total current assets"), n("5,860")],
              [b("إجمالي الأصول", "Total assets"), n("22,776")],
              [b("رأس مال الأم", "Parent share capital"), n("6,000")],
              [b("الأرباح المحتجزة", "Retained earnings"), n("7,716")],
              [b("الحصص غير المسيطرة", "Non-controlling interests"), n("760")],
              [b("إجمالي حقوق الملكية", "Total equity"), n("14,476")],
              [b("اقتراض غير متداول", "Non-current borrowings"), n("5,000")],
              [b("دائنون متداولون", "Current payables"), n("3,300")],
              [b("إجمالي الالتزامات", "Total liabilities"), n("8,300")],
              [b("إجمالي حقوق الملكية والالتزامات", "Total equity and liabilities"), n("22,776")],
            ],
          },
        ],
        explain: [
          b(
            "IFRS 3:18–19,32: تقاس أصول والتزامات التابعة القابلة للتحديد بالقيمة العادلة في تاريخ الاستحواذ، وتقاس الشهرة مقابل كامل صافي الأصول مع طريقة قياس NCI المختارة. IAS 16:50,55: يستهلك فرق القيمة على العمر المتبقي من تاريخ الاستحواذ لأغراض التجميع.",
            "IFRS 3:18–19,32: measure identifiable subsidiary assets and liabilities at acquisition-date fair value; goodwill uses the whole net assets and selected NCI basis. IAS 16:50,55: depreciate the uplift over remaining life from acquisition for consolidation.",
          ),
          b(
            "IFRS 10:B86,B94: تجميع كامل أصول والتزامات التابعة وإلغاء التعاملات داخل المجموعة بالكامل، مع نسبة توزيع نتائج التابعة بعد الاستحواذ. البضاعة التي انتقلت السيطرة عليها داخل المجموعة قبل الإقفال يجب إثباتها لدى المستلم أولاً قبل الإلغاء.",
            "IFRS 10:B86,B94: consolidate subsidiary assets and liabilities in full; eliminate intragroup transactions in full and allocate post-acquisition results. Goods controlled by the receiving entity before year-end must first be recognised there before elimination.",
          ),
          b(
            "IAS 28:10,28,32: تستخدم طريقة حقوق الملكية؛ حصة نتائج الزميلة المعدلة بفروق القيمة تزيد الاستثمار، والتوزيعات تخفضه، والربح غير المحقق من البيع النازل للزميلة يستبعد بنسبة حصة المستثمر فقط. لا تجمع أصول الزميلة والتزاماتها بنداً ببند.",
            "IAS 28:10,28,32: apply the equity method; share of associate results adjusted for acquisition fair values increases investment, distributions reduce it, and downstream unrealised profit is eliminated only to investor's interest. Do not line-by-line consolidate the associate.",
          ),
        ],
        marking: [
          m("q1a-01", 1, "المقابل 3,600", "Consideration 3,600"),
          m(
            "q1a-02",
            1,
            "رأس المال والمحتجز قبل الاستحواذ 3,000",
            "Pre-acquisition capital and retained earnings 3,000",
          ),
          m("q1a-03", 1, "إضافة 400 لصافي الأصول 3,400", "Add uplift 400 to net assets 3,400"),
          m("q1a-04", 1, "حصة غير المسيطرين الابتدائية 680", "Acquisition NCI 680"),
          m("q1a-05", 2, "معادلة الشهرة والرصيد 880", "Goodwill formula and 880"),
          m(
            "q1a-06",
            1,
            "الإهلاك 100 وفرق القيمة المتبقي 300",
            "Depreciation 100 and remaining uplift 300",
          ),
          m(
            "q1a-07",
            1,
            "صافي أصول التابعة الختامية 3,800 وحركة 400",
            "Closing subsidiary net assets 3,800 and movement 400",
          ),
          m("q1a-08", 1, "نصيب الأم 320", "Parent share 320"),
          m("q1a-09", 1, "نصيب غير المسيطرين 80 ورصيد 760", "NCI share 80 and closing 760"),
          m(
            "q1a-10",
            1,
            "صافي أصول الزميلة 3,600 وحصة 1,080",
            "Associate net assets 3,600 and share 1,080",
          ),
          m("q1a-11", 1, "شهرة ضمن الاستثمار 120", "Embedded goodwill 120"),
          m("q1a-12", 1, "إهلاك الزميلة الإضافي 20", "Associate extra depreciation 20"),
          m("q1a-13", 1, "نصيب ربح الزميلة 84", "Share of associate profit 84"),
          m(
            "q1a-14",
            1,
            "تعديل التوزيع 18 في الاستثمار والمحتجز",
            "Dividend adjustment 18 in investment and retained earnings",
          ),
          m(
            "q1a-15",
            1,
            "إلغاء الربح النازل 30 فقط من الاستثمار والمحتجز",
            "Eliminate downstream gain 30 only from investment and retained earnings",
          ),
          m("q1a-16", 1, "رصيد الاستثمار 1,236", "Investment 1,236"),
          m(
            "q1a-17",
            1,
            "إثبات بضاعة الطريق والدائنين 160",
            "Record transit stock and payable 160",
          ),
          m("q1a-18", 1, "إلغاء الذمم 160", "Eliminate balances 160"),
          m("q1a-19", 1, "إلغاء كامل ربح البيع الداخلي 40", "Eliminate all intragroup profit 40"),
          m(
            "q1a-20",
            1,
            "المخزون المجمع 2,920 والذمم 2,140/3,300",
            "Group inventories 2,920 and balances 2,140/3,300",
          ),
          m("q1a-21", 1, "المحتجز المجمع 7,716", "Group retained earnings 7,716"),
          m("q1a-22", 1, "عقارات وآلات ومعدات 14,800", "PPE 14,800"),
          m(
            "q1a-23",
            1,
            "رأس مال الأم 6,000 والنقد 800 والاقتراض 5,000",
            "Parent capital 6,000, cash 800 and borrowings 5,000",
          ),
          m(
            "q1a-24",
            1,
            "العرض والمجاميع 22,776 متوازنة",
            "Presentation and totals 22,776 balanced",
          ),
        ],
        traps: [
          b(
            "لا تلغ كامل ربح البيع للزميلة، ولا تعامل الزميلة كتابعة؛ الربح الداخلي مع التابعة يلغى بالكامل بعد إثبات بضاعة الطريق. لا تخصم التوزيع مرتين من المحتجز.",
            "Do not eliminate the entire gain on the sale to the associate, or consolidate it as a subsidiary; intragroup gain with Reed is eliminated in full after capturing stock in transit. Do not deduct the dividend twice from retained earnings.",
          ),
        ],
      },
    ],
    links: [
      l("IFRS 3", "ifrs-3", "تجميع الأعمال", "Business combinations"),
      l("IFRS 10", "ifrs-10", "القوائم المالية الموحدة", "Consolidated financial statements"),
      l("IAS 28", "ias-28", "الاستثمارات في الشركات الزميلة", "Investments in associates"),
      l("IAS 16", "ias-16", "العقارات والآلات والمعدات", "Property, plant and equipment"),
      g,
    ],
  },

  {
    questionId: "q2",
    parts: [
      {
        partId: "q2a",
        show: [
          b(
            "1. اشترى إيـلم أسهماً غير محتفظ بها للمتاجرة؛ اختار عند الاعتراف الأولي عرض تغيرات القيمة العادلة في OCI دون رجعة. القيمة الأولية = 480,000 + 12,000 = 492,000 (مدين استثمار ودائن نقدية).",
            "1. Elm purchased non-trading equity shares; at initial recognition it irrevocably elected presentation of fair-value changes in OCI. Initial amount = 480,000 + 12,000 = 492,000 (Dr investment, Cr cash).",
          ),
          b(
            "2. في نوفمبر: مدين نقد 24,000 ودائن دخل توزيعات 24,000 بالربح أو الخسارة. في 31 ديسمبر مدين استثمار 38,000 ودائن OCI 38,000 ليصبح الاستثمار 530,000.",
            "2. November: Dr cash 24,000 Cr dividend income 24,000 in profit or loss. At 31 December Dr investment 38,000 Cr OCI 38,000 to bring investment to 530,000.",
          ),
          b(
            "3. في السنة التالية قبل الاستبعاد أعد القياس إلى 510,000: مدين OCI 20,000 ودائن الاستثمار 20,000؛ ثم مدين النقد 510,000 ودائن الاستثمار 510,000. إجمالي OCI المتراكم 38,000 − 20,000 = 18,000؛ لا يعاد تصنيفه للربح أو الخسارة عند البيع، ويجوز تحويله داخل حقوق الملكية إلى المحتجز.",
            "3. In the next period remeasure before derecognition: Dr OCI 20,000 Cr investment 20,000 to 510,000; then Dr cash 510,000 Cr investment 510,000. Cumulative OCI = 38,000 − 20,000 = 18,000; no recycling to profit or loss on sale, although an internal equity transfer to retained earnings is permitted.",
          ),
          b(
            "4. التوزيع ليس إيراد بيع منتجات؛ وفق IFRS 18:53–55، دخل الاستثمار في أسهم المورد يصنف في الاستثمار مادام الاستثمار ليس نشاطاً رئيسياً محدداً. لا ربح بيع في قائمة الربح أو الخسارة من أسهم FVOCI المختارة.",
            "4. Dividend is not revenue from goods; under IFRS 18:53–55 income from supplier shares belongs to investing because investing is not a specified main business activity. No disposal gain enters profit or loss for elected FVOCI shares.",
          ),
        ],
        explain: [
          b(
            "IFRS 9:5.1.1,5.7.5–6,B5.7.1: الأصل غير المصنف FVTPL يشمل تكاليف المعاملة؛ الخيار لحقوق ملكية غير محتفظ بها للمتاجرة عند الاعتراف أولاً لا رجعة فيه. التوزيع العادي ربح أو خسارة عند استيفاء شروط الاعتراف؛ تغيرات القيمة لا يعاد تصنيفها ولو عند الاستبعاد.",
            "IFRS 9:5.1.1,5.7.5–6,B5.7.1: initial measurement includes transaction costs for assets not at FVTPL; the initial election for non-trading equity is irrevocable. Ordinary dividends enter P&L when recognition criteria are met; fair-value changes are not recycled even on disposal.",
          ),
          b(
            "هذا يختلف عن أدوات الدين FVOCI التي يعاد تصنيف رصيد OCI عند استبعادها، وعن FVTPL الذي يثبت تغير القيمة في الربح أو الخسارة ومصاريف المعاملة فوراً.",
            "This differs from FVOCI debt, where accumulated OCI is recycled on derecognition, and FVTPL, where value movements enter P&L and transaction costs are expensed immediately.",
          ),
        ],
        marking: [
          m("q2a-01", 2, "أهلية الخيار وعدم الرجعة", "Eligibility and irrevocability of election"),
          m(
            "q2a-02",
            2,
            "القياس 492,000 وتكاليف المعاملة والقيد",
            "Measurement 492,000, transaction costs and entry",
          ),
          m(
            "q2a-03",
            2,
            "التوزيع 24,000 في الربح لا الإيراد التشغيلي",
            "Dividend 24,000 in profit, not operating revenue",
          ),
          m("q2a-04", 2, "القيمة 530,000 ومكسب OCI 38,000", "Value 530,000 and OCI gain 38,000"),
          m("q2a-05", 1, "خسارة OCI 20,000 ثم البيع 510,000", "OCI loss 20,000 then sale 510,000"),
          m("q2a-06", 1, "رصيد OCI 18,000 وعدم إعادة التصنيف", "OCI 18,000 and no recycling"),
        ],
        traps: [
          b(
            "لا تسجل مصاريف السمسرة فوراً كما لو كان الأصل FVTPL، ولا تُعد تدوير فائض حقوق الملكية كما في دين FVOCI.",
            "Do not expense brokerage immediately as if at FVTPL, or recycle an equity FVOCI reserve as for FVOCI debt.",
          ),
        ],
      },
      {
        partId: "q2b",
        show: [
          b(
            "1. العملة الوظيفية M من 1 يوليو لأن العملة التي تؤثر أساساً في سعر البيع وتكاليف الإنتاج تغيرت فعلياً؛ عقود التشغيل والتمويل الجديدة تدعم الاستنتاج. لا تغيير بأثر رجعي؛ قبل التاريخ تستخدم L.",
            "1. Functional currency M from 1 July because the currency that principally influences selling prices and production costs has genuinely changed; new operating and financing contracts support this. No retrospective change; L applies before that date.",
          ),
          b(
            "2. ترجم كافة الأرصدة بسعر 1 يوليو M1.60 لكل L: الآلات = 400,000 × 1.60 = M640,000؛ المدينون M128,000؛ القرض M192,000. للأصل غير النقدي يصبح المبلغ المترجم في تاريخ التغيير أساس تكلفته التاريخية بالعملة الوظيفية الجديدة.",
            "2. Translate all balances at the 1 July rate M1.60 per L: plant = 400,000 × 1.60 = M640,000; receivables M128,000; loan M192,000. The translated amount for non-monetary assets becomes the historical-cost basis in the new functional currency.",
          ),
          b(
            "3. العقار الاستثماري في 1 أغسطس = FC300,000 × M1.50 = M450,000، مدين عقار ودائن نقد. نهاية السنة القيمة العادلة FC320,000 × M1.70 = M544,000. مدين العقار 94,000 ودائن مكسب بالقيمة العادلة 94,000 في الربح أو الخسارة؛ لا OCI ولا إهلاك. للتوضيح فقط: فرق سعر الصرف على قيمة البداية 60,000 وفرق القيمة بسعر الإقفال 34,000، مجموعهما 94,000.",
            "3. Investment property at 1 August = FC300,000 × M1.50 = M450,000, Dr property Cr cash. Closing fair value FC320,000 × M1.70 = M544,000. Dr property 94,000 Cr fair-value gain 94,000 in P&L; no OCI or depreciation. Illustratively: FX on opening value 60,000 and value change at closing rate 34,000, total 94,000.",
          ),
        ],
        explain: [
          b(
            "IAS 21:9–12,35–37: العملة الوظيفية تعكس البيئة الاقتصادية الرئيسية وليست اختياراً؛ إذا تغيرت الظروف الأساسية يطبق التغيير مستقبلاً وتترجم البنود كافة بسعر تاريخ التغيير. هذا ليس ترجمة عملية أجنبية ولا تغيير عملة العرض فقط.",
            "IAS 21:9–12,35–37: functional currency reflects the primary economic environment, not an election; when underlying circumstances change, apply prospectively and translate all items at the change-date rate. This is not foreign-operation translation or merely a presentation currency change.",
          ),
          b(
            "IAS 21:21,23,30 وIAS 40:35: العقار أصل غير نقدي بالقيمة العادلة؛ استخدم سعر تاريخ القياس لا سعر المعاملة القديم، واعرض أثر الصرف في نفس موضع مكسب القيمة العادلة؛ نموذج القيمة العادلة في IAS 40 يوجه المكسب كله للربح أو الخسارة.",
            "IAS 21:21,23,30 and IAS 40:35: property is non-monetary at fair value; use the rate when fair value is measured, not the historical transaction rate, and present FX in the same place as the valuation gain. IAS 40 fair-value model sends all the gain to P&L.",
          ),
        ],
        marking: [
          m(
            "q2b-01",
            2,
            "مؤشرات البيئة الأساسية وتحديد M",
            "Primary indicators and determination of M",
          ),
          m(
            "q2b-02",
            1,
            "تاريخ التغيير والمعالجة المستقبلية",
            "Change date and prospective treatment",
          ),
          m(
            "q2b-03",
            2,
            "ترجمة المعدات والمدينين والقرض 640/128/192 ألف",
            "Translate plant, receivables and loan 640/128/192 thousand",
          ),
          m(
            "q2b-04",
            1,
            "أساس التكلفة التاريخية للأصل غير النقدي",
            "Historical-cost basis for non-monetary item",
          ),
          m("q2b-05", 1, "الأصل بالقيمة 450,000 في أغسطس", "Initial property 450,000"),
          m("q2b-06", 2, "القيمة 544,000 ومكسب 94,000", "Value 544,000 and gain 94,000"),
          m(
            "q2b-07",
            1,
            "الربح لا OCI مع تحديد قاعدة القياس",
            "P&L not OCI with measurement rationale",
          ),
        ],
        traps: [
          b(
            "لا تفسر تغيير العملة الوظيفية على أنه ترجمة شركة تابعة أجنبية؛ ولا تثبت مكسب العقار في OCI لمجرد أنه يتضمن فرق صرف.",
            "Do not treat functional-currency change as foreign subsidiary translation; do not put the property gain in OCI merely because it includes FX.",
          ),
        ],
      },
      {
        partId: "q2c",
        show: [
          b(
            "1. الاستثمار الشخصي الجوهري يخلق تهديد مصلحة ذاتية للموضوعية؛ قد يستفيد المحاسب من زيادة سعر سهم المورد، وإخفاء تقلبه يناقض النزاهة ويعرض المهارة والعناية المهنية للخطر. طلب الرئيس قد يزيد الترهيب.",
            "1. Material personal shareholding creates a self-interest threat to objectivity; the accountant may benefit from supplier share-price increases. Hiding volatility conflicts with integrity and professional competence/due care. The chair's request may also create intimidation.",
          ),
          b(
            "2. أفصح عن المصلحة إلى جهة الحوكمة والامتثال وفق السياسات، وامتنع عن المشاركة في التوصية ذات التعارض أو اطلب مراجعتها مستقلاً. قدم معلومات متوازنة موثقة بما فيها المخاطر، وارفض حذف التقلب؛ وثّق الطلب والمناقشات، وصعّد للإدارة العليا/لجنة المراجعة إذا استمر.",
            "2. Disclose the interest to governance/compliance in line with policies; recuse from the conflicted recommendation or obtain independent review. Provide balanced, documented information including risks; refuse to suppress volatility; document request and discussions and escalate to senior management/audit committee if unresolved.",
          ),
          b(
            "3. عند الحاجة اطلب مشورة أخلاقية أو قانونية بسرية، وتجنب الارتباط بمعلومات مضللة إذا لم يمكن خفض التهديد إلى مستوى مقبول. لا تستخدم أو تفصح عن معلومات غير عامة لتحقيق منفعة التداول الشخصية.",
            "3. If necessary seek confidential ethical/legal advice and disassociate from misleading information if threats cannot be reduced to an acceptable level. Do not exploit or disclose non-public information for personal trading benefit.",
          ),
        ],
        explain: [
          b(
            "مدونة IESBA، الأقسام 110 و120 و210 و220: النزاهة والموضوعية والكفاءة والعناية والسرية والسلوك المهني؛ تحديد التهديدات وتقييمها ومعالجتها. الكشف عن التعارض وحده لا يضمن الموضوعية دون إجراءات فعالة.",
            "IESBA Code, sections 110,120,210,220: integrity, objectivity, competence and due care, confidentiality and professional behaviour; identify, evaluate and address threats. Disclosure alone is insufficient if effective safeguards are missing.",
          ),
        ],
        marking: [
          m(
            "q2c-01",
            1,
            "تهديد المصلحة الذاتية مرتبط بالأسهم الشخصية",
            "Self-interest linked to personal shares",
          ),
          m(
            "q2c-02",
            1,
            "النزاهة والموضوعية ورفض الحذف",
            "Integrity/objectivity and refusal to conceal",
          ),
          m(
            "q2c-03",
            1,
            "إفصاح التعارض والتنحي أو المراجعة المستقلة",
            "Conflict disclosure and recusal/independent review",
          ),
          m("q2c-04", 1, "توثيق وعرض متوازن وتصعيد", "Document, balanced report and escalate"),
          m(
            "q2c-05",
            1,
            "المشورة وعدم الارتباط بالمضلل والسرية",
            "Advice, disassociation and confidentiality",
          ),
        ],
        traps: [
          b(
            "لا يكفي ذكر المبادئ حفظاً دون ربطها بالاستثمار الشخصي وإجراءات منع التعارض.",
            "Reciting principles without connecting them to shareholding and conflict safeguards is insufficient.",
          ),
        ],
      },
    ],
    links: [
      l("IFRS 9", "ifrs-9", "الأدوات المالية", "Financial instruments"),
      l("IAS 21", "ias-21", "آثار تغيرات أسعار صرف العملات", "Effects of exchange rates"),
      l("IAS 40", "ias-40", "العقارات الاستثمارية", "Investment property"),
      l("IFRS 18", "ifrs-18", "العرض والإفصاح", "Presentation and disclosure"),
      g,
    ],
  },

  {
    questionId: "q3",
    parts: [
      {
        partId: "q3a",
        show: [
          b(
            "1. شرط مدة الخدمة وشرط الربح التشغيلي شرطان غير سوقيين للاستحقاق؛ عدل عدد الخيارات المتوقع استحقاقها ولا تعدل القيمة العادلة الثابتة CU9. شرط سعر السهم سوقي مدمج في CU9؛ عدم تحققه وحده لا يؤدى إلى عكس التكلفة إذا تحققت باقي شروط الاستحقاق.",
            "1. Service and operating-profit target are non-market vesting conditions; adjust options expected to vest, not fixed grant-date fair value CU9. Share-price target is a market condition incorporated into CU9; failure alone does not reverse expense if other vesting conditions are met.",
          ),
          b(
            "2. 20X7: 48 × 100 × 9 × 1/3 = 14,400 تراكمي ومصروف السنة 14,400. 20X8: 45 × 100 × 9 × 2/3 = 27,000 تراكمي؛ مصروف 12,600. 20X9: 42 × 100 × 9 = 37,800 تراكمي؛ مصروف 10,800 رغم عدم وصول سعر السهم CU25.",
            "2. 20X7: 48 × 100 × 9 × 1/3 = 14,400 cumulative and annual expense 14,400. 20X8: 45 × 100 × 9 × 2/3 = 27,000 cumulative; expense 12,600. 20X9: 42 × 100 × 9 = 37,800 cumulative; expense 10,800 despite the share price failing to reach CU25.",
          ),
          b(
            "3. كل سنة مدين تكلفة الموظفين ودائن حقوق الملكية بمصروف السنة. 14,400 + 12,600 + 10,800 = 37,800؛ الرصيد يبقى في حقوق الملكية ولا يعكس عند عدم تحقق شرط السوق.",
            "3. Every year Dr employee cost Cr equity for annual expense. 14,400 + 12,600 + 10,800 = 37,800; equity balance remains and is not reversed merely because the market condition failed.",
          ),
        ],
        tables: [
          {
            title: b("جدول منحة السوق", "Market-linked award schedule"),
            headers: [
              b("السنة", "Year"),
              b("عدد الموظفين", "Employees"),
              b("تراكمي CU", "Cumulative CU"),
              b("مصروف CU", "Expense CU"),
            ],
            rows: [
              [n("20X7"), n("48"), n("14,400"), n("14,400")],
              [n("20X8"), n("45"), n("27,000"), n("12,600")],
              [n("20X9"), n("42"), n("37,800"), n("10,800")],
            ],
          },
        ],
        explain: [
          b(
            "IFRS 2:10–15,19–21: معاملات الموظفين المسددة بحقوق الملكية تقاس بالقيمة العادلة للأدوات في تاريخ المنح ويثبت مقابل الخدمات على فترة الاستحقاق؛ تستثنى الشروط غير السوقية من القيمة العادلة وتدخل في تقدير العدد المتوقع؛ في المقابل يدخل شرط السوق في تقييم المنح، فلا يعكس المصروف لأجله وحده.",
            "IFRS 2:10–15,19–21: employee equity-settled transactions are measured at grant-date fair value and services recognised over vesting period; non-market conditions are excluded from fair value and reflected in expected quantity; market conditions enter fair value and do not cause reversal by themselves.",
          ),
        ],
        marking: [
          m(
            "q3a-01",
            2,
            "تصنيف شروط الخدمة والربح وتصحيح العدد",
            "Service and profit conditions, revise quantity",
          ),
          m(
            "q3a-02",
            2,
            "شرط السوق ضمن القيمة العادلة وعدم العكس",
            "Market condition included in fair value; no reversal",
          ),
          m("q3a-03", 1, "تحديد CU9 وقاعدة تاريخ المنح", "Fixed CU9 grant-date basis"),
          m("q3a-04", 2, "20X7: تراكمي ومصروف 14,400", "20X7: cumulative/expense 14,400"),
          m(
            "q3a-05",
            2,
            "20X8: تراكمي 27,000 ومصروف 12,600",
            "20X8: cumulative 27,000 and expense 12,600",
          ),
          m(
            "q3a-06",
            1,
            "20X9: تراكمي 37,800 ومصروف 10,800",
            "20X9: cumulative 37,800 and expense 10,800",
          ),
          m("q3a-07", 1, "القيد السنوي وعدم عكس الرصيد", "Annual entry and no equity reversal"),
        ],
        traps: [
          b(
            "لا تعدل CU9 لتعكس تغير سعر السهم ولا تعكس كل مصروف المنحة بسبب CU23.",
            "Do not remeasure CU9 for share-price changes or reverse the entire award because the share price is CU23.",
          ),
        ],
      },
      {
        partId: "q3b",
        show: [
          b(
            "1. 20X7: 20 × 300 × CU6 × 1/3 = CU12,000 (مدين مصروف ودائن حقوق الملكية). شرط المبيعات شرط أداء غير سوقي؛ لا يدخل في قيمة المنحة ولكن يؤثر على عدد الأدوات المتوقع استحقاقها.",
            "1. 20X7: 20 × 300 × CU6 × 1/3 = CU12,000 (Dr expense Cr equity). Sales target is a non-market performance condition; excluded from grant-date fair value but affects expected vesting quantity.",
          ),
          b(
            "2. 20X8: أصبحت النتيجة المتوقعة صفراً من الأسهم، فالتكلفة التراكمية = صفر؛ اعكس CU12,000 (مدين حقوق الملكية ودائن تكلفة الموظفين). 20X9: لم يتحقق الهدف بالفعل، والتراكمي صفر ولا مصروف أو عكس إضافي.",
            "2. 20X8: expected vested shares become zero, so cumulative cost = nil; reverse CU12,000 (Dr equity Cr employee costs). 20X9: target actually fails, cumulative cost remains nil and no further expense or reversal.",
          ),
          b(
            "3. استمرار الخدمة وحده لا يحقق كل شروط الاستحقاق غير السوقية، لذا لا يجوز الاحتفاظ بالمبالغ؛ وهذا يختلف عن إخفاق شرط السوق في المنحة الأولى.",
            "3. Service alone does not satisfy all non-market vesting conditions; retaining the charge is inappropriate, unlike failure of the first award's market condition.",
          ),
        ],
        explain: [
          b(
            "IFRS 2:19–20: عدل التقدير طوال فترة الاستحقاق ليعكس العدد المتوقع ثم الفعلي للأدوات المستحقة، ولا تعترف بمبلغ تراكمي عندما لا تتحقق شروط الاستحقاق غير السوقية. العمل المستمر لا يبرر مجاملة هدف لم يتحقق.",
            "IFRS 2:19–20: revise estimate over vesting period to expected then actual vested instruments, and recognise no cumulative amount where non-market vesting conditions fail. Continued service does not override an unmet performance condition.",
          ),
        ],
        marking: [
          m(
            "q3b-01",
            2,
            "شرط أداء غير سوقي وتعديل العدد",
            "Non-market performance condition and quantity adjustment",
          ),
          m("q3b-02", 2, "20X7 مبلغ 12,000 والقيد", "20X7 12,000 and entry"),
          m("q3b-03", 2, "20X8 صفر وعكس 12,000 والقيد", "20X8 nil and reversal 12,000 with entry"),
          m(
            "q3b-04",
            1,
            "20X9 صفر ورفض المقترح والمقارنة",
            "20X9 nil, reject proposal and contrast",
          ),
        ],
        traps: [
          b(
            "لا تستمر في توزيع المصروف رغم أن شرط الأداء غير السوقي غير ممكن التحقيق.",
            "Do not continue spreading expense when the non-market performance target cannot be met.",
          ),
        ],
      },
      {
        partId: "q3c",
        show: [
          b(
            "1. إيداع المدخرات شرط غير متعلق بالاستحقاق، يمكن للموظف التحكم في الوفاء به؛ انعكس في القيمة العادلة CU30,000 في تاريخ المنح. إيقاف الإيداع اختيارياً أثناء فترة الاستحقاق يعامل كإلغاء وليس forfeiture بسبب شرط أداء غير سوقي.",
            "1. Savings contribution is a non-vesting condition within the employee's control; it is incorporated into grant-date fair value CU30,000. Voluntarily ceasing contributions within vesting period is cancellation, not forfeiture for failure of a non-market vesting condition.",
          ),
          b(
            "2. 20X8 المصروف 30,000 ÷ 3 = 10,000. في 20X9 حتى 30 يونيو: تكلفة خدمة 5,000، ثم تسريع الاعتراف بالباقي 15,000 عند الإلغاء؛ إجمالي مصروف 20X9 = 20,000 والتراكمي 30,000.",
            "2. 20X8 expense 30,000 ÷ 3 = 10,000. In 20X9 to 30 June service cost 5,000, then accelerate remaining 15,000 on cancellation; annual expense 20,000, cumulative 30,000.",
          ),
          b(
            "3. مدين تكلفة العاملين 20,000 ودائن حقوق الملكية 20,000 في 20X9 (أو قيدان 5,000 و15,000). لا دفعة نقدية ولا عكس للمصروف السابق، ولا مصروف بعد الإلغاء. في المنحة الثانية، إخفاق شرط الأداء غير السوقي يوجب تصفير التكلفة بدلاً من التعجيل.",
            "3. Dr employee costs 20,000 Cr equity 20,000 in 20X9 (or two entries of 5,000 and 15,000). No cash payment or reversal of prior expense, and no further charge after cancellation. In the second award, non-market performance failure instead reduces cumulative cost to nil.",
          ),
        ],
        explain: [
          b(
            "IFRS 2:21A,28(a),28A: الشروط غير المتعلقة بالاستحقاق تدخل في القيمة العادلة؛ إذا اختار الموظف/المنشأة عدم الوفاء بشرط غير متعلق بالاستحقاق يمكن التحكم فيه، تعالج الواقعة كإلغاء خلال الفترة، مع الاعتراف الفوري بالمبلغ الذي كان سيعترف به لاحقاً.",
            "IFRS 2:21A,28(a),28A: non-vesting conditions enter fair value; if the employee/entity chooses not to meet a controllable non-vesting condition during vesting, treat it as cancellation with immediate recognition of the amount otherwise recognised later.",
          ),
        ],
        marking: [
          m(
            "q3c-01",
            2,
            "تصنيف المدخرات كشرط غير متعلق بالاستحقاق ضمن القيمة العادلة",
            "Savings non-vesting condition included in fair value",
          ),
          m(
            "q3c-02",
            1,
            "اختيار الموظف ومعالجة الإلغاء",
            "Employee choice and cancellation treatment",
          ),
          m(
            "q3c-03",
            2,
            "حساب 5,000 و15,000 و20,000 وتراكمي 30,000",
            "Calculate 5,000, 15,000, 20,000 and cumulative 30,000",
          ),
          m("q3c-04", 1, "القيد دون عكس أو دفع نقدي", "Entry without reversal or cash payment"),
          m(
            "q3c-05",
            1,
            "المقارنة بإخفاق شرط أداء غير سوقي",
            "Contrast non-market performance failure",
          ),
        ],
        traps: [
          b(
            "لا تعامل شرط المدخرات كشرط خدمة؛ لا تعكس التكلفة بسبب إلغاء اختياري.",
            "Do not treat savings as a service condition or reverse cost on voluntary cancellation.",
          ),
        ],
      },
    ],
    links: [l("IFRS 2", "ifrs-2", "الدفع على أساس الأسهم", "Share-based payment"), g],
  },

  {
    questionId: "q4",
    parts: [
      {
        partId: "q4a",
        show: [
          b(
            "1. المصروف السنوي السابق = (600,000 − 60,000) ÷ 9 = 60,000؛ ثلاث سنوات = 180,000، والقيمة في 1 يناير 20X9 = 420,000. التقدير الجديد من ذلك التاريخ: (420,000 − 24,000) ÷ 6 = 66,000. القيمة الختامية 354,000.",
            "1. Prior annual expense = (600,000 − 60,000) ÷ 9 = 60,000; three years = 180,000, carrying amount at 1 January 20X9 = 420,000. New estimate from that date: (420,000 − 24,000) ÷ 6 = 66,000. Closing value 354,000.",
          ),
          b(
            "2. مجفف مستقل: إهلاك سنوي 90,000 ÷ 5 = 18,000؛ أول ثلاث سنوات 54,000؛ نصف السنة الحالية 9,000. القيمة قبل البيع = 90,000 − 63,000 = 27,000؛ خسارة البيع = 27,000 − 22,000 = 5,000. إجمالي إهلاك السنة 66,000 + 9,000 = 75,000.",
            "2. Separate dryer: annual depreciation 90,000 ÷ 5 = 18,000; first three years 54,000; current half-year 9,000. Carrying amount before sale = 90,000 − 63,000 = 27,000; disposal loss = 27,000 − 22,000 = 5,000. Total current-year depreciation 66,000 + 9,000 = 75,000.",
          ),
          b(
            "3. قيد البيع: مدين النقد 22,000 ومدين مجمع الإهلاك 63,000 ومدين خسارة 5,000 ودائن الأصل 90,000. لا إهلاك بعد الاستبعاد؛ لا إعادة بيان للماضي.",
            "3. Disposal entry: Dr cash 22,000 Dr accumulated depreciation 63,000 Dr loss 5,000 Cr asset 90,000. No depreciation after derecognition; no prior-year restatement.",
          ),
        ],
        explain: [
          b(
            "IAS 16:51,55,67–71 وIAS 8:32–38: تراجع العمر والقيمة المتبقية بانتظام ويعالج التغيير المدعوم بالخبرة الجديدة كتغيير تقدير مستقبلي، لا خطأ سابقاً. يوقف الإهلاك عند الاستبعاد (أو التصنيف للبيع قبله إن انطبق)، ويثبت الفرق بين صافي المتحصل والقيمة الدفترية في الربح أو الخسارة.",
            "IAS 16:51,55,67–71 and IAS 8:32–38: review useful life and residual value regularly; a change supported by new experience is prospective change of estimate, not a prior error. Depreciation ceases on derecognition (or earlier held-for-sale classification where applicable); recognise net proceeds less carrying amount in profit or loss.",
          ),
        ],
        marking: [
          m(
            "q4a-01",
            2,
            "الإهلاك السابق والقيمة 420,000",
            "Prior depreciation and 420,000 opening value",
          ),
          m(
            "q4a-02",
            2,
            "تقدير مستقبلي وإهلاك 66,000 وعدم إعادة البيان",
            "Prospective estimate, 66,000 depreciation and no restatement",
          ),
          m(
            "q4a-03",
            2,
            "إهلاك المجفف 9,000 وقيمة 27,000",
            "Dryer depreciation 9,000 and carrying value 27,000",
          ),
          m("q4a-04", 2, "خسارة 5,000 والقيد ووقف الإهلاك", "Loss 5,000, entry and cessation"),
        ],
        traps: [
          b(
            "لا تعيد حساب الثلاث سنوات السابقة بالمتبقي الجديد، ولا تستمر في إهلاك المجفف بعد البيع.",
            "Do not recompute previous three years using new estimates or depreciate the dryer after sale.",
          ),
        ],
      },
      {
        partId: "q4b",
        show: [
          b(
            "1. أثبت المخصص البيئي 300,000 بالكامل: مدين مصروف ودائن مخصص 300,000. الحدث الماضي والالتزام الحالي والتدفق المحتمل والتقدير الموثوق مستوفاة. الخصم غير جوهري.",
            "1. Recognise full environmental provision 300,000: Dr expense Cr provision 300,000. Past event, present obligation, probable outflow and reliable estimate satisfied. Discounting immaterial.",
          ),
          b(
            "2. التعويض من التأمين 220,000 محتمل لكن ليس مؤكداً بشكل شبه تام؛ لا أصل ولا مقاصة. أفصح عن طبيعة ومبالغ التعويض المتوقع وعدم اليقين مع إفصاح طبيعة المخصص وتوقيت التدفق. إذا أصبح قبل تاريخ التقرير استلام التعويض عند تسوية الالتزام مؤكداً بشكل شبه تام، أثبت أصلاً مستقلاً 220,000 لا يتجاوز المخصص. يبقى المخصص 300,000 في المركز المالي؛ يمكن العرض الصافي للمصروف في الربح أو الخسارة 80,000.",
            "2. Insurance reimbursement 220,000 is probable but not virtually certain; no asset or offset. Disclose expected reimbursement nature/amount and uncertainty alongside provision nature and timing. If before reporting date receipt of reimbursement if the obligation is settled becomes virtually certain, recognise separate asset 220,000 capped by the provision. Provision remains 300,000 in SFP; related expense may be presented net in P&L at 80,000.",
          ),
          b(
            "3. دعوى المقاول حق محتمل مستقل 90,000؛ التدفق محتمل لا مؤكد بشكل شبه تام، لذا لا تعترف بأصل أو دخل. إفصاح عن طبيعة الأصل المحتمل وتقدير أثره المالي حيث يمكن. عند تحقق اليقين شبه التام يعترف بالأصل والدخل حينئذٍ.",
            "3. Contractor claim is a separate contingent asset 90,000; inflow probable, not virtually certain, so no asset or income. Disclose nature and estimated financial effect where practicable. On virtual certainty recognise asset and income then.",
          ),
        ],
        explain: [
          b(
            "IAS 37:14,36,53–54,84–85: المخصص يقاس بأفضل تقدير للالتزام؛ لا يجوز تخفيض الالتزام بتعويض طرف ثالث. يعترف بالتعويض أصلاً عندما يكون من المؤكد شبه التام استلامه عند تسوية الالتزام، وبحد أقصى قيمة المخصص؛ يجوز صافي مصروف الربح أو الخسارة فقط.",
            "IAS 37:14,36,53–54,84–85: measure provision at best estimate; third-party reimbursement does not reduce liability. Recognise reimbursement as an asset when virtually certain to be received if obligation is settled, capped by provision; net expense presentation in P&L is permitted.",
          ),
          b(
            "IAS 37:31–35,89: أصل محتمل لا يثبت عند مجرد الاحتمال؛ يفصح حين يكون التدفق محتملاً، ويثبت عندما يغدو مؤكداً شبه تام فلا يكون محتملاً بعد.",
            "IAS 37:31–35,89: contingent asset is not recognised on mere probability; disclose probable inflow, recognise on virtual certainty when no longer contingent.",
          ),
        ],
        marking: [
          m("q4b-01", 2, "شروط المخصص وقيد 300,000", "Provision criteria and 300,000 entry"),
          m(
            "q4b-02",
            2,
            "رفض إثبات/مقاصة التأمين والإفصاح",
            "Reject insurance recognition/offset and disclose",
          ),
          m(
            "q4b-03",
            2,
            "اليقين شبه التام وأصل 220,000 مستقل وصافي مصروف 80,000",
            "Virtual certainty, separate 220,000 asset and net expense 80,000",
          ),
          m(
            "q4b-04",
            2,
            "دعوى 90,000 أصل محتمل وإفصاح دون اعتراف",
            "90,000 claim contingent asset; disclosure not recognition",
          ),
        ],
        traps: [
          b(
            "لا تستخدم اختبار احتمال المخصص للتعويض أو الأصل المحتمل؛ الحد المطلوب للاعتراف بالأصل أشد.",
            "Do not apply the liability's probability threshold to reimbursement or a contingent asset; asset recognition has a stricter threshold.",
          ),
        ],
      },
      {
        partId: "q4c",
        show: [
          b(
            "1. متطلبات كفاءة الطاقة وتفضيلات العملاء مخاطر انتقالية قد تزيد تكلفة التشغيل أو تفقد المنشأة عقوداً؛ البرنامج فرصة لتقليل التكلفة والاحتفاظ بالعملاء؛ كلاهما قد يؤثر في التدفقات النقدية والتمويل والآفاق حتى دون مخصص محاسبي.",
            "1. Efficiency requirements and customer procurement preferences are transition risks increasing operating costs or jeopardising contracts; the programme is an opportunity to reduce costs and retain customers. Both may affect cash flows, financing and prospects even without an accounting provision.",
          ),
          b(
            "2. كثافة الطاقة الأساسية 24,000 MWh ÷ 6,000,000 = 0.004 MWh/طرد = 4 kWh/طرد. الحالية 21,600 ÷ 7,200,000 = 0.003 MWh/طرد = 3 kWh/طرد. الخفض النسبي للكثافة 25% = (4 − 3) ÷ 4، بينما الاستهلاك المطلق انخفض 10% فقط. الهدف = 4 × 60% = 2.4 kWh/طرد؛ تحقق 25/40 = 62.5% من الخفض المستهدف، والمتبقي خفض 0.6 kWh/طرد. لا تعادل هذه النسب بحد ذاتها خفض انبعاثات غازات الدفيئة.",
            "2. Baseline energy intensity 24,000 MWh ÷ 6,000,000 = 0.004 MWh/parcel = 4 kWh/parcel. Current 21,600 ÷ 7,200,000 = 0.003 MWh/parcel = 3 kWh/parcel. Intensity reduction 25% = (4 − 3) ÷ 4, while absolute consumption fell only 10%. Target = 4 × 60% = 2.4 kWh/parcel; 25/40 = 62.5% of target reduction delivered; remaining reduction 0.6 kWh/parcel. These figures do not themselves equal GHG emission reductions.",
          ),
          b(
            "3. الحوكمة: بين مسؤولية المجلس والإدارة ومتابعة الهدف. الاستراتيجية: أثر المخاطر والفرصة على نموذج الأعمال والقرارات والموارد والأثر المالي المتوقع عبر الآجال. إدارة المخاطر: تحديد وتقييم وترتيب ومتابعة هذه المخاطر وربطها بالإدارة العامة. المقاييس والأهداف: بيان الأساس والنطاق والمنهج والوحدات والهدف الزمني واتجاه التقدم والمقارنة، إلى جانب انبعاثات غازات الدفيئة ذات الصلة. اشرح أثر الطقس والاستغلال والشبكة وعدم يقين نسبة الأثر إلى البرنامج؛ لا تدع سببية غير مثبتة.",
            "3. Governance: board oversight, management responsibility and target monitoring. Strategy: risk/opportunity effects on business model, decisions, resources and anticipated financial effects over time horizons. Risk management: identify, assess, prioritise and monitor these risks, integrating with overall risk processes. Metrics/targets: disclose baseline, boundary, method, units, timing, progress and comparisons, alongside relevant GHG disclosures. Explain weather, utilisation and network effects and attribution uncertainty; do not claim unsupported causation.",
          ),
        ],
        explain: [
          b(
            "IFRS S1:17–19,26–53 وIFRS S2:5–23,29–37: يلزم الإفصاح عن المعلومات الجوهرية المتعلقة بالمخاطر والفرص التي يمكن توقع تأثيرها بشكل معقول على توقعات المنشأة وقرارات مستخدمي التقارير المالية العامة؛ يشمل المحتوى الجوهري أربعة محاور. عدم إثبات التزام لا ينفي الجوهرية. المؤشر الكمي مفيد عند ارتباطه بالغرض وحدود القياس والهدف، ولا يكفي الاستهلاك المطلق حين تغير حجم النشاط.",
            "IFRS S1:17–19,26–53 and IFRS S2:5–23,29–37: disclose material sustainability-related risk/opportunity information reasonably expected to affect prospects and primary-user decisions; core content has four areas. No accounting liability is required for materiality. Quantitative metrics are useful with purpose, boundaries and target; absolute consumption alone is insufficient when activity volume changed.",
          ),
        ],
        marking: [
          m(
            "q4c-01",
            2,
            "تطبيق المخاطر والفرص وصلتها بقرارات المستثمر والتمويل",
            "Applied risks/opportunities linked to investor decisions and financing",
          ),
          m("q4c-02", 1, "الحوكمة والإشراف", "Governance and oversight"),
          m("q4c-03", 1, "الاستراتيجية وأثرها المالي", "Strategy and financial effects"),
          m("q4c-04", 1, "إدارة المخاطر", "Risk management"),
          m(
            "q4c-05",
            2,
            "كثافة 4 و3 وخفض 25% مقابل 10%",
            "Intensities 4 and 3, reduction 25% vs 10%",
          ),
          m("q4c-06", 1, "هدف 2.4 وتقدم 62.5%", "Target 2.4 and progress 62.5%"),
          m(
            "q4c-07",
            1,
            "شرح أساس القياس وعدم اليقين ورفض الحذف",
            "Measurement basis, uncertainty and reject omissions",
          ),
        ],
        traps: [
          b(
            "لا تقارن مجمل الطاقة فقط عند اختلاف عدد الطرود؛ ولا تجعل غياب المخصص مبرراً لإسقاط معلومات جوهرية أو تجعل خفض الطاقة دليلاً تلقائياً على نسب خفض الانبعاثات.",
            "Do not compare total energy alone when parcel volumes differ; absence of a provision does not justify omitting material information, and energy reduction does not automatically prove equivalent emissions reduction.",
          ),
        ],
      },
    ],
    links: [
      l("IAS 16", "ias-16", "العقارات والآلات والمعدات", "Property, plant and equipment"),
      l(
        "IAS 8",
        "ias-8",
        "السياسات والتقديرات المحاسبية والأخطاء",
        "Accounting policies, estimates and errors",
      ),
      l(
        "IAS 37",
        "ias-37",
        "المخصصات والالتزامات والأصول المحتملة",
        "Provisions and contingencies",
      ),
      {
        standard: "IFRS S1",
        href: "https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/ifrs-s1-general-requirements/",
        title: b("المتطلبات العامة للإفصاح عن الاستدامة", "General sustainability disclosures"),
      },
      {
        standard: "IFRS S2",
        href: "https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/ifrs-s2-climate-related-disclosures/",
        title: b("الإفصاحات المتعلقة بالمناخ", "Climate-related disclosures"),
      },
      g,
    ],
  },
];
