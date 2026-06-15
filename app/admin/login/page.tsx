"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoading(false);
    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      const data = await res.json();
      setError(data.error ?? "Ошибка");
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-[#0F1A00] border border-[#AAFF00]/30 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Lock size={22} className="text-[#AAFF00]" />
          </div>
          <h1 className="text-2xl font-bold text-[#F5F5F5]" style={{ fontFamily: "var(--font-syne)" }}>
            Menu<span className="text-[#AAFF00]">Master</span> Admin
          </h1>
          <p className="text-[#888888] text-sm mt-1">Введите пароль для входа</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-[#111111] border border-[#1f1f1f] rounded-2xl p-8 space-y-4">
          <div>
            <label className="block text-xs text-[#888888] uppercase tracking-wider mb-2">Пароль</label>
            <input
              type="password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0A0A0A] border border-[#1f1f1f] rounded-xl px-4 py-3 text-[#F5F5F5] focus:outline-none focus:border-[#AAFF00] transition-colors text-sm"
              placeholder="••••••••"
            />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#AAFF00] hover:bg-[#CCFF00] disabled:opacity-50 text-black font-bold py-3 rounded-xl transition-colors duration-300 text-sm"
          >
            {loading ? "Вход..." : "Войти"}
          </button>
        </form>
      </div>
    </div>
  );
}
