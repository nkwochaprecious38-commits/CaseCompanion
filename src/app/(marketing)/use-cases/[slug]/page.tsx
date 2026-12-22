import { notFound } from "next/navigation";
import { Cards, Cta, Faq, Glow, Marquee, PageHero } from "@/components/site/blocks";
import { Carousel, FeatureSwitcher } from "@/components/site/interactive";
import { Quote, Split } from "@/components/site/sections";
import { MARQUEE, ROLES } from "@/content/home";
import { SOLUTIONS } from "@/content/solutions";

type P = { params: Promise<{ slug: string }> };
const find = async (p: P["params"]) => { const { slug } = await p; return SOLUTIONS.find((x) => x.slug === slug); };
export async function generateMetadata({ params }: P) { const s = await find(params); return { title: s?.name, description: s?.intro }; }

export default async function Solution({ params }: P) {
  const s = await find(params);
  if (!s) notFound();
  const i = SOLUTIONS.indexOf(s);
  const more = [1, 2, 3].map((n) => SOLUTIONS[(i + n) % SOLUTIONS.length]);
  return (
    <>
      <PageHero eyebrow={s.name} title={s.title} text={s.intro} panel={s.kind} />
      <Marquee items={MARQUEE} />
      <section className="sec bg-cream"><div className="wrap"><h2 className="h-lg mb-8 max-w-[520px]">Why plaintiff teams use CaseCompanion for {s.name.toLowerCase()}</h2>
        <FeatureSwitcher items={s.why.map(([title, text]) => ({ title, text, href: "/signup", kind: s.kind }))} /></div></section>
      <section className="sec bg-olive text-cream"><Glow v="left" /><div className="wrap grid gap-10 lg:grid-cols-2">
        <div><p className="eyebrow mb-4">The essentials</p><h2 className="h-lg max-w-sm">{s.bandTitle}</h2></div>
        <dl>{s.facts.map(([n, l]) => <div key={l} className="border-b border-cream/15 py-6"><dt className="display text-5xl">{n}</dt><dd className="eyebrow mt-2">{l}</dd></div>)}</dl></div></section>
      <Split title={`${s.name} across your matters`} text="Apply the same workflow to each kind of claim you handle." rows={s.uses.map(([h, p]) => ({ h, p }))} />
      <Quote big="Why it matters" label={s.name} quote={s.quote} />
      <section className="sec bg-cream"><Glow v="light" /><div className="wrap"><h2 className="h-lg">How it works</h2><p className="mt-3 text-lg text-ink/70">Three steps, on every case.</p>
        <ol className="mt-16 grid gap-10 md:grid-cols-3">{s.steps.map(([h, p], n) => <li key={h}><span className="display text-5xl">{n + 1}.</span><h3 className="h-sm mt-8">{h}</h3><p className="mt-2 text-[15px] text-ink/70">{p}</p></li>)}</ol></div></section>
      <section className="sec bg-wine text-cream"><Glow v="wine" /><div className="wrap"><h2 className="h-lg mb-14">Who uses it on your team</h2><Carousel slides={ROLES} /></div></section>
      <Faq items={s.faq} />
      <section className="sec bg-cream"><div className="wrap"><h2 className="h-lg mb-14">More from CaseCompanion</h2>
        <Cards items={more.map((m) => ({ title: m.name, href: `/use-cases/${m.slug}`, link: "Explore", art: m.kind }))} /></div></section>
      <Cta title={s.cta} text="Start with 10 free AI actions on your own files." />
    </>
  );
}
