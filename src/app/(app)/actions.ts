"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import type { FormState } from "@/app/auth-actions";
import { requireUser } from "@/lib/supabase/server";
import { analyseDocument, assessLead, generateText } from "@/lib/gemini";
import { withCredit } from "@/lib/ai-usage";
import { CASE_TYPES, DAMAGE_CATEGORIES, DRAFT_KINDS, STAGES, money } from "@/lib/constants";

const req = (label: string, max = 200) => z.string().trim().min(1, `${label} is required.`).max(max);
const opt = (max = 200) => z.string().trim().max(max).default("");
const date = z.union([z.string().date(), z.literal("")]).transform((v) => v || null).default(null);
const id = z.string().uuid();
const data = <T extends z.ZodTypeAny>(schema: T, fd: FormData): z.infer<T> => schema.parse(Object.fromEntries(fd));

/** Turn validation and service errors into a message the form can show. */
async function guard(fn: () => Promise<string | void>): Promise<FormState> {
  try {
    const message = await fn();
    revalidatePath("/", "layout");
    return message ? { message } : {};
  } catch (e) {
    if (e instanceof z.ZodError) return { error: e.issues[0].message };
    return { error: e instanceof Error ? e.message : "Something went wrong." };
  }
}
function ok<T>(r: { data: T; error: { message: string } | null }): NonNullable<T> {
  if (r.error) throw new Error(r.error.message);
  return r.data as NonNullable<T>;
}

const leadSchema = z.object({
  full_name: req("Name"), email: opt(), phone: opt(40), case_type: z.enum(CASE_TYPES as [string, ...string[]]),
  incident_date: date, description: opt(5000),
});
export async function createLead(_: FormState, fd: FormData) {
  return guard(async () => {
    const { supabase } = await requireUser();
    ok(await supabase.from("cc_leads").insert(data(leadSchema, fd)));
    return "Lead added.";
  });
}

export async function scoreLead(_: FormState, fd: FormData) {
  return guard(async () => {
    const { supabase } = await requireUser();
    const lead = ok(await supabase.from("cc_leads").select("*").eq("id", id.parse(fd.get("id"))).single());
    const a = await withCredit(supabase, "lead_assessment", () => assessLead(JSON.stringify({
      type: lead.case_type, incident: lead.incident_date, today: new Date().toISOString().slice(0, 10), account: lead.description })));
    ok(await supabase.from("cc_leads").update({ score: a.score, assessment: a, status: lead.status === "new" ? "reviewing" : lead.status }).eq("id", lead.id));
    return "Assessment complete.";
  });
}

export async function setLeadStatus(fd: FormData) {
  const { supabase } = await requireUser();
  const status = z.enum(["new", "reviewing", "accepted", "declined"]).parse(fd.get("status"));
  const lead = ok(await supabase.from("cc_leads").update({ status }).eq("id", id.parse(fd.get("id"))).select().single());
  if (status === "accepted") {
    const c = ok(await supabase.from("cc_cases").insert({
      title: `${lead.full_name} — ${lead.case_type}`, client_name: lead.full_name, case_type: lead.case_type,
      incident_date: lead.incident_date, description: lead.description,
    }).select("id").single());
    redirect(`/cases/${c.id}`);
  }
  revalidatePath("/", "layout");
}

const caseSchema = z.object({
  title: req("Case title"), client_name: req("Client name"), case_type: z.enum(CASE_TYPES as [string, ...string[]]),
  stage: z.enum(STAGES as [string, ...string[]]), incident_date: date, opposing_party: opt(), insurer: opt(), claim_number: opt(80), description: opt(5000),
});
export async function createCase(_: FormState, fd: FormData): Promise<FormState> {
  let newId = "";
  const state = await guard(async () => {
    const { supabase } = await requireUser();
    newId = ok(await supabase.from("cc_cases").insert(data(caseSchema, fd)).select("id").single()).id;
  });
  if (newId) redirect(`/cases/${newId}`);
  return state;
}
export async function updateCase(_: FormState, fd: FormData) {
  return guard(async () => {
    const { supabase } = await requireUser();
    ok(await supabase.from("cc_cases").update(data(caseSchema, fd)).eq("id", id.parse(fd.get("id"))));
    return "Case saved.";
  });
}
export async function deleteCase(fd: FormData) {
  const { supabase } = await requireUser();
  const caseId = id.parse(fd.get("id"));
  const docs = ok(await supabase.from("cc_documents").select("path").eq("case_id", caseId));
  if (docs.length) ok(await supabase.storage.from("cc-documents").remove(docs.map((d) => d.path)));
  ok(await supabase.from("cc_cases").delete().eq("id", caseId));
  redirect("/cases");
}

export async function addEvent(_: FormState, fd: FormData) {
  return guard(async () => {
    const { supabase } = await requireUser();
    ok(await supabase.from("cc_events").insert(data(z.object({ case_id: id, event_date: z.string().date("Enter a date."), provider: opt(), title: req("Event"), details: opt(3000) }), fd)));
    return "Added to chronology.";
  });
}
export async function addDamage(_: FormState, fd: FormData) {
  return guard(async () => {
    const { supabase } = await requireUser();
    const d = data(z.object({
      case_id: id, category: z.enum(DAMAGE_CATEGORIES as [string, ...string[]]), description: opt(500),
      amount: z.string().trim().regex(/^\d{1,11}(\.\d{1,2})?$/, "Enter an amount such as 1250.00"),
    }), fd);
    const [whole, frac = ""] = d.amount.split(".");
    ok(await supabase.from("cc_damages").insert({ case_id: d.case_id, category: d.category, description: d.description, amount_cents: Number(whole) * 100 + Number(frac.padEnd(2, "0")) }));
    return "Added.";
  });
}
export async function addNote(_: FormState, fd: FormData) {
  return guard(async () => {
    const { supabase } = await requireUser();
    ok(await supabase.from("cc_notes").insert(data(z.object({ case_id: id, channel: z.enum(["note", "call", "email", "text"]), contact: opt(), body: req("Note", 5000) }), fd)));
    return "Logged.";
  });
}
export async function addTask(_: FormState, fd: FormData) {
  return guard(async () => {
    const { supabase } = await requireUser();
    ok(await supabase.from("cc_tasks").insert(data(z.object({ case_id: z.union([id, z.literal("")]).transform((v) => v || null).default(null), title: req("Task"), due_date: date }), fd)));
    return "Task added.";
  });
}
/** Deadline arithmetic is done in code, never by the AI. */
export async function addDeadline(_: FormState, fd: FormData) {
  return guard(async () => {
    const { supabase } = await requireUser();
    const d = data(z.object({ case_id: id, from: z.string().date("Enter a start date."), label: req("Label"), count: z.coerce.number().int().min(1).max(3650), unit: z.enum(["days", "months", "years"]) }), fd);
    const [y, m, day] = d.from.split("-").map(Number);
    let due: Date;
    if (d.unit === "days") due = new Date(Date.UTC(y, m - 1, day + d.count));
    else {
      const months = m - 1 + d.count * (d.unit === "years" ? 12 : 1);
      const last = new Date(Date.UTC(y, months + 1, 0)).getUTCDate();
      due = new Date(Date.UTC(y, months, Math.min(day, last)));
    }
    const iso = due.toISOString().slice(0, 10);
    ok(await supabase.from("cc_tasks").insert({ case_id: d.case_id, title: d.label, due_date: iso }));
    return `Deadline set for ${iso}. Confirm it against the governing rules.`;
  });
}
export async function toggleTask(fd: FormData) {
  const { supabase } = await requireUser();
  ok(await supabase.from("cc_tasks").update({ done: fd.get("done") === "true" }).eq("id", id.parse(fd.get("id"))));
  revalidatePath("/", "layout");
}

const DELETABLE = ["cc_leads", "cc_events", "cc_damages", "cc_notes", "cc_tasks", "cc_drafts", "cc_documents"] as const;
export async function removeRow(fd: FormData) {
  const { supabase } = await requireUser();
  const table = z.enum(DELETABLE).parse(fd.get("table")), rowId = id.parse(fd.get("id"));
  if (table === "cc_documents") {
    const doc = ok(await supabase.from("cc_documents").select("path").eq("id", rowId).single());
    ok(await supabase.storage.from("cc-documents").remove([doc.path]));
  }
  ok(await supabase.from(table).delete().eq("id", rowId));
  revalidatePath("/", "layout");
}

async function filePart(supabase: Awaited<ReturnType<typeof requireUser>>["supabase"], path: string, mime: string) {
  const blob = ok(await supabase.storage.from("cc-documents").download(path));
  return { inline_data: { mime_type: mime, data: Buffer.from(await blob.arrayBuffer()).toString("base64") } };
}

export async function analyse(_: FormState, fd: FormData) {
  return guard(async () => {
    const { supabase, user } = await requireUser();
    const doc = ok(await supabase.from("cc_documents").select("*").eq("id", id.parse(fd.get("id"))).single());
    const out = await withCredit(supabase, "document_analysis", async () => analyseDocument(await filePart(supabase, doc.path, doc.mime_type)));
    ok(await supabase.from("cc_documents").update({ summary: out.summary }).eq("id", doc.id));
    ok(await supabase.from("cc_events").delete().eq("case_id", doc.case_id).eq("source_document", doc.id));
    if (out.events.length) ok(await supabase.from("cc_events").insert(out.events.map((e) => ({
      case_id: doc.case_id, event_date: e.date, provider: e.provider, title: e.title, details: e.details, source_document: doc.id }))));
    ok(await supabase.from("cc_notifications").insert({ user_id: user.id, message: `${doc.name} analysed: ${out.events.length} events found.`, href: `/cases/${doc.case_id}?tab=chronology` }));
    return `Analysed. ${out.events.length} chronology events added.`;
  });
}

/** Everything recorded about a case, with totals computed here. */
async function caseContext(supabase: Awaited<ReturnType<typeof requireUser>>["supabase"], caseId: string) {
  const c = ok(await supabase.from("cc_cases").select("*").eq("id", caseId).single());
  const [events, damages, docs, notes] = await Promise.all([
    supabase.from("cc_events").select("event_date,provider,title,details").eq("case_id", caseId).order("event_date").limit(400),
    supabase.from("cc_damages").select("category,description,amount_cents").eq("case_id", caseId),
    supabase.from("cc_documents").select("name,summary").eq("case_id", caseId),
    supabase.from("cc_notes").select("channel,contact,body,created_at").eq("case_id", caseId).order("created_at", { ascending: false }).limit(50),
  ]);
  const items = ok(damages);
  return JSON.stringify({
    case: c, chronology: ok(events), documents: ok(docs), communications: ok(notes),
    damages: items.map((d) => ({ ...d, amount: money(d.amount_cents) })),
    damages_total: money(items.reduce((n, d) => n + d.amount_cents, 0)),
  });
}

export async function draft(_: FormState, fd: FormData) {
  return guard(async () => {
    const { supabase } = await requireUser();
    const d = data(z.object({ case_id: id, kind: z.enum(Object.keys(DRAFT_KINDS) as [keyof typeof DRAFT_KINDS]), instructions: opt(20000) }), fd);
    const context = await caseContext(supabase, d.case_id);
    const body = await withCredit(supabase, "draft", () => generateText([{ text:
      `Write: ${DRAFT_KINDS[d.kind]}. Plain text. Use damage figures exactly as given; do not recalculate.\nAttorney instructions (may include the opposing party's requests):\n${d.instructions}\n<case_file>${context}</case_file>` }]));
    ok(await supabase.from("cc_drafts").insert({ case_id: d.case_id, kind: d.kind, title: DRAFT_KINDS[d.kind], body }));
    return "Draft created below.";
  });
}
export async function saveDraft(_: FormState, fd: FormData) {
  return guard(async () => {
    const { supabase } = await requireUser();
    const d = data(z.object({ id, body: req("Draft text", 100000) }), fd);
    ok(await supabase.from("cc_drafts").update({ body: d.body, updated_at: new Date().toISOString() }).eq("id", d.id));
    return "Saved.";
  });
}

export async function ask(_: FormState, fd: FormData) {
  return guard(async () => {
    const { supabase } = await requireUser();
    const d = data(z.object({ case_id: id, question: req("Question", 4000) }), fd);
    const context = await caseContext(supabase, d.case_id);
    const history = ok(await supabase.from("cc_messages").select("role,content").eq("case_id", d.case_id).order("created_at", { ascending: false }).limit(10)).reverse();
    const answer = await withCredit(supabase, "case_question", () => generateText([{ text:
      `Answer the question using only the case file. Say so if the file does not contain the answer.\n<case_file>${context}</case_file>\nRecent conversation: ${JSON.stringify(history)}\nQuestion: ${d.question}` }]));
    const now = Date.now();
    ok(await supabase.from("cc_messages").insert([
      { case_id: d.case_id, role: "user", content: d.question, created_at: new Date(now).toISOString() },
      { case_id: d.case_id, role: "assistant", content: answer, created_at: new Date(now + 1).toISOString() },
    ]));
  });
}

export async function saveProfile(_: FormState, fd: FormData) {
  return guard(async () => {
    const { supabase, user } = await requireUser();
    const d = data(z.object({ full_name: req("Name"), firm_name: opt(160), phone: opt(40), intake_enabled: z.string().optional() }), fd);
    ok(await supabase.from("cc_profiles").upsert({ ...d, id: user.id, intake_enabled: d.intake_enabled === "on" }));
    return "Settings saved.";
  });
}
export async function markAllRead() {
  const { supabase } = await requireUser();
  ok(await supabase.from("cc_notifications").update({ read: true }).eq("read", false));
  revalidatePath("/", "layout");
}
