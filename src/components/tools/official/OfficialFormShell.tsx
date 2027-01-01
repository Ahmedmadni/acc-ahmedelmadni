import type { Lang } from "@/lib/i18n";

const inputCls =
  "w-full rounded-md border border-[#d7aa52]/30 bg-white/[0.04] px-2.5 py-1.5 text-sm text-[var(--fg)] outline-none focus:border-[#d7aa52]/70 focus:ring-2 focus:ring-[#d7aa52]/20";

export interface EntityHeader {
  financialNo: string;
  branch: string;
  tradeName: string;
  saudiOwnership: number; // %
  nonSaudiOwnership: number;
  activity: string;
  email: string;
  phone: string;
  address: string;
  fyFrom: string;
  fyTo: string;
}

export const DEFAULT_ENTITY: EntityHeader = {
  financialNo: "",
  branch: "",
  tradeName: "",
  saudiOwnership: 100,
  nonSaudiOwnership: 0,
  activity: "",
  email: "",
  phone: "",
  address: "",
  fyFrom: "",
  fyTo: "",
};

export const ZATCA_URL = "https://zatca.gov.sa";

export const DECLARATION_DRAFT_NOTICE = {
  ar: "محاكي مستقل لإعداد مسودة الإقرار. لا يرسل الإقرار للهيئة ولا يصدر فاتورة سداد.",
  en: "Independent simulator for preparing a draft return. It does not file with ZATCA or issue a SADAD invoice.",
};

export function DraftToolBanner({
  lang,
  titleAr,
  titleEn,
  notice,
  authorityLink = false,
}: {
  lang: Lang;
  titleAr: string;
  titleEn: string;
  notice: Record<Lang, string>;
  authorityLink?: boolean;
}) {
  return (
    <div className="mb-5 rounded-xl border border-[#d7aa52]/40 bg-[#0a2540] p-4">
      <h2 className="text-lg font-extrabold text-[#f3d28a] md:text-xl">
        {lang === "ar" ? titleAr : titleEn}
      </h2>
      <p className="mt-1 text-sm text-[var(--fg)]">{notice[lang]}</p>
      {authorityLink && (
        <a
          href={ZATCA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block text-sm font-semibold text-[#f3d28a] underline underline-offset-4 print:text-[#8a5a13]"
        >
          {lang === "ar" ? "موقع هيئة الزكاة والضريبة والجمارك" : "Visit the ZATCA website"}
        </a>
      )}
    </div>
  );
}

export function EntityHeaderForm({
  value,
  onChange,
  lang,
  showFinancialDates = true,
}: {
  value: EntityHeader;
  onChange: (v: EntityHeader) => void;
  lang: Lang;
  showFinancialDates?: boolean;
}) {
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);
  const set = <K extends keyof EntityHeader>(k: K, v: EntityHeader[K]) =>
    onChange({ ...value, [k]: v });

  return (
    <SectionCard title={t("بيانات المنشأة", "Entity Information")}>
      <div data-official-entity-grid className="grid gap-3 md:grid-cols-3">
        <Field label={t("الرقم المالي", "Financial Number")}>
          <input
            dir="ltr"
            className={inputCls}
            value={value.financialNo}
            onChange={(e) => set("financialNo", e.target.value)}
          />
        </Field>
        <Field label={t("الفرع", "Branch")}>
          <input
            dir="ltr"
            className={inputCls}
            value={value.branch}
            onChange={(e) => set("branch", e.target.value)}
          />
        </Field>
        <Field label={t("الاسم التجاري", "Trade Name")}>
          <input
            style={{ unicodeBidi: "plaintext" }}
            className={inputCls}
            value={value.tradeName}
            onChange={(e) => set("tradeName", e.target.value)}
          />
        </Field>
        <Field label={t("نسبة الشركاء السعوديين %", "Saudi Owners %")}>
          <input
            type="number"
            dir="ltr"
            className={inputCls}
            value={value.saudiOwnership}
            onChange={(e) => set("saudiOwnership", +e.target.value)}
          />
        </Field>
        <Field label={t("نسبة الشركاء غير السعوديين %", "Non-Saudi Owners %")}>
          <input
            type="number"
            dir="ltr"
            className={inputCls}
            value={value.nonSaudiOwnership}
            onChange={(e) => set("nonSaudiOwnership", +e.target.value)}
          />
        </Field>
        <Field label={t("النشاط الرئيسي", "Main Activity")}>
          <input
            style={{ unicodeBidi: "plaintext" }}
            className={inputCls}
            value={value.activity}
            onChange={(e) => set("activity", e.target.value)}
          />
        </Field>
        <Field label={t("البريد الإلكتروني", "Email")}>
          <input
            dir="ltr"
            className={inputCls}
            value={value.email}
            onChange={(e) => set("email", e.target.value)}
          />
        </Field>
        <Field label={t("الهاتف", "Phone")}>
          <input
            dir="ltr"
            className={inputCls}
            value={value.phone}
            onChange={(e) => set("phone", e.target.value)}
          />
        </Field>
        <Field label={t("العنوان", "Address")}>
          <input
            style={{ unicodeBidi: "plaintext" }}
            className={inputCls}
            value={value.address}
            onChange={(e) => set("address", e.target.value)}
          />
        </Field>
        {showFinancialDates && (
          <>
            <Field label={t("السنة المالية من", "FY From")}>
              <input
                type="date"
                className={inputCls}
                value={value.fyFrom}
                onChange={(e) => set("fyFrom", e.target.value)}
              />
            </Field>
            <Field label={t("السنة المالية إلى", "FY To")}>
              <input
                type="date"
                className={inputCls}
                value={value.fyTo}
                onChange={(e) => set("fyTo", e.target.value)}
              />
            </Field>
          </>
        )}
      </div>
    </SectionCard>
  );
}

export function SectionCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-[#d7aa52]/30 bg-white/[0.02]">
      <header className="border-b border-[#d7aa52]/30 bg-gradient-to-l from-[#d7aa52]/15 to-transparent px-4 py-2">
        <h3 className="text-sm font-extrabold text-[#f3d28a]">{title}</h3>
        {subtitle ? <p className="text-[11px] text-[var(--fg-soft)]">{subtitle}</p> : null}
      </header>
      <div className="p-4">{children}</div>
    </section>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-bold text-[#f3d28a]/90">{label}</span>
      {children}
    </label>
  );
}

export function MoneyRow({
  label,
  value,
  onChange,
  applies,
  onApplies,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  applies?: boolean;
  onApplies?: (v: boolean) => void;
}) {
  const disabled = applies === false;
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-white/5 py-1.5 last:border-b-0">
      <div className="flex-1 text-xs text-[var(--fg)]">{label}</div>
      {onApplies && (
        <div className="flex items-center gap-2 text-[10px] text-[var(--fg-soft)]">
          <label className="inline-flex items-center gap-1">
            <input
              type="radio"
              checked={applies !== false}
              onChange={() => onApplies(true)}
              className="accent-[#d7aa52]"
            />
            ينطبق
          </label>
          <label className="inline-flex items-center gap-1">
            <input
              type="radio"
              checked={applies === false}
              onChange={() => onApplies(false)}
              className="accent-[#d7aa52]"
            />
            لا ينطبق
          </label>
        </div>
      )}
      <input
        type="number"
        dir="ltr"
        disabled={disabled}
        value={disabled ? 0 : Number.isFinite(value) ? value : 0}
        onChange={(e) => onChange(+e.target.value)}
        className="w-36 rounded-md border border-[#d7aa52]/30 bg-white/[0.04] px-2 py-1 text-right text-sm tabular-nums text-[var(--fg)] outline-none focus:border-[#d7aa52]/70 focus:ring-2 focus:ring-[#d7aa52]/20 disabled:opacity-40"
      />
    </div>
  );
}

export function TotalRow({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <div
      className={`mt-2 flex items-center justify-between rounded-md border px-3 py-2 ${
        highlight
          ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-100"
          : "border-[#d7aa52]/40 bg-[#d7aa52]/10 text-[#f3d28a]"
      }`}
    >
      <span className="text-xs font-extrabold">{label}</span>
      <span dir="ltr" className="tabular-nums text-base font-extrabold">
        {value.toLocaleString("ar-SA", { maximumFractionDigits: 2, numberingSystem: "latn" })}
      </span>
    </div>
  );
}
