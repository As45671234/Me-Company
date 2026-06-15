import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { marked } from "marked";
import { getPostBySlug, getAllPosts, initDb } from "@/lib/db";
import { SITE_URL } from "@/lib/constants";
import { ArrowLeft, Calendar } from "lucide-react";

export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>;
}

// Pre-render all published slugs at build time
export async function generateStaticParams() {
  await initDb();
  const posts = await getAllPosts(true);
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  await initDb();
  const post = await getPostBySlug(slug);
  if (!post || !post.published) return { title: "Статья не найдена" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${SITE_URL}/blog/${slug}` },
    openGraph: {
      title: `${post.title} | MenuMaster`,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${slug}`,
      type: "article",
      publishedTime: post.created_at,
      modifiedTime: post.updated_at,
      authors: ["MenuMaster"],
      images: [{ url: "/og/blog.png", width: 1200, height: 630, alt: post.title }],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  await initDb();
  const post = await getPostBySlug(slug);

  if (!post || !post.published) notFound();

  const html = await marked(post.content);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: `${SITE_URL}/blog/${slug}`,
    datePublished: post.created_at,
    dateModified: post.updated_at,
    author: { "@type": "Organization", name: "MenuMaster", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "MenuMaster",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
    },
    image: `${SITE_URL}/og/blog.png`,
    inLanguage: "ru",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-[#888888] hover:text-[#AAFF00] transition-colors mb-10"
          >
            <ArrowLeft size={14} />
            Все статьи
          </Link>

          <header className="mb-12">
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F5F5] leading-[1.1] mb-6"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="text-[#888888] text-lg leading-relaxed mb-6">{post.excerpt}</p>
            )}
            <div className="flex items-center gap-2 text-xs text-[#444444]">
              <Calendar size={12} />
              {new Date(post.created_at).toLocaleDateString("ru-RU", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </div>
          </header>

          <hr className="border-[#1f1f1f] mb-12" />

          <div
            className="prose prose-invert max-w-none
              prose-headings:font-bold prose-headings:text-[#F5F5F5]
              prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl
              prose-p:text-[#888888] prose-p:leading-relaxed
              prose-a:text-[#AAFF00] prose-a:no-underline hover:prose-a:text-[#CCFF00]
              prose-strong:text-[#F5F5F5]
              prose-code:text-[#AAFF00] prose-code:bg-[#0F1A00] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:before:content-none prose-code:after:content-none
              prose-pre:bg-[#111111] prose-pre:border prose-pre:border-[#1f1f1f] prose-pre:rounded-xl
              prose-blockquote:border-l-[#AAFF00] prose-blockquote:text-[#888888]
              prose-ul:text-[#888888] prose-ol:text-[#888888]
              prose-li:marker:text-[#AAFF00]
              prose-hr:border-[#1f1f1f]
              prose-img:rounded-xl prose-img:border prose-img:border-[#1f1f1f]"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </article>
    </>
  );
}
