export const SITE_URL = "https://menumaster.kz";
export const SITE_NAME = "MenuMaster";

export const CONTACTS = {
  whatsapp: "https://wa.me/77766230644",
  telegram: "https://t.me/Arnat3Ruslan",
  phone: "+7 776 623 0644",
  city: "Астана, Казахстан",
  telegramHandle: "@Arnat3Ruslan",
};

export const NAV_LINKS = [
  { label: "Главная", href: "/" },
  {
    label: "Услуги",
    href: "#",
    children: [
      { label: "Лендинги и сайты", href: "/landing" },
      { label: "E-commerce + CRM", href: "/ecommerce" },
      { label: "SEO оптимизация", href: "/seo" },
      { label: "Хостинг и VPS", href: "/hosting" },
      { label: "IT помощь", href: "/it-help" },
      { label: "PersonalCloud", href: "/personalcloud" },
      { label: "WiFi-Pay", href: "/wifipay" },
      { label: "Интеграция платежей", href: "/payments" },
    ],
  },
  { label: "Портфолио", href: "/portfolio" },
  { label: "Блог", href: "/blog" },
  { label: "Контакты", href: "/contacts" },
];
