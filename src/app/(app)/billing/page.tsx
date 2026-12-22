import { PageHead } from "@/components/ui";
import { PLANS, TRIAL_CREDITS } from "@/lib/plans";
import { requireUser } from "@/lib/supabase/server";

export const metadata = { title: "Billing & usage" };

export default async function Billing() {
  const { supabase, user } = await requireUser();
  const { data: sub } = await supabase.from("cc_subscriptions").select("*").maybeSingle();
  const active = sub && ["active", "trialing"].includes(sub.status) && (!sub.current_period_end || new Date(sub.current_period_end) > new Date());
  const plan = active ? PLANS.find((p) => p.id === sub.plan) : undefined;
  let q = supabase.from("cc_usage_events").select("id", { count: "exact", head: true });
  if (plan) { const n = new Date(); q = q.gte("created_at", new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), 1)).toISOString()); }
  const { count } = await q;
  const limit = plan?.credits ?? TRIAL_CREDITS;
  return (
    <>
      <PageHead title="Billing & usage" />
      <div className="card mb-6">
        <p className="font-semibold">{plan ? `${plan.name} plan` : "Free trial"}</p>
        {plan && sub?.current_period_end && <p className="text-sm text-slate-500">Current period ends {sub.current_period_end.slice(0, 10)}</p>}
        <p className="mt-2 text-sm">{count ?? 0} of {limit} AI actions used{plan ? " this month" : ""}.</p>
        <progress className="mt-1 h-2 w-full accent-[#00ab8e]" value={count ?? 0} max={limit} />
      </div>
      <div className="grid gap-4 md:grid-cols-3">{PLANS.map((p) => (
        <div key={p.id} className={`card flex flex-col ${plan?.id === p.id ? "border-2 border-brand" : ""}`}>
          <h2 className="text-lg font-bold">{p.name}</h2><p className="text-sm text-slate-600">{p.blurb}</p>
          <p className="my-3 text-3xl font-bold text-navy">${p.price}<span className="text-sm font-normal text-slate-500">/month</span></p>
          <ul className="mb-4 flex-1 list-disc space-y-1 pl-5 text-sm">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          {plan?.id === p.id ? <span className="chip text-center">Current plan</span> :
            plan ? <p className="text-xs text-slate-500">To change plan, contact support so you are not billed twice.</p> :
            <a className="btn btn-primary" href={`${p.link}?client_reference_id=${user.id}&prefilled_email=${encodeURIComponent(user.email ?? "")}`}>Choose {p.name}</a>}
        </div>))}</div>
      <p className="mt-4 text-xs text-slate-500">Your plan activates after Stripe confirms the payment to our server. This can take a minute.</p>
    </>
  );
}
