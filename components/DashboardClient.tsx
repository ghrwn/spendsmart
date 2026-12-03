"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import PageHeading from "@/components/PageHeading";
import StatCard from "@/components/StatCard";
import InlineNotice from "@/components/InlineNotice";
import { currentMonthValue, formatMonthLabel, formatMoney } from "@/lib/format";

interface Transaction {
  id: string;
  description: string;
  amountInMinorUnits: number;
  type: "income" | "expense";
  category: string;
  date: string;
}
interface Budget {
  id: string;
  category: string;
  month: string;
  limitInMinorUnits: number;
}

export default function DashboardClient({ name }: { name: string }) {
  const [month, setMonth] = useState(currentMonthValue());
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    Promise.all([
      fetch("/api/transactions?month=" + encodeURIComponent(month), { cache: "no-store" }).then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(j.message || "Unable to load transactions.");
        return j.transactions as Transaction[];
      }),
      fetch("/api/budgets?month=" + encodeURIComponent(month), { cache: "no-store" }).then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(j.message || "Unable to load budgets.");
        return j.budgets as Budget[];
      }),
    ])
      .then(([tx, bs]) => {
        if (!active) return;
        setTransactions(tx);
        setBudgets(bs);
      })
      .catch((e: unknown) => {
        if (active) setError(e instanceof Error ? e.message : "Unable to load your dashboard.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [month]);

  const totals = useMemo(() => transactions.reduce(
    (acc, item) => {
      if (item.type === "income") acc.income += item.amountInMinorUnits;
      else acc.expenses += item.amountInMinorUnits;
      return acc;
    },
    { income: 0, expenses: 0 },
  ), [transactions]);

  const spentByCategory = useMemo(() => {
    const map = new Map<string, number>();
    transactions.filter((t) => t.type === "expense").forEach((t) => {
      map.set(t.category, (map.get(t.category) ?? 0) + t.amountInMinorUnits);
    });
    return map;
  }, [transactions]);

  const recent = transactions.slice(0, 5);

  return (
    <div>
      <PageHeading
        eyebrow="Your money at a glance"
        title={"Good to see you, " + name.split(" ")[0] + "."}
        description="A clear monthly picture of what came in, what went out, and what you planned to spend."
        action={<Link href="/transactions" className="rounded-full bg-emerald-700 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-800">Add transaction</Link>}
      />

      <div className="mb-6 flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <label htmlFor="dashboard-month" className="block text-sm font-bold text-slate-900">Reporting month</label>
          <p className="mt-1 text-xs text-slate-500">Summaries and budget progress update when you change this month.</p>
        </div>
        <input id="dashboard-month" type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-700" />
      </div>

      {error && <div className="mb-6"><InlineNotice tone="error">{error}</InlineNotice></div>}

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Income" value={loading ? "Loading…" : formatMoney(totals.income)} hint={"Money recorded in " + formatMonthLabel(month)} tone="green" />
        <StatCard label="Expenses" value={loading ? "Loading…" : formatMoney(totals.expenses)} hint={"Spending recorded in " + formatMonthLabel(month)} tone="rose" />
        <StatCard label="Net balance" value={loading ? "Loading…" : formatMoney(totals.income - totals.expenses)} hint="Income minus expenses for this month" tone="slate" />
      </div>

      <div className="mt-7 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-950">Recent activity</h2>
              <p className="mt-1 text-sm text-slate-500">The latest entries for {formatMonthLabel(month)}.</p>
            </div>
            <Link href="/transactions" className="text-sm font-bold text-emerald-800 hover:underline">View all</Link>
          </div>
          {loading ? <p className="py-10 text-center text-sm text-slate-500">Loading transactions…</p> :
            recent.length === 0 ? <div className="mt-5 rounded-xl border border-dashed border-slate-300 p-7 text-center"><p className="font-semibold text-slate-800">Nothing recorded yet</p><p className="mt-1 text-sm text-slate-500">Add your first transaction to see your month take shape.</p><Link href="/transactions" className="mt-4 inline-block rounded-full bg-emerald-700 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-800">Add an entry</Link></div> :
            <ul className="mt-5 divide-y divide-slate-100">
              {recent.map((t) => <li key={t.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0"><p className="truncate text-sm font-bold text-slate-900">{t.description || t.category}</p><p className="mt-1 text-xs text-slate-500">{t.category} · {t.date}</p></div>
                <p className={"shrink-0 text-sm font-extrabold " + (t.type === "income" ? "text-emerald-700" : "text-slate-900")}>{t.type === "income" ? "+" : "−"}{formatMoney(t.amountInMinorUnits)}</p>
              </li>)}
            </ul>
          }
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div><h2 className="text-lg font-bold text-slate-950">Budget progress</h2><p className="mt-1 text-sm text-slate-500">How your planned limits are holding up.</p></div>
            <Link href="/budgets" className="text-sm font-bold text-emerald-800 hover:underline">Manage</Link>
          </div>
          {loading ? <p className="py-10 text-center text-sm text-slate-500">Loading budgets…</p> :
            budgets.length === 0 ? <div className="mt-5 rounded-xl border border-dashed border-slate-300 p-7 text-center"><p className="font-semibold text-slate-800">No budgets for this month</p><p className="mt-1 text-sm text-slate-500">Set a limit for a category you want to watch.</p><Link href="/budgets" className="mt-4 inline-block rounded-full border border-emerald-700 px-4 py-2 text-sm font-bold text-emerald-800 hover:bg-emerald-50">Create a budget</Link></div> :
            <ul className="mt-5 space-y-5">{budgets.map((b) => {
              const spent = spentByCategory.get(b.category) ?? 0;
              const pct = Math.min(100, Math.round(spent / b.limitInMinorUnits * 100));
              return <li key={b.id}>
                <div className="flex justify-between gap-3 text-sm"><span className="font-bold text-slate-800">{b.category}</span><span className="text-slate-600">{formatMoney(spent)} / {formatMoney(b.limitInMinorUnits)}</span></div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100"><div className={"h-full rounded-full " + (spent > b.limitInMinorUnits ? "bg-rose-600" : "bg-emerald-600")} style={{ width: pct + "%" }} /></div>
                <p className="mt-1 text-right text-xs text-slate-500">{pct}% used</p>
              </li>;
            })}</ul>
          }
        </section>
      </div>

      <div className="mt-7 rounded-2xl bg-slate-900 p-6 text-white sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">A simple habit</p>
        <h2 className="mt-2 text-xl font-bold">Check in before the month gets away from you.</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">Recording a purchase or reviewing a category limit takes only a moment. Small updates make your monthly picture more useful.</p>
      </div>
    </div>
  );
}
