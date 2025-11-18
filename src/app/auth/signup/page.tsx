import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";

const highlights = [
  { label: "Signals orchestrated", value: "3.2B+/yr" },
  { label: "Teams onboarded", value: "420+" },
];

const valueProps = [
  "Pull TikTok, Instagram, YouTube, and X insights into one adaptive workspace.",
  "Layer AI briefings with human validation for confident decision making.",
  "Invite collaborators with workspace roles that mirror your org chart.",
];

export default function SignupPage() {
  return (
    <AuthShell
      badge="Start collaborating"
      title="Create your Envisify account."
      description="Spin up a secure workspace for your brand, agency, or partner collective. No credit card required—just your work email and intent to move faster."
      highlights={highlights}
      footerNote={
        <>
          Already invited? <Link href="/auth/login" className="font-semibold text-white">Accept access</Link>
        </>
      }
    >
      <div className="space-y-6 text-white">
        <div>
          <h2 className="text-2xl font-semibold">Tell us about your team</h2>
          <p className="mt-1 text-sm text-slate-400">We verify every request to protect benchmarks and community data.</p>
        </div>

        <form className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="first-name" className="text-sm text-slate-300">First name</label>
              <input
                id="first-name"
                type="text"
                placeholder="Natasha"
                className="w-full rounded-2xl border border-white/15 bg-slate-950/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="last-name" className="text-sm text-slate-300">Last name</label>
              <input
                id="last-name"
                type="text"
                placeholder="Pongonis"
                className="w-full rounded-2xl border border-white/15 bg-slate-950/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="company" className="text-sm text-slate-300">Company or collective</label>
            <input
              id="company"
              type="text"
              placeholder="Envisify Labs"
              className="w-full rounded-2xl border border-white/15 bg-slate-950/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="role" className="text-sm text-slate-300">Role</label>
              <select
                id="role"
                className="w-full appearance-none rounded-2xl border border-white/15 bg-slate-950/50 px-4 py-3 text-sm text-white focus:border-blue-400 focus:outline-none"
                defaultValue=""
              >
                <option value="" disabled>
                  Select your role
                </option>
                <option value="marketing">Marketing leader</option>
                <option value="insights">Consumer insights</option>
                <option value="agency">Agency partner</option>
                <option value="strategy">Strategy / innovation</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="team-size" className="text-sm text-slate-300">Team size</label>
              <select
                id="team-size"
                className="w-full appearance-none rounded-2xl border border-white/15 bg-slate-950/50 px-4 py-3 text-sm text-white focus:border-blue-400 focus:outline-none"
                defaultValue=""
              >
                <option value="" disabled>
                  Select
                </option>
                <option value="1-5">1-5 collaborators</option>
                <option value="6-20">6-20 collaborators</option>
                <option value="21-50">21-50 collaborators</option>
                <option value="51+">51+ collaborators</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="signup-email" className="text-sm text-slate-300">Email</label>
            <input
              id="signup-email"
              type="email"
              placeholder="you@brand.com"
              className="w-full rounded-2xl border border-white/15 bg-slate-950/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="signup-password" className="text-sm text-slate-300">Password</label>
            <input
              id="signup-password"
              type="password"
              placeholder="••••••••"
              className="w-full rounded-2xl border border-white/15 bg-slate-950/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
            />
          </div>

          <div className="flex items-start gap-2 text-sm text-slate-300">
            <input id="nda" type="checkbox" className="mt-1 h-4 w-4 rounded border-white/20 bg-slate-900 text-blue-400 focus:ring-blue-400" />
            <label htmlFor="nda">
              I agree to Envisify&apos;s{" "}
              <Link href="/about" className="text-white underline decoration-dotted">acceptable use</Link> and data governance standards.
            </label>
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-900/30 transition hover:opacity-90"
          >
            Request access
          </button>
        </form>

        {/* <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300"> */}
        {/*   {valueProps.map((item) => ( */}
        {/*     <div key={item} className="flex items-start gap-3"> */}
        {/*       <CheckCircle2 className="mt-1 h-4 w-4 flex-shrink-0 text-blue-300" /> */}
        {/*       <span>{item}</span> */}
        {/*     </div> */}
        {/*   ))} */}
        {/* </div> */}

        <p className="text-center text-sm text-slate-400">
          Already onboarded?{" "}
          <Link href="/auth/login" className="font-semibold text-white">
            Sign in
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
