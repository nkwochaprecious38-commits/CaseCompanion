import Link from "next/link";
import { Cta, Glow } from "./blocks";

export function DocPage({ d }: { d: { eyebrow: string; title: string; intro: string; sections: [string, string][] } }) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-olive pb-20 pt-[140px] text-center text-cream"><Glow v="hero" />
        <div className="wrap"><p className="eyebrow mb-5">{d.eyebrow}</p><h1 className="h-hero mx-auto max-w-[760px]">{d.title}</h1><p className="mx-auto mt-6 max-w-xl text-lg opacity-80">{d.intro}</p></div></section>
      <section className="wrap space-y-4 py-12 md:py-16">{d.sections.map(([h, p]) => (
        <article key={h} className="mx-auto max-w-[1200px] rounded-2xl bg-[#f6f2e3] p-6 md:px-20 md:py-12"><h2 className="h-st">{h}</h2><p className="mt-4 max-w-[760px] text-[15px] leading-6 text-ink/70">{p}</p></article>))}</section>
      <Cta title="Ready to put your files in order?" text="Create an account and try it with 10 free AI actions." />
    </>
  );
}
export function Split({ title, text, rows, glow = true }: { title: string; text?: string; rows: { h: string; p: string; href?: string }[]; glow?: boolean }) {
  return (
    <section className="sec bg-cream">{glow && <Glow v="light" />}
      <div className="wrap grid gap-10 lg:grid-cols-2"><div><h2 className="h-lg max-w-md">{title}</h2>{text && <p className="mt-5 max-w-md text-lg text-ink/70">{text}</p>}</div>
        <div>{rows.map((r) => <div key={r.h} className="border-b border-ink/10 py-5"><h3 className="h-sm">{r.h}</h3><p className="mt-1 text-[15px] text-ink/70">{r.p}</p>{r.href && <Link href={r.href} className="more mt-3">Learn more ↗</Link>}</div>)}</div></div>
    </section>
  );
}
export const Quote = ({ big, label, quote }: { big: string; label: string; quote: string }) => (
  <section className="sec bg-wine text-cream"><Glow v="wine" />
    <div className="wrap grid gap-10 lg:grid-cols-2"><div><p className="h-hero display">{big}</p><p className="eyebrow mt-2">{label}</p></div>
      <p className="display text-[28px] leading-9">{quote}</p></div></section>
);
