import Image from "next/image";

/** Illustrations of the real product screens, drawn in CSS. They contain no client data. */
export type PanelKind = "intake" | "chronology" | "damages" | "draft" | "analytics" | "tasks" | "assistant" | "documents";
const NAV = ["Dashboard", "Intake", "Cases", "Tasks", "Analytics", "Billing", "Settings"];
const ACTIVE: Record<PanelKind, string> = { intake: "Intake", chronology: "Cases", damages: "Cases", draft: "Cases", analytics: "Analytics", tasks: "Tasks", assistant: "Cases", documents: "Cases" };
const Bar = ({ w, c = "bg-ink/10" }: { w: string; c?: string }) => <span className={`block h-2 rounded ${c}`} style={{ width: w }} />;
const HUES = ["bg-[#d3dbbd]", "bg-[#ffe1a6]", "bg-[#f8b4c6]", "bg-[#bcd0ff]", "bg-[#d3dbbd]"];

export function PanelBody({ kind }: { kind: PanelKind }) {
  const head = (t: string) => <p className="display mb-3 text-lg">{t}</p>;
  if (kind === "intake" || kind === "tasks") return (<>
    {head(kind === "intake" ? "All leads" : "Tasks & deadlines")}
    <div className="grid grid-cols-[44px_1fr_1fr_72px] gap-3 border-b border-ink/10 pb-2 text-[10px] text-ink/60">{(kind === "intake" ? ["Score", "Name", "Matter", "Status"] : ["Done", "Task", "Case", "Due"]).map((h) => <span key={h}>{h}</span>)}</div>
    {HUES.map((h, i) => <div key={i} className="grid grid-cols-[44px_1fr_1fr_72px] items-center gap-3 border-b border-ink/10 py-3"><span className={`h-5 w-5 rounded ${kind === "intake" ? h : "border border-ink/30"}`} /><Bar w={`${70 - i * 6}%`} /><Bar w={`${50 + i * 8}%`} /><span className={`h-4 rounded ${h}`} /></div>)}
  </>);
  if (kind === "chronology") return (<>
    {head("Chronology")}
    {["Emergency care", "Imaging", "Physical therapy", "Specialist"].map((r, i) => (
      <div key={r} className="grid grid-cols-[120px_1fr] items-center border-b border-ink/10 py-2.5 text-[11px]"><span>{r}</span><span className="flex" style={{ paddingLeft: `${i * 18}%`, gap: 10 }}>{Array.from({ length: i === 2 ? 4 : 1 }, (_, n) => <i key={n} className={`h-3 w-3 rounded-full ${["bg-[#9db871]", "bg-[#566b30]", "bg-[#8c3a52]", "bg-coral"][i]}`} />)}</span></div>))}
    <div className="mt-4 space-y-2 rounded-lg bg-[#d3dbbd] p-3"><Bar w="40%" c="bg-ink/30" /><Bar w="90%" /><Bar w="70%" /></div>
  </>);
  if (kind === "damages") return (<>
    {head("Damages")}
    {["Medical expenses", "Future medical care", "Lost wages", "Property damage", "Non-economic"].map((r, i) => <div key={r} className="grid grid-cols-[140px_1fr] items-center gap-3 py-2 text-[11px]"><span>{r}</span><Bar w={`${90 - i * 14}%`} c="bg-[#8a9c62]" /></div>)}
    <div className="mt-3 flex justify-between rounded-lg bg-ink p-3 text-[11px] text-cream"><span>Total claimed</span><span>calculated from your entries</span></div>
  </>);
  if (kind === "draft") return (<>
    {head("Demand letter")}
    <div className="mx-auto max-w-[360px] space-y-2.5 rounded-lg border border-ink/10 bg-white p-4 shadow-sm"><Bar w="35%" c="bg-ink/30" /><Bar w="100%" /><Bar w="92%" /><div className="space-y-2 rounded bg-[#d3dbbd] p-2"><Bar w="96%" /><Bar w="60%" /></div><Bar w="98%" /><div className="space-y-2 rounded bg-[#ecd9fb] p-2"><Bar w="88%" /><Bar w="94%" /></div><Bar w="70%" /></div>
  </>);
  if (kind === "analytics") return (<>
    {head("Caseload by stage")}
    <div className="mb-4 grid grid-cols-3 gap-2">{["Damages", "Acceptance", "Lead score"].map((t) => <div key={t} className="rounded-lg border border-ink/10 p-2 text-[10px] text-ink/60">{t}<Bar w="70%" c="mt-2 bg-ink/30" /></div>)}</div>
    <div className="flex h-36 items-end gap-3">{[90, 72, 60, 48, 36, 26, 18].map((h, i) => <span key={i} className="flex-1 rounded-t bg-[#7d9253]" style={{ height: `${h}%`, opacity: 1 - i * 0.09 }} />)}</div>
  </>);
  if (kind === "documents") return (<>
    {head("Documents")}
    {[0, 1, 2, 3].map((i) => <div key={i} className="mb-2 flex items-center gap-3 rounded-lg border border-ink/10 p-3"><span className={`h-8 w-6 rounded ${HUES[i]}`} /><div className="flex-1 space-y-2"><Bar w={`${60 - i * 7}%`} c="bg-ink/30" /><Bar w="90%" /></div><span className="rounded bg-ink/5 px-2 py-1 text-[10px]">Analyse</span></div>)}
  </>);
  return (<>
    {head("Case assistant")}
    <div className="ml-auto w-3/4 rounded-lg bg-[#d3dbbd] p-3 text-[11px]">Where are the gaps in treatment?</div>
    <div className="mt-3 w-5/6 space-y-2 rounded-lg border border-ink/10 p-3"><Bar w="96%" /><Bar w="88%" /><Bar w="92%" /><Bar w="50%" /></div>
    <div className="mt-6 rounded-lg border border-ink/15 p-3 text-[11px] text-ink/50">Ask about this case…</div>
  </>);
}

export function ProductPanel({ kind }: { kind: PanelKind }) {
  return (
    <div className="mx-auto flex w-full max-w-[1200px] gap-2 rounded-2xl bg-[#ebebe9] p-2 text-left text-ink shadow-2xl md:p-3" role="img" aria-label={`Illustration of the CaseCompanion ${kind} screen`}>
      <div className="hidden w-48 shrink-0 p-2 md:block">
        <Image src="/logo.png" alt="" width={130} height={30} />
        <ul className="mt-4 space-y-1 text-xs">{NAV.map((n) => <li key={n} className={`rounded-md px-2 py-2 ${n === ACTIVE[kind] ? "bg-[#cbd3b4]" : ""}`}>{n}</li>)}</ul>
      </div>
      <div className="min-h-[360px] min-w-0 flex-1 rounded-xl bg-white p-4 md:min-h-[520px] md:p-10"><PanelBody kind={kind} /></div>
    </div>
  );
}

export const PanelTile = ({ kind, className = "" }: { kind: PanelKind; className?: string }) => (
  <div className={`tile aspect-square overflow-hidden rounded-2xl pl-[11%] pt-[11%] text-ink ${className}`} aria-hidden>
    <div className="h-full w-[112%] overflow-hidden rounded-tl-xl bg-white p-4"><PanelBody kind={kind} /></div>
  </div>
);
