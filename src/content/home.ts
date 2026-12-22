import type { Slide, Tab } from "@/components/site/interactive";
import type { PanelKind } from "@/components/site/panel";

export const MARQUEE = ["Lead scoring", "Web intake", "Medical chronologies", "Damages ledger", "Demand letters", "Discovery", "Deadlines", "Communications", "Analytics"];
export const TABS: Tab[] = [
  { label: "Analyst", href: "/use-cases/analyst", kind: "analytics", text: "See your caseload as it stands: cases by stage and type, damages under management and how many leads you accept." },
  { label: "Intake", href: "/use-cases/case-intake-and-evaluation", kind: "intake", text: "Most firms lose good cases between the first contact and the signature. Capture every enquiry and score it while it is fresh." },
  { label: "Auditor", href: "/use-cases/ai-auditor-for-plaintiff-law", kind: "documents", text: "Ask for an audit of any file and get the missing records, treatment gaps and next actions in one list." },
  { label: "Agents", href: "/use-cases/ai-agents-for-plaintiff-law", kind: "draft", text: "Hand off demands, discovery and records requests. Each comes back as an editable draft built from the case file." },
  { label: "Atlas", href: "/use-cases/atlas", kind: "chronology", text: "One living record per matter: facts, documents, treatment, damages, contacts and deadlines." },
];
export const ROLES: Slide[] = [
  { name: "Attorneys", role: "Strategy and sign-off", text: "Open a file and see the story, the damages and the weak points. Review drafts instead of starting from a blank page." },
  { name: "Paralegals", role: "Building the file", text: "Upload records, turn them into dated chronology entries, and keep every bill in one ledger that adds itself up." },
  { name: "Intake specialists", role: "First contact", text: "Web enquiries land in the queue with a notification. Score them, note the follow-up questions, and accept into a case in one click." },
  { name: "Case managers", role: "Keeping work moving", text: "Log each call, email and text against the case, set tasks, and calculate deadlines from the incident date." },
  { name: "Firm owners", role: "Running the practice", text: "Watch acceptance rate, stage mix and damages under management without asking anyone to assemble a report." },
];
export const CAPABILITIES = [
  { title: "Intake & Evaluation", text: "Collect enquiries through your own web form, score leads, and open the case when you accept.", href: "/use-cases/case-intake-and-evaluation", link: "Learn more", art: "intake" as PanelKind },
  { title: "Medical Chronologies", text: "Analyse uploaded records and build a dated timeline you can check and correct.", href: "/use-cases/medical-overview", link: "Learn more", art: "chronology" as PanelKind },
  { title: "Case Research", text: "Ask questions of the case file and get answers drawn only from what is in it.", href: "/use-cases/case-research", link: "Learn more", art: "assistant" as PanelKind },
  { title: "Demand Letters", text: "Generate a demand from the facts, chronology and totalled damages, then edit it.", href: "/use-cases/demand-letters", link: "Learn more", art: "draft" as PanelKind },
  { title: "Discovery", text: "Draft your own requests, or proposed responses to theirs, from the case record.", href: "/use-cases/responding-to-discovery", link: "Learn more", art: "documents" as PanelKind },
  { title: "Deadlines & Tasks", text: "Calculate dates from the incident and keep every follow-up in view.", href: "/use-cases/litigation", link: "Learn more", art: "tasks" as PanelKind },
  { title: "Analytics", text: "Stage mix, damages under management and intake acceptance at a glance.", href: "/use-cases/analyst", link: "Learn more", art: "analytics" as PanelKind },
];
export const PRACTICE_CARDS = [
  { name: "Personal Injury", title: "Built for personal injury caseloads", text: "Keep treatment, bills and liability facts together from first call to demand.", href: "/practice-area/personal-injury", kind: "chronology" as PanelKind },
  { name: "Social Security & Disability", title: "Keep long claim histories readable", text: "Order years of treatment and track every appeal date.", href: "/practice-area/ssd", kind: "documents" as PanelKind },
  { name: "Workers' Compensation", title: "Manage high-volume comp files", text: "Wage loss, medical care and hearing dates in one place.", href: "/practice-area/workers-compensation", kind: "tasks" as PanelKind },
  { name: "Labor & Employment", title: "Turn workplace records into a timeline", text: "Lay out events, communications and lost pay clearly.", href: "/practice-area/labor-and-employment", kind: "assistant" as PanelKind },
  { name: "Medical Malpractice", title: "Get through dense clinical records", text: "Build the sequence of care your expert and you will test.", href: "/practice-area/medical-malpractice", kind: "damages" as PanelKind },
];
export const HOME_FAQ: [string, string][] = [
  ["How is CaseCompanion different from general AI chat tools?", "General chat tools have no concept of a matter. CaseCompanion keeps documents, chronology, damages, communications and deadlines attached to each case, sends the model only that case's information, saves every draft, and limits each account to its own records."],
  ["Will CaseCompanion replace lawyers or staff?", "No. It prepares drafts, timelines and summaries. Judgment, client counselling and every filing remain with your team, and every AI output should be reviewed before use."],
  ["Is client data safe?", "Data is stored in Supabase with row-level security, so each account can only read its own records, and documents sit in private storage. When you use an AI feature, the relevant case material is sent to Google's Gemini API. Read the security page before uploading sensitive records."],
  ["Which files can it read?", "PDF, plain text, PNG and JPG files up to 10 MB each."],
  ["How do I find missed value in a case?", "Run a case file audit. It lists missing records, treatment gaps and damages categories that have no entry, for you to check."],
  ["What does it cost?", "You start with 10 free AI actions. Paid plans are $47, $57 and $97 per month for 150, 500 and 1,500 AI actions."],
];
