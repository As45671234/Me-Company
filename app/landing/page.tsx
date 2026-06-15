import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import { SITE_URL } from "@/lib/constants";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Создание лендинга и корпоративного сайта в Астане",
  description:
    "Быстрые продающие сайты для бизнеса в Казахстане. Mobile first, SEO, WhatsApp-интеграция. Кейсы: Profit Senim, Vashe Nebo, QAZ ZHIHAZ.",
  keywords: [
    "создание лендинга Астана",
    "корпоративный сайт Казахстан",
    "продающий сайт под ключ",
    "веб-разработка Астана",
    "Mobile first сайт",
    "WhatsApp интеграция",
    "лендинг для бизнеса",
  ],
  alternates: { canonical: `${SITE_URL}/landing` },
  openGraph: {
    title: "Создание лендинга и корпоративного сайта в Астане | MenuMaster",
    description: "Быстрые продающие сайты для бизнеса в Казахстане. Mobile first, SEO, WhatsApp-интеграция.",
    url: `${SITE_URL}/landing`,
    type: "website",
    images: [{ url: "/og/landing.png", width: 1200, height: 630, alt: "Лендинги и корпоративные сайты в Астане" }],
  },
};

const included = [
  "Дизайн и вёрстка адаптивная под любой экран",
  "Mobile First — сначала мобильная версия",
  "Быстрая загрузка (оптимизация изображений, кэш)",
  "Базовое SEO — title, description, sitemap, robots.txt",
  "Интеграция WhatsApp, форма обратной связи",
  "Подключение Яндекс.Метрики и Google Analytics",
  "Настройка домена и хостинга",
];

const stack = [
  { name: "React / Next.js / Vite", desc: "Современный фронтенд" },
  { name: "Mobile First", desc: "Адаптивная вёрстка" },
  { name: "SEO", desc: "meta, OpenGraph, structured data" },
  { name: "Интеграции", desc: "WhatsApp, Kaspi, формы, аналитика" },
];

const cases = [
  {
    name: "Profit Senim — profitsenim.kz",
    desc: "Корпоративный сайт для сервисной компании: уборка, кейтеринг, обслуживание зданий. Сайт индексируется и находится в Google по названию компании.",
    tag: "Корп. сайт + SEO",
  },
  {
    name: "Vashe Nebo",
    desc: "Лендинг для компании по натяжным потолкам. Презентация услуг, портфолио работ, контакты и быстрые заявки. Адаптивный, с акцентом на визуал.",
    tag: "Лендинг",
  },
  {
    name: "QAZ ZHIHAZ",
    desc: "Сайт мебельного центра: категории, отзывы, видео-кейсы, контакты и обработка обращений. Подключили Яндекс.Метрику.",
    tag: "Корп. сайт",
  },
  {
    name: "Aquatech-service.kz",
    desc: "Корпоративный сайт с каталогом строительных материалов. SEO, Яндекс.Метрика. 539 просмотров, 61 переход из поисковых систем.",
    tag: "Корп. сайт + SEO",
  },
];

export default function LandingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Разработка лендингов и корпоративных сайтов",
    provider: { "@type": "Organization", name: "MenuMaster", url: SITE_URL },
    areaServed: "KZ",
    description: "Разработка продающих лендингов и корпоративных сайтов для бизнеса в Казахстане",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        label="Услуга"
        title="Создание лендинга и корпоративного сайта в Астане"
        subtitle="Делаем сайты которые не просто красиво выглядят, а приносят заявки. Mobile first, быстрая загрузка, SEO с первого дня."
        cta1="Посмотреть примеры"
        cta2
      />

      {/* What's included */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Состав" title="Что получаете" className="mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {included.map((item, i) => (
              <div key={i} className="flex items-start gap-4 bg-[#111111] border border-[#1f1f1f] rounded-xl p-5 hover:border-[#AAFF00] transition-colors duration-300">
                <CheckCircle2 size={17} className="text-[#AAFF00] shrink-0 mt-0.5" />
                <p className="text-[#888888] text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cases */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Кейсы" title="Примеры наших работ" className="mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cases.map((c) => (
              <div key={c.name} className="bg-[#111111] border border-[#1f1f1f] rounded-2xl p-6 flex flex-col gap-3 hover:border-[#AAFF00] transition-colors duration-300">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-[#F5F5F5]" style={{ fontFamily: "var(--font-syne)" }}>{c.name}</h3>
                  <span className="text-xs bg-[#0F1A00] border border-[#AAFF00]/20 text-[#AAFF00] rounded-full px-3 py-1 shrink-0 font-medium">{c.tag}</span>
                </div>
                <p className="text-[#888888] text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/portfolio" className="inline-flex items-center gap-1.5 text-[#AAFF00] hover:text-[#CCFF00] font-semibold transition-colors duration-300">
              Все проекты <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Технологии" title="Стек" className="mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stack.map((s) => (
              <div key={s.name} className="bg-[#111111] border border-[#1f1f1f] rounded-xl p-5 hover:border-[#AAFF00] transition-colors duration-300">
                <h3 className="font-bold text-[#F5F5F5] mb-1.5 text-sm" style={{ fontFamily: "var(--font-syne)" }}>{s.name}</h3>
                <p className="text-[#888888] text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Нужен сайт? Давайте обсудим" subtitle="Расскажите о своём бизнесе — предложим подходящее решение." />
    </>
  );
}
