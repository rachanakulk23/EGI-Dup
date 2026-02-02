import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BrainCircuit, Sparkles } from "lucide-react";
import { MarketingHeader } from "@/components/MarketingHeader";
import { MarketingFooter } from "@/components/MarketingFooter";
import { getMarketingContent } from "@/lib/cms";
import { getIconByKey } from "@/lib/iconMap";
import { getBlogPosts } from "@/lib/blog";

export default async function Home() {
  const content = await getMarketingContent();
  const blogPosts = await getBlogPosts(4);
  const { site, shared, home } = content;

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      {home.hero.backgroundVideo && (
        <video
          autoPlay
          playsInline
          loop
          muted
          className="absolute w-full"
          src={home.hero.backgroundVideo}
        />
      )}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-200px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-180px] top-1/3 h-[420px] w-[420px] rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute bottom-[-220px] left-[-120px] h-[460px] w-[460px] rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <MarketingHeader site={site} />

      <main className="relative mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 pt-28">
        <section className="grid gap-14 rounded-[2.5rem] border border-white/10 bg-white/5 p-10 backdrop-blur-xl md:grid-cols-[1.2fr_1fr] md:p-14">
          <div className="flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">
              {home.hero.badge}
            </span>
            <h1 className="text-3xl font-semibold leading-tight text-white sm:text-5xl">
              {home.hero.title}
            </h1>
            <p className="text-base text-slate-200 sm:text-lg">
              {home.hero.description}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href={home.hero.primaryCta.href}
                className="group flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-slate-900/60 transition hover:bg-white hover:text-slate-950"
              >
                {home.hero.primaryCta.label}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              {home.hero.secondaryCta && (
                <Link
                  href={home.hero.secondaryCta.href}
                  className="rounded-full border border-white/30 px-6 py-3 text-center text-sm font-semibold text-white transition hover:border-white"
                >
                  {home.hero.secondaryCta.label}
                </Link>
              )}
            </div>
            <div className="flex flex-wrap gap-6 pt-4 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-cyan-300" />
                <span>Supported by human strategists</span>
              </div>
              <div className="flex items-center gap-2">
                <BrainCircuit className="h-4 w-4 text-purple-300" />
                <span>10x faster insights</span>
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/50 p-6">
            <div className="grid gap-6 sm:grid-cols-1">
              <div className="relative overflow-hidden flex justify-center rounded-[2rem] border-2 border-white/20 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-2 shadow-2xl shadow-blue-900/40">
                <div className="relative h-[360px] w-[280px] flex justify-center overflow-hidden rounded-[1.7rem]">
                  <Image
                    src="/EGI_Branded_HeadGridImages.png"
                    alt="Audience intelligence dashboard"
                    fill
                    className="mx-auto object-contain"
                    sizes="280px"
                    priority
                  />
                </div>
              </div>
              {/* {home.metrics.map((metric) => ( */}
              {/*   <div */}
              {/*     key={metric.label} */}
              {/*     className="rounded-2xl border border-white/5 bg-white/5 p-4 text-center text-white shadow-md shadow-slate-900/30" */}
              {/*   > */}
              {/*     <p className="text-3xl font-semibold">{metric.value}</p> */}
              {/*     <p className="mt-2 text-xs uppercase tracking-[0.35em] text-slate-400">{metric.label}</p> */}
              {/*   </div> */}
              {/* ))} */}
            </div>
            <div className="mt-6 space-y-4 text-sm text-slate-300">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-purple-200">
                  Realtime Signals
                </p>
                <p className="text-white">
                  Engagement surfaces refreshed every 3 minutes
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">
                  Security
                </p>
                <p className="text-white">
                  SOC 2 Type II controls & consent-forward scraping
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-12">
          <div className="flex flex-col items-start gap-4 text-left sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">
                Platform In Motion
              </p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                From cultural signals to business outcomes.
              </h2>
              <p className="text-sm text-slate-300">
                Our modular platform fuses proprietary datasets, adaptive AI,
                and human interpretation to help teams discover, decide, and
                deliver in one flow.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white transition hover:border-white"
            >
              View all capabilities
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {shared.services.map((service) => (
              <article
                key={service.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10"
              >
                <div className="relative mb-5 h-40 w-full overflow-hidden rounded-2xl">
                  {service.image ? (
                    <Image
                      src={service.image.url}
                      alt={service.image.alt ?? service.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(min-width: 768px) 33vw, 100vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-slate-900 text-sm text-slate-500">
                      Image coming soon
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-slate-300">
                  {service.description}
                </p>
                <button className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition group-hover:text-white">
                  Discover more
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          {shared.platformHighlights.map((item) => {
            const Icon = getIconByKey(item.iconKey);
            return (
              <div
                key={item.title}
                className="group flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/20 hover:bg-white/10"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-slate-100 shadow-lg shadow-blue-500/30">
                  {Icon && <Icon className="h-6 w-6" />}
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300">{item.description}</p>
                </div>
              </div>
            );
          })}
        </section>

        <section className="grid gap-10 rounded-[2.5rem] border border-white/10 bg-white/5 p-10 backdrop-blur-xl md:grid-cols-[1.1fr_0.9fr] md:p-14">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-purple-200">
              Precision + Empathy
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Measurable Growth with AI-powered Cultural Intelligence
            </h2>
            <p className="text-sm text-slate-300">
              Get a nuanced view of your audience dynamics. Our SaaS platform
              uncovers trends, sentiments, and opportunities across cultures so
              you can make confident decisions.
            </p>
            <ul className="space-y-4 text-sm text-slate-200">
              <li className="flex items-start gap-3">
                <ArrowRight className="mt-1 h-4 w-4 text-amber-300" />
                <span>
                  Interactive dashboards translate signals into actionable
                  blueprints.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowRight className="mt-1 h-4 w-4 text-purple-300" />
                <span>
                  Explainability layers deconstruct model decisions for every
                  stakeholder.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ArrowRight className="mt-1 h-4 w-4 text-cyan-300" />
                <span>
                  Activation pods keep programs accountable with real-time
                  telemetry.
                </span>
              </li>
            </ul>
            <Link
              href="/dashboard"
              className="rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/30 transition hover:from-cyan-300 hover:via-blue-400 hover:to-purple-400"
            >
              Explore Dashboard
            </Link>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 m-auto h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />
            <div className="relative flex w-full max-w-sm flex-col gap-4 overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70 p-6">
              <p className="text-sm text-slate-200">Live Cultural Dashboard</p>
              <Image
                src="/cultural-insights-platform-dashboard.png"
                alt="Analytics dashboard"
                width={600}
                height={400}
                className="rounded-2xl object-cover"
              />
              <div className="grid gap-3 text-xs text-slate-300">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span>Affinity pulse (Latinx Gen Z)</span>
                  <span className="text-cyan-200">▲ 18%</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span>Product relevance (Beauty)</span>
                  <span className="text-purple-200">▲ 11%</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span>Community trust index</span>
                  <span className="text-amber-200">▲ 9%</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-12">
          <div className="space-y-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">
              Why Envisify
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Built for teams designing the future of belonging.
            </h2>
            <p className="mx-auto max-w-2xl text-sm text-slate-300">
              Pair platform capability with human expertise. Every engagement
              includes cultural strategists, data scientists, and activation
              partners.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {shared.differentiators.map((item) => {
              const Icon = getIconByKey(item.iconKey);
              return (
                <div
                  key={item.title}
                  className="group flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/20 hover:bg-white/10"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 text-white shadow-lg shadow-cyan-500/30">
                    {Icon && <Icon className="h-6 w-6" />}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-purple-200">
                Insights
              </p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Our latest research uncovered.
              </h2>
              <p className="text-sm text-slate-300">
                Stay ahead with fresh POVs on cultural influence, buying
                intentions, and brand belonging.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white transition hover:border-white"
            >
              See the full library
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {blogPosts.map((post) => (
              <Link
                key={post._id}
                href={`/blog/${post.slug}`}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition hover:border-white/20 hover:bg-white/10"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  {post.coverImage ? (
                    <Image
                      src={post.coverImage.url}
                      alt={post.coverImage.alt ?? post.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(min-width: 768px) 50vw, 100vw"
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
                <div className="space-y-3 p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                    Insights
                  </p>
                  <h3 className="text-2xl font-semibold text-white">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-300">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition group-hover:text-white">
                    Read insight
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <MarketingFooter site={site} />
    </div>
  );
}
