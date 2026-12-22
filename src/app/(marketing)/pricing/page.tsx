import Link from "next/link";
import { Cta, Glow } from "@/components/site/blocks";
import { Split } from "@/components/site/sections";
import { PLANS, TRIAL_CREDITS } from "@/lib/plans";

export const metadata = { title: "Pricing" };

export default function Pricing() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-olive pb-20 pt-[140px] text-center text-cream"><Glow v="hero" />
        <div className="wrap"><h1 className="h-hero">CaseCompanion Pricing</h1><p className="mx-auto mt-6 max-w-lg text-lg opacity-80">Three monthly plans, sized by how much AI work your firm runs. Start with {TRIAL_CREDITS} free actions.</p>
          <Link href="/signup" className="mbtn mbtn-light mt-8">Get started</Link></div></section>
      <section className="sec bg-cream"><Glow v="light" /><div className="wrap grid gap-6 lg:grid-cols-3">{PLANS.map((p) => (
        <article key={p.id} className="flex flex-col rounded-2xl border border-ink/10 bg-cream/90 p-8"><h2 className="h-st">{p.name}</h2><p className="mt-1 text-ink/70">{p.blurb}</p>
          <p className="display mt-8 text-6xl">${p.price}<span className="font-sans text-base text-ink/60"> /month</span></p>
          <ul className="my-8 flex-1">{p.features.map((f) => <li key={f} className="border-b border-ink/10 py-3 text-[15px]">{f}</li>)}</ul>
          <Link href="/billing" className="mbtn mbtn-dark">Choose {p.name}</Link></article>))}</div>
        <p className="wrap mt-6 text-center text-sm text-ink/60">Sign in first so your payment is matched to your account. Each account is for one user.</p></section>
      <Split title="What every plan includes" rows={[{ h: "The whole workspace", p: "Intake, cases, documents, chronology, damages, deadlines, tasks and analytics." }, { h: "Manual work is unlimited", p: "Only AI actions count against your allowance." }, { h: "Clear usage", p: "See what you have used on the Billing page." }]} />
      <Split glow={false} title="Getting set up" text="No implementation project is required." rows={[{ h: "Create your account", p: "Sign up with your work email." }, { h: "Switch on intake", p: "Share your public form link." }, { h: "Upload a matter", p: "Build your first chronology and draft." }]} />
      <Cta title="See it work on your own files" text="Create an account and run your first 10 AI actions free." />
    </>
  );
}
