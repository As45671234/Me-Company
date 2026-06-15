"use client";

import { useEffect, useState } from "react";
import AdminNav from "@/components/admin/AdminNav";
import { Check, Trash2, MessageCircle, Send } from "lucide-react";
import type { Lead } from "@/lib/db";

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    const res = await fetch("/api/admin/leads");
    setLeads(await res.json());
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function markRead(id: number) {
    await fetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setLeads((prev) => prev.map((l) => l.id === id ? { ...l, read: true } : l));
  }

  async function remove(id: number) {
    if (!confirm("Удалить заявку?")) return;
    await fetch(`/api/admin/leads?id=${id}`, { method: "DELETE" });
    setLeads((prev) => prev.filter((l) => l.id !== id));
  }

  const unread = leads.filter((l) => !l.read).length;

  return (
    <div className="flex">
      <AdminNav />
      <main className="flex-1 p-8">
        <div className="flex items-center gap-3 mb-8">
          <h1 className="text-2xl font-bold text-[#F5F5F5]" style={{ fontFamily: "var(--font-syne)" }}>
            Заявки
          </h1>
          {unread > 0 && (
            <span className="bg-[#0F1A00] text-[#AAFF00] border border-[#AAFF00]/20 text-xs rounded-full px-2.5 py-1 font-medium">
              {unread} новых
            </span>
          )}
        </div>

        {loading ? (
          <div className="text-[#888888] text-sm">Загрузка...</div>
        ) : leads.length === 0 ? (
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl p-12 text-center text-[#888888] text-sm">
            Заявок пока нет
          </div>
        ) : (
          <div className="space-y-3">
            {leads.map((lead) => (
              <div
                key={lead.id}
                className={`bg-[#111111] border rounded-xl p-5 transition-colors ${
                  lead.read ? "border-[#1f1f1f]" : "border-[#AAFF00]/30"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <span className="font-bold text-[#F5F5F5] text-sm" style={{ fontFamily: "var(--font-syne)" }}>
                        {lead.name}
                      </span>
                      <span className="text-xs text-[#888888]">{lead.contact}</span>
                      {!lead.read && (
                        <span className="text-xs bg-[#0F1A00] text-[#AAFF00] border border-[#AAFF00]/20 rounded-full px-2 py-0.5">
                          Новая
                        </span>
                      )}
                      <span className="text-xs text-[#444444] ml-auto">
                        {new Date(lead.created_at).toLocaleString("ru-RU", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                    <p className="text-sm text-[#888888] leading-relaxed">{lead.message}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-[#1a1a1a]">
                  <a
                    href={`https://wa.me/${lead.contact.replace(/\D/g, "")}?text=${encodeURIComponent(`Здравствуйте, ${lead.name}! Отвечаем на вашу заявку.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-green-400 hover:text-green-300 transition-colors font-medium"
                  >
                    <MessageCircle size={13} /> WhatsApp
                  </a>
                  <a
                    href={`https://t.me/${lead.contact.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 transition-colors font-medium"
                  >
                    <Send size={13} /> Telegram
                  </a>
                  <div className="ml-auto flex items-center gap-2">
                    {!lead.read && (
                      <button
                        onClick={() => markRead(lead.id)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#888888] hover:text-[#F5F5F5] transition-colors"
                      >
                        <Check size={13} /> Прочитано
                      </button>
                    )}
                    <button
                      onClick={() => remove(lead.id)}
                      className="inline-flex items-center gap-1.5 text-xs text-[#888888] hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={13} /> Удалить
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
