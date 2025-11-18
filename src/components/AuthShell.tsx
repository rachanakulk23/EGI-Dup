import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Highlight = {
  label: string;
  value: string;
};

type AuthShellProps = {
  title: string;
  description: string;
  badge?: string;
  highlights?: Highlight[];
  children: ReactNode;
  footerNote?: ReactNode;
};

export function AuthShell({
  badge = "Envisify Platform Access",
  title,
  description,
  highlights = [],
  children,
  footerNote,
}: AuthShellProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-120px] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-160px] top-1/3 h-[460px] w-[460px] rounded-full bg-purple-600/30 blur-3xl" />
        <div className="absolute bottom-[-200px] left-[-160px] h-[440px] w-[440px] rounded-full bg-emerald-500/20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 shadow-2xl shadow-cyan-800/10 backdrop-blur-lg lg:flex-row">
        <section className="flex flex-col justify-between border-b border-white/10 px-10 py-12 lg:border-b-0 lg:border-r">
          <div className="max-w-lg space-y-6">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="sr-only">Envisify</span>
              <Image src="/logo-white.png" alt="Envisify" width={144} height={32} className="h-10 w-auto" />
            </Link>
            <div className="w-1/2 flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-200">
              {badge}
            </div>
            <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
              {title}
            </h1>
            <p className="text-base text-slate-200">{description}</p>
          </div>

          {highlights.length > 0 && (
            <dl className="mt-10 grid gap-6 text-slate-200 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <dt className="text-sm uppercase tracking-wide text-slate-400">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-2xl font-semibold text-white">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-10 text-xs text-slate-400">
            Secure AI infrastructure with SOC 2 Type II controls built for enterprise teams.
          </div>
        </section>

        <section className="flex-1 bg-slate-950/40 px-8 py-10 sm:px-12">
          <div className="mx-auto w-full max-w-md space-y-8">
            {children}
            {footerNote && <div className="text-center text-sm text-slate-400">{footerNote}</div>}
          </div>
        </section>
      </div>
    </div>
  );
}
