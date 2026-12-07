import Link from "next/link";

const items = [
  { href: "/dashboard", label: "Overview", code: "01" },
  { href: "/transactions", label: "Transactions", code: "02" },
  { href: "/budgets", label: "Monthly budgets", code: "03" },
  { href: "/profile", label: "Profile", code: "04" },
];

export default function WorkspaceNav() {
  return (
    <aside className="w-full shrink-0 border-b border-slate-200 bg-white p-4 lg:w-60 lg:border-b-0 lg:border-r lg:p-6">
      <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-700">Workspace</p>
      <nav aria-label="Finance workspace" className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-900 focus-visible:outline-2 focus-visible:outline-emerald-700">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-[10px] font-bold text-slate-800 group-hover:bg-emerald-100 group-hover:text-emerald-900">{item.code}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="mt-8 hidden rounded-2xl bg-emerald-50 p-4 lg:block">
        <p className="text-sm font-bold text-emerald-950">Small steps add up.</p>
        <p className="mt-2 text-xs leading-5 text-emerald-900">A quick check-in today can make next month easier to plan.</p>
      </div>
    </aside>
  );
}
