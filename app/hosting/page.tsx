import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import { SITE_URL } from "@/lib/constants";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Настройка хостинга и VPS в Казахстане",
  description:
    "Настройка VPS, домена, SSL, Nginx, деплой и мониторинг под ключ. Ubuntu, Docker, Cloudflare.",
  keywords: [
    "настройка VPS Казахстан",
    "хостинг Астана",
    "SSL сертификат",
    "Nginx конфигурация",
    "деплой Next.js",
    "Ubuntu сервер",
    "Cloudflare DNS",
    "Docker хостинг",
  ],
  alternates: { canonical: `${SITE_URL}/hosting` },
  openGraph: {
    title: "Настройка хостинга и VPS в Казахстане | MenuMaster",
    description: "Настройка VPS, домена, SSL, Nginx, деплой и мониторинг под ключ. Ubuntu, Docker, Cloudflare.",
    url: `${SITE_URL}/hosting`,
    type: "website",
    images: [{ url: "/og/hosting.png", width: 1200, height: 630, alt: "Настройка хостинга и VPS в Казахстане" }],
  },
};

const included = [
  "Выбор и аренда VPS или хостинга",
  "Настройка DNS, привязка домена",
  "SSL-сертификат (HTTPS)",
  "Деплой проекта на сервер",
  "Настройка Nginx / Apache",
  "Systemd, автозапуск сервисов",
  "Мониторинг и уведомления при падении",
  "Настройка Cloudflare (CDN, защита)",
  "VPN / WireGuard если нужно",
];

const techStack = [
  "Linux (Ubuntu/Debian)",
  "Python / FastAPI / Node.js",
  "Docker, docker-compose",
  "Nginx, Cloudflare",
  "WireGuard, MikroTik",
];

export default function HostingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Настройка хостинга и VPS",
    provider: { "@type": "Organization", name: "MenuMaster", url: SITE_URL },
    areaServed: "KZ",
    description: "Настройка VPS, деплой, SSL, мониторинг для проектов в Казахстане",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        label="Услуга"
        title="Настройка хостинга и VPS в Казахстане"
        subtitle="Настраиваем хостинг, VPS, домен и SSL под ключ. Деплоим ваш проект и следим чтобы всё работало."
        cta1="Написать в WhatsApp"
        cta2
      />

      {/* What we do */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Состав" title="Что входит в настройку" className="mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {included.map((item, i) => (
              <div key={i} className="flex items-start gap-4 bg-[#111111] border border-[#1f1f1f] rounded-xl p-5 hover:border-[#AAFF00] transition-colors duration-300">
                <CheckCircle2 size={17} className="text-[#AAFF00] shrink-0 mt-0.5" />
                <p className="text-[#888888] text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Стек" title="Технологии" className="mb-10" />
          <div className="flex flex-wrap gap-3">
            {techStack.map((t) => (
              <div key={t} className="bg-[#111111] border border-[#1f1f1f] rounded-xl px-5 py-3 hover:border-[#AAFF00] transition-colors duration-300">
                <span
                  className="text-[#F5F5F5] font-medium text-sm"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {t}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Нужна настройка сервера?" subtitle="Напишите — обсудим задачу и подберём решение." />
    </>
  );
}
