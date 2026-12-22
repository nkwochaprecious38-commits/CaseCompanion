export type Section = [string, string];
export type Doc = { eyebrow: string; title: string; intro: string; sections: Section[] };
export const DOCS: Record<string, Doc> = {
  security: { eyebrow: "How we protect files", title: "Security and Privacy", intro: "What the application actually does, and what it does not yet claim.", sections: [
    ["Overview", "CaseCompanion holds sensitive client information. This page describes the controls built into the application. It is not an independent audit."],
    ["Account access", "Sign-in uses email and password through Supabase Auth, with password reset by email. Sessions are held in cookies and checked on the server for every protected page."],
    ["Data isolation", "Every table has row-level security so a signed-in user can only read and change their own records. Uploaded files sit in a private bucket, one folder per account, and are opened through short-lived links."],
    ["AI processing", "When you run an AI action, the relevant case material is sent from our server to Google's Gemini API. Do not run AI actions on material you are not permitted to share with that processor."],
    ["Payments", "Card details are entered on Stripe's pages and never reach our servers. A plan is activated only by a signed confirmation from Stripe or by an administrator."],
    ["What we do not claim", "We do not hold SOC 2 or ISO 27001 certification, have not commissioned a penetration test, and do not currently claim HIPAA compliance."]] },
  trust: { eyebrow: "Trust", title: "What you can count on", intro: "Plain commitments about how the product behaves.", sections: [
    ["AI output is a draft", "Nothing generated is filed or sent for you. You read it, change it and decide."], ["Figures are calculated, not guessed", "Damages totals, deadline dates and usage counts are computed in code."],
    ["Missing means missing", "The assistant is instructed to say when the file does not contain an answer. It can still be wrong, so verify what matters."], ["No invented social proof", "We publish no testimonials, ratings or customer numbers we cannot substantiate."]] },
  integrations: { eyebrow: "Integrations", title: "Works beside the tools you use", intro: "What connects today, stated plainly.", sections: [
    ["Stripe", "Subscription checkout and payment confirmation."], ["Supabase", "Accounts, database and private file storage."], ["Google Gemini", "Lead assessment, document analysis, drafting and the case assistant."],
    ["Your website", "Link to your public intake form from any site, email or ad."], ["Not available yet", "There are no connections to phone systems, CRMs, case management systems, email or calendars."]] },
  company: { eyebrow: "About us", title: "Better files, fairer outcomes", intro: "CaseCompanion exists to take the clerical weight off plaintiff teams so more of their time goes to clients.", sections: [
    ["Our vision", "Plaintiff firms should not have to choose between taking more cases and giving each one real attention."], ["What we build", "One workspace where intake, records, damages, drafting and deadlines share the same case file."],
    ["How we build it", "Show the source, keep people in charge, calculate what can be calculated and say clearly what the software cannot do."]] },
  "working-with-casecompanion": { eyebrow: "Working with CaseCompanion", title: "Live in your first afternoon", intro: "Self-serve setup, with no implementation project.", sections: [
    ["1. Create your account", "Sign up and add your name and firm in settings."], ["2. Turn on intake", "Enable the public form and put its link on your website."], ["3. Open your first case", "Add the parties and facts, then upload a few records."],
    ["4. Analyse and verify", "Build the chronology and check it against the source."], ["5. Draft", "Generate a demand or a records request and edit it."]] },
  "ai-native-law-firms": { eyebrow: "AI-native firms", title: "What an AI-native firm does differently", intro: "Not more tools: one record, and AI applied to it with supervision.", sections: [
    ["The record comes first", "Information is captured once, at intake, and reused everywhere."], ["Drafts start full", "Work begins from a draft built on the file, and time goes into judgment."], ["Gaps are hunted", "Audits run before demands, not after rejections."],
    ["People stay accountable", "Every output has an owner who checked it."], ["Start small", "Pick one workflow, such as records to chronology, measure the time, then expand."]] },
  terms: { eyebrow: "Legal", title: "Terms of Service", intro: "Draft terms. Have counsel review and complete them before launch.", sections: [
    ["The service", "CaseCompanion is software for organising case information and producing drafts. It is not a law firm and gives no legal advice."], ["Your responsibilities", "You are responsible for your account, for having the right to upload material, and for reviewing all output before use."],
    ["Plans and payment", "Paid plans are billed through Stripe at the listed price with the listed monthly allowance. Unused AI actions do not carry over."], ["Cancellation", "Contact us to cancel. Access continues to the end of the paid period."],
    ["Liability", "The service is provided as is, to the extent the law allows. AI output may be inaccurate or incomplete."]] },
  "privacy-policy": { eyebrow: "Legal", title: "Privacy Policy", intro: "Draft policy. Have counsel review and complete it before launch.", sections: [
    ["What we collect", "Account details, the case and lead information you or your intake visitors submit, uploaded files, usage records and subscription status."], ["Why", "To run the service, enforce plan limits and take payment."],
    ["Who processes it", "Our hosting provider, Supabase, Google (AI features) and Stripe (payments)."], ["Intake visitors", "Information sent through a firm's intake form goes to that firm. Submitting it does not create an attorney–client relationship."], ["Your choices", "You can edit and delete your records in the app, and ask us to delete your account."]] },
  subprocessors: { eyebrow: "Legal", title: "Subprocessors", intro: "Services that process data to run CaseCompanion.", sections: [
    ["Supabase", "Authentication, database and file storage."], ["Google (Gemini API)", "AI processing of case material you choose to analyse or draft from."], ["Stripe", "Payments and subscriptions."], ["Hostinger", "Application hosting."]] },
};
export const GUIDES: { slug: string; title: string; summary: string; sections: Section[] }[] = [
  { slug: "legal-client-intake-process", title: "A client intake process that loses fewer cases", summary: "Speed, structure and a clear yes or no.", sections: [
    ["Answer while the problem is fresh", "People who have just been hurt contact more than one firm. Acknowledge every enquiry the same day and say what happens next."], ["Ask the same core questions", "Date, place, what happened, injuries, treatment, witnesses, insurance and whether another lawyer is involved. Consistency makes screening fair and fast."],
    ["Run conflicts and limits early", "Check for conflicts before you collect confidences you cannot keep, and calendar the limitation date the day the facts arrive."], ["Decide and communicate", "Accept with a written agreement, or decline in writing and say plainly that the person should seek other counsel promptly."]] },
  { slug: "how-to-use-ai-for-medical-chronologies", title: "Using AI for medical chronologies, safely", summary: "Where it saves time and where you must check.", sections: [
    ["Prepare the records", "Separate by provider and keep files small and legible. Poor scans produce poor extraction."], ["Extract, then verify", "Treat every extracted date and finding as unverified until compared with the page. Watch for dates of dictation confused with dates of service."],
    ["Look for what is absent", "Gaps, referrals never followed and imaging with no report matter as much as what is present."], ["Protect the client", "Know who processes the records and whether your agreements allow it before uploading."]] },
  { slug: "ai-for-legal-discovery", title: "AI in discovery: a supervised workflow", summary: "Draft faster without serving something wrong.", sections: [
    ["Calendar first", "Record the response date the day requests arrive."], ["Give the tool the rules", "State the court, numbering limits and definitions. Do not assume the model knows them."], ["Separate facts from positions", "Let drafts assemble facts; lawyers choose objections and admissions."], ["Verify before service", "Check every statement, obtain client verification and never file a citation you have not read."]] },
  { slug: "legal-intake-automation", title: "What to automate in intake, and what not to", summary: "Automate capture and reminders, keep judgment human.", sections: [
    ["Automate capture", "A web form that works at midnight beats a voicemail."], ["Automate triage, not rejection", "A score helps order the queue. It should not silently turn anyone away."], ["Keep the conversation human", "Fee agreements and hard news belong to people."], ["Measure", "Track acceptance rate and response time monthly."]] },
  { slug: "personal-injury-lawyer-marketing", title: "Turning marketing spend into signed cases", summary: "Track sources through to acceptance.", sections: [
    ["Know your sources", "Record where each enquiry came from."], ["Fix follow-up before buying more leads", "A slow response wastes the budget that produced the call."], ["Follow advertising rules", "Check your bar's rules on testimonials, results and solicitation, and never publish claims you cannot prove."], ["Ask at closing", "Satisfied clients refer. Make it easy, within the rules."]] },
];
export const COMPARE = {
  "general-ai": { name: "General AI Chatbots", other: "A general chatbot", rows: [
    ["Case context", "Everything attached to the matter is supplied for you.", "You paste context in each time."], ["Medical chronology", "Events saved to the case and editable.", "A block of text you copy elsewhere."], ["Damages", "Ledger totalled in code.", "Arithmetic inside generated text."],
    ["Deadlines", "Calculated and tracked as tasks.", "No task list tied to your matter."], ["Records", "Kept per account with row-level security.", "Depends on the product and your settings."], ["Intake", "Web form, scoring and conversion to a case.", "Not an intake system."]] },
  "manual-workflows": { name: "Manual Workflows", other: "Spreadsheets and folders", rows: [
    ["Intake", "Enquiries arrive in one queue.", "Voicemail, inboxes and sticky notes."], ["Records", "Analysis proposes dated entries to verify.", "Read and typed by hand."], ["Demands", "First draft from the file.", "Start from an old letter and replace names."],
    ["Deadlines", "Computed and listed across cases.", "Counted by hand on a calendar."], ["Reporting", "Live charts.", "Assembled when someone has time."], ["Handover", "One record to read.", "Ask whoever had the file."]] },
} as const;
