"use client";

import { useEffect, useState } from "react";
import AdminNav from "@/components/admin/AdminNav";
import { Plus, Trash2, Save, Eye, EyeOff, ExternalLink } from "lucide-react";
import { marked } from "marked";
import type { BlogPost } from "@/lib/db";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[а-яёА-ЯЁ]/g, (c) => {
      const map: Record<string, string> = { а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"yo",ж:"zh",з:"z",и:"i",й:"y",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"h",ц:"ts",ч:"ch",ш:"sh",щ:"shch",ъ:"",ы:"y",ь:"",э:"e",ю:"yu",я:"ya" };
      return map[c.toLowerCase()] ?? c;
    })
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

const EMPTY: Omit<BlogPost, "id" | "created_at" | "updated_at"> = {
  title: "", slug: "", excerpt: "", content: "", published: false,
};

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [editing, setEditing] = useState<(BlogPost | Omit<BlogPost, "id" | "created_at" | "updated_at">) | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);
  const [previewHtml, setPreviewHtml] = useState("");

  async function load() {
    const res = await fetch("/api/admin/blog");
    setPosts(await res.json());
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function openNew() {
    setEditing({ ...EMPTY });
    setPreview(false);
  }

  function openEdit(p: BlogPost) {
    setEditing({ ...p });
    setPreview(false);
  }

  function handleTitleChange(title: string) {
    if (!editing) return;
    setEditing({ ...editing, title, slug: "id" in editing ? editing.slug : slugify(title) });
  }

  async function save() {
    if (!editing) return;
    setSaving(true);
    const data = editing;
    if ("id" in data) {
      await fetch("/api/admin/blog", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } else {
      await fetch("/api/admin/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    }
    setSaving(false);
    setEditing(null);
    load();
  }

  async function togglePublish(post: BlogPost) {
    await fetch("/api/admin/blog", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: post.id, published: !post.published }),
    });
    load();
  }

  async function remove(id: number) {
    if (!confirm("Удалить статью?")) return;
    await fetch(`/api/admin/blog?id=${id}`, { method: "DELETE" });
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  const inputCls = "w-full bg-[#0A0A0A] border border-[#1f1f1f] rounded-lg px-3 py-2 text-[#F5F5F5] text-sm focus:outline-none focus:border-[#AAFF00] transition-colors";

  return (
    <div className="flex">
      <AdminNav />
      <main className="flex-1 p-8 min-w-0">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-[#F5F5F5]" style={{ fontFamily: "var(--font-syne)" }}>Блог</h1>
          <button
            onClick={openNew}
            className="inline-flex items-center gap-2 bg-[#AAFF00] hover:bg-[#CCFF00] text-black font-bold px-4 py-2 rounded-lg text-sm transition-all"
          >
            <Plus size={15} /> Новая статья
          </button>
        </div>

        {/* Editor */}
        {editing && (
          <div className="bg-[#111111] border border-[#AAFF00]/30 rounded-xl p-6 mb-6 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-bold text-[#F5F5F5]" style={{ fontFamily: "var(--font-syne)" }}>
                {"id" in editing ? "Редактировать статью" : "Новая статья"}
              </h2>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.published}
                    onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                    className="accent-[#AAFF00]"
                  />
                  <span className="text-xs text-[#888888]">Опубликовать</span>
                </label>
                <button
                  onClick={async () => {
                    if (!preview && editing) {
                      setPreviewHtml(await marked(editing.content));
                    }
                    setPreview(!preview);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs text-[#888888] hover:text-[#F5F5F5] transition-colors"
                >
                  {preview ? <EyeOff size={13} /> : <Eye size={13} />}
                  {preview ? "Редактор" : "Превью"}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#888888] uppercase tracking-wider mb-1.5">Заголовок</label>
              <input className={inputCls} value={editing.title} onChange={(e) => handleTitleChange(e.target.value)} placeholder="Как выбрать разработчика сайта..." />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#888888] uppercase tracking-wider mb-1.5">Slug (URL)</label>
                <input className={`${inputCls} font-mono text-xs`} value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} placeholder="kak-vybrat-razrabotchika" />
              </div>
              <div>
                <label className="block text-xs text-[#888888] uppercase tracking-wider mb-1.5">Краткое описание</label>
                <input className={inputCls} value={editing.excerpt} onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })} placeholder="2-3 предложения для превью..." />
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#888888] uppercase tracking-wider mb-1.5">
                Содержание (Markdown)
                <a
                  href="https://www.markdownguide.org/cheat-sheet/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-[#AAFF00] hover:text-[#CCFF00] normal-case"
                >
                  шпаргалка ↗
                </a>
              </label>
              {preview ? (
                <div
                  className="min-h-[300px] bg-[#0A0A0A] border border-[#1f1f1f] rounded-lg p-4 text-[#888888] text-sm leading-relaxed prose prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: previewHtml }}
                />
              ) : (
                <textarea
                  className={`${inputCls} resize-none font-mono text-xs leading-relaxed`}
                  rows={16}
                  value={editing.content}
                  onChange={(e) => setEditing({ ...editing, content: e.target.value })}
                  placeholder={"## Введение\n\nПишите статью здесь...\n\n### Подзаголовок\n\nТекст параграфа.\n\n- Пункт 1\n- Пункт 2"}
                />
              )}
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

        {/* Posts list */}
        {loading ? (
          <div className="text-[#888888] text-sm">Загрузка...</div>
        ) : posts.length === 0 ? (
          <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl p-12 text-center text-[#888888] text-sm">
            Статей пока нет. Создайте первую!
          </div>
        ) : (
          <div className="space-y-2">
            {posts.map((post) => (
              <div key={post.id} className="bg-[#111111] border border-[#1f1f1f] rounded-xl px-5 py-4 flex items-center gap-4 hover:border-[#AAFF00] transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`text-xs rounded-full px-2 py-0.5 border shrink-0 ${
                        post.published
                          ? "bg-green-500/10 text-green-400 border-green-500/20"
                          : "bg-[#1a1a1a] text-[#888888] border-[#1f1f1f]"
                      }`}
                    >
                      {post.published ? "Опубликована" : "Черновик"}
                    </span>
                    <span className="font-bold text-[#F5F5F5] text-sm truncate" style={{ fontFamily: "var(--font-syne)" }}>
                      {post.title}
                    </span>
                  </div>
                  <p className="text-xs text-[#888888]">
                    /blog/{post.slug} · {new Date(post.created_at).toLocaleDateString("ru-RU")}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {post.published && (
                    <a
                      href={`/blog/${post.slug}`}
                      target="_blank"
                      className="text-[#888888] hover:text-[#AAFF00] transition-colors p-1.5"
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                  <button onClick={() => togglePublish(post)} className="text-[#888888] hover:text-[#F5F5F5] transition-colors p-1.5">
                    {post.published ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                  <button onClick={() => openEdit(post)} className="text-xs text-[#888888] hover:text-[#AAFF00] transition-colors px-2 py-1">
                    Изменить
                  </button>
                  <button onClick={() => remove(post.id)} className="text-[#888888] hover:text-red-400 transition-colors p-1.5">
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
