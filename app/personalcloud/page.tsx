import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import { SITE_URL } from "@/lib/constants";
import { CheckCircle2, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Личное облако — альтернатива Google Drive в Казахстане",
  description:
    "Nextcloud на вашем сервере. Полная конфиденциальность, никаких чужих серверов. Установка под ключ в Астане.",
  keywords: [
    "личное облако Казахстан",
    "Nextcloud установка",
    "альтернатива Google Drive",
    "облачное хранилище бизнес",
    "конфиденциальность данных",
    "PersonalCloud Астана",
    "Cloudflare tunnel",
  ],
  alternates: { canonical: `${SITE_URL}/personalcloud` },
  openGraph: {
    title: "Личное облако — альтернатива Google Drive в Казахстане | MenuMaster",
    description: "Nextcloud на вашем сервере. Полная конфиденциальность, никаких чужих серверов. Установка под ключ в Астане.",
    url: `${SITE_URL}/personalcloud`,
    type: "website",
    images: [{ url: "/og/personalcloud.png", width: 1200, height: 630, alt: "Личное облако Nextcloud в Казахстане" }],
  },
};

const reasons = [
  "Корпоративные документы не попадают на серверы Google или Microsoft",
  "Полный контроль — вы знаете где физически хранятся данные",
  "Работает как привычный диск — загрузка, папки, общий доступ",
  "Можно поставить на ПК сотрудника, свой сервер или VPS",
  "Доступ с любого устройства через браузер или приложение",
];

const included = [
  "Установка и настройка Nextcloud",
  "Настройка домена и HTTPS",
  "Туннель через Cloudflare (доступ без статического IP)",
  "Приложение-лаунчер для удобного запуска",
  "Инструкция по использованию",
  "Поддержка после запуска",
];

export default function PersonalCloudPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "PersonalCloud — личное облачное хранилище",
    provider: { "@type": "Organization", name: "MenuMaster", url: SITE_URL },
    areaServed: "KZ",
    description: "Установка Nextcloud, личное облако для бизнеса в Казахстане",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        label="Продукт"
        title="Личное облако — альтернатива Google Drive в Казахстане"
        subtitle="Настраиваем персональное облачное хранилище на базе Nextcloud. Работает как Google Drive — но данные хранятся там, где вы решили. Никаких чужих серверов."
        cta1="Обсудить в WhatsApp"
        cta2
      />

      {/* Why */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Зачем" title="Почему бизнес выбирает PersonalCloud" className="mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {reasons.map((r, i) => (
              <div key={i} className="flex items-start gap-4 bg-[#111111] border border-[#1f1f1f] rounded-xl p-5 hover:border-[#AAFF00] transition-colors duration-300">
                <CheckCircle2 size={17} className="text-[#AAFF00] shrink-0 mt-0.5" />
                <p className="text-[#888888] text-sm leading-relaxed">{r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Состав" title="Что входит в установку" className="mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {included.map((item, i) => (
              <div key={i} className="bg-[#111111] border border-[#1f1f1f] rounded-xl p-5 flex items-start gap-4 hover:border-[#AAFF00] transition-colors duration-300">
                <CheckCircle2 size={17} className="text-[#AAFF00] shrink-0 mt-0.5" />
                <p className="text-[#888888] text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-2xl p-8 sm:p-12 max-w-2xl hover:border-[#AAFF00] transition-colors duration-300">
            <div className="flex items-center gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.15em] uppercase text-[#AAFF00] bg-[#0F1A00] border border-[#AAFF00]/20 rounded-full px-3 py-1">
                <Shield size={11} />
                Кейс
              </span>
            </div>
            <h3
              className="text-xl font-bold text-[#F5F5F5] mb-4"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              Первая установка
            </h3>
            <p className="text-[#888888] leading-relaxed text-sm">
              Развернули PersonalCloud на ПК клиента в Астане. Настроен доступ через Cloudflare,
              смена пароля из приложения, автозапуск. Клиент доволен — управляет своими файлами
              полностью самостоятельно.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Хотите своё личное облако?"
        subtitle="Расскажите о задаче — подберём вариант под ваши нужды."
        cta1="Обсудить в WhatsApp"
      />
    </>
  );
}
