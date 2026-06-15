"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Wifi } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";

const caseStats = [
  { value: "23", label: "автобуса подключено" },
  { value: "989390", display: "989 390 ₸", label: "выручка клиента" },
  { value: "1182", display: "1 182", label: "успешных оплат" },
];

export default function CaseCardAnimated() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative overflow-hidden bg-[#111111] border border-[#1f1f1f] rounded-2xl p-8 sm:p-12 hover:border-[#AAFF00] transition-colors duration-300"
    >
      {/* Glow */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#AAFF00]/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.15em] uppercase text-[#AAFF00] bg-[#0F1A00] border border-[#AAFF00]/20 rounded-full px-3 py-1">
            <Wifi size={11} />
            Главный кейс
          </span>
        </div>

        <h2
          className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F5F5F5] mb-4 leading-tight max-w-2xl"
          style={{ fontFamily: "var(--font-syne)" }}
        >
          WiFi-Pay — платный интернет
          <br />в автобусах Астаны
        </h2>

        <p className="text-[#888888] text-base sm:text-lg leading-relaxed mb-10 max-w-2xl">
          Построил платёжную Wi-Fi инфраструктуру для городского транспорта: 23 роутера
          MikroTik, единый сервер, captive portal, оплата через FreedomPay и Kaspi.
          За всё время работы системы — более{" "}
          <span className="text-[#AAFF00] font-semibold">989 000 тенге</span> выручки клиента.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {caseStats.map((s) => (
            <div
              key={s.label}
              className="bg-[#0A0A0A] border border-[#1f1f1f] rounded-xl p-5"
            >
              <div
                className="text-2xl sm:text-3xl font-bold text-[#AAFF00] mb-1.5"
                style={{ fontFamily: "var(--font-syne)" }}
              >
                <AnimatedCounter value={s.display ?? s.value} />
              </div>
              <div className="text-sm text-[#888888]">{s.label}</div>
            </div>
          ))}
        </div>

        <Link
          href="/wifipay"
          className="inline-flex items-center gap-2 text-[#AAFF00] hover:text-[#CCFF00] font-semibold transition-colors duration-300 group"
        >
          Подробнее о проекте
          <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform duration-200" />
        </Link>
      </div>
    </motion.div>
  );
}
