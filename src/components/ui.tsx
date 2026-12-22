import { removeRow } from "@/app/(app)/actions";
import { Submit } from "@/components/forms";

export function PageHead({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div><h1 className="text-2xl font-bold">{title}</h1>{sub && <p className="text-sm text-slate-600">{sub}</p>}</div>
      {children}
    </header>
  );
}
export const Empty = ({ children }: { children: React.ReactNode }) =>
  <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">{children}</p>;

export const Remove = ({ table, id }: { table: string; id: string }) => (
  <form action={removeRow}>
    <input type="hidden" name="table" value={table} /><input type="hidden" name="id" value={id} />
    <Submit className="cursor-pointer text-xs text-red-700 underline">Delete</Submit>
  </form>
);
export const Stat = ({ label, value }: { label: string; value: React.ReactNode }) =>
  <div className="card"><p className="text-xs uppercase tracking-wide text-slate-500">{label}</p><p className="mt-1 text-2xl font-bold text-navy">{value}</p></div>;

export function Bars({ title, rows }: { title: string; rows: [string, number, string?][] }) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <div className="card">
      <h2 className="mb-3 font-semibold">{title}</h2>
      {rows.length === 0 && <p className="text-sm text-slate-500">No data yet.</p>}
      <ul className="space-y-2">{rows.map(([label, n, shown]) => (
        <li key={label} className="text-sm">
          <div className="flex justify-between capitalize"><span>{label}</span><span className="tabular-nums">{shown ?? n}</span></div>
          <div className="h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-brand" style={{ width: `${(n / max) * 100}%` }} /></div>
        </li>))}
      </ul>
    </div>
  );
}
