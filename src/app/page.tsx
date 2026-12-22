import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

// Interim entry page. The full marketing site replaces this after the reference audit.
export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-8 px-6 text-center">
      <Image src="/logo.png" alt="CaseCompanion" width={420} height={97} priority />
      <p className="max-w-xl text-lg text-slate-600">Intake, medical chronologies, demand drafting and case tracking for plaintiff law firms.</p>
      <div className="flex gap-3">
        {user ? <Link className="btn btn-primary" href="/dashboard">Open dashboard</Link> : <>
          <Link className="btn btn-primary" href="/signup">Get started</Link>
          <Link className="btn btn-ghost" href="/login">Sign in</Link>
        </>}
      </div>
    </main>
  );
}
