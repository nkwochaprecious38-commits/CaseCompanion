export type NavItem = { label: string; href: string; hint?: string };
export type NavGroup = { title: string; items: NavItem[] };
const u = (slug: string) => `/use-cases/${slug}`;
export const PRACTICE: NavItem[] = [
  { label: "Personal Injury", href: "/practice-area/personal-injury" },
  { label: "Labor and Employment", href: "/practice-area/labor-and-employment" },
  { label: "Workers' Compensation", href: "/practice-area/workers-compensation" },
  { label: "Social Security & Disability", href: "/practice-area/ssd" },
  { label: "Medical Malpractice", href: "/practice-area/medical-malpractice" },
];
export const MENUS: { label: string; groups: NavGroup[] }[] = [
  { label: "Practice Areas", groups: [{ title: "Practice areas", items: PRACTICE }] },
  { label: "Solutions", groups: [
    { title: "CaseCompanion", items: [{ label: "Platform", href: "/platform" }, { label: "Analyst", href: u("analyst") }, { label: "Agents", href: u("ai-agents-for-plaintiff-law") },
      { label: "Auditor", href: u("ai-auditor-for-plaintiff-law") }, { label: "Research", href: u("case-research") }, { label: "Atlas", href: u("atlas") }, { label: "Integrations", href: "/integrations" }] },
    { title: "Intake", items: [{ label: "Case Intake & Evaluation", href: u("case-intake-and-evaluation"), hint: "Score every enquiry" }] },
    { title: "Pre-litigation", items: [{ label: "Medical Overviews", href: u("medical-overview"), hint: "Records into timelines" }, { label: "Drafting", href: u("drafting"), hint: "Drafts from your file" },
      { label: "Demand Letters", href: u("demand-letters"), hint: "Grounded in the damages" }, { label: "Case Communications", href: u("communications-agent"), hint: "Every contact on record" }] },
    { title: "Litigation", items: [{ label: "Propounding Discovery", href: u("propounding-discovery"), hint: "Ask the right questions" }, { label: "Responding to Discovery", href: u("responding-to-discovery"), hint: "Answer from the file" },
      { label: "Trial", href: u("trial"), hint: "Prepare the outline" }, { label: "Litigation Overview", href: u("litigation"), hint: "Discovery to verdict" }] },
  ] },
  { label: "Resources", groups: [{ title: "Resources", items: [{ label: "Resource Library", href: "/resources" }, { label: "Guides", href: "/guides" }, { label: "Security", href: "/security" }, { label: "Trust", href: "/trust" }] }] },
  { label: "About", groups: [{ title: "About", items: [{ label: "About Us", href: "/company" }, { label: "Working with CaseCompanion", href: "/working-with-casecompanion" }, { label: "AI-Native Law Firms", href: "/ai-native-law-firms" }, { label: "Pricing", href: "/pricing" }] }] },
];
export const FOOTER: NavGroup[] = [
  { title: "Practice areas", items: PRACTICE },
  { title: "Solutions", items: [...MENUS[1].groups.slice(1).flatMap((g) => g.items), MENUS[1].groups[0].items[4], { label: "Integrations", href: "/integrations" }] },
  { title: "Resources", items: MENUS[2].groups[0].items },
  { title: "About", items: [...MENUS[3].groups[0].items, { label: "Get Started", href: "/signup" }] },
  { title: "Compare", items: [{ label: "vs. General AI Chatbots", href: "/compare/general-ai" }, { label: "vs. Manual Workflows", href: "/compare/manual-workflows" }] },
];
