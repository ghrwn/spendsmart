"use client";

import { useEffect, useMemo, useState } from "react";
import PageHeading from "@/components/PageHeading";
import InlineNotice from "@/components/InlineNotice";
import { currentMonthValue, formatMonthLabel, formatMoney } from "@/lib/format";

interface Budget { id:string; category:string; month:string; limitInMinorUnits:number; }
interface Transaction { id:string; amountInMinorUnits:number; type:"income"|"expense"; category:string; date:string; description:string; }
const categories = ["Food","Transportation","Bills","Shopping","Entertainment","Other Expenses"];

export default function BudgetWorkspace() {
  const [month,setMonth]=useState(currentMonthValue());
  const [budgets,setBudgets]=useState<Budget[]>([]);
  const [transactions,setTransactions]=useState<Transaction[]>([]);
  const [category,setCategory]=useState("Food");
  const [amount,setAmount]=useState("");
  const [editingId,setEditingId]=useState<string|null>(null);
  const [loading,setLoading]=useState(true);
  const [saving,setSaving]=useState(false);
  const [error,setError]=useState("");
  const [notice,setNotice]=useState("");

  async function fetchForMonth(value: string) {
    const [budgetResponse, transactionResponse] = await Promise.all([
      fetch("/api/budgets?month=" + encodeURIComponent(value), { cache: "no-store" }),
      fetch("/api/transactions?month=" + encodeURIComponent(value), { cache: "no-store" }),
    ]);
    const [budgetResult, transactionResult] = await Promise.all([
      budgetResponse.json(),
      transactionResponse.json(),
    ]);
    if (!budgetResponse.ok) throw new Error(budgetResult.message || "Unable to load budgets.");
    if (!transactionResponse.ok) throw new Error(transactionResult.message || "Unable to load transactions.");
    return {
      budgets: budgetResult.budgets as Budget[],
      transactions: transactionResult.transactions as Transaction[],
    };
  }

  async function load() {
    setLoading(true);
    setError("");
    try {
      const result = await fetchForMonth(month);
      setBudgets(result.budgets);
      setTransactions(result.transactions);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to load budgets.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    fetchForMonth(month)
      .then((result) => {
        if (!active) return;
        setBudgets(result.budgets);
        setTransactions(result.transactions);
      })
      .catch((e: unknown) => {
        if (active) setError(e instanceof Error ? e.message : "Unable to load budgets.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [month]);

  const existingCategories=useMemo(()=>new Set(budgets.map(b=>b.category)),[budgets]);
  const available=categories.filter(c=>!existingCategories.has(c)||budgets.some(b=>b.id===editingId&&b.category===c));

  function edit(b:Budget){setEditingId(b.id);setCategory(b.category);setAmount((b.limitInMinorUnits/100).toFixed(2));}
  function reset(){setEditingId(null);setCategory(available[0]??"Food");setAmount("");}

  async function save(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();setError("");setNotice("");setSaving(true);
    const payload={category,month,limitInMinorUnits:Math.round(Number(amount)*100)};
    try{
      const response=await fetch(editingId?"/api/budgets/"+editingId:"/api/budgets",{method:editingId?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      const result=await response.json();
      if(!response.ok)throw new Error(result.message||"Unable to save budget.");
      setNotice(editingId?"Budget updated.":"Budget created.");reset();await load();
    }catch(e){setError(e instanceof Error?e.message:"Unable to save budget.");}
    finally{setSaving(false);}
  }

  async function remove(id:string){
    if(!window.confirm("Delete this monthly budget?"))return;
    setError("");setNotice("");
    try{
      const response=await fetch("/api/budgets/"+id,{method:"DELETE"});const result=await response.json();
      if(!response.ok)throw new Error(result.message||"Unable to delete budget.");
      setBudgets(current=>current.filter(b=>b.id!==id));if(editingId===id)reset();setNotice("Budget deleted.");
    }catch(e){setError(e instanceof Error?e.message:"Unable to delete budget.");}
  }

  return <div>
    <PageHeading eyebrow="Plan with intention" title="Monthly budgets" description="Set a limit for the categories that matter to you, then compare your plan with actual spending." />
    <div className="mb-6 flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"><div><label htmlFor="budget-month" className="block text-sm font-bold text-slate-900">Budget month</label><p className="mt-1 text-xs text-slate-500">Each category can have one budget per month.</p></div><input id="budget-month" type="month" value={month} onChange={e=>{setLoading(true);setError("");setMonth(e.target.value);reset();}} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold" /></div>
    {error&&<div className="mb-4"><InlineNotice tone="error">{error}</InlineNotice></div>}{notice&&<div className="mb-4"><InlineNotice tone="success">{notice}</InlineNotice></div>}
    <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"><h2 className="text-lg font-bold">{editingId?"Update budget":"Create a budget"}</h2><p className="mt-1 text-sm text-slate-500">{formatMonthLabel(month)}</p>
        <form onSubmit={save} className="mt-5 space-y-4">
          <div><label htmlFor="budget-category" className="mb-1.5 block text-sm font-semibold text-slate-700">Category</label><select id="budget-category" required value={category} onChange={e=>setCategory(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm">{(editingId?categories:available).map(c=><option key={c}>{c}</option>)}</select></div>
          <div><label htmlFor="budget-amount" className="mb-1.5 block text-sm font-semibold text-slate-700">Monthly limit (PHP)</label><input id="budget-amount" type="number" min="0.01" step="0.01" required value={amount} onChange={e=>setAmount(e.target.value)} placeholder="0.00" className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm" /></div>
          <div className="flex gap-2"><button disabled={saving||(!editingId&&available.length===0)} className="flex-1 rounded-full bg-emerald-700 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-60">{saving?"Saving…":editingId?"Save changes":"Create budget"}</button>{editingId&&<button type="button" onClick={reset} className="rounded-full border border-slate-300 px-4 py-3 text-sm font-bold text-slate-700">Cancel</button>}</div>
          {!editingId&&available.length===0&&<p className="text-xs text-slate-500">All available categories already have a budget for this month.</p>}
        </form>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"><div><h2 className="text-lg font-bold">Your category limits</h2><p className="mt-1 text-sm text-slate-500">Progress is calculated from your expense transactions.</p></div>
        {loading?<p className="py-12 text-center text-sm text-slate-500">Loading budgets…</p>:budgets.length===0?<div className="mt-5 rounded-xl border border-dashed border-slate-300 p-8 text-center"><p className="font-bold text-slate-800">No budgets yet</p><p className="mt-1 text-sm text-slate-500">Create your first category limit to start tracking progress.</p></div>:
          <ul className="mt-6 space-y-6">{budgets.map(b=>{const spent=transactions.filter(t=>t.type==="expense"&&t.category===b.category).reduce((sum,t)=>sum+t.amountInMinorUnits,0);const ratio=spent/b.limitInMinorUnits*100;const pct=Math.min(100,Math.round(ratio));const remaining=b.limitInMinorUnits-spent;return <li key={b.id} className="border-b border-slate-100 pb-5 last:border-0 last:pb-0"><div className="flex flex-wrap items-start justify-between gap-2"><div><h3 className="font-bold text-slate-900">{b.category}</h3><p className="mt-1 text-xs text-slate-500">{formatMoney(spent)} spent of {formatMoney(b.limitInMinorUnits)}</p></div><div className="flex gap-1"><button onClick={()=>edit(b)} className="rounded-lg px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-50">Edit</button><button onClick={()=>void remove(b.id)} className="rounded-lg px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-50">Delete</button></div></div><div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100"><div className={"h-full rounded-full "+(ratio>100?"bg-rose-600":"bg-emerald-600")} style={{width:pct+"%"}}/></div><p className={"mt-2 text-xs font-semibold "+(remaining<0?"text-rose-700":"text-slate-600")}>{remaining<0?"Over budget by "+formatMoney(Math.abs(remaining)):formatMoney(remaining)+" remaining"} · {pct}% used</p></li>;})}</ul>
        }
      </section>
    </div>
  </div>;
}
