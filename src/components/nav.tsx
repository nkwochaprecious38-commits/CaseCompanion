"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [["/dashboard", "Dashboard"], ["/intake", "Intake"], ["/cases", "Cases"], ["/tasks", "Tasks & deadlines"], ["/analytics", "Analytics"],
  ["/notifications", "Notifications"], ["/billing", "Billing & usage"], ["/settings", "Settings"]];

export function Nav({ unread }: { unread: number }) {
  const path = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col" aria-label="Application">
      {LINKS.map(([href, label]) => (
        <Link key={href} href={href} className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium ${path.startsWith(href) ? "bg-navy text-white" : "text-slate-700 hover:bg-slate-100"}`}>
          {label}{href === "/notifications" && unread > 0 && <span className="ml-2 rounded-full bg-brand px-1.5 text-xs text-white">{unread}</span>}
        </Link>
      ))}
    </nav>
  );
}
