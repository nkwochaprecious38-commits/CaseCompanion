import Link from "next/link";
import { notFound } from "next/navigation";
import * as act from "../../actions";
import { CaseFields } from "@/components/case-fields";
import { ActionForm, Submit } from "@/components/forms";
import { Empty, PageHead, Remove } from "@/components/ui";
import { Upload } from "@/components/upload";
import { DAMAGE_CATEGORIES, DRAFT_KINDS, money } from "@/lib/constants";
import { requireUser } from "@/lib/supabase/server";

export const maxDuration = 120;
const TABS = { overview: "Overview", documents: "Documents", chronology: "Chronology", damages: "Damages", drafts: "Demands & discovery", assistant: "Case assistant", activity: "Communications", deadlines: "Deadlines" };
type Tab = keyof typeof TABS;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

export default async function CasePage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ tab?: string }> }) {
  const { id } = await params;
  const t = (await searchParams).tab ?? "overview";
  const tab: Tab = t in TABS ? (t as Tab) : "overview";
  const { supabase, user } = await requireUser();
  const { data: c } = await supabase.from("cc_cases").select("*").eq("id", id).maybeSingle();
  if (!c) notFound();
  const rows = async (table: string, order: string, asc = false) =>
    ((await supabase.from(table).select("*").eq("case_id", id).order(order, { ascending: asc })).data ?? []) as Row[];
  const hidden = <input type="hidden" name="case_id" value={id} />;

  let body: React.ReactNode;
  if (tab === "overview") body = (
    <>
      <ActionForm action={act.updateCase} className="card grid gap-3 sm:grid-cols-2">
        <input type="hidden" name="id" value={id} /><CaseFields c={c} /><div className="sm:col-span-2"><Submit>Save changes</Submit></div>
      </ActionForm>
      <details className="mt-6 text-sm"><summary className="cursor-pointer text-red-700">Delete this case</summary>
        <form action={act.deleteCase} className="mt-2"><input type="hidden" name="id" value={id} /><Submit className="btn border border-red-300 text-red-700">Permanently delete case and its files</Submit></form>
      </details>
    </>
  );
  else if (tab === "documents") {
    const docs = await rows("cc_documents", "created_at");
    const urls = docs.length ? (await supabase.storage.from("cc-documents").createSignedUrls(docs.map((d) => d.path), 600)).data : [];
    body = (
      <div className="space-y-4">
        <Upload caseId={id} userId={user.id} />
        {!docs.length && <Empty>No documents yet. Upload records, reports or correspondence.</Empty>}
        {docs.map((d, i) => (
          <article key={d.id} className="card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <a className="font-semibold underline" href={urls?.[i]?.signedUrl ?? "#"} target="_blank" rel="noreferrer">{d.name}</a>
              <Remove table="cc_documents" id={d.id} />
            </div>
            {d.summary && <p className="mt-2 whitespace-pre-wrap text-sm">{d.summary}</p>}
            <ActionForm action={act.analyse} className="mt-3 space-y-2"><input type="hidden" name="id" value={d.id} /><Submit className="btn btn-ghost">{d.summary ? "Re-analyse" : "Analyse with AI"}</Submit></ActionForm>
          </article>))}
      </div>
    );
  } else if (tab === "chronology") {
    const events = await rows("cc_events", "event_date", true);
    body = (
      <div className="space-y-4">
        <ActionForm action={act.addEvent} className="card grid gap-3 sm:grid-cols-3">{hidden}
          <label className="label">Date<input className="input" type="date" name="event_date" required /></label>
          <label className="label">Provider<input className="input" name="provider" /></label>
          <label className="label">Event<input className="input" name="title" required /></label>
          <label className="label sm:col-span-3">Details<textarea className="input" name="details" rows={2} /></label>
          <div><Submit>Add event</Submit></div>
        </ActionForm>
        {!events.length ? <Empty>No events. Add them here or analyse a document.</Empty> :
          <ol className="space-y-3 border-l-2 border-brand pl-4">{events.map((e) => <li key={e.id} className="card">
            <p className="text-xs font-semibold text-brand">{e.event_date}{e.provider && ` · ${e.provider}`}</p><p className="font-semibold">{e.title}</p><p className="text-sm">{e.details}</p><Remove table="cc_events" id={e.id} />
          </li>)}</ol>}
      </div>
    );
  } else if (tab === "damages") {
    const items = await rows("cc_damages", "created_at", true);
    body = (
      <div className="space-y-4">
        <p className="card text-2xl font-bold text-navy">Total claimed: {money(items.reduce((n, d) => n + Number(d.amount_cents), 0))}</p>
        <ActionForm action={act.addDamage} className="card grid gap-3 sm:grid-cols-3">{hidden}
          <label className="label">Category<select className="input" name="category">{DAMAGE_CATEGORIES.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label className="label">Description<input className="input" name="description" /></label>
          <label className="label">Amount (USD)<input className="input" name="amount" inputMode="decimal" required /></label>
          <div><Submit>Add item</Submit></div>
        </ActionForm>
        {items.map((d) => <div key={d.id} className="card flex justify-between gap-3 text-sm"><span><b>{d.category}</b> {d.description}</span><span className="flex gap-3"><span className="tabular-nums">{money(Number(d.amount_cents))}</span><Remove table="cc_damages" id={d.id} /></span></div>)}
      </div>
    );
  } else if (tab === "drafts") {
    const drafts = await rows("cc_drafts", "created_at");
    body = (
      <div className="space-y-4">
        <ActionForm action={act.draft} className="card space-y-3">{hidden}
          <label className="label">Document<select className="input" name="kind">{Object.entries(DRAFT_KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <label className="label">Instructions, or paste the discovery requests to answer<textarea className="input" name="instructions" rows={5} /></label>
          <Submit>Generate draft</Submit>
        </ActionForm>
        {!drafts.length && <Empty>No drafts yet.</Empty>}
        {drafts.map((d) => <details key={d.id} className="card"><summary className="cursor-pointer font-semibold">{d.title} · {d.created_at.slice(0, 10)}</summary>
          <ActionForm action={act.saveDraft} className="mt-3 space-y-3"><input type="hidden" name="id" value={d.id} />
            <textarea className="input font-mono" name="body" rows={20} defaultValue={d.body} aria-label="Draft text" /><Submit>Save edits</Submit></ActionForm>
          <p className="mt-2 text-xs text-slate-500">AI draft. An attorney must review it before use.</p><Remove table="cc_drafts" id={d.id} />
        </details>)}
      </div>
    );
  } else if (tab === "assistant") {
    const messages = await rows("cc_messages", "created_at", true);
    body = (
      <div className="space-y-3">
        {!messages.length && <Empty>Ask about this case. Answers use its facts, chronology, damages, document summaries and communications.</Empty>}
        {messages.map((m) => <div key={m.id} className={`card whitespace-pre-wrap text-sm ${m.role === "user" ? "ml-8 bg-slate-50" : "mr-8"}`}>{m.content}</div>)}
        <ActionForm action={act.ask} className="card space-y-3">{hidden}<textarea className="input" name="question" rows={3} required aria-label="Question" /><Submit>Ask</Submit></ActionForm>
      </div>
    );
  } else if (tab === "activity") {
    const notes = await rows("cc_notes", "created_at");
    body = (
      <div className="space-y-4">
        <ActionForm action={act.addNote} className="card grid gap-3 sm:grid-cols-2">{hidden}
          <label className="label">Type<select className="input" name="channel"><option value="note">Note</option><option value="call">Call</option><option value="email">Email</option><option value="text">Text</option></select></label>
          <label className="label">Contact<input className="input" name="contact" /></label>
          <label className="label sm:col-span-2">Summary<textarea className="input" name="body" rows={3} required /></label>
          <div><Submit>Log</Submit></div>
        </ActionForm>
        {notes.map((n) => <div key={n.id} className="card text-sm"><p className="text-xs text-slate-500"><span className="chip">{n.channel}</span> {n.contact} · {n.created_at.slice(0, 10)}</p><p className="my-1 whitespace-pre-wrap">{n.body}</p><Remove table="cc_notes" id={n.id} /></div>)}
      </div>
    );
  } else {
    const tasks = await rows("cc_tasks", "due_date", true);
    body = (
      <div className="space-y-4">
        <ActionForm action={act.addDeadline} className="card grid gap-3 sm:grid-cols-5">{hidden}
          <label className="label sm:col-span-2">Deadline name<input className="input" name="label" defaultValue="Statute of limitations" required /></label>
          <label className="label">Starting from<input className="input" type="date" name="from" defaultValue={c.incident_date ?? ""} required /></label>
          <label className="label">Length<input className="input" type="number" name="count" min={1} required /></label>
          <label className="label">Unit<select className="input" name="unit"><option>years</option><option>months</option><option>days</option></select></label>
          <div><Submit>Calculate</Submit></div>
        </ActionForm>
        {tasks.map((x) => <div key={x.id} className="card flex justify-between text-sm"><span className={x.done ? "line-through" : ""}>{x.title}</span><span className="flex gap-3">{x.due_date ?? "No date"}<Remove table="cc_tasks" id={x.id} /></span></div>)}
      </div>
    );
  }

  return (
    <>
      <PageHead title={c.title} sub={`${c.client_name} · ${c.case_type}`}><span className="chip">{c.stage}</span></PageHead>
      <nav className="mb-6 flex gap-1 overflow-x-auto border-b border-slate-200" aria-label="Case sections">
        {Object.entries(TABS).map(([k, v]) => <Link key={k} href={`/cases/${id}?tab=${k}`} className={`whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium ${tab === k ? "border-brand text-navy" : "border-transparent text-slate-500"}`}>{v}</Link>)}
      </nav>
      {body}
    </>
  );
}
