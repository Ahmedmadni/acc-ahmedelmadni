import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Globe, ShoppingBag, Smartphone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
    <motion.div
      className="mt-10 border-t border-hairline text-ink"
      dir={ar ? "rtl" : "ltr"}
      initial={m.reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={m.reveal}
    >
      <Accordion type="single" collapsible>
        {DIGITAL_SERVICE_DETAILS.map((service, index) => {
          const Icon = icons[service.serviceId];
          return (
            <AccordionItem
              key={service.serviceId}
              value={service.serviceId}
              id={`service-${service.serviceId}`}
              className="scroll-mt-24 border-hairline"
            >
              <AccordionTrigger className="gap-4 py-6 text-start hover:no-underline hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset sm:py-7 motion-reduce:transition-none [&>svg]:size-5 [&>svg]:text-brand [&>svg]:motion-reduce:transition-none">
                <span className="flex min-w-0 items-center gap-4 sm:gap-6">
                  <span className="hidden font-mono text-xs text-ink-muted sm:block" dir="ltr">
                    0{index + 1}
                  </span>
                  <Icon className="size-6 shrink-0 text-brand" aria-hidden="true" />
                  <span
                    id={`${service.serviceId}-heading`}
                    className="font-display text-xl font-bold leading-relaxed sm:text-2xl"
                  >
                    {service.title[lang]}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent
                className="pb-7 sm:pb-9"
                style={m.reduce ? { animation: "none" } : undefined}
              >
                <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
                  <div className="min-w-0">
                    <p className="max-w-lg text-sm leading-7 text-ink-muted">
                      {service.intro[lang]}
                    </p>
                    <Button
                      asChild
                      variant="editorial"
                      size="lg"
                      className="mt-5 h-auto min-h-12 whitespace-normal border border-brand/50 px-5 py-3"
                    >
                      <Link to="/request-service" search={{ service: service.serviceId }}>
                        {ar ? "اطلب الخدمة" : "Request this service"}
                        <Arrow aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                  <div className="min-w-0">
                    <ul className="grid gap-x-6 sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature.en}
                          className="flex items-start gap-3 py-2 text-sm leading-7"
                        >
                          <Check
                            className="mt-1.5 size-3.5 shrink-0 text-brand"
                            aria-hidden="true"
                          />
                          <span>{feature[lang]}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 border-t border-hairline pt-4">
                      <h4 className="text-xs font-semibold text-brand">
                        {ar ? "نطاق العمل" : "Project scope"}
                      </h4>
                      <p className="mt-2 text-xs leading-6 text-ink-muted">{service.scope[lang]}</p>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </motion.div>
  );
}
