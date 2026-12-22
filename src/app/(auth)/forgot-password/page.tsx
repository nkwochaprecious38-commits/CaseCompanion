import Link from "next/link";
import { requestReset } from "@/app/auth-actions";
import { ActionForm, Submit } from "@/components/forms";

export const metadata = { title: "Reset password" };

export default function Forgot() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Reset your password</h1>
      <ActionForm action={requestReset}>
        <label className="label">Email<input className="input" name="email" type="email" required /></label>
        <Submit className="btn btn-primary w-full">Send reset link</Submit>
      </ActionForm>
      <p className="mt-4 text-sm"><Link href="/login" className="text-navy underline">Back to sign in</Link></p>
    </>
  );
}
