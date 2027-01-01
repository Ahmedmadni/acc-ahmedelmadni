import { useId } from "react";
import type { Lang } from "@/lib/i18n";
import {
  ZAKAT_GUIDE_URL,
  ZAKAT_PERIOD_KINDS,
  ZAKAT_REGULATION_URL,
  zakatForPeriod,
  type ZakatPeriodInput,
} from "@/lib/tax/zakat-period";

const field =
  "block w-full min-w-0 rounded-lg border border-[#d7aa52]/35 bg-[var(--bg-surface)] px-2.5 py-2 text-sm text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-[#d7aa52]";

export const ZAKAT_ESTIMATE_NOTICE = {
  ar: "النتائج تقديرية وتخضع للمراجعة المهنية. لا يغطي المحاكي الحالات الخاصة مثل الاندماج أو مكلفي التقديري.",
  en: "Estimates are subject to professional review. The simulator does not cover special cases such as mergers or deemed-assessment taxpayers.",
};

export const ZAKAT_PERIOD_LABELS = {
  hijri: { ar: "سنة هجرية كاملة", en: "Full Hijri year" },
  other: { ar: "سنة غير هجرية أو فترة انتقالية", en: "Non-Hijri year or transition period" },
  opening: {
    ar: "فترة بداية النشاط (ليست سنة هجرية كاملة)",
    en: "Opening period (not a full Hijri year)",
  },
  closing: {
    ar: "فترة نهاية النشاط (ليست سنة هجرية كاملة)",
    en: "Closing period (not a full Hijri year)",
  },
};

export function formatZakatRate(ratePct: number, lang: Lang) {
  return new Intl.NumberFormat(lang === "ar" ? "ar-SA" : "en-US", {
    style: "percent",
    maximumFractionDigits: 6,
    numberingSystem: "latn",
  }).format(ratePct / 100);
}

export function ZakatPeriodFields({
  lang,
  value,
  onChange,
}: {
  lang: Lang;
  value: ZakatPeriodInput;
  onChange: (next: ZakatPeriodInput) => void;
}) {
  const id = useId();
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);
  const result = zakatForPeriod(value);
  const info = result.ok
    ? {
        hijri: t("سنة هجرية كاملة", "Full Hijri year"),
        dayCount: t("احتساب بالأيام الفعلية", "Actual-day calculation"),
        shortOpening: t(
          "فترة أقل من 354 يوماً في بداية النشاط: تخضع للزكاة بالأيام الفعلية",
          "Opening period under 354 days: assessed on actual days",
        ),
        shortClosing: t(
          "فترة أقل من 354 يوماً في نهاية النشاط: لا تخضع لجباية الزكاة",
          "Closing period under 354 days: not subject to Zakat collection",
        ),
      }[result.basis]
    : {
        missing: t(
          "أدخل تاريخي البداية والنهاية واختر نوع الفترة لحساب التقدير.",
          "Enter both dates and select the period type to calculate an estimate.",
        ),
        invalid: t(
          "أدخل تاريخين صحيحين، ولا تجعل النهاية قبل البداية.",
          "Enter valid dates. The end date cannot precede the start date.",
        ),
        earlier: t(
          "هذا المحاكي لا يغطي الفترات التي تبدأ قبل 2024؛ راجع اللائحة المطبقة على فترتك.",
          "This simulator does not cover periods starting before 2024; check the rules for your period.",
        ),
        unsupportedLength: t(
          "هذا المحاكي يدعم الفترات حتى سنتين فقط. راجع مختصاً للفترات الأطول.",
          "This simulator supports periods up to two years. Consult a professional for longer periods.",
        ),
        hijriLength: t(
          "السنة الهجرية الكاملة 354 أو 355 يوماً. تحقق من التواريخ أو غيّر نوع الفترة.",
          "A full Hijri year has 354 or 355 days. Check the dates or change the period type.",
        ),
      }[result.reason];

  return (
    <fieldset className="min-w-0 rounded-xl border border-[#d7aa52]/35 bg-white/[0.04] p-3 text-sm text-[var(--fg)]">
      <legend className="px-1 font-bold">{t("الفترة الزكوية", "Zakat period")}</legend>
      <p id={`${id}-help`} className="mb-3 text-xs leading-5 text-[var(--fg-soft)]">
        {t(
          "أدخل التاريخين بالميلادي، حتى لو كانت السنة المالية هجرية. يُحتسب يوما البداية والنهاية.",
          "Use Gregorian dates, even for a Hijri financial year. The first and last days are both counted.",
        )}
      </p>
      <div className="grid grid-cols-2 gap-2.5">
        <label className="grid min-w-0 gap-1 text-xs font-bold">
          {t("بداية الفترة", "Period start")}
          <input
            className={field}
            type="date"
            dir="ltr"
            value={value.start}
            aria-describedby={`${id}-help`}
            onChange={(e) => onChange({ ...value, start: e.target.value })}
          />
        </label>
        <label className="grid min-w-0 gap-1 text-xs font-bold">
          {t("نهاية الفترة", "Period end")}
          <input
            className={field}
            type="date"
            dir="ltr"
            value={value.end}
            aria-describedby={`${id}-help`}
            onChange={(e) => onChange({ ...value, end: e.target.value })}
          />
        </label>
        <label className="col-span-2 grid min-w-0 gap-1 text-xs font-bold">
          {t("نوع الفترة", "Period type")}
          <select
            className={field}
            value={value.kind}
            onChange={(e) =>
              onChange({ ...value, kind: e.target.value as ZakatPeriodInput["kind"] })
            }
          >
            <option value="">{t("اختر نوع الفترة", "Select period type")}</option>
            {ZAKAT_PERIOD_KINDS.map((kind) => (
              <option key={kind} value={kind}>
                {ZAKAT_PERIOD_LABELS[kind][lang]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div aria-live="polite" className="mt-3 space-y-1 text-xs leading-5">
        {result.ok && (
          <p className="font-bold">
            {t("النسبة المطبقة", "Applied rate")}:{" "}
            <bdi>{formatZakatRate(result.ratePct, lang)}</bdi>
            {" · "}
            <bdi>{result.days}</bdi> {t("يوماً", "days")}
          </p>
        )}
        <p>{info}</p>
        {result.ok && (result.basis === "dayCount" || result.basis === "shortOpening") && (
          <p>
            <bdi dir="ltr">(2.5% ÷ 354) × {result.days}</bdi>
          </p>
        )}
      </div>
      <p className="mt-2 text-xs leading-5 text-[var(--fg-soft)]">{ZAKAT_ESTIMATE_NOTICE[lang]}</p>
      <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs">
        <a
          className="underline underline-offset-4"
          href={ZAKAT_REGULATION_URL}
          target="_blank"
          rel="noreferrer"
        >
          {t("لائحة جباية الزكاة: المادة", "Zakat regulations: Article")}{" "}
          <bdi>{result.ok ? result.rule : "15"}</bdi>
        </a>
        <a
          className="underline underline-offset-4"
          href={ZAKAT_GUIDE_URL}
          target="_blank"
          rel="noreferrer"
        >
          {t("الدليل الإرشادي، 5.4.2", "General guideline, 5.4.2")}
        </a>
      </p>
    </fieldset>
  );
}
