import Link from "next/link";
import { ArrowLeft, BarChart3, FileText, Share2 } from "lucide-react";

const upcomingReports = [
  { title: "Q1 Community Benchmark", due: "Apr 18", owner: "Insights Team" },
  { title: "LATAM Creator Mix", due: "Apr 23", owner: "Strategy Pod" },
  { title: "Campaign Performance Pack", due: "Apr 25", owner: "Activation" },
];

const sharedReports = [
  { title: "Creator ROI Deep Dive", owner: "Strategy Pod", updated: "Mar 12, 2025" },
  { title: "Paid x Organic Halo Analysis", owner: "Growth", updated: "Feb 28, 2025" },
  { title: "Community Trust Tracker", owner: "Insights Team", updated: "Feb 15, 2025" },
];

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 px-6 py-10 text-slate-900">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900">
            <ArrowLeft className="h-4 w-4" /> Back to dashboard
          </Link>
        </div>
        <div className="flex flex-col justify-between gap-3 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-lg shadow-slate-200/60 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-600">Reports</p>
            <h1 className="text-3xl font-semibold text-slate-900">All reporting in one place</h1>
            <p className="text-sm text-slate-500">
              Pull briefs, share benchmarks, and export cultural insights for your partners.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400">
              Upload report
            </button>
            <button className="rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:opacity-90">
              New report
            </button>
          </div>
        </div>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-600">In flight</p>
                <h2 className="text-xl font-semibold text-slate-900">Upcoming deliveries</h2>
              </div>
              <BarChart3 className="h-5 w-5 text-slate-500" />
            </div>
            <div className="mt-6 space-y-4 text-sm text-slate-500">
              {upcomingReports.map((report) => (
                <div key={report.title} className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm">
                  <p className="text-slate-900">{report.title}</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Due {report.due}</p>
                  <p className="text-slate-500">Owner: {report.owner}</p>
                  <div className="mt-3 flex gap-2">
                    <button className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-400">
                      View brief
                    </button>
                    <button className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-400">
                      Add note
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-slate-500" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-600">Shared</p>
                <h2 className="text-xl font-semibold text-slate-900">Recent exports</h2>
              </div>
            </div>
            <div className="divide-y divide-slate-100 text-sm text-slate-600">
              {sharedReports.map((report) => (
                <div key={report.title} className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-semibold text-slate-900">{report.title}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{report.owner}</p>
                    <p className="text-xs text-slate-500">Updated {report.updated}</p>
                  </div>
                  <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-400">
                    <Share2 className="h-4 w-4" />
                    Share
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
