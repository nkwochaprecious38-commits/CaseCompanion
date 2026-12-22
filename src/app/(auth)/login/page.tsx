import Link from "next/link";
import { signIn } from "@/app/auth-actions";
import { ActionForm, Submit } from "@/components/forms";

export const metadata = { title: "Sign in" };

export default async function Login({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const q = await searchParams;
  return (
    <>
      <h1 className="mb-1 text-2xl font-bold">Sign in</h1>
      <p className="mb-6 text-sm text-slate-600">
        {q.signedout ? "You have been signed out." : q.link === "invalid" ? "That link has expired. Request a new one." : "Welcome back."}
      </p>
      <ActionForm action={signIn}>
        <input type="hidden" name="next" value={q.next ?? ""} />
        <label className="label">Email<input className="input" name="email" type="email" autoComplete="email" required /></label>
        <label className="label">Password<input className="input" name="password" type="password" autoComplete="current-password" required /></label>
        <Submit className="btn btn-primary w-full">Sign in</Submit>
      </ActionForm>
      <div className="mt-4 flex justify-between text-sm">
        <Link href="/forgot-password" className="text-navy underline">Forgot password?</Link>
        <Link href="/signup" className="text-navy underline">Get started</Link>
      </div>
    </>
  );
}
