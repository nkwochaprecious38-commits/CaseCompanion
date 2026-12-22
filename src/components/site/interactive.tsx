"use client";
import Link from "next/link";
import { useState } from "react";
import { PanelTile, ProductPanel, type PanelKind } from "./panel";

export type Tab = { label: string; text: string; href: string; kind: PanelKind };
export function ProductTabs({ tabs }: { tabs: Tab[] }) {
  const [i, setI] = useState(0);
  const t = tabs[i];
  return (
    <div className="text-center">
      <div role="tablist" className="mb-8 flex justify-center gap-5 overflow-x-auto">
        {tabs.map((x, n) => <button key={x.label} role="tab" aria-selected={n === i} onClick={() => setI(n)}
          className={`display cursor-pointer border-b pb-3 text-2xl ${n === i ? "border-cream" : "border-transparent opacity-55"}`}>{x.label}</button>)}
      </div>
      <p className="mx-auto max-w-xl text-lg leading-[26px] text-cream/80">{t.text}</p>
      <Link href={t.href} className="mbtn mbtn-light mt-8">Explore {t.label}</Link>
      <div className="mt-16 md:px-20"><ProductPanel kind={t.kind} /></div>
    </div>
  );
}

export type Feature = { title: string; text: string; bullets?: string[]; href?: string; kind: PanelKind };
export function FeatureSwitcher({ items }: { items: Feature[] }) {
  const [i, setI] = useState(0);
  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <div>{items.map((f, n) => (
        <div key={f.title} onMouseEnter={() => setI(n)} className={`border-b border-ink/10 py-8 transition ${n === i ? "" : "lg:opacity-50"}`}>
          <h3 className="h-sm"><button className="cursor-pointer text-left" onClick={() => setI(n)} aria-pressed={n === i}>{f.title}</button></h3>
          <p className="mt-2 max-w-lg text-[15px] text-ink/70">{f.text}</p>
          {f.bullets && <ul className="mt-4 space-y-2 text-sm text-ink/70">{f.bullets.map((b) => <li key={b} className="flex gap-3"><i className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-coral" />{b}</li>)}</ul>}
          {f.href && <Link href={f.href} className="more mt-4">Learn more ↗</Link>}
          <PanelTile kind={f.kind} className="mt-6 lg:hidden" />
        </div>))}
      </div>
      <div className="hidden lg:block"><PanelTile kind={items[i].kind} className="sticky top-28 mx-auto max-w-[520px]" /></div>
    </div>
  );
}

export type Slide = { name: string; role: string; text: string };
export function Carousel({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  return (
    <div className="md:px-20" aria-roledescription="carousel">
      <div className="overflow-hidden">
        <div className="flex gap-6 transition-transform duration-500" style={{ transform: `translateX(calc(${-i} * (100% + 24px)))` }}>
          {slides.map((s, n) => (
            <figure key={s.name} inert={n !== i} className="grid w-full shrink-0 overflow-hidden rounded-2xl bg-black/15 md:grid-cols-[1fr_2fr]">
              <figcaption className="tile flex min-h-[240px] flex-col justify-end p-8 md:min-h-[400px]"><span className="display text-2xl">{s.name}</span><span className="text-sm text-cream/80">{s.role}</span></figcaption>
              <p className="display p-8 text-[26px] leading-[30px] md:text-[32px] md:leading-9">{s.text}</p>
            </figure>))}
        </div>
      </div>
      <div className="mt-8 h-px bg-cream/20"><div className="h-px bg-cream transition-all" style={{ width: `${100 / slides.length}%`, marginLeft: `${(100 / slides.length) * i}%` }} /></div>
      <div className="mt-8 flex items-center justify-between text-xs uppercase text-cream/60">
        <span>{i + 1} of {slides.length}</span>
        <span className="flex rounded-lg border border-cream/30 text-lg text-cream">
          {([["‹", -1, "Previous"], ["›", 1, "Next"]] as const).map(([c, d, l]) => <button key={l} aria-label={l} disabled={i + d < 0 || i + d >= slides.length} onClick={() => setI(i + d)} className="cursor-pointer px-4 py-1 disabled:opacity-30">{c}</button>)}
        </span>
      </div>
    </div>
  );
}

export function PracticeSwitcher({ items }: { items: { name: string; title: string; text: string; href: string; kind: PanelKind }[] }) {
  const [i, setI] = useState(0);
  const x = items[i];
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
      <div className="flex flex-col justify-between gap-10">
        <div><p className="eyebrow mb-3">Practice areas</p><h2 className="h-lg">Made for plaintiff lawyers<br />who prepare to win</h2></div>
        <div>{items.map((p, n) => <button key={p.name} onClick={() => setI(n)} onMouseEnter={() => setI(n)} aria-pressed={n === i}
          className={`display block w-full cursor-pointer border-b py-3 text-left text-2xl ${n === i ? "border-cream" : "border-cream/20 opacity-55"}`}>{p.name}</button>)}</div>
      </div>
      <div className="overflow-hidden rounded-2xl bg-cream text-ink">
        <div className="tile h-72 pl-10 pt-10"><div className="h-full overflow-hidden rounded-tl-xl bg-white p-5"><PanelTileBody kind={x.kind} /></div></div>
        <div className="p-8 md:p-10"><h3 className="h-st max-w-md">{x.title}</h3><p className="mt-3 text-sm text-ink/70">{x.text}</p><Link href={x.href} className="more mt-6">Learn more ↗</Link></div>
      </div>
    </div>
  );
}
import { PanelBody as PanelTileBody } from "./panel";

export function Calculator() {
  const [cases, setCases] = useState(250), [value, setValue] = useState(20000), [fee, setFee] = useState(33), [lift, setLift] = useState(10);
  const extra = Math.round((cases * value * (fee / 100) * lift) / 100);
  const field = (label: string, shown: string, v: number, set: (n: number) => void, min: number, max: number, step: number) => (
    <label className="block"><span className="text-sm text-ink/70">{label}</span><span className="display block text-[32px] leading-10">{shown}</span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(+e.target.value)} className="w-full accent-[#1d1d1d]" /></label>);
  return (
    <div className="mt-16 grid items-end gap-12 lg:grid-cols-2">
      <div className="max-w-[660px] space-y-6">
        {field("How many cases do you resolve per year?", cases.toLocaleString("en-US"), cases, setCases, 10, 2000, 10)}
        {field("Average settlement or verdict value", `$${value.toLocaleString("en-US")}`, value, setValue, 5000, 500000, 5000)}
        {field("What percentage of each settlement do you keep?", `${fee}%`, fee, setFee, 10, 45, 1)}
        {field("Extra cases your team could handle (your assumption)", `${lift}%`, lift, setLift, 0, 50, 1)}
      </div>
      <div className="lg:text-right">
        <p className="text-ink/70">Illustrative</p>
        <p className="display text-[56px] leading-none tracking-tight md:text-[88px]" aria-live="polite">${extra.toLocaleString("en-US")}</p>
        <p className="mt-2 text-ink/70">more in fees per year, if those assumptions hold.<br />This is arithmetic on your inputs, not a promised result.</p>
        <Link href="/signup" className="mbtn mbtn-dark mt-8">Start growing your practice</Link>
      </div>
    </div>
  );
}
