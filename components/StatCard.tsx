interface StatCardProps {
  label: string;
  value: string;
  hint: string;
  tone?: "green" | "rose" | "slate";
}

const tones = {
  green: "text-emerald-800 bg-emerald-50",
  rose: "text-rose-700 bg-rose-50",
  slate: "text-slate-900 bg-slate-100",
};

export default function StatCard({ label, value, hint, tone = "slate" }: StatCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-semibold text-slate-600">{label}</p>
        <span className={"rounded-lg px-2.5 py-1 text-xs font-bold " + tones[tone]}>{tone === "green" ? "INCOME" : tone === "rose" ? "EXPENSE" : "SUMMARY"}</span>
      </div>
      <p className="mt-4 break-words text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">{value}</p>
      <p className="mt-2 text-xs leading-5 text-slate-500">{hint}</p>
    </article>
  );
}
