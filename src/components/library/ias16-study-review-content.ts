export type ReviewLanguage = "ar" | "en";
const b = (ar: string, en: string) => ({ ar, en });

export const reviewLabels = {
  title: b("مراجعة IAS 16 قبل الامتحان", "IAS 16 exam-day review"),
  intro: b("حدّد المعيار أولًا، ثم استدعِ القاعدة من الذاكرة واختبرها على مسألة قصيرة.", "Identify the standard first, then retrieve the rule and test it on a short case."),
  definitions: b("تعريفات بخطاف امتحاني", "Definitions with exam cues"),
  applicable: b("أي معيار ينطبق؟", "Which standard applies?"),
  exceptions: b("حالات خاصة", "Special situations"),
  errors: b("أخطاء عملية: افحص ملف الأصل", "Practical mistakes: inspect the asset file"),
  cheat: b("ورقة واحدة للمراجعة والطباعة", "One-page printable cheat sheet"),
  print: b("اطبع ورقة IAS 16 فقط", "Print only the IAS 16 sheet"),
  quick: b("استدعاء سريع: 10 أسئلة وحسابان", "Quick recall: 10 questions and two calculations"),
  answer: b("اكشف الإجابة والتعليل", "Reveal answer and reasoning"),
  question: b("سؤال", "Question"),
  calculation: b("حساب", "Calculation"),
  term: b("المصطلح", "Term"),
  meaning: b("المعنى", "Meaning"),
  cue: b("خطاف الامتحان", "Exam cue"),
  fact: b("الواقعة", "Fact pattern"),
  standard: b("المعيار", "Standard"),
  reason: b("سبب الاختيار", "Why it applies"),
  sources: b("مراجع IFRS الرسمية", "Official IFRS sources"),
};

export const definitions = [
  [b("العقارات والآلات والمعدات", "Property, plant and equipment"), b("أصول ملموسة تُحتفظ بها للإنتاج أو التوريد أو التأجير أو الإدارة، ويُتوقع استخدامها أكثر من فترة.", "Tangible assets held for production, supply, rental or administration and expected to be used for more than one period."), b("اسأل: لماذا تحتفظ المنشأة بالأصل؟ وكم فترة ستستخدمه؟", "Ask what the entity holds it for and over how many periods."), "IAS 16:6"],
  [b("القيمة الدفترية", "Carrying amount"), b("الرصيد المثبت بعد طرح مجمع الإهلاك ومجمع خسائر الاضمحلال.", "The amount recognised after accumulated depreciation and accumulated impairment losses."), b("أحدّث الرصيد إلى تاريخ الحدث قبل حساب مكسب البيع أو الاختبار.", "Update the balance to the event date before a disposal or impairment calculation."), "IAS 16:6"],
  [b("القيمة المتبقية", "Residual value"), b("صافي ما يُتوقع الحصول عليه حاليًا عند البيع، بافتراض أن الأصل بلغ بالفعل العمر والحالة المتوقعين بنهاية عمره النافع.", "The net amount currently obtainable on disposal, assuming the asset is already at its expected end-of-use age and condition."), b("اطرحها لتحديد المبلغ القابل للإهلاك؛ لا تخصمها مباشرة عند عرض القيمة الدفترية.", "Deduct it in the depreciable amount, not directly in the balance-sheet carrying amount."), "IAS 16:6, 53"],
  [b("العمر النافع", "Useful life"), b("مدة الإتاحة المتوقعة للمنشأة أو عدد الوحدات المتوقع الحصول عليها منها.", "The expected period of availability to the entity or the output it expects to obtain."), b("العمر الخاص بالمنشأة قد يكون أقصر من العمر الاقتصادي.", "Entity-specific usefulness may be shorter than economic life."), "IAS 16:6, 57"],
  [b("المبلغ القابل للاسترداد", "Recoverable amount"), b("الأكبر من القيمة العادلة ناقص تكاليف الاستبعاد والقيمة الاستخدامية.", "The higher of fair value less costs of disposal and value in use."), b("«الأكبر» لتحديد حد الاسترداد، لا المتوسط ولا الأصغر.", "Use the higher measure, not an average or the lower measure."), "IAS 36:6, 18"],
  [b("فئة الأصول", "Class of assets"), b("تجميع أصول متشابهة في طبيعتها واستخدامها في عمليات المنشأة.", "A grouping of assets with similar nature and use in the entity's operations."), b("إذا أعدت تقييم أصل، لا تنتقِ الرابحين فقط داخل الفئة.", "Revaluation does not allow picking only winners within the class."), "IAS 16:36–37"],
] as const;

export const scope = [
  [b("رافعة تملكها المنشأة لتشغيل المخزن", "An owned crane used in the warehouse"), "IAS 16", b("غرض تشغيلي لأكثر من فترة.", "Held for operational use over more than one period."), "IAS 16:6–7"],
  [b("شقق يبنيها مطوّر لبيعها في نشاطه المعتاد", "Apartments a developer builds for ordinary-course sale"), "IAS 2", b("مخزون للبيع، لا عقار تشغيلي.", "Inventory held for sale, not operating property."), "IAS 2:6–8"],
  [b("مبنى مملوك بالكامل لتأجيره للغير أو لزيادة القيمة، ولا يشغله المالك", "A wholly owned building held for rent or appreciation, not owner-occupied"), "IAS 40", b("الغرض استثماري؛ لا تستنتج IAS 16 لمجرد أن الأصل مبنى.", "Investment purpose; physical form alone does not determine the standard."), "IAS 40:5, 8–9"],
  [b("المستأجر يسيطر على استخدام آلة محددة بموجب عقد إيجار عادي", "Lessee controls use of an identified machine under an ordinary lease"), "IFRS 16", b("أثبت حق الاستخدام والتزام الإيجار، مع مراعاة الإعفاءات؛ قد تُستخدم قواعد IAS 16 للإهلاك.", "Recognise a right-of-use asset and lease liability, subject to exemptions; IAS 16 depreciation rules may apply."), "IFRS 16:5, 9, 22, 31–32"],
  [b("شجرة مثمرة تستوفي تعريف النبات المثمر، ومحصولها قبل الحصاد", "A plant meeting the bearer-plant definition, and its produce before harvest"), "IAS 16 + IAS 41", b("النبات المثمر IAS 16، والمحصول النامي عليه IAS 41.", "Bearer plant: IAS 16; produce growing on it: IAS 41."), "IAS 16:3(b), 6; IAS 41:1–2"],
  [b("آلة تشغيلية سابقة استوفت الآن كل شروط التصنيف كمحتفظ بها للبيع", "Former operating machine now meets all held-for-sale criteria"), "IFRS 5", b("قِسها قبل التصنيف حسب المعيار السابق، ثم طبّق IFRS 5 وأوقف الإهلاك.", "Measure under the previous standard immediately before classification, then apply IFRS 5 and stop depreciation."), "IFRS 5:6–8, 15, 18, 25"],
  [b("اشترت الشركة برنامجًا مستقلًا لا تحتاجه الآلة لتشغيلها", "A standalone program not integral to operating its host machine"), "IAS 38", b("البرنامج المستقل أصل غير ملموس إذا استوفى شروط الاعتراف؛ برنامج التشغيل الملازم للآلة جزء منها.", "Standalone software is intangible if recognition criteria are met; software integral to the machine forms part of it."), "IAS 38:4, 21"],
] as const;

export const specialCases = [
  [b("سداد مؤجل لشراء آلة", "Machine purchased on deferred terms"), b("إذا تجاوز الأجل شروط الائتمان المعتادة فأثبت الأصل بمكافئ السعر النقدي. الفرق فائدة على مدة الائتمان إلا إذا انطبقت رسملته وفق IAS 23.", "Beyond normal credit terms, recognise the cash-price equivalent. The difference is interest over the credit period unless IAS 23 permits capitalisation."), "IAS 16:23"],
  [b("مبادلة أصل بآخر", "Asset exchanged for another asset"), b("عادةً القيمة العادلة؛ إذا غاب الجوهر التجاري أو تعذر قياس القيمتين بشكل موثوق فالتكلفة بالقيمة الدفترية للأصل المتنازل عنه.", "Fair value is the starting point; if the exchange lacks commercial substance or neither value is reliably measurable, use the carrying amount of the asset given up."), "IAS 16:24–26"],
  [b("استعمال أرض المشروع موقفًا مؤقتًا", "Temporary use of the project site as a car park"), b("إن لم يكن النشاط لازمًا لتجهيز الأصل، فأثبت إيراداته وتكاليفه في الربح أو الخسارة بدل إدخالها في تكلفة الإنشاء.", "If the operation is not necessary to prepare the asset, recognise its income and expenses in profit or loss rather than in construction cost."), "IAS 16:21"],
  [b("شركة تؤجّر معدات ثم تبيعها بصورة اعتيادية", "Entity routinely rents out and then sells equipment"), b("إذا توقف تأجير الأصل وأصبح محتفظًا به للبيع ضمن النشاط المعتاد، يُنقل للمخزون بالقيمة الدفترية ويُعالج المقابل كإيراد وفق IFRS 15.", "When rental ceases and the item is held for sale in the ordinary course, transfer it to inventory at carrying amount and recognise proceeds as revenue under IFRS 15."), "IAS 16:68A"],
] as const;

export const practicalErrors = [
  [b("ملف الأصل فيه تاريخ الشراء فقط", "The file only shows the purchase date"), b("وثّق تاريخ الجاهزية بمحضر قبول أو اختبار؛ اربط بداية الإهلاك بالجاهزية لا بالفاتورة.", "Document readiness with a sign-off or test record; start depreciation from readiness, not invoice date."), "IAS 16:55"],
  [b("رصيد المجمع تجاوز المبلغ القابل للإهلاك", "Accumulated depreciation exceeds the depreciable amount"), b("تحقق من القيمة المتبقية والعمر، ومن عدم تكرار تشغيل دفعة الإهلاك.", "Check residual value, useful life, and whether the depreciation batch was run twice."), "IAS 16:50–54"],
  [b("سُجّل فحص رئيسي جديد وبقي القديم", "New major inspection recorded but the old one remains"), b("استبعد القيمة الدفترية للفحص السابق حتى لو لم يُحدّد كمكوّن منفصل في السجل الأول.", "Derecognise the remaining carrying amount of the previous inspection even if not separately identified initially."), "IAS 16:14"],
  [b("كشف الإفصاح لا يطابق دفتر الأستاذ", "Disclosure roll-forward does not match the ledger"), b("طابق رصيد أول وآخر الفترة لكل فئة، وفصّل الحركة إلى إضافات واستبعادات وإهلاك واضمحلال وتغيّرات أخرى.", "Tie opening and closing balances for each class and reconcile additions, disposals, depreciation, impairment and other movements."), "IAS 16:73(e)"],
] as const;

export const printRows = [
  [b("اعترف", "Recognise"), b("أصل ملموس لخدمة المنشأة أكثر من فترة؛ منافع محتملة وتكلفة تُقاس بموثوقية.", "Tangible item used for more than one period; probable benefits and reliable cost."), "IAS 16:6–7"],
  [b("كوّن التكلفة", "Build the cost"), b("صافي سعر الشراء + تكاليف مباشرة للجاهزية + التزام الإزالة الأولي المؤهل. التدريب والتشغيل العرضي خارجها.", "Net purchase price + direct readiness costs + eligible initial restoration obligation. Exclude training and incidental operations."), "IAS 16:16–21"],
  [b("ميّز مخرجات الاختبار", "Separate pre-use output"), b("إيراد البيع وتكلفة المخرجات وفق IAS 2 في الربح أو الخسارة؛ لا تُخصم المتحصلات من الأصل.", "Proceeds and IAS 2 output cost go to profit or loss; do not offset proceeds against PPE."), "IAS 16:20A"],
  [b("حدّد النموذج", "Choose the model"), b("التكلفة أو إعادة التقييم للفئة كاملة. الزيادة عادةً في الدخل الشامل الآخر والنقص عادةً في الربح أو الخسارة مع اختبار العكس للأصل نفسه.", "Cost or revaluation for the entire class. Increases normally go to OCI, decreases to profit or loss, subject to reversal rules for that asset."), "IAS 16:29–31, 36, 39–40"],
  [b("أهلك من الجاهزية", "Depreciate from readiness"), b("افصل الأجزاء المهمة. المبلغ الخطي للسنة = (التكلفة أو القيمة المعاد تقييمها − المتبقية) ÷ العمر النافع.", "Separate significant components. Annual straight-line charge = (cost or revalued amount − residual value) ÷ useful life."), "IAS 16:43, 50–56"],
  [b("اختبر الاضمحلال", "Test impairment"), b("عند وجود مؤشر، قارن الرصيد الدفتري بالمبلغ القابل للاسترداد. التعويض معاملة منفصلة عند استحقاق القبض.", "When indicated, compare carrying amount with recoverable amount. Recognise third-party compensation separately when receivable."), "IAS 16:63, 65; IAS 36:9, 18, 59"],
  [b("استبعد وأفصح", "Derecognise and disclose"), b("نتيجة الاستبعاد = صافي المقابل − القيمة الدفترية. طابق حركة أول وآخر الفترة وأفصح عن السياسة والإهلاك لكل فئة.", "Disposal result = net disposal proceeds − carrying amount. Reconcile opening to closing balances, and disclose measurement and depreciation by class."), "IAS 16:67–73"],
] as const;

export const recall = [
  [b("مولّد سلامة لا يزيد الإنتاج مباشرة. متى يمكن الاعتراف به؟", "A safety generator does not raise output directly. When can it be recognised?"), b("إذا أتاح منافع اقتصادية من أصول أخرى لم تكن ممكنة بدونه وتحقق شرط القياس الموثوق. افحص أيضًا الاضمحلال.", "When it enables benefits from other assets that would not be obtained without it and cost is reliably measurable. Consider impairment too."), "IAS 16:7, 11"],
  [b("أين تُسجل زيوت الصيانة والأجور الدورية؟", "Where do routine lubricants and servicing wages go?"), b("مصروف في الفترة عند تكبدها؛ لا تُضاف لتكلفة الأصل لمجرد أنها تحافظ على التشغيل.", "Expense them as incurred; keeping the asset operating is not itself grounds to capitalise."), "IAS 16:12"],
  [b("هل شراء أرض ومبنى بعقد واحد يسمح بإهلاكهما كرَصيد واحد؟", "Does buying land and a building under one contract justify depreciating them as one balance?"), b("لا. افصلهما؛ الأرض عادة غير قابلة للإهلاك، والمبنى يُهلك. إذا كان للأرض عمر محدود يمكن إهلاكها.", "No. Separate them; land normally is not depreciated and the building is. Land with a limited useful life may be depreciated."), "IAS 16:58–59"],
  [b("المصنع جاهز لكنه يعمل مؤقتًا بأقل من طاقته. هل تكاليف هذه الفترة جزء من الأصل؟", "A ready factory temporarily runs below capacity. Do these costs form part of PPE?"), b("لا، لا يُرسمل التشغيل دون الطاقة الكاملة بعد الجاهزية.", "No. Running below full capacity after readiness does not qualify."), "IAS 16:20(a)"],
  [b("انخفضت القيمة المتبقية المقدّرة بسبب معلومات جديدة. هل تُعاد صياغة سنة المقارنة؟", "New information reduces estimated residual value. Is the prior-year comparative restated?"), b("لا، هذا تغيير تقدير؛ يُطبّق بأثر مستقبلي على الفترة الحالية وما يتأثر من فترات لاحقة.", "No. This is a change in estimate, recognised prospectively in the current and affected future periods."), "IAS 16:51; IAS 8:36–38"],
  [b("ما الاستثناء لعدم إيقاف الإهلاك عندما يتوقف أصل مؤقتًا عن العمل؟", "When can an idle asset have zero depreciation even though idleness does not ordinarily stop depreciation?"), b("طريقة وحدات الإنتاج قد تجعل القسط صفرًا عند غياب الإنتاج. كما لا يوجد قسط إذا أُهلك الأصل بالكامل.", "A units-of-production charge may be zero without output. An already fully depreciated item also has no further charge."), "IAS 16:55"],
  [b("هل زيادة السوق على آلة واحدة تبرر إعادة تقييمها وحدها في فئة آلات متشابهة؟", "Does an increase in market value justify selectively revaluing one machine in a class of similar machines?"), b("لا؛ إذا اختير نموذج إعادة التقييم فتُعاد قيمة الفئة كاملة، ويمكن التنفيذ على أساس متدرّج ضمن فترة قصيرة مع تحديث التقييمات.", "No. Revalue the whole class; a rolling basis is allowed within a short period provided valuations are kept up to date."), "IAS 16:36–38"],
  [b("بعد اضمحلال آلة، متى يُعترف بتعويض طرف ثالث؟", "After a machine is impaired, when is third-party compensation recognised?"), b("عندما يصبح التعويض مستحق القبض في الربح أو الخسارة. لا تُؤجّل خسارة الاضمحلال حتى يُقبض التعويض ولا تُقاص معها.", "Recognise it in profit or loss when receivable. Do not defer or offset the impairment loss pending collection."), "IAS 16:63, 65–66"],
  [b("بيع أصل لم تُحصّل قيمته فورًا. متى يفحص المحاسب الاستبعاد؟", "An asset is sold with payment not collected immediately. When do you assess derecognition?"), b("عند انتقال السيطرة للمشتري وفق متطلبات IFRS 15 لتحديد تاريخ الاستبعاد؛ التحصيل اللاحق لا يحدد التاريخ.", "At the date the recipient obtains control, using IFRS 15 requirements. Later collection does not determine the date."), "IAS 16:67, 69"],
  [b("هل كل تعهّد بشراء آلة يسجل زيادة في رصيد المعدات فورًا؟", "Is every contractual purchase commitment immediately an addition to the PPE balance?"), b("لا؛ افصل تحقق الاعتراف عن الإفصاح عن التعهدات التعاقدية لاقتناء أصول. لا تجعل الإفصاح بديلًا لاختبار الاعتراف.", "No. Distinguish recognition from disclosure of contractual acquisition commitments. Disclosure is not a recognition test."), "IAS 16:7, 74(c)"],
] as const;

export const calculations = [
  { prompt: b("اشترت منشأة وحدة تبريد متاحة فورًا. السعر النقدي المكافئ 87,500 ريال، والسداد المؤجل خارج شروط الائتمان المعتادة 96,000 ريال. لا تكاليف أخرى ولا أصل مؤهل وفق IAS 23. ما التكلفة والفائدة الإجمالية؟", "A ready-to-use refrigeration unit has a cash-price equivalent of SAR 87,500. Deferred payment beyond normal credit terms totals SAR 96,000. No other costs and no IAS 23 qualifying asset. What are cost and total interest?"), answer: b("تكلفة الأصل 87,500 ريال. الفرق 8,500 ريال فائدة تُوزع على مدة الائتمان، لا يُثبت مصروفها كله عند الشراء.", "PPE cost is SAR 87,500. The SAR 8,500 difference is interest over the credit period, not all a day-one expense."), formula: "96,000 − 87,500 = 8,500", ref: "IAS 16:23" },
  { prompt: b("قيمة ماكينة اختبار 246,000 ريال منها 54,000 لفحص جوهري يُستبدل بعد ثلاث سنوات. عمر باقي الأصل ثماني سنوات، لا قيمة متبقية، وبدأ الاستخدام والجاهزية مع بداية السنة. احسب إهلاك سنة كاملة بطريقة القسط الثابت.", "A test machine costs SAR 246,000, including a SAR 54,000 major inspection replaced every three years. The rest has an eight-year useful life and there is no residual value. It was ready and used from the start of the year. Calculate full-year straight-line depreciation."), answer: b("الفحص 18,000 ريال وباقي الأصل 24,000 ريال؛ المجموع 42,000 ريال. الفصل يمنع إهلاك تكلفة الفحص على ثماني سنوات.", "Inspection depreciation is SAR 18,000 and the rest SAR 24,000; total SAR 42,000. Component accounting avoids spreading the inspection across eight years."), formula: "54,000 ÷ 3 + (246,000 − 54,000) ÷ 8 = 42,000", ref: "IAS 16:14, 43–45" },
] as const;

export const officialSources = [
  ["IAS 16", "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/"],
  ["IAS 2", "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/"],
  ["IAS 8", "https://www.ifrs.org/issued-standards/list-of-standards/ias-8-basis-of-preparation-of-financial-statements/"],
  ["IAS 36", "https://www.ifrs.org/issued-standards/list-of-standards/ias-36-impairment-of-assets/"],
  ["IAS 38", "https://www.ifrs.org/issued-standards/list-of-standards/ias-38-intangible-assets/"],
  ["IAS 40", "https://www.ifrs.org/issued-standards/list-of-standards/ias-40-investment-property/"],
  ["IAS 41", "https://www.ifrs.org/issued-standards/list-of-standards/ias-41-agriculture/"],
  ["IFRS 5", "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-5-non-current-assets-held-for-sale-and-discontinued-operations/"],
  ["IFRS 16", "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/"],
] as const;
