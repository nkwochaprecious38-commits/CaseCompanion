import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { aiConfigured } from "@/lib/gemini";
import { adminClient } from "@/lib/supabase/admin";

/** Spend one AI credit, run the task, and refund it if the task fails. */
export async function withCredit<T>(db: SupabaseClient, kind: string, task: () => Promise<T>): Promise<T> {
  if (!aiConfigured()) throw new Error("AI is not configured. Add GEMINI_API_KEY to the server environment.");
  const { data, error } = await db.rpc("cc_consume_credit", { p_kind: kind });
  if (error) throw new Error("Could not check your usage allowance.");
  if (!data.ok) throw new Error(`You have used all ${data.limit} AI actions on your plan. Upgrade on the Billing page.`);
  try { return await task(); }
  catch (e) { await adminClient()?.from("cc_usage_events").delete().eq("id", data.id); throw e; }
}
