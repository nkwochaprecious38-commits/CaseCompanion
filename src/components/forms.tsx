"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { FormState } from "@/app/auth-actions";

export function Submit({ children, className = "btn btn-primary" }: { children: React.ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return <button className={className} disabled={pending} aria-busy={pending}>{pending ? "Working…" : children}</button>;
}

/** A form bound to a server action that reports errors and success messages. */
export function ActionForm({ action, children, className = "space-y-4" }: {
  action: (s: FormState, fd: FormData) => Promise<FormState>; children: React.ReactNode; className?: string;
}) {
  const [state, run] = useActionState(action, {});
  return (
    <form action={run} className={className}>
      {children}
      {state.error && <p role="alert" className="col-span-full rounded-lg bg-red-50 p-3 text-sm text-red-700">{state.error}</p>}
      {state.message && <p role="status" className="col-span-full rounded-lg bg-teal-50 p-3 text-sm text-teal-800">{state.message}</p>}
    </form>
  );
}
