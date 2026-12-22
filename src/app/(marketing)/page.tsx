import Link from "next/link";
import { Cards, Cta, Faq, Glow, Marquee } from "@/components/site/blocks";
import { Calculator, Carousel, PracticeSwitcher, ProductTabs } from "@/components/site/interactive";
import { PanelBody } from "@/components/site/panel";
import { CAPABILITIES, HOME_FAQ, MARQUEE, PRACTICE_CARDS, ROLES, TABS } from "@/content/home";

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-olive pt-[72px] text-cream"><Glow v="hero" />
        <div className="wrap pt-28 text-center md:pt-[190px]">
          <p className="eyebrow mb-6">AI for plaintiff lawyers</p>
          <h1 className="h-hero">From intake to outcome,<br className="hidden md:block" /> we help lawyers help people</h1>
          <div className="mt-10 flex justify-center gap-4"><Link href="/signup" className="mbtn mbtn-light">Get started</Link><Link href="/login" className="mbtn mbtn-line">Sign in</Link></div>
        </div>
        <div className="wrap flex flex-col items-start justify-between gap-10 pb-16 pt-24 md:flex-row md:items-end md:pt-[100px]">
          <p className="display max-w-[520px] text-[28px] leading-8 md:text-[32px] md:leading-9">Meet CaseCompanion, your firm&apos;s case engine. Cases in, work moving. Built around the way plaintiff teams actually practise.</p>
          <div className="tile hidden h-[200px] w-[355px] shrink-0 overflow-hidden rounded-2xl pl-8 pt-6 text-ink md:block" aria-hidden><div className="h-full rounded-tl-xl bg-white p-4"><PanelBody kind="chronology" /></div></div>
        </div>
      </section>
      <Marquee items={MARQUEE} />
      <section className="sec bg-olive text-cream"><Glow v="hero" />
        <div className="wrap"><div className="mb-10 text-center"><p className="eyebrow mb-5">How CaseCompanion works</p><h2 className="h-xl mx-auto max-w-[720px]">AI for the case, the firm, and the bottom line</h2></div>
          <ProductTabs tabs={TABS} />
          <div className="mt-20 flex flex-col items-center justify-center gap-6 md:flex-row"><p className="display text-2xl">Try it on your own files with <span className="text-white">10 free AI actions</span>.</p><Link href="/pricing" className="mbtn mbtn-line !py-3">See plans and pricing</Link></div>
        </div>
      </section>
      <section className="sec bg-cream"><Glow v="light" />
        <div className="wrap"><h2 className="h-st max-w-[1000px]">More cases. Faster resolutions. <span className="opacity-65">Stronger files and settlements. CaseCompanion helps you grow with better margins.</span></h2>
          <p className="display h-st mt-10 opacity-65">Check the maths yourself.</p><Calculator /></div>
      </section>
      <section className="sec bg-wine text-cream"><Glow v="wine" />
        <div className="wrap"><h2 className="h-lg mb-14">One workspace for<br />everyone on the file</h2><Carousel slides={ROLES} /></div>
      </section>
      <section className="sec bg-cream">
        <div className="wrap"><p className="eyebrow mb-4">Capabilities</p><h2 className="h-lg max-w-[520px]">Legal AI that works your whole case with you</h2>
          <p className="mb-16 mt-5 max-w-md text-lg text-ink/70">Give every attorney an associate and every paralegal an assistant with CaseCompanion.</p>
          <Cards items={CAPABILITIES} /></div>
      </section>
      <section className="sec bg-olive text-cream"><Glow v="left" /><div className="wrap"><PracticeSwitcher items={PRACTICE_CARDS} /></div></section>
      <section className="sec bg-cream">
        <div className="wrap"><p className="eyebrow mb-4">Resources</p><h2 className="h-lg">Go deeper with CaseCompanion</h2>
          <p className="mb-14 mt-5 max-w-sm text-lg text-ink/70">Browse our resources to learn how CaseCompanion supports modern legal teams.</p>
          <Cards items={[
            { title: "Read the practice guides", href: "/guides", link: "Guides", art: { green: "Plaintiff Practice Guides" } },
            { title: "See how we handle data", href: "/security", link: "Security", art: "documents" },
            { title: "Browse the resource library", href: "/resources", link: "Resources", art: "analytics" },
          ]} /></div>
      </section>
      <Faq items={HOME_FAQ} />
      <Cta title="Ready to run an AI-native practice?" text="CaseCompanion helps your firm take on more work without adding headcount, reduce burnout, and prepare better files for clients." />
    </>
  );
}
