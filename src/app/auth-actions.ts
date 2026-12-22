"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { SITE_URL, safePath } from "@/lib/env";

export type FormState = { error?: string; message?: string };
const email = z.string().trim().email("Enter a valid email address.");
const password = z.string().min(8, "Use at least 8 characters.");
const first = (e: z.ZodError) => e.issues[0].message;

export async function signIn(_: FormState, fd: FormData): Promise<FormState> {
  const p = z.object({ email, password: z.string().min(1, "Enter your password.") }).safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: first(p.error) };
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(p.data);
  if (error) return { error: error.message };
  redirect(safePath(fd.get("next")));
}

export async function signUp(_: FormState, fd: FormData): Promise<FormState> {
  const p = z.object({
    email, password,
    full_name: z.string().trim().min(1, "Enter your name.").max(120),
    firm_name: z.string().trim().max(160),
  }).safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: first(p.error) };
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: p.data.email, password: p.data.password,
    options: { data: { full_name: p.data.full_name, firm_name: p.data.firm_name }, emailRedirectTo: `${SITE_URL}/auth/confirm` },
  });
  if (error) return { error: error.message };
  if (!data.session) return { message: "Check your email to confirm your account, then sign in." };
  redirect("/dashboard");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut({ scope: "local" });
  redirect("/login?signedout=1");
}

export async function requestReset(_: FormState, fd: FormData): Promise<FormState> {
  const p = email.safeParse(fd.get("email"));
  if (!p.success) return { error: first(p.error) };
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(p.data, { redirectTo: `${SITE_URL}/auth/confirm?next=/reset-password` });
  if (error) return { error: error.message };
  return { message: "If an account exists for that address, a reset link is on its way." };
}

export async function updatePassword(_: FormState, fd: FormData): Promise<FormState> {
  const p = password.safeParse(fd.get("password"));
  if (!p.success) return { error: first(p.error) };
  if (fd.get("password") !== fd.get("confirm")) return { error: "Passwords do not match." };
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password: p.data });
  if (error) return { error: error.message };
  return { message: "Password updated." };
}
