import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import { SITE_URL } from "@/lib/constants";
import { Monitor, Settings, FileText, Cpu, Thermometer, Globe, Wifi, HardDrive } from "lucide-react";

export const metadata: Metadata = {
  title: "IT помощь в Астане — установка Windows, ремонт ПК",
  description:
    "Айтишник в Астане: установка Windows 10/11, Office, сборка ПК, замена термопасты, AnyDesk.",
  keywords: [
    "IT помощь Астана",
    "установка Windows 10 11",
    "ремонт компьютера Астана",
    "AnyDesk удалённая помощь",
    "Microsoft Office установка",
    "сборка ПК Астана",
    "замена термопасты",
  ],
  alternates: { canonical: `${SITE_URL}/it-help` },
  openGraph: {
    title: "IT помощь в Астане — установка Windows, ремонт ПК | MenuMaster",
    description: "Айтишник в Астане: установка Windows 10/11, Office, сборка ПК, замена термопасты, AnyDesk.",
    url: `${SITE_URL}/it-help`,
    type: "website",
    images: [{ url: "/og/it-help.png", width: 1200, height: 630, alt: "IT помощь в Астане" }],
  },
};

const services = [
  { Icon: Monitor, title: "Установка и переустановка Windows 10 / 11" },
  { Icon: Settings, title: "Установка драйверов и базового ПО" },
  { Icon: FileText, title: "Microsoft Office — установка и активация" },
  { Icon: Cpu, title: "Сборка ПК под ваши задачи и бюджет" },
  { Icon: Thermometer, title: "Замена термопасты, чистка ноутбука" },
  { Icon: Globe, title: "Удалённая помощь через AnyDesk — без выезда" },
  { Icon: Wifi, title: "Настройка Wi-Fi, роутера" },
  { Icon: HardDrive, title: "Перенос данных, резервные копии" },
];

const steps = [
  { num: "01", title: "Напишите в WhatsApp", desc: "Опишите проблему — в двух словах или подробно, как удобно" },
  { num: "02", title: "Договоримся", desc: "Выезд или удалённая сессия через AnyDesk — как вам удобнее" },
  { num: "03", title: "Решим и объясним", desc: "Разберём задачу, расскажем что было и как теперь" },
];

export default function ItHelpPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "IT помощь и техническая поддержка",
    provider: { "@type": "Organization", name: "MenuMaster", url: SITE_URL },
    areaServed: { "@type": "City", name: "Астана" },
    description: "Установка Windows, сборка ПК, удалённая поддержка через AnyDesk в Астане",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        label="Услуга"
        title="IT помощь в Астане — выезд и удалённо"
        subtitle="Установлю Windows, настрою компьютер, соберу ПК или помогу онлайн через AnyDesk. Быстро и без лишних слов."
        cta1="Написать в WhatsApp"
        cta2
      />

      {/* Services */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Услуги" title="Что делаем" className="mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map(({ Icon, title }) => (
              <div key={title} className="group bg-[#111111] border border-[#1f1f1f] rounded-xl p-5 flex flex-col gap-3 hover:border-[#AAFF00] transition-colors duration-300 hover:-translate-y-1">
                <div className="w-10 h-10 bg-[#0F1A00] border border-[#AAFF00]/20 rounded-xl flex items-center justify-center group-hover:border-[#AAFF00] transition-colors duration-300">
                  <Icon size={18} className="text-[#AAFF00]" />
                </div>
                <p className="text-[#888888] text-sm font-medium leading-relaxed">{title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Процесс" title="Как обратиться" className="mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {steps.map((step) => (
              <div key={step.num} className="bg-[#111111] border border-[#1f1f1f] rounded-2xl p-6 hover:border-[#AAFF00] transition-colors duration-300">
                <div
                  className="text-5xl font-bold text-[#AAFF00]/20 mb-4"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  {step.num}
                </div>
                <h3
                  className="font-bold text-[#F5F5F5] mb-2"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  {step.title}
                </h3>
                <p className="text-[#888888] text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Есть проблема с компьютером?" subtitle="Напишите — разберёмся быстро." />
    </>
  );
}
