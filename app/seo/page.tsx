import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import { SITE_URL } from "@/lib/constants";
import { CheckCircle2, Trophy } from "lucide-react";

export const metadata: Metadata = {
  title: "SEO оптимизация сайта в Казахстане",
  description:
    "Выводим в топ Google и Яндекс. Технический SEO, SSR, JSON-LD, динамические метатеги. Живой пример — voiceofmentors.kz в топе Google.",
  keywords: [
    "SEO оптимизация Казахстан",
    "продвижение сайта Google",
    "технический SEO",
    "JSON-LD разметка",
    "SSR Next.js",
    "voiceofmentors",
    "топ Google Астана",
  ],
  alternates: { canonical: `${SITE_URL}/seo` },
  openGraph: {
    title: "SEO оптимизация сайта в Казахстане | MenuMaster",
    description: "Выводим в топ Google и Яндекс. Технический SEO, SSR, JSON-LD. Живой пример — voiceofmentors.kz.",
    url: `${SITE_URL}/seo`,
    type: "website",
    images: [{ url: "/og/seo.png", width: 1200, height: 630, alt: "SEO оптимизация сайта в Казахстане" }],
  },
};

const seoBlocks = [
  {
    title: "Техническая база",
    items: [
      "Title, description, H1–H3 — правильно для каждой страницы",
      "Динамические метатеги — генерируются из реальных данных, не захардкожены",
      "Sitemap.xml с приоритетами и robots.txt",
      "SSR (серверный рендеринг) — поисковик видит готовый HTML, не ждёт JS",
    ],
  },
  {
    title: "Структурированные данные",
    items: [
      "JSON-LD разметка: Article, Person, Event, Product",
      "Google видит смысл страницы, а не просто текст",
      "Фундамент для rich-результатов: звёздочки, карточки, даты в выдаче",
    ],
  },
  {
    title: "Соцсети и распространение",
    items: [
      "Open Graph — ссылки в Telegram/WhatsApp превращаются в красивые карточки",
      "Twitter Cards — в 2–3 раза больше кликов по ссылке",
    ],
  },
  {
    title: "Скорость и изображения",
    items: [
      "Оптимизация изображений, конвертация в WebP",
      "Кэширование, минификация",
      "Подключение Яндекс.Метрики и Google Analytics",
    ],
  },
];

export default function SeoPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "SEO оптимизация сайтов",
    provider: { "@type": "Organization", name: "MenuMaster", url: SITE_URL },
    areaServed: "KZ",
    description: "Технический SEO, динамические метатеги, SSR, JSON-LD для сайтов в Казахстане",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        label="Услуга"
        title="SEO оптимизация сайта в Казахстане"
        subtitle="Оптимизируем сайт так, чтобы нужные люди находили вас сами. Без накруток, белыми методами."
        cta1="Обсудить SEO в WhatsApp"
      />

      {/* Live example */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#111111] border border-[#AAFF00]/20 rounded-2xl p-8 sm:p-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.15em] uppercase text-[#AAFF00] bg-[#0F1A00] border border-[#AAFF00]/20 rounded-full px-3 py-1 mb-5">
              Живой пример
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] mb-4"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              voiceofmentors.kz
            </h2>
            <p className="text-[#888888] text-base sm:text-lg leading-relaxed max-w-2xl">
              Построили SEO-систему для медиаплатформы Voice of Mentors. Статьи выходят в топ
              Google по конкурентным запросам — статья «Что отличает тренера за $50/час от
              тренера за $500/час» занимает первое место в выдаче.
            </p>
            <div className="mt-6 inline-flex items-center gap-2.5 bg-[#0F1A00] border border-[#AAFF00]/20 rounded-xl px-5 py-3">
              <Trophy size={16} className="text-[#AAFF00]" />
              <span className="text-[#AAFF00] font-semibold text-sm">1-е место в Google по конкурентному запросу</span>
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Состав работ" title="Из чего состоит наше SEO" className="mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {seoBlocks.map((block) => (
              <div key={block.title} className="bg-[#111111] border border-[#1f1f1f] rounded-2xl p-6 hover:border-[#AAFF00] transition-colors duration-300">
                <h3
                  className="font-bold text-[#F5F5F5] text-lg mb-5"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  {block.title}
                </h3>
                <ul className="space-y-3">
                  {block.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={15} className="text-[#AAFF00] shrink-0 mt-0.5" />
                      <p className="text-[#888888] text-sm leading-relaxed">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Result */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <SectionHeader label="Результат" title="Что получаете в итоге" className="mb-6" />
            <p className="text-[#888888] text-base sm:text-lg leading-relaxed">
              Каждая новая страница вашего сайта автоматически становится SEO-готовой — без ручной
              настройки каждый раз. Добавили статью, товар или услугу — система сама формирует
              правильные метатеги, структуру и разметку.
            </p>
          </div>
        </div>
      </section>

      <CTASection title="Хотите чтобы вас находили в Google?" cta1="Обсудить SEO в WhatsApp" />
    </>
  );
}
