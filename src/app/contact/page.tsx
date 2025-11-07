import Link from "next/link";
import ContactForm from "@/components/ContactForm";

const navLinks = [
  "Solutions",
  "Education",
  "Insights",
  "About",
  "Contact",
];

export default function Contact() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-200px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-180px] top-1/3 h-[420px] w-[420px] rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute bottom-[-220px] left-[-120px] h-[460px] w-[460px] rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <Link href="/">
              <img className="w-32" src="/logo-white.png" />
            </Link>
          </div>
          <nav className="hidden items-center gap-2 md:flex">
            {navLinks.map((label) => (
              <a
                key={label}
                href={label.toLowerCase()}
                className="rounded-full px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10 hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <button className="rounded-full border border-white/20 px-4 py-2 text-sm text-slate-200 transition hover:border-white hover:text-white">
              Log in
            </button>
            <button className="rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:from-blue-400 hover:via-indigo-500 hover:to-purple-500">
              Book a Meeting
            </button>
          </div>
        </div>
      </header>

      <div className="w-full relative h-48 bg-red-500">
        <video
          className="absolute inset-0 object-cover bg-red-500 h-48 w-full" src="EGI_720p.webm"
          autoPlay
          playsInline
          loop
          muted
        />
        <div className="relative z-1 h-full p-6 flex flex-col justify-center bg-black/50">
          <h2 className="text-4xl font-bold text-center">Ready to Connect?</h2>
        </div>
      </div>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 pt-16">
        <ContactForm />
      </main>
      <footer className="border-t border-white/10 bg-slate-950/90">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-4">
          <div className="space-y-4">
            <img className="w-32" src="/logo-white.png" />
            <p className="text-sm text-slate-400">
              AI-powered cultural intelligence for teams designing inclusive, high-performing businesses.
            </p>
          </div>
          <div className="space-x-3 space-y-3 text-sm text-slate-300">
            <p className="font-semibold text-white">Solutions</p>
            <a href="#" className="hover:text-white">
              Cultural Intelligence Platform
            </a>
            <a href="#" className="hover:text-white">
              Audience Narrative Studio
            </a>
            <a href="#" className="hover:text-white">
              Activation Pods
            </a>
          </div>
          <div className="space-y-3 space-x-3 text-sm text-slate-300">
            <p className="font-semibold text-white">Company</p>
            <a href="#" className="hover:text-white">
              About
            </a>
            <a href="#" className="hover:text-white">
              Careers
            </a>
            <a href="#" className="hover:text-white">
              Press
            </a>
          </div>
          <div className="space-y-3 space-x-3 text-sm text-slate-300">
            <p className="font-semibold text-white">Stay in the loop</p>
            <p>Monthly insights on culture, performance, and inclusive innovation.</p>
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
    </div>
  );
}
