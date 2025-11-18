import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { MarketingHeader } from "@/components/MarketingHeader";
import { MarketingFooter } from "@/components/MarketingFooter";
import { getMarketingContent } from "@/lib/cms";
import { getBlogPosts } from "@/lib/blog";

export default async function BlogIndexPage() {
  const content = await getMarketingContent();
  const posts = await getBlogPosts();

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-200px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-180px] top-1/3 h-[420px] w-[420px] rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute bottom-[-220px] left-[-120px] h-[460px] w-[460px] rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <MarketingHeader site={content.site} />

      <section className="relative flex h-64 flex-col items-center justify-center gap-4 border-b border-white/10 bg-slate-950/70 px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-cyan-200">Insights</p>
        <h1 className="text-4xl font-semibold text-white">Stories from the Envisify intelligence lab</h1>
        <p className="max-w-2xl text-sm text-slate-300">
          Cultural POVs, activation frameworks, and client spotlights designed to help your team move at the speed of
          communities.
        </p>
      </section>

      <main className="relative mx-auto grid max-w-6xl gap-12 px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post._id}
              href={`/blog/${post.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-slate-900/30 transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/10"
            >
              <div className="relative h-48 w-full overflow-hidden rounded-2xl">
                {post.coverImage ? (
                  <Image
                    src={post.coverImage.url}
                    alt={post.coverImage.alt ?? post.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-slate-900 text-sm text-slate-500">
                    Visual coming soon
                  </div>
                )}
                {post.tag && (
                  <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-black/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                    {post.tag}
                  </span>
                )}
              </div>
              <div className="mt-5 flex flex-1 flex-col gap-4">
                <div className="flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(post.publishedAt).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  {post.readingTime && (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readingTime}
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-semibold text-white">{post.title}</h2>
                <p className="text-sm text-slate-300">{post.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition group-hover:text-white">
                  Read story
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <MarketingFooter site={content.site} />
    </div>
  );
}
