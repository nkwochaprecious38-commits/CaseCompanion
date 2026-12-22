import Link from "next/link";
import { createLead } from "../actions";
import { ActionForm, Submit } from "@/components/forms";
import { Empty, PageHead } from "@/components/ui";
import { CASE_TYPES } from "@/lib/constants";
import { SITE_URL } from "@/lib/env";
import { requireUser } from "@/lib/supabase/server";

export const metadata = { title: "Intake" };

export default async function Intake() {
  const { supabase, user } = await requireUser();
  const [{ data: leads }, { data: profile }] = await Promise.all([
    supabase.from("cc_leads").select("*").order("created_at", { ascending: false }),
    supabase.from("cc_profiles").select("intake_slug,intake_enabled").eq("id", user.id).single(),
  ]);
  return (
    <>
      <PageHead title="Intake" sub="Capture, score and accept prospective clients." />
      <p className="card mb-6 text-sm">
        {profile?.intake_enabled
          ? <>Your public intake form: <a className="break-all font-medium underline" href={`/intake-form/${profile.intake_slug}`}>{`${SITE_URL}/intake-form/${profile.intake_slug}`}</a></>
          : <>Turn on your public web intake form in <Link className="underline" href="/settings">Settings</Link>.</>}
      </p>
      <details className="card mb-6"><summary className="cursor-pointer font-semibold">Add a lead</summary>
        <ActionForm action={createLead} className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="label">Name<input className="input" name="full_name" required /></label>
          <label className="label">Case type<select className="input" name="case_type">{CASE_TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
          <label className="label">Email<input className="input" name="email" type="email" /></label>
          <label className="label">Phone<input className="input" name="phone" /></label>
          <label className="label">Incident date<input className="input" name="incident_date" type="date" /></label>
          <label className="label sm:col-span-2">What happened<textarea className="input" name="description" rows={4} /></label>
          <div className="sm:col-span-2"><Submit>Add lead</Submit></div>
        </ActionForm>
      </details>
      {!leads?.length ? <Empty>No leads yet.</Empty> : (
        <div className="card overflow-x-auto !p-0"><table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Name", "Type", "Source", "Score", "Status"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
          <tbody>{leads.map((l) => <tr key={l.id} className="border-t border-slate-100">
            <td className="p-3"><Link className="font-medium underline" href={`/intake/${l.id}`}>{l.full_name}</Link></td>
            <td className="p-3">{l.case_type}</td><td className="p-3 capitalize">{l.source}</td><td className="p-3">{l.score ?? "—"}</td><td className="p-3"><span className="chip">{l.status}</span></td>
          </tr>)}</tbody>
        </table></div>
      )}
    </>
  );
}
