import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ActionForm, Submit } from "@/components/forms";
import type { FormState } from "@/app/auth-actions";
import { CASE_TYPES } from "@/lib/constants";

export const metadata = { title: "Request a case review", robots: { index: false } };

export default async function PublicIntake({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: firm } = await supabase.rpc("cc_intake_firm", { p_slug: slug });
  if (!firm) notFound();

  async function submit(_: FormState, fd: FormData): Promise<FormState> {
    "use server";
    if (fd.get("website")) return { message: "Thank you." }; // honeypot
    const s = (k: string) => String(fd.get(k) ?? "").trim();
    const db = await createClient();
    const { data, error } = await db.rpc("cc_submit_intake", {
      p_slug: slug, p_name: s("name"), p_email: s("email"), p_phone: s("phone"),
      p_case_type: s("case_type"), p_incident: s("incident") || null, p_description: s("description"),
    });
    return error || !data ? { error: "We could not send your details. Please try again later or call the office." }
      : { message: "Thank you. The firm has received your details and will be in touch." };
  }

  return (
    <main className="mx-auto max-w-lg px-4 py-10">
      <h1 className="text-2xl font-bold">Tell {firm} what happened</h1>
      <p className="mb-6 mt-2 text-sm text-slate-600">Submitting this form does not create an attorney–client relationship.</p>
      <ActionForm action={submit} className="card space-y-4">
        <label className="label">Your name<input className="input" name="name" required maxLength={120} /></label>
        <label className="label">Email<input className="input" name="email" type="email" required /></label>
        <label className="label">Phone<input className="input" name="phone" /></label>
        <label className="label">Type of matter<select className="input" name="case_type">{CASE_TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
        <label className="label">Date of incident<input className="input" name="incident" type="date" /></label>
        <label className="label">What happened?<textarea className="input" name="description" rows={5} required maxLength={5000} /></label>
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <Submit className="btn btn-primary w-full">Send</Submit>
      </ActionForm>
    </main>
  );
}
