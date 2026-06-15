import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import AnimatedCounter from "@/components/AnimatedCounter";
import { SITE_URL } from "@/lib/constants";
import { CheckCircle2, Wifi, Train, Coffee, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Платный WiFi для транспорта и бизнеса — WiFi-Pay",
  description:
    "Captive portal, MikroTik, FreedomPay и Kaspi. 23 автобуса в Астане. 915 090 ₸ выручки клиента.",
  keywords: [
    "платный WiFi транспорт",
    "captive portal MikroTik",
    "WiFi-Pay Казахстан",
    "монетизация WiFi автобус",
    "FreedomPay интеграция",
    "Kaspi оплата WiFi",
    "WiFi для бизнеса Астана",
  ],
  alternates: { canonical: `${SITE_URL}/wifipay` },
  openGraph: {
    title: "Платный WiFi для транспорта и бизнеса — WiFi-Pay | MenuMaster",
    description: "Captive portal, MikroTik, FreedomPay и Kaspi. 23 автобуса в Астане. 915 090 ₸ выручки.",
    url: `${SITE_URL}/wifipay`,
    type: "website",
    images: [{ url: "/og/wifipay.png", width: 1200, height: 630, alt: "WiFi-Pay — платный WiFi для транспорта" }],
  },
};

const techDetails = [
  "Роутеры MikroTik на каждом объекте",
  "Все роутеры объединены через WireGuard в единую сеть",
  "Центральный сервер управляет всеми точками",
  "Captive portal — страница выбора тарифа и оплаты",
  "Интеграция FreedomPay и Kaspi Pay",
  "Trial-доступ, мониторинг и детальные логи",
];

const useCases = [
  { Icon: Wifi, title: "Городской транспорт", desc: "Автобусы, маршрутки" },
  { Icon: Train, title: "Поезда", desc: "Межгородние перевозки" },
  { Icon: Coffee, title: "Кафе и рестораны", desc: "Коворкинги и кофейни" },
  { Icon: Building2, title: "Торговые центры", desc: "Гостиницы и бизнес-центры" },
];

const caseStats = [
  { value: "23", label: "автобуса\nподключено в Астане" },
  { value: "989390", display: "989 390 ₸", label: "общая выручка\nклиента" },
  { value: "1182", display: "1 182", label: "успешных\nоплат" },
  { value: "2", label: "платёжные системы\nFreedomPay + Kaspi" },
];

export default function WifiPayPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "WiFi-Pay — платная Wi-Fi инфраструктура",
    manufacturer: { "@type": "Organization", name: "MenuMaster", url: SITE_URL },
    description: "Платная Wi-Fi система с captive portal для транспорта и заведений в Казахстане",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        label="Продукт"
        title="Платный WiFi для транспорта и бизнеса"
        subtitle="Внедряем готовую платёжную Wi-Fi инфраструктуру. Пассажир заходит в браузер, видит тарифы, платит картой — и пользуется интернетом. Всё автоматически."
        cta1="Обсудить проект в WhatsApp"
        cta2
      />

      {/* Stats */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Результаты" title="Цифры живого проекта" className="mb-10" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {caseStats.map((stat) => (
              <div key={stat.label} className="bg-[#111111] border border-[#1f1f1f] rounded-2xl p-6 hover:border-[#AAFF00] transition-colors duration-300">
                <div
                  className="text-2xl sm:text-3xl font-bold text-[#AAFF00] mb-2"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  <AnimatedCounter value={stat.display ?? stat.value} />
                </div>
                <div className="text-xs sm:text-sm text-[#888888] whitespace-pre-line leading-relaxed">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="p-4 bg-[#0F1A00] border border-[#AAFF00]/20 rounded-xl">
            <p className="text-sm text-[#888888]">
              <span className="text-[#AAFF00] font-semibold">Скоро +10 автобусов</span> — проект продолжает масштабироваться
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Технология" title="Техническая сторона" className="mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {techDetails.map((item, i) => (
              <div key={i} className="flex items-start gap-4 bg-[#111111] border border-[#1f1f1f] rounded-xl p-5 hover:border-[#AAFF00] transition-colors duration-300">
                <CheckCircle2 size={17} className="text-[#AAFF00] shrink-0 mt-0.5" />
                <p className="text-[#888888] text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Применение" title="Где работает такая система" className="mb-10" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {useCases.map(({ Icon, title, desc }) => (
              <div key={title} className="group bg-[#111111] border border-[#1f1f1f] rounded-xl p-6 text-center hover:border-[#AAFF00] transition-colors duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 bg-[#0F1A00] border border-[#AAFF00]/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:border-[#AAFF00] transition-colors duration-300">
                  <Icon size={22} className="text-[#AAFF00]" />
                </div>
                <h3 className="font-bold text-[#F5F5F5] text-sm mb-1.5" style={{ fontFamily: "var(--font-syne)" }}>{title}</h3>
                <p className="text-[#888888] text-xs">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Хотите внедрить платный Wi-Fi?"
        subtitle="Расскажите о вашем объекте — рассчитаем стоимость и сроки."
        cta1="Обсудить проект в WhatsApp"
      />
    </>
  );
}
