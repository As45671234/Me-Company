"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { CONTACTS } from "@/lib/constants";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32">
      {/* Background radial glow */}
      <div className="absolute -top-40 -left-20 w-[500px] h-[500px] bg-[#AAFF00]/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-[#CCFF00]/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="inline-flex items-center gap-2 bg-[#0F1A00] border border-[#AAFF00]/25 rounded-full px-4 py-1.5 text-sm text-[#AAFF00] font-medium mb-8"
          >
            <span className="w-1.5 h-1.5 bg-[#AAFF00] rounded-full animate-pulse" />
            Астана, Казахстан — работаем по всей стране
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="text-5xl sm:text-6xl lg:text-[80px] xl:text-[88px] font-bold leading-[1.05] tracking-tight mb-6"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            Разработка сайтов{" "}
            <span className="text-[#AAFF00]">и IT-решений</span>
            <br />в Астане
          </motion.h1>

          {/* Sub */}
          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="text-[#888888] text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl"
          >
            MenuMaster — делаем от лендинга до сложных платформ с оплатой, каталогом
            и автоматизацией. Под ключ, с поддержкой.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            custom={3}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-[#AAFF00] hover:bg-[#CCFF00] text-black font-bold px-8 py-4 rounded-xl transition-colors duration-300 shadow-lg shadow-[#AAFF00]/25 hover:shadow-[#CCFF00]/30 hover:scale-[1.03] text-base"
            >
              Портфолио <ArrowRight size={16} />
            </Link>
            <a
              href={CONTACTS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-[#AAFF00] text-[#F5F5F5] hover:text-[#AAFF00] font-semibold px-8 py-4 rounded-xl transition-colors duration-300 text-base"
            >
              <MessageCircle size={16} />
              Написать в WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
