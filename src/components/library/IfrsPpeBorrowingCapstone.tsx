const frameBuild = 420_000;
const controlsBuild = 120_000;
const training = 12_000;
const sixMonthInterest = 600_000 * 0.06 / 2;
const direct = frameBuild + controlsBuild;
const frame = frameBuild + sixMonthInterest * frameBuild / direct;
const controls = controlsBuild + sixMonthInterest * controlsBuild / direct;
const frameDep = (frame - 14_000) / 12 / 2;
const controlsDep = (controls - 4_000) / 4 / 2;
const initial = frame + controls;
const depreciation = frameDep + controlsDep;
const closing = initial - depreciation;

export function IfrsPpeBorrowingCapstone({ lang }: { lang: "ar" | "en" }) {
  const ar = lang === "ar";
  const t = (a: string, e: string) => ar ? a : e;
  const f = new Intl.NumberFormat(ar ? "ar-SA" : "en", { maximumFractionDigits: 0 });
  const m = (value: number) => <bdi>{f.format(value)}</bdi>;
  return (
    <section id="ias16-ias23-capstone" dir={ar ? "rtl" : "ltr"} lang={lang} aria-labelledby="ppe-borrowing-capstone-title" className="min-w-0 scroll-mt-32 space-y-4 rounded-2xl border border-stone-200 bg-[#fffdf9] p-4 text-stone-900 sm:p-6">
      <h2 id="ppe-borrowing-capstone-title" className="text-xl font-bold">{t("حالة تطبيقية: من إنشاء خط الإنتاج إلى إهلاكه", "Integrated case: building and depreciating a production line")}</h2>
      <p className="text-sm">{t("IAS 16 وIAS 23: حدّد توقيت الرسملة والإهلاك مستقلين، ثم احسب أثرهما على الأصل والربح أو الخسارة.", "IAS 16 and IAS 23: identify the two timing tests independently, then calculate their effect on the asset and profit or loss.")}</p>
      <h3 className="font-bold">{t("الوقائع والافتراضات", "Facts and assumptions")}</h3>
      <ul className="list-disc space-y-2 ps-5">
        <li>{t("بدأت النفقات والفائدة والتركيب في 1 يناير، ويستغرق إعداد الخط فترة جوهرية. عند إقفال 30 يونيو اكتمل التركيب والاختبار اللازم وأصبح الخط متاحًا للتشغيل المقصود. بدأ الإنتاج في 1 سبتمبر لجدولة طلبات العملاء فقط، لا لتجهيز إضافي.", "Expenditure, interest and installation started on 1 January, and the line takes a substantial period to prepare. At the close of 30 June, installation and necessary acceptance testing were complete and the line was available for intended operation. Production began on 1 September due only to customer scheduling, not further preparation.")}</li>
        <li>{t("تكلفة الهيكل 420,000 ريال والتحكم 120,000 ريال؛ تشمل التكاليف المباشرة اللازمة للعمل. تدريب العاملين 12,000 ريال. اقتراض مخصص 600,000 ريال بتكلفة سنوية 6%، قائم طوال السنة، ولا دخل من استثمار مؤقت.", "Frame cost is SAR 420,000 and controls cost is SAR 120,000, including necessary directly attributable costs. Staff training costs SAR 12,000. Specific borrowings of SAR 600,000 cost 6% per year, are outstanding all year and generate no temporary investment income.")}</li>
        <li>{t("يفترض المثال أن نسب الإنفاق المباشر خلال فترة الإنشاء ظلت 7:2، فتستخدم لتوزيع تكلفة الاقتراض المرتبطة بالمكونين بالتناسب. العمر النافع 12 سنة للهيكل و4 سنوات للتحكم؛ القيم المتبقية 14,000 و4,000 على الترتيب. إهلاك خط مستقيم بأشهر كاملة، وكل المدفوعات نقدية. استبعد الضرائب والاضمحلال وقيد أصل مبلغ الاقتراض.", "Assume the directly attributable expenditures remained in a 7:2 ratio throughout construction and use this as the allocation basis for related borrowing costs across the components. Useful lives are 12 years for the frame and 4 for controls; residual values are 14,000 and 4,000 respectively. Use monthly straight-line depreciation; all listed payments are cash. Ignore taxes, impairment and accounting for the loan principal.")}</li>
      </ul>
      <p className="rounded-lg bg-stone-100 p-3 font-medium">{t("قبل الحل: ما التاريخ الحاكم لكل قاعدة؟ احسب تكلفة كل مكوّن، وما يُحمّل على الربح أو الخسارة، والقيمة الدفترية في 31 ديسمبر.", "Before revealing: what date governs each rule? Calculate each component’s cost, the profit-or-loss charges, and the 31 December carrying amount.")}</p>
      <details className="rounded-xl border border-stone-300">
        <summary className="min-h-11 cursor-pointer rounded-xl p-3 font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#674d36]">{t("اكشف الحل والقيود", "Reveal solution and entries")}</summary>
        <ol className="list-decimal space-y-3 pb-4 ps-9 pe-4">
          <li>{t("تبدأ الرسملة في يناير لاجتماع شروطها، وتتوقف عند اكتمال أنشطة الإعداد اللازمة جوهريًا في نهاية يونيو. الحدث نفسه يجعل الأصل متاحًا للاستخدام، وهو شرط مستقل؛ لذلك يشمل الإهلاك يوليو وأغسطس رغم عدم الإنتاج، وفق افتراض الأشهر الكاملة.", "Capitalisation begins in January when the three conditions are met and ceases when the necessary activities are substantially complete at the end of June. That same event makes the asset available for use, a separate test. Depreciation therefore includes July and August despite no production, under the full-month convention.")} <bdi>IAS 23:17, 22; IAS 16:55</bdi></li>
          <li>{t("ترسمل فائدة يناير–يونيو: 600,000 × 6% × 6/12 = ", "Capitalise January–June interest: 600,000 × 6% × 6/12 = ")}{m(sixMonthInterest)}. {t("نصيب الهيكل 14,000، والتحكم 4,000. التدريب وفائدة النصف الثاني مصروفان.", "Allocate 14,000 to the frame and 4,000 to controls. Expense training and second-half interest.")} <bdi>IAS 23:8, 12, 22; IAS 16:16–19</bdi></li>
          <li>{t("تكلفة الهيكل ", "Frame cost ")}{m(frame)}{t("، والتحكم ", "; controls ")}{m(controls)}{t("، والإجمالي ", "; total ")}{m(initial)}. {t("إهلاك ستة أشهر: الهيكل ", "Six-month depreciation: frame ")}{m(frameDep)}{t("، والتحكم ", "; controls ")}{m(controlsDep)}. {t("قيمة دفترية ختامية ", "Closing carrying amount ")}{m(closing)}. <bdi>IAS 16:43, 50–51, 55</bdi></li>
        </ol>
        <h3 className="px-4 font-bold">{t("القيود المختصرة (ريال)", "Journal entries (SAR)")}</h3>
        <ul className="list-disc space-y-2 pb-4 ps-9 pe-4">
          <li>{t("مدين الإنشاء تحت التنفيذ 540,000؛ دائن النقدية 540,000.", "Dr construction in progress 540,000; Cr cash 540,000.")}</li>
          <li>{t("مدين الإنشاء تحت التنفيذ 18,000؛ دائن النقدية 18,000 (فائدة النصف الأول).", "Dr construction in progress 18,000; Cr cash 18,000 (first-half interest).")}</li>
          <li>{t("مدين الخط: الهيكل 434,000 والتحكم 124,000؛ دائن الإنشاء تحت التنفيذ 558,000.", "Dr PPE frame 434,000 and controls 124,000; Cr construction in progress 558,000.")}</li>
          <li>{t("مدين مصروف التدريب 12,000؛ دائن النقدية 12,000.", "Dr training expense 12,000; Cr cash 12,000.")}</li>
          <li>{t("مدين مصروف التمويل 18,000؛ دائن النقدية 18,000 (فائدة النصف الثاني).", "Dr finance expense 18,000; Cr cash 18,000 (second-half interest).")}</li>
          <li>{t("مدين مصروف الإهلاك 32,500؛ دائن مجمع إهلاك الهيكل 17,500 والتحكم 15,000.", "Dr depreciation expense 32,500; Cr accumulated depreciation—frame 17,500 and controls 15,000.")}</li>
        </ul>
      </details>
      <nav aria-label={t("مراجع الحالة", "Case references")} className="flex flex-wrap gap-3">
        <a className="inline-flex min-h-11 items-center underline" href="https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/">IAS 16</a>
        <a className="inline-flex min-h-11 items-center underline" href="https://www.ifrs.org/issued-standards/list-of-standards/ias-23-borrowing-costs/">IAS 23</a>
      </nav>
    </section>
  );
}
