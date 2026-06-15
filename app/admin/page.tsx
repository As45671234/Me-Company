import { getAllLeads, getAllPosts, getAllCases, initDb } from "@/lib/db";
import AdminNav from "@/components/admin/AdminNav";
import { MessageSquare, FileText, Briefcase, Eye } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  await initDb();
  const [leads, posts, cases] = await Promise.all([
    getAllLeads(),
    getAllPosts(),
    getAllCases(),
  ]);

  const unreadLeads = leads.filter((l) => !l.read).length;
  const publishedPosts = posts.filter((p) => p.published).length;

  const stats = [
    { label: "Новых заявок", value: unreadLeads, total: leads.length, Icon: MessageSquare, href: "/admin/leads", color: "text-[#AAFF00]" },
    { label: "Статей в блоге", value: publishedPosts, total: posts.length, Icon: FileText, href: "/admin/blog", color: "text-blue-400" },
    { label: "Кейсов", value: cases.filter((c) => c.featured).length, total: cases.length, Icon: Briefcase, href: "/admin/cases", color: "text-green-400" },
  ];

  const recentLeads = leads.slice(0, 5);

  return (
    <div className="flex">
      <AdminNav />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-[#F5F5F5] mb-8" style={{ fontFamily: "var(--font-syne)" }}>
          Дашборд
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {stats.map(({ label, value, total, Icon, href, color }) => (
            <a
              key={href}
              href={href}
              className="bg-[#111111] border border-[#1f1f1f] rounded-xl p-6 hover:border-[#AAFF00] transition-colors duration-300 block"
            >
              <div className="flex items-start justify-between mb-4">
                <Icon size={20} className={color} />
                {value > 0 && (
                  <span className="text-xs bg-[#0F1A00] text-[#AAFF00] border border-[#AAFF00]/20 rounded-full px-2 py-0.5">
                    {value} новых
                  </span>
                )}
              </div>
              <div className="text-3xl font-bold text-[#F5F5F5] mb-1" style={{ fontFamily: "var(--font-syne)" }}>
                {total}
              </div>
              <div className="text-sm text-[#888888]">{label}</div>
            </a>
          ))}
        </div>

        {/* Recent leads */}
        <div className="bg-[#111111] border border-[#1f1f1f] rounded-xl">
          <div className="px-6 py-4 border-b border-[#1f1f1f] flex items-center justify-between">
            <h2 className="font-bold text-[#F5F5F5] text-sm" style={{ fontFamily: "var(--font-syne)" }}>
              Последние заявки
            </h2>
            <a href="/admin/leads" className="text-xs text-[#AAFF00] hover:text-[#CCFF00] transition-colors">
              Все →
            </a>
          </div>
          {recentLeads.length === 0 ? (
            <div className="px-6 py-10 text-center text-[#888888] text-sm">Заявок пока нет</div>
          ) : (
            <div className="divide-y divide-[#1a1a1a]">
              {recentLeads.map((lead) => (
                <div key={lead.id} className="px-6 py-4 flex items-start gap-4">
                  <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${lead.read ? "bg-[#333]" : "bg-[#AAFF00]"}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-sm font-medium text-[#F5F5F5]">{lead.name}</span>
                      <span className="text-xs text-[#888888]">{lead.contact}</span>
                    </div>
                    <p className="text-xs text-[#888888] truncate">{lead.message}</p>
                  </div>
                  <span className="text-xs text-[#444444] shrink-0">
                    {new Date(lead.created_at).toLocaleDateString("ru-RU")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
