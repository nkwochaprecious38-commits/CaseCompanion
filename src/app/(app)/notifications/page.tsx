import Link from "next/link";
import { markAllRead } from "../actions";
import { Submit } from "@/components/forms";
import { Empty, PageHead } from "@/components/ui";
import { requireUser } from "@/lib/supabase/server";

export const metadata = { title: "Notifications" };

export default async function Notifications() {
  const { supabase } = await requireUser();
  const { data } = await supabase.from("cc_notifications").select("*").order("created_at", { ascending: false }).limit(100);
  return (
    <>
      <PageHead title="Notifications"><form action={markAllRead}><Submit className="btn btn-ghost">Mark all read</Submit></form></PageHead>
      {!data?.length ? <Empty>No notifications.</Empty> : <ul className="space-y-2">{data.map((n) => (
        <li key={n.id} className={`card text-sm ${n.read ? "" : "border-brand"}`}><Link href={n.href || "#"} className="font-medium">{n.message}</Link><p className="text-xs text-slate-500">{n.created_at.slice(0, 10)}</p></li>))}</ul>}
    </>
  );
}
