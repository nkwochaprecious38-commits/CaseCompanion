import type { MetadataRoute } from "next";
import { FOOTER, MENUS } from "@/content/nav";
import { GUIDES } from "@/content/pages";
import { SITE_URL } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const all = ["/", "/terms", "/privacy-policy", "/subprocessors", ...GUIDES.map((g) => `/guides/${g.slug}`),
    ...[...MENUS.flatMap((m) => m.groups), ...FOOTER].flatMap((g) => g.items.map((i) => i.href))];
  return [...new Set(all)].filter((h) => h !== "/signup").map((h) => ({ url: SITE_URL + h }));
}
