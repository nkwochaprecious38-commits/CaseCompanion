import { Bars, PageHead, Stat } from "@/components/ui";
import { money, STAGES } from "@/lib/constants";
import { requireUser } from "@/lib/supabase/server";

export const metadata = { title: "Analytics" };

export default async function Analytics() {
  const { supabase } = await requireUser();
  const [cases, leads, damages] = await Promise.all([
    supabase.from("cc_cases").select("stage,case_type"),
    supabase.from("cc_leads").select("status,source,score"),
    supabase.from("cc_damages").select("category,amount_cents"),
  ]);
  const count = <T,>(list: T[], key: (x: T) => string) => list.reduce<Record<string, number>>((m, x) => ({ ...m, [key(x)]: (m[key(x)] ?? 0) + 1 }), {});
  const c = cases.data ?? [], l = leads.data ?? [], d = damages.data ?? [];
  const decided = l.filter((x) => x.status === "accepted" || x.status === "declined");
  const scored = l.filter((x) => x.score != null);
  const byCategory = d.reduce<Record<string, number>>((m, x) => ({ ...m, [x.category]: (m[x.category] ?? 0) + x.amount_cents }), {});
  return (
    <>
      <PageHead title="Analytics" sub="Across your whole caseload." />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Stat label="Damages under management" value={money(d.reduce((n, x) => n + x.amount_cents, 0))} />
        <Stat label="Lead acceptance rate" value={decided.length ? `${Math.round((100 * decided.filter((x) => x.status === "accepted").length) / decided.length)}%` : "—"} />
        <Stat label="Average lead score" value={scored.length ? Math.round(scored.reduce((n, x) => n + x.score, 0) / scored.length) : "—"} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Bars title="Cases by stage" rows={STAGES.map((s) => [s, c.filter((x) => x.stage === s).length] as [string, number]).filter((r) => r[1])} />
        <Bars title="Cases by type" rows={Object.entries(count(c, (x) => x.case_type))} />
        <Bars title="Leads by source" rows={Object.entries(count(l, (x) => x.source))} />
        <Bars title="Damages by category" rows={Object.entries(byCategory).map(([k, v]) => [k, v, money(v)])} />
      </div>
    </>
  );
}
