import Link from "next/link";
import { addTask, toggleTask } from "../actions";
import { ActionForm, Submit } from "@/components/forms";
import { Empty, PageHead, Remove } from "@/components/ui";
import { requireUser } from "@/lib/supabase/server";

export const metadata = { title: "Tasks & deadlines" };

export default async function Tasks() {
  const { supabase } = await requireUser();
  const [{ data: tasks }, { data: cases }] = await Promise.all([
    supabase.from("cc_tasks").select("*").order("done").order("due_date", { nullsFirst: false }),
    supabase.from("cc_cases").select("id,title").order("title"),
  ]);
  const today = new Date().toISOString().slice(0, 10);
  return (
    <>
      <PageHead title="Tasks & deadlines" />
      <ActionForm action={addTask} className="card mb-6 grid gap-3 sm:grid-cols-4">
        <label className="label sm:col-span-2">Task<input className="input" name="title" required /></label>
        <label className="label">Due<input className="input" type="date" name="due_date" /></label>
        <label className="label">Case<select className="input" name="case_id"><option value="">None</option>{cases?.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}</select></label>
        <div><Submit>Add task</Submit></div>
      </ActionForm>
      {!tasks?.length ? <Empty>Nothing to do.</Empty> : <ul className="space-y-2">{tasks.map((t) => (
        <li key={t.id} className="card flex flex-wrap items-center gap-3 text-sm">
          <form action={toggleTask}><input type="hidden" name="id" value={t.id} /><input type="hidden" name="done" value={String(!t.done)} /><Submit className="btn btn-ghost !px-2 !py-1">{t.done ? "Reopen" : "Done"}</Submit></form>
          <span className={`flex-1 ${t.done ? "text-slate-400 line-through" : ""}`}>{t.title}</span>
          {t.case_id && <Link className="underline" href={`/cases/${t.case_id}`}>{cases?.find((c) => c.id === t.case_id)?.title}</Link>}
          <span className={!t.done && t.due_date && t.due_date < today ? "font-semibold text-red-700" : "text-slate-500"}>{t.due_date ?? "No date"}</span>
          <Remove table="cc_tasks" id={t.id} />
        </li>))}</ul>}
    </>
  );
}
