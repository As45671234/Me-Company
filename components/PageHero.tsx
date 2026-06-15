import { MessageCircle, Send, ArrowRight } from "lucide-react";
import { CONTACTS } from "@/lib/constants";
import Link from "next/link";

interface PageHeroProps {
  label?: string;
  title: string;
  subtitle: string;
  cta1?: string;
  cta2?: boolean;
  cta1Href?: string;
}

export default function PageHero({
  label,
  title,
  subtitle,
  cta1 = "Написать в WhatsApp",
  cta2 = false,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="absolute -top-32 -left-16 w-96 h-96 bg-[#AAFF00]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl">
          {label && (
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#AAFF00] mb-6">
              <span className="w-4 h-px bg-[#AAFF00]" />
              {label}
            </span>
          )}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F5F5] leading-[1.05] mb-6"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            {title}
          </h1>
          <p className="text-[#888888] text-lg sm:text-xl leading-relaxed mb-10">
            {subtitle}
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={CONTACTS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#AAFF00] hover:bg-[#CCFF00] text-black font-bold px-8 py-4 rounded-xl transition-colors duration-300 shadow-lg shadow-[#AAFF00]/25 hover:scale-[1.03] text-base"
            >
              <MessageCircle size={17} />
              {cta1}
            </a>
            {cta2 && (
              <a
                href={CONTACTS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-white/15 hover:border-[#AAFF00] text-[#F5F5F5] hover:text-[#AAFF00] font-semibold px-8 py-4 rounded-xl transition-colors duration-300 text-base"
              >
                <Send size={17} />
                Telegram
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
