import { MarketingHeader } from "@/components/MarketingHeader";
import { MarketingFooter } from "@/components/MarketingFooter";
import { getMarketingContent } from "@/lib/cms";
import ContactForm from "@/components/ContactForm";

export default async function Contact() {
  const content = await getMarketingContent();
  const { site, contact } = content;

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-200px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-180px] top-1/3 h-[420px] w-[420px] rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute bottom-[-220px] left-[-120px] h-[460px] w-[460px] rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <MarketingHeader site={site} />

      <div className="relative w-full bg-slate-900">
        {contact.heroVideo && (
          <video
            className="absolute inset-0 h-48 w-full object-cover"
            src={contact.heroVideo}
            autoPlay
            playsInline
            loop
            muted
          />
        )}
        <div className="relative z-10 flex h-48 flex-col items-center justify-center bg-black/50 px-6 text-center">
          <h2 className="text-4xl font-bold">{contact.heroTitle}</h2>
          <p className="mt-2 text-slate-200">{contact.heroSubtitle}</p>
        </div>
      </div>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 pt-16">
        <ContactForm />
      </main>

      <MarketingFooter site={site} />
    </div>
  );
}
