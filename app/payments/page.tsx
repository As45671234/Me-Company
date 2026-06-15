import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import AnimatedCounter from "@/components/AnimatedCounter";
import { SITE_URL } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Интеграция Kaspi Pay и FreedomPay в Казахстане",
  description:
    "Подключаем Kaspi Pay и FreedomPay к сайту или сервису. Реальный опыт: 1105 транзакций в WiFi-Pay.",
  keywords: [
    "Kaspi Pay интеграция",
    "FreedomPay API",
    "платёжная интеграция Казахстан",
    "онлайн-оплата сайт",
    "Kaspi QR подключить",
    "эквайринг Казахстан",
    "платёжный шлюз",
  ],
  alternates: { canonical: `${SITE_URL}/payments` },
  openGraph: {
    title: "Интеграция Kaspi Pay и FreedomPay в Казахстане | MenuMaster",
    description: "Подключаем Kaspi Pay и FreedomPay к сайту или сервису. Реальный опыт: 1105 транзакций в WiFi-Pay.",
    url: `${SITE_URL}/payments`,
    type: "website",
    images: [{ url: "/og/payments.png", width: 1200, height: 630, alt: "Интеграция Kaspi Pay и FreedomPay" }],
  },
};

const capabilities = [
  { name: "Kaspi Pay", desc: "Кнопка оплаты, QR, API" },
  { name: "FreedomPay", desc: "Полная интеграция через API" },
  { name: "Captive portal", desc: "С платёжным шлюзом" },
  { name: "Webhook-обработка", desc: "Подтверждение оплаты в реальном времени" },
  { name: "Логирование", desc: "Транзакции, статистика" },
];

const caseStats = [
  { value: "1182", display: "1 182", label: "успешных транзакций" },
  { value: "989390", display: "989 390 ₸", label: "прошло через систему" },
  { value: "2", label: "платёжных системы одновременно" },
];

export default function PaymentsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Интеграция платёжных систем",
    provider: { "@type": "Organization", name: "MenuMaster", url: SITE_URL },
    areaServed: "KZ",
    description: "Интеграция Kaspi Pay, FreedomPay для сайтов и сервисов в Казахстане",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        label="Услуга"
        title="Интеграция Kaspi Pay и FreedomPay в Казахстане"
        subtitle="Интегрируем платёжные системы в сайты, мобильные приложения и инфраструктурные решения. Реальный опыт — оплата уже работает в 23 автобусах Астаны."
        cta1="Написать в WhatsApp"
        cta2
      />

      {/* Capabilities */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Возможности" title="Что интегрируем" className="mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilities.map((c) => (
              <div key={c.name} className="bg-[#111111] border border-[#1f1f1f] rounded-xl p-6 hover:border-[#AAFF00] transition-colors duration-300 hover:-translate-y-1">
                <h3
                  className="font-bold text-[#F5F5F5] mb-2"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  {c.name}
                </h3>
                <p className="text-[#888888] text-sm">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Кейс" title="Реальный опыт" className="mb-10" />
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-2xl p-8 sm:p-12 max-w-3xl hover:border-[#AAFF00] transition-colors duration-300">
            <p className="text-[#888888] text-base sm:text-lg leading-relaxed mb-10">
              В проекте WiFi-Pay мы интегрировали одновременно FreedomPay и Kaspi Pay в captive
              portal на базе MikroTik. Пассажир подключается к Wi-Fi, попадает на страницу тарифов,
              выбирает способ оплаты и платит. После успешной оплаты — автоматически получает доступ
              в интернет.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {caseStats.map((stat) => (
                <div key={stat.label} className="bg-[#0A0A0A] border border-[#1f1f1f] rounded-xl p-4">
                  <div
                    className="text-xl font-bold text-[#AAFF00] mb-1"
                    style={{ fontFamily: "var(--font-syne)" }}
                  >
                    <AnimatedCounter value={stat.display ?? stat.value} />
                  </div>
                  <div className="text-xs text-[#888888]">{stat.label}</div>
                </div>
              ))}
            </div>
            <Link
              href="/wifipay"
              className="inline-flex items-center gap-1.5 text-[#AAFF00] hover:text-[#CCFF00] font-semibold transition-colors duration-300 text-sm"
            >
              Подробнее о проекте WiFi-Pay <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <CTASection title="Нужна интеграция оплаты?" subtitle="Расскажите о задаче — разберёмся как лучше подключить." />
    </>
  );
}
