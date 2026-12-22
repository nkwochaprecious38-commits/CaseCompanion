import Link from "next/link";
import { signUp } from "@/app/auth-actions";
import { ActionForm, Submit } from "@/components/forms";

export const metadata = { title: "Get started" };

export default function Signup() {
  return (
    <>
      <h1 className="mb-1 text-2xl font-bold">Get started</h1>
      <p className="mb-6 text-sm text-slate-600">Create your account. Includes 10 free AI actions.</p>
      <ActionForm action={signUp}>
        <label className="label">Full name<input className="input" name="full_name" autoComplete="name" required /></label>
        <label className="label">Firm name<input className="input" name="firm_name" autoComplete="organization" /></label>
        <label className="label">Work email<input className="input" name="email" type="email" autoComplete="email" required /></label>
        <label className="label">Password<input className="input" name="password" type="password" autoComplete="new-password" minLength={8} required /></label>
        <Submit className="btn btn-primary w-full">Create account</Submit>
      </ActionForm>
      <p className="mt-4 text-sm">Already registered? <Link href="/login" className="text-navy underline">Sign in</Link></p>
    </>
  );
}
