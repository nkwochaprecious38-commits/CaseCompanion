import { notFound } from "next/navigation";
import { Cta, Faq, Marquee, PageHero } from "@/components/site/blocks";
import { FeatureSwitcher } from "@/components/site/interactive";
import { Quote } from "@/components/site/sections";
import { MARQUEE } from "@/content/home";
import { PRACTICES } from "@/content/solutions";

type P = { params: Promise<{ slug: string }> };
const find = async (p: P["params"]) => { const { slug } = await p; return PRACTICES.find((x) => x.slug === slug); };
export async function generateMetadata({ params }: P) { const s = await find(params); return { title: s?.name, description: s?.intro }; }

export default async function PracticeArea({ params }: P) {
  const a = await find(params);
  if (!a) notFound();
  const kinds = ["chronology", "draft", "assistant", "documents"] as const;
  return (
    <>
      <PageHero eyebrow={`Designed for ${a.name}`} title={a.title} text={a.intro} panel={a.kind} />
      <Marquee items={MARQUEE} />
      <section className="sec bg-cream"><div className="wrap"><p className="eyebrow mb-4">Choose CaseCompanion</p><h2 className="h-lg mb-8 max-w-[520px]">Why {a.name} firms choose CaseCompanion</h2>
        <FeatureSwitcher items={a.why.map(([title, text], n) => ({ title, text, kind: (["intake", "damages", "analytics"] as const)[n] }))} /></div></section>
      <Quote big="In practice" label={a.name} quote={a.quote} />
      <section className="sec bg-cream"><div className="wrap"><FeatureSwitcher items={a.work.map(([title, text], n) => ({ title, text, href: "/signup", kind: kinds[n] }))} /></div></section>
      <Faq items={a.faq} />
      <Cta title={a.cta} text="Let CaseCompanion carry the clerical work so you can focus on your clients." />
    </>
  );
}
