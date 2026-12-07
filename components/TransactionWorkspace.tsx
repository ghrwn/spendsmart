"use client";

import { useEffect, useMemo, useState } from "react";
import PageHeading from "@/components/PageHeading";
import InlineNotice from "@/components/InlineNotice";
import { formatMoney } from "@/lib/format";

interface Transaction {
  id: string;
  description: string;
  amountInMinorUnits: number;
  type: "income" | "expense";
  category: string;
  date: string;
}
const incomeCategories = ["Salary", "Business", "Other Income"];
const expenseCategories = ["Food", "Transportation", "Bills", "Shopping", "Entertainment", "Other Expenses"];

export default function TransactionWorkspace() {
  const [rows, setRows] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  async function fetchRows(): Promise<Transaction[]> {
    const response = await fetch("/api/transactions", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Unable to load transactions.");
    return result.transactions as Transaction[];
  }

  async function load() {
    setLoading(true);
    setError("");
    try {
      setRows(await fetchRows());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to load transactions.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    fetchRows()
      .then((data) => { if (active) setRows(data); })
      .catch((e: unknown) => {
        if (active) setError(e instanceof Error ? e.message : "Unable to load transactions.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const visibleRows = useMemo(() => rows.filter((row) => {
    const text = (row.description + " " + row.category).toLowerCase();
    return text.includes(search.toLowerCase()) && (typeFilter === "all" || row.type === typeFilter);
  }), [rows, search, typeFilter]);

  function resetForm() {
    setEditingId(null); setDescription(""); setAmount(""); setType("expense");
    setCategory("Food"); setDate(new Date().toISOString().slice(0, 10));
  }

  function editRow(row: Transaction) {
    setEditingId(row.id); setDescription(row.description); setAmount((row.amountInMinorUnits / 100).toFixed(2));
    setType(row.type); setCategory(row.category); setDate(row.date);
    document.getElementById("transaction-editor")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setNotice(""); setSaving(true);
    const payload = { description: description.trim(), amountInMinorUnits: Math.round(Number(amount) * 100), type, category, date };
    try {
      const response = await fetch(editingId ? "/api/transactions/" + editingId : "/api/transactions", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to save transaction.");
      setNotice(editingId ? "Transaction updated." : "Transaction added.");
      resetForm(); await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save transaction.");
    } finally { setSaving(false); }
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this transaction? This cannot be undone.")) return;
    setError(""); setNotice("");
    try {
      const response = await fetch("/api/transactions/" + id, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to delete transaction.");
      setRows((current) => current.filter((row) => row.id !== id));
      if (editingId === id) resetForm();
      setNotice("Transaction deleted.");
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to delete transaction."); }
  }

  return (
    <div>
      <PageHeading eyebrow="Keep the details in one place" title="Transactions" description="Add income and expenses, correct an entry, or remove a record when you need to." />
      {error && <div className="mb-4"><InlineNotice tone="error">{error}</InlineNotice></div>}
      {notice && <div className="mb-4"><InlineNotice tone="success">{notice}</InlineNotice></div>}

      <section id="transaction-editor" className="mb-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5"><h2 className="text-lg font-bold">{editingId ? "Update transaction" : "Add a transaction"}</h2><p className="mt-1 text-sm text-slate-700">Amounts are stored in centavos for accurate calculations.</p></div>
        <form onSubmit={save} className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <div><label htmlFor="transaction-description" className="mb-1.5 block text-sm font-semibold text-slate-700">Description</label><input id="transaction-description" value={description} onChange={(e) => setDescription(e.target.value)} maxLength={120} placeholder="e.g. Grocery shopping" className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm focus:border-emerald-700" /></div>
          <div><label htmlFor="transaction-amount" className="mb-1.5 block text-sm font-semibold text-slate-700">Amount (PHP)</label><input id="transaction-amount" type="number" min="0.01" step="0.01" required value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm focus:border-emerald-700" /></div>
          <div><label htmlFor="transaction-type" className="mb-1.5 block text-sm font-semibold text-slate-700">Type</label><select id="transaction-type" value={type} onChange={(e) => { const next=e.target.value as "income"|"expense"; setType(next); setCategory(next==="income"?"Salary":"Food"); }} className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm focus:border-emerald-700"><option value="expense">Expense</option><option value="income">Income</option></select></div>
          <div><label htmlFor="transaction-category" className="mb-1.5 block text-sm font-semibold text-slate-700">Category</label><select id="transaction-category" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm focus:border-emerald-700">{(type==="income"?incomeCategories:expenseCategories).map((item)=><option key={item}>{item}</option>)}</select></div>
          <div><label htmlFor="transaction-date" className="mb-1.5 block text-sm font-semibold text-slate-700">Date</label><input id="transaction-date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm focus:border-emerald-700" /></div>
          <div className="flex items-end gap-2"><button disabled={saving} className="flex-1 rounded-full bg-emerald-900 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-950 disabled:opacity-60">{saving ? "Saving…" : editingId ? "Save changes" : "Add transaction"}</button>{editingId && <button type="button" onClick={resetForm} className="rounded-full border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</button>}</div>
        </form>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><h2 className="text-lg font-bold">All transactions</h2><p className="mt-1 text-sm text-slate-700">{visibleRows.length} record{visibleRows.length===1?"":"s"} shown</p></div><div className="grid gap-2 sm:grid-cols-[minmax(180px,1fr)_150px]"><label className="sr-only" htmlFor="transaction-search">Search transactions</label><input id="transaction-search" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search description or category" className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm" /><label className="sr-only" htmlFor="transaction-filter">Filter by type</label><select id="transaction-filter" value={typeFilter} onChange={(e)=>setTypeFilter(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm"><option value="all">All types</option><option value="income">Income</option><option value="expense">Expenses</option></select></div></div>
        {loading ? <p className="py-12 text-center text-sm text-slate-700">Loading your transactions…</p> : visibleRows.length===0 ? <div className="py-12 text-center"><p className="font-bold text-slate-800">No matching transactions</p><p className="mt-1 text-sm text-slate-700">Try another search or add a new entry above.</p></div> :
          <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[680px] border-collapse text-left text-sm"><thead><tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-700"><th className="py-3 pr-3">Description</th><th className="py-3 pr-3">Category</th><th className="py-3 pr-3">Date</th><th className="py-3 pr-3">Amount</th><th className="py-3 text-right">Actions</th></tr></thead><tbody>{visibleRows.map((row)=><tr key={row.id} className="border-b border-slate-100 last:border-0"><td className="py-4 pr-3"><p className="font-bold text-slate-900">{row.description||row.category}</p><span className={"mt-1 inline-block rounded-full px-2.5 py-1 text-[11px] font-bold "+(row.type==="income"?"bg-emerald-50 text-emerald-800":"bg-rose-50 text-rose-800")}>{row.type}</span></td><td className="py-4 pr-3 text-slate-600">{row.category}</td><td className="py-4 pr-3 text-slate-600">{row.date}</td><td className={"py-4 pr-3 font-extrabold "+(row.type==="income"?"text-emerald-900":"text-slate-900")}>{row.type==="income"?"+":"−"}{formatMoney(row.amountInMinorUnits)}</td><td className="py-4 text-right"><div className="flex justify-end gap-2"><button onClick={()=>editRow(row)} className="rounded-lg px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-50">Edit</button><button onClick={()=>void remove(row.id)} className="rounded-lg px-3 py-2 text-xs font-bold text-rose-900 hover:bg-rose-50">Delete</button></div></td></tr>)}</tbody></table></div>
        }
      </section>
    </div>
  );
}
