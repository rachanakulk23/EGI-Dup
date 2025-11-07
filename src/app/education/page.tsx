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
import Link from "next/link";

const navLinks = [
  "Solutions",
  "Education",
  "Insights",
  "About",
  "Contact",
];

const services = [
  {
    title: "Cultural Insights",
    description:
      "Authentically connect with Gen-Z, Millenials, Gen Alpha, LGBTQ+ and Latinx demographics.",
    image:
      "/solutions-cultural-insights.png",
  },
  {
    title: "Research & Strategy",
    description:
      "Blend data-driven insights with traditional market research tactics for strategic market penetration in the U.S. and LATAM.",
    image:
      "/solution-research-strategy.png",
  },
  {
    title: "Data-Driven Marketing",
    description:
      "Leverage customized data sets to connect authentically with audiences across age, gender,language and culture.",
    image: "/data-driven-marketing.png",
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
    image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 leading-relaxed text-slate-300">
      <Check />
      <span>{children}</span>
    </li>
  );
}

function SolutionOverview() {
  return (
    <section className="w-full">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          {/* LEFT COLUMN */}
          <div className="space-y-10">
            {/* Solution Overview */}
            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold text-white">
                Solution Overview
              </h2>
              <p className="text-slate-300">
                Our training programs empowers your team to navigate the always
                evolving business world:
              </p>
              <ul className="mt-4 space-y-3">
                <Bullet>
                  <b>AI Fundamentals:</b> Understand the basics of AI and its
                  applications in business
                </Bullet>
                <Bullet>
                  <b>Generative AI:</b> Explore the latest advancements in AI
                  and how to leverage them.
                </Bullet>
                <Bullet>
                  <b>Cultural Intelligence:</b> Develop the ability to work
                  effectively across cultures.
                </Bullet>
                <Bullet>
                  <b>AI and Cultural Intelligence Integration:</b> Combine AI
                  and cultural competence for maximum impact.
                </Bullet>
              </ul>
            </div>

            {/* Benefits */}
            <div className="space-y-4">
              <h3 className="text-xl font-extrabold text-white">
                Benefits of Our Training:
              </h3>
              <ul className="mt-2 space-y-3">
                <Bullet>
                  <b>Increased employee engagement:</b> Foster a culture of
                  learning and development.
                </Bullet>
                <Bullet>
                  <b>Enhanced decision-making:</b> Adopt a winning data-driven
                  mindset.
                </Bullet>
                <Bullet>
                  <b>Improved customer satisfaction:</b> Deliver exceptional
                  experiences to diverse audiences.
                </Bullet>
                <Bullet>
                  <b>Competitive advantage:</b> Provide your team the knowledge
                  and skills to stay ahead of competitors.
                </Bullet>
              </ul>
            </div>

            {/* Tailored for Your Business */}
            <div className="space-y-4">
              <h3 className="text-xl font-extrabold text-white">
                Training Solution Tailored for Your Business:
              </h3>
              <ul className="mt-2 space-y-3">
                <Bullet>
                  <b>In-person workshops:</b> Immersive learning experiences
                  with expert facilitators.
                </Bullet>
                <Bullet>
                  <b>Virtual training:</b> Convenient and accessible online
                  courses.
                </Bullet>
                <Bullet>
                  <b>Customized programs:</b> Tailored solutions to address your
                  unique challenges.
                </Bullet>
                <Bullet>
                  <b>Speaking engagement:</b> Keynote or panel speakers for
                  conferences, workshops or ERG events
                </Bullet>
              </ul>

              <button className="mt-4 inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2 text-white shadow-sm transition hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/30">
                Sign up →
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            {/* Callout */}
            <div className="rounded-xl border border-slate-200 bg-slate-900 p-5 text-slate-100 shadow-sm">
              <p className="text-sm leading-relaxed">
                <span className="font-semibold text-amber-300">
                  Wondering how to integrate Artificial Intelligence and
                  Cultural competence into your organization?
                </span>{" "}
                Our tailored sessions provide the foundational knowledge needed
                to understand AI, their impact on the future of your industry
                and how to adapt recruitment strategies for Gen-Z and diverse
                candidates
              </p>
            </div>

            {/* Right bullets */}
            <ul className="space-y-3">
              <Bullet>
                Learn how AI, Gen AI, and ML work for business applications.
              </Bullet>
              <Bullet>
                Discover ways to blend our human expertise with the power of AI.
              </Bullet>
              <Bullet>
                We break down the jargon and equip your team with practical
                insights.
              </Bullet>
              <Bullet>
                Best practices, tactics, and tips for prompt engineering.
              </Bullet>
              <Bullet>
                Adopt a data-driven approach to understand customer behavior and
                preferences.
              </Bullet>
              <Bullet>
                What is cultural intelligence and why it&apos;s important in
                today&apos;s workplace.
              </Bullet>
              <Bullet>
                Leverage cultural competence for enhanced employee retention and
                customer acquisition.
              </Bullet>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Education() {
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
            <Link href="/">
              <img className="w-32" src="/logo-white.png" />
            </Link>
          </div>
          <nav className="hidden items-center gap-2 md:flex">
            {navLinks.map((label) => (
              <a
                key={label}
                href={label.toLowerCase()}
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

      <div className="w-full relative h-48 bg-red-500">
        <video
          className="absolute inset-0 object-cover bg-red-500 h-48 w-full" src="EGI_720p.webm"
          autoPlay
          playsInline
          loop
          muted
        />
        <div className="relative z-1 h-full p-6 flex flex-col justify-center bg-black/50">
          <h2 className="text-4xl font-bold text-center">Education & Training</h2>
          <p className="mt-1 text-center">Empower your team to drive success with cultural competence and AI Knowledge</p>
        </div>
      </div>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 pt-28">

        <SolutionOverview />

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
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-slate-100 shadow-lg shadow-blue-500/30">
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
              Measurable Growth with AI-powered Cultural Intelligence
            </h2>
            <p className="text-sm text-slate-300">
              Get a naunced view of your audience dynamics. Our Saas platform helps you uncover trends, sentiments and opportunities across cultures. Make data-driven decisions with confidence.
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
              Explore Dashboard
            </button>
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
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 text-white shadow-lg shadow-cyan-500/30">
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
            src="/iStock-1493434989.jpg"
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
            <img className="w-32" src="/logo-white.png" />
            <p className="text-sm text-slate-400">
              AI-powered cultural intelligence for teams designing inclusive, high-performing businesses.
            </p>
          </div>
          <div className="space-x-3 space-y-3 text-sm text-slate-300">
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
          <div className="space-y-3 space-x-3 text-sm text-slate-300">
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
          <div className="space-y-3 space-x-3 text-sm text-slate-300">
            <p className="font-semibold text-white">Stay in the loop</p>
            <p>Monthly insights on culture, performance, and inclusive innovation.</p>
            <form className="mt-8 flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-8 py-2 text-sm font-semibold text-white shadow-cyan-500/20 transition hover:from-cyan-300 hover:via-blue-400 hover:to-purple-400"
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
