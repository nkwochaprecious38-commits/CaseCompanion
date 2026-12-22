import { notFound } from "next/navigation";
import { scoreLead, setLeadStatus } from "../../actions";
import { ActionForm, Submit } from "@/components/forms";
import { PageHead, Remove } from "@/components/ui";
import { requireUser } from "@/lib/supabase/server";

export const maxDuration = 120;

export default async function Lead({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireUser();
  const { data: l } = await supabase.from("cc_leads").select("*").eq("id", (await params).id).maybeSingle();
  if (!l) notFound();
  const a = l.assessment as null | { summary: string; strengths: string[]; risks: string[]; questions: string[] };
  return (
    <>
      <PageHead title={l.full_name} sub={`${l.case_type} · ${l.email} ${l.phone}`}>
        <div className="flex gap-2">
          {[["accepted", "Accept and open case", "btn btn-brand"], ["declined", "Decline", "btn btn-ghost"]].map(([status, label, cls]) => l.status !== "accepted" && (
            <form key={status} action={setLeadStatus}><input type="hidden" name="id" value={l.id} /><input type="hidden" name="status" value={status} /><Submit className={cls}>{label}</Submit></form>
          ))}
        </div>
      </PageHead>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card"><h2 className="mb-2 font-semibold">Account of the incident <span className="chip">{l.status}</span></h2>
          <p className="text-sm text-slate-500">Incident date: {l.incident_date ?? "not given"}</p>
          <p className="mt-2 whitespace-pre-wrap text-sm">{l.description || "No description."}</p>
          <div className="mt-4"><Remove table="cc_leads" id={l.id} /></div>
        </section>
        <section className="card"><h2 className="mb-2 font-semibold">AI assessment</h2>
          {a ? <div className="space-y-3 text-sm"><p className="text-3xl font-bold text-navy">{l.score}<span className="text-base text-slate-500">/100</span></p><p>{a.summary}</p>
            {([["Strengths", a.strengths], ["Risks", a.risks], ["Questions to ask", a.questions]] as const).map(([h, items]) => <div key={h}><h3 className="font-semibold">{h}</h3><ul className="list-disc pl-5">{items.map((s) => <li key={s}>{s}</li>)}</ul></div>)}
          </div> : <p className="text-sm text-slate-500">Not yet assessed.</p>}
          <ActionForm action={scoreLead} className="mt-4 space-y-3"><input type="hidden" name="id" value={l.id} /><Submit>{a ? "Re-assess" : "Assess with AI"}</Submit></ActionForm>
        </section>
      </div>
    </>
  );
}
