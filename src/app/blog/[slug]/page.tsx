import { notFound } from "next/navigation";
import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { Calendar, Clock } from "lucide-react";
import { MarketingHeader } from "@/components/MarketingHeader";
import { MarketingFooter } from "@/components/MarketingFooter";
import { getMarketingContent } from "@/lib/cms";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/blog";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const [siteContent, post] = await Promise.all([getMarketingContent(), getBlogPostBySlug(slug)]);

  if (!post) {
    notFound();
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-200px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-180px] top-1/3 h-[420px] w-[420px] rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute bottom-[-220px] left-[-120px] h-[460px] w-[460px] rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <MarketingHeader site={siteContent.site} />

      <article className="relative mx-auto max-w-3xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Insights</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">{post.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-400">
          {post.tag && (
            <span className="inline-flex items-center rounded-full border border-white/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
              {post.tag}
            </span>
          )}
          <span className="inline-flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            {new Date(post.publishedAt).toLocaleDateString(undefined, {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          {post.readingTime && (
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {post.readingTime}
            </span>
          )}
        </div>

        {post.coverImage && (
          <div className="mt-8 overflow-hidden rounded-3xl border border-white/10">
            <Image
              src={post.coverImage.url}
              alt={post.coverImage.alt ?? post.title}
              width={1200}
              height={600}
              className="w-full object-cover"
            />
          </div>
        )}

        <div className="prose prose-invert mt-10 max-w-none space-y-6 text-slate-200">
          <PortableText
            value={post.content}
            components={{
              block: {
                normal: ({ children }) => <p className="leading-relaxed text-slate-200">{children}</p>,
              },
            }}
          />
        </div>
      </article>

      <MarketingFooter site={siteContent.site} />
    </div>
  );
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}
