import { Cta, Faq, Glow, Marquee, PageHero } from "@/components/site/blocks";
import { Carousel, FeatureSwitcher } from "@/components/site/interactive";
import { Split } from "@/components/site/sections";
import { HOME_FAQ, MARQUEE, ROLES, TABS } from "@/content/home";
import { DOCS } from "@/content/pages";

export const metadata = { title: "Platform" };
const OLD_NEW = [
  ["Chaos into progress", "Work lives across calls, inboxes, documents, spreadsheets and memory.", "One case file", "Facts, records, damages and contacts attached to the matter."],
  ["Manual coordination", "People chase each other for status.", "Visible work", "Stages, tasks and notifications show what is next."],
  ["Stale case picture", "Records are updated after the work, if at all.", "Current record", "Analysis adds events as documents arrive."],
  ["Never-ending task list", "Everything looks equally urgent.", "Dated priorities", "Deadlines sorted, overdue ones flagged."],
  ["Leadership blind spots", "Reports are assembled by hand.", "Live analytics", "Stage mix, value and acceptance rate on demand."],
];
const CHANGES = [["Every case is current", "The record is the working surface, not an afterthought."], ["Every role knows the next step", "Tasks and deadlines sit beside the facts."], ["Teams decide the strategy", "Drafting and sorting are prepared for review."],
  ["Information is entered once", "Intake flows into the case, and the case flows into drafts."], ["AI supports people", "Each action is started and checked by someone."], ["Growth without chaos", "The same structure holds at ten matters or a thousand."]];

export default function Platform() {
  return (
    <>
      <PageHero eyebrow="Meet CaseCompanion" title="The AI workspace for plaintiff firms" text="Intake, case work and reporting on one record, with AI that reads it." panel="analytics" />
      <Marquee items={MARQUEE} />
      <section className="sec bg-cream"><div className="wrap"><h2 className="h-lg mb-6">Transform your firm with CaseCompanion</h2>
        <FeatureSwitcher items={TABS.map((t) => ({ title: `CaseCompanion ${t.label}`, text: t.text, href: t.href, kind: t.kind, bullets: ["Works on your own case data", "Output you can edit", "Visible only to your account"] }))} /></div></section>
      <section className="sec bg-olive text-cream"><Glow v="hero" /><div className="wrap"><p className="eyebrow mb-4">Modernize your firm</p><h2 className="h-lg mb-10 max-w-[640px]">From scattered casework to AI-native operations</h2>
        <div className="rounded-2xl bg-cream/5 p-6">
          <div className="grid gap-6 pb-4 md:grid-cols-2"><p className="eyebrow">The old way</p><p className="eyebrow hidden md:block"><span className="rounded bg-coral px-2 py-1 text-ink">The CaseCompanion way</span></p></div>
          {OLD_NEW.map(([a, b, c, d]) => <div key={a} className="grid gap-4 border-t border-cream/15 py-5 md:grid-cols-2"><div className="opacity-60"><h3 className="h-sm">{a}</h3><p className="text-sm">{b}</p></div><div><h3 className="h-sm">{c}</h3><p className="text-sm opacity-80">{d}</p></div></div>)}
        </div></div></section>
      <Split title="What CaseCompanion connects to" text="An honest list of today's connections." rows={DOCS.integrations.sections.map(([h, p]) => ({ h, p }))} />
      <section className="sec bg-olive text-cream"><Glow v="left" /><div className="wrap grid gap-10 lg:grid-cols-2"><div><p className="eyebrow mb-4">Product vision</p><h2 className="h-lg">What changes when the firm runs on CaseCompanion?</h2></div>
        <div>{CHANGES.map(([h, p]) => <div key={h} className="border-b border-cream/15 py-5"><h3 className="h-sm">{h}</h3><p className="text-[15px] opacity-70">{p}</p></div>)}</div></div></section>
      <section className="sec bg-wine text-cream"><Glow v="wine" /><div className="wrap"><h2 className="h-lg mb-14">Built for every seat in the firm</h2><Carousel slides={ROLES} /></div></section>
      <Faq items={HOME_FAQ} />
      <Cta title="Ready to run an AI-native practice?" text="Product and process working together to grow capacity, reduce burnout and improve client files." />
    </>
  );
}
