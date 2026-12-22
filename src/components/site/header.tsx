"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MENUS } from "@/content/nav";

export function Header({ signedIn, light = false }: { signedIn: boolean; light?: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [solid, setSolid] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 20);
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMobile(false); } };
    f(); window.addEventListener("scroll", f, { passive: true }); window.addEventListener("keydown", k);
    return () => { window.removeEventListener("scroll", f); window.removeEventListener("keydown", k); };
  }, []);
  const dark = !(light || path.startsWith("/compare")) || mobile;
  const cta = signedIn ? { href: "/dashboard", label: "Dashboard" } : { href: "/signup", label: "Get started" };
  return (
    <header onMouseLeave={() => setOpen(null)} className={`fixed inset-x-0 top-0 z-50 transition-colors ${dark ? "text-cream" : "text-ink"} ${solid || mobile ? (dark ? "bg-olive" : "bg-cream") : ""}`}>
      <div className="wrap flex h-[72px] items-center justify-between">
        <Link href="/" aria-label="CaseCompanion home"><Image src={dark ? "/logo-light.png" : "/logo.png"} alt="CaseCompanion" width={174} height={40} priority /></Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {MENUS.map((m) => (
            <button key={m.label} aria-expanded={open === m.label} onMouseEnter={() => setOpen(m.label)} onClick={() => setOpen(open === m.label ? null : m.label)}
              className="flex cursor-pointer items-center gap-1.5 text-sm">{m.label}<span className={`text-[10px] transition ${open === m.label ? "rotate-180" : ""}`}>▼</span></button>
          ))}
        </nav>
        <div className="hidden gap-2 lg:flex">
          {!signedIn && <Link href="/login" className={`rounded-lg border px-4 py-2 text-sm font-medium ${dark ? "border-cream/20 bg-cream/5" : "border-ink/20"}`}>Sign in</Link>}
          <Link href={cta.href} className={`rounded-lg px-4 py-2 text-sm font-medium ${dark ? "bg-cream text-ink" : "bg-ink text-cream"}`}>{cta.label}</Link>
        </div>
        <button className="cursor-pointer text-2xl lg:hidden" aria-label="Menu" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>{mobile ? "✕" : "☰"}</button>
      </div>
      {MENUS.filter((m) => m.label === open).map((m) => (
        <div key={m.label} className="absolute left-1/2 top-[72px] hidden -translate-x-1/2 rounded-2xl bg-cream p-3 text-ink shadow-2xl lg:flex">
          {m.groups.map((g, i) => (
            <div key={g.title} className={`w-[260px] p-6 ${i === 0 && m.groups.length > 1 ? "rounded-xl bg-[#f8f5e8]" : ""}`}>
              <p className="mb-5 text-sm uppercase text-ink/70">{g.title}</p>
              <ul className="space-y-6">{g.items.map((x) => <li key={x.href}><Link href={x.href} className="block hover:opacity-60"><span className="block">{x.label}</span>{x.hint && <span className="text-sm text-ink/70">{x.hint}</span>}</Link></li>)}</ul>
            </div>))}
        </div>))}
      {mobile && (
        <div className="wrap h-[calc(100dvh-72px)] overflow-y-auto bg-olive pb-10 lg:hidden">
          {MENUS.map((m) => (
            <details key={m.label} className="border-b border-cream/15 py-4"><summary className="display cursor-pointer text-2xl">{m.label}</summary>
              {m.groups.map((g) => <div key={g.title} className="mt-4"><p className="eyebrow mb-2">{g.title}</p>{g.items.map((x) => <Link key={x.href} href={x.href} className="block py-2 text-base">{x.label}</Link>)}</div>)}
            </details>))}
          <div className="mt-6 grid gap-3">
            {!signedIn && <Link href="/login" className="mbtn mbtn-line">Sign in</Link>}
            <Link href={cta.href} className="mbtn mbtn-light">{cta.label}</Link>
          </div>
        </div>
      )}
    </header>
  );
}
