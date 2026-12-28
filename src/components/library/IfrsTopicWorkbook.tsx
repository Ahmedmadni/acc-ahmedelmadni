import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import { ArrowLeftRight, BookOpen, Calculator, ClipboardList, GitBranch, Lightbulb, Network } from "lucide-react";
import { Ias16HtmlCheatSheet } from "./Ias16HtmlCheatSheet";
import { ifrsTopicWorkbooks, type IfrsTopicCode } from "./ifrs-topic-workbooks";
import { ifrsGroupTopicWorkbooks, type IfrsGroupCode, type IfrsGroupTopic } from "./ifrs-group-topic-workbooks";
import { ifrsFinancialTopicWorkbooks, type IfrsFinancialCode } from "./ifrs-financial-topic-workbooks";
import { iasTaxImpairmentTopicWorkbooks, type IasTaxImpairmentCode } from "./ias-tax-impairment-topic-workbooks";
import { iasAssetTopicWorkbooks, type IasAssetCode } from "./ias-asset-topic-workbooks";
import { iasInvestmentTopicWorkbooks, type IasInvestmentCode } from "./ias-investment-topic-workbooks";
import { ifrsDisclosureValueTopicWorkbooks, type IfrsDisclosureValueCode } from "./ifrs-disclosure-value-topic-workbooks";
import { iasProvisionPropertyTopicWorkbooks, type IasProvisionPropertyCode } from "./ias-provision-property-topic-workbooks";
import { iasEmployeeShareTopicWorkbooks, type IasEmployeeShareCode } from "./ias-employee-share-topic-workbooks";
import { ifrsSegmentSubsidiaryTopicWorkbooks, type IfrsSegmentSubsidiaryCode } from "./ifrs-segment-subsidiary-topic-workbooks";
import { iasEventsRelatedTopicWorkbooks, type IasEventsRelatedCode } from "./ias-events-related-topic-workbooks";
import { iasEpsHeldSaleTopicWorkbooks, type IasEpsHeldSaleCode } from "./ias-eps-held-sale-topic-workbooks";
import { ifrsPresentationPolicyTopicWorkbooks, type IfrsPresentationPolicyCode } from "./ifrs-presentation-policy-topic-workbooks";
import { iasCurrencyGrantTopicWorkbooks, type IasCurrencyGrantCode } from "./ias-currency-grant-topic-workbooks";
import type { IfrsTopic } from "./ifrs-topic-workbooks";
import { dipIfrGlossaries } from "./DipIfrResources";
import { jumpToStudySection } from "./StudyLessonNavigation";

type Lang = "ar" | "en";
const bi = (ar: string, en: string) => ({ ar, en });
const panel = "min-w-0 rounded-2xl border border-[#A88765]/40 bg-[#FCFBF9] p-4 text-[#1C1B19] sm:p-6";
const link = "inline-flex min-h-11 min-w-0 items-center gap-2 rounded-lg border border-[#A88765]/35 px-3 py-2 font-bold text-[#634932] no-underline hover:bg-[#EADAC9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 [overflow-wrap:anywhere]";

const routes = {
  "IFRS 15": {
    title: bi("الإيراد من العقود مع العملاء", "Revenue from contracts with customers"),
    intro: bi("ابدأ بتحديد الوعود والسيطرة، ثم قِس المقابل والتوقيت واعرض أثر كل قرار في القوائم. سبع أوراق منطقية بأمثلة وقيود أصلية.", "Start with promises and control, then measure consideration and timing and show the financial-statement impact. Seven sequential sheets with original worked examples and journals."),
    blueprint: [
      bi("حدد العقد والوعد المتميز","Identify the contract and distinct promises"),
      bi("قِس المقابل المتغير وعزل التمويل","Measure variable consideration and separate financing"),
      bi("حدد توقيت الإيراد وقياس التقدم","Decide revenue timing and measure progress"),
      bi("حلل السيطرة والحالات الخاصة والتعديل","Analyse control, special cases and modifications"),
      bi("صالح الأرصدة واكتب الإفصاح المرتبط","Reconcile balances and write case-specific disclosures"),
    ],
    targets: ["ifrs15-contract-five-steps","ifrs15-variable-returns","ifrs15-progress","ifrs15-control-special","ifrs15-presentation-disclosure"],
    exam: [
      bi("اقرأ المطلوب وحدد المنتج أو الخدمة والحقوق والالتزامات.","Read the requirement; identify the good/service, rights and obligations."),
      bi("SHOW: اعرض أساس سعر المعاملة والتخصيص والتقدم حسب الوقائع، ثم الإيراد والرصيد والقيد.","SHOW: set out the case-specific transaction price, allocation and progress, then revenue, balance and journal."),
      bi("EXPLAIN: اربط قاعدة المعيار بالواقعة، ولا تكتفِ بتعريف أو إجابة رقمية.","EXPLAIN: link the rule to the facts rather than stopping at a definition or number."),
      bi("أغلق الإجابة بأثر الربح أو الخسارة والمركز المالي والإفصاح المناسب.","Finish with profit or loss, financial-position impact and relevant disclosure."),
    ],
    cross: [{ href: "/library/glossary?standard=ias-23#glossary-effective-interest", text: bi("راجع مفهوم معدل الفائدة الفعلي في IAS 23","Review the effective-interest concept in IAS 23") }],
  },
  "IFRS 16": {
    title: bi("عقود الإيجار", "Leases"),
    intro: bi("ابدأ بقرار السيطرة على الاستخدام، ثم افصل أصل الحق عن التزام الإيجار وحركتيهما. افهم معالجة المؤجر والبيع وإعادة الاستئجار، وراجع العرض.", "Start with control of use, distinguish ROU asset from lease liability and their movements, then study lessor and sale-and-leaseback accounting and presentation."),
    blueprint: [
      bi("حدد وجود الإيجار ومدته والإعفاء","Identify lease, term and exemption"),
      bi("اعرض القيمة الحالية وتكلفة أصل الحق","Show present value and ROU asset cost"),
      bi("صالح الالتزام والإهلاك ثم إعادة القياس","Reconcile liability and depreciation, then remeasurement"),
      bi("صنف المؤجر واختبر البيع وإعادة الاستئجار","Classify lessor and test sale and leaseback"),
      bi("افصل المصروفات والتدفقات والإفصاح","Separate expenses, cash flows and disclosure"),
    ],
    targets: ["ifrs16-scope-exemptions","ifrs16-initial-measurement","ifrs16-subsequent-measurement","ifrs16-lessor-classification","ifrs16-presentation-disclosure"],
    exam: [
      bi("ابدأ بتحديد المستأجر أو المؤجر، الأصل المحدد، السيطرة والمدة.","Start with lessee/lessor, identified asset, control and lease term."),
      bi("SHOW: جدول القيمة الحالية ثم رصيد الالتزام والفائدة والسداد والإهلاك حسب الحالة.","SHOW: present value schedule, then liability, interest, payment and depreciation as relevant."),
      bi("EXPLAIN: اذكر لماذا تنطبق طريقة القياس أو التصنيف والمعدل، وميّز الشروط المتغيرة عن التعديل.","EXPLAIN: justify measurement/classification and rate; distinguish reassessment from modification."),
      bi("في البيع وإعادة الاستئجار اختبر البيع أولًا، ثم الجزء المحتفظ به والمكسب المحول فقط.","For sale and leaseback test sale first, then retained portion and transferred gain only."),
    ],
    cross: [{ href: "/library/glossary?standard=ias-16#glossary-depreciation", text: bi("الإهلاك في فهرس IAS 16","Depreciation in IAS 16 glossary") }, { href: "/library/glossary?standard=ias-16#glossary-impairment", text: bi("اضمحلال القيمة في فهرس IAS 16","Impairment in IAS 16 glossary") }],
  },
  "IFRS 3": {
    title: bi("تجميع الأعمال", "Business combinations"),
    intro: bi("من تحديد ما إذا كانت المجموعة أعمالًا إلى طريقة الاستحواذ وقياس الشهرة، ثم الفترة اللاحقة. ثماني أوراق أصلية تمهد للسؤال الأول.", "From distinguishing a business to applying acquisition accounting, goodwill and subsequent measurement: eight original sheets prepare you for Question 1."),
    blueprint: [bi("اختبر الأعمال وحدد المستحوذ والتاريخ","Test business, identify acquirer and date"),bi("قِس المقابل والأصول والالتزامات بالقيمة العادلة","Measure consideration and fair-value net assets"),bi("اختر طريقة NCI واحسب الشهرة","Choose NCI basis and compute goodwill"),bi("افصل تكاليف الاستحواذ والتغيرات اللاحقة","Separate acquisition costs and later changes"),bi("راجع فترة القياس والاضمحلال","Review measurement period and impairment")],
    targets: ["ifrs3-business-or-assets","ifrs3-fair-value-tax","ifrs3-goodwill-bargain","ifrs3-costs-subsequent","ifrs3-measurement-impairment"],
    exam: [bi("السؤال الأول في DipIFR يختبر قوائم مجمعة من 25 درجة. ابدأ بتحديد النسبة وتاريخ السيطرة.","DipIFR Question 1 is a 25-mark consolidated-statement question. Start with ownership and control date."),bi("SHOW: اعرض المقابل وقيم صافي الأصول عند الاستحواذ وNCI والشهرة في أوراق منفصلة.","SHOW: set out consideration, acquisition net assets, NCI and goodwill in separate workings."),bi("افصل تغير ما بعد الاستحواذ وتعديلات القيمة العادلة والضريبة ذات الصلة.","Separate post-acquisition movement, fair-value adjustments and related tax."),bi("EXPLAIN: اربط الحكم بوقائع السؤال وبيّن أثره في القائمة المطلوبة، لا قيدًا وهميًا.","EXPLAIN: relate judgment to the facts and show its statement impact, not a fictitious journal.")],
    cross: [{href:"/library/standards/ifrs-10#ifrs-topic-blueprint",text:bi("تابع أوراق التجميع IFRS 10","Continue to IFRS 10 consolidation")},{href:"/library/standards/ias-36",text:bi("اضمحلال الشهرة IAS 36","Goodwill impairment IAS 36")}],
  },
  "IFRS 10": {
    title: bi("القوائم المالية المجمعة", "Consolidated financial statements"),
    intro: bi("ابدأ بالسيطرة ثم طبّق أوراق التجميع خطوة بخطوة على المركز المالي والربح أو الخسارة والدخل الشامل والتغيرات في حقوق الملكية. ثماني أوراق أصلية.", "Start with control, then work through consolidated financial position, profit or loss, comprehensive income and changes in equity in eight original study sheets."),
    blueprint: [bi("W1 هيكل المجموعة وتوقيت السيطرة","W1 group structure and control date"),bi("W2–W3 صافي الأصول والشهرة ثم المركز المالي","W2–W3 net assets and goodwill then financial position"),bi("W4–W5 نتائج ما بعد الاستحواذ وحقوق غير المسيطرين","W4–W5 post-acquisition results and non-controlling interests"),bi("W6 استبعادات داخل المجموعة والأرباح غير المحققة","W6 intragroup eliminations and unrealised profit"),bi("صالح حقوق الملكية والتوقف الكامل عن السيطرة","Reconcile equity and complete loss of control")],
    targets: ["ifrs10-control-timing","ifrs10-consolidated-sfp","ifrs10-consolidated-pl-oci","ifrs10-inventory-urp","ifrs10-changes-equity"],
    exam: [bi("السؤال الأول إجباري من 25 درجة، خصص نحو 45 دقيقة للحل ضمن وقت الكتابة، واقرأ المطلوب قبل الحساب.","Compulsory Question 1 is 25 marks; budget about 45 minutes of working time and read the requirement first."),bi("SHOW: اكتب W1–W6 بعناوين؛ انقل كل ناتج مرة واحدة إلى القائمة المطلوبة.","SHOW: label W1–W6; transfer each output once to the required statement."),bi("استبعد الأرصدة والمبيعات والربح الداخلي؛ حدد مصدر الربح لتوزيع أثره على NCI.","Eliminate balances, sales and internal profit; identify the profit source to allocate NCI effects."),bi("EXPLAIN: اربط كل تسوية بواقع المجموعة وصالح إجماليات الأعمدة، دون أسئلة مجموعة خارج نطاق المنهج.","EXPLAIN: link each adjustment to group facts and reconcile column totals; avoid group topics beyond the syllabus.")],
    cross: [{href:"/library/standards/ifrs-3#ifrs-topic-blueprint",text:bi("الاستحواذ والشهرة IFRS 3","Acquisition and goodwill IFRS 3")},{href:"/library/standards/ias-28",text:bi("الزميلة وطريقة حقوق الملكية IAS 28","Associates and equity method IAS 28")},{href:"/library/standards/ifrs-11",text:bi("الترتيبات المشتركة IFRS 11","Joint arrangements IFRS 11")}],
  },
  "IFRS 9": {
    title: bi("الأدوات المالية: الاعتراف والقياس", "Financial instruments: recognition and measurement"),
    intro: bi("تسع أوراق تدرس التصنيف وEIR وFVOCI والائتمان وإلغاء الاعتراف والتحوط. كل مثال مستقل بقيد أصلي وشرح للأثر في القوائم.", "Nine worksheets cover classification, EIR, FVOCI, impairment, derecognition and hedging. Each is independent with original entries and financial-statement explanations."),
    blueprint: [bi("اختبر SPPI ونموذج الأعمال والتكاليف", "Assess SPPI, business model and costs"),bi("صالح التكلفة المطفأة وFVOCI وFVTPL","Reconcile amortised cost, FVOCI and FVTPL"),bi("صنّف الالتزامات واختبر مراحل ECL","Classify liabilities and assess ECL stages"),bi("قرر إلغاء الاعتراف أو استمرار التمويل","Decide derecognition or continuing financing"),bi("اختبر التحوط وافصل P/L وOCI وتعديل الأساس","Test hedging and separate P/L, OCI and basis adjustment")],
    targets: ["ifrs9-classification","ifrs9-amortised-cost","ifrs9-ecl","ifrs9-derecognition","ifrs9-fair-value-hedge"],
    exam: [bi("في موضوع الأدوات المالية B7 حدد الطرف ونوع الأداة وتوقيت الاعتراف قبل الحساب.","For B7 financial instruments identify the reporting party, instrument and recognition date before calculation."),bi("SHOW: اكتب فئة القياس وجدول EIR أو FV، ثم حركة مخصص ECL لا الرصيد وحده.","SHOW category and EIR/FV schedule, then ECL allowance movement, not only closing balance."),bi("EXPLAIN: طبق SPPI والنموذج، أو شروط التحوط وإلغاء الاعتراف، على وقائع السؤال.","EXPLAIN SPPI/business model, hedge or derecognition criteria using case facts."),bi("اربط القيد والمبلغ بالمركز المالي والربح أو الخسارة وOCI وأي إعادة تصنيف؛ اذكر إفصاح IFRS 7 المناسب.","Link entries and amounts to financial position, P/L, OCI and recycling; mention relevant IFRS 7 disclosures.")],
    cross: [{href:"/library/standards/ias-32#ifrs-topic-blueprint",text:bi("عرض الأدوات وفق IAS 32","Presentation under IAS 32")},{href:"/library/standards/ifrs-7",text:bi("الإفصاحات وفق IFRS 7","Disclosures under IFRS 7")},{href:"/library/glossary?standard=ias-23#glossary-effective-interest",text:bi("راجع معدل الفائدة الفعلي","Review effective interest")}],
  },
  "IAS 32": {
    title: bi("الأدوات المالية: العرض", "Financial instruments: presentation"),
    intro: bi("افصل الجوهر الاقتصادي للأداة عن اسمها القانوني، ثم انتقل للتصنيف والقيمة الأولية للسند المركب وعرض بنود حقوق الملكية والمقاصة.", "Distinguish instrument substance from legal labels, then classify, split compound instruments and present equity and offsetting items."),
    blueprint: [bi("حدد طبيعة الحق أو الالتزام", "Identify the right or obligation"),bi("اختبر الالتزام النقدي مقابل حقوق الملكية","Assess cash obligation versus equity"),bi("افحص التسوية بأسهم المنشأة","Assess own-share settlement"),bi("افصل عنصر الدين وحقوق الملكية في السند المركب","Split compound instrument debt and equity"),bi("عالج أسهم الخزينة والمقاصة والعرض","Address treasury shares, offsetting and presentation")],
    targets: ["ias32-definitions","ias32-liability-equity-preference","ias32-own-shares-fixed","ias32-compound-initial","ias32-offsetting"],
    exam: [bi("حدد منظور المصدر أو الحامل؛ عدم وجود التزام تعاقدي نقدي شرط أساسي لتصنيف حقوق الملكية.","Identify issuer or holder perspective; absence of a contractual cash obligation is central to equity classification."),bi("SHOW: للسند المركب احسب القيمة الحالية للمكون الالتزامي بسعر السوق للأداة المشابهة دون تحويل، ثم حقوق الملكية بالفرق.","SHOW compound liability present value at market rate for similar non-convertible debt, then equity residual."),bi("EXPLAIN: اربط الحكم بشروط الاسترداد والتوزيع وعدد الأسهم أو مبلغ التسوية؛ لا تعتمد على الاسم.","EXPLAIN redemption, distribution, share count or settlement amount terms rather than the instrument name."),bi("لا تقاص دون الحق القانوني الحالي مع نية التسوية الصافية أو المتزامنة؛ ثم اربط القياس IFRS 9 والإفصاح IFRS 7.","Do not offset without current legal right and intent for net or simultaneous settlement; link IFRS 9 measurement and IFRS 7 disclosure.")],
    cross: [{href:"/library/standards/ifrs-9#ifrs-topic-blueprint",text:bi("قياس الأدوات وفق IFRS 9","Measurement under IFRS 9")},{href:"/library/standards/ifrs-7",text:bi("إفصاحات IFRS 7","IFRS 7 disclosures")}],
  },
  "IAS 12": {
    title: bi("ضرائب الدخل", "Income taxes"),
    intro: bi("تسع أوراق أصلية تبدأ بالضريبة الجارية ثم الأساس الضريبي والفروق المؤقتة، مرورًا بالضريبة المؤجلة والاعتراف والعرض. افصل أثر الربح أو الخسارة عن الدخل الشامل الآخر والاستحواذ.", "Nine original worksheets begin with current tax and tax bases, then temporary differences, deferred tax, recognition and presentation. Distinguish profit or loss, OCI and acquisition effects."),
    blueprint: [bi("احسب الضريبة الجارية وافصل ضرائب المبيعات","Compute current tax and distinguish sales taxes"),bi("حدد القيمة الدفترية والأساس الضريبي للأصل أو الالتزام","Determine carrying amount and tax base of asset or liability"),bi("صنف الفروق المؤقتة واحسب الرصيد المطلوب","Classify temporary differences and calculate required balance"),bi("اختبر قابلية استرداد الأصل المؤجل ومكان الاعتراف","Test deferred asset recoverability and recognition location"),bi("راجع الاستحواذ والاستثناءات والمقاصة والإفصاح","Review acquisition, exceptions, offset and disclosure")],
    targets: ["ias12-current-tax","ias12-tax-base","ias12-temporary-differences","ias12-losses-dta","ias12-group-investments"],
    exam: [bi("حدد المطلوب: ضريبة جارية أم مؤجلة أم كلتاهما، وافصل الفرق الدائم عن المؤقت.","Identify current, deferred or both taxes; separate permanent from temporary differences."),bi("SHOW: جدول القيمة الدفترية والأساس الضريبي والفرق ونسبة الضريبة المقررة عند الانعكاس، ثم الرصيد المطلوب ناقص القائم.","SHOW carrying amount, tax base, difference and enacted rate on reversal, then required balance less existing balance."),bi("EXPLAIN: هل يتحقق شرط الاعتراف بـDTA، وهل ينشأ الأثر في P/L أو OCI أو حقوق الملكية أو الاستحواذ؟ طبق الوقائع.","EXPLAIN whether DTA criteria are met and whether effect belongs in P/L, OCI, equity or acquisition; apply facts."),bi("صالح مصروف الضريبة مع الحركة والرصيد، واذكر شروط المقاصة والإفصاح ذات الصلة.","Reconcile tax expense with movement and balance; state offset and disclosure conditions as relevant.")],
    cross: [{href:"/library/standards/ias-36#ifrs-topic-blueprint",text:bi("اضمحلال الأصل وأثر الأساس الضريبي IAS 36","Asset impairment and tax base IAS 36")},{href:"/library/standards/ifrs-3#ifrs-topic-blueprint",text:bi("الضريبة المؤجلة في الاستحواذ IFRS 3","Deferred tax in acquisition IFRS 3")},{href:"/library/standards/ias-16",text:bi("إعادة التقييم IAS 16","Revaluation IAS 16")}],
  },
  "IAS 36": {
    title: bi("اضمحلال قيمة الأصول", "Impairment of assets"),
    intro: bi("ثماني أوراق أصلية لاختبار مؤشرات الاضمحلال والقيمة القابلة للاسترداد ووحدات توليد النقد والشهرة، ثم التوزيع وعكس الخسائر والإهلاك اللاحق.", "Eight original worksheets study impairment indicators, recoverable amount, cash-generating units and goodwill, allocation, reversals and subsequent depreciation."),
    blueprint: [bi("اختبر نطاق المعيار والمؤشرات والاختبار السنوي","Check scope, indicators and annual test"),bi("احسب الأكبر بين FVLCD وVIU","Calculate higher of FVLCD and VIU"),bi("حدد خسارة الأصل وأثر النموذج السابق","Determine asset loss and prior model impact"),bi("حدد CGU ووزع الخسارة على الشهرة أولًا والباقي وفق الحدود","Identify CGU; allocate goodwill first then remaining loss within floors"),bi("راجع العكس والحد والإهلاك والإفصاح","Review reversal, cap, depreciation and disclosure")],
    targets: ["ias36-scope-indicators","ias36-recoverable-amount","ias36-individual-assets","ias36-cgu-allocation","ias36-reversal-depreciation"],
    exam: [bi("في B3 حدد مؤشرات الاضمحلال، الأصل أو أصغر CGU وتاريخ الاختبار قبل الحساب.","In B3 identify indicators, asset or smallest CGU, and testing date before calculations."),bi("SHOW: الأكبر بين القيمة العادلة ناقص تكاليف التخلص والقيمة الاستخدامية، ثم القيمة الدفترية ناقص القابلة للاسترداد.","SHOW the higher of fair value less costs of disposal and value in use, then carrying amount less recoverable amount."),bi("في CGU خصص للشهرة أولًا، ثم وزع الباقي على الأصول دون تجاوز حدودها الفردية، وأعد توزيع أي فائض.","In CGU allocate goodwill first, then remaining loss pro rata within individual asset floors; reallocate any excess."),bi("EXPLAIN لماذا P/L أو OCI، وأثر الإهلاك اللاحق، وعدم عكس الشهرة وحد العكس للأصول الأخرى.","EXPLAIN P/L or OCI, subsequent depreciation, no goodwill reversal and reversal cap on other assets.")],
    cross: [{href:"/library/standards/ias-12#ifrs-topic-blueprint",text:bi("الضريبة المؤجلة IAS 12","Deferred tax IAS 12")},{href:"/library/standards/ifrs-3#ifrs-topic-blueprint",text:bi("اختبار الشهرة المكتسبة IFRS 3","Acquired goodwill IFRS 3")},{href:"/library/standards/ias-16",text:bi("الإهلاك وإعادة التقييم IAS 16","Depreciation and revaluation IAS 16")}],
  },
  "IAS 38": {
    title: bi("الأصول غير الملموسة","Intangible assets"),
    intro: bi("ثماني أوراق أصلية من اختبار الاعتراف إلى التطوير والتكلفة والعمر والإطفاء وإعادة التقييم والاستبعاد.","Eight original sheets from recognition to development, cost, useful life, amortisation, revaluation and disposal."),
    blueprint: [bi("حدد القابلية للتحديد والسيطرة والمنافع","Identify identifiability, control and benefits"),bi("حدد مصدر الاقتناء والقياس","Identify acquisition source and measurement"),bi("افصل البحث والتطوير والتكاليف المستبعدة","Separate research, development and excluded costs"),bi("حدد العمر ونموذج القياس والإطفاء","Determine useful life, measurement model and amortisation"),bi("راجع الاضمحلال والاستبعاد والإفصاح","Review impairment, disposal and disclosure")],
    targets:["ias38-definition-recognition","ias38-acquisition","ias38-research-development","ias38-finite-life","ias38-derecognition-disclosure"],
    exam:[bi("ابدأ بتحديد الأصل القابل للتحديد والسيطرة والمنافع، ثم شروط الاعتراف.","Start with identifiability, control and benefits, then recognition criteria."),bi("SHOW: حدد تاريخ استيفاء شروط التطوير الستة وافصل المصروف والتكلفة المؤهلة.","SHOW the date all six development criteria are met and separate expense and eligible cost."),bi("احسب الإطفاء من تاريخ الجاهزية للاستخدام؛ لا تطفئ أصلًا ذا عمر غير محدد.","Calculate amortisation from availability for use; do not amortise an indefinite-life asset."),bi("EXPLAIN: اربط نموذج التكلفة أو إعادة التقييم والاضمحلال والاستبعاد بالوقائع.","EXPLAIN the cost or revaluation model, impairment and disposal from the facts.")],
    cross:[{href:"/library/standards/ias-36#ifrs-topic-blueprint",text:bi("اختبار الاضمحلال IAS 36","Impairment testing IAS 36")},{href:"/library/standards/ifrs-3#ifrs-topic-blueprint",text:bi("الأصول المحددة والشهرة عند الاستحواذ","Identifiable assets and goodwill at acquisition")}],
  },
  "IAS 2": {
    title:bi("المخزون","Inventories"),
    intro:bi("ثماني أوراق أصلية لتكلفة الشراء والتحويل وتوزيع التكاليف وصيغ التكلفة وصافي القيمة القابلة للتحقق والعرض.","Eight original sheets covering purchase and conversion cost, allocation, cost formulas, net realisable value and presentation."),
    blueprint:[bi("حدد النطاق والقياس والاستثناءات","Identify scope, measurement and exceptions"),bi("حدد تكلفة الشراء والتحويل والطاقة العادية","Determine purchase/conversion cost and normal capacity"),bi("طبق صيغة التكلفة المناسبة","Apply appropriate cost formula"),bi("اختبر صافي القيمة القابلة للتحقق لكل بند","Test net realisable value item by item"),bi("صالح المخصص والمصروف والإفصاح","Reconcile write-down, expense and disclosure")],
    targets:["ias2-scope-measurement","ias2-conversion-capacity","ias2-cost-formulas","ias2-nrv-item","ias2-expense-disclosure"],
    exam:[bi("حدد هل البند مخزون وهل يوجد استثناء نطاق أو قياس قبل الحساب.","Determine inventory status and scope or measurement exception before calculation."),bi("SHOW: استبعد الخصم والضريبة المستردة والهدر غير الطبيعي؛ احسب نصيب تكاليف التحويل.","SHOW discounts, recoverable tax and abnormal waste excluded; calculate conversion allocation."),bi("طبق FIFO أو المتوسط أو التحديد المحدد حسب الوقائع؛ لا تستخدم LIFO.","Apply FIFO, weighted average or specific identification as applicable; do not use LIFO."),bi("EXPLAIN: قارن التكلفة بصافي القيمة القابلة للتحقق، وحد العكس، وأثر البيع والإفصاح.","EXPLAIN cost versus NRV, reversal cap, sale impact and disclosure.")],
    cross:[{href:"/library/standards/ias-36#ifrs-topic-blueprint",text:bi("فرق اختبار المخزون عن IAS 36","Distinguish inventory test from IAS 36")},{href:"/library/standards/ifrs-3#ifrs-topic-blueprint",text:bi("القيمة العادلة للمخزون عند الاستحواذ","Fair value of inventory at acquisition")}],
  },
  "IAS 28": {
    title:bi("الاستثمارات في الشركات الزميلة والمشروعات المشتركة","Investments in associates and joint ventures"),
    intro:bi("ثماني أوراق أصلية لتحديد النفوذ المؤثر وقياس الاستثمار بطريقة حقوق الملكية وتسوية حصته من النتائج والخسائر والمعاملات.","Eight original sheets identify significant influence and equity-method measurement, share of results, losses and transaction adjustments."),
    blueprint:[bi("حدد النفوذ المؤثر أو المشروع المشترك","Identify significant influence or joint venture"),bi("احسب تكلفة الاقتناء وصافي الأصول","Calculate acquisition cost and net assets"),bi("صالح حركة الاستثمار والربح وOCI والتوزيعات","Reconcile investment, profit, OCI and dividends"),bi("عدّل المعاملات والقيمة العادلة والخسائر","Adjust transactions, fair values and losses"),bi("اختبر الاضمحلال والتوقف عن الطريقة","Test impairment and discontinuation")],
    targets:["ias28-significant-influence","ias28-initial-recognition","ias28-equity-method-movements","ias28-unrealised-profit","ias28-discontinuation-disclosure"],
    exam:[bi("في D4 ابدأ من طبيعة العلاقة، لا النسبة وحدها. هل يوجد نفوذ مؤثر أو سيطرة مشتركة؟","In D4 start with relationship, not ownership alone: significant influence or joint control?"),bi("SHOW: تكلفة البداية ثم حصة الربح وOCI، ناقص التوزيعات والتسويات.","SHOW opening cost and share of profit/OCI less dividends and adjustments."),bi("احسب الربح الداخلي غير المحقق بالنسبة المؤثرة، وعدّل الإهلاك والقيمة العادلة حسب الوقائع.","Calculate share of unrealised profit; adjust depreciation and acquisition fair values as facts require."),bi("EXPLAIN أثر الخسائر والأرصدة طويلة الأجل والاضمحلال وفقد النفوذ.","EXPLAIN losses, long-term interests, impairment and loss of influence.")],
    cross:[{href:"/library/standards/ifrs-11#ifrs-topic-blueprint",text:bi("الترتيبات المشتركة IFRS 11","Joint arrangements IFRS 11")},{href:"/library/standards/ias-27#ifrs-topic-blueprint",text:bi("القوائم المنفصلة IAS 27","Separate financial statements IAS 27")}],
  },
  "IFRS 11": {
    title:bi("الترتيبات المشتركة","Joint arrangements"),
    intro:bi("سبع أوراق تميز السيطرة المشتركة والعملية المشتركة والمشروع المشترك وفق الحقوق والالتزامات الفعلية.","Seven original sheets distinguish joint control, joint operations and joint ventures using actual rights and obligations."),
    blueprint:[bi("اختبر الاتفاق والسيطرة المشتركة بالإجماع","Test contractual arrangement and unanimous joint control"),bi("حدد الحقوق والالتزامات مقابل صافي الأصول","Identify rights and obligations versus net assets"),bi("حلل الشكل القانوني والعقد والوقائع الأخرى","Analyse legal form, contract and other facts"),bi("أثبت حصة العملية حسب الحقوق الفعلية","Recognise operation shares using actual rights"),bi("استخدم طريقة حقوق الملكية للمشروع المشترك","Use equity method for joint venture")],
    targets:["ifrs11-joint-control","ifrs11-classification","ifrs11-other-facts","ifrs11-operation-accounting","ifrs11-venture-equity"],
    exam:[bi("حدد الأطراف التي تسيطر جماعيًا وهل القرارات ذات الصلة تستلزم موافقتها بالإجماع.","Identify parties controlling collectively and whether relevant decisions require unanimous consent."),bi("EXPLAIN حقوق الأصول والتزامات الخصوم مقابل الحق في صافي الأصول؛ لا تعتمد على الكيان القانوني وحده.","EXPLAIN asset rights and liability obligations versus net asset rights; do not rely on legal vehicle alone."),bi("SHOW حصة كل بند في العملية المشتركة، وتجنب مضاعفة تسجيل الإنتاج الخاص.","SHOW each joint-operation share and avoid double-counting own production."),bi("المشروع المشترك: طريقة حقوق الملكية IAS28 وليس جمع البنود بنسبة ثابتة.","Joint venture: IAS 28 equity method, not proportional line-by-line consolidation.")],
    cross:[{href:"/library/standards/ias-28#ifrs-topic-blueprint",text:bi("طريقة حقوق الملكية IAS 28","Equity method IAS 28")},{href:"/library/standards/ifrs-10",text:bi("السيطرة وفق IFRS 10","Control under IFRS 10")}],
  },
  "IAS 27": {
    title:bi("القوائم المالية المنفصلة","Separate financial statements"),
    intro:bi("أوراق أصلية تميز القوائم المنفصلة عن المجمعة وتطبق خيارات السياسة على فئات الاستثمارات مع التوزيعات والاضمحلال والإفصاح.","Original worksheets distinguish separate from consolidated statements and apply policy choices by investment category, dividends, impairment and disclosure."),
    blueprint:[bi("حدد نوع القوائم ونطاق المعيار","Identify statement type and scope"),bi("حدد سياسة الاستثمار لكل فئة","Determine investment policy by category"),bi("حدد أثر التوزيعات حسب السياسة","Determine dividend treatment by policy"),bi("اختبر القياس اللاحق والاضمحلال","Assess subsequent measurement and impairment"),bi("راجع الاستثناءات والإفصاح","Review exceptions and disclosures")],
    targets:["ias27-separate-statements","ias27-policy-by-category","ias27-dividends","ias27-impairment-held-sale","ias27-disclosures"],
    exam:[bi("حدد هل المطلوب دفاتر المنشأة في القوائم المنفصلة أم القوائم المجمعة؛ لا تخلط بينهما.","Identify whether separate entity statements or consolidated accounts are required; do not mix them."),bi("اكتب السياسة المختارة للفئة: التكلفة، IFRS 9 أو حقوق الملكية، وطبقها باتساق.","State policy for the category: cost, IFRS 9 or equity method, and apply consistently."),bi("SHOW القياس والتوزيعات: دخل في المعتاد، لكن طريقة حقوق الملكية تخفض الاستثمار.","SHOW measurement and dividends: income generally, but equity method reduces investment."),bi("EXPLAIN استثناءات الاستثمارات والإفصاح وعلاقة IFRS5 وIAS36 عند انطباقهما.","EXPLAIN investment exceptions, disclosure and IFRS5/IAS36 application as relevant.")],
    cross:[{href:"/library/standards/ifrs-10",text:bi("القوائم المجمعة IFRS 10","Consolidated statements IFRS 10")},{href:"/library/standards/ias-28#ifrs-topic-blueprint",text:bi("طريقة حقوق الملكية IAS28","Equity method IAS 28")},{href:"/library/standards/ifrs-9#ifrs-topic-blueprint",text:bi("القياس IFRS9","Measurement IFRS 9")}],
  },
  "IFRS 12": {
    title:bi("الإفصاح عن المصالح في منشآت أخرى","Disclosure of interests in other entities"),
    intro:bi("ثماني أوراق تركز على نوع المصلحة والأحكام المؤثرة والمخاطر وأرقام الإفصاح. المعيار إفصاحي؛ لا يخترع قيدًا لمجرد الإفصاح.","Eight original sheets focus on interest type, significant judgments, risks and disclosure numbers. This is a disclosure standard: no journal is invented merely for a note."),
    blueprint:[bi("حدد نوع المصلحة والأحكام المؤثرة","Identify interest type and significant judgments"),bi("حدد تكوين المجموعة وNCI وأرقامها","Identify group composition and NCI information"),bi("راجع القيود والتغيرات والدعم","Review restrictions, changes and support"),bi("حدد معلومات المشروع المشترك والزميلة والالتزامات","Identify JV, associate and commitment information"),bi("حلل المنشآت المهيكلة غير المجمعة والمخاطر","Analyse unconsolidated structured entities and risks")],
    targets:["ifrs12-scope-judgements","ifrs12-group-nci","ifrs12-restrictions-support","ifrs12-associates-jv","ifrs12-structured-entities"],
    exam:[bi("ابدأ بنوع المصلحة والحكم الذي يدعم التصنيف، ثم حدد مجموعة الإفصاحات المنطبقة.","Start from interest type and judgment supporting classification, then determine applicable disclosure group."),bi("SHOW جدول الأرقام المطلوبة وأساسها، خصوصًا معلومات NCI والملخصات والمصالح بعد التسويات المناسبة.","SHOW required figures and basis, especially NCI, summarized information and interests after relevant adjustments."),bi("EXPLAIN المخاطر والقيود والتغيرات والدعم، ولا تخلط الأرصدة المفصح عنها مع قيود جديدة.","EXPLAIN risks, restrictions, changes and support; do not confuse disclosed balances with new entries."),bi("اربط الإفصاح بالمعيار الذي يحكم القيد الأصلي IFRS10 أو IAS28 أو IFRS11.","Link disclosures to IFRS10, IAS28 or IFRS11 governing original recognition.")],
    cross:[{href:"/library/standards/ifrs-10#ifrs-topic-blueprint",text:bi("السيطرة والتجميع IFRS10","Control and consolidation IFRS10")},{href:"/library/standards/ias-28#ifrs-topic-blueprint",text:bi("الزميلة والمشروع المشترك","Associate and joint venture")}],
  },
  "IFRS 13": {
    title:bi("قياس القيمة العادلة","Fair value measurement"),
    intro:bi("ثماني أوراق أصلية من سعر الخروج والسوق إلى الاستخدام الأمثل وطرق التقييم والتسلسل الهرمي والإفصاح.","Eight original sheets from exit price and market to highest and best use, valuation approaches, hierarchy and disclosures."),
    blueprint:[bi("حدد سعر الخروج والمعاملة العادية والمشاركين","Identify exit price, orderly transaction and market participants"),bi("حدد السوق والتكاليف وخصائص الأصل","Determine market, costs and asset characteristics"),bi("حدد وحدة الحساب أو فرضية الاستخدام والتزام التحويل","Identify unit of account, valuation premise and liability transfer"),bi("طبق طريقة التقييم والمدخلات والتسلسل الهرمي","Apply valuation approach, inputs and hierarchy"),bi("راجع الإفصاح والاعتراف وفق المعيار الأصلي","Review disclosure and recognition under originating standard")],
    targets:["ifrs13-exit-price","ifrs13-markets-costs","ifrs13-unit-premise","ifrs13-hierarchy-inputs","ifrs13-level3-disclosures"],
    exam:[bi("في B15 حدد الأصل أو الالتزام، السوق الرئيسية أو الأكثر منفعة، وسعر الخروج في تاريخ القياس.","In B15 identify asset/liability, principal or most advantageous market and exit price at measurement date."),bi("SHOW التقييم وافصل تكاليف المعاملة والنقل؛ اشرح اختيار السوق والمدخلات.","SHOW valuation, separating transaction and transport costs; explain market and inputs."),bi("حدد المستوى بأدنى مدخل مؤثر في القياس ككل، لا باسم طريقة التقييم.","Identify level by lowest significant input for measurement as a whole, not valuation method name."),bi("EXPLAIN الإفصاح والمستوى الثالث؛ لا تثبت مكسبًا أو خسارة إلا وفق معيار الاعتراف الآخر.","EXPLAIN disclosures and Level 3; recognise gain/loss only under the other applicable standard.")],
    cross:[{href:"/library/standards/ifrs-9#ifrs-topic-blueprint",text:bi("قياس الأدوات IFRS9","Instrument measurement IFRS9")},{href:"/library/standards/ias-36#ifrs-topic-blueprint",text:bi("قيمة التخلص والاضمحلال IAS36","Disposal value and impairment IAS36")}],
  },
  "IAS 37": {
    title:bi("المخصصات والالتزامات والأصول المحتملة","Provisions, contingent liabilities and contingent assets"),
    intro:bi("تسع أوراق أصلية لاختبار الالتزام وقياسه ومراجعته ثم تطبيق الحالات والإفصاح. ورقة المراجعة السابقة والمذكرة محفوظتان أدناه.","Nine original sheets test obligations, measurement, reviews and practical cases and disclosures. The earlier quick sheet and study-notes download remain below."),
    blueprint:[bi("حدد الالتزام الحالي والحدث السابق والاحتمال","Identify present obligation, past event and probability"),bi("افصل المخصص عن الالتزام والأصل المحتمل","Separate provision from contingent liability and asset"),bi("حدد أفضل تقدير والخصم والتعويض","Determine best estimate, discount and reimbursement"),bi("اختبر العقد المرهق وإعادة الهيكلة","Test onerous contracts and restructuring"),bi("راجع الإزالة والعكس والإفصاحات","Review decommissioning, reversal and disclosures")],
    targets:["ias37-scope-recognition","ias37-contingencies","ias37-best-estimate-warranty","ias37-onerous-contracts","ias37-disclosures"],
    exam:[bi("في B8 ابدأ بالحدث السابق وما إذا كان هناك التزام قانوني أو ضمني، لا النية وحدها.","In B8 start with past event and legal or constructive obligation, not intention alone."),bi("SHOW أفضل تقدير ومبلغ الخصم عند الأهمية، وافصل أصل التعويض عن المخصص.","SHOW best estimate and discount if material; keep reimbursement asset separate."),bi("عالج الضمان والعقد المرهق وإعادة الهيكلة والإزالة وفق شروط كل حالة؛ لا تخصص لخسائر التشغيل المستقبلية.","Apply warranty, onerous contract, restructuring and decommissioning criteria; no future operating-loss provision."),bi("EXPLAIN الاعتراف أو الإفصاح أو عدمهما، ثم الحركة والمبلغ في القوائم.","EXPLAIN recognition, disclosure or neither, then movement and financial-statement effect.")],
    cross:[{href:"/library/standards/ias-16",text:bi("الإزالة وإعادة الموقع IAS16","Decommissioning and restoration IAS16")},{href:"/library/standards/ias-36#ifrs-topic-blueprint",text:bi("الاضمحلال قبل المخصص المرهق","Impairment before onerous provision")}],
  },
  "IAS 40": {
    title:bi("العقارات الاستثمارية","Investment property"),
    intro:bi("ثماني أوراق أصلية للتصنيف والتكلفة ونموذج القياس والتحويل والاستبعاد. ورقة المراجعة السابقة والمذكرة محفوظتان أدناه.","Eight original sheets cover classification, cost, measurement models, transfers and disposal. The earlier quick sheet and study-notes download remain below."),
    blueprint:[bi("حدد الغرض: دخل إيجار أو ارتفاع رأسمالي","Identify purpose: rentals or capital appreciation"),bi("افصل الاستخدام المختلط والخدمات وحقوق الاستخدام","Separate mixed use, services and right-of-use assets"),bi("حدد التكلفة ونموذج القياس اللاحق","Determine cost and subsequent measurement model"),bi("اختبر دليل تغيير الاستخدام والتحويل","Test evidence of change in use and transfer"),bi("راجع الاستبعاد والإفصاح","Review disposal and disclosure")],
    targets:["ias40-definition-classification","ias40-mixed-ancillary","ias40-subsequent-models","ias40-transfers-into-fv","ias40-disposal-disclosure"],
    exam:[bi("حدد الاستخدام الفعلي والمنظور المنفصل أو المجمع قبل القياس؛ النية المجردة لا تكفي للتحويل.","Identify actual use and separate/group perspective before measurement; intention alone cannot justify transfer."),bi("SHOW التكلفة الأولية والتكاليف المؤهلة والقياس بنموذج التكلفة أو القيمة العادلة.","SHOW initial cost, eligible costs and cost or fair-value model."),bi("القيمة العادلة: لا إهلاك، وتغيرات القيمة في الربح أو الخسارة. عند التحويل اتبع معيار المصدر والوجهة.","Fair value: no depreciation, FV changes in P/L. On transfer follow source/destination rules."),bi("EXPLAIN أثر IAS16 أو IAS2 أو IFRS16 وIAS36 حسب الوقائع، ثم الاستبعاد والإفصاح.","EXPLAIN IAS16, IAS2, IFRS16 or IAS36 as applicable, then disposal and disclosure.")],
    cross:[{href:"/library/standards/ifrs-13#ifrs-topic-blueprint",text:bi("قياس القيمة العادلة IFRS13","Fair value measurement IFRS13")},{href:"/library/standards/ifrs-16#ifrs-topic-blueprint",text:bi("حق الاستخدام IFRS16","Right of use IFRS16")},{href:"/library/standards/ias-12#ifrs-topic-blueprint",text:bi("الضريبة المؤجلة IAS12","Deferred tax IAS12")}],
  },
  "IAS 19": {
    title:bi("منافع الموظفين","Employee benefits"),
    intro:bi("تسع أوراق أصلية تفرق المنافع قصيرة الأجل والمساهمات والمنافع المحددة والمنافع الأخرى وإنهاء الخدمة وتشرح حركة الالتزام وأصول الخطة.","Nine original sheets distinguish short-term, defined contribution, defined benefit, other benefits and termination, with liability and plan-asset reconciliation."),
    blueprint:[bi("حدد نوع المنفعة والالتزام","Identify benefit type and obligation"),bi("افصل المساهمات المحددة عن المنافع المحددة","Distinguish defined contribution and defined benefit"),bi("احسب حركة الالتزام وأصول الخطة","Calculate obligation and plan-asset movements"),bi("افصل تكلفة الخدمة والفائدة وإعادة القياس","Separate service cost, net interest and remeasurement"),bi("اختبر سقف الأصل والتسوية والإنهاء والإفصاح","Test asset ceiling, settlement, termination and disclosure")],
    targets:["ias19-short-term","ias19-dc-db","ias19-db-movements","ias19-asset-ceiling","ias19-disclosures"],
    exam:[bi("ابدأ بتحديد نوع المنفعة: قصيرة الأجل أو مساهمات أو منافع محددة أو أخرى أو إنهاء خدمة.","Identify benefit category first: short-term, contribution, defined benefit, other long-term or termination."),bi("SHOW حركة الالتزام وأصول الخطة، ثم صافي المركز المالي وسقف الأصل عند انطباقه.","SHOW obligation and plan-asset movements, net financial position and asset ceiling if applicable."),bi("افصل تكلفة الخدمة والفائدة الصافية في الربح أو الخسارة عن إعادة القياس في OCI للمنافع المحددة.","Separate defined-benefit service cost and net interest in P/L from remeasurement in OCI."),bi("EXPLAIN لماذا تؤثر المساهمات والمدفوعات على الرصيد لا المصروف تلقائيًا؛ واذكر الإفصاح والمخاطر.","EXPLAIN why contributions and benefits change balances rather than automatic expense; mention disclosures and risks.")],
    cross:[{href:"/library/standards/ias-37#ifrs-topic-blueprint",text:bi("التمييز عن المخصصات IAS37","Distinguish provisions IAS37")},{href:"/library/standards/ias-12#ifrs-topic-blueprint",text:bi("الضريبة المؤجلة IAS12","Deferred tax IAS12")}],
  },
  "IFRS 2": {
    title:bi("الدفع على أساس الأسهم","Share-based payment"),
    intro:bi("تسع أوراق أصلية من التصنيف والقياس إلى شروط الاستحقاق والحركة التراكمية والتعديلات والإلغاء والتسوية.","Nine original sheets from classification and measurement to vesting conditions, cumulative expense, modification, cancellation and settlement."),
    blueprint:[bi("حدد المقابل وتسوية حقوق الملكية أو النقد","Identify consideration and equity/cash settlement"),bi("حدد تاريخ وأساس القيمة العادلة","Determine fair-value date and basis"),bi("حلل شروط الاستحقاق والتوقعات","Analyse vesting conditions and expectations"),bi("صالح المصروف التراكمي والالتزام","Reconcile cumulative expense and liability"),bi("عالج التعديل والإلغاء والتسوية والإفصاح","Address modification, cancellation, settlement and disclosures")],
    targets:["ifrs2-scope-classification","ifrs2-equity-measurement","ifrs2-vesting-conditions","ifrs2-cash-settlement","ifrs2-modification-cancellation"],
    exam:[bi("في B13 حدد المعاملة ونوع التسوية وتاريخ القياس قبل الحساب.","In B13 determine transaction, settlement type and measurement date before calculation."),bi("SHOW القيمة العادلة وعدد الأدوات المتوقع استحقاقها والفترة المنقضية؛ استخرج الحركة من الرصيد التراكمي.","SHOW fair value, expected vesting quantity and elapsed service; derive period movement from cumulative balance."),bi("افصل شروط الخدمة وغير السوق عن شروط السوق، وأعد قياس الالتزام النقدي لا حقوق الملكية الأصلية.","Distinguish service/non-market from market conditions; remeasure cash liability rather than original equity."),bi("EXPLAIN التعديل والإلغاء والتسوية وأثرها في المصروف والحقوق أو الالتزام.","EXPLAIN modification, cancellation, settlement, and effect on expense, equity or liability.")],
    cross:[{href:"/library/standards/ias-19#ifrs-topic-blueprint",text:bi("منافع الموظفين IAS19","Employee benefits IAS19")},{href:"/library/standards/ias-32#ifrs-topic-blueprint",text:bi("عرض الالتزامات وحقوق الملكية","Liability/equity presentation")}],
  },
  "IAS 21": {
    title:bi("آثار التغيرات في أسعار صرف العملات الأجنبية","The effects of changes in foreign exchange rates"),
    intro:bi("تسع أوراق أصلية عن العملة الوظيفية والمعاملات النقدية وغير النقدية وتاريخ القياس والدفعات المقدمة وعدم قابلية التبادل، في نطاق المنشأة الفردية.","Nine original sheets on functional currency, monetary and nonmonetary transactions, measurement dates, prepayments and lack of exchangeability in individual-entity scope."),
    blueprint:[bi("حدد العملة الوظيفية وطبيعة المعاملة","Determine functional currency and transaction nature"),bi("حدد السعر الفوري في تاريخ الاعتراف","Determine spot rate at recognition date"),bi("فرق بين النقدي وغير النقدي عند التقرير","Distinguish monetary and nonmonetary at reporting"),bi("حدد P/L أو OCI والدفعات المقدمة","Determine P/L or OCI and advance consideration"),bi("راجع عدم قابلية التبادل والتغير والإفصاح","Review lack of exchangeability, change and disclosures")],
    targets:["ias21-functional-currency","ias21-initial-recognition","ias21-monetary-settlement","ias21-advance-consideration","ias21-lack-exchangeability"],
    exam:[bi("حدد العملة الوظيفية من البيئة الاقتصادية، لا عملة العرض وحدها؛ نطاق B11 المنشأة الفردية.","Determine functional currency from economic environment, not presentation currency alone; B11 individual entity scope."),bi("SHOW المبلغ الأجنبي والسعر واتجاه الضرب أو القسمة؛ افصل تاريخ الاعتراف عن التقرير والسداد.","SHOW foreign amount, rate and multiplication/division; distinguish recognition, reporting and settlement dates."),bi("النقدي بسعر الإقفال، غير النقدي بالتكلفة التاريخية بسعر تاريخ المعاملة، وبالقيمة العادلة بسعر تاريخ قياسها.","Monetary closing rate, historical-cost nonmonetary transaction rate, fair-value nonmonetary valuation-date rate."),bi("EXPLAIN أين يثبت الفرق في P/L أو OCI، وعالج المقدّم وعدم قابلية التبادل وفق الوقائع.","EXPLAIN exchange difference in P/L or OCI; address advance and lack of exchangeability as applicable.")],
    cross:[{href:"/library/standards/ifrs-9#ifrs-topic-blueprint",text:bi("قياس الأدوات المالية IFRS9","Instrument measurement IFRS9")},{href:"/library/standards/ias-16",text:bi("إعادة تقييم الأصول IAS16","Asset revaluation IAS16")}],
  },
  "IAS 20": {
    title:bi("المحاسبة عن المنح الحكومية والإفصاح عن المساعدات الحكومية","Accounting for government grants and disclosure of government assistance"),
    intro:bi("ثماني أوراق أصلية من التأكد المعقول إلى مطابقة المنح مع التكاليف والعرض والقياس والقروض والرد والإفصاح.","Eight original sheets from reasonable assurance to systematic matching, presentation, measurement, loans, repayment and disclosures."),
    blueprint:[bi("حدد المنحة ونطاقها وشروط التأكد المعقول","Identify grant scope and reasonable-assurance conditions"),bi("فرق بين منحة الدخل والأصل","Distinguish income and asset grants"),bi("حدد القياس والعرض الإجمالي أو الصافي","Determine measurement and gross/net presentation"),bi("عالج القروض الحكومية والرد","Address government loans and repayment"),bi("راجع الاستثناءات والإفصاح","Review exceptions and disclosures")],
    targets:["ias20-scope-assurance","ias20-income-matching","ias20-asset-gross-net","ias20-government-loans","ias20-disclosures"],
    exam:[bi("حدد التأكد المعقول من استيفاء الشروط واستلام المنحة قبل الاعتراف؛ الاستلام وحده ليس كافيًا.","Establish reasonable assurance of compliance and receipt before recognition; cash receipt alone insufficient."),bi("SHOW تكاليف الفترات المرتبطة والمنحة المطابقة، وقارن العرض الإجمالي والصافي دون مضاعفة الدخل.","SHOW related period costs and matched grant; compare gross/net presentation without double-counting income."),bi("للقرض بسعر منخفض ابدأ بقياس IFRS9 ثم عالج الفرق كمنحة عند تحقيق الشروط.","For below-market loan start with IFRS9 measurement then account for benefit as grant when conditions met."),bi("EXPLAIN معاملة رد المنحة كتغير تقدير، والإفصاحات واستثناء IAS41 عند انطباقه.","EXPLAIN repayment as estimate change, disclosures and IAS41 exception when applicable.")],
    cross:[{href:"/library/standards/ias-16",text:bi("تكلفة الأصل والإهلاك IAS16","Asset cost and depreciation IAS16")},{href:"/library/standards/ifrs-9#ifrs-topic-blueprint",text:bi("القروض والتكلفة المطفأة IFRS9","Loans and amortised cost IFRS9")},{href:"/library/standards/ias-41",text:bi("الزراعة IAS41","Agriculture IAS41")}],
  },
  "IFRS 18": {
    title:bi("العرض والإفصاح في القوائم المالية","Presentation and disclosure in financial statements"),
    intro:bi("أوراق أصلية لتصنيف الدخل والمصروفات والمجاميع والعرض والإفصاح؛ مقاييس الأداء المحددة من الإدارة ملحق خارج نطاق الامتحان الحالي.","Original sheets on income and expense categories, subtotals, presentation and disclosure; management-defined performance measures are supplemental outside current exam scope."),
    blueprint:[bi("حدد القوائم والمبدأ العام للعرض","Identify statements and presentation principles"),bi("صنف عناصر الربح أو الخسارة والمجاميع","Classify profit or loss items and subtotals"),bi("اختبر النشاط الرئيسي المحدد","Test specified main business activity"),bi("راجع التجميع والمصروفات والإفصاحات","Review aggregation, expenses and disclosures"),bi("راجع الانتقال وروابط التدفقات النقدية","Review transition and cash flow links")],
    targets:["ifrs18-scope-general","ifrs18-categories-subtotals","ifrs18-main-business","ifrs18-aggregation-disaggregation","ifrs18-transition-ias7"],
    exam:[bi("حدد النشاط وسبب التصنيف حسب الوقائع؛ لا تستخدم النشاط التشغيلي كاختيار عشوائي.","Identify activity and justify classification from facts; do not select operating arbitrarily."),bi("SHOW مجاميع الربح التشغيلي والربح قبل التمويل وضريبة الدخل عند انطباقها.","SHOW operating profit and profit before financing and income taxes where required."),bi("ميز العرض عن الاعتراف والقياس؛ لا تنشئ قيداً لتغيير شكل القائمة وحده.","Distinguish presentation from recognition and measurement; do not create a journal for a presentation-only change."),bi("EXPLAIN التجميع والتحليل والإفصاح؛ MPM خارج نطاق امتحان ACCA المحدد.","EXPLAIN aggregation, disaggregation and disclosure; MPMs are excluded from the specified ACCA exam scope.")],
    cross:[{href:"/library/standards/ias-8#ifrs-topic-blueprint",text:bi("أساس الإعداد IAS8","Basis of preparation IAS8")},{href:"/library/standards/ias-7",text:bi("التدفقات النقدية IAS7","Cash flows IAS7")}],
  },
  "IAS 8": {
    title:bi("أساس إعداد القوائم المالية","Basis of preparation of financial statements"),
    intro:bi("أوراق أصلية لأساس الإعداد والسياسات والتقديرات والأخطاء؛ الاسم الجديد يرتبط بتطبيق IFRS18.","Original sheets on basis of preparation, policies, estimates and errors; the renamed standard applies with IFRS18."),
    blueprint:[bi("حدد أساس الإعداد والاستمرارية والاستحقاق","Identify basis, going concern and accrual"),bi("اختبر الأهمية النسبية والسياسة المناسبة","Test materiality and appropriate policy"),bi("حدد التغيير والسياسة وأحكام الانتقال","Identify change, policy and transition provisions"),bi("فرق بين التقدير والخطأ","Distinguish estimate and error"),bi("راجع التطبيق بأثر رجعي والإفصاحات","Review retrospective application and disclosures")],
    targets:["ias8-basis-presentation","ias8-policy-hierarchy","ias8-policy-change-transition","ias8-estimates","ias8-prior-errors"],
    exam:[bi("حدد سبب التغيير قبل الحساب: سياسة، تقدير أم خطأ سابق.","Classify the reason before calculating: policy, estimate or prior error."),bi("SHOW تعديل المقارنات وحقوق الملكية الافتتاحية عند اللزوم دون ازدواج.","SHOW comparative and opening equity adjustments when required, without double-counting."),bi("التقدير الجديد مستقبلي؛ لا تعيد كتابة الفترات بناءً على معلومات لم تكن متاحة.","New estimates are prospective; do not rewrite periods using information unavailable at the time."),bi("EXPLAIN أثر أحكام الانتقال وعدم القدرة العملية والإفصاح بحسب الحالة.","EXPLAIN transition provisions, impracticability and relevant disclosure.")],
    cross:[{href:"/library/standards/ifrs-18#ifrs-topic-blueprint",text:bi("العرض IFRS18","Presentation IFRS18")},{href:"/library/standards/ias-16",text:bi("العمر الإنتاجي IAS16","Useful life IAS16")},{href:"/library/standards/ias-12#ifrs-topic-blueprint",text:bi("أثر الضريبة IAS12","Tax effects IAS12")}],
  },
  "IAS 33": {
    title:bi("ربحية السهم","Earnings per share"),
    intro:bi("تسع أوراق أصلية لحساب ربحية السهم الأساسية والمخفضة وتحديد أثر تغير عدد الأسهم والأدوات المحتملة والعرض.","Nine original sheets covering basic and diluted EPS, changes in shares, potential ordinary shares and presentation."),
    blueprint:[bi("حدد الربح المنسوب لحملة الأسهم العادية","Determine profit attributable to ordinary shareholders"),bi("احسب المتوسط المرجح للأسهم","Calculate weighted-average shares"),bi("عالج التجزئة والمنحة وحقوق الاكتتاب","Address splits, bonus and rights issues"),bi("اختبر الأدوات المحتملة وأثر التخفيف","Test potential shares and dilution"),bi("راجع العمليات المستمرة والعرض والإفصاح","Review continuing operations, presentation and disclosure")],
    targets:["ias33-scope-numerator","ias33-weighted-shares","ias33-rights-issue","ias33-convertibles","ias33-antidilution-sequencing"],
    exam:[bi("SHOW البسط بعد التعديلات اللازمة ومقام المتوسط المرجح بالزمن؛ لا تستخدم عدد آخر الفترة وحده.","SHOW the adjusted numerator and time-weighted denominator; do not use closing shares alone."),bi("احسب عامل المنحة من السعر العادل النظري بعد الحق وطبقه بأثر رجعي حيث يلزم.","Calculate the bonus factor from the theoretical ex-rights price and apply retrospective adjustment where required."),bi("اختبر كل أداة محتملة على أساس العمليات المستمرة، واستبعد الأثر المضاد للتخفيف.","Test each potential instrument using continuing operations and exclude antidilutive effects."),bi("EXPLAIN الفرق بين حساب وعرض ربحية السهم وبين قيد الاعتراف بأداة مالية؛ لا قيد مستقل لحساب EPS.","EXPLAIN the distinction between EPS calculation/presentation and instrument recognition; EPS itself has no separate journal.")],
    cross:[{href:"/library/standards/ias-32#ifrs-topic-blueprint",text:bi("تصنيف أدوات رأس المال IAS32","Capital instrument classification IAS32")},{href:"/library/standards/ifrs-5#ifrs-topic-blueprint",text:bi("العمليات غير المستمرة IFRS5","Discontinued operations IFRS5")},{href:"/library/standards/ifrs-18#ifrs-topic-blueprint",text:bi("عرض القوائم IFRS18","Statement presentation IFRS18")}],
  },
  "IFRS 5": {
    title:bi("الأصول غير المتداولة المحتفظ بها للبيع والعمليات غير المستمرة","Non-current assets held for sale and discontinued operations"),
    intro:bi("ثماني أوراق أصلية عن شروط التصنيف وقياس الأصول ومجموعات الاستبعاد وإعادة القياس والعرض والعمليات غير المستمرة.","Eight original sheets on classification criteria, asset/disposal-group measurement, remeasurement, presentation and discontinued operations."),
    blueprint:[bi("اختبر توفر البيع الفوري والاحتمال المرتفع","Test immediate availability and highly probable sale"),bi("راجع القياس السابق للتصنيف","Review measurement immediately before classification"),bi("احسب الأقل من القيمة الدفترية والقيمة العادلة ناقص تكاليف البيع","Calculate lower of carrying amount and fair value less costs to sell"),bi("اختبر مجموعة الاستبعاد والاسترداد وإلغاء التصنيف","Test disposal group, recovery and declassification"),bi("حدد العملية غير المستمرة واعرضها منفصلة","Identify and separately present discontinued operations")],
    targets:["ifrs5-classification-criteria","ifrs5-preclassification-measurement","ifrs5-disposal-group","ifrs5-declassification","ifrs5-discontinued-operations"],
    exam:[bi("حدد الوقائع والتاريخ الذي تستوفى فيه الشروط؛ نية البيع وحدها لا تكفي.","Identify facts and date criteria are met; intention alone is insufficient."),bi("SHOW القياس وفق المعايير المختصة أولاً، ثم انخفاض IFRS5 عند التصنيف وأوقف الإهلاك بعده.","SHOW measurement under applicable standards first, then IFRS5 impairment on classification and stop depreciation thereafter."),bi("في مجموعة الاستبعاد خصص خسارة IFRS5 أولاً للشهرة ثم للأصول الداخلة في نطاق القياس؛ لا تعكس خسارة الشهرة.","For a disposal group allocate IFRS5 loss first to goodwill then eligible measurement-scope assets; never reverse goodwill impairment."),bi("EXPLAIN هل يستوفي المكون تعريف العملية غير المستمرة وأثر المقارنات؛ ليس كل أصل للبيع عملية غير مستمرة.","EXPLAIN whether a component meets the discontinued-operation definition and comparative effect; not every held-for-sale asset qualifies.")],
    cross:[{href:"/library/standards/ias-36#ifrs-topic-blueprint",text:bi("انخفاض القيمة IAS36","Impairment IAS36")},{href:"/library/standards/ias-16",text:bi("قياس الأصول الثابتة IAS16","PPE measurement IAS16")},{href:"/library/standards/ias-33#ifrs-topic-blueprint",text:bi("ربحية السهم IAS33","EPS IAS33")}],
  },
  "IAS 10": {
    title:bi("الأحداث بعد فترة التقرير","Events after the reporting period"),
    intro:bi("أوراق أصلية لتحديد فترة الأحداث والتمييز بين الأدلة المعدلة والأحداث غير المعدلة والاستمرارية والإفصاح.","Original sheets on the event window, adjusting evidence, non-adjusting events, going concern and disclosure."),
    blueprint:[bi("حدد تاريخ التقرير وتاريخ اعتماد الإصدار","Identify reporting and authorisation dates"),bi("اختبر وجود الحالة عند نهاية الفترة","Test whether the condition existed at period end"),bi("احسب أثر الدليل الجديد على القياس","Calculate the measurement impact of new evidence"),bi("اختبر الجوهرية والاستمرارية","Test materiality and going concern"),bi("حدد الإفصاح وتاريخ الاعتماد","Determine disclosure and authorisation date")],
    targets:["ias10-scope-window","ias10-adjusting-evidence","ias10-receivables-inventory","ias10-going-concern","ias10-disclosure-authorisation"],
    exam:[bi("ابدأ بالتاريخ والحالة القائمة عند نهاية الفترة، لا بتاريخ اكتشافها فقط.","Start with the date and condition existing at period end, not merely discovery date."),bi("SHOW أثر التصحيح على المبلغ المسجل عند التقرير؛ اكتب القيد فقط عند الحاجة.","SHOW the correction to the reporting-date balance; journal only when required."),bi("لا تعدل أرقام الفترة لحدث جديد؛ افصح عن طبيعته وأثره المالي عند الجوهرية.","Do not adjust for a new condition; disclose nature and financial effect when material."),bi("EXPLAIN الاستمرارية منفصلة عن تصنيف الحدث؛ افحص تاريخ اعتماد الإصدار.","EXPLAIN going concern separately from event classification; check authorisation date.")],
    cross:[{href:"/library/standards/ias-8#ifrs-topic-blueprint",text:bi("أساس الإعداد IAS8","Basis of preparation IAS8")},{href:"/library/standards/ias-37#ifrs-topic-blueprint",text:bi("المخصصات IAS37","Provisions IAS37")},{href:"/library/standards/ias-2#ifrs-topic-blueprint",text:bi("المخزون IAS2","Inventory IAS2")}],
  },
  "IAS 24": {
    title:bi("الإفصاحات عن الأطراف ذات العلاقة","Related party disclosures"),
    intro:bi("أوراق أصلية لتحديد العلاقات والمعاملات والأرصدة والتعويضات والإعفاءات دون إنشاء قيود للإفصاح وحده.","Original sheets on relationships, transactions, balances, compensation and exemptions without disclosure-only journals."),
    blueprint:[bi("حدد المنشأة المعدة للتقرير والعلاقة","Identify reporting entity and relationship"),bi("اختبر السيطرة والتأثير والإدارة الرئيسية","Test control, influence and key management"),bi("راجع الاستثناءات والروابط الحكومية","Review exclusions and government links"),bi("جمع معلومات المعاملات والأرصدة والالتزامات","Collect transaction, balance and commitment information"),bi("اعرض الإفصاح المناسب دون قيد إضافي","Present appropriate disclosures without an extra journal")],
    targets:["ias24-objective-scope","ias24-person-family-kmp","ias24-entity-relationships","ias24-transactions-balances","ias24-disclosure-judgements"],
    exam:[bi("حدد العلاقة وفق الوقائع لا الاسم التجاري أو حجم التعامل وحده.","Identify relationship from facts, not trading name or transaction volume alone."),bi("SHOW المعاملات والأرصدة وشروطها حسب فئة الطرف؛ لا تخلط التدفقات بالأرصدة.","SHOW transactions, balances and terms by related-party category; distinguish flows from balances."),bi("افصل تعويضات الإدارة الرئيسية حسب الفئات المطلوبة، واختبر الإعفاء الحكومي.","Separate key management compensation into required categories and test government exemption."),bi("EXPLAIN الإفصاح دون قيد إضافي ما لم يتطلب معيار المعاملة الأصلية اعترافاً أو قياساً.","EXPLAIN disclosure without an extra journal unless the underlying transaction standard requires recognition or measurement.")],
    cross:[{href:"/library/standards/ifrs-10#ifrs-topic-blueprint",text:bi("السيطرة IFRS10","Control IFRS10")},{href:"/library/standards/ias-28#ifrs-topic-blueprint",text:bi("التأثير المهم IAS28","Significant influence IAS28")},{href:"/library/standards/ifrs-12#ifrs-topic-blueprint",text:bi("إفصاحات الحصص IFRS12","Interest disclosures IFRS12")}],
  },
  "IFRS 8": {
    title:bi("القطاعات التشغيلية","Operating segments"),
    intro:bi("أوراق أصلية لمنهج الإدارة وتحديد القطاعات وحدود التقرير والتسويات والإفصاحات.","Original sheets on management approach, segments, reportability thresholds, reconciliations and disclosures."),
    blueprint:[bi("حدد النطاق ومتخذ القرار التشغيلي","Identify scope and chief operating decision maker"),bi("حدد القطاعات وفق التقارير الداخلية والتجميع","Identify segments from internal reporting and aggregation"),bi("احسب اختبارات العشرة بالمئة","Calculate the ten-percent tests"),bi("اختبر تغطية الإيراد الخارجي 75%","Test 75% external revenue coverage"),bi("راجع التسويات والمقارنات وإفصاحات المنشأة","Review reconciliations, comparatives and entity-wide disclosures")],
    targets:["ifrs8-scope-codm","ifrs8-operating-segments","ifrs8-quantitative-thresholds","ifrs8-external-coverage","ifrs8-entity-wide"],
    exam:[bi("ابدأ بتحديد متخذ القرار ووجود معلومات مالية منفصلة؛ الشكل القانوني ليس معياراً كافياً.","Start with decision maker and discrete financial information; legal form alone is insufficient."),bi("SHOW اختبارات الإيراد والربح أو الخسارة والأصول منفصلة مع المقامات الصحيحة.","SHOW revenue, profit/loss and asset tests separately using correct denominators."),bi("اختبر 75% من الإيراد الخارجي بعد تحديد القطاعات الواجب التقرير عنها؛ أضف قطاعات عند الحاجة.","Test 75% of external revenue after threshold classification; add reportable segments as needed."),bi("EXPLAIN القياس وفق تقارير الإدارة والتسوية والإفصاح؛ لا قيد جديد لتقرير القطاع.","EXPLAIN management reporting measurement, reconciliation and disclosure; no new journal for segment reporting.")],
    cross:[{href:"/library/standards/ifrs-18#ifrs-topic-blueprint",text:bi("العرض IFRS18","Presentation IFRS18")},{href:"/library/standards/ifrs-15#ifrs-topic-blueprint",text:bi("الإيرادات IFRS15","Revenue IFRS15")}],
  },
  "IFRS 19": {
    title:bi("الشركات التابعة غير ذات المساءلة العامة: الإفصاحات","Subsidiaries without public accountability: Disclosures"),
    intro:bi("أوراق أصلية للأهلية والانتخاب والإفصاحات المخفضة؛ يسري من يناير 2027 مع السماح بالتطبيق المبكر وهو مدرج في قائمة ACCA الحالية.","Original sheets on eligibility, election and reduced disclosures; effective January 2027 with early application permitted and listed in the current ACCA documents."),
    blueprint:[bi("تحقق من كون المنشأة تابعة","Check subsidiary status"),bi("اختبر عدم المساءلة العامة","Test absence of public accountability"),bi("تحقق من القوائم الموحدة العامة للأم","Check publicly available consolidated financial statements of parent"),bi("حدد الانتخاب والمقارنات","Determine election and comparatives"),bi("طبق المعايير الأصلية للقياس والإفصاحات المخفضة","Apply underlying measurement standards and reduced disclosures")],
    targets:["ifrs19-subsidiary-eligibility","ifrs19-public-markets","ifrs19-parent-public-ifrs","ifrs19-election-revocation","ifrs19-underlying-accounting"],
    exam:[bi("حدد الأهلية في نهاية الفترة: تابعة بلا مساءلة عامة وأم مؤهلة وفق الشروط.","Determine eligibility at reporting date: subsidiary without public accountability and qualifying parent."),bi("اختبر الإدراج أو الاستعداد للإدراج والأصول الائتمانية كعمل رئيسي؛ لا تستنتج الأهلية من الحجم.","Test listing or in-process listing and fiduciary assets as primary business; do not infer eligibility from size."),bi("SHOW القياس وفق المعيار الأصلي؛ IFRS19 يخفف الإفصاح فقط ولا يغير الاعتراف أو العرض.","SHOW measurement under the underlying standard; IFRS19 reduces disclosures only, not recognition or presentation."),bi("EXPLAIN الانتخاب والإلغاء ومتطلبات المقارنة والإفصاح، وفرق بين الأهلية والإلزام.","EXPLAIN election, revocation, comparatives and disclosure; distinguish eligibility from mandatory application.")],
    cross:[{href:"/library/standards/ifrs-10#ifrs-topic-blueprint",text:bi("السيطرة IFRS10","Control IFRS10")},{href:"/library/standards/ias-27#ifrs-topic-blueprint",text:bi("القوائم المنفصلة IAS27","Separate statements IAS27")},{href:"/library/standards/ias-8#ifrs-topic-blueprint",text:bi("أساس الإعداد IAS8","Basis of preparation IAS8")}],
  },
} as const;

function follow(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const id = event.currentTarget.hash.slice(1);
  if (!document.getElementById(id)) return;
  event.preventDefault();
  if (window.location.hash !== event.currentTarget.hash) window.history.pushState(window.history.state, "", event.currentTarget.hash);
  jumpToStudySection(id);
}

export function IfrsTopicWorkbook({ code, lang, hasOpenPractice }: { code: IfrsTopicCode | IfrsGroupCode | IfrsFinancialCode | IasTaxImpairmentCode | IasAssetCode | IasInvestmentCode | IfrsDisclosureValueCode | IasProvisionPropertyCode | IasEmployeeShareCode | IasCurrencyGrantCode | IfrsPresentationPolicyCode | IasEpsHeldSaleCode | IasEventsRelatedCode | IfrsSegmentSubsidiaryCode; lang: Lang; hasOpenPractice: boolean }) {
  const ar = lang === "ar";
  const workbook = useRef<HTMLElement>(null);
  // A glossary deep-link can arrive before this lazy workbook mounts.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const target = document.getElementById(id);
    if (!target || !workbook.current?.contains(target)) return;
    let second = 0;
    const frame = window.requestAnimationFrame(() => {
      second = window.requestAnimationFrame(() => jumpToStudySection(id));
    });
    return () => { window.cancelAnimationFrame(frame); window.cancelAnimationFrame(second); };
  }, [code]);
  const route = routes[code];
  const topics: readonly (IfrsTopic | IfrsGroupTopic)[] = code === "IFRS 3" || code === "IFRS 10" ? ifrsGroupTopicWorkbooks[code] : code === "IFRS 9" || code === "IAS 32" ? ifrsFinancialTopicWorkbooks[code] : code === "IAS 12" || code === "IAS 36" ? iasTaxImpairmentTopicWorkbooks[code] : code === "IAS 38" || code === "IAS 2" ? iasAssetTopicWorkbooks[code] : code === "IAS 28" || code === "IFRS 11" || code === "IAS 27" ? iasInvestmentTopicWorkbooks[code] : code === "IFRS 12" || code === "IFRS 13" ? ifrsDisclosureValueTopicWorkbooks[code] : code === "IAS 37" || code === "IAS 40" ? iasProvisionPropertyTopicWorkbooks[code] : code === "IAS 19" || code === "IFRS 2" ? iasEmployeeShareTopicWorkbooks[code] : code === "IAS 21" || code === "IAS 20" ? iasCurrencyGrantTopicWorkbooks[code] : code === "IFRS 18" || code === "IAS 8" ? ifrsPresentationPolicyTopicWorkbooks[code] : code === "IAS 33" || code === "IFRS 5" ? iasEpsHeldSaleTopicWorkbooks[code] : code === "IAS 10" || code === "IAS 24" ? iasEventsRelatedTopicWorkbooks[code] : code === "IFRS 8" || code === "IFRS 19" ? ifrsSegmentSubsidiaryTopicWorkbooks[code] : ifrsTopicWorkbooks[code];
  const slug = code.toLowerCase().replace(" ", "-");
  const glossary = dipIfrGlossaries[code];
  const t = (a: string, e: string) => ar ? a : e;
  return (
    <section ref={workbook} id="ifrs-topic-workbook" data-ifrs-topic-workbook={code} lang={lang} dir={ar ? "rtl" : "ltr"}
      className="min-w-0 scroll-mt-28 space-y-4" aria-labelledby="ifrs-topic-workbook-title" tabIndex={-1}>
      <header className="rounded-2xl border border-[#A88765]/40 bg-[#1C1B19] p-5 text-[#F5F1EB] sm:p-7">
        <p className="font-bold text-[#d6b38f]"><bdi>{code}</bdi> · {t("أوراق المراجعة والتمارين", "Study sheets and practice")}</p>
        <h2 id="ifrs-topic-workbook-title" className="mt-2 text-2xl font-black sm:text-3xl">{route.title[lang]}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7">{route.intro[lang]}</p>
        <nav className="mt-3 flex flex-wrap gap-2" aria-label={t("ابدأ المذاكرة", "Start studying")}>
          <a className={link + " bg-[#FCFBF9]"} href="#ifrs-topic-blueprint" onClick={follow}><GitBranch aria-hidden="true" className="size-4 shrink-0" />{t("خريطة القرار", "Decision blueprint")}</a>
          <a className={link + " bg-[#FCFBF9]"} href="#ifrs-topic-exam" onClick={follow}><ClipboardList aria-hidden="true" className="size-4 shrink-0" />{t("كيف تجيب؟", "How to answer")}</a>
          <a className={link + " bg-[#FCFBF9]"} href="#dipifr-glossary" onClick={follow}><BookOpen aria-hidden="true" className="size-4 shrink-0" />{t("فهرس المصطلحات", "Terminology Index")}</a>
        </nav>
      </header>
      <section id="ifrs-topic-blueprint" data-ifrs-topic-blueprint className={panel + " space-y-3 scroll-mt-28"} aria-labelledby="ifrs-topic-blueprint-title" tabIndex={-1}>
        <h3 id="ifrs-topic-blueprint-title" className="flex items-center gap-2 text-xl font-black"><Network aria-hidden="true" className="size-5 shrink-0 text-[#634932]" />{t("Blueprint — خريطة القرار والمذاكرة", "Blueprint — study and decision map")}</h3>
        <ol className="grid min-w-0 gap-2 sm:grid-cols-2">
          {route.blueprint.map((step, i) => <li key={route.targets[i]} className="min-w-0"><a href={"#" + route.targets[i]} onClick={follow} className={link + " w-full"}><bdi className="shrink-0">{i + 1}.</bdi>{step[lang]}</a></li>)}
        </ol>
        <h4 className="font-bold">{t("تسلسل أوراق المراجعة", "Worksheet sequence")}</h4>
        <ol className="grid min-w-0 gap-2 sm:grid-cols-2">
          {topics.map(({sheet}, i) => <li key={sheet.id} className="min-w-0"><a data-ifrs-topic-jump={sheet.id} href={"#" + sheet.id} onClick={follow} className={link + " w-full"}><bdi className="shrink-0">{i + 1}.</bdi>{sheet.title[lang]}</a></li>)}
        </ol>
      </section>
      <section id="ifrs-topic-exam" data-ifrs-topic-exam-guide className={panel + " space-y-3 scroll-mt-28"} aria-labelledby="ifrs-topic-exam-title" tabIndex={-1}>
        <h3 id="ifrs-topic-exam-title" className="flex items-center gap-2 text-xl font-black"><Calculator aria-hidden="true" className="size-5 shrink-0 text-[#634932]"/>{t("كيف تجيب في DipIFR؟", "How to answer in DipIFR")}</h3>
        <p className="text-sm leading-7">{t("اعرض الحساب أولًا ثم اشرح السبب. لا تنقل فقرات المعيار دون تطبيق الوقائع؛ هذه أمثلة تدريبية مستقلة وليست نماذج امتحان منشورة.", "SHOW the working first, then EXPLAIN the reason. Do not recite the standard without applying the facts; these are independent study examples, not published exam models.")}</p>
        <ol className="list-decimal space-y-2 ps-5 text-sm leading-7">{route.exam.map(step => <li key={step.en}>{step[lang]}</li>)}</ol>
        <p className="font-semibold">{t("جرّب كل مسألة قبل كشف الحساب والقيد. خصص نحو 1.8 دقيقة لكل درجة في وقت الحل المتاح، وراجع المعالجة لا الرقم وحده.", "Try every case before revealing the calculation and journal. Budget about 1.8 minutes per mark in working time, and check the treatment as well as the number.")}</p>
        {(code === "IFRS 3" || code === "IFRS 10") && <a className={link} href="https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf">{t("منهج ACCA الرسمي، ديسمبر 2026 / يونيو 2027، القسم D", "Official ACCA syllabus, December 2026 / June 2027, section D")}</a>}
        {(code === "IFRS 9" || code === "IAS 32") && <a className={link} href="https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf">{t("منهج ACCA الرسمي، ديسمبر 2026 / يونيو 2027، B7", "Official ACCA syllabus, December 2026 / June 2027, B7")}</a>}
        {(code === "IAS 12" || code === "IAS 36") && <a className={link} href="https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf">{t("منهج ACCA الرسمي، ديسمبر 2026 / يونيو 2027، B3 وB10", "Official ACCA syllabus, December 2026 / June 2027, B3 and B10")}</a>}
        {(code === "IAS 38" || code === "IAS 2") && <a className={link} href="https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf">{t("منهج ACCA الرسمي، ديسمبر 2026 / يونيو 2027، B5 وB6", "Official ACCA syllabus, December 2026 / June 2027, B5 and B6")}</a>}
        {(code === "IAS 28" || code === "IFRS 11" || code === "IAS 27") && <a className={link} href="https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf">{t("منهج ACCA الرسمي، ديسمبر 2026 / يونيو 2027، D4", "Official ACCA syllabus, December 2026 / June 2027, D4")}</a>}
        {(code === "IFRS 12" || code === "IFRS 13") && <a className={link} href="https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf">{t("منهج ACCA الرسمي، ديسمبر 2026 / يونيو 2027، D4 وB15", "Official ACCA syllabus, December 2026 / June 2027, D4 and B15")}</a>}
        {(code === "IAS 37" || code === "IAS 40") && <a className={link} href="https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf">{t("منهج ACCA الرسمي، ديسمبر 2026 / يونيو 2027، B8 وB2", "Official ACCA syllabus, December 2026 / June 2027, B8 and B2")}</a>}
        {(code === "IAS 19" || code === "IFRS 2") && <a className={link} href="https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf">{t("منهج ACCA الرسمي، ديسمبر 2026 / يونيو 2027، B9 وB13", "Official ACCA syllabus, December 2026 / June 2027, B9 and B13")}</a>}
        {(code === "IAS 21" || code === "IAS 20") && <a className={link} href="https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf">{t("منهج ACCA الرسمي، ديسمبر 2026 / يونيو 2027، B11 وارتباطات المنح", "Official ACCA syllabus, December 2026 / June 2027, B11 and grant-related topics")}</a>}
        {(code === "IFRS 18" || code === "IAS 8") && <a className={link} href="https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf">{t("منهج ACCA الرسمي، ديسمبر 2026 / يونيو 2027","Official ACCA syllabus, December 2026 / June 2027")}</a>}
        {code === "IFRS 18" && <a className={link} href="https://www.accaglobal.com/sg/en/student/exam-support-resources/dipifr-study-resources/technical-articles/ifrs-18.html">{t("توضيح ACCA: مقاييس الأداء خارج نطاق DipIFR","ACCA guidance: MPMs outside DipIFR scope")}</a>}
        {(code === "IAS 33" || code === "IFRS 5") && <a className={link} href="https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf">{t("منهج ACCA الرسمي، ديسمبر 2026 / يونيو 2027","Official ACCA syllabus, December 2026 / June 2027")}</a>}
        {code === "IFRS 5" && <a className={link} href="https://media.ifrs.org/2016/IFRIC/January/IFRIC-Update-January-2016.html">{t("توضيح IFRIC: توزيع الانخفاض على مجموعة الاستبعاد","IFRIC clarification: disposal-group impairment allocation")}</a>}
        {(code === "IAS 10" || code === "IAS 24") && <a className={link} href="https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_syllabus_and_study_guide.pdf">{t("منهج ACCA الرسمي، ديسمبر 2026 / يونيو 2027","Official ACCA syllabus, December 2026 / June 2027")}</a>}
        {(code === "IFRS 8" || code === "IFRS 19") && <a className={link} href="https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_examinable_docs.pdf">{t("قائمة ACCA الرسمية للمعايير الممتحنة، ديسمبر 2026 / يونيو 2027","Official ACCA examinable documents, December 2026 / June 2027")}</a>}
      </section>
      {topics.map(({sheet, review}, index) => <div key={sheet.id} className="min-w-0 space-y-3">
        <Ias16HtmlCheatSheet sheet={sheet} lang={lang} standard={code} topicReview={review} />
        <nav className="flex flex-wrap justify-between gap-2" aria-label={t("انتقل بين الأوراق", "Navigate worksheets")}>
          <a href={"#" + (topics[index - 1]?.sheet.id ?? "ifrs-topic-blueprint")} className={link + " bg-[#FCFBF9]"} onClick={follow}>{t("السابق", "Previous")}</a>
          <a href="#ifrs-topic-blueprint" className={link + " bg-[#FCFBF9]"} onClick={follow}>{t("خريطة المذاكرة", "Blueprint")}</a>
          <a href={"#" + (topics[index + 1]?.sheet.id ?? "dipifr-glossary")} className={link + " bg-[#FCFBF9]"} onClick={follow}>{t("التالي", "Next")}</a>
        </nav>
      </div>)}
      <section id="dipifr-glossary" data-ifrs-topic-glossary className={panel + " space-y-4 scroll-mt-28"} aria-labelledby="dipifr-glossary-title" tabIndex={-1}>
        <h3 id="dipifr-glossary-title" className="flex items-center gap-2 text-xl font-black"><BookOpen aria-hidden="true" className="size-5 shrink-0 text-[#634932]" />{t("فهرس المصطلحات", "Terminology Index")}</h3>
        <a className={link} href={"/library/glossary?standard=" + slug}><ArrowLeftRight aria-hidden="true" className="size-4 shrink-0"/>{t("افتح الفهرس القابل للبحث لهذا المعيار", "Open searchable index for this standard")}</a>
        <dl className="grid min-w-0 gap-3 sm:grid-cols-2">
          {glossary.terms.map(([id, arabic, english, ref, arabicDefinition, englishDefinition]) => (
            <div key={id} id={"dipifr-term-" + id} tabIndex={-1} className="min-w-0 scroll-mt-28 rounded-xl border border-[#A88765]/30 p-3 [overflow-wrap:anywhere]">
              <dt className="font-bold"><bdi lang={lang}>{ar ? arabic : english}</bdi> · <bdi lang={ar ? "en" : "ar"}>{ar ? english : arabic}</bdi></dt>
              <dd className="mt-1 text-sm leading-7">{ar ? arabicDefinition : englishDefinition}</dd>
              <dd className="mt-2 flex flex-wrap gap-2"><a href={"/library/glossary?standard=" + slug + "#glossary-" + id} className={link}>{t("في الفهرس", "In index")}</a><a className={link} href={glossary.href}><bdi>{code}: {ref}</bdi></a></dd>
            </div>
          ))}
        </dl>
        {route.cross.map(item => <a key={item.href} className={link + " me-2"} href={item.href}>{item.text[lang]}</a>)}
      </section>
      <section className={panel + " space-y-2"} aria-labelledby="ifrs-topic-next-title">
        <h3 id="ifrs-topic-next-title" className="flex items-center gap-2 font-black"><Lightbulb aria-hidden="true" className="size-5 text-[#634932]" />{t("انتقل للتطبيق الأعمق", "Continue deeper practice")}</h3>
        <div className="flex flex-wrap gap-2"><a className={link} href="#expanded-study" onClick={follow}>{t("الشرح التفصيلي والفقرات", "Detailed explanations and paragraphs")}</a>{hasOpenPractice && <a className={link} href="#practice-cases" onClick={follow}>{t("الحالات التدريبية الأصلية", "Existing open practice cases")}</a>}<a className={link} href="#questions">{t("بنك أسئلة المعيار", "Standard question bank")}</a></div>
      </section>
    </section>
  );
}
