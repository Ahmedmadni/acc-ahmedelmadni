import { Link } from "@tanstack/react-router";
import type { Lang } from "@/lib/i18n";

// Deliberately lightweight: the homepage footer would pull the whole site chrome
// into every library bundle (including the CMA page's transfer budget).
const CONTACTS = [
  { href: "tel:+966560409811", ar: "+966 56 040 9811", en: "+966 56 040 9811" },
  { href: "https://wa.me/966560409811", ar: "واتساب", en: "WhatsApp" },
  { href: "mailto:elmadnim@gmail.com", ar: "البريد الإلكتروني", en: "Email" },
] as const;

const linkClass =
  "inline-flex min-h-11 items-center text-sm text-[#D8D1C8] no-underline hover:text-[#E1C5A4]";

export function LibraryFooter({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  return (
    <footer
      data-library-footer
      className="mt-10 border-t border-[#A88765]/20 px-4 pb-24 pt-6 print:hidden"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Link to="/" className={linkClass}>
          {ar ? "أحمد المدني — خدمات مالية ومحاسبية" : "Ahmed Elmadani — Accounting Services"}
        </Link>
        <ul className="flex flex-wrap gap-x-5">
          {CONTACTS.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={linkClass} dir="ltr">
                {item[lang]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
