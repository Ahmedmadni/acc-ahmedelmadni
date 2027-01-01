import { useState } from "react";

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
const idleDepreciation = Math.round(depreciation * 2 / 6 * 100) / 100;
const productionDepreciation = depreciation - idleDepreciation;

export function IfrsPpeBorrowingCapstone({ lang }: { lang: "ar" | "en" }) {
  const ar = lang === "ar";
  const [choice, setChoice] = useState<{ lang: "ar" | "en"; value: string }>();
  const [attempt, setAttempt] = useState<{ lang: "ar" | "en"; correct: boolean }>();
  const currentChoice = choice?.lang === lang ? choice.value : "";
  const feedback = attempt?.lang === lang ? attempt : undefined;
  const t = (a: string, e: string) => ar ? a : e;
  const f = new Intl.NumberFormat(ar ? "ar-SA" : "en", { maximumFractionDigits: 2 });
  const m = (value: number) => <bdi>{f.format(value)}</bdi>;
  return (
    <section id="ias16-ias23-capstone" dir={ar ? "rtl" : "ltr"} lang={lang} aria-labelledby="ppe-borrowing-capstone-title" className="min-w-0 scroll-mt-32 space-y-4 rounded-2xl border border-stone-200 bg-[#fffdf9] p-4 text-stone-900 sm:p-6">
      <h2 id="ppe-borrowing-capstone-title" className="text-xl font-bold">{t("حالة تطبيقية: من إنشاء خط الإنتاج إلى إهلاكه", "Integrated case: building and depreciating a production line")}</h2>
      <p className="text-sm">{t("IAS 16 وIAS 23: حدّد توقيت الرسملة والإهلاك مستقلين، ثم احسب أثرهما على الأصل والربح أو الخسارة.", "IAS 16 and IAS 23: identify the two timing tests independently, then calculate their effect on the asset and profit or loss.")}</p>
      <h3 className="font-bold">{t("الوقائع والافتراضات", "Facts and assumptions")}</h3>
      <ul className="list-disc space-y-2 ps-5">
        <li>{t("بدأت النفقات والفائدة والتركيب في 1 يناير، ويستغرق إعداد الخط فترة جوهرية. عند إقفال 30 يونيو اكتمل التركيب والاختبار اللازم وأصبح الخط متاحًا للتشغيل المقصود. لم يكن هناك إنتاج في يوليو وأغسطس لجدولة طلبات العملاء فقط، لا لتجهيز إضافي. عمل الخط بطاقة إنتاجية عادية من سبتمبر إلى ديسمبر. بيعت كل الوحدات بحلول نهاية السنة ولم يتبقَّ إنتاج تحت التشغيل أو مخزون تام.", "Expenditure, interest and installation started on 1 January, and the line takes a substantial period to prepare. At the close of 30 June, installation and necessary acceptance testing were complete and the line was available for intended operation. There was no output in July and August solely because of customer scheduling, not further preparation. The line operated at normal capacity from September through December. All units were sold by year-end, leaving no work in progress or finished goods.")}</li>
        <li>{t("تكلفة الهيكل 420,000 ريال والتحكم 120,000 ريال؛ تشمل التكاليف المباشرة اللازمة للعمل. تدريب العاملين 12,000 ريال. اقتراض مخصص 600,000 ريال بتكلفة سنوية 6%، قائم طوال السنة، ولا دخل من استثمار مؤقت.", "Frame cost is SAR 420,000 and controls cost is SAR 120,000, including necessary directly attributable costs. Staff training costs SAR 12,000. Specific borrowings of SAR 600,000 cost 6% per year, are outstanding all year and generate no temporary investment income.")}</li>
        <li>{t("يفترض المثال أن نسب الإنفاق المباشر خلال فترة الإنشاء ظلت 7:2، فتستخدم لتوزيع تكلفة الاقتراض المرتبطة بالمكونين بالتناسب. العمر النافع 12 سنة للهيكل و4 سنوات للتحكم؛ القيم المتبقية 14,000 و4,000 على الترتيب. إهلاك خط مستقيم بأشهر كاملة، وكل المدفوعات نقدية. استبعد الضرائب والاضمحلال وقيد أصل مبلغ الاقتراض.", "Assume the directly attributable expenditures remained in a 7:2 ratio throughout construction and use this as the allocation basis for related borrowing costs across the components. Useful lives are 12 years for the frame and 4 for controls; residual values are 14,000 and 4,000 respectively. Use monthly straight-line depreciation; all listed payments are cash. Ignore taxes, impairment and accounting for the loan principal.")}</li>
      </ul>
      <p className="rounded-lg bg-stone-100 p-3 font-medium">{t("قبل الحل: ما التاريخ الحاكم لكل قاعدة؟ احسب تكلفة كل مكوّن، ووزّع الإهلاك بين مصروف الخمول وتكاليف إنتاج المخزون، واحسب القيمة الدفترية في 31 ديسمبر.", "Before revealing: what date governs each rule? Calculate each component’s cost, split depreciation between idle-period expense and inventory production costs, and calculate the 31 December carrying amount.")}</p>
      <form className="space-y-3" onSubmit={event => {
        event.preventDefault();
        if (currentChoice) setAttempt({ lang, correct: currentChoice === "ready" });
      }}>
        <fieldset className="space-y-2 rounded-xl border border-stone-300 p-3">
          <legend className="px-2 font-bold">{t("اختر التوقيت قبل كشف الحل", "Choose the timing before revealing the solution")}</legend>
          <label className="flex min-h-11 items-center gap-2"><input required type="radio" name="capstone-timing" value="ready" checked={currentChoice === "ready"} onChange={() => { setChoice({ lang, value: "ready" }); setAttempt(undefined); }} />{t("توقّف الرسملة بإقفال يونيو، والإهلاك يُحتسب من يوليو.", "Cease capitalisation at June close; count depreciation from July.")}</label>
          <label className="flex min-h-11 items-center gap-2"><input required type="radio" name="capstone-timing" value="production" checked={currentChoice === "production"} onChange={() => { setChoice({ lang, value: "production" }); setAttempt(undefined); }} />{t("الرسملة والإهلاك يرتبطان ببدء الإنتاج في سبتمبر.", "Capitalisation and depreciation both depend on production starting in September.")}</label>
        </fieldset>
        <button type="submit" className="min-h-11 rounded-lg bg-[#674d36] px-4 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#674d36]">{t("راجع إجابتي", "Check my answer")}</button>
      </form>
      <p role="status" aria-live="polite" className="font-medium">
        {feedback && (feedback.correct
          ? t("صحيح. اكتمال الإعداد والإتاحة للتشغيل تحققَا عند إقفال يونيو، ولو تأخر الإنتاج.", "Correct. Substantial completion and availability for use both occurred at June close, even though production started later.")
          : t("راجع الفرق: بدء الإنتاج الفعلي ليس شرطًا. اسأل متى اكتملت أعمال الإعداد ومتى أتيح الخط للتشغيل.", "Recheck the distinction: production start is not required. Identify when preparation finished and when operation became possible."))}
      </p>
      {feedback && <details className="rounded-xl border border-stone-300">
        <summary className="min-h-11 cursor-pointer rounded-xl p-3 font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#674d36]">{t("اكشف الحل والقيود", "Reveal solution and entries")}</summary>
        <div data-ias23-joint-show className="mx-3 my-2 rounded-lg border border-[#A88765]/45 bg-[#F5F1EB] p-3">
          <h3 className="font-bold text-[#634932]"><bdi>SHOW</bdi> · {t("ورقة العمل", "Working")}</h3>
          <ol className="mt-2 list-decimal space-y-2 ps-5">{[
            [t("فائدة النصف الأول المؤهلة","Eligible first-half interest"), "600,000 × 6% × 6/12 = 18,000"],
            [t("توزيع الفائدة وبناء تكلفة المكونات","Allocate interest and build component cost"), "420,000 + 14,000 = 434,000; 120,000 + 4,000 = 124,000"],
            [t("إهلاك المكونات لستة أشهر","Six-month component depreciation"), "(434,000 − 14,000) ÷ 12 × 6/12 = 17,500; (124,000 − 4,000) ÷ 4 × 6/12 = 15,000"],
            [t("القيمة الدفترية الختامية","Closing carrying amount"), "558,000 − 32,500 = 525,500"],
            [t("إهلاك الخمول والإنتاج","Idle and production depreciation"), "32,500 × 2/6 = "+f.format(idleDepreciation)+"; 32,500 − "+f.format(idleDepreciation)+" = "+f.format(productionDepreciation)],
          ].map(([label,value]) => <li key={label}><strong>{label}</strong><bdi dir="ltr" className="block font-mono font-semibold [overflow-wrap:anywhere]">{value}</bdi></li>)}</ol>
        </div>
        <h3 className="px-4 font-bold">{t("القيود المختصرة (ريال)", "Journal entries (SAR)")}</h3>
        <ul className="list-disc space-y-2 pb-4 ps-9 pe-4">
          <li>{t("مدين الإنشاء تحت التنفيذ 540,000؛ دائن النقدية 540,000.", "Dr construction in progress 540,000; Cr cash 540,000.")}</li>
          <li>{t("مدين الإنشاء تحت التنفيذ 18,000؛ دائن النقدية 18,000 (فائدة النصف الأول).", "Dr construction in progress 18,000; Cr cash 18,000 (first-half interest).")}</li>
          <li>{t("مدين الخط: الهيكل 434,000 والتحكم 124,000؛ دائن الإنشاء تحت التنفيذ 558,000.", "Dr PPE frame 434,000 and controls 124,000; Cr construction in progress 558,000.")}</li>
          <li>{t("مدين مصروف التدريب 12,000؛ دائن النقدية 12,000.", "Dr training expense 12,000; Cr cash 12,000.")}</li>
          <li>{t("مدين مصروف التمويل 18,000؛ دائن النقدية 18,000 (فائدة النصف الثاني).", "Dr finance expense 18,000; Cr cash 18,000 (second-half interest).")}</li>
          <li>{t("مدين مصروف خمول ", "Dr idle-period expense ")}{m(idleDepreciation)}{t("؛ مدين مخزون إنتاج تحت التشغيل ", "; Dr work-in-progress inventory ")}{m(productionDepreciation)}{t("؛ دائن مجمع إهلاك الهيكل 17,500 والتحكم 15,000. المجموع 32,500 لكل طرف.", "; Cr accumulated depreciation—frame 17,500 and controls 15,000. Total 32,500 each side.")}</li>
          <li>{t("عند إتمام الإنتاج: مدين مخزون تام ودائن إنتاج تحت التشغيل، كل منهما ", "On completion: Dr finished goods and Cr work in progress, each ")}{m(productionDepreciation)}. {t("عند البيع: مدين تكلفة المبيعات ودائن المخزون التام بالمبلغ نفسه. القيود تعرض مكوّن الإهلاك وحده، لا إجمالي تكلفة المنتج أو قيد الإيراد.", "On sale: Dr cost of sales and Cr finished goods for the same amount. These entries show only the depreciation component, not total product cost or the revenue entry.")}</li>
        </ul>
        <h3 className="px-4 font-bold text-[#634932]"><bdi>EXPLAIN</bdi> · {t("القاعدة والتطبيق","Rule and application")}</h3>
        <ol data-ias23-joint-explain className="list-decimal space-y-3 pb-4 ps-9 pe-4">
          <li>{t("تبدأ الرسملة في يناير لاجتماع شروطها، وتتوقف عند اكتمال أنشطة الإعداد اللازمة جوهريًا في نهاية يونيو. الحدث نفسه يجعل الأصل متاحًا للاستخدام، وهو شرط مستقل؛ لذلك يشمل الإهلاك يوليو وأغسطس رغم عدم الإنتاج، وفق افتراض الأشهر الكاملة.", "Capitalisation begins in January when the three conditions are met and ceases when the necessary activities are substantially complete at the end of June. That same event makes the asset available for use, a separate test. Depreciation therefore includes July and August despite no production, under the full-month convention.")} <bdi>IAS 23:17, 22; IAS 16:55</bdi></li>
          <li>{t("ترسمل فائدة يناير–يونيو: 600,000 × 6% × 6/12 = ", "Capitalise January–June interest: 600,000 × 6% × 6/12 = ")}{m(sixMonthInterest)}. {t("نصيب الهيكل 14,000، والتحكم 4,000. التدريب وفائدة النصف الثاني مصروفان.", "Allocate 14,000 to the frame and 4,000 to controls. Expense training and second-half interest.")} <bdi>IAS 23:8, 12, 22; IAS 16:16–19</bdi></li>
          <li>{t("تكلفة الهيكل ", "Frame cost ")}{m(frame)}{t("، والتحكم ", "; controls ")}{m(controls)}{t("، والإجمالي ", "; total ")}{m(initial)}. {t("إهلاك ستة أشهر: الهيكل ", "Six-month depreciation: frame ")}{m(frameDep)}{t("، والتحكم ", "; controls ")}{m(controlsDep)}. {t("إجمالي إهلاك الفترة ", "Total depreciation for the period ")}{m(depreciation)}. {t("قيمة دفترية ختامية ", "Closing carrying amount ")}{m(closing)}. <bdi>IAS 16:43, 50–51, 55</bdi></li>
          <li>{t("إهلاك يوليو وأغسطس دون إنتاج يُحمّل مصروف خمول: ", "July–August depreciation with no output is an idle-period expense: ")}{m(idleDepreciation)}. {t("وإهلاك سبتمبر–ديسمبر عند الطاقة العادية جزء من تكلفة تحويل المخزون: ", "September–December depreciation at normal capacity is part of inventory conversion cost: ")}{m(productionDepreciation)}. {t("يُحمّل ذلك الجزء على تكلفة المبيعات عند البيع. لا تُحمّل الوحدات المنتجة بإهلاك الخمول.", "Expense that portion as cost of sales when units are sold. Do not allocate idle-period depreciation to units produced.")} <bdi>IAS 16:48–49; IAS 2:12–13, 34</bdi></li>
        </ol>
      </details>}
      <aside className="space-y-2 rounded-xl bg-stone-100 p-3" aria-label={t("ملخص الحالة", "Case recap")}>
        <h3 className="font-bold">{t("ورقة ملخص وأخطاء شائعة", "Recap sheet and common pitfalls")}</h3>
        <p>{t("اكتمال الإعداد يوقف رسملة الاقتراض؛ الإتاحة للتشغيل تبدأ الإهلاك؛ الطاقة العادية توجه التحميل على المخزون. تجنّب ربط الإهلاك بأول إنتاج أو تحميل المخزون بإهلاك فترة الخمول.", "Substantial completion ceases borrowing-cost capitalisation; availability for use starts depreciation; normal capacity governs inventory allocation. Do not wait for the first production run or allocate idle depreciation to inventory.")}</p>
        <details><summary className="min-h-11 cursor-pointer font-semibold">{t("بطاقة: هل يتوقف الإهلاك عند خمول الخط؟", "Recall: does depreciation stop when the line is idle?")}</summary><p>{t("لا في مثال القسط الثابت؛ الخط متاح للاستخدام والإهلاك مستمر.", "Not in this straight-line case. The line is available for use, so depreciation continues.")} <bdi>IAS 16:55</bdi></p></details>
        <details><summary className="min-h-11 cursor-pointer font-semibold">{t("بطاقة: متى ينتقل إهلاك الإنتاج إلى تكلفة المبيعات؟", "Recall: when does production depreciation flow to cost of sales?")}</summary><p>{t("يدخل المخزون أولًا ضمن التحويل بالطاقة العادية، ثم يُحمّل على تكلفة المبيعات عند البيع.", "It first enters inventory as normal-capacity conversion cost, then flows to cost of sales when units are sold.")} <bdi>IAS 2:12–13, 34</bdi></p></details>
      </aside>
      <nav aria-label={t("مراجع الحالة", "Case references")} className="flex flex-wrap gap-3">
        <a className="inline-flex min-h-11 items-center font-semibold text-[#634932] no-underline hover:text-[#463222] focus-visible:outline focus-visible:outline-2" href="https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/">IAS 16</a>
        <a className="inline-flex min-h-11 items-center font-semibold text-[#634932] no-underline hover:text-[#463222] focus-visible:outline focus-visible:outline-2" href="https://www.ifrs.org/issued-standards/list-of-standards/ias-23-borrowing-costs/">IAS 23</a>
        <a className="inline-flex min-h-11 items-center font-semibold text-[#634932] no-underline hover:text-[#463222] focus-visible:outline focus-visible:outline-2" href="https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/">IAS 2</a>
      </nav>
    </section>
  );
}
