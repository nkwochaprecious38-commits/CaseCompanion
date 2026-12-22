import Link from "next/link";
import { createCase } from "../actions";
import { CaseFields } from "@/components/case-fields";
import { ActionForm, Submit } from "@/components/forms";
import { Empty, PageHead } from "@/components/ui";
import { STAGES } from "@/lib/constants";
import { requireUser } from "@/lib/supabase/server";

export const metadata = { title: "Cases" };

export default async function Cases({ searchParams }: { searchParams: Promise<{ q?: string; stage?: string }> }) {
  const { q = "", stage = "" } = await searchParams;
  const { supabase } = await requireUser();
  let query = supabase.from("cc_cases").select("*").order("created_at", { ascending: false });
  if (q) query = query.ilike("title", `%${q.replace(/[%_\\]/g, "\\$&")}%`);
  if (STAGES.includes(stage)) query = query.eq("stage", stage);
  const { data: cases } = await query;
  return (
    <>
      <PageHead title="Cases">
        <form className="flex gap-2"><input className="input" name="q" defaultValue={q} placeholder="Search titles" aria-label="Search" />
          <select className="input capitalize" name="stage" defaultValue={stage} aria-label="Stage"><option value="">All stages</option>{STAGES.map((s) => <option key={s} value={s}>{s}</option>)}</select>
          <button className="btn btn-ghost">Filter</button></form>
      </PageHead>
      <details className="card mb-6"><summary className="cursor-pointer font-semibold">Open a new case</summary>
        <ActionForm action={createCase} className="mt-4 grid gap-3 sm:grid-cols-2"><CaseFields /><div className="sm:col-span-2"><Submit>Create case</Submit></div></ActionForm>
      </details>
      {!cases?.length ? <Empty>No cases found.</Empty> : <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{cases.map((c) => (
        <Link key={c.id} href={`/cases/${c.id}`} className="card hover:border-brand">
          <p className="font-semibold text-navy">{c.title}</p><p className="text-sm text-slate-600">{c.client_name} · {c.case_type}</p><p className="mt-2"><span className="chip">{c.stage}</span></p>
        </Link>))}</div>}
    </>
  );
}
