import Link from "next/link";
import { FOOTER } from "@/content/nav";
import Image from "next/image";
import { PanelTile, ProductPanel, type PanelKind } from "./panel";

export const Glow = ({ v }: { v: "hero" | "light" | "wine" | "cta" | "left" }) => <div className={`glow glow-${v}`} aria-hidden />;

export function PageHero({ eyebrow, title, text, panel, light }: { eyebrow: string; title: string; text: string; panel?: PanelKind; light?: boolean }) {
  return (
    <section className={`relative isolate overflow-hidden pb-16 pt-[130px] text-center md:pt-[170px] ${light ? "bg-cream text-ink" : "bg-olive text-cream"}`}>
      <Glow v={light ? "light" : "hero"} />
      <div className="wrap">
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h1 className="h-hero mx-auto max-w-[800px] text-balance">{title}</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-[26px] opacity-80">{text}</p>
        <div className="mt-8 flex justify-center gap-3"><Link href="/signup" className={`mbtn ${light ? "mbtn-dark" : "mbtn-light"}`}>Get started</Link>
          <Link href="/login" className={`mbtn ${light ? "border border-ink/20" : "mbtn-line"}`}>Sign in</Link></div>
        {panel && <div className="mt-16 md:px-12"><ProductPanel kind={panel} /></div>}
      </div>
    </section>
  );
}

export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="overflow-hidden bg-olive py-12 text-cream/80 md:py-28" aria-label="What you can manage in CaseCompanion">
      <div className="marquee flex w-max">{[0, 1].map((k) => <ul key={k} aria-hidden={k === 1} className="flex shrink-0">{items.map((x) => <li key={x} className="display whitespace-nowrap px-10 text-2xl">{x}</li>)}</ul>)}</div>
    </div>
  );
}

export function Faq({ items, title = "FAQs" }: { items: [string, string][]; title?: string }) {
  return (
    <section className="bg-sand py-16 md:py-[120px]"><div className="wrap grid gap-10 lg:grid-cols-2">
      <h2 className="h-lg">{title}</h2>
      <div>{items.map(([q, a], i) => (
        <details key={q} name="faq" open={i === 0} className="group border-b border-ink/15 py-6">
          <summary className="display flex cursor-pointer list-none items-center justify-between gap-6 text-2xl">{q}<span className="font-sans group-open:hidden">+</span><span className="hidden font-sans group-open:inline">−</span></summary>
          <p className="mt-3 max-w-[660px] text-[15px] leading-6 text-ink/70">{a}</p>
        </details>))}
      </div>
    </div></section>
  );
}

export function Cta({ title, text }: { title: string; text: string }) {
  return (
    <section className="sec bg-wine text-center text-cream md:!py-[190px]"><Glow v="cta" />
      <div className="wrap"><h2 className="h-hero mx-auto max-w-[780px] text-balance">{title}</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-cream/80">{text}</p>
        <Link href="/signup" className="mbtn mbtn-light mt-10">Get started</Link></div>
    </section>
  );
}

export function Cards({ items }: { items: { title: string; text?: string; href: string; link: string; art: PanelKind | { green: string } }[] }) {
  return (
    <div tabIndex={0} className={`flex snap-x gap-4 overflow-x-auto pb-4 md:px-20 ${items.length <= 4 ? "lg:grid lg:auto-cols-fr lg:grid-flow-col" : ""}`}>
      {items.map((c) => (
        <article key={c.href + c.title} className="w-[80%] shrink-0 snap-start sm:w-[384px] lg:min-w-[300px]">
          {typeof c.art === "string" ? <PanelTile kind={c.art} /> : <div className="tile-green display flex aspect-square items-center justify-center rounded-2xl p-10 text-center text-4xl text-cream">{c.art.green}</div>}
          <h3 className="h-sm mt-6">{c.title}</h3>{c.text && <p className="mt-2 text-[15px] text-ink/70">{c.text}</p>}
          <Link href={c.href} className="more mt-4">{c.link} ↗</Link>
        </article>))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-cream"><div className="wrap py-16 md:py-20">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_3fr]">
        <p className="display max-w-sm text-[32px] leading-9">From intake to outcome, we help lawyers help people.</p>
        <div className="md:hidden">{FOOTER.map((g) => (
          <details key={g.title} className="border-b border-cream/15 py-4"><summary className="cursor-pointer text-sm">{g.title}</summary>
            <ul className="mt-4 space-y-4 text-sm">{g.items.map((x) => <li key={x.href}><Link href={x.href}>{x.label}</Link></li>)}</ul></details>))}
        </div>
        <div className="hidden gap-8 md:grid md:grid-cols-5">{FOOTER.map((g) => (
          <div key={g.title}><p className="mb-6 text-[13px] uppercase text-cream/60">{g.title}</p>
            <ul className="space-y-5 text-sm leading-4">{g.items.map((x) => <li key={x.href}><Link href={x.href} className="hover:opacity-60">{x.label}</Link></li>)}</ul></div>))}
        </div>
      </div>
      <div className="mt-16"><Image src="/logo-light.png" alt="CaseCompanion" width={174} height={40} /></div>
      <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-cream/15 pt-6 text-xs text-cream/60">
        <p className="flex flex-wrap gap-6">{[["Terms of Service", "/terms"], ["Privacy", "/privacy-policy"], ["Subprocessors", "/subprocessors"]].map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}</p>
        <p>Copyright © {new Date().getFullYear()} CaseCompanion. All rights reserved.</p>
      </div>
    </div></footer>
  );
}
