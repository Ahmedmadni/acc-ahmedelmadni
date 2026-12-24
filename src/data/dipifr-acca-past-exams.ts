/** ACCA's official historic index. Only links and original topic summaries:
 * no exam text, answers, names, figures, or copies of ACCA files. Verified
 * against the rendered official index and its published solutions on 2026-12-24. */
export const accaPastIndex = "https://www.accaglobal.com/gb/en/student/exam-support-resources/dipifr-study-resources/past-examinations.html";
const target = "https://www.accaglobal.com/content/accaglobal/gb/en/student/exam-support-resources";
const answerRoot = "https://www.accaglobal.com/content/dam/acca/global/PDF-students/ifr/ifrint/exampapers/";
const questionLink = (session:string) => "https://www.accaglobal.com/bin/specimenexam?c=IFR_INT_Sample_"+session+"&cu="+target+"/dipifr-study-resources/past-examinations.html&eu="+target+"&cat=PASTPAPER&lc=ENG";
const t=(ar:string,en:string)=>({ar,en});
const courses = [
 {key:"Dec23",title:t("ديسمبر 2023","December 2023"),pdf:"D23-DipIFR-Sample-Answers.pdf",topics:[
  t("مركز مالي مجمع: تابعة وزميلة وتسويات الاستحواذ والاقتراض القابل للتحويل","Consolidated financial position: subsidiary, associate, acquisition adjustments, convertible finance"),
  t("منافع الموظفين والمخزون والأحداث اللاحقة وربحية السهم والأخلاقيات","Employee benefits, inventory, subsequent events, EPS and ethics"),
  t("الضريبة المؤجلة والأدوات المالية واضمحلال الأصول","Deferred tax, financial instruments and impairment"),
  t("القيمة العادلة والعقارات والمعدات والأصول غير الملموسة عند الاستحواذ","Fair values, PPE, investment property and acquired intangibles")]},
 {key:"Jun24",title:t("يونيو 2024","June 2024"),pdf:"J24%20DipIFR%20INT%20Sample%20Answers.pdf",topics:[
  t("مركز مالي مجمع: الشهرة وحقوق غير المسيطرين وتسويات الأصول والمعاملات الداخلية","Group financial position: goodwill, NCI, asset and intra-group adjustments"),
  t("الدفع بالأسهم وتصحيح الأخطاء والإيجارات والأخلاقيات","Share-based payment, error correction, leases and ethics"),
  t("المخصصات وتكلفة المعدات والأصول غير الملموسة والأحداث اللاحقة","Provisions, equipment costs, intangibles and subsequent events"),
  t("القطاعات التشغيلية والأدوات المالية والقيمة العادلة والإيراد والمخصصات","Operating segments, financial instruments, fair value, revenue and provisions")]},
 {key:"Dec24",title:t("ديسمبر 2024","December 2024"),pdf:"D24%20DipIFR%20INT%20Sample%20Answers.pdf",topics:[
  t("ربح أو خسارة مجمع: اضمحلال الشهرة واستبعاد تابعة وتسويات المجموعة","Group profit or loss: goodwill impairment, subsidiary disposal and group adjustments"),
  t("إيراد العقود واستثمارات الأسهم والقيمة العادلة والأخلاقيات","Contract revenue, equity investments, fair value and ethics"),
  t("العملات الأجنبية: البنود النقدية وغير النقدية وإعادة تقييم الأصول","Foreign currencies: monetary/non-monetary items and revaluation"),
  t("استكشاف المعادن والترتيبات المشتركة والزراعة","Mineral exploration, joint arrangements and agriculture")]},
 {key:"Jun25",title:t("يونيو 2025","June 2025"),pdf:"J25%20DipIFR%20INT%20Sample%20Answers.pdf",topics:[
  t("مركز مالي مجمع: تابعة وزميلة واستثمارات أسهم وتسويات المخزون","Group financial position: subsidiary, associate, equity investments and inventory adjustments"),
  t("عقارات تشغيلية واستثمارية وأصول غير ملموسة والضريبة المؤجلة والأخلاقيات","Owner-used and investment property, intangibles, deferred tax and ethics"),
  t("أسهم ممتازة واقتراض أجنبي وأدوات مالية ومعاملات عملة وأصول ثابتة","Preference shares, foreign currency borrowings, instruments and PPE"),
  t("القطاعات وإفصاحات المناخ والسياسات والتقديرات المحاسبية","Segments, climate disclosures, policies and estimates")]},
 {key:"Dec25",title:t("ديسمبر 2025","December 2025"),pdf:"D25-DipIFR-Sample-Answers.pdf",topics:[
  t("مركز مالي مجمع: شهرة ووحدات توليد نقد وزميلة وسند بلا قسيمة","Group financial position: goodwill, CGUs, associate and zero-coupon bond"),
  t("منافع تقاعد الموظفين وإيراد الإنشاء والأخلاقيات","Retirement benefits, construction revenue and ethics"),
  t("الأصول غير الملموسة والبحث والتطوير وأصول الاستحواذ","Intangibles, research and development and acquired assets"),
  t("الأحداث اللاحقة والمخصصات وتكاليف الاقتراض والتوحيد","Subsequent events, provisions, borrowing costs and consolidation")]},
 {key:"Jun26",title:t("يونيو 2026","June 2026"),pdf:"J26-DipIFR-Sample-Answers.pdf",topics:[
  t("ربح أو خسارة مجمع: الإيراد والمعاملات الداخلية والاستحواذ خلال العام","Group profit or loss: revenue, intra-group transactions and mid-year acquisition"),
  t("الدفع بالأسهم والأصول غير الملموسة والأخلاقيات","Share-based payment, intangibles and ethics"),
  t("الاستحواذ والمنح وتكاليف الاقتراض وتكلفة المعدات وإهلاكها","Acquisition, grants, borrowing costs, equipment cost and depreciation"),
  t("العرض وفق IFRS 18 والترتيبات المشتركة وخطط منافع الموظفين","IFRS 18 presentation, joint arrangements and employee benefit plans")]},
];
export const accaPastExams = courses.map(({key,title,pdf,topics})=>({key,title,topics,questionUrl:questionLink(key),answerUrl:answerRoot+pdf}));
