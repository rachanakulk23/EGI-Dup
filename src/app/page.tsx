import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  ChartLine,
  Layers,
  MessagesSquare,
  Radar,
  Sparkles,
  Users,
} from "lucide-react";

const navLinks = [
  "Solutions",
  "Education",
  "Insights",
  "About",
  "Contact",
];

const metrics = [
  {
    value: "3.2B+",
    label: "Culture-first data signals processed each year",
    gradient: "from-cyan-400/90 to-blue-500/90",
  },
  {
    value: "180",
    label: "Markets activated with nuanced localization",
    gradient: "from-purple-400/90 to-fuchsia-500/90",
  },
  {
    value: "12x",
    label: "Average lift in audience resonance for partner campaigns",
    gradient: "from-amber-400/90 to-orange-500/90",
  },
];

const services = [
  {
    title: "Cultural Signal Cloud",
    description:
      "Blend proprietary data with social, commerce, and identity streams to reveal hidden audience dynamics in real time.",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Narrative Intelligence Studio",
    description:
      "Turn insight into storytelling systems with AI-assisted briefing, creative validation, and cultural guardianship.",
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Growth Activation Pods",
    description:
      "Embed hybrid teams that converge strategy, media, and product to ship inclusive experiences at scale.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  },
];

const platformHighlights = [
  {
    title: "Explainable AI Orchestration",
    description:
      "Transparent cultural models show the why behind every recommendation so teams can confidently act on AI output.",
    icon: Radar,
  },
  {
    title: "Scenario Planning",
    description:
      "Adaptive simulations map shifting sentiment and purchasing power, helping you prioritize the moments that matter.",
    icon: ChartLine,
  },
  {
    title: "Human-Led Validation",
    description:
      "Ethnographers and strategists add lived-context, pressure testing automation with grounded cultural nuance.",
    icon: Users,
  },
  {
    title: "Unified Collaboration Layer",
    description:
      "Workflows, annotations, and feedback loops bring cross-functional teams into a single truth source.",
    icon: MessagesSquare,
  },
];

const differentiators = [
  {
    title: "Signals to Decisions",
    description:
      "Always-on intelligence stitched across 400+ multicultural communities and verticals.",
    icon: Sparkles,
  },
  {
    title: "Adaptive Taxonomies",
    description:
      "Dynamic identity frameworks keep pace with language, values, and symbols in motion.",
    icon: Layers,
  },
  {
    title: "Measurable Impact",
    description:
      "From incremental sales to brand love, trace impact across every activation.",
    icon: BarChart3,
  },
  {
    title: "Trusted Governance",
    description:
      "Guardrails, compliance, and consent-centered data design as the default for scale.",
    icon: BrainCircuit,
  },
];

const insights = [
  {
    title: "Designing Resonance: The Anatomy of Inclusive Campaigns",
    image:
      "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "What Gen Alpha Expects from Brand Trust",
    image:
      "https://images.unsplash.com/photo-1542293787938-4d2226c2f52b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Converting Cultural Curiosity into Commerce",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Beyond Translation: Operating in Multilingual Markets",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-200px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-180px] top-1/3 h-[420px] w-[420px] rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute bottom-[-220px] left-[-120px] h-[460px] w-[460px] rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 shadow-lg shadow-cyan-500/40">
              <span className="text-lg font-semibold text-slate-950">E</span>
            </div>
            <div>
              <p className="text-lg font-semibold uppercase tracking-wide">envisify</p>
              <p className="text-xs text-slate-300">Global Intelligence</p>
            </div>
          </div>
          <nav className="hidden items-center gap-2 md:flex">
            {navLinks.map((label) => (
              <a
                key={label}
                href="#"
                className="rounded-full px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10 hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <button className="rounded-full border border-white/20 px-4 py-2 text-sm text-slate-200 transition hover:border-white hover:text-white">
              Log in
            </button>
            <button className="rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:from-blue-400 hover:via-indigo-500 hover:to-purple-500">
              Book a Meeting
            </button>
          </div>
        </div>
      </header>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 pt-28">
        <section className="grid gap-14 rounded-[2.5rem] border border-white/10 bg-white/5 p-10 backdrop-blur-xl md:grid-cols-[1.2fr_1fr] md:p-14">
          <div className="flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">
              AI Cultural Intelligence
            </span>
            <h1 className="text-3xl font-semibold leading-tight text-white sm:text-5xl">
              Audience intelligence designed for the speed of culture.
            </h1>
            <p className="text-base text-slate-200 sm:text-lg">
              Decode identities, motivations, and moments with explainable AI plus lived expertise. Build
              inclusive journeys that feel personal, relevant, and measurable from day one.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <button className="group flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/60 transition hover:bg-white hover:text-slate-950">
                Launch the Platform
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </button>
              <button className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white">
                Watch Product Walkthrough
              </button>
            </div>
            <div className="flex flex-wrap gap-6 pt-4 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-cyan-300" />
                <span>Supported by human strategists</span>
              </div>
              <div className="flex items-center gap-2">
                <BrainCircuit className="h-4 w-4 text-purple-300" />
                <span>Explainable machine learning stack</span>
              </div>
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 m-auto h-72 w-72 rounded-full bg-gradient-to-br from-cyan-400/20 to-purple-500/30 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-2 shadow-2xl shadow-blue-900/40">
              <div className="relative h-[360px] w-[280px] overflow-hidden rounded-[1.7rem]">
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80"
                  alt="Audience intelligence dashboard"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute bottom-4 left-1/2 flex w-[85%] -translate-x-1/2 items-center justify-between rounded-3xl border border-white/10 bg-white/10 px-4 py-2 text-xs text-slate-100 backdrop-blur">
                <span>Realtime identity clusters updating…</span>
                <div className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {metrics.map(({ value, label, gradient }) => (
            <div key={label} className={`rounded-3xl bg-gradient-to-br ${gradient} p-[1px]`}> 
              <div className="h-full rounded-[calc(theme(borderRadius.3xl)-1px)] bg-slate-950/80 px-6 py-8">
                <p className="text-3xl font-semibold text-white sm:text-4xl">{value}</p>
                <p className="mt-3 text-sm text-slate-300">{label}</p>
              </div>
            </div>
          ))}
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
                Our modular platform fuses proprietary datasets, adaptive AI, and human interpretation to
                help teams discover, decide, and deliver in one flow.
              </p>
            </div>
            <a href="#" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white transition hover:border-white">
              View all capabilities
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10"
              >
                <div className="relative mb-5 h-40 w-full overflow-hidden rounded-2xl">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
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
          {platformHighlights.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="group flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/20 hover:bg-white/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-slate-100 shadow-lg shadow-blue-500/30">
                <Icon className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="text-sm text-slate-300">{description}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="grid gap-10 rounded-[2.5rem] border border-white/10 bg-white/5 p-10 backdrop-blur-xl md:grid-cols-[1.1fr_0.9fr] md:p-14">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-purple-200">
              Precision + Empathy
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Make sense of human complexity with a single intelligence canvas.
            </h2>
            <p className="text-sm text-slate-300">
              Connect data trails with context, align distributed teams, and forecast the cultural horizon.
              Envisify turns fragmented insight into a shared operating picture.
            </p>
            <ul className="space-y-4 text-sm text-slate-200">
              <li className="flex items-start gap-3">
                <BarChart3 className="mt-1 h-5 w-5 text-amber-300" />
                <span>Interactive dashboards translate signals into actionable growth blueprints.</span>
              </li>
              <li className="flex items-start gap-3">
                <BrainCircuit className="mt-1 h-5 w-5 text-purple-300" />
                <span>Explainability layers deconstruct model decisions for every stakeholder.</span>
              </li>
              <li className="flex items-start gap-3">
                <Users className="mt-1 h-5 w-5 text-cyan-300" />
                <span>Activation pods keep programs accountable with impact telemetry and feedback loops.</span>
              </li>
            </ul>
            <button className="rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/30 transition hover:from-cyan-300 hover:via-blue-400 hover:to-purple-400">
              Explore measurement framework
            </button>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 m-auto h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />
            <div className="relative flex w-full max-w-sm flex-col gap-4 overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70 p-6">
              <p className="text-sm text-slate-200">Live Cultural Scoreboard</p>
              <Image
                src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=900&q=80"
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
              Pair platform capability with human expertise. Every engagement includes dedicated cultural
              strategists, data scientists, and activation partners.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {differentiators.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="group flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/20 hover:bg-white/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 text-slate-950 shadow-lg shadow-cyan-500/30">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">{title}</h3>
                  <p className="text-sm text-slate-300">{description}</p>
                </div>
              </div>
            ))}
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
            <a href="#" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white transition hover:border-white">
              See the full library
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {insights.map((item) => (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition hover:border-white/20 hover:bg-white/10"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <div className="space-y-3 px-6 pb-6 pt-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Thought leadership</p>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <button className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition group-hover:text-white">
                    Read article
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <section className="relative overflow-hidden border-y border-white/10 bg-white/5 py-20">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1515169067865-5387ec356754?auto=format&fit=crop&w=1600&q=80"
            alt="Cultural mosaic"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center text-white">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Build brand loyalty inside and out. Are you ready?
          </h2>
          <p className="max-w-2xl text-sm text-slate-200">
            Bring Envisify into your operating system to unlock inclusive innovation, resilient teams, and
            customer devotion you can measure.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <button className="rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/40 transition hover:from-cyan-300 hover:via-blue-400 hover:to-purple-400">
              Schedule a working session
            </button>
            <button className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white">
              Talk to our strategists
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950/90">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-4">
          <div className="space-y-4">
            <p className="text-lg font-semibold uppercase tracking-wide text-white">envisify</p>
            <p className="text-sm text-slate-400">
              AI-powered cultural intelligence for teams designing inclusive, high-performing businesses.
            </p>
          </div>
          <div className="space-y-3 text-sm text-slate-300">
            <p className="font-semibold text-white">Solutions</p>
            <a href="#" className="hover:text-white">
              Cultural Intelligence Platform
            </a>
            <a href="#" className="hover:text-white">
              Audience Narrative Studio
            </a>
            <a href="#" className="hover:text-white">
              Activation Pods
            </a>
          </div>
          <div className="space-y-3 text-sm text-slate-300">
            <p className="font-semibold text-white">Company</p>
            <a href="#" className="hover:text-white">
              About
            </a>
            <a href="#" className="hover:text-white">
              Careers
            </a>
            <a href="#" className="hover:text-white">
              Press
            </a>
          </div>
          <div className="space-y-3 text-sm text-slate-300">
            <p className="font-semibold text-white">Stay in the loop</p>
            <p>Monthly insights on culture, performance, and inclusive innovation.</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-4 py-2 text-sm font-semibold text-white shadow-cyan-500/20 transition hover:from-cyan-300 hover:via-blue-400 hover:to-purple-400"
              >
                Join
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-white/10 py-6">
          <p className="text-center text-xs text-slate-500">
            © {new Date().getFullYear()} Envisify Global Intelligence. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
