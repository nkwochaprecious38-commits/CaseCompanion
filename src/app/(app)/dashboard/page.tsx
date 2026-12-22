import Link from "next/link";
import { Empty, PageHead, Stat } from "@/components/ui";
import { requireUser } from "@/lib/supabase/server";

export const metadata = { title: "Dashboard" };

export default async function Dashboard() {
  const { supabase } = await requireUser();
  const [leads, cases, tasks] = await Promise.all([
    supabase.from("cc_leads").select("id,full_name,status,score,case_type").order("created_at", { ascending: false }),
    supabase.from("cc_cases").select("id,title,stage").order("created_at", { ascending: false }),
    supabase.from("cc_tasks").select("id,title,due_date,case_id").eq("done", false).order("due_date", { nullsFirst: false }).limit(6),
  ]);
  const open = (cases.data ?? []).filter((c) => !["settled", "closed"].includes(c.stage));
  const pending = (leads.data ?? []).filter((l) => l.status === "new" || l.status === "reviewing");
  return (
    <>
      <PageHead title="Dashboard" sub="What needs your attention."><Link href="/cases" className="btn btn-primary">New case</Link></PageHead>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Stat label="Open cases" value={open.length} /><Stat label="Leads to review" value={pending.length} /><Stat label="Total leads" value={leads.data?.length ?? 0} />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <section><h2 className="mb-2 font-semibold">Upcoming tasks</h2>
          {!tasks.data?.length ? <Empty>No open tasks.</Empty> : <ul className="card space-y-2 text-sm">{tasks.data.map((t) => <li key={t.id} className="flex justify-between gap-2"><span>{t.title}</span><span className="text-slate-500">{t.due_date ?? "No date"}</span></li>)}</ul>}
        </section>
        <section><h2 className="mb-2 font-semibold">Recent cases</h2>
          {!open.length ? <Empty>No cases yet.</Empty> : <ul className="card space-y-2 text-sm">{open.slice(0, 6).map((c) => <li key={c.id} className="flex justify-between gap-2"><Link className="underline" href={`/cases/${c.id}`}>{c.title}</Link><span className="chip">{c.stage}</span></li>)}</ul>}
        </section>
        <section><h2 className="mb-2 font-semibold">New leads</h2>
          {!pending.length ? <Empty>No leads waiting.</Empty> : <ul className="card space-y-2 text-sm">{pending.slice(0, 6).map((l) => <li key={l.id} className="flex justify-between gap-2"><Link className="underline" href={`/intake/${l.id}`}>{l.full_name}</Link><span className="chip">{l.score ?? "unscored"}</span></li>)}</ul>}
        </section>
      </div>
    </>
  );
}
