import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";
import { SITE_URL } from "@/lib/constants";
import { Code2, CreditCard, TrendingUp, Wrench, ArrowRight, Calendar } from "lucide-react";
import { getAllPosts, initDb } from "@/lib/db";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "Блог MenuMaster — IT, SEO и разработка в Казахстане" },
  description:
    "Статьи про разработку, SEO, хостинг и IT-решения для бизнеса в Казахстане.",
  keywords: [
    "блог IT Казахстан",
    "SEO статьи",
    "веб-разработка советы",
    "Kaspi Pay подключить",
    "хостинг VPS",
    "Next.js разработка",
  ],
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "Блог MenuMaster — IT, SEO и разработка в Казахстане",
    description: "Статьи про разработку, SEO, хостинг и IT-решения для бизнеса в Казахстане.",
    url: `${SITE_URL}/blog`,
    type: "website",
    images: [{ url: "/og/blog.png", width: 1200, height: 630, alt: "Блог MenuMaster" }],
  },
};

const categories = [
  {
    Icon: Code2,
    title: "IT и разработка",
    posts: [
      { title: "Как выбрать разработчика сайта в Казахстане — на что смотреть" },
      { title: "Лендинг vs корпоративный сайт — что нужно вашему бизнесу" },
      { title: "Почему сайт не в Google — 7 частых причин" },
      { title: "Как настроить VPS сервер с нуля — пошагово" },
      { title: "Что такое captive portal и зачем он нужен бизнесу" },
    ],
  },
  {
    Icon: CreditCard,
    title: "Kaspi и платежи",
    posts: [
      { title: "Как подключить Kaspi Pay к своему сайту в Казахстане" },
      { title: "FreedomPay vs Kaspi Pay — что выбрать для интернет-магазина" },
      { title: "Как принимать оплату онлайн в Казахстане — обзор вариантов" },
    ],
  },
  {
    Icon: TrendingUp,
    title: "SEO и продвижение",
    posts: [
      { title: "SEO для малого бизнеса в Казахстане — с чего начать" },
      { title: "Как попасть в топ Google без бюджета на рекламу" },
      { title: "Яндекс.Метрика для новичков — что смотреть в первую очередь" },
    ],
  },
  {
    Icon: Wrench,
    title: "Нишевые темы",
    posts: [
      { title: "Nextcloud vs Google Drive — зачем бизнесу своё облако" },
      { title: "Wi-Fi монетизация в транспорте — как это работает" },
      { title: "MikroTik для малого бизнеса — что умеет и зачем нужен" },
    ],
  },
];

export default async function BlogPage() {
  await initDb();
  const publishedPosts = await getAllPosts(true);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Блог MenuMaster",
    url: `${SITE_URL}/blog`,
    description: "Статьи об IT, веб-разработке, SEO и платёжных системах в Казахстане",
    publisher: { "@type": "Organization", name: "MenuMaster", url: SITE_URL },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="absolute -top-32 -left-16 w-96 h-96 bg-[#AAFF00]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#AAFF00] mb-6">
              <span className="w-4 h-px bg-[#AAFF00]" />
              Блог
            </span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F5F5] leading-[1.05] mb-6"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              Полезное об IT,{" "}
              <span className="text-[#AAFF00]">разработке</span> и SEO
            </h1>
            <p className="text-[#888888] text-lg leading-relaxed">
              Пишем о том, с чем работаем каждый день. Практично, без воды — для бизнеса в Казахстане.
            </p>
          </div>
        </div>
      </section>

      {/* Published posts from DB */}
      {publishedPosts.length > 0 && (
        <section className="pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-xl font-bold text-[#F5F5F5] mb-6" style={{ fontFamily: "var(--font-syne)" }}>
              Опубликованные статьи
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {publishedPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col bg-[#111111] border border-[#1f1f1f] rounded-2xl p-6 hover:border-[#AAFF00] transition-colors duration-300 hover:-translate-y-1"
                >
                  <div className="flex-1 mb-4">
                    <h3
                      className="font-bold text-[#F5F5F5] mb-3 group-hover:text-[#AAFF00] transition-colors duration-300 leading-snug"
                      style={{ fontFamily: "var(--font-syne)" }}
                    >
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="text-[#888888] text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#1a1a1a]">
                    <span className="flex items-center gap-1.5 text-xs text-[#444444]">
                      <Calendar size={11} />
                      {new Date(post.created_at).toLocaleDateString("ru-RU", { day: "numeric", month: "short" })}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#AAFF00]/60 group-hover:text-[#AAFF00] transition-colors font-medium">
                      Читать <ArrowRight size={11} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why blog */}
      <section className={`${publishedPosts.length > 0 ? "pb-10" : "pb-10"} px-4 sm:px-6 lg:px-8`}>
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#0F1A00] border border-[#AAFF00]/20 rounded-2xl p-6 sm:p-8 max-w-2xl">
            <p className="text-[#888888] text-sm leading-relaxed">
              <span className="text-[#F5F5F5] font-medium">Блог — главный долгосрочный SEO-инструмент.</span>{" "}
              Каждая статья — отдельная страница в Google. Чем больше полезных статей, тем больше
              людей находят сайт по разным запросам.
            </p>
          </div>
        </div>
      </section>

      {/* Categories (content plan) */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="mb-2">
            <h2 className="text-xl font-bold text-[#F5F5F5] mb-1" style={{ fontFamily: "var(--font-syne)" }}>
              Скоро в блоге
            </h2>
            <p className="text-sm text-[#888888]">Темы которые готовим</p>
          </div>
          {categories.map(({ Icon, title, posts }) => (
            <div key={title}>
              <div className="flex items-center gap-3 mb-7">
                <div className="w-9 h-9 bg-[#0F1A00] border border-[#AAFF00]/20 rounded-xl flex items-center justify-center">
                  <Icon size={16} className="text-[#AAFF00]" />
                </div>
                <h3
                  className="text-lg font-bold text-[#F5F5F5]"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  {title}
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {posts.map((post) => (
                  <div
                    key={post.title}
                    className="group flex flex-col justify-between bg-[#111111] border border-[#1f1f1f] rounded-xl p-5 cursor-default"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="text-[#888888] text-sm font-medium leading-relaxed">
                        {post.title}
                      </h4>
                      <span className="text-xs bg-[#161616] border border-[#1f1f1f] text-[#444444] rounded-full px-2 py-0.5 shrink-0">
                        Скоро
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection
        title="Хотите статью про ваш бизнес?"
        subtitle="Пишем кейсы и материалы о реальных проектах — это работает для SEO."
        cta1="Написать в WhatsApp"
      />
    </>
  );
}
