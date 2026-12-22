import Link from "next/link";
import { updatePassword } from "@/app/auth-actions";
import { ActionForm, Submit } from "@/components/forms";

export const metadata = { title: "Choose a new password" };

export default function Reset() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Choose a new password</h1>
      <ActionForm action={updatePassword}>
        <label className="label">New password<input className="input" name="password" type="password" minLength={8} required /></label>
        <label className="label">Confirm password<input className="input" name="confirm" type="password" minLength={8} required /></label>
        <Submit className="btn btn-primary w-full">Update password</Submit>
      </ActionForm>
      <p className="mt-4 text-sm"><Link href="/dashboard" className="text-navy underline">Go to dashboard</Link></p>
    </>
  );
}
