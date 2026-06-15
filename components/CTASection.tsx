import { CONTACTS } from "@/lib/constants";
import { MessageCircle, Send } from "lucide-react";

interface CTASectionProps {
  title: string;
  subtitle?: string;
  cta1?: string;
  showTelegram?: boolean;
}

export default function CTASection({
  title,
  subtitle,
  cta1 = "Написать в WhatsApp",
  showTelegram = false,
}: CTASectionProps) {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden bg-[#111111] border border-[#1f1f1f] rounded-2xl p-10 sm:p-16 text-center">
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#AAFF00]/8 via-transparent to-transparent pointer-events-none" />
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#AAFF00]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F5F5] mb-4 leading-tight"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              {title}
            </h2>
            {subtitle && (
              <p className="text-[#888888] text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                {subtitle}
              </p>
            )}
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href={CONTACTS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#AAFF00] hover:bg-[#CCFF00] text-black font-bold px-8 py-4 rounded-xl transition-colors duration-300 shadow-lg shadow-[#AAFF00]/25 hover:shadow-[#CCFF00]/30 hover:scale-[1.03] text-base"
              >
                <MessageCircle size={18} />
                {cta1}
              </a>
              {showTelegram && (
                <a
                  href={CONTACTS.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 border border-white/20 hover:border-[#AAFF00] text-[#F5F5F5] hover:text-[#AAFF00] font-semibold px-8 py-4 rounded-xl transition-colors duration-300 text-base"
                >
                  <Send size={18} />
                  Telegram
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
