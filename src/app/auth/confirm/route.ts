import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { SITE_URL, safePath } from "@/lib/env";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const supabase = await createClient();
  const code = q.get("code"), token_hash = q.get("token_hash"), type = q.get("type") as EmailOtpType | null;
  const { error } = code
    ? await supabase.auth.exchangeCodeForSession(code)
    : token_hash && type
      ? await supabase.auth.verifyOtp({ token_hash, type })
      : { error: new Error("missing token") };
  return NextResponse.redirect(SITE_URL + (error ? "/login?link=invalid" : safePath(q.get("next"))));
}
