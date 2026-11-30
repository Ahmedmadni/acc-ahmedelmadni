export type DigitalServiceDetail = {
  serviceId: "website-design" | "mobile-app-design" | "ecommerce-design";
  title: { ar: string; en: string };
  intro: { ar: string; en: string };
  features: { ar: string; en: string }[];
  scope: { ar: string; en: string };
  pricing: { status: "awaiting-owner"; amount: null };
};

export const DIGITAL_SERVICE_DETAILS: DigitalServiceDetail[] = [
  {
    serviceId: "website-design",
    title: { ar: "مواقع الويب", en: "Websites" },
    intro: {
      ar: "حضور رقمي يعبّر عن هويتك، ويعرض أعمالك وخدماتك بوضوح؛ من الموقع الشخصي إلى موقع الشركة.",
      en: "A digital presence that reflects your identity and clearly presents your work and services, from personal websites to company sites.",
    },
    features: [
      {
        ar: "تصميم واجهات متوافقة مع الهوية البصرية",
        en: "Interface design aligned with your visual identity",
      },
      {
        ar: "تجربة مناسبة للهاتف واللوحي والكمبيوتر",
        en: "Layouts for phones, tablets and desktops",
      },
      {
        ar: "صفحات للخدمات والأعمال ووسائل التواصل",
        en: "Pages for services, projects and contact details",
      },
      {
        ar: "نماذج تواصل وطلب خدمة حسب الاحتياج",
        en: "Contact and service-request forms as needed",
      },
      {
        ar: "تهيئة أساسية لمحركات البحث وتنظيم المحتوى",
        en: "Foundational search optimisation and content structure",
      },
      { ar: "دعم العربية والإنجليزية عند طلبهما", en: "Arabic and English support when requested" },
    ],
    scope: {
      ar: "يتحدد نطاق العمل بحسب عدد الصفحات، وتجهيز المحتوى، والحاجة إلى إدارة المحتوى أو ربط خدمات خارجية.",
      en: "Scope depends on page count, content preparation, content management needs and external integrations.",
    },
    pricing: { status: "awaiting-owner", amount: null },
  },
  {
    serviceId: "mobile-app-design",
    title: { ar: "تطبيقات الهاتف", en: "Mobile applications" },
    intro: {
      ar: "تحويل فكرة التطبيق إلى تجربة واضحة وسهلة الاستخدام، مع تحديد الوظائف والمنصات المناسبة قبل بدء التنفيذ.",
      en: "Turn your app idea into a clear, usable experience, defining suitable features and platforms before development begins.",
    },
    features: [
      { ar: "تحليل الفكرة وتحديد رحلة المستخدم", en: "Idea analysis and user journey planning" },
      {
        ar: "تصميم الشاشات ونموذج تفاعلي للتجربة",
        en: "Screen design and an interactive prototype",
      },
      {
        ar: "تطوير الوظائف المتفق عليها للمشروع",
        en: "Development of the agreed project features",
      },
      {
        ar: "حسابات المستخدمين والصلاحيات عند الحاجة",
        en: "User accounts and access permissions when needed",
      },
      {
        ar: "ربط البيانات والخدمات وفق نطاق العمل",
        en: "Data and service integrations within the agreed scope",
      },
      {
        ar: "اختبار تجربة الاستخدام والتحضير للإطلاق",
        en: "Usability testing and launch preparation",
      },
    ],
    scope: {
      ar: "يتحدد النطاق بحسب المنصات المستهدفة، وعدد الشاشات، والوظائف، والتكاملات؛ ويُتفق على متطلبات النشر بصورة مستقلة.",
      en: "Scope depends on target platforms, screen count, features and integrations; publishing requirements are agreed separately.",
    },
    pricing: { status: "awaiting-owner", amount: null },
  },
  {
    serviceId: "ecommerce-design",
    title: { ar: "المتاجر الإلكترونية", en: "E-commerce stores" },
    intro: {
      ar: "متجر يعرض منتجاتك بصورة منظمة ويجعل رحلة الشراء وإدارة الطلبات أكثر وضوحًا، مع اهتمام بالجانب التشغيلي والمالي.",
      en: "A store that presents products clearly and simplifies purchasing and order management, with attention to operational and financial needs.",
    },
    features: [
      { ar: "تصميم واجهة المتجر وصفحات المنتجات", en: "Storefront and product page design" },
      { ar: "تنظيم التصنيفات وخيارات المنتجات", en: "Product categories and variant organisation" },
      { ar: "تهيئة سلة المشتريات وإتمام الطلب", en: "Cart and checkout setup" },
      {
        ar: "ربط الدفع والشحن وفق مزودي الخدمة المتاحين",
        en: "Payment and shipping integrations with available providers",
      },
      {
        ar: "إعداد إدارة الطلبات والمخزون حسب المنصة",
        en: "Order and inventory management setup for the chosen platform",
      },
      {
        ar: "تهيئة عرض الأسعار والضرائب حسب متطلبات النشاط",
        en: "Price and tax display setup for the business requirements",
      },
    ],
    scope: {
      ar: "يتحدد النطاق بحسب منصة المتجر، وعدد المنتجات، وطرق الدفع والشحن، وأي ربط محاسبي مطلوب.",
      en: "Scope depends on the store platform, product count, payment and shipping methods, and any required accounting integration.",
    },
    pricing: { status: "awaiting-owner", amount: null },
  },
];
