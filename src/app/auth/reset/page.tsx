import Link from "next/link";
import { Mail } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";

export default function ResetPage() {
  return (
    <AuthShell
      badge="Account recovery"
      title="Reset your Envisify password."
      description="Enter the work email you used to join Envisify. We will send a secure reset link that expires in 15 minutes."
      highlights={[
        { label: "Support coverage", value: "24/7" },
        { label: "Avg. response", value: "< 5 min" },
      ]}
      footerNote={
        <>
          Prefer to talk to a human? <Link href="/contact" className="font-semibold text-white">Reach support</Link>
        </>
      }
    >
      <div className="space-y-6 text-white">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
          <p>
            We keep your signals safe. Reset requests from unverified domains may be paused while our team
            confirms the workspace owner.
          </p>
        </div>

        <form className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="reset-email" className="text-sm text-slate-300">
              Work email
            </label>
            <input
              id="reset-email"
              type="email"
              placeholder="you@brand.com"
              className="w-full rounded-2xl border border-white/15 bg-slate-950/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:opacity-90"
          >
            <Mail className="h-4 w-4" />
            Send reset link
          </button>
        </form>

        <p className="text-center text-sm text-slate-400">
          Remembered your password?{" "}
          <Link href="/auth/login" className="font-semibold text-white">
            Head back to sign in
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
