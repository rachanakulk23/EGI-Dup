import Link from "next/link";
import { ArrowLeft, Bell, Lock, ShieldCheck, UserCog } from "lucide-react";

const toggles = [
  { label: "Email notifications", detail: "Weekly digest and alert summaries" },
  { label: "Slack alerts", detail: "Push cultural spikes and competitor moves to #marketing" },
  { label: "AI insight drops", detail: "Daily highlight reel with save/share actions" },
];

export default function SettingsPage() {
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
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-600">Profile & workspace</p>
            <h1 className="text-3xl font-semibold text-slate-900">Settings</h1>
            <p className="text-sm text-slate-500">Manage your profile, notifications, and security controls.</p>
          </div>
          <div className="flex gap-2">
            <button className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400">
              Update photo
            </button>
            <button className="rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:opacity-90">
              Save changes
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-4 rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60">
            <div className="flex items-center gap-3">
              <UserCog className="h-5 w-5 text-slate-500" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-600">Profile</p>
                <h2 className="text-xl font-semibold text-slate-900">Personal information</h2>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-1 text-sm text-slate-600">
                First name
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-blue-400 focus:outline-none" defaultValue="Natasha" />
              </label>
              <label className="space-y-1 text-sm text-slate-600">
                Last name
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-blue-400 focus:outline-none" defaultValue="Pongonis" />
              </label>
              <label className="space-y-1 text-sm text-slate-600">
                Email
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-blue-400 focus:outline-none" defaultValue="natasha@envisifygi.com" />
              </label>
              <label className="space-y-1 text-sm text-slate-600">
                Role
                <input className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-blue-400 focus:outline-none" defaultValue="Admin" />
              </label>
            </div>
          </section>

          <section className="space-y-4 rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-slate-500" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-600">Notifications</p>
                <h2 className="text-xl font-semibold text-slate-900">Delivery preferences</h2>
              </div>
            </div>
            <div className="space-y-3 text-sm text-slate-600">
              {toggles.map((item) => (
                <label key={item.label} className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                  <span>
                    <p className="font-semibold text-slate-900">{item.label}</p>
                    <p className="text-xs text-slate-500">{item.detail}</p>
                  </span>
                  <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-slate-300 text-cyan-500 focus:ring-cyan-400" />
                </label>
              ))}
            </div>
          </section>
        </div>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60">
            <div className="flex items-center gap-3">
              <Lock className="h-5 w-5 text-slate-500" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-600">Security</p>
                <h2 className="text-xl font-semibold text-slate-900">Access controls</h2>
              </div>
            </div>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <span>Two-factor authentication</span>
                <button className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-400">
                  Enable
                </button>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <span>Single Sign-On</span>
                <button className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-400">
                  Connect IdP
                </button>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <span>Workspace roles</span>
                <button className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-400">
                  Manage roles
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-900/30 bg-slate-950 text-slate-100 p-6 shadow-xl shadow-slate-900/30">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-emerald-300" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Compliance</p>
                <h2 className="text-xl font-semibold text-white">Data governance</h2>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-sm text-slate-200">
              <p>SOC 2 Type II controls · Consent-first scraping · Region-aware exports.</p>
              <p>Contact your CSM to configure DPA, SCCs, or custom retention windows.</p>
            </div>
            <button className="mt-4 rounded-xl border border-white/20 px-3 py-1 text-xs font-semibold text-white transition hover:border-white">
              Review legal docs
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
