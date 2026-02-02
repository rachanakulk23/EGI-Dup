import Image from "next/image";
import { MarketingHeader } from "@/components/MarketingHeader";
import { MarketingFooter } from "@/components/MarketingFooter";
import { getMarketingContent } from "@/lib/cms";

export default async function About() {
  const content = await getMarketingContent();
  const { site, about } = content;

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-200px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-180px] top-1/3 h-[420px] w-[420px] rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute bottom-[-220px] left-[-120px] h-[460px] w-[460px] rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <MarketingHeader site={site} />

      <div className="relative w-full bg-slate-900">
        {about.heroVideo && (
          <video
            className="absolute inset-0 h-48 w-full object-cover"
            src={about.heroVideo}
            autoPlay
            playsInline
            loop
            muted
          />
        )}
        <div className="relative z-10 flex h-48 items-center justify-center bg-black/50 px-6">
          <h2 className="text-4xl font-bold text-center">{about.heroTitle}</h2>
        </div>
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-24 pt-16">
        <section className="space-y-6 text-center">
          <h2 className="text-blue-200 text-2xl font-bold">
            {about.teamSectionTitle}
          </h2>
          <div className="grid gap-10 sm:grid-cols-3">
            {about.teamMembers.map((member) => (
              <div
                key={member.name}
                className="flex flex-col items-center text-slate-200"
              >
                {member.image && (
                  <Image
                    src={member.image.url}
                    alt={member.image.alt ?? member.name}
                    width={128}
                    height={128}
                    className="h-32 w-32 rounded-full object-cover"
                  />
                )}
                <h4 className="mt-4 font-semibold text-white">{member.name}</h4>
                <p className="text-sm text-slate-400">{member.title}</p>
                {member.ctaLabel && (
                  <a
                    href={member.ctaHref ?? "#"}
                    className="mt-2 text-xs rounded-full bg-blue-700 px-4 py-2 text-white"
                  >
                    {member.ctaLabel}
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-12 rounded-3xl border border-white/10 bg-white/5 p-10 text-slate-100 lg:flex-row">
          <div className="flex-1 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">
              About Envisify
            </p>
            <h2 className="text-3xl font-bold text-white">
              {about.aboutTitle}
            </h2>
            <p className="text-slate-300">{about.aboutSubtitle}</p>
            <p className="text-slate-400">{about.aboutBody}</p>
            <div>
              <p className="text-lg font-semibold text-white">
                {about.highlightTitle}
              </p>
              <p className="mt-2 text-slate-300">{about.highlightBody}</p>
            </div>
          </div>
          <div className="flex flex-1 items-center justify-center">
            {about.highlightImage && (
              <Image
                src={about.highlightImage.url}
                alt={about.highlightImage.alt ?? "Envisify team"}
                width={400}
                height={400}
                className="w-80 rounded-3xl object-cover"
              />
            )}
          </div>
        </section>
      </main>

      <MarketingFooter site={site} />
    </div>
  );
}
