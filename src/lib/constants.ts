export const CASE_TYPES = ["Personal injury", "Motor vehicle", "Premises liability", "Medical malpractice", "Employment", "Mass tort", "Other"];
export const STAGES = ["intake", "treatment", "demand", "negotiation", "litigation", "settled", "closed"];
export const DAMAGE_CATEGORIES = ["Medical expenses", "Future medical care", "Lost wages", "Loss of earning capacity", "Property damage", "Out-of-pocket costs", "Non-economic"];
export const DRAFT_KINDS = {
  demand: "Demand letter",
  discovery_response: "Discovery responses",
  discovery_request: "Discovery requests to opposing party",
  records_request: "Medical records request",
  client_update: "Client status update",
  complaint: "Complaint outline",
  medical_overview: "Medical overview",
  case_audit: "Case file audit (gaps and next actions)",
  trial_prep: "Trial and deposition preparation outline",
} as const;
export const money = (cents: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
