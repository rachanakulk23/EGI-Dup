"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";

const highlights = [
  { label: "Signals monitored daily", value: "4.8M+" },
  { label: "Markets localized", value: "180" },
];


export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "admin@envisifygi.com" && password === "@envisify9") {
      setError(null);
      router.push("/dashboard");
      return;
    }
    setError("Invalid credentials. Please try logging in with the correct email and password");
  };

  return (
    <AuthShell
      badge="Secure Client Access"
      title="Welcome back to Envisify."
      description="Pick up where you left off with live engagement signals, AI briefings, and workflow annotations your team trusts."
      highlights={highlights}
      footerNote={
        <>
          Need help? <Link href="/contact" className="font-semibold text-white">Contact support</Link>
        </>
      }
    >
      <div className="space-y-6 text-white">
        <div>
          <h2 className="text-2xl font-semibold">Sign in to your workspace</h2>
          <p className="mt-1 text-sm text-slate-400">Use your email or enterprise SSO provider.</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-1">
          {/* <button className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"> */}
          {/*   <Sparkles className="h-4 w-4 text-cyan-300" /> */}
          {/*   Continue with AI ID */}
          {/* </button> */}
          <button className="flex flex-1 w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10">
            <ShieldCheck className="h-4 w-4 text-purple-300" />
            Sign in With Google
          </button>
        </div>

        <div className="relative">
          <hr className="border-white/10" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-900 px-4 text-xs uppercase tracking-[0.45em] text-slate-500">
            or
          </span>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label htmlFor="work-email" className="text-sm text-slate-300">
              Email
            </label>
            <input
              id="work-email"
              type="email"
              placeholder="you@brand.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-white/15 bg-slate-950/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <label htmlFor="password">Password</label>
              <Link href="/auth/reset" className="font-semibold text-cyan-300 hover:text-white">
                Forgot?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-white/15 bg-slate-950/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <input
              id="remember"
              type="checkbox"
              className="h-4 w-4 rounded border-white/20 bg-slate-900 text-cyan-400 focus:ring-cyan-400"
            />
            <label htmlFor="remember">Remember this device</label>
          </div>
          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:opacity-90"
          >
            Access platform
          </button>
          {error && (
            <p className="text-sm font-semibold text-rose-300">{error}</p>
          )}
        </form>

        {/* <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300"> */}
        {/*   {assurances.map((item) => ( */}
        {/*     <div key={item} className="flex items-start gap-3"> */}
        {/*       <ShieldCheck className="mt-1 h-4 w-4 flex-shrink-0 text-cyan-300" /> */}
        {/*       <span>{item}</span> */}
        {/*     </div> */}
        {/*   ))} */}
        {/* </div> */}

        <p className="text-center text-sm text-slate-400">
          New to Envisify?{" "}
          <Link href="/auth/signup" className="font-semibold text-white">
            Create an account
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
