"use client";

import { useState } from "react";
import { CONTACTS } from "@/lib/constants";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", contact: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch {}
    const text = `Заявка с сайта menumaster.kz%0AИмя: ${encodeURIComponent(form.name)}%0AКонтакт: ${encodeURIComponent(form.contact)}%0AЗадача: ${encodeURIComponent(form.message)}`;
    window.open(`https://wa.me/77766230644?text=${text}`, "_blank");
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#111111] border border-green-500/20 rounded-2xl p-10 text-center">
        <div className="w-14 h-14 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 size={28} className="text-green-400" />
        </div>
        <h3
          className="text-2xl font-bold text-[#F5F5F5] mb-2"
          style={{ fontFamily: "var(--font-syne)" }}
        >
          Спасибо!
        </h3>
        <p className="text-[#888888]">Ответим в течение нескольких часов.</p>
      </div>
    );
  }

  const inputClass =
    "w-full bg-[#0A0A0A] border border-[#1f1f1f] rounded-xl px-4 py-3 text-[#F5F5F5] placeholder-[#444444] focus:outline-none focus:border-[#AAFF00] transition-colors duration-300 text-sm";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#111111] border border-[#1f1f1f] rounded-2xl p-8 space-y-5"
    >
      <h2
        className="text-xl font-bold text-[#F5F5F5] mb-6"
        style={{ fontFamily: "var(--font-syne)" }}
      >
        Или оставьте заявку
      </h2>

      <div>
        <label htmlFor="name" className="block text-xs font-medium text-[#888888] uppercase tracking-wider mb-2">
          Имя
        </label>
        <input
          id="name"
          type="text"
          required
          placeholder="Ваше имя"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="contact" className="block text-xs font-medium text-[#888888] uppercase tracking-wider mb-2">
          WhatsApp или Telegram
        </label>
        <input
          id="contact"
          type="text"
          required
          placeholder="+7 XXX XXX XXXX или @username"
          value={form.contact}
          onChange={(e) => setForm({ ...form, contact: e.target.value })}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-medium text-[#888888] uppercase tracking-wider mb-2">
          Что нужно сделать
        </label>
        <textarea
          id="message"
          required
          rows={4}
          placeholder="Опишите задачу в двух словах..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#AAFF00] hover:bg-[#CCFF00] disabled:opacity-50 text-black font-bold px-6 py-3.5 rounded-xl transition-colors duration-300 text-base hover:scale-[1.01]"
      >
        {loading ? "Открываем WhatsApp..." : "Отправить заявку"}
      </button>

      <p className="text-xs text-[#444444] text-center">
        Или напрямую:{" "}
        <a
          href={CONTACTS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#AAFF00] hover:text-[#CCFF00] transition-colors"
        >
          WhatsApp
        </a>
        {" "}·{" "}
        <a
          href={CONTACTS.telegram}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#AAFF00] hover:text-[#CCFF00] transition-colors"
        >
          Telegram
        </a>
      </p>
    </form>
  );
}
