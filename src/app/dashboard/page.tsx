import Image from "next/image";
import Link from "next/link";
import { EngagementTrendChart } from "@/components/EngagementTrendChart";
import {
  Activity,
  AlignLeft,
  BarChart3,
  Compass,
  CreditCard,
  FileChartColumn,
  LineChart,
  Megaphone,
  MessageSquare,
  Palette,
  PieChart,
  Settings,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

const navItems = [
  {
    label: "Home",
    icon: Compass,
    href: "/dashboard",
    children: [{ label: "Engagement trends", href: "/dashboard#content-performance" },
    { label: "AI Insights", href: "/dashboard#ai-insights" }
    ],
  },
  // {
  //   label: "Content Performance",
  //   icon: BarChart3,
  //   href: "/dashboard",
  //   children: [
  //     { label: "All posts analyzed", href: "/dashboard" },
  //     { label: "AI insights", href: "/dashboard" },
  //   ],
  // },
  // {
  //   label: "Trends & Strategy",
  //   icon: Megaphone,
  //   href: "/dashboard",
  //   children: [
  //     { label: "Hashtag clusters", href: "/dashboard" },
  //     { label: "Content themes", href: "/dashboard" },
  //   ],
  // },
  {
    label: "Reports",
    icon: FileChartColumn,
    href: "/dashboard/reports",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/dashboard/settings",
    children: [
      { label: "Billing", href: "/dashboard/billing" },
      { label: "Profile settings", href: "/dashboard/settings" },
    ],
  },
];

const overviewStats = [
  { label: "Engagement rate", value: "8.6%", delta: "+0.9%", tone: "positive" },
  { label: "Audience growth", value: "+24.3K", delta: "+14%", tone: "positive" },
  { label: "Creators activated", value: "132", delta: "-4", tone: "neutral" },
  { label: "On-track briefs", value: "19", delta: "+3", tone: "positive" },
];

const engagementTrend = [
  { day: "Mon", value: 42 },
  { day: "Tue", value: 55 },
  { day: "Wed", value: 60 },
  { day: "Thu", value: 48 },
  { day: "Fri", value: 66 },
  { day: "Sat", value: 58 },
  { day: "Sun", value: 72 },
];

const contentPerformance = [
  {
    platform: "TikTok",
    posts: 84,
    velocity: "+18%",
    bestPerformer: "#GlowMode",
  },
  {
    platform: "Instagram",
    posts: 62,
    velocity: "+6%",
    bestPerformer: "#CultureHack",
  },
  {
    platform: "YouTube",
    posts: 27,
    velocity: "+12%",
    bestPerformer: "Weekly Lab",
  },
];

const aiInsights = [
  {
    title: "Momentum spike detected",
    detail: "Creator collabs mentioning “ritual” drive 2.4x saves within Gen-Z wellness.",
  },
  {
    title: "Creative fatigue alert",
    detail: "Long-form IG carousels dropped -11% completion. Swap to short-form explainers.",
  },
  {
    title: "Competitor watch",
    detail: "Lunara’s paid push in LATAM is boosting hashtag overlap by 36% week over week.",
  },
];

const hashtagClusters = [
  { label: "#GlowMode", lift: "+64%" },
  { label: "#FutureBraid", lift: "+41%" },
  { label: "#CultureHack", lift: "+29%" },
  { label: "#AnalogJoy", lift: "+18%" },
];

const contentThemes = [
  { label: "Sensory rituals", share: "32%" },
  { label: "Community collabs", share: "27%" },
  { label: "Behind-the-build", share: "19%" },
  { label: "AI explainers", share: "12%" },
];

const upcomingReports = [
  { title: "Q1 Community Benchmark", due: "Apr 18", owner: "Insights Team" },
  { title: "LATAM Creator Mix", due: "Apr 23", owner: "Strategy Pod" },
  { title: "Campaign Performance Pack", due: "Apr 25", owner: "Activation" },
];

export default function DashboardPage() {
  return (
    <div className="overflow-x-hidden relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-120px] top-20 h-[420px] w-[420px] rounded-full bg-cyan-200/60 blur-3xl" />
        <div className="absolute right-[-160px] top-48 h-[520px] w-[520px] rounded-full bg-purple-200/70 blur-3xl" />
      </div>
      <div className="relative z-10 flex min-h-screen">
        <aside className="hidden max-h-screen sticky top-0 w-72 flex-shrink-0 flex-col border-r border-slate-200/60 bg-white/80 p-6 text-slate-700 shadow-2xl shadow-slate-200/50 backdrop-blur-xl lg:flex">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Envisify"
              width={128}
              height={32}
              className="w-32 drop-shadow-lg"
            />
          </Link>
          <div className="mt-8 space-y-6 text-sm">
            {navItems.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 rounded-2xl px-3 py-2 text-slate-600 transition hover:bg-slate-900/5"
                >
                  <item.icon className="h-4 w-4 text-cyan-500" />
                  <span className="font-semibold text-slate-800">{item.label}</span>
                </Link>
                {item.children && (
                  <ul className="mt-2 space-y-1 pl-8 text-xs uppercase tracking-[0.1em] text-slate-400">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link href={child.href} className="hover:text-slate-900">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <div className="mt-auto rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white to-slate-100 p-4 text-sm text-slate-600 shadow-inner">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-500">Workspace</p>
            <p className="mt-2 font-semibold text-slate-900">Envisify Labs</p>
            <p className="text-xs text-slate-500">Enterprise tier</p>
          </div>
        </aside>

        <main className="flex-1 px-4 py-8 sm:px-8">
          <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-white/80 bg-white/80 p-6 shadow-lg shadow-slate-200/60 backdrop-blur-lg sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-500">Home</p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-900">Morning, Natasha.</h1>
              <p className="text-sm text-slate-500">
                Engagement signals refreshed 4 minutes ago. Your multi-platform campaigns continue to outperform benchmark.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/auth/login"
                className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
              >
                My Profile
              </Link>
              <button className="rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:opacity-90">
                Log out
              </button>
            </div>
          </div>

          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {overviewStats.map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-md shadow-slate-200/60">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">{stat.value}</p>
                <p
                  className={`text-sm ${stat.tone === "positive" ? "text-emerald-500" : stat.tone === "negative" ? "text-rose-500" : "text-slate-500"
                    }`}
                >
                  {stat.delta}
                </p>
              </div>
            ))}
          </section>

          <section className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan-500">Engagement trends</p>
                  <h2 className="mt-2 text-xl font-semibold text-slate-900">Audience response by day</h2>
                </div>
                <LineChart className="h-5 w-5 text-cyan-500" />
              </div>
              <div className="mt-6">
                <EngagementTrendChart data={engagementTrend} />
              </div>
              <div className="mt-6 grid gap-4 text-sm text-slate-500 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/70 bg-white/70 p-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Top platform</p>
                  <p className="mt-1 font-semibold text-slate-900">TikTok</p>
                  <p className="text-emerald-500">+32% vs last week</p>
                </div>
                <div className="rounded-2xl border border-white/70 bg-white/70 p-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Save rate</p>
                  <p className="mt-1 font-semibold text-slate-900">28%</p>
                  <p className="text-slate-500">+5.2 pts</p>
                </div>
                <div className="rounded-2xl border border-white/70 bg-white/70 p-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Creator sentiment</p>
                  <p className="mt-1 font-semibold text-slate-900">91% positive</p>
                  <p className="text-slate-500">+8 mentions</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-slate-900/40 bg-slate-950 text-slate-200 p-6 shadow-xl shadow-slate-900/30">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Signals feed</p>
                    <h2 className="mt-2 text-xl font-semibold text-white">Collaboration slots</h2>
                  </div>
                  <Activity className="h-5 w-5 text-purple-300" />
                </div>
                <div className="mt-4 space-y-4 text-sm text-slate-300">
                  <div className="rounded-2xl border border-white/15 bg-white/5 p-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Live</p>
                    <p className="mt-1 font-semibold text-white">“Glow Mode” drop - 14 slots left</p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/5 p-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Queued</p>
                    <p className="mt-1 font-semibold text-white">Creator studio walkthrough - 32 requests</p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/5 p-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">AI Assist</p>
                    <p className="mt-1 font-semibold text-white">Linked strategy doc for LATAM expansion</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/70 bg-white/80 p-6 text-slate-600 shadow-lg shadow-slate-200/60">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-cyan-500">Proactive alerts</p>
                    <h2 className="mt-1 text-xl font-semibold text-slate-900">Keep your edge</h2>
                  </div>
                  <Sparkles className="h-5 w-5 text-cyan-500" />
                </div>
                <ul className="mt-4 space-y-3 text-sm text-slate-500">
                  <li className="flex gap-3 rounded-2xl border border-white/70 bg-white/70 p-3">
                    <PieChart className="h-4 w-4 text-emerald-500" />
                    Emerging micro-audience: “Analog Joy” now 12% of share of voice.
                  </li>
                  <li className="flex gap-3 rounded-2xl border border-white/70 bg-white/70 p-3">
                    <Users className="h-4 w-4 text-blue-500" />
                    Audience overlap with competitor Lunara down to 34%.
                  </li>
                  <li className="flex gap-3 rounded-2xl border border-white/70 bg-white/70 p-3">
                    <TrendingUp className="h-4 w-4 text-purple-500" />
                    Paid boost suggestion unlocked for “Future Braid” theme.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section id="content-performance" className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan-500">Content performance</p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-900">All posts analyzed</h2>
                </div>
                <AlignLeft className="h-5 w-5 text-slate-400" />
              </div>
              <div className="mt-6 space-y-4 text-sm text-slate-500">
                {contentPerformance.map((item) => (
                  <div key={item.platform} className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm">
                    <div className="flex items-center justify-between text-slate-900">
                      <p className="text-lg font-semibold">{item.platform}</p>
                      <span className="text-sm text-emerald-500">{item.velocity}</span>
                    </div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Posts processed</p>
                    <p className="text-2xl font-semibold text-slate-900">{item.posts}</p>
                    <p className="text-sm text-slate-500">Top creative: {item.bestPerformer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div id="ai-insights" className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan-500">AI insights</p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-900">Narratives surfaced</h2>
                </div>
                <MessageSquare className="h-5 w-5 text-purple-500" />
              </div>
              <div className="mt-6 space-y-4 text-sm text-slate-500">
                {aiInsights.map((insight) => (
                  <div key={insight.title} className="rounded-2xl border border-white/80 bg-white/90 p-4">
                    <p className="text-sm font-semibold text-slate-900">{insight.title}</p>
                    <p className="mt-1 text-slate-500">{insight.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/70 bg-white/90 p-6 shadow-lg shadow-slate-200/60">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan-500">Hashtag clusters</p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-900">Heat this week</h2>
                </div>
                <Megaphone className="h-5 w-5 text-cyan-500" />
              </div>
              <div className="mt-6 space-y-3 text-sm text-slate-500">
                {hashtagClusters.map((cluster) => (
                  <div key={cluster.label} className="flex items-center justify-between rounded-2xl border border-white/70 bg-white/90 px-4 py-3">
                    <span className="font-semibold text-slate-900">{cluster.label}</span>
                    <span className="text-emerald-500">{cluster.lift}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-slate-900/40 bg-slate-950 p-6 text-slate-100 shadow-2xl shadow-slate-900/40">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Content themes</p>
                  <h2 className="mt-1 text-xl font-semibold text-white">Share of voice</h2>
                </div>
                <Palette className="h-5 w-5 text-purple-300" />
              </div>
              <div className="mt-6 space-y-3 text-sm text-slate-200">
                {contentThemes.map((theme) => (
                  <div key={theme.label}>
                    <div className="flex justify-between text-white">
                      <span>{theme.label}</span>
                      <span className="text-slate-400">{theme.share}</span>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500" style={{ width: theme.share }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            {/* <div className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60"> */}
            {/*   <div className="flex items-center justify-between"> */}
            {/*     <div> */}
            {/*       <p className="text-xs uppercase tracking-[0.2em] text-cyan-500">Reports</p> */}
            {/*       <h2 className="mt-1 text-xl font-semibold text-slate-900">In flight</h2> */}
            {/*     </div> */}
            {/*     <BarChart3 className="h-5 w-5 text-slate-400" /> */}
            {/*   </div> */}
            {/*   <div className="mt-6 space-y-4 text-sm text-slate-500"> */}
            {/*     {upcomingReports.map((report) => ( */}
            {/*       <div key={report.title} className="rounded-2xl border border-white/80 bg-white/90 p-4"> */}
            {/*         <p className="text-slate-900">{report.title}</p> */}
            {/*         <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Due {report.due}</p> */}
            {/*         <p className="text-slate-500">Owner: {report.owner}</p> */}
            {/*       </div> */}
            {/*     ))} */}
            {/*   </div> */}
            {/*   <button className="mt-6 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400"> */}
            {/*     Share latest report */}
            {/*   </button> */}
            {/* </div> */}

            {/* <div className="rounded-3xl border border-slate-900/40 bg-slate-950 text-slate-200 p-6 shadow-2xl shadow-slate-900/40"> */}
            {/*   <div className="flex items-center justify-between"> */}
            {/*     <div> */}
            {/*       <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Settings</p> */}
            {/*       <h2 className="mt-1 text-xl font-semibold text-white">Billing & profile</h2> */}
            {/*     </div> */}
            {/*     <CreditCard className="h-5 w-5 text-cyan-300" /> */}
            {/*   </div> */}
            {/*   <div className="mt-6 space-y-4 text-sm text-slate-300"> */}
            {/*     <div className="rounded-2xl border border-white/10 bg-white/5 p-4"> */}
            {/*       <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Billing</p> */}
            {/*       <p className="text-white">Enterprise annual · Next invoice May 01</p> */}
            {/*       <button className="mt-3 rounded-xl border border-white/20 px-3 py-1 text-xs font-semibold text-white transition hover:border-white"> */}
            {/*         Update payment method */}
            {/*       </button> */}
            {/*     </div> */}
            {/*     <div className="rounded-2xl border border-white/10 bg-white/5 p-4"> */}
            {/*       <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Profile settings</p> */}
            {/*       <p className="text-white">Natasha Pongonis · Admin</p> */}
            {/*       <button className="mt-3 rounded-xl border border-white/20 px-3 py-1 text-xs font-semibold text-white transition hover:border-white"> */}
            {/*         Manage access */}
            {/*       </button> */}
            {/*     </div> */}
            {/*   </div> */}
            {/* </div> */}
          </section>
        </main>
      </div>
    </div>
  );
}
