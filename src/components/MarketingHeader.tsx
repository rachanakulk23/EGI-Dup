import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/types/cms";

type MarketingHeaderProps = {
  site: SiteContent;
};

export function MarketingHeader({ site }: MarketingHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <Link href="/">
            {site.logo ? (
              <Image
                src={site.logo.url}
                alt={site.logo.alt ?? "Envisify"}
                width={128}
                height={32}
                className="h-8 w-auto"
              />
            ) : (
              <span className="text-lg font-semibold text-white">Envisify</span>
            )}
          </Link>
        </div>
        <nav className="hidden items-center gap-2 md:flex">
          {site.navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={site.primaryCta.href}
            className="rounded-full border border-white/20 px-4 py-2 text-sm text-slate-200 transition hover:border-white hover:text-white"
          >
            {site.primaryCta.label}
          </Link>
          {site.secondaryCta && (
            <Link
              href={site.secondaryCta.href}
              className="rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:from-blue-400 hover:via-indigo-500 hover:to-purple-500"
            >
              {site.secondaryCta.label}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
