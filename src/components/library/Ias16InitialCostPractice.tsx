import { useId, useState } from "react";

type Lang = "ar" | "en";
type Bucket = "asset" | "expense" | "inventory" | "proceeds";
const labels = {
  asset: { ar: "تكلفة الأصل", en: "Asset cost" },
  expense: { ar: "مصروف الفترة", en: "Period expense" },
  inventory: { ar: "تكلفة المخزون ثم تكلفة المبيعات", en: "Inventory cost, then cost of sales" },
  proceeds: { ar: "إيراد منفصل عن تكلفة الأصل", en: "Revenue separate from asset cost" },
};
const rows: { id: string; amount: number; name: Record<Lang, string>; bucket: Bucket; rule: string }[] = [
  { id: "price", amount: 90000, name: { ar: "صافي سعر الشراء شاملًا رسوم الاستيراد وضرائب الشراء غير القابلة للاسترداد", en: "Net purchase price including import duties and non-refundable purchase taxes" }, bucket: "asset", rule: "IAS 16.16(a)" },
  { id: "delivery", amount: 3000, name: { ar: "نقل الآلة إلى موقع التشغيل", en: "Delivering the machine to its operating site" }, bucket: "asset", rule: "IAS 16.16(b)–17" },
  { id: "install", amount: 7000, name: { ar: "تركيب ضروري قبل الجاهزية", en: "Necessary installation before readiness" }, bucket: "asset", rule: "IAS 16.16(b)–17" },
  { id: "restore", amount: 4000, name: { ar: "القيمة الحالية لالتزام إعادة الموقع القائم عند التركيب", en: "Present value of the restoration obligation arising on installation" }, bucket: "asset", rule: "IAS 16.16(c)–18; IAS 37" },
  { id: "training", amount: 2500, name: { ar: "تدريب العاملين على تشغيل الآلة", en: "Training employees to operate the machine" }, bucket: "expense", rule: "IAS 16.19(c)" },
  { id: "sample-cost", amount: 1200, name: { ar: "تكلفة وحدات اختبار قابلة للبيع، مقاسة وفق IAS 2", en: "Cost of saleable test units, measured under IAS 2" }, bucket: "inventory", rule: "IAS 16.20A; IAS 2" },
  { id: "sample-sale", amount: 1800, name: { ar: "بيع وحدات الاختبار للعميل قبل جاهزية الآلة", en: "Sale of test units to a customer before the machine is ready" }, bucket: "proceeds", rule: "IAS 16.20A" },
];
const drills = [
  { ar: ["ما التكلفة المباشرة؟", "تكلفة لازمة لجعل الأصل في موقعه وحالته التشغيلية المقصودة، مثل التركيب الضروري."], en: ["What is a directly attributable cost?", "A cost needed to bring the asset to its intended operating location and condition, such as necessary installation."] },
  { ar: ["متى تتوقف إضافة تكاليف التجهيز؟", "عندما يصبح الأصل قادرًا على التشغيل بالطريقة المقصودة، حتى إن لم يبدأ استخدامه فعليًا."], en: ["When does capitalising preparation costs stop?", "When the asset is capable of operating as intended, even if it is not yet in use."] },
  { ar: ["هل نطرح متحصلات بيع وحدات الاختبار من الآلة؟", "لا. تُعرض المتحصلات وتكلفة الوحدات في الربح أو الخسارة وفق المعايير المنطبقة."], en: ["Do proceeds from test units reduce the machine cost?", "No. Proceeds and the cost of the units are recognised in profit or loss under applicable standards."] },
];
const asset = rows.filter(row => row.bucket === "asset").reduce((sum, row) => sum + row.amount, 0);
const amt = (id: string) => rows.find(row => row.id === id)?.amount ?? 0;

export function Ias16InitialCostPractice({ lang }: { lang: Lang }) {
  const uid = useId();
  const ar = lang === "ar";
  const t = (arabic: string, english: string) => ar ? arabic : english;
  const n = (value: number) => new Intl.NumberFormat(ar ? "ar-SA" : "en-GB").format(value);
  const [answers, setAnswers] = useState<Record<string, Bucket>>({});
  const [revealed, setRevealed] = useState(false);
  const [incomplete, setIncomplete] = useState(false);
  const journal = [
    { title: t("اقتناء الآلة وتجهيزها والتدريب", "Acquire, prepare and train"), debit: t("الآلة والتدريب", "Machine and training"), credit: t("النقدية ومخصص إعادة الموقع", "Cash and restoration provision"), debitParts: [asset, amt("training")], creditParts: [asset - amt("restore") + amt("training"), amt("restore")] },
    { title: t("إنتاج وحدات الاختبار", "Produce test units"), debit: t("المخزون", "Inventory"), credit: t("النقدية", "Cash"), debitParts: [amt("sample-cost")], creditParts: [amt("sample-cost")] },
    { title: t("بيع وحدات الاختبار نقدًا", "Sell test units for cash"), debit: t("النقدية", "Cash"), credit: t("إيراد المبيعات", "Sales revenue"), debitParts: [amt("sample-sale")], creditParts: [amt("sample-sale")] },
    { title: t("إثبات تكلفة الوحدات المباعة", "Recognise cost of units sold"), debit: t("تكلفة المبيعات", "Cost of sales"), credit: t("المخزون", "Inventory"), debitParts: [amt("sample-cost")], creditParts: [amt("sample-cost")] },
  ];
  return (
    <section id="ias16-initial-cost-practice" dir={ar ? "rtl" : "ltr"} lang={lang} className="min-w-0 scroll-mt-28 rounded-3xl border border-[#A88765]/20 bg-[#FCFBF9] p-4 text-[#332A21] sm:p-7" aria-labelledby={uid + "-title"}>
      <h2 id={uid + "-title"} className="text-xl font-bold">{t("تمرين IAS 16: ما تكلفة الأصل؟", "IAS 16 practice: What is the asset’s cost?")}</h2>
      <p className="mt-2">{t("قبل البدء: راجع تعريف الأصل الملموس وشروط الاعتراف في قسم النطاق.", "Before you start: review the definition of tangible assets and recognition criteria in Scope.")}</p>
      <p>{t("الهدف: صنّف البنود السبعة، احسب تكلفة الأصل، ووازن القيود دون خصم متحصلات وحدات الاختبار.", "Goal: classify seven items, calculate asset cost and balance entries without deducting test-unit proceeds.")}</p>
      <div aria-hidden="true" className="mt-4 flex flex-wrap items-center gap-2 text-sm font-semibold">
        <span className="rounded-xl bg-[#e7efeb] px-3 py-1">{t("١. تحقق من الاعتراف", "1. Check recognition")}</span>
        <span>{ar ? "←" : "→"}</span>
        <span className="rounded-xl bg-[#e7efeb] px-3 py-1">{t("٢. كوّن التكلفة", "2. Build up asset cost")}</span>
        <span>{ar ? "←" : "→"}</span>
        <span className="rounded-xl bg-[#e7efeb] px-3 py-1">{t("٣. توقف عند الجاهزية", "3. Stop at readiness")}</span>
      </div>
      <details className="my-4 rounded-xl border p-3">
        <summary className="cursor-pointer font-semibold">{t("خريطة القرار: بديل نصي خطوة بخطوة", "Decision flow: step-by-step text")}</summary>
        <ol className="mt-2 list-decimal space-y-1 ps-5">
          <li>{t("هل هو بند ملموس يُتوقع استخدامه لأكثر من فترة في إنتاج السلع أو الخدمات أو توريدها، أو تأجيره للغير، أو استخدامه لأغراض إدارية؟ للاعتراف به، تحقّق أيضًا من احتمال تدفق المنافع الاقتصادية إلى المنشأة وإمكان قياس تكلفته بموثوقية.", "Is it a tangible item expected to be used for more than one period to produce or supply goods or services, rent to others, or serve administrative needs? For recognition, also check that economic benefits will probably flow to the entity and that cost can be measured reliably.")}</li>
          <li>{t("أدرج رسوم الاستيراد وضرائب الشراء غير القابلة للاسترداد في سعر الشراء بعد طرح الخصومات والحسومات التجارية. أضف التكاليف المباشرة اللازمة للجاهزية.", "Include import duties and non-refundable purchase taxes in the purchase price, net of trade discounts and rebates. Add directly attributable costs needed for readiness.")}</li>
          <li>{t("إذا نشأ التزام عند الاقتناء أو من استخدام الأصل لغير إنتاج المخزون خلال الفترة، فأدرج التقدير الأولي لتكلفة التفكيك والإزالة وإعادة الموقع ضمن تكلفة الأصل، واعترف بالمخصص وقِسه وفق IAS 37. أما التزام إعادة الموقع الناشئ عن إنتاج المخزون في الفترة فيُعالج ضمن تكلفة المخزون وفق IAS 2. وتعالج IFRIC 1 التغيرات اللاحقة في مبلغ الالتزام القائم، لا التقدير الأولي.", "If an obligation arises on acquisition or from use other than producing inventories during the period, include the initial estimate of dismantling, removal and site restoration in asset cost. Recognise and measure the provision under IAS 37. If the obligation arises from producing inventories during the period, apply IAS 2 to the related inventory cost instead. IFRIC 1 addresses subsequent changes in the existing liability, not the initial estimate.")}</li>
          <li>{t("استبعد التدريب، وأوقف إضافة تكاليف التجهيز عند الجاهزية. افصل تكلفة وحدات الاختبار ومبيعاتها عن الآلة.", "Exclude training and stop capitalising preparation at readiness. Account for test-unit costs and sales separately from the machine.")}</li>
        </ol>
      </details>
      <p id={uid + "-scenario"}>{t("حالة افتراضية: آلة تستوفي شروط الاعتراف. سعر القائمة 98,000، والخصم التجاري 12,000، ورسوم الاستيراد 2,500، وضريبة الشراء غير القابلة للاسترداد 1,500؛ فيكون الصافي 90,000. العمليات نقدية عدا مخصص إعادة الموقع الذي نشأ عند التركيب بموجب العقد. اختر معالجة كل بند قبل عرض الحل.", "Hypothetical case: a machine meets recognition criteria. Its list price is 98,000, less a trade discount of 12,000, plus import duties of 2,500 and non-refundable purchase tax of 1,500, yielding 90,000. Transactions are cash except for the contractual restoration provision arising on installation. Classify each item before revealing the solution.")}</p>
      <form className="mt-4" aria-describedby={uid + "-scenario"} onSubmit={(event) => {
        event.preventDefault();
        if (rows.some(row => !answers[row.id])) { setIncomplete(true); return; }
        setIncomplete(false);
        setRevealed(true);
      }}>
        <fieldset className="grid min-w-0 gap-3">
          <legend className="mb-2 font-bold">{t("صنّف البنود", "Classify the items")}</legend>
          {rows.map(row => (
            <label key={row.id} className="grid min-w-0 gap-1 rounded-xl border p-3">
              <span>{row.name[lang]}: <bdi>{n(row.amount)}</bdi></span>
              <select className="w-full min-w-0 rounded-md border bg-white p-2 focus-visible:outline focus-visible:outline-2" value={answers[row.id] ?? ""} onChange={event => {
                setAnswers(current => ({ ...current, [row.id]: event.target.value as Bucket }));
                setRevealed(false);
              }}>
                <option value="">{t("اختر المعالجة", "Select treatment")}</option>
                {Object.entries(labels).map(([key, label]) => <option key={key} value={key}>{label[lang]}</option>)}
              </select>
            </label>
          ))}
        </fieldset>
        <button className="mt-3 rounded-lg bg-[#294743] px-4 py-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" type="submit">{t("تحقق واعرض الحل", "Check and reveal solution")}</button>
        <div role="status" aria-live="polite">
          {incomplete && !revealed && <p className="mt-2">{t("اختر معالجة لكل البنود أولًا.", "Classify every item first.")}</p>}
          {revealed && <p className="mt-2">{t("بنود صحيحة:", "Correct items:")} <bdi>{n(rows.filter(row => answers[row.id] === row.bucket).length)} / {n(rows.length)}</bdi></p>}
        </div>
      </form>
      {revealed && (
        <div data-ias16-solution className="mt-4 space-y-3 rounded-xl border border-[#A88765]/30 p-3">
          <h3 className="font-bold">{t("الحل والقيود", "Solution and journal entries")}</h3>
          <p>{t("التكلفة المعترف بها للآلة:", "Recognised machine cost:")} <bdi>{n(asset)}</bdi>.</p>
          <ul className="list-disc space-y-1 ps-5">
            {rows.map(row => <li key={row.id}>{row.name[lang]}: {labels[row.bucket][lang]} <bdi>({row.rule})</bdi></li>)}
          </ul>
          {journal.map(entry => <article key={entry.title} className="rounded-lg border p-2">
            <h4 className="font-semibold">{entry.title}</h4>
            <p>{t("مدين", "Debit")} — {entry.debit}: <bdi>{entry.debitParts.map(n).join(" + ")}</bdi></p>
            <p>{t("دائن", "Credit")} — {entry.credit}: <bdi>{entry.creditParts.map(n).join(" + ")}</bdi></p>
          </article>)}
        </div>
      )}
      <h3 className="mb-2 mt-5 font-bold">{t("مصطلحات وبطاقات استرجاع", "Glossary and recall cards")}</h3>
      <dl className="mb-3 space-y-2">
        <div><dt className="font-semibold">{t("تكلفة تُنسب مباشرةً", "Directly attributable cost")}</dt><dd>{t("تكلفة لازمة للوصول إلى الموقع والحالة التشغيلية المقصودة.", "A cost needed to reach the intended location and operating condition.")}</dd></div>
        <div><dt className="font-semibold">{t("الجاهزية للتشغيل", "Ready for intended operation")}</dt><dd>{t("القدرة على التشغيل كما تقصده الإدارة، لا تاريخ أول تشغيل فعلي.", "Being able to operate as management intends, not the date of first actual operation.")}</dd></div>
      </dl>
      {drills.map(card => <details key={card.en[0]} className="mb-2 rounded-lg border p-2">
        <summary className="cursor-pointer">{card[lang][0]}</summary><p>{card[lang][1]}</p>
      </details>)}
      <p className="mt-3 break-words text-sm">
        <a className="underline" href="https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/"><bdi>IAS 16: 6–7, 15–20, 20A</bdi></a>
        {" · "}
        <a className="underline" href="https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/"><bdi>IAS 2</bdi></a>
        {" · "}
        <a className="underline" href="https://www.ifrs.org/issued-standards/list-of-standards/ias-37-provisions-contingent-liabilities-and-contingent-assets/"><bdi>IAS 37</bdi></a>
        {" · "}
        <a className="underline" href="https://www.ifrs.org/issued-standards/list-of-standards/ifric-1-changes-in-existing-decommissioning-restoration-and-similar-liabilities/"><bdi>IFRIC 1</bdi></a>
        {" · "}{t("مثال تعليمي، لا معالجة لحالة حقيقية.", "Educational example, not advice for a real transaction.")}
      </p>
    </section>
  );
}
