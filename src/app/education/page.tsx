import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MarketingHeader } from "@/components/MarketingHeader";
import { MarketingFooter } from "@/components/MarketingFooter";
import { getMarketingContent } from "@/lib/cms";
import { getIconByKey } from "@/lib/iconMap";
import { getBlogPosts } from "@/lib/blog";

function Check() {
  return (
    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-500/10 text-orange-600 ring-1 ring-orange-500/20">
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 0 1 0 1.414l-7.5 7.5a1 1 0 0 1-1.414 0l-3-3a1 1 0 1 1 1.414-1.414L8.5 12.086l6.793-6.793a1 1 0 0 1 1.414 0Z"
          clipRule="evenodd"
        />
      </svg>
    </span>
  );
}

function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3 leading-relaxed text-slate-300">
      <Check />
      <span>{children}</span>
    </li>
  );
}

type SectionProps = {
  title: string;
  description?: string;
  items: string[];
  cta?: { label?: string; href?: string };
};

function SectionList({ title, description, items, cta }: SectionProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-extrabold text-white">{title}</h3>
      {description && <p className="text-slate-300">{description}</p>}
      <ul className="mt-2 space-y-3">
        {items.map((item) => (
          <Bullet key={item}>{item}</Bullet>
        ))}
      </ul>
      {cta?.label && (
        <Link
          href={cta.href ?? "#"}
          className="mt-4 inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2 text-white shadow-sm transition hover:bg-emerald-600"
        >
          {cta.label}
        </Link>
      )}
    </div>
  );
}

export default async function Education() {
  const content = await getMarketingContent();
  const blogPosts = await getBlogPosts(4);
  const { site, education, shared } = content;

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-200px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-180px] top-1/3 h-[420px] w-[420px] rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute bottom-[-220px] left-[-120px] h-[460px] w-[460px] rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <MarketingHeader site={site} />

      <div className="relative w-full bg-red-500">
        {education.heroVideo && (
          <video
            className="absolute inset-0 h-48 w-full object-cover"
            src={education.heroVideo}
            autoPlay
            playsInline
            loop
            muted
          />
        )}
        <div className="relative z-10 flex h-48 flex-col items-center justify-center bg-black/50 px-6 text-center">
          <h2 className="text-4xl font-bold">{education.heroTitle}</h2>
          <p className="mt-2 text-slate-200">{education.heroSubtitle}</p>
        </div>
      </div>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 pt-28">
        <section className="w-full">
          <div className="grid gap-10 md:grid-cols-2 md:gap-12">
            <div className="space-y-10">
              <SectionList
                title={education.overview.title}
                description={education.overview.description}
                items={education.overview.items}
              />
              <SectionList title={education.benefits.title} items={education.benefits.items} />
              <SectionList
                title={education.training.title}
                items={education.training.items}
                cta={{
                  label: education.training.ctaLabel,
                  href: education.training.ctaHref,
                }}
              />
            </div>
            <div className="space-y-6">
              <div className="rounded-xl border border-slate-200 bg-slate-900 p-5 text-slate-100 shadow-sm">
                <p className="text-sm leading-relaxed">
                  <span className="font-semibold text-amber-300">{education.callout.highlight}</span>{" "}
                  {education.callout.body}
                </p>
              </div>
              <ul className="space-y-3">
                {education.rightBullets.map((item) => (
                  <Bullet key={item}>{item}</Bullet>
                ))}
              </ul>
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
                Our modular platform fuses proprietary datasets, adaptive AI, and human interpretation to help teams
                discover, decide, and deliver in one flow.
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
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/10"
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
                <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm text-slate-300">{service.description}</p>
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
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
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
              Get a nuanced view of audience dynamics. Our SaaS platform uncovers trends, sentiments, and opportunities
              so you can make confident decisions, faster.
            </p>
            <ul className="space-y-4 text-sm text-slate-200">
              <Bullet>Interactive dashboards translate signals into actionable growth blueprints.</Bullet>
              <Bullet>Explainability layers deconstruct model decisions for every stakeholder.</Bullet>
              <Bullet>Activation pods keep programs accountable with impact telemetry.</Bullet>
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
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Why Envisify</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Built for teams designing the future of belonging.
            </h2>
            <p className="mx-auto max-w-2xl text-sm text-slate-300">
              Pair platform capability with human expertise. Every engagement includes dedicated cultural strategists,
              data scientists, and activation partners.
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
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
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
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-purple-200">Insights</p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Our latest research uncovered.
              </h2>
              <p className="text-sm text-slate-300">
                Stay ahead with fresh POVs on cultural influence, buying intentions, and brand belonging.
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
                  <h3 className="text-2xl font-semibold text-white">{post.title}</h3>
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
