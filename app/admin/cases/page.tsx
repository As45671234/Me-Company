"use client";

import { useEffect, useState } from "react";
import AdminNav from "@/components/admin/AdminNav";
import { Plus, Trash2, Save, Star, StarOff } from "lucide-react";
import type { Case } from "@/lib/db";

const EMPTY: Omit<Case, "id"> = {
  name: "", desc: "", tag: "", stats: [], href: "/portfolio", featured: false, sort_order: 0,
};

export default function AdminCasesPage() {
  const [cases, setCases] = useState<Case[]>([]);
  const [editing, setEditing] = useState<(Case | Omit<Case, "id">) | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statsInput, setStatsInput] = useState("");

  async function load() {
    const res = await fetch("/api/admin/cases");
    setCases(await res.json());
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function openNew() {
    setEditing({ ...EMPTY });
    setStatsInput("");
  }

  function openEdit(c: Case) {
    setEditing({ ...c });
    setStatsInput(c.stats.join("\n"));
  }

  async function save() {
    if (!editing) return;
    setSaving(true);
    const stats = statsInput.split("\n").map((s) => s.trim()).filter(Boolean);
    const data = { ...editing, stats };

    if ("id" in data) {
      await fetch("/api/admin/cases", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } else {
      await fetch("/api/admin/cases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    }
    setSaving(false);
    setEditing(null);
    load();
  }

  async function remove(id: number) {
    if (!confirm("Удалить кейс?")) return;
    await fetch(`/api/admin/cases?id=${id}`, { method: "DELETE" });
    setCases((prev) => prev.filter((c) => c.id !== id));
  }

  const inputCls = "w-full bg-[#0A0A0A] border border-[#1f1f1f] rounded-lg px-3 py-2 text-[#F5F5F5] text-sm focus:outline-none focus:border-[#AAFF00] transition-colors";

  return (
    <div className="flex">
      <AdminNav />
      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-[#F5F5F5]" style={{ fontFamily: "var(--font-syne)" }}>
            Кейсы
          </h1>
          <button
            onClick={openNew}
            className="inline-flex items-center gap-2 bg-[#AAFF00] hover:bg-[#CCFF00] text-black font-bold px-4 py-2 rounded-lg text-sm transition-colors duration-300"
          >
            <Plus size={15} /> Добавить
          </button>
        </div>

        {/* Editor */}
        {editing && (
          <div className="bg-[#111111] border border-[#AAFF00]/30 rounded-xl p-6 mb-6 space-y-4">
            <h2 className="font-bold text-[#F5F5F5] mb-2" style={{ fontFamily: "var(--font-syne)" }}>
              {"id" in editing ? `Редактировать: ${editing.name}` : "Новый кейс"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#888888] uppercase tracking-wider mb-1.5">Название</label>
                <input className={inputCls} value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs text-[#888888] uppercase tracking-wider mb-1.5">Тег</label>
                <input className={inputCls} value={editing.tag} onChange={(e) => setEditing({ ...editing, tag: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs text-[#888888] uppercase tracking-wider mb-1.5">Описание</label>
                <textarea className={`${inputCls} resize-none`} rows={3} value={editing.desc} onChange={(e) => setEditing({ ...editing, desc: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs text-[#888888] uppercase tracking-wider mb-1.5">Метрики (по одной на строку)</label>
                <textarea className={`${inputCls} resize-none`} rows={3} value={statsInput} onChange={(e) => setStatsInput(e.target.value)} placeholder={"989 390 ₸ выручки\n1 182 оплаты\n23 автобуса"} />
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-[#888888] uppercase tracking-wider mb-1.5">Ссылка</label>
                  <input className={inputCls} value={editing.href} onChange={(e) => setEditing({ ...editing, href: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs text-[#888888] uppercase tracking-wider mb-1.5">Порядок</label>
                  <input type="number" className={inputCls} value={editing.sort_order} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} />
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={editing.featured} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} className="accent-[#AAFF00]" />
                  <span className="text-sm text-[#888888]">Флагманский проект</span>
                </label>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={save} disabled={saving} className="inline-flex items-center gap-2 bg-[#AAFF00] hover:bg-[#CCFF00] disabled:opacity-50 text-black font-bold px-5 py-2 rounded-lg text-sm transition-all">
                <Save size={14} /> {saving ? "Сохраняем..." : "Сохранить"}
              </button>
              <button onClick={() => setEditing(null)} className="text-sm text-[#888888] hover:text-[#F5F5F5] transition-colors px-3">
                Отмена
              </button>
            </div>
          </div>
        )}

        {/* List */}
        {loading ? (
          <div className="text-[#888888] text-sm">Загрузка...</div>
        ) : (
          <div className="space-y-2">
            {cases.map((c) => (
              <div key={c.id} className="bg-[#111111] border border-[#1f1f1f] rounded-xl px-5 py-4 flex items-center gap-4 hover:border-[#AAFF00] transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {c.featured && <Star size={12} className="text-[#CCFF00] shrink-0" />}
                    <span className="font-bold text-[#F5F5F5] text-sm truncate" style={{ fontFamily: "var(--font-syne)" }}>{c.name}</span>
                    <span className="text-xs bg-[#0F1A00] text-[#AAFF00] border border-[#AAFF00]/20 rounded-full px-2 py-0.5 shrink-0">{c.tag}</span>
                  </div>
                  <p className="text-xs text-[#888888] truncate">{c.desc}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => openEdit(c)} className="text-xs text-[#888888] hover:text-[#AAFF00] transition-colors px-2 py-1">Изменить</button>
                  <button onClick={() => remove(c.id)} className="text-[#888888] hover:text-red-400 transition-colors p-1">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
