import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";
import { SITE_URL } from "@/lib/constants";
import { ArrowRight } from "lucide-react";
import { getAllCases, initDb } from "@/lib/db";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "Портфолио MenuMaster — реальные IT-проекты" },
  description:
    "Живые проекты: WiFi-Pay, ARCMET, Voice of Mentors, Profit Senim и другие. Не макеты — работающие системы.",
  keywords: [
    "портфолио разработчика",
    "WiFi-Pay проект",
    "ARCMET интернет-магазин",
    "Voice of Mentors",
    "IT-проекты Казахстан",
    "кейсы веб-разработки",
  ],
  alternates: { canonical: `${SITE_URL}/portfolio` },
  openGraph: {
    title: "Портфолио MenuMaster — реальные IT-проекты",
    description: "Живые проекты: WiFi-Pay, ARCMET, Voice of Mentors, Profit Senim. Не макеты — работающие системы.",
    url: `${SITE_URL}/portfolio`,
    type: "website",
    images: [{ url: "/og/portfolio.png", width: 1200, height: 630, alt: "Портфолио MenuMaster — IT-проекты" }],
  },
};

const FALLBACK_PROJECTS = [
  {
    name: "WiFi-Pay / BusLink",
    desc: "Платная Wi-Fi инфраструктура для автобусов Астаны. 23 роутера MikroTik, WireGuard, captive portal, FreedomPay + Kaspi.",
    stats: ["989 390 ₸ выручки", "1 182 оплаты", "23 автобуса"],
    tag: "Инфраструктура + платежи",
    href: "/wifipay",
    featured: true,
  },
  {
    name: "ARCMET — arcmet.kz",
    desc: "E-commerce для поставщика строительных материалов. Каталог 90+ позиций, корзина, заказы, Excel-импорт, полная админка.",
    stats: ["90+ позиций", "Excel-импорт", "Полная CRM"],
    tag: "E-commerce + mini CRM",
    href: "/ecommerce",
    featured: false,
  },
  {
    name: "ADM Mebel",
    desc: "Мебельная витрина с mini CRM. Prisma, управление контентом и заказами из админки.",
    stats: ["Prisma ORM", "Управление заказами", "Каталог"],
    tag: "E-commerce + CRM",
    href: "/ecommerce",
    featured: false,
  },
  {
    name: "Voice of Mentors — voiceofmentors.kz",
    desc: "Медиаплатформа для менторов. Next.js, SSR, полное SEO: динамические метатеги, JSON-LD, sitemap. Статьи в топе Google.",
    stats: ["1-е место в Google", "SSR", "JSON-LD разметка"],
    tag: "Контентная платформа + SEO",
    href: "/seo",
    featured: false,
  },
  {
    name: "Aquatech-service.kz",
    desc: "Корпоративный сайт с каталогом товаров. SEO, Яндекс.Метрика. 539 просмотров за фев–апр 2026, 61 переход из поиска.",
    stats: ["539 просмотров", "61 переход из поиска"],
    tag: "Корп. сайт + каталог",
    href: "/landing",
    featured: false,
  },
  {
    name: "Profit Senim — profitsenim.kz",
    desc: "Корпоративный сайт для сервисной компании. SEO оптимизация, индексируется в Google с первого дня.",
    stats: ["Индексируется в Google", "SEO с первого дня"],
    tag: "Корп. сайт + SEO",
    href: "/landing",
    featured: false,
  },
  {
    name: "Vashe Nebo",
    desc: "Лендинг для компании по натяжным потолкам. Презентация услуг, портфолио, быстрые заявки.",
    stats: ["Mobile first", "Быстрые заявки"],
    tag: "Лендинг",
    href: "/landing",
    featured: false,
  },
  {
    name: "QAZ ZHIHAZ",
    desc: "Сайт мебельного центра. Категории, отзывы, видео-кейсы, контакты. Яндекс.Метрика.",
    stats: ["Видео-кейсы", "Яндекс.Метрика"],
    tag: "Корп. сайт + аналитика",
    href: "/landing",
    featured: false,
  },
  {
    name: "PersonalCloud",
    desc: "Личное облако на базе Nextcloud. Установка на ПК клиента, Cloudflare tunnel, лаунчер для управления.",
    stats: ["Cloudflare tunnel", "Автозапуск", "100% конфиденциально"],
    tag: "Собственный продукт",
    href: "/personalcloud",
    featured: false,
  },
];

export default async function PortfolioPage() {
  await initDb();
  const dbCases = await getAllCases();

  const projects = dbCases.length > 0
    ? dbCases.map((c) => ({
        name: c.name,
        desc: c.desc,
        stats: c.stats,
        tag: c.tag,
        href: c.href,
        featured: c.featured,
      }))
    : FALLBACK_PROJECTS;

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Портфолио MenuMaster",
    description: "Реальные проекты разработки: лендинги, e-commerce, инфраструктурные системы",
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      description: p.desc,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="absolute -top-32 -left-16 w-96 h-96 bg-[#AAFF00]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#AAFF00] mb-6">
              <span className="w-4 h-px bg-[#AAFF00]" />
              Портфолио
            </span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F5F5] leading-[1.05] mb-6"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              Проекты, которые{" "}
              <span className="text-[#AAFF00]">уже работают</span>
            </h1>
            <p className="text-[#888888] text-lg leading-relaxed">
              Не макеты — живые сайты и системы с реальными клиентами.
            </p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Featured */}
          {featured.map((p) => (
            <div key={p.name} className="mb-6">
              <Link
                href={p.href}
                className="group block bg-[#111111] border border-[#AAFF00]/20 rounded-2xl p-8 sm:p-12 hover:border-[#AAFF00] transition-colors duration-300 hover:-translate-y-1"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.15em] uppercase text-[#AAFF00] bg-[#0F1A00] border border-[#AAFF00]/20 rounded-full px-3 py-1 mb-3">
                      Флагманский проект
                    </span>
                    <h2
                      className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] group-hover:text-[#AAFF00] transition-colors duration-300"
                      style={{ fontFamily: "var(--font-syne)" }}
                    >
                      {p.name}
                    </h2>
                  </div>
                  <span className="text-xs bg-[#0F1A00] border border-[#AAFF00]/20 text-[#AAFF00] rounded-full px-3 py-1 shrink-0 self-start font-medium">
                    {p.tag}
                  </span>
                </div>
                <p className="text-[#888888] leading-relaxed mb-8">{p.desc}</p>
                <div className="flex flex-wrap gap-3 mb-6">
                  {p.stats.map((s) => (
                    <div key={s} className="bg-[#0A0A0A] border border-[#1f1f1f] rounded-xl px-4 py-2">
                      <span className="text-[#AAFF00] font-semibold text-sm">{s}</span>
                    </div>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-[#AAFF00] font-semibold text-sm group-hover:text-[#CCFF00] transition-colors duration-300">
                  Подробнее о проекте <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            </div>
          ))}

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rest.map((p) => (
              <Link
                key={p.name}
                href={p.href}
                className="group flex flex-col bg-[#111111] border border-[#1f1f1f] rounded-2xl p-6 hover:border-[#AAFF00] transition-colors duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3
                    className="font-bold text-[#F5F5F5] group-hover:text-[#AAFF00] transition-colors duration-300"
                    style={{ fontFamily: "var(--font-syne)" }}
                  >
                    {p.name}
                  </h3>
                  <span className="text-xs bg-[#0F1A00] border border-[#AAFF00]/20 text-[#AAFF00] rounded-full px-2.5 py-1 shrink-0 leading-tight text-center font-medium">
                    {p.tag}
                  </span>
                </div>
                <p className="text-[#888888] text-sm leading-relaxed mb-4 flex-1">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {p.stats.map((s) => (
                    <span key={s} className="text-xs text-[#888888] bg-[#161616] border border-[#1f1f1f] rounded-full px-2.5 py-1">
                      {s}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Хотите такой же?" subtitle="Расскажите о задаче — обсудим подход и сроки." showTelegram />
    </>
  );
}
