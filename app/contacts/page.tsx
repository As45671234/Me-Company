import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { CONTACTS, SITE_URL } from "@/lib/constants";
import { MessageCircle, Send, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Контакты MenuMaster — связаться с разработчиком в Астане",
  description:
    "Напишите нам в WhatsApp или Telegram. Работаем из Астаны, берём проекты по всему Казахстану.",
  alternates: { canonical: `${SITE_URL}/contacts` },
  openGraph: {
    title: "Контакты MenuMaster — связаться с разработчиком в Астане",
    description: "Напишите нам в WhatsApp или Telegram. Работаем из Астаны по всему Казахстану.",
    url: `${SITE_URL}/contacts`,
  },
};

export default function ContactsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Контакты MenuMaster",
    url: `${SITE_URL}/contacts`,
    mainEntity: {
      "@type": "Organization",
      name: "MenuMaster",
      url: SITE_URL,
      telephone: "+7-776-623-0644",
      address: { "@type": "PostalAddress", addressLocality: "Астана", addressCountry: "KZ" },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="absolute -top-32 -left-16 w-96 h-96 bg-[#AAFF00]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#AAFF00] mb-6">
              <span className="w-4 h-px bg-[#AAFF00]" />
              Контакты
            </span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F5F5] leading-[1.05] mb-6"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              Обсудим ваш{" "}
              <span className="text-[#AAFF00]">проект</span>
            </h1>
            <p className="text-[#888888] text-lg leading-relaxed">
              Расскажите что нужно — ответим в течение нескольких часов.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Contact info */}
            <div className="space-y-5">
              <div className="bg-[#111111] border border-[#1f1f1f] rounded-2xl p-8">
                <h2
                  className="text-xl font-bold text-[#F5F5F5] mb-7"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  Как связаться
                </h2>
                <div className="space-y-6">
                  <a
                    href={CONTACTS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-center shrink-0 group-hover:border-green-500/50 transition-colors duration-300">
                      <MessageCircle size={22} className="text-green-400" />
                    </div>
                    <div>
                      <p className="text-xs text-[#444444] mb-0.5 uppercase tracking-wider">WhatsApp</p>
                      <p className="text-[#F5F5F5] font-semibold group-hover:text-[#AAFF00] transition-colors duration-300">
                        {CONTACTS.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={CONTACTS.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center shrink-0 group-hover:border-blue-500/50 transition-colors duration-300">
                      <Send size={20} className="text-blue-400" />
                    </div>
                    <div>
                      <p className="text-xs text-[#444444] mb-0.5 uppercase tracking-wider">Telegram</p>
                      <p className="text-[#F5F5F5] font-semibold group-hover:text-[#AAFF00] transition-colors duration-300">
                        {CONTACTS.telegramHandle}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#161616] border border-[#1f1f1f] rounded-xl flex items-center justify-center shrink-0">
                      <MapPin size={20} className="text-[#888888]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#444444] mb-0.5 uppercase tracking-wider">Город</p>
                      <p className="text-[#F5F5F5] font-semibold">{CONTACTS.city}</p>
                      <p className="text-xs text-[#888888] mt-0.5">Работаем по всему Казахстану</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#0F1A00] border border-[#AAFF00]/20 rounded-xl p-5">
                <p className="text-sm text-[#888888] leading-relaxed">
                  Отвечаем обычно в течение нескольких часов в рабочее время.
                  Для срочных вопросов — пишите в WhatsApp.
                </p>
              </div>
            </div>

            {/* Form */}
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
