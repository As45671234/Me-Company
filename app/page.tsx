import type { Metadata } from "next";
import Link from "next/link";
import { Globe, ShoppingCart, TrendingUp, Server, HardDrive, Cloud, Wifi, CreditCard, ArrowRight, CheckCircle2 } from "lucide-react";
import { SITE_URL, SITE_NAME, CONTACTS } from "@/lib/constants";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import HeroSection from "@/components/HeroSection";
import CaseCardAnimated from "@/components/CaseCardAnimated";

export const metadata: Metadata = {
  title: "Разработка сайтов и IT-решений в Астане",
  description:
    "Full-stack разработчик из Астаны. Лендинги, e-commerce, CRM, SEO и платёжные интеграции под ключ. Реальные кейсы: WiFi-Pay, ARCMET, Voice of Mentors.",
  keywords: [
    "разработка сайтов Астана",
    "веб-разработка Казахстан",
    "лендинг под ключ",
    "e-commerce разработка",
    "SEO оптимизация",
    "CRM система",
    "IT-решения для бизнеса",
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "Разработка сайтов и IT-решений в Астане | MenuMaster",
    description:
      "Full-stack разработчик из Астаны. Лендинги, e-commerce, CRM, SEO и платёжные интеграции под ключ. Реальные кейсы: WiFi-Pay, ARCMET, Voice of Mentors.",
    url: SITE_URL,
    type: "website",
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "MenuMaster — разработка сайтов в Астане" }],
  },
};

const services = [
  {
    Icon: Globe,
    title: "Лендинги и корп. сайты",
    desc: "Быстро, красиво, с упором на конверсию и заявки",
    href: "/landing",
  },
  {
    Icon: ShoppingCart,
    title: "E-commerce + mini CRM",
    desc: "Каталог, корзина, заказы, интеграция с Kaspi и FreedomPay",
    href: "/ecommerce",
  },
  {
    Icon: TrendingUp,
    title: "SEO оптимизация",
    desc: "Выходим в топ Google и Яндекс — органический трафик",
    href: "/seo",
  },
  {
    Icon: Server,
    title: "Хостинг и VPS",
    desc: "Настройка Ubuntu, Nginx, PM2, мониторинг 24/7",
    href: "/hosting",
  },
  {
    Icon: HardDrive,
    title: "IT помощь",
    desc: "Установка Windows, сборка ПК, удалённая поддержка",
    href: "/it-help",
  },
  {
    Icon: Cloud,
    title: "PersonalCloud",
    desc: "Личное облако без Google. 100% ваши данные",
    href: "/personalcloud",
  },
  {
    Icon: Wifi,
    title: "WiFi-Pay",
    desc: "Платный интернет для бизнеса с оплатой через Kaspi",
    href: "/wifipay",
  },
  {
    Icon: CreditCard,
    title: "Интеграция платежей",
    desc: "FreedomPay, Kaspi QR, онлайн-оплата под ключ",
    href: "/payments",
  },
];

const otherProjects = [
  {
    name: "ARCMET.kz",
    desc: "E-commerce с каталогом металлопроката, корзиной и Excel-импортом",
    tag: "E-commerce",
  },
  {
    name: "Profit Senim",
    desc: "Корпоративный сайт + SEO для сервисной компании в Астане",
    tag: "Корп. сайт + SEO",
  },
  {
    name: "Aquatech-service.kz",
    desc: "Каталог товаров с Яндекс.Метрикой и онлайн-запросами",
    tag: "Корп. сайт",
  },
  {
    name: "Voice of Mentors",
    desc: "Медиаплатформа с блогом — статьи выходят в топ Google",
    tag: "SEO + Платформа",
  },
];

const reasons = [
  "Делаем под ключ — от домена до запуска и аналитики",
  "Пишем чистый код, который легко поддерживать и масштабировать",
  "Работаем с Kaspi и FreedomPay — сложные интеграции не пугают",
  "Реальные кейсы с живыми сайтами — всё можно посмотреть",
  "На связи в WhatsApp и Telegram — отвечаем быстро",
  "Деплой на VPS с Nginx + PM2, CI/CD и мониторингом",
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: "Разработка сайтов и IT-решений для бизнеса в Казахстане",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <HeroSection />

      {/* Services */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            label="Услуги"
            title="Что мы делаем"
            accent="делаем"
            subtitle="Полный цикл разработки — от идеи до живого проекта с поддержкой."
            className="mb-12"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {services.map(({ Icon, title, desc, href }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col gap-3 bg-[#111111] border border-[#1f1f1f] rounded-2xl p-6 hover:border-[#AAFF00] hover:bg-[#111111] transition-colors duration-300 hover:-translate-y-1"
              >
                <div className="w-10 h-10 bg-[#0F1A00] border border-[#AAFF00]/20 rounded-xl flex items-center justify-center group-hover:border-[#AAFF00] transition-colors duration-300">
                  <Icon size={18} className="text-[#AAFF00]" />
                </div>
                <h3
                  className="text-[#F5F5F5] font-bold text-base group-hover:text-[#AAFF00] transition-colors duration-300"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  {title}
                </h3>
                <p className="text-[#888888] text-sm leading-relaxed flex-1">{desc}</p>
                <span className="text-[#AAFF00] text-sm font-medium flex items-center gap-1 mt-auto">
                  Подробнее <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WiFi-Pay case */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <CaseCardAnimated />
        </div>
      </section>

      {/* Other projects */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-4 mb-12 flex-wrap">
            <SectionHeader
              label="Портфолио"
              title="Проекты, которые работают"
              accent="работают"
            />
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-[#AAFF00] hover:text-[#CCFF00] font-semibold text-sm transition-colors duration-300 shrink-0"
            >
              Все проекты <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherProjects.map((p) => (
              <div
                key={p.name}
                className="group flex flex-col gap-4 bg-[#111111] border border-[#1f1f1f] rounded-2xl p-6 hover:border-[#AAFF00] transition-colors duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3
                    className="font-bold text-[#F5F5F5] text-lg group-hover:text-[#AAFF00] transition-colors duration-300"
                    style={{ fontFamily: "var(--font-syne)" }}
                  >
                    {p.name}
                  </h3>
                  <span className="text-xs bg-[#0F1A00] border border-[#AAFF00]/20 text-[#AAFF00] rounded-full px-3 py-1 shrink-0 font-medium">
                    {p.tag}
                  </span>
                </div>
                <p className="text-[#888888] text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            label="Преимущества"
            title="Почему выбирают нас"
            subtitle="Мы не просто пишем код — мы решаем бизнес-задачи."
            className="mb-12"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {reasons.map((reason, i) => (
              <div
                key={i}
                className="flex items-start gap-4 bg-[#111111] border border-[#1f1f1f] rounded-xl p-5 hover:border-[#AAFF00] transition-colors duration-300"
              >
                <CheckCircle2 size={18} className="text-[#AAFF00] shrink-0 mt-0.5" />
                <p className="text-[#888888] text-sm leading-relaxed">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Готовы обсудить ваш проект?"
        subtitle="Расскажите что нужно — ответим в течение нескольких часов."
        showTelegram
      />
    </>
  );
}
