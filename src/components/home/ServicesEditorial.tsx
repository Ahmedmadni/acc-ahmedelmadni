import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowUpLeft, ArrowUpRight, BarChart3, Calculator, FileText, Landmark, Lightbulb, PieChart } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";
import { useMotionSafe } from "@/lib/motion";
import { playClick, playHover } from "@/lib/sound";
import type { ServiceItem } from "@/components/home/ServiceModal";
import { DIGITAL_SERVICE_DETAILS } from "@/data/digital-service-details";

const icons = [BarChart3, Calculator, FileText, Landmark, Lightbulb, PieChart];

export function ServicesEditorial({ lang, onOpen }: { lang: Lang; onOpen: (s: ServiceItem) => void }) {
  const ar = lang === "ar";
  const m = useMotionSafe();
  const Arrow = ar ? ArrowUpLeft : ArrowUpRight;
  const services = t.services.items.filter(s => !DIGITAL_SERVICE_DETAILS.some(d => d.serviceId === s.requestServiceId));
  return (
    <section id="services" aria-labelledby="financial-services-heading" dir={ar ? "rtl" : "ltr"} className="section-statement dark-motif relative overflow-hidden bg-surface py-12 sm:py-16 lg:py-20">
      <div className="relative mx-auto w-full max-w-[80rem] px-4 sm:px-8 lg:px-12">
        <motion.div initial={m.reduce ? false : "hidden"} whileInView="visible" viewport={{once:true,amount:0.2}} variants={m.reveal} className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-[#c9a986]">{ar ? "الخدمات المحاسبية والمالية" : "Accounting & finance services"}</p>
            <h2 id="financial-services-heading" className="font-display mt-2 text-3xl font-bold text-[#FCFBF9] sm:text-4xl">{ar ? "من الأرقام إلى القرار" : "From numbers to decisions"}</h2>
            <p className="mt-3 text-sm leading-7 text-white/70">{ar ? "خدمات محاسبية متكاملة تساعدك على فهم الأداء المالي وتنظيم أعمالك واتخاذ قرارات مدروسة." : "Accounting services that help you understand financial performance, organise your business and make informed decisions."}</p>
          </div>
          <Link to="/services" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#A88765]/50 px-5 text-sm font-bold text-[#FCFBF9] hover:bg-[#A88765]/15 focus-visible:outline-2 focus-visible:outline-[#c9a986]">
            {ar ? "عرض جميع الخدمات" : "View all services"}<Arrow className="size-4 text-[#c9a986]" aria-hidden="true"/>
          </Link>
        </motion.div>
        <motion.div initial={m.reduce ? false : "hidden"} whileInView="visible" viewport={{once:true,amount:0.1}} variants={m.staggerParent} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s,i) => {
            const Icon = icons[i] ?? BarChart3;
            return (
              <motion.article key={s.requestServiceId} variants={m.staggerChild} className="min-w-0">
                <button type="button" data-financial-service={s.requestServiceId} onClick={()=>{playClick();onOpen(s);}} onMouseEnter={playHover} aria-label={s[lang] + " — " + t.services.learn[lang]} className="group relative flex h-full min-h-[172px] w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#24211e] p-5 text-start transition-[border-color,background-color,transform] duration-300 hover:border-[#c9a986]/65 hover:bg-[#2c2722] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a986] motion-safe:hover:-translate-y-1 motion-reduce:transition-none">
                  <span className="flex w-full items-center justify-between gap-3">
                    <span className="grid size-11 place-items-center rounded-xl border border-[#c9a986]/30 bg-[#c9a986]/10 text-[#d8bd9c]"><Icon className="size-5" aria-hidden="true"/></span>
                    <span className="font-mono text-xs tabular-nums text-[#c9a986]" dir="ltr">{String(i+1).padStart(2,"0")}</span>
                  </span>
                  <h3 className="font-display mt-4 text-base font-bold leading-7 text-[#FCFBF9]">{s[lang]}</h3>
                  <p className="mt-1 flex-1 text-sm leading-6 text-white/65">{s.d[lang]}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#d8bd9c]">{t.services.learn[lang]}<Arrow className="size-4" aria-hidden="true"/></span>
                </button>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
