export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** Only same-site relative paths, to avoid open redirects. */
export const safePath = (p: unknown, fallback = "/dashboard") =>
  typeof p === "string" && /^\/(?![/\\])/.test(p) ? p : fallback;
