import { createFileRoute } from "@tanstack/react-router";
import { normalizeServiceId } from "@/lib/service-search";

export const Route = createFileRoute("/request-service")({
  validateSearch: (search: Record<string, unknown>): { service?: string } => ({
    service: normalizeServiceId(search.service),
  }),
  head: () => ({
    meta: [
      { title: "طلب خدمة | أحمد المدني - Senior Accountant" },
      {
        name: "description",
        content: "اطلب خدمة محاسبية أو استشارية أو تصميم موقع — أدخل التفاصيل وسأتواصل معك مباشرة.",
      },
      { property: "og:title", content: "طلب خدمة | أحمد المدني" },
      {
        property: "og:description",
        content: "نموذج طلب خدمة احترافي — اختر الخدمة وأدخل تفاصيلك ليتواصل معك مباشرة.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://ahmedelmadni.com/request-service" },
    ],
    links: [{ rel: "canonical", href: "https://ahmedelmadni.com/request-service" }],
  }),
});
