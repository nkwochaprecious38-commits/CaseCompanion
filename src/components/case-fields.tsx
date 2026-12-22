import { CASE_TYPES, STAGES } from "@/lib/constants";

export function CaseFields({ c }: { c?: Record<string, string | null> }) {
  const text = (name: string, label: string, required = false, type = "text") =>
    <label className="label">{label}<input className="input" name={name} type={type} required={required} defaultValue={c?.[name] ?? ""} /></label>;
  return (
    <>
      {text("title", "Case title", true)}{text("client_name", "Client name", true)}
      <label className="label">Case type<select className="input" name="case_type" defaultValue={c?.case_type ?? CASE_TYPES[0]}>{CASE_TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
      <label className="label">Stage<select className="input capitalize" name="stage" defaultValue={c?.stage ?? "intake"}>{STAGES.map((t) => <option key={t} value={t}>{t}</option>)}</select></label>
      {text("incident_date", "Incident date", false, "date")}{text("opposing_party", "Opposing party")}{text("insurer", "Insurer")}{text("claim_number", "Claim number")}
      <label className="label sm:col-span-2">Facts<textarea className="input" name="description" rows={4} defaultValue={c?.description ?? ""} /></label>
    </>
  );
}
