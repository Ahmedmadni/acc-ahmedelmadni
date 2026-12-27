import { Link } from "@tanstack/react-router";

type Lang = "ar" | "en";
const panel = "my-5 min-w-0 scroll-mt-24 rounded-3xl border border-[#A88765]/30 bg-[#FCFBF9] p-5 text-[#1C1B19] sm:p-7";
const link = "inline-flex min-h-11 items-center rounded underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";
const examDocs = "https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/dipifr_d26_j27_examinable_docs.pdf";
const courseDetails = "https://www.accaglobal.com/middle-east/en/qualifications/glance/dipifr/course-details.html";
const syllabus = "https://www.accaglobal.com/middle-east/en/student/exam-support-resources/dipifr-study-resources/dipifr-syllabus-study-guide.html";

export function DipIfrStart({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  return (
    <section id="dipifr-start" lang={lang} dir={ar ? "rtl" : "ltr"} aria-labelledby="dipifr-start-title" className={panel + " mx-auto max-w-6xl"}>
      <h2 id="dipifr-start-title" className="text-2xl font-bold">{ar ? "ابدأ هنا: دبلومة DipIFR" : "Start here: DipIFR"}</h2>
      <p className="mt-2">{ar ? "خريطة لدورة ديسمبر 2026 / يونيو 2027؛ لا تفترض تسجيلك في جلسة بعينها." : "A map for December 2026 / June 2027; it does not assume you are registered for a particular sitting."}</p>
      <ol className="mt-4 list-decimal space-y-2 ps-6">
        <li>{ar ? "ميّز بين دور مجلس المعايير، ومتطلبات المعايير، والإطار المفاهيمي." : "Distinguish the Board’s role, the requirements in the standards, and the Conceptual Framework."}</li>
        <li>{ar ? "راجع قائمة الوثائق المقررة ودليل الدراسة معًا. قابلية الاختبار لا تعني أن تاريخ النفاذ قد حلّ." : "Use the examinable documents and study guide together. Examinability does not mean the effective date has arrived."}</li>
        <li>{ar ? "ابدأ بالاعتراف والقياس في IAS 16، ثم طبّق شروط رسملة تكاليف الاقتراض في IAS 23." : "Start with recognition and measurement under IAS 16, then apply borrowing-cost capitalisation conditions in IAS 23."}</li>
      </ol>
      <h3 className="mt-5 font-bold">{ar ? "خريطة محاور المنهج" : "Syllabus map"}</h3>
      <ol className="mt-2 list-decimal space-y-2 ps-6">
        <li>{ar ? "المرجعية: دور IASB والإطار المفاهيمي وأخلاقيات المهنة." : "Authority: the IASB, Conceptual Framework and ethics."}</li>
        <li>{ar ? "العناصر: الإيراد، الأصول، المخزون، الأدوات المالية، الضرائب، المخصصات ومزايا العاملين." : "Elements: revenue, assets, inventories, financial instruments, taxes, provisions and employee benefits."}</li>
        <li>{ar ? "العرض والإفصاح: منها IFRS 18 والقطاعات وربحية السهم والأطراف ذات العلاقة." : "Presentation and disclosures: examples include IFRS 18, segments, earnings per share and related parties."}</li>
        <li>{ar ? "المجموعات: الأعمال والتجميع والزميلة والترتيبات المشتركة والإفصاح عنها." : "Groups: business combinations, consolidation, associates and joint arrangements, and related disclosures."}</li>
      </ol>
      <p className="mt-3">{ar ? "تتضمن قائمة هذه الدورة أيضًا معايير المنشآت الصغيرة والمتوسطة وIFRS S1 وS2. ارجع لدليل الدراسة لتحديد العمق؛ هذه خريطة لا قائمة حصرية." : "This cycle also lists the IFRS for SMEs standard and IFRS S1 and S2. Use the study guide for depth; this map is not an exhaustive list."}</p>
      <p className="mt-3">{ar ? "IAS تسمية لمعايير صدرت قبل اعتماد اسم IFRS؛ تُطبَّق معايير IAS السارية ضمن مجموعة IFRS Accounting Standards." : "IAS labels standards issued before the IFRS designation; IAS standards still in force sit within IFRS Accounting Standards."}</p>
      <p className="mt-3">{ar ? "صيغة DipIFR المنشورة لدى ACCA: اختبار حاسوبي 3 ساعات و15 دقيقة، أربعة أسئلة × 25 درجة، والنجاح من 50%. راجع دليل دورتك وقائمة الوثائق عند التحضير لها." : "ACCA’s published DipIFR format: a computer-based examination of 3 hours 15 minutes, four questions worth 25 marks each, and a 50% pass mark. Confirm your session’s syllabus and documents as you prepare."} <a href={courseDetails} className={link}>{ar ? "تفاصيل الامتحان لدى ACCA" : "ACCA exam format"}</a></p>
      <ul className="mt-4 flex flex-wrap gap-x-5">
        <li><a href={examDocs} className={link}>{ar ? "قائمة ACCA للوثائق المقررة" : "ACCA examinable documents"}</a></li>
        <li><a href={syllabus} className={link}>{ar ? "منهج ACCA ودليل الدراسة" : "ACCA syllabus and study guide"}</a></li>
        <li><Link to="/library/standards/$standardSlug" params={{ standardSlug: "ias-16" }} className={link}>IAS 16</Link></li>
        <li><Link to="/library/standards/$standardSlug" params={{ standardSlug: "ias-23" }} className={link}>IAS 23</Link></li>
      </ul>
    </section>
  );
}

export const dipIfrGlossaries = {
  "IAS 16": {
    href: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
    terms: [
      ["ppe","العقارات والآلات والمعدات","Property, plant and equipment (PPE)","6","بنود ملموسة تُحتفظ بها لأغراض التشغيل أو التأجير للغير أو الإدارة ويُتوقع استخدامها لأكثر من فترة.","Tangible items held for operations, rental to others or administration and expected to be used for more than one period."],
      ["tangible-assets","أصول ملموسة","Tangible assets","6","أصول لها شكل مادي؛ لا يكفي وجود الشكل المادي وحده لتصنيفها ضمن هذا المعيار.","Assets with physical form; physical form alone does not make them PPE."],
      ["held-for-use","محتفظ بها للاستخدام","Held for use","6","تُستخدم للإنتاج أو توريد السلع أو الخدمات أو التأجير للغير أو الإدارة.","Used in production, supply of goods or services, rental to others, or administration."],
      ["economic-benefits","منافع اقتصادية مستقبلية","Future economic benefits","7(a)","يشترط للاعتراف احتمال تدفق المنافع الاقتصادية المرتبطة بالبند إلى المنشأة.","Recognition requires that associated economic benefits probably flow to the entity."],
      ["initial-recognition","الاعتراف الأولي","Initial recognition","7، 15","إذا كان تدفق المنافع مرجحًا وكانت التكلفة قابلة للقياس بموثوقية، يُعترف بالبند ويُقاس أولًا بالتكلفة.","Recognise the item if benefits are probable and cost is measurable reliably; measure it initially at cost."],
      ["reliable-measurement","قياس التكلفة بموثوقية","Reliable cost measurement","7(b)","يجب أن يكون قياس تكلفة البند ممكنًا بموثوقية؛ وهو شرط مستقل عن احتمال المنافع.","Cost must be measurable reliably, separately from the benefits criterion."],
      ["depreciation","الإهلاك","Depreciation","6، 50","توزيع المبلغ القابل للإهلاك بصورة منتظمة على العمر النافع.","Systematic allocation of the depreciable amount over the useful life."],
      ["useful-life","العمر النافع","Useful life","6، 56–57","مدة إتاحة الأصل لاستخدام المنشأة أو عدد وحدات الإنتاج أو ما يماثلها المتوقع الحصول عليها منه.","The period the asset is expected to be available for use, or the expected output or similar units."],
      ["accumulated-depreciation","مجمع الإهلاك","Accumulated depreciation","30، 73(d)","إجمالي الإهلاك المثبت على الأصل حتى التاريخ المعني، ويدخل في تسوية القيمة الدفترية.","Total depreciation recognised on the asset to date, used in arriving at its carrying amount."],
      ["cost-model","نموذج التكلفة","Cost model","30","التكلفة بعد طرح مجمع الإهلاك ومجمع خسائر الاضمحلال.","Cost less accumulated depreciation and accumulated impairment losses."],
      ["revaluation-model","نموذج إعادة التقييم","Revaluation model","31، 36","إذا أمكن قياس القيمة العادلة بموثوقية، يُعرض الأصل بقيمته العادلة بتاريخ إعادة التقييم ناقصًا ما تراكم لاحقًا من إهلاك واضمحلال. يُعاد تقييم كامل الفئة وبانتظام كافٍ لتفادي فرق جوهري عن القيمة العادلة في نهاية فترة التقرير.","If fair value can be measured reliably, carry the asset at fair value on the revaluation date less subsequent accumulated depreciation and impairment. Revalue the entire class sufficiently regularly to avoid a material gap from fair value at the reporting date."],
      ["fair-value","القيمة العادلة","Fair value","6؛ IFRS 13:9","السعر المتوقع من بيع أصل في معاملة منتظمة بين مشاركين في السوق في تاريخ القياس.","The price obtainable from selling an asset in an orderly transaction between market participants at the measurement date."],
      ["oci","الدخل الشامل الآخر","Other comprehensive income (OCI)","39–40","تظهر فيه زيادة إعادة التقييم عادةً، إلا بقدر عكس انخفاض سبق إثباته في الربح أو الخسارة للأصل نفسه.","A revaluation increase normally goes to OCI, except to the extent it reverses a decrease previously in profit or loss for that asset."],
      ["major-inspection","فحص رئيسي","Major inspection","14","تُرسمل تكلفة الفحص الدوري الرئيسي إذا تحققت شروط الاعتراف، وتُلغى القيمة الدفترية المتبقية للفحص السابق.","Capitalise a regular major inspection when recognition criteria are met; derecognise the carrying amount remaining from the prior inspection."],
      ["subsequent-costs","التكاليف اللاحقة","Subsequent costs","7، 12–14","الصيانة اليومية مصروف؛ قد تُرسمل الاستبدالات والفحوص المؤهلة إذا تحققت شروط الاعتراف.","Routine servicing is expensed; qualifying replacements and inspections may be capitalised if recognition criteria are met."],
      ["impairment","اضمحلال القيمة","Impairment","63؛ IAS 36:59–60","عند تجاوز القيمة الدفترية للمبلغ القابل للاسترداد تُثبت خسارة وفق IAS 36.","Apply IAS 36 to recognise a loss when carrying amount exceeds recoverable amount."],
      ["carrying-amount", "القيمة الدفترية", "Carrying amount", "6", "المبلغ المثبت للأصل بعد طرح مجمع الإهلاك ومجمع خسائر الاضمحلال.", "The recognised asset amount after accumulated depreciation and accumulated impairment losses."],
      ["directly-attributable-ppe", "تكاليف يُمكن إسنادها مباشرةً", "Directly attributable costs", "16(b)–17", "تكاليف مباشرة لجعل الأصل في الموقع والحالة اللازمين لتشغيله على النحو الذي تقصده الإدارة.", "Costs directly attributable to bringing the asset to the location and condition necessary for it to operate as management intends."],
      ["residual-value", "القيمة المتبقية", "Residual value", "6", "صافي مبلغ الاستبعاد المقدر حاليًا كما لو بلغ الأصل العمر والحالة المتوقعين في نهاية عمره النافع.", "The net disposal amount currently estimated as if the asset were already of the age and condition expected at the end of its useful life."],
      ["available-for-use", "متاح للاستخدام", "Available for use", "55", "وجود الأصل في الموقع والحالة اللازمين ليعمل بالطريقة المقصودة من الإدارة.", "The asset is in the location and condition needed to operate as management intends."],
      ["derecognition", "إلغاء الاعتراف", "Derecognition", "67", "إخراج الأصل عند استبعاده أو عند عدم توقع منافع اقتصادية مستقبلية من استخدامه أو استبعاده.", "Removing the asset on disposal or when no future economic benefits are expected from its use or disposal."],
      ["revaluation-surplus", "فائض إعادة التقييم", "Revaluation surplus", "39–41", "رصيد في حقوق الملكية؛ يُعترف بزيادة إعادة التقييم في الربح أو الخسارة بقدر ما تعكس انخفاضًا سابقًا للأصل نفسه أُثبت هناك.", "An equity balance; an increase goes to profit or loss to the extent it reverses a previously recognised decrease there for the same asset."],
    ],
  },
  "IAS 23": {
    href: "https://www.ifrs.org/issued-standards/list-of-standards/ias-23-borrowing-costs/",
    terms: [
      ["borrowing-costs","تكاليف الاقتراض","Borrowing costs","5–6","فوائد وتكاليف أخرى تتحملها المنشأة بسبب اقتراض الأموال.","Interest and other costs an entity incurs in connection with borrowing funds."],
      ["finance-charges","تكاليف التمويل","Finance charges","5–6","تسمية أوسع قد تظهر في التقارير. يُختبر انطباق تعريف تكاليف الاقتراض على كل بند، ولا تُعامل التسميتان دائمًا كمترادفتين.","A broader reporting label; test each item against the borrowing-cost definition rather than treating the labels as interchangeable."],
      ["interest-expense","مصروف الفائدة","Interest expense","6(a)، 8","الفائدة المحتسبة بطريقة الفائدة الفعلية قد تدخل ضمن تكاليف الاقتراض؛ ما لا يتأهل للرسملة يُحمل على الفترة.","Effective-interest expense may be a borrowing cost; amounts not eligible for capitalisation are expensed."],
      ["substantial-period","فترة زمنية جوهرية","Substantial period of time","5، 7","الفترة التي يلزمها الأصل ليتهيأ للاستخدام أو البيع؛ لا يفرض تعريف IAS 23 حدًا ثابتًا بالأشهر.","The time the asset necessarily needs to be ready for use or sale; IAS 23 sets no fixed month threshold."],
      ["commencement","بدء الرسملة","Commencement of capitalisation","17","تبدأ عند اجتماع الإنفاق على الأصل وتحمّل تكاليف الاقتراض والقيام بأنشطة الإعداد اللازمة.","Starts when asset expenditure, borrowing costs and necessary preparation activities are all present."],
      ["suspension","تعليق الرسملة","Suspension of capitalisation","20–21","يُعلق التحميل أثناء التوقف الممتد عن التطوير النشط، لا لمجرد تأخير مؤقت ملازم للإعداد أو استمرار عمل فني أو إداري جوهري.","Suspend during extended interruption of active development, not merely during a necessary temporary delay or substantial ongoing technical or administrative work."],
      ["cessation","إيقاف الرسملة","Cessation of capitalisation","22–25","تتوقف عندما تكتمل جوهريًا الأنشطة اللازمة للإعداد، مع تقييم الأجزاء القابلة للاستخدام بصورة مستقلة.","Stop when substantially all necessary preparation activities are complete; assess independently usable parts separately."],
      ["ready-use-sale","جاهز للاستخدام أو البيع","Ready for use or sale","22–23","الجاهزية تُقيَّم بحسب اكتمال أنشطة الإعداد جوهريًا؛ لا تؤخرها عادةً أعمال إدارية روتينية أو تعديلات طفيفة.","Readiness reflects substantial completion of preparation; routine administration or minor modifications normally do not delay it."],
      ["profit-or-loss","مصروف في الربح أو الخسارة","Expense in profit or loss","8","تُثبت تكاليف الاقتراض التي لا تُنسب مباشرةً إلى أصل مؤهل كمصروف في فترة تحملها.","Borrowing costs not directly attributable to a qualifying asset are expensed when incurred."],
      ["effective-interest","طريقة الفائدة الفعلية","Effective interest method","6(a)؛ IFRS 9: الملحق A","توزع إيراد أو مصروف الفائدة وفق معدل الفائدة الفعلية عند استخدام التكلفة المطفأة؛ لا تعني أن الفائدة كلها تُرسمل.","Allocates interest income or expense using the effective interest rate under amortised cost; it does not make all interest capitalisable."],
      ["temporary-investment-income","دخل الاستثمار المؤقت","Temporary investment income","12–13","في الاقتراض المخصص، يُخصم دخل الاستثمار المؤقت لهذه الأموال عند تحديد تكلفة الاقتراض المؤهلة.","For specific borrowing, deduct income from temporarily investing those funds in calculating eligible borrowing costs."],
      ["active-development","التطوير النشط","Active development","19–21","قد تشمل أنشطة الإعداد أعمالًا فنية وإدارية قبل الإنشاء المادي؛ لا يكفي مجرد الاحتفاظ بالأصل دون نشاط يغيّر حالته.","Preparation can include technical and administrative work before physical construction; merely holding an asset without activity changing its condition is not enough."],
      ["borrowing-cost-disclosures","إفصاحات تكاليف الاقتراض","Borrowing cost disclosures","26","تُفصح المنشأة عن مبلغ تكاليف الاقتراض المُرسملة خلال الفترة ومعدل الرسملة المستخدم لتحديد المبلغ المؤهل.","Disclose the borrowing costs capitalised during the period and the capitalisation rate used to determine the eligible amount."],
      ["qualifying-asset", "أصل مؤهل", "Qualifying asset", "5", "أصل يتطلب بالضرورة فترة زمنية جوهرية ليصبح جاهزًا للاستخدام المقصود أو البيع.", "An asset that necessarily takes a substantial period to become ready for its intended use or sale."],
      ["directly-attributable", "تكاليف يمكن إسنادها مباشرةً", "Directly attributable costs", "10", "في IAS 23، تكاليف اقتراض كان يمكن تجنبها لولا الإنفاق على الأصل المؤهل.", "Under IAS 23, borrowing costs that would have been avoided without expenditure on the qualifying asset."],
      ["specific-borrowing", "اقتراض مخصص", "Specific borrowing", "12–13", "اقتراض للحصول على أصل مؤهل بعينه؛ يُخصم دخل الاستثمار المؤقت لهذه الأموال عند تحديد تكلفة الاقتراض المؤهلة للرسملة.", "Borrowing to obtain a particular qualifying asset; temporary investment income on those funds is deducted in determining borrowing costs eligible for capitalisation."],
      ["general-borrowing","اقتراض عام","General borrowings","14","اقتراض غير مخصص للحصول على أصل مؤهل بعينه. يُستبعد من مجموعة احتساب المعدل الاقتراض المخصص لأصل مؤهل إلى أن تكتمل جوهريًا أنشطة إعداده للاستخدام المقصود أو البيع.","Borrowing not obtained specifically for a particular qualifying asset. Exclude borrowings made specifically for a qualifying asset from the rate calculation until substantially all activities to prepare that asset for intended use or sale are complete."],
      ["capitalisation", "رسملة تكاليف الاقتراض", "Capitalisation of borrowing costs", "8", "تضاف تكاليف الاقتراض المنسوبة مباشرة إلى أصل مؤهل إلى تكلفته، وتُحمّل التكاليف الأخرى على مصروف الفترة.", "Add borrowing costs directly attributable to a qualifying asset to its cost; expense other borrowing costs in the period."],
      ["capitalisation-rate","معدل الرسملة","Capitalisation rate","14","متوسط مرجّح لتكاليف الاقتراض المنطبقة على الاقتراض العام المؤهل القائم خلال الفترة. يُطبّق على نفقات الأصل المؤهل، ولا يتجاوز المبلغ المُرسمل تكاليف الاقتراض المتحمَّلة خلال الفترة.","The weighted average of borrowing costs applicable to eligible general borrowings outstanding during the period. Apply it to qualifying asset expenditures; the amount capitalised cannot exceed borrowing costs incurred during the period."],
    ],
  },
  "IFRS 15": {
    href: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/",
    terms: [
      ["ifrs15-contract","عقد مع عميل","Contract with a customer","9","اتفاق يخلق حقوقًا والتزامات قابلة للإنفاذ، ويجب استيفاء شروط الاعتراف بالعقد.","Agreement creating enforceable rights and obligations that meets the contract recognition criteria."],
      ["ifrs15-performance-obligation","التزام أداء","Performance obligation","22–23","وعد بنقل سلعة أو خدمة متميزة أو سلسلة من سلع أو خدمات متميزة تستوفي الشروط.","Promise to transfer a distinct good/service or a qualifying series of distinct goods/services."],
      ["ifrs15-distinct","متميزة","Distinct","27–30","يمكن للعميل الانتفاع بها منفردة أو مع موارد متاحة، ويكون الوعد منفصلًا في سياق العقد.","Customer can benefit alone or with available resources and the promise is separately identifiable in context."],
      ["ifrs15-transaction-price","سعر المعاملة","Transaction price","47","المقابل المتوقع الاستحقاق لقاء النقل، مستبعدًا المبالغ المحصلة لحساب أطراف أخرى.","Consideration expected in exchange for transfer, excluding amounts collected for third parties."],
      ["ifrs15-variable-consideration","المقابل المتغير","Variable consideration","50–54","مقابل يتغير حسب نتائج مثل خصومات أو غرامات أو مكافآت.","Consideration varying with outcomes such as discounts, penalties or bonuses."],
      ["ifrs15-reversal-constraint","قيد الانعكاس الجوهري","Significant reversal constraint","56–59","لا يدخل من المقابل المتغير إلا المقدار الذي ترجح بدرجة عالية عدم انعكاس إيراده جوهريًا عند حسم عدم التأكد.","Include variable consideration only to the extent a significant cumulative revenue reversal is highly probable not to occur on resolution."],
      ["ifrs15-standalone-price","سعر البيع المستقل","Stand-alone selling price","73–79","السعر الذي تباع به سلعة أو خدمة مستقلة للعميل؛ أساس التخصيص النسبي غالبًا.","Price at which a good/service is sold separately to a customer; normally the relative allocation basis."],
      ["ifrs15-contract-asset","أصل العقد","Contract asset","107","حق في مقابل أداء منقول مشروط بأمر غير مجرد مرور الزمن.","Right to consideration for transferred performance conditional on something other than passage of time."],
      ["ifrs15-contract-liability","التزام العقد","Contract liability","106","التزام نقل سلعة أو خدمة بعد قبض مقابلها أو استحقاقه قبل النقل.","Obligation to transfer goods/services after receiving or becoming due consideration before transfer."],
      ["ifrs15-principal-agent","الأصيل والوكيل","Principal and agent","B34–B38","الأصيل يسيطر على المحدد قبل التحويل ويثبت الإجمالي؛ الوكيل يرتب تقديمه ويثبت أجره.","Principal controls the specified item before transfer and recognises gross; agent arranges provision and recognises its fee."],
      ["ifrs15-contract-cost","تكلفة عقد مرسملة","Capitalised contract cost","91–104","تكلفة الحصول الإضافية القابلة للاسترداد أو تكلفة الوفاء التي تستوفي الشروط؛ ليست أصل العقد.","Recoverable incremental obtaining cost or qualifying fulfilment cost; not a contract asset."],
      ["ifrs15-significant-financing","مكوّن التمويل الجوهري","Significant financing component","60–65","منفعة تمويل جوهرية من توقيت الدفع؛ يقاس الإيراد بالسعر النقدي ويُفصل أثر التمويل.","Significant financing benefit arising from payment timing; measure revenue at cash price and separate financing effects."],
    ],
  },
  "IFRS 16": {
    href: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/",
    terms: [
      ["ifrs16-identified-asset","أصل محدد","Identified asset","B13–B19","أصل محدد صراحة أو ضمنًا ولا يملك المورد حق استبدال جوهريًا طوال فترة استخدامه.","Explicitly or implicitly specified asset without substantive supplier substitution rights throughout use."],
      ["ifrs16-lease-control","السيطرة على الاستخدام","Control of use","9, B21–B30","حق الحصول على معظم منافع الاستخدام وتوجيه كيفية وغرض الاستخدام.","Right to substantially all economic benefits and to direct how and for what purpose asset is used."],
      ["ifrs16-rou-asset","أصل حق الاستخدام","Right-of-use asset","22–24","أصل يمثل حق المستأجر في استخدام الأصل الأساسي طوال مدة الإيجار.","Asset representing the lessee's right to use the underlying asset over the lease term."],
      ["ifrs16-lease-liability","التزام الإيجار","Lease liability","26–28","القيمة الحالية للدفعات المؤهلة غير المسددة عند بدء الإيجار.","Present value of qualifying unpaid lease payments at commencement."],
      ["ifrs16-commencement","تاريخ بدء الإيجار","Commencement date","Appendix A","التاريخ الذي يجعل المؤجر فيه الأصل متاحًا لاستخدام المستأجر.","Date the lessor makes the underlying asset available for the lessee to use."],
      ["ifrs16-implicit-rate","المعدل الضمني","Interest rate implicit in lease","26, Appendix A","المعدل الذي يساوي القيمة الحالية للدفعات والقيمة المتبقية غير المضمونة بالقيمة العادلة وتكاليف المؤجر المباشرة الأولية.","Rate equating PV of lease payments and unguaranteed residual value to fair value plus lessor initial direct costs."],
      ["ifrs16-ibr","معدل الاقتراض الإضافي","Incremental borrowing rate","26, Appendix A","معدل اقتراض المستأجر لمدّة وضمان مشابهين للحصول على أصل بقيمة مماثلة للأصل حق الاستخدام في بيئة اقتصادية مشابهة.","Lessee borrowing rate for similar term and security to obtain an asset of value similar to the ROU asset in a similar economic environment."],
      ["ifrs16-short-term","إيجار قصير الأجل","Short-term lease","5–8, Appendix A","مدة لا تزيد عن 12 شهرًا عند البدء ولا يتضمن خيار شراء؛ يجوز انتخاب إعفاء الاعتراف.","Term of 12 months or less at commencement with no purchase option; a recognition exemption may be elected."],
      ["ifrs16-low-value","أصل منخفض القيمة","Low-value asset","5, B3–B8","تقييم انخفاض القيمة للأصل الأساسي عندما يكون جديدًا وفق خصائصه، لا قيمة العقد أو حجم المستأجر.","Assessment of underlying asset value when new, based on its characteristics, not lease price or lessee size."],
      ["ifrs16-modification","تعديل الإيجار","Lease modification","44–46","تغير نطاق أو مقابل الإيجار لم يكن جزءًا من شروطه الأصلية.","Change in lease scope or consideration not included in original terms."],
      ["ifrs16-finance-lease","إيجار تمويلي للمؤجر","Lessor finance lease","61–66","إيجار ينقل تقريبًا جميع مخاطر ومنافع ملكية الأصل؛ يصنف المؤجر حسب الجوهر.","Lease transferring substantially all ownership risks and rewards; lessor classifies by substance."],
      ["ifrs16-sale-leaseback","بيع وإعادة استئجار","Sale and leaseback","99–103","نقل أصل ثم استئجاره مجددًا؛ يختبر البيع وفق IFRS 15 أولًا.","Asset transfer followed by leaseback; first test whether sale qualifies under IFRS 15."],
    ],
  },
  "IFRS 3": { href: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-3-business-combinations/", terms: [["ifrs3-business","أعمال","Business","Appendix A, B7–B12D","مدخلات وعملية جوهرية قادرة على المساهمة في إنتاج مخرجات.","Inputs and a substantive process capable of contributing to outputs."],["ifrs3-concentration","اختبار التركز","Concentration test","B7A–B7B","اختبار اختياري لاستبعاد الأعمال عندما تتركز معظم القيمة العادلة الإجمالية في أصل واحد أو أصول متشابهة.","Optional screen excluding a business when substantially all gross fair value is concentrated in one asset or similar assets."],["ifrs3-acquisition-method","طريقة الاستحواذ","Acquisition method","4–5","تحديد المستحوذ والتاريخ ثم الاعتراف والقياس وحساب الشهرة أو مكسب الشراء.","Identify acquirer and date; recognise and measure items and calculate goodwill or bargain gain."],["ifrs3-acquirer","المستحوذ","Acquirer","6–7","المنشأة التي تحصل على السيطرة على الأعمال.","Entity obtaining control of the business."],["ifrs3-acquisition-date","تاريخ الاستحواذ","Acquisition date","8–9","تاريخ حصول المستحوذ على السيطرة، وقد يختلف عن تاريخ التسوية النقدية.","Date control is obtained, which may differ from cash settlement."],["ifrs3-consideration","المقابل المحول","Consideration transferred","37–40","القيمة العادلة في تاريخ الاستحواذ للأصول المحولة والالتزامات للبائع وحقوق الملكية المصدرة.","Acquisition-date fair value of assets transferred, obligations to sellers and equity issued."],["ifrs3-deferred","مقابل مؤجل","Deferred consideration","37؛ IFRS 9: 5.4.1","مبلغ ثابت مستحق لاحقًا يقاس بالقيمة العادلة ابتداء ثم يحل أثر الخصم وفق المعالجة اللاحقة المناسبة.","Fixed amount payable later measured initially at fair value with discount unwinding under the applicable subsequent accounting."],["ifrs3-contingent","مقابل محتمل","Contingent consideration","39–40, 58","مقابل مرتبط بأحداث مستقبلية؛ القياس اللاحق يتبع تصنيف الالتزام أو حقوق الملكية.","Consideration dependent on future events; subsequent measurement follows liability or equity classification."],["ifrs3-net-assets","صافي الأصول القابلة للتحديد","Identifiable net assets","10–18","الأصول القابلة للتحديد ناقص الالتزامات المعترف بها وفق قواعد الاستحواذ.","Identifiable assets less recognised liabilities under acquisition rules."],["ifrs3-nci","الحصة غير المسيطرة عند الاستحواذ","Acquisition NCI","19","لحقوق الملكية الحالية المؤهلة: خيار القيمة العادلة أو النسبة من صافي الأصول لكل عملية.","For qualifying present ownership interests: fair value or proportionate net assets, chosen per combination."],["ifrs3-goodwill","الشهرة","Goodwill","32؛ IAS 36: 80–90","المتبقي بعد مقارنة المقابل وNCI وأي حصة سابقة بصافي الأصول القابلة للتحديد؛ يخضع لاختبار الاضمحلال.","Residual after comparing consideration, NCI and any previously held interest with identifiable net assets; subject to impairment testing."],["ifrs3-measurement","فترة القياس","Measurement period","45–50","فترة لا تتجاوز سنة من الاستحواذ لاستكمال معلومات عن ظروف كانت قائمة في تاريخ الاستحواذ.","Period not exceeding one year to complete information about conditions existing at acquisition."]] },
  "IFRS 10": { href: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/", terms: [["ifrs10-control","السيطرة","Control","7","سلطة على المستثمر فيه، تعرض أو حقوق لعوائد متغيرة، وقدرة على استخدام السلطة للتأثير على العوائد.","Power over investee, exposure or rights to variable returns, and ability to use power to affect returns."],["ifrs10-power","السلطة","Power","10–14","حقوق حالية تمنح القدرة على توجيه الأنشطة ذات الصلة.","Current rights giving ability to direct relevant activities."],["ifrs10-substantive","حقوق جوهرية","Substantive rights","B22–B25","حقوق يمكن لصاحبها ممارستها عمليًا عند الحاجة لاتخاذ قرارات الأنشطة ذات الصلة.","Rights their holder has practical ability to exercise when relevant-activity decisions are needed."],["ifrs10-returns","عوائد متغيرة","Variable returns","15–16, B55–B57","عوائد تتغير بحسب أداء المستثمر فيه، وقد تكون موجبة أو سالبة.","Returns varying with investee performance, potentially positive or negative."],["ifrs10-subsidiary","شركة تابعة","Subsidiary","Appendix A","منشأة تسيطر عليها منشأة أخرى.","Entity controlled by another entity."],["ifrs10-nci","حقوق غير المسيطرين","Non-controlling interest","22, B94","حقوق ملكية التابعة غير المنسوبة مباشرة أو غير مباشرة إلى الأم.","Subsidiary equity not attributable directly or indirectly to parent."],["ifrs10-post-acquisition","نتائج ما بعد الاستحواذ","Post-acquisition results","20, B88","نتائج من تاريخ السيطرة؛ تنسب للأم وNCI بعد التسويات الملائمة.","Results from control date, allocated to parent and NCI after appropriate adjustments."],["ifrs10-elimination","استبعاد داخل المجموعة","Intragroup elimination","B86(c)","إلغاء الأرصدة والمعاملات الداخلية عند عرض المجموعة ككيان اقتصادي واحد.","Removing internal balances and transactions when presenting group as one economic entity."],["ifrs10-urp","ربح غير محقق","Unrealised profit","B86(c)","ربح داخلي مضمن في أصل لم يتحقق للمجموعة تجاه طرف خارجي.","Internal profit embedded in an asset not yet realised by the group with an external party."],["ifrs10-upstream","بيع صاعد","Upstream sale","B86(c), B94","بيع من التابعة إلى الأم؛ يؤثر تعديل ربح التابعة على توزيع NCI.","Sale by subsidiary to parent; adjustment of subsidiary profit affects NCI attribution."],["ifrs10-downstream","بيع هابط","Downstream sale","B86(c), B94","بيع من الأم إلى التابعة؛ تعديل ربح الأم يخص ملاك الأم.","Sale by parent to subsidiary; adjustment of parent profit belongs to parent owners."],["ifrs10-loss-control","فقد السيطرة","Loss of control","25, B97–B99","إلغاء الاعتراف بصافي أصول التابعة وNCI وقياس أي حصة باقية وإثبات نتيجة التخلص وفق المعيار.","Derecognise subsidiary net assets and NCI, measure any retained interest and recognise disposal outcome under the standard."]] },
} as const;

const reviewNotes = {
  "IAS 16": {
    rule: { ar: "راجع العمر النافع والقيمة المتبقية على الأقل عند نهاية كل سنة مالية. عالج التغيير في التقدير وفق IAS 8.", en: "Review useful life and residual value at least at each financial year-end. Apply IAS 8 to a change in estimate.", paragraph: "51" },
    trap: { ar: "توقف استخدام الأصل مؤقتًا لا يوقف الإهلاك لمجرد الخمول؛ قد يكون المصروف صفرًا عند عدم الإنتاج إذا كانت الطريقة تعتمد على الاستخدام.", en: "Idleness alone does not stop depreciation. A usage-based method can yield zero depreciation while there is no production.", paragraph: "55" },
    question: { ar: "هل أُعيد حساب مصروف سنوات سابقة إذا تغيّر تقدير العمر النافع؟", en: "Do I restate past depreciation when the useful life estimate changes?" },
    answer: { ar: "لا؛ يُعالج تغيير التقدير بأثر مستقبلي وفق IAS 8، لا كتصحيح خطأ سابق ما لم يكن هناك خطأ مستقل.", en: "No. Apply an estimate change prospectively under IAS 8; that is not a prior-period error correction unless there is a separate error.", paragraph: "51" },
  },
  "IAS 23": {
    rule: { ar: "إذا أمكن استخدام كل جزء عند اكتماله بينما يستمر العمل في الأجزاء الأخرى، أوقف الرسملة للجزء الذي اكتملت أنشطة إعداده اللازمة جوهريًا.", en: "If each completed part can be used while work continues on other parts, cease capitalising on the part for which substantially all preparation activities are complete.", paragraph: "24–25" },
    trap: { ar: "التوقف المطوّل عن التطوير النشط يستلزم التعليق، لكن الأعمال الفنية والإدارية الجوهرية أو التأخير المؤقت الملازم للإعداد ليست سببًا للتعليق.", en: "Suspend during an extended interruption of active development, but not merely during substantial technical or administrative work, or a temporary delay that is a necessary part of preparation.", paragraph: "20–21" },
    question: { ar: "هل أُبقي رسملة تكاليف التمويل على مبنى مكتمل وقابل للاستخدام وحده لأن بقية المباني لم تكتمل؟", en: "Do I keep capitalising on a finished, independently usable building just because other buildings are unfinished?" },
    answer: { ar: "لا، إذا اكتملت جوهريًا أنشطة إعداده، يُنظر لكل جزء مستقل على حدة.", en: "No. Once substantially all its preparation activities are complete, assess that independently usable part separately.", paragraph: "24–25" },
  },
} as const;

export function DipIfrGlossary({ lang, code }: { lang: Lang; code: string }) {
  if (code !== "IAS 16" && code !== "IAS 23") return null;
  const ar = lang === "ar";
  const { href, terms } = dipIfrGlossaries[code];
  const notes = reviewNotes[code];
  return (
    <section id="dipifr-glossary" lang={lang} dir={ar ? "rtl" : "ltr"} aria-labelledby="dipifr-glossary-title" className={panel}>
      <h2 id="dipifr-glossary-title" className="text-xl font-bold">{ar ? "فهرس المصطلحات" : "Terminology Index"}</h2>
      <p className="mt-1">{ar ? "تعريفات دراسية موجزة؛ يُرجع إلى المعايير للنص المعتمد." : "Concise study definitions; consult the standards for authoritative wording."}</p>
      <dl className="mt-4 grid min-w-0 gap-3 sm:grid-cols-2">
        {terms.map(([id, arabic, english, paragraph, arText, enText]) => (
          <div key={id} id={`dipifr-term-${id}`} className="min-w-0 rounded-xl border border-[#A88765]/40 p-3 [overflow-wrap:anywhere]">
            <dt className="font-bold"><bdi lang={lang}>{ar ? arabic : english}</bdi>{" · "}<bdi lang={ar ? "en" : "ar"}>{ar ? english : arabic}</bdi></dt>
            <dd className="mt-2">{ar ? arText : enText}</dd>
            <dd><a href={href} className={link}><bdi>{code} ¶ {paragraph}</bdi></a></dd>
          </div>
        ))}
      </dl>
      <h3 className="mt-5 font-bold">{ar ? "ورقة ملخص ونقطة التباس" : "Quick sheet and common pitfall"}</h3>
      <ul className="mt-2 list-disc space-y-2 ps-6">
        <li>{notes.rule[lang]} <a href={href} className={link}><bdi>{code} ¶ {notes.rule.paragraph}</bdi></a></li>
        <li>{notes.trap[lang]} <a href={href} className={link}><bdi>{code} ¶ {notes.trap.paragraph}</bdi></a></li>
      </ul>
      <details className="mt-4 rounded-xl border border-[#A88765]/40 p-3">
        <summary className="min-h-11 cursor-pointer rounded font-semibold focus-visible:outline focus-visible:outline-2">
          {ar ? "بطاقة استذكار: " : "Recall card: "}{notes.question[lang]}
        </summary>
        <p className="mt-2">{notes.answer[lang]} <a href={href} className={link}><bdi>{code} ¶ {notes.answer.paragraph}</bdi></a></p>
      </details>
    </section>
  );
}
