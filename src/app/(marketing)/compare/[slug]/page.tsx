import { notFound } from "next/navigation";
import { Cards, Cta, Faq, PageHero } from "@/components/site/blocks";
import { Split } from "@/components/site/sections";
import { CAPABILITIES, HOME_FAQ } from "@/content/home";
import { COMPARE } from "@/content/pages";

type P = { params: Promise<{ slug: string }> };
export default async function Compare({ params }: P) {
  const { slug } = await params;
  if (!(slug in COMPARE)) notFound();
  const c = COMPARE[slug as keyof typeof COMPARE];
  return (
    <>
      <PageHero light eyebrow="Compare" title={`CaseCompanion vs. ${c.name} for plaintiff firms`} text="CaseCompanion keeps the whole case with you from intake to outcome." />
      <section className="bg-cream py-12"><div className="wrap grid gap-4 md:grid-cols-3">{[["1", "record per matter"], ["9", "draft types from that record"], ["10", "free AI actions to test it"]].map(([n, l]) => <div key={l} className="rounded-2xl bg-[#f6f2e3] p-8"><p className="display text-6xl">{n}</p><p className="eyebrow mt-2">{l}</p></div>)}</div></section>
      <section className="sec bg-sand"><div className="wrap"><h2 className="h-lg mb-10">Side by side</h2><div className="overflow-x-auto"><table className="w-full min-w-[640px] text-left text-[15px]">
        <thead><tr className="border-b border-ink/30"><th className="py-3" /><th className="display py-3 pr-6 text-2xl font-normal">CaseCompanion</th><th className="display py-3 text-2xl font-normal">{c.other}</th></tr></thead>
        <tbody>{c.rows.map(([k, a, b]) => <tr key={k} className="border-b border-ink/10 align-top"><th className="display py-4 pr-6 text-xl font-normal">{k}</th><td className="py-4 pr-6">{a}</td><td className="py-4 text-ink/60">{b}</td></tr>)}</tbody></table></div></div></section>
      <section className="sec bg-cream"><div className="wrap"><h2 className="h-lg mb-14">The full case lifecycle</h2><Cards items={CAPABILITIES} /></div></section>
      <Split title="Why plaintiff firms choose CaseCompanion" rows={[{ h: "Find value you missed", p: "Audit a file for gaps.", href: "/use-cases/ai-auditor-for-plaintiff-law" }, { h: "Drafts that give you a head start", p: "Review instead of retyping.", href: "/use-cases/drafting" }, { h: "Be ready for any room", p: "Question the record before you walk in.", href: "/use-cases/trial" }]} />
      <Faq title="Questions and answers" items={HOME_FAQ} />
      <Cta title="Bring your hardest file and see what it does" text="Judge the draft the way you would judge any work that goes out under your name." />
    </>
  );
}
