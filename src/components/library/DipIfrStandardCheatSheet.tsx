import { BookOpenText, Lightbulb, ListChecks, Scale, Target } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type Language = "ar" | "en";
const pair = (ar: string, en: string) => ({ ar, en });
const entry = (title: ReturnType<typeof pair>, left: ReturnType<typeof pair>, right: ReturnType<typeof pair>, ref: string) => ({ title, left, right, ref });

const sheets = {
  "IAS 16": {
    intro: pair("العقارات والآلات والمعدات: من إثبات الأصل إلى إهلاكه واستبعاده.", "Property, plant and equipment: from recognition to depreciation and derecognition."),
    overview: [
      pair("الاعتراف: منافع اقتصادية مستقبلية محتملة وتكلفة قابلة للقياس بموثوقية. الفقرتان 6–7.", "Recognition: probable future economic benefits and reliably measurable cost. Paragraphs 6–7."),
      pair("القياس الأولي بالتكلفة؛ أضف فقط البنود المؤهلة حتى يصبح الأصل في الموقع والحالة المقصودين. الفقرات 15–20A.", "Measure initially at cost; include only eligible expenditure until the asset reaches its intended location and condition. Paragraphs 15–20A."),
    ],
    cols: [pair("نموذج التكلفة", "Cost model"), pair("نموذج إعادة التقييم", "Revaluation model")],
    rows: [
      entry(pair("القيمة الدفترية", "Carrying amount"), pair("التكلفة ناقص مجمع الإهلاك وخسائر الاضمحلال المتراكمة.", "Cost less accumulated depreciation and impairment losses."), pair("القيمة العادلة بتاريخ إعادة التقييم ناقص الإهلاك والاضمحلال المتراكمين بعد ذلك التاريخ.", "Fair value at revaluation less subsequent accumulated depreciation and impairment."), "30–31"),
      entry(pair("التطبيق", "Application"), pair("سياسة تُطبّق على فئة كاملة من الأصول.", "Apply the accounting policy to an entire class."), pair("أعد تقييم الفئة كلها، وكرّر بما يمنع فرقًا جوهريًا عن القيمة العادلة.", "Revalue the entire class and repeat often enough to avoid a material difference from fair value."), "29, 31, 34, 36"),
      entry(pair("أثر إعادة التقييم", "Revaluation effect"), pair("لا زيادة إعادة تقييم في نموذج التكلفة؛ يبقى اختبار الاضمحلال منفصلًا.", "No upward revaluation under cost; impairment remains a separate assessment."), pair("الزيادة غالبًا في الدخل الشامل الآخر، والانخفاض غالبًا في الربح أو الخسارة، مع قواعد عكس الأثر السابق للأصل نفسه.", "Increases generally go to OCI and decreases to profit or loss, subject to reversal rules for the same asset."), "39–40, 63"),
    ],
    ask: pair("تكلفة آلة 120,000 ريال، قيمتها المتبقية 20,000، وعمرها النافع 5 سنوات. أصبحت متاحة في 1 يناير. ما القيمة الدفترية بعد سنة بنموذج التكلفة والقسط الثابت، دون اضمحلال؟", "A machine costs SAR 120,000, has a SAR 20,000 residual value and a five-year useful life. It is available on 1 January. Under straight-line depreciation and the cost model, what is its carrying amount after one year, with no impairment?"),
    answer: pair("الإهلاك = (120,000 − 20,000) ÷ 5 = 20,000. القيمة الدفترية = 100,000 ريال. الفقرات 30 و50–51 و55 و62.", "Depreciation = (120,000 − 20,000) ÷ 5 = 20,000. Carrying amount = SAR 100,000. Paragraphs 30, 50–51, 55 and 62."),
    takeaways: [
      pair("الإهلاك يبدأ من الإتاحة للاستخدام لا من أول إنتاج. الفقرة 55.", "Start depreciation when available for use, not at first production. Paragraph 55."),
      pair("حلّل إعادة التقييم والاضمحلال كلًا وفق قاعدته؛ لا تفترض أن كل زيادة أو نقص يذهب للمكان نفسه. الفقرات 39–40 و63.", "Analyse revaluation and impairment under their own rules; not every increase or decrease goes to the same place. Paragraphs 39–40 and 63."),
    ],
    practice: "#ias16-initial-cost-practice",
  },
  "IAS 23": {
    intro: pair("تكاليف الاقتراض: حدّد ما يدخل تكلفة الأصل المؤهل، والفترة التي يخصها.", "Borrowing costs: identify what belongs in qualifying-asset cost and for which period."),
    overview: [
      pair("الأصل المؤهل يحتاج بطبيعته فترة جوهرية ليصبح جاهزًا للاستخدام أو البيع؛ التكاليف المباشرة المؤهلة تُرسمل وغيرها مصروف. الفقرتان 5 و8.", "A qualifying asset necessarily takes a substantial period to get ready for use or sale. Capitalise eligible directly attributable costs and expense the others. Paragraphs 5 and 8."),
      pair("ابدأ عندما تجتمع النفقات وتكاليف الاقتراض وأنشطة الإعداد. راجع التوقف الممتد والإتمام الجوهري. الفقرات 17 و20–22.", "Start when expenditure, borrowing costs and preparation activities all exist. Check extended suspension and substantial completion. Paragraphs 17 and 20–22."),
    ],
    cols: [pair("اقتراض مخصص", "Specific borrowing"), pair("اقتراض عام", "General borrowing")],
    rows: [
      entry(pair("طريقة الحساب", "Calculation"), pair("التكلفة الفعلية المؤهلة − دخل الاستثمار المؤقت المتعلق بالأموال المخصصة.", "Eligible actual cost less temporary investment income earned on the specific funds."), pair("معدل الرسملة المرجّح لتكاليف الاقتراض العام المنطبقة × النفقات المؤهلة على الأصل.", "Weighted-average rate of applicable general borrowing costs × eligible asset expenditure."), "12–14"),
      entry(pair("تجنّب الازدواج", "Prevent double counting"), pair("لا تطبّق معدل الاقتراض العام على نفقة موّلت بالفعل من الاقتراض المخصص.", "Do not apply the general rate to expenditure already funded by specific borrowing."), pair("استبعد الاقتراض المخصص من تجميعة المعدل إلى أن تكتمل أنشطة إعداد أصله جوهريًا.", "Exclude specific borrowings from the rate pool until substantially all preparation activities for their asset are complete."), "12–14"),
      entry(pair("فحص المبلغ", "Amount check"), pair("احسب التكاليف ضمن الفترات المؤهلة واطرح دخل الاستثمار المؤقت المرتبط.", "Use eligible periods and deduct the related temporary investment income."), pair("اخفض النفقات بدفعات التقدم والمنح ذات الصلة؛ إجمالي الرسملة لا يتجاوز تكاليف الاقتراض المتكبدة في الفترة.", "Reduce expenditure for related progress payments and grants; total capitalisation cannot exceed borrowing costs incurred in the period."), "12–14, 18"),
    ],
    ask: pair("اقتراض مخصص 600,000 ريال بفائدة سنوية 6%، استوفت المنشأة شروط الرسملة طوال ستة أشهر بلا توقف، وحقّقت 2,000 ريال من الاستثمار المؤقت للأموال المخصصة خلال الفترة. ما المبلغ المؤهل؟", "Specific borrowing is SAR 600,000 at 6% per year. Capitalisation conditions are met for six months without suspension. Temporary investment of these specific funds earned SAR 2,000 during the period. How much is eligible?"),
    answer: pair("الفائدة الفعلية = 600,000 × 6% × 6/12 = 18,000. المبلغ المؤهل بعد الدخل المؤقت = 16,000 ريال. الفقرتان 12–13.", "Actual interest = 600,000 × 6% × 6/12 = 18,000. Eligible after temporary income = SAR 16,000. Paragraphs 12–13."),
    takeaways: [
      pair("ليست كل فترة تأخّر توقفًا؛ الأعمال الفنية أو الإدارية الجوهرية والتأخّر اللازم لطبيعة الإعداد لهما حكم مختلف. الفقرتان 20–21.", "Not every delay suspends capitalisation; substantial technical or administrative work and delays inherent in preparation are treated differently. Paragraphs 20–21."),
      pair("أفصح عن المبلغ المرسمل ومعدل الرسملة المستخدم. الفقرة 26.", "Disclose the amount capitalised and the capitalisation rate used. Paragraph 26."),
    ],
    practice: "#ias23-capitalisation-practice",
  },
  "IAS 37": {
    intro: pair("المخصصات والالتزامات المحتملة والأصول المحتملة: افصل قرار الاعتراف عن القياس والإفصاح.", "Provisions, contingent liabilities and contingent assets: separate recognition, measurement and disclosure."),
    overview: [
      pair("ابدأ بالحدث السابق: هل نشأ التزام حالي قانوني أو ضمني لا بديل واقعيًا عن تسويته؟ ثم اختبر رجحان خروج الموارد وإمكان القياس الموثوق. الفقرات 10، 14–26.", "Start with the past event: is there a present legal or constructive obligation with no realistic alternative to settlement? Then assess probable outflow and reliable measurement. Paragraphs 10, 14–26."),
      pair("قِس أفضل تقدير في تاريخ التقرير. استخدم القيمة المتوقعة لمجموعة كبيرة من الالتزامات، وقيّم الاحتمالات الأخرى عند قياس التزام منفرد. اخصم عند جوهرية أثر الزمن. الفقرات 36–47.", "Measure the best estimate at the reporting date. Use expected value for a large population, and consider other outcomes for a single obligation. Discount when the time value of money is material. Paragraphs 36–47."),
      pair("الأصل المحتمل لا يُثبت؛ يُفصح عنه إذا كان التدفق الداخل محتملًا، ويُثبت الأصل فقط عندما يصبح التدفق شبه مؤكد. الفقرات 31–35.", "Do not recognise a contingent asset. Disclose it when an inflow is probable; recognise an asset only when the inflow is virtually certain. Paragraphs 31–35."),
      pair("راجع المخصص في كل تاريخ تقرير، واعكسه إن لم يعد خروج الموارد محتملًا. استخدمه فقط للإنفاق الذي تكوّن لأجله. الفقرتان 59 و61.", "Review provisions at each reporting date and reverse them if outflow is no longer probable. Use them only for expenditure for which they were recognised. Paragraphs 59 and 61."),
    ],
    cols: [pair("مخصص — اعتراف", "Provision — recognise"), pair("التزام محتمل — إفصاح", "Contingent liability — disclose")],
    rows: [
      entry(pair("طبيعة الالتزام", "Nature of obligation"), pair("التزام حالي من حدث سابق، والمبلغ أو التوقيت غير مؤكد.", "A present obligation from a past event, with uncertain timing or amount."), pair("التزام ممكن من حدث سابق، أو التزام حالي لم يستوف شروط الاعتراف.", "A possible obligation from a past event, or a present obligation not meeting recognition criteria."), "10, 14"),
      entry(pair("الاحتمال والقياس", "Probability and measurement"), pair("خروج موارد أرجح من عدمه ويمكن تقدير المبلغ بموثوقية.", "Outflow is more likely than not and the amount can be estimated reliably."), pair("الخروج غير محتمل أو القياس غير موثوق؛ لا اعتراف. إذا كان احتمال الخروج بعيدًا فلا إفصاح عادةً.", "Outflow is not probable or measurement is unreliable; do not recognise. Normally no disclosure if outflow is remote."), "14, 23, 25–28"),
      entry(pair("القوائم المالية", "Financial statements"), pair("أثبت الالتزام بأفضل تقدير؛ عادةً المصروف في الربح أو الخسارة ما لم يتطلب معيار آخر تضمينه في تكلفة أصل، وأفصح عن حركة المخصص.", "Recognise the liability at best estimate; expense usually in profit or loss unless another Standard requires inclusion in asset cost. Disclose provision movements."), pair("لا قيد؛ أفصح عن الطبيعة والأثر المالي عندما يكون تقديره عمليًا، وعدم التأكد وإمكان التعويض.", "No entry; disclose nature, financial effect where practicable, uncertainties and possible reimbursement."), "36, 84–86"),
    ],
    ask: pair("باعت منشأة 100 جهاز بضمان. لكل جهاز احتمال 70% دون إصلاح، و20% إصلاح بسيط بتكلفة 500 ريال، و10% إصلاح كبير بتكلفة 1,500 ريال. يوجد التزام حالي وخروج موارد محتمل للمجموعة، والخصم غير جوهري. احسب المخصص والقيد.", "An entity sold 100 devices with a warranty. Per device: 70% no repair, 20% minor repair costing SAR 500, 10% major repair costing SAR 1,500. A present obligation exists and outflow for the population is probable; discounting is immaterial. Calculate the provision and entry."),
    answer: pair("الحساب: 100 × (70% × 0 + 20% × 500 + 10% × 1,500) = 25,000 ريال. من حـ/ مصروف الضمان 25,000 إلى حـ/ مخصص الضمان 25,000. السبب: يُقاس الضمان لمجموعة كبيرة بالقيمة المتوقعة بعد استيفاء شروط الاعتراف. الفقرات 14، 24 و39.", "SHOW: 100 × (70% × 0 + 20% × 500 + 10% × 1,500) = SAR 25,000. Dr warranty expense 25,000; Cr warranty provision 25,000. EXPLAIN: measure a large warranty population using expected value after recognition criteria are met. Paragraphs 14, 24 and 39."),
    takeaways: [
      pair("لا مخصص لخسائر تشغيل مستقبلية. إعادة الهيكلة تتطلب خطة رسمية مفصلة وتوقعًا صحيحًا لدى المتأثرين؛ القرار الداخلي وحده لا يكفي. الفقرات 63–65 و72–75.", "No provision for future operating losses. Restructuring needs a detailed formal plan and valid expectations among affected parties; a private decision is insufficient. Paragraphs 63–65 and 72–75."),
      pair("في العقد المرهق، الحد الأدنى لصافي تكلفة الخروج هو الأقل من تكلفة الوفاء والتعويض أو الجزاء عند عدم الوفاء. اختبر اضمحلال الأصول المستخدمة أولًا. الفقرات 66–69.", "For an onerous contract, the least net cost of exit is the lower of fulfilment cost and compensation or penalties for non-fulfilment. Test assets used for impairment first. Paragraphs 66–69."),
      pair("التعويض من طرف آخر أصل منفصل فقط إذا كان استلامه شبه مؤكد عند التسوية؛ لا يتجاوز المخصص. الفقرة 53.", "Reimbursement from another party is a separate asset only if receipt on settlement is virtually certain; it cannot exceed the provision. Paragraph 53."),
      pair("أفصح عن رصيد بداية ونهاية المخصص، والإضافات والاستخدام والعكس وأثر الخصم، وطبيعة الالتزام وعدم التأكد. الفقرتان 84–85.", "Reconcile opening and closing provisions through additions, use, reversals and discount effects; describe nature and uncertainty. Paragraphs 84–85."),
    ],
    practice: "#practice-cases",
  },
  "IAS 40": {
    intro: pair("العقارات الاستثمارية: صنّف حسب الاستخدام الفعلي ثم افصل نموذج القيمة العادلة عن نموذج التكلفة.", "Investment property: classify by actual use, then distinguish the fair value and cost models."),
    overview: [
      pair("أرض أو مبنى (أو جزء منه) مملوك أو أصل حق استخدام، محتفظ به للإيجار أو لارتفاع القيمة: IAS 40. الاستخدام الذاتي عادةً IAS 16 أو IFRS 16؛ البيع المعتاد IAS 2. الفقرات 5–9.", "Land or building (or part), owned or a right-of-use asset, held for rent or appreciation: IAS 40. Owner occupation normally falls under IAS 16 or IFRS 16; ordinary-course sale under IAS 2. Paragraphs 5–9."),
      pair("الاستخدام المختلط: افصل الأجزاء إذا أمكن بيعها أو تأجيرها تمويليًا منفردة؛ وإلا لا يكون العقار كله استثماريًا إلا إذا كان الاستخدام الذاتي غير جوهري. الفقرة 10.", "Mixed use: account separately for portions that can be sold or finance-leased separately; otherwise the whole qualifies only if owner occupation is insignificant. Paragraph 10."),
      pair("الاعتراف بالعقار المملوك عند احتمال المنافع وإمكان قياس التكلفة بموثوقية. القياس الأولي بالتكلفة بما فيها تكاليف المعاملة؛ حق الاستخدام يقاس وفق IFRS 16. الفقرات 16، 20 و29A.", "Recognise owned property when benefits are probable and cost is reliably measurable. Initially measure at cost including transaction costs; right-of-use assets follow IFRS 16. Paragraphs 16, 20 and 29A."),
      pair("التحويل لا يتم لمجرد نية الإدارة؛ يلزم دليل على تغير الاستخدام. لا تخلط بين إعادة تقييم IAS 16 وتغير القيمة العادلة IAS 40. الفقرات 57–65.", "Transfer only with evidence of a change in use, not management's intention alone. Do not confuse IAS 16 revaluation with IAS 40 fair-value changes. Paragraphs 57–65."),
    ],
    cols: [pair("نموذج القيمة العادلة", "Fair value model"), pair("نموذج التكلفة", "Cost model")],
    rows: [
      entry(pair("القياس اللاحق", "Subsequent measurement"), pair("القيمة العادلة بتاريخ التقرير وفق IFRS 13؛ لا إهلاك دوري في هذا النموذج، مع الاستثناء المحدود لعدم موثوقية القياس.", "Fair value at the reporting date under IFRS 13; no periodic depreciation in this model, subject to the limited reliable-measurement exception."), pair("للعقار المملوك نموذج تكلفة IAS 16، ولحق الاستخدام IFRS 16؛ وإذا استوفى شروط التصنيف كمحتفظ به للبيع فطبق IFRS 5 حسب الفقرة 56.", "For owned property use the IAS 16 cost model; for right-of-use use IFRS 16; apply IFRS 5 when the held-for-sale criteria under paragraph 56 are met."), "33–35, 53, 56"),
      entry(pair("أثر الربح أو الخسارة", "Profit or loss effect"), pair("أثبت مكسب أو خسارة تغير القيمة العادلة في الربح أو الخسارة، وليس OCI.", "Recognise fair-value change gains or losses in profit or loss, not OCI."), pair("إهلاك الأصل القابل للإهلاك واضمحلاله وفق الأساس المنطبق؛ لا تسجل زيادات سوقية مجردة.", "Depreciation of depreciable property and impairment follow the applicable basis; do not recognise standalone market gains."), "35, 56"),
      entry(pair("السياسة والإفصاح", "Policy and disclosure"), pair("طبّق السياسة على العقارات الاستثمارية حسب متطلبات المعيار؛ قدّم تسوية القيمة الدفترية وإيراد الإيجار والمصروفات ذات الصلة.", "Apply the policy to investment property as required; reconcile carrying amounts and disclose rental income and related expenses."), pair("إضافة إلى تسوية القيمة الدفترية، أفصح عن القيمة العادلة حتى مع نموذج التكلفة، مع الاستثناءات المحدودة للقياس غير الموثوق.", "Alongside carrying-amount reconciliation, disclose fair value even under cost, with limited exceptions for unreliable measurement."), "30–32A, 75–79"),
    ],
    ask: pair("اشترت منشأة مبنى للتأجير للغير بمبلغ 1,000,000 ريال، ودفعت 20,000 ريال رسومًا مباشرة للإتمام. اختارت نموذج القيمة العادلة وأصبحت القيمة العادلة في نهاية الفترة 1,140,000 ريال. احسب التكلفة الأولية والمكسب والقيمة الدفترية وقيد التغير.", "An entity bought a building for rental to third parties for SAR 1,000,000 and paid SAR 20,000 directly attributable transaction costs. It chose the fair value model; fair value at period-end was SAR 1,140,000. Calculate initial cost, gain and carrying amount, and the entry for the change."),
    answer: pair("الحساب: التكلفة = 1,000,000 + 20,000 = 1,020,000 ريال. المكسب = 1,140,000 − 1,020,000 = 120,000 ريال. من حـ/ العقار الاستثماري 120,000 إلى حـ/ مكسب تغير القيمة العادلة في الربح أو الخسارة 120,000. القيمة الدفترية 1,140,000 ريال. السبب: لا إهلاك دوري في نموذج القيمة العادلة، ولا يُرحّل المكسب إلى OCI. الفقرتان 20 و35.", "SHOW: initial cost = 1,000,000 + 20,000 = SAR 1,020,000. Gain = 1,140,000 − 1,020,000 = SAR 120,000. Dr investment property 120,000; Cr fair-value gain in profit or loss 120,000. Carrying amount SAR 1,140,000. EXPLAIN: no periodic depreciation under the fair value model; the gain does not go to OCI. Paragraphs 20 and 35."),
    takeaways: [
      pair("من العقار الاستثماري بالقيمة العادلة إلى الإشغال الذاتي أو المخزون: القيمة العادلة في تاريخ التغيير هي التكلفة المفترضة. الفقرة 60.", "From fair-value investment property to owner occupation or inventory: fair value at the change date becomes deemed cost. Paragraph 60."),
      pair("من الإشغال الذاتي إلى عقار استثماري بالقيمة العادلة: طبّق أساس الإشغال الذاتي حتى تاريخ التحويل، وعالج الفرق كإعادة تقييم وفق IAS 16. الفقرات 61–62.", "From owner occupation to fair-value investment property: apply the owner-occupation basis up to transfer, and treat the difference as an IAS 16 revaluation. Paragraphs 61–62."),
      pair("من المخزون إلى عقار استثماري بالقيمة العادلة: فرق القيمة العادلة والقيمة الدفترية السابقة في الربح أو الخسارة عند التحويل. الفقرة 63.", "From inventory to fair-value investment property: recognise the difference between fair value and previous carrying amount in profit or loss on transfer. Paragraph 63."),
      pair("الإلغاء عند الاستبعاد أو السحب الدائم دون منافع مستقبلية؛ صافي المتحصلات ناقص القيمة الدفترية يحدد النتيجة. أفصح عن السياسة وحركة القيمة والإيرادات والمصروفات. الفقرات 66–69 و75–79.", "Derecognise on disposal or permanent withdrawal with no future benefits; net proceeds less carrying amount determine the result. Disclose policy, movements, income and expenses. Paragraphs 66–69 and 75–79."),
    ],
    practice: "#practice-cases",
  },
} as const;

function Card({ id, title, icon: Icon, children }: { id: string; title: string; icon: LucideIcon; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="min-w-0 overflow-hidden rounded-2xl border border-[#A88765]/35 bg-[#FCFBF9] shadow-sm">
      <h3 id={id} className="flex items-center gap-2 bg-[#29231E] px-4 py-3 text-base font-extrabold text-white">
        <Icon aria-hidden="true" className="size-5 shrink-0 text-[#D8B88D]" /><span>{title}</span>
      </h3>
      <div className="min-w-0 space-y-3 p-4 text-sm leading-7 text-[#3C3026]">{children}</div>
    </section>
  );
}

export type DipIfrCheatSheetCode = keyof typeof sheets;

export function DipIfrStandardCheatSheet({ code, lang }: { code: DipIfrCheatSheetCode; lang: Language }) {
  const s = sheets[code];
  const hasLesson = code === "IAS 16" || code === "IAS 23";
  const l = (ar: string, en: string) => lang === "ar" ? ar : en;
  const heading = l("ورقة مراجعة المعيار", "Standard cheat sheet");
  const body = "min-w-0 space-y-2 [overflow-wrap:anywhere]";
  return (
    <section id="dipifr-standard-cheat-sheet" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} aria-labelledby="dipifr-cheat-title" className="min-w-0 scroll-mt-28 space-y-4">
      <header className="rounded-2xl border border-[#A88765]/25 bg-[#F3ECE3] px-4 py-4 sm:px-6">
        <p className="font-bold text-[#62482e]"><bdi>{code}</bdi></p>
        <h2 id="dipifr-cheat-title" className="text-2xl font-black text-[#1C1B19] sm:text-3xl">{heading}</h2>
        <p className="mt-1 text-sm leading-6 text-[#3C3026]">{s.intro[lang]}</p>
      </header>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <div className="min-w-0 md:col-span-2">
        <Card id="dipifr-cheat-rules" title={l("نظرة سريعة والقواعد الحاكمة", "At a glance: core rules")} icon={BookOpenText}>
          <ul className="grid list-disc gap-2 ps-5 md:grid-cols-2">{s.overview.map(item => <li key={item.en}>{item[lang]}</li>)}</ul>
          <a className="inline-flex min-h-11 items-center font-bold text-[#62482e] underline focus-visible:outline focus-visible:outline-2" href={hasLesson ? "#dipifr-lesson-start" : "#expanded-study"}>{hasLesson ? l("شاهد خريطة القرار وأهداف الدرس", "See the decision map and objectives") : l("تابع شرح الفقرات بالتفصيل", "Continue to the detailed paragraph explanations")}</a>
        </Card>
        </div>
        <div className="min-w-0 md:col-span-2">
          <Card id="dipifr-cheat-comparison" title={l("مقارنة في لمحة", "Side-by-side comparison")} icon={Scale}>
            <table aria-labelledby="dipifr-cheat-comparison" className="hidden w-full table-fixed border-collapse text-start md:table">
              <thead><tr className="bg-[#F3ECE3]"><th scope="col" className="w-1/5 p-2 text-start">{l("البند", "Criterion")}</th>{s.cols.map(item => <th key={item.en} scope="col" className="w-2/5 p-2 text-start">{item[lang]}</th>)}</tr></thead>
              <tbody>{s.rows.map(row => <tr key={row.title.en} className="align-top border-b border-[#A88765]/30"><th scope="row" className="p-2 text-start">{row.title[lang]} <bdi className="block">{code}:{row.ref}</bdi></th><td className="p-2">{row.left[lang]}</td><td className="p-2">{row.right[lang]}</td></tr>)}</tbody>
            </table>
            <div className="grid gap-3 md:hidden">{s.rows.map(row => (
              <div key={row.title.en} className="rounded-xl border border-[#A88765]/30 p-3">
                <h4 className="font-extrabold">{row.title[lang]} · <bdi>{code}:{row.ref}</bdi></h4>
                <dl className={body}><div><dt className="font-bold">{s.cols[0][lang]}</dt><dd>{row.left[lang]}</dd></div><div><dt className="font-bold">{s.cols[1][lang]}</dt><dd>{row.right[lang]}</dd></div></dl>
              </div>
            ))}</div>
          </Card>
        </div>
        <Card id="dipifr-cheat-example" title={l("مثال سريع: جرّب قبل الحل", "Quick example: try first")} icon={Lightbulb}>
          <p>{s.ask[lang]}</p>
          <details className="rounded-xl border border-[#A88765]/40 px-3">
            <summary className="min-h-11 cursor-pointer py-2 font-bold focus-visible:outline focus-visible:outline-2">{l("اكشف الحل", "Reveal the solution")}</summary>
            <p className="pb-3">{s.answer[lang]}</p>
          </details>
          <a className="inline-flex min-h-11 items-center font-bold text-[#62482e] underline focus-visible:outline focus-visible:outline-2" href={s.practice}>{l("انتقل للتمرين مع التغذية الراجعة", "Open the practice with feedback")}</a>
        </Card>
        <div className="min-w-0">
          <Card id="dipifr-cheat-takeaways" title={l("أهم ما تتذكره", "Key takeaways")} icon={Target}>
            <ul className="grid gap-3 sm:grid-cols-2">{s.takeaways.map(item => <li key={item.en} className="flex items-start gap-2"><ListChecks aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#7c6045]" /><span>{item[lang]}</span></li>)}</ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
