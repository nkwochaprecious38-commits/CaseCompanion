import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/env";

const PROTECTED = ["/dashboard", "/intake", "/cases", "/tasks", "/analytics", "/notifications", "/settings", "/billing", "/reset-password"];
const GUEST_ONLY = ["/login", "/signup"];

export async function proxy(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  const path = req.nextUrl.pathname;
  const under = (list: string[]) => list.some((p) => path === p || path.startsWith(p + "/"));
  const go = (to: string) => {
    const r = NextResponse.redirect(new URL(to, req.url));
    res.cookies.getAll().forEach((c) => r.cookies.set(c));
    return r;
  };
  if (!user && under(PROTECTED)) return go(`/login?next=${encodeURIComponent(path)}`);
  if (user && under(GUEST_ONLY)) return go("/dashboard");
  return res;
}

export const config = { matcher: ["/((?!_next/static|_next/image|api/|intake-form|sitemap.xml|robots.txt|.*\\.(?:png|svg|jpg|ico)$).*)"] };
