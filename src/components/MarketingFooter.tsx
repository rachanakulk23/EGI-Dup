import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/types/cms";

type MarketingFooterProps = {
  site: SiteContent;
};

export function MarketingFooter({ site }: MarketingFooterProps) {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="space-y-4">
          <Link href="/" className="inline-flex items-center gap-3">
            {site.logo ? (
              <Image
                src={site.logo.url}
                alt={site.logo.alt ?? "Envisify"}
                width={128}
                height={32}
                className="h-10 w-auto"
              />
            ) : (
              <span className="text-lg font-semibold text-white">Envisify</span>
            )}
          </Link>
          <p className="text-sm text-slate-400">
            AI-powered cultural intelligence for teams designing inclusive, high-performing businesses.
          </p>
        </div>
        <div className="space-y-3 text-sm text-slate-300">
          <p className="font-semibold text-white">Solutions</p>
          {site.footer.solutions.map((item) => (
            <p key={item} className="hover:text-white">
              {item}
            </p>
          ))}
        </div>
        <div className="space-y-3 text-sm text-slate-300">
          <p className="font-semibold text-white">Company</p>
          {site.footer.company.map((item) => (
            <p key={item} className="hover:text-white">
              {item}
            </p>
          ))}
        </div>
        <div className="space-y-3 text-sm text-slate-300">
          <p className="font-semibold text-white">Stay in the loop</p>
          <p>{site.footer.newsletterText}</p>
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
  );
}
