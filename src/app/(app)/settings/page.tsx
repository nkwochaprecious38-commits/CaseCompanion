import { saveProfile } from "../actions";
import { updatePassword } from "@/app/auth-actions";
import { ActionForm, Submit } from "@/components/forms";
import { PageHead } from "@/components/ui";
import { requireUser } from "@/lib/supabase/server";

export const metadata = { title: "Settings" };

export default async function Settings() {
  const { supabase, user } = await requireUser();
  const { data: p } = await supabase.from("cc_profiles").select("*").eq("id", user.id).single();
  return (
    <>
      <PageHead title="Settings" sub={user.email} />
      <div className="grid max-w-4xl gap-6 lg:grid-cols-2">
        <ActionForm action={saveProfile} className="card space-y-3">
          <h2 className="font-semibold">Profile and firm</h2>
          <label className="label">Full name<input className="input" name="full_name" defaultValue={p?.full_name} required /></label>
          <label className="label">Firm name<input className="input" name="firm_name" defaultValue={p?.firm_name} /></label>
          <label className="label">Phone<input className="input" name="phone" defaultValue={p?.phone} /></label>
          <label className="flex gap-2 text-sm"><input type="checkbox" name="intake_enabled" defaultChecked={p?.intake_enabled} /> Accept submissions on my public intake form</label>
          <Submit>Save</Submit>
        </ActionForm>
        <ActionForm action={updatePassword} className="card h-fit space-y-3">
          <h2 className="font-semibold">Change password</h2>
          <label className="label">New password<input className="input" type="password" name="password" minLength={8} required /></label>
          <label className="label">Confirm<input className="input" type="password" name="confirm" minLength={8} required /></label>
          <Submit>Update password</Submit>
        </ActionForm>
      </div>
    </>
  );
}
