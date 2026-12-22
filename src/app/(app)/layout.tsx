import Image from "next/image";
import Link from "next/link";
import { signOut } from "@/app/auth-actions";
import { Submit } from "@/components/forms";
import { Nav } from "@/components/nav";
import { requireUser } from "@/lib/supabase/server";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { supabase, user } = await requireUser();
  const profile = await supabase.from("cc_profiles").select("id").eq("id", user.id).maybeSingle();
  if (!profile.error && !profile.data) {
    await supabase.from("cc_profiles").insert({ id: user.id, full_name: user.user_metadata.full_name ?? "", firm_name: user.user_metadata.firm_name ?? "" });
  }
  const { count } = await supabase.from("cc_notifications").select("id", { count: "exact", head: true }).eq("read", false);
  return (
    <div className="min-h-screen md:flex">
      <aside className="border-b border-slate-200 bg-white p-4 md:flex md:w-60 md:shrink-0 md:flex-col md:border-b-0 md:border-r">
        <div className="mb-4 flex items-center justify-between">
          <Link href="/dashboard"><Image src="/logo.png" alt="CaseCompanion" width={180} height={41} priority /></Link>
        </div>
        <Nav unread={count ?? 0} />
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 md:mt-auto md:block">
          <p className="truncate text-xs text-slate-500 md:mb-2">{user.email}</p>
          <form action={signOut}><Submit className="btn btn-ghost md:w-full">Sign out</Submit></form>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8">
        {profile.error ? (
          <div role="alert" className="card border-amber-300 bg-amber-50">
            <h1 className="font-bold">Database setup needed</h1>
            <p className="mt-1 text-sm">Run <code>supabase/migrations/0001_casecompanion.sql</code> in the Supabase SQL editor, then reload this page.</p>
          </div>
        ) : children}
      </main>
    </div>
  );
}
