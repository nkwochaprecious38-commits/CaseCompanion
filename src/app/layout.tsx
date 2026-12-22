import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "CaseCompanion", template: "%s · CaseCompanion" },
  description: "AI case management for plaintiff law firms: intake, chronologies, demands and discovery in one workspace.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
