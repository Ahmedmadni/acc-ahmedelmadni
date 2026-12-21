import { createFileRoute } from "@tanstack/react-router";
import profileImg from "@/assets/profile.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "أحمد المدني | محاسب أول - Senior Accountant in Riyadh" },
      {
        name: "description",
        content:
          "موقع أحمد المدني — محاسب أول ومستشار مالي بالرياض. خدمات محاسبة وتقارير مالية وتحليل تكاليف وفق IFRS ومتطلبات ZATCA.",
      },
      { property: "og:url", content: "https://ahmedelmadni.com/" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "أحمد المدني | خبرة محاسبية بعقلية رقمية" },
      {
        property: "og:description",
        content:
          "خبرة في المحاسبة والتقارير المالية، مع الفايب كودينج وتصميم المواقع والتطبيقات لإنتاج مخرجات دقيقة وسهلة الفهم.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://ahmedelmadni.com/" },
      { rel: "preload", as: "image", href: profileImg, fetchPriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "ما هي الخدمات التي يقدمها أحمد المدني؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "إعداد التقارير المالية، محاسبة التكاليف، الإقرارات الزكوية والضريبية، تطبيق معايير IFRS، وإعداد القوائم المالية الختامية.",
              },
            },
            {
              "@type": "Question",
              name: "أين يقع مقر العمل؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "الرياض، المملكة العربية السعودية — مع تقديم الخدمات عن بُعد لجميع مناطق المملكة.",
              },
            },
            {
              "@type": "Question",
              name: "هل تقدمون أدوات حساب الزكاة وضريبة القيمة المضافة؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "نعم، يوفّر الموقع محاكيات مستقلة لإعداد مسودات إقرارات الزكاة وضريبة القيمة المضافة. لا تُرسل المسودات إلى الهيئة ولا تُصدر فواتير سداد.",
              },
            },
          ],
        }),
      },
    ],
  }),
});
