import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import { SITE_URL } from "@/lib/constants";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Разработка интернет-магазина и CRM в Казахстане",
  description:
    "E-commerce с каталогом, корзиной, Excel-импортом и полной админкой. Кейсы: ARCMET, ADM Mebel.",
  keywords: [
    "интернет-магазин Казахстан",
    "CRM разработка",
    "e-commerce под ключ",
    "каталог товаров",
    "Excel импорт товаров",
    "онлайн-магазин Астана",
    "ARCMET",
  ],
  alternates: { canonical: `${SITE_URL}/ecommerce` },
  openGraph: {
    title: "Разработка интернет-магазина и CRM в Казахстане | MenuMaster",
    description: "E-commerce с каталогом, корзиной, Excel-импортом и полной админкой. Кейсы: ARCMET, ADM Mebel.",
    url: `${SITE_URL}/ecommerce`,
    type: "website",
    images: [{ url: "/og/ecommerce.png", width: 1200, height: 630, alt: "Разработка интернет-магазина в Казахстане" }],
  },
};

const features = [
  "Каталог с категориями, фильтрами, поиском",
  "Карточка товара с фото, описанием, артикулом",
  "Корзина и оформление заказа",
  "Импорт товаров из Excel — загрузил файл, всё обновилось",
  "Админ-панель: меняй тексты, фото, цены без кода",
  "Два стиля отображения каталога на выбор",
  "Управление заказами и лидами",
  "Интеграция оплаты — Kaspi, FreedomPay",
];

const stack = [
  { name: "Node.js / Express / FastAPI", desc: "Бэкенд" },
  { name: "MongoDB / Prisma / SQLite", desc: "Базы данных" },
  { name: "React / Next.js", desc: "Фронтенд" },
  { name: "Excel-импорт, REST API, JWT", desc: "Интеграции и авторизация" },
];

const arcmetTags = ["90+ позиций", "Excel-импорт", "Полная админка", "Корзина"];
const admTags = ["Prisma ORM", "Управление заказами", "Каталог", "Админ-панель"];

export default function EcommercePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Разработка интернет-магазина и CRM",
    provider: { "@type": "Organization", name: "MenuMaster", url: SITE_URL },
    areaServed: "KZ",
    description: "Разработка e-commerce платформ и CRM систем для бизнеса в Казахстане",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        label="Услуга"
        title="Разработка интернет-магазина и CRM в Казахстане"
        subtitle="Делаем системы с каталогом, заказами, лидами и удобной админкой. Вы управляете сайтом сами — без разработчика каждый раз."
        cta1="Обсудить проект"
        cta2
      />

      {/* Features */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Возможности" title="Что умеет система" className="mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {features.map((item, i) => (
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
          <SectionHeader label="Кейсы" title="Что уже сделано" className="mb-10" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#111111] border border-[#1f1f1f] rounded-2xl p-8 hover:border-[#AAFF00] transition-colors duration-300">
              <div className="flex items-start justify-between gap-3 mb-4">
                <h3 className="text-xl font-bold text-[#F5F5F5]" style={{ fontFamily: "var(--font-syne)" }}>ARCMET — arcmet.kz</h3>
                <span className="text-xs bg-[#0F1A00] border border-[#AAFF00]/20 text-[#AAFF00] rounded-full px-3 py-1 shrink-0 font-medium">E-commerce</span>
              </div>
              <p className="text-[#888888] leading-relaxed text-sm">
                Крупный e-commerce для поставщика гидроизоляционных материалов. Каталог с 90+
                позициями (бренды AKFA BUILD, FACHMANN, PLASTFOIL, rheinzink, Пеноплэкс), полноценная
                корзина, заявки и заказы, импорт товаров из Excel, удобная админ-панель с двумя
                стилями отображения каталога.
              </p>
              <div className="mt-4 pt-4 border-t border-[#1f1f1f] flex flex-wrap gap-2">
                {arcmetTags.map((t) => (
                  <span key={t} className="text-xs bg-[#161616] border border-[#1f1f1f] text-[#888888] rounded-full px-3 py-1">{t}</span>
                ))}
              </div>
            </div>

            <div className="bg-[#111111] border border-[#1f1f1f] rounded-2xl p-8 hover:border-[#AAFF00] transition-colors duration-300">
              <div className="flex items-start justify-between gap-3 mb-4">
                <h3 className="text-xl font-bold text-[#F5F5F5]" style={{ fontFamily: "var(--font-syne)" }}>ADM Mebel</h3>
                <span className="text-xs bg-[#0F1A00] border border-[#AAFF00]/20 text-[#AAFF00] rounded-full px-3 py-1 shrink-0 font-medium">CRM</span>
              </div>
              <p className="text-[#888888] leading-relaxed text-sm">
                Продвинутая витрина + mini CRM для мебельной компании. Prisma, удобная админ-панель,
                управление контентом и заказами. Каталог, карточки товаров, управление обращениями.
              </p>
              <div className="mt-4 pt-4 border-t border-[#1f1f1f] flex flex-wrap gap-2">
                {admTags.map((t) => (
                  <span key={t} className="text-xs bg-[#161616] border border-[#1f1f1f] text-[#888888] rounded-full px-3 py-1">{t}</span>
                ))}
              </div>
            </div>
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

      <CTASection
        title="Нужен интернет-магазин или система управления?"
        subtitle="Расскажите что хотите автоматизировать — придумаем как это сделать удобно."
        cta1="Обсудить проект в WhatsApp"
      />
    </>
  );
}
