import { Link } from "@tanstack/react-router";
import type { PointerEvent } from "react";
import "./digital-service-showcase.css";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Globe, ShoppingBag, Smartphone, Sparkles } from "lucide-react";
import { DIGITAL_SERVICE_DETAILS, type DigitalServiceDetail } from "@/data/digital-service-details";
import type { Lang } from "@/lib/i18n";
import { useMotionSafe } from "@/lib/motion";

const icons = {
  "website-design": Globe,
  "mobile-app-design": Smartphone,
  "ecommerce-design": ShoppingBag,
};

const shortLabels = {
  "website-design": {ar:"WEB / UX",en:"WEB / UX"},
  "mobile-app-design": {ar:"APP / UI",en:"APP / UI"},
  "ecommerce-design": {ar:"STORE / OPS",en:"STORE / OPS"},
};

/** Pointer effects are scoped to the illustration; no React render per pointer move. */
function updatePreview(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse" || !window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
  target.style.setProperty("--preview-x", `${x * 100}%`);
  target.style.setProperty("--preview-y", `${y * 100}%`);
  target.style.setProperty("--preview-rx", `${(0.5 - y) * 12}deg`);
  target.style.setProperty("--preview-ry", `${(x - 0.5) * 16}deg`);
  target.dataset.previewActive = "true";
}

function resetPreview(event: PointerEvent<HTMLDivElement>) {
  const target = event.currentTarget;
  for (const name of ["--preview-x", "--preview-y", "--preview-rx", "--preview-ry"]) target.style.removeProperty(name);
  delete target.dataset.previewActive;
}

/** Small vector-only illustrations: no image requests, canvas loops or new dependencies. */
function ServicePreview({id}: {id: DigitalServiceDetail["serviceId"]}) {
  return (
    <div aria-hidden="true" data-service-preview onPointerMove={updatePreview} onPointerLeave={resetPreview} onPointerCancel={resetPreview} className="digital-service-preview relative isolate flex h-32 items-center justify-center overflow-hidden rounded-xl border border-[#c9a986]/15 bg-[#171513] sm:h-40">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,134,0.20),transparent_65%)]"/>
      <div className="digital-service-spotlight pointer-events-none absolute inset-0" />
      <div className="absolute inset-x-[12%] bottom-5 h-8 rounded-[50%] border border-[#c9a986]/35 bg-[#c9a986]/5 transition-transform duration-500 motion-safe:group-hover:scale-110 motion-reduce:transition-none"/>
      <svg viewBox="0 0 260 150" fill="none" className="digital-service-device pointer-events-none relative z-10 h-full max-w-full">
        {id==="website-design" ? (
          <g transform="translate(38 24)">
            <rect width="184" height="98" rx="8" fill="#24211e" stroke="#c9a986" strokeWidth="1.5"/>
            <path d="M1 18H183" stroke="#c9a986" strokeOpacity=".5"/>
            {[12,21,30].map(x=><circle key={x} cx={x} cy="9" r="2" fill="#c9a986"/>)}
            <rect x="12" y="28" width="160" height="32" rx="4" fill="#c9a986" fillOpacity=".14"/>
            <path d="M24 39h70M24 48h45" stroke="#d8bd9c" strokeWidth="3" strokeLinecap="round"/>
            <path d="m116 50 16-12 12 8 16-12" stroke="#c9a986" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            {[12,67,122].map(x=><rect key={x} x={x} y="69" width="50" height="18" rx="3" fill="#c9a986" fillOpacity=".18" stroke="#c9a986" strokeOpacity=".3"/>)}
            <path d="M-12 104H196l-12 5H0l-12-5Z" fill="#9c7954"/>
          </g>
        ) : id==="mobile-app-design" ? (
          <g>
            <ellipse cx="130" cy="86" rx="82" ry="23" stroke="#c9a986" strokeOpacity=".35" strokeDasharray="5 5"/>
            <g transform="translate(98 10)">
              <rect width="64" height="128" rx="13" fill="#24211e" stroke="#d8bd9c" strokeWidth="1.7"/>
              <rect x="23" y="7" width="18" height="4" rx="2" fill="#c9a986"/>
              <rect x="8" y="20" width="48" height="40" rx="5" fill="#c9a986" fillOpacity=".13"/>
              <path d="M16 49V39M24 49V32M32 49V42M40 49V28M48 49V34" stroke="#d8bd9c" strokeWidth="4" strokeLinecap="round"/>
              {[0,1,2,3].map(i=><rect key={i} x={9+(i%2)*25} y={68+Math.floor(i/2)*21} width="21" height="17" rx="4" fill="#c9a986" fillOpacity=".23" stroke="#c9a986" strokeOpacity=".3"/>)}
              <path d="M24 119h16" stroke="#d8bd9c" strokeWidth="2" strokeLinecap="round"/>
            </g>
          </g>
        ) : (
          <g transform="translate(47 22)">
            <rect width="166" height="103" rx="8" fill="#24211e" stroke="#c9a986" strokeWidth="1.5"/>
            <path d="M0 20H166" stroke="#c9a986" strokeOpacity=".5"/>
            <path d="M12 10h42" stroke="#d8bd9c" strokeWidth="3" strokeLinecap="round"/>
            <path d="M138 7h3l3 8h11l3-7h-16" stroke="#d8bd9c" strokeWidth="1.5" strokeLinejoin="round"/>
            {[12,64,116].map((x,i)=><g key={x}><rect x={x} y="30" width="39" height="42" rx="4" fill="#c9a986" fillOpacity=".12" stroke="#c9a986" strokeOpacity=".4"/><path d={`M${x+11} 46h17v16h-17z M${x+15} 46v-4a4.5 4.5 0 0 1 9 0v4`} stroke="#d8bd9c" strokeWidth="1.6"/><rect x={x} y="78" width={24+i*3} height="4" rx="2" fill="#c9a986" fillOpacity=".7"/><rect x={x} y="88" width="39" height="5" rx="2" fill="#c9a986" fillOpacity=".35"/></g>)}
          </g>
        )}
      </svg>
    </div>
  );
}

export function DigitalServiceDetails({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  const m = useMotionSafe();
  const Arrow = ar ? ArrowLeft : ArrowRight;
  return (
    <section id="digital-services" aria-labelledby="digital-services-heading" dir={ar ? "rtl" : "ltr"} className="section-statement relative isolate overflow-hidden bg-[#151412] py-12 text-[#FCFBF9] sm:py-16 lg:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(168,135,101,0.17),transparent_55%)]"/>
      <div className="relative mx-auto w-full max-w-[80rem] px-4 sm:px-8 lg:px-12">
        <div aria-hidden="true" className="digital-service-handoff mx-auto mb-6 flex max-w-md items-center gap-3"><span/><Sparkles className="size-4 shrink-0 text-[#c9a986]"/><span/></div>
        <motion.header initial={m.reduce?false:"hidden"} whileInView="visible" viewport={{once:true,amount:0.2}} variants={m.reveal} className="mx-auto mb-8 max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#d8bd9c]"><Sparkles className="size-4" aria-hidden="true"/>{ar?"من الفكرة إلى التنفيذ":"From idea to implementation"}</p>
          <h2 id="digital-services-heading" className="font-display mt-3 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{ar?"حلول رقمية":"Digital solutions"} <span className="text-[#c9a986]">{ar?"متكاملة":"built for you"}</span></h2>
          <p className="mt-4 text-sm leading-7 text-white/70 sm:text-base">{ar?"أطوّر مواقع وتطبيقات ومتاجر إلكترونية تجمع بين تجربة الاستخدام الواضحة والفهم المالي والتشغيلي لاحتياجات مشروعك.":"I develop websites, apps and online stores that combine clear user experiences with an understanding of your financial and operational needs."}</p>
        </motion.header>
        <motion.div initial={m.reduce?false:"hidden"} whileInView="visible" viewport={{once:true,amount:0.1}} variants={m.staggerParent} className="grid gap-4 md:grid-cols-3">
          {DIGITAL_SERVICE_DETAILS.map((service,index)=>{
            const Icon=icons[service.serviceId];
            return (
              <motion.article key={service.serviceId} variants={m.staggerChild} id={`service-${service.serviceId}`} data-digital-service={service.serviceId} className="group relative flex min-w-0 scroll-mt-24 flex-col rounded-2xl border border-[#c9a986]/25 bg-[#211e1b] p-4 transition-[border-color,box-shadow,transform] duration-500 hover:border-[#c9a986]/80 hover:shadow-[0_12px_45px_-20px_rgba(201,169,134,0.6)] focus-within:border-[#c9a986]/80 motion-safe:hover:-translate-y-1 motion-reduce:transition-none sm:p-5">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="grid size-10 place-items-center rounded-xl border border-[#c9a986]/35 bg-[#c9a986]/10 text-[#d8bd9c]"><Icon className="size-5" aria-hidden="true"/></span>
                  <span dir="ltr" className="font-mono text-[10px] tracking-wider text-[#c9a986]">0{index+1} · {shortLabels[service.serviceId][lang]}</span>
                </div>
                <ServicePreview id={service.serviceId}/>
                <h3 id={`${service.serviceId}-heading`} className="font-display mt-5 text-xl font-bold leading-8 text-[#FCFBF9]">{service.title[lang]}</h3>
                <p className="mt-2 text-sm leading-7 text-white/70">{service.intro[lang]}</p>
                <ul className="mt-4 flex-1 space-y-2 border-t border-white/10 pt-4">
                  {service.features.map(feature=><li key={feature.en} className="flex items-start gap-2 text-xs leading-6 text-[#e5dcd2]"><Check className="mt-1 size-4 shrink-0 text-[#c9a986]" aria-hidden="true"/><span>{feature[lang]}</span></li>)}
                </ul>
                <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-6 text-white/60"><span className="font-bold text-[#d8bd9c]">{ar?"نطاق العمل: ":"Scope: "}</span>{service.scope[lang]}</p>
                <Link to="/request-service" search={{service:service.serviceId}} className="digital-service-cta mt-5 flex min-h-12 items-center justify-between gap-2 rounded-xl border border-[#c9a986]/50 bg-[#c9a986]/10 px-4 py-3 text-sm font-bold text-[#f5e1ca] transition-colors hover:bg-[#c9a986] hover:text-[#171513] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a986] motion-reduce:transition-none">{ar?"اطلب الخدمة":"Request this service"}<Arrow className="size-4 shrink-0" aria-hidden="true"/></Link>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
