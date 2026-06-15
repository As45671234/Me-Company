import Link from "next/link";
import { MessageCircle, Send, MapPin } from "lucide-react";
import { CONTACTS, SITE_NAME } from "@/lib/constants";

export default function Footer() {
  const services = [
    { label: "Лендинги и сайты", href: "/landing" },
    { label: "E-commerce + CRM", href: "/ecommerce" },
    { label: "SEO оптимизация", href: "/seo" },
    { label: "Хостинг и VPS", href: "/hosting" },
    { label: "IT помощь", href: "/it-help" },
    { label: "PersonalCloud", href: "/personalcloud" },
    { label: "WiFi-Pay", href: "/wifipay" },
    { label: "Интеграция платежей", href: "/payments" },
  ];

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#1f1f1f] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-syne)" }}>
              Menu<span className="text-[#AAFF00]">Master</span>
            </Link>
            <p className="mt-4 text-sm text-[#888888] leading-relaxed">
              Full-stack разработка сайтов и IT‑решений для бизнеса в Казахстане.
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-sm text-[#444444]">
              <MapPin size={13} />
              {CONTACTS.city}
            </div>
          </div>

          {/* Services col 1 */}
          <div>
            <h3 className="text-xs font-semibold text-[#444444] uppercase tracking-[0.15em] mb-5">
              Услуги
            </h3>
            <ul className="space-y-2.5">
              {services.slice(0, 4).map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm text-[#888888] hover:text-[#AAFF00] transition-colors duration-150"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services col 2 */}
          <div>
            <h3 className="text-xs font-semibold text-[#444444] uppercase tracking-[0.15em] mb-5">
              Ещё
            </h3>
            <ul className="space-y-2.5">
              {services.slice(4).map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm text-[#888888] hover:text-[#AAFF00] transition-colors duration-150"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/portfolio" className="text-sm text-[#888888] hover:text-[#AAFF00] transition-colors duration-150">
                  Портфолио
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-[#888888] hover:text-[#AAFF00] transition-colors duration-150">
                  Блог
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-xs font-semibold text-[#444444] uppercase tracking-[0.15em] mb-5">
              Контакты
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={CONTACTS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-[#888888] hover:text-[#AAFF00] transition-colors duration-150 group"
                >
                  <MessageCircle size={15} className="text-green-500 group-hover:text-[#AAFF00] transition-colors shrink-0" />
                  WhatsApp {CONTACTS.phone}
                </a>
              </li>
              <li>
                <a
                  href={CONTACTS.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-[#888888] hover:text-[#AAFF00] transition-colors duration-150 group"
                >
                  <Send size={15} className="text-blue-400 group-hover:text-[#AAFF00] transition-colors shrink-0" />
                  Telegram {CONTACTS.telegramHandle}
                </a>
              </li>
              <li>
                <Link
                  href="/contacts"
                  className="text-sm text-[#AAFF00] hover:text-[#CCFF00] transition-colors duration-150 font-medium"
                >
                  Оставить заявку →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#161616] flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-[#333333]">
            © {new Date().getFullYear()} {SITE_NAME}. Астана, Казахстан.
          </p>
          <p className="text-xs text-[#2a2a2a] font-mono">menumaster.kz</p>
        </div>
      </div>
    </footer>
  );
}
