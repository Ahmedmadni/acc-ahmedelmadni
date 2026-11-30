import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Globe, ShoppingBag, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DIGITAL_SERVICE_DETAILS } from "@/data/digital-service-details";
import type { Lang } from "@/lib/i18n";
import { useMotionSafe } from "@/lib/motion";

const icons = {
  "website-design": Globe,
  "mobile-app-design": Smartphone,
  "ecommerce-design": ShoppingBag,
};

export function DigitalServiceDetails({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  const m = useMotionSafe();
  const Arrow = ar ? ArrowLeft : ArrowRight;

  return (
    <div className="mt-12" dir={ar ? "rtl" : "ltr"}>
      {DIGITAL_SERVICE_DETAILS.map((service, index) => {
        const Icon = icons[service.serviceId];
        return (
          <motion.section
            key={service.serviceId}
            id={`service-${service.serviceId}`}
            aria-labelledby={`${service.serviceId}-heading`}
            initial={m.reduce ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={m.reveal}
            className="scroll-mt-24 border-t border-hairline py-10 text-ink sm:py-14"
          >
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
              <div className="min-w-0">
                <div className="mb-5 flex items-center gap-3 text-brand">
                  <Icon className="size-7" aria-hidden="true" />
                  <span className="font-mono text-xs" dir="ltr">
                    0{index + 1} / DIGITAL
                  </span>
                </div>
                <h3
                  id={`${service.serviceId}-heading`}
                  className="font-display text-2xl font-bold leading-relaxed sm:text-3xl"
                >
                  {service.title[lang]}
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-8 text-ink-muted sm:text-base">
                  {service.intro[lang]}
                </p>
                <div className="mt-7 border-s-2 border-brand ps-4">
                  <p className="text-xs text-ink-muted">{ar ? "السعر" : "Price"}</p>
                  <p className="mt-1 text-lg font-semibold">
                    {ar ? "اطلب عرض سعر" : "Request a quote"}
                  </p>
                  <p className="mt-2 text-xs leading-6 text-ink-muted">
                    {ar
                      ? "لم تُعلن أسعار ثابتة لهذه الخدمة بعد."
                      : "Fixed prices for this service have not been published yet."}
                  </p>
                </div>
                <Button
                  asChild
                  variant="editorial"
                  size="lg"
                  className="mt-6 h-auto min-h-12 whitespace-normal border border-brand/50 px-5 py-3"
                >
                  <Link to="/request-service" search={{ service: service.serviceId }}>
                    {ar ? "اطلب عرض سعر لمشروعك" : "Get a quote for your project"}
                    <Arrow aria-hidden="true" />
                  </Link>
                </Button>
              </div>
              <div className="min-w-0 lg:pt-2">
                <h4 className="mb-4 text-sm font-semibold text-brand">
                  {ar ? "تفاصيل الخدمة" : "Service details"}
                </h4>
                <ul className="grid gap-x-6 sm:grid-cols-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature.en}
                      className="flex items-start gap-3 border-b border-hairline py-4 text-sm leading-7"
                    >
                      <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                      <span>{feature[lang]}</span>
                    </li>
                  ))}
                </ul>
                <h4 className="mt-6 text-sm font-semibold">
                  {ar ? "ما الذي يحدد تكلفة مشروعك؟" : "What determines your project cost?"}
                </h4>
                <p className="mt-2 text-sm leading-7 text-ink-muted">{service.scope[lang]}</p>
                <p className="mt-3 text-xs leading-6 text-ink-muted">
                  {ar
                    ? "يتحدد ما يشمله العرض قبل التنفيذ. تُوضّح تكاليف النطاق والاستضافة واشتراكات المنصات والخدمات الخارجية بصورة مستقلة عند الحاجة."
                    : "The included deliverables are agreed before implementation. Domain, hosting, platform subscriptions and external service costs are itemised separately where needed."}
                </p>
              </div>
            </div>
          </motion.section>
        );
      })}
    </div>
  );
}
