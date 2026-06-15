"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, FileText, Briefcase, MessageSquare, LogOut } from "lucide-react";

const links = [
  { href: "/admin", label: "Дашборд", Icon: LayoutDashboard, exact: true },
  { href: "/admin/leads", label: "Заявки", Icon: MessageSquare, exact: false },
  { href: "/admin/blog", label: "Блог", Icon: FileText, exact: false },
  { href: "/admin/cases", label: "Кейсы", Icon: Briefcase, exact: false },
];

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="w-56 shrink-0 bg-[#111111] border-r border-[#1f1f1f] min-h-screen flex flex-col">
      <div className="p-5 border-b border-[#1f1f1f]">
        <Link href="/" className="text-base font-bold text-white" style={{ fontFamily: "var(--font-syne)" }}>
          Menu<span className="text-[#AAFF00]">Master</span>
          <span className="text-xs text-[#888888] font-normal ml-2">admin</span>
        </Link>
      </div>

      <nav className="flex-1 p-3 space-y-0.5">
        {links.map(({ href, label, Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
                active
                  ? "bg-[#0F1A00] text-[#AAFF00] border border-[#AAFF00]/20"
                  : "text-[#888888] hover:text-[#F5F5F5] hover:bg-[#161616]"
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-[#1f1f1f]">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#888888] hover:text-red-400 hover:bg-[#161616] transition-colors duration-150 w-full"
        >
          <LogOut size={16} />
          Выйти
        </button>
      </div>
    </aside>
  );
}
