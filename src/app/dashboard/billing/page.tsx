import Link from "next/link";
import { CreditCard, ShieldCheck, Wallet, ArrowLeft } from "lucide-react";

export default function BillingPage() {
  const cards = [
    { label: "Current plan", value: "Enterprise Annual" },
    { label: "Next invoice", value: "May 01, 2025" },
    { label: "Seats", value: "50 included · 42 active" },
  ];

  const invoices = [
    { id: "INV-1042", date: "Feb 01, 2025", amount: "$38,400" },
    { id: "INV-1031", date: "Jan 01, 2025", amount: "$38,400" },
    { id: "INV-1020", date: "Dec 01, 2024", amount: "$38,400" },
  ];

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
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-600">Billing</p>
            <h1 className="text-3xl font-semibold text-slate-900">Manage your plan & invoices</h1>
            <p className="text-sm text-slate-500">
              Update payment methods, download invoices, and review your usage in one place.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400">
              Update card
            </button>
            <button className="rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:opacity-90">
              Download statement
            </button>
          </div>
        </div>

        <section className="grid gap-6 md:grid-cols-3">
          {cards.map((item) => (
            <div key={item.label} className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-md shadow-slate-200/60">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
              <p className="mt-2 text-xl font-semibold text-slate-900">{item.value}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-600">Invoices</p>
                <h2 className="text-xl font-semibold text-slate-900">Recent billing</h2>
              </div>
              <CreditCard className="h-5 w-5 text-slate-500" />
            </div>
            <div className="mt-4 divide-y divide-slate-100 text-sm text-slate-600">
              {invoices.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-semibold text-slate-900">{invoice.id}</p>
                    <p className="text-xs text-slate-500">{invoice.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-slate-900">{invoice.amount}</span>
                    <button className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-400">
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl border border-slate-900/30 bg-slate-950 text-slate-100 p-6 shadow-xl shadow-slate-900/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Payment method</p>
                  <h3 className="text-lg font-semibold text-white">Visa •••• 4421</h3>
                  <p className="text-sm text-slate-300">Expires 08/28 · Natasha P.</p>
                </div>
                <Wallet className="h-5 w-5 text-cyan-200" />
              </div>
              <button className="mt-4 rounded-xl border border-white/15 px-3 py-1 text-xs font-semibold text-white transition hover:border-white">
                Replace card
              </button>
            </div>

            <div className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60 text-sm text-slate-600">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                <div>
                  <p className="font-semibold text-slate-900">Compliance</p>
                  <p className="text-xs text-slate-500">SOC 2 Type II · GDPR-aligned processing · Consent-forward data capture</p>
                </div>
              </div>
              <button className="mt-4 rounded-xl border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-400">
                Export compliance pack
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
