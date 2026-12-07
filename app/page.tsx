import Link from "next/link";
import type { Metadata } from "next";
import StatCard from "@/components/StatCard";

export const metadata: Metadata = {
  title: "Personal finance, made clear",
  description: "SpendSmart helps people track income, understand spending, and plan monthly budgets with confidence.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

const features = [
  { number: "01", title: "See the full picture", description: "Bring income and expenses into one place and understand your monthly balance." },
  { number: "02", title: "Keep spending intentional", description: "Set category limits and see how much room remains as the month unfolds." },
  { number: "03", title: "Build a useful habit", description: "Review past activity, correct entries, and make more informed choices." },
];

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute -right-32 -top-44 h-[520px] w-[520px] rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute -bottom-48 left-1/4 h-[420px] w-[420px] rounded-full bg-teal-500/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-300" /> Personal finance, made clear
            </p>
            <h1 className="mt-7 max-w-2xl text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              Know where your money <span className="text-emerald-300">goes.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              SpendSmart gives everyday earners a calmer way to record spending, follow monthly budgets, and make decisions with a clearer picture of their finances.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/register" className="rounded-full bg-emerald-400 px-7 py-3.5 text-sm font-extrabold text-emerald-950 shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-300">Create your free account</Link>
              <Link href="/login" className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10">Log in</Link>
            </div>
            <p className="mt-5 text-xs text-slate-400">A simple workspace for income, expenses, and monthly plans.</p>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="rounded-[2rem] border border-white/15 bg-white/10 p-4 shadow-2xl shadow-black/30 backdrop-blur">
              <div className="rounded-[1.4rem] bg-slate-50 p-5 text-slate-900 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div><p className="text-xs font-bold uppercase tracking-wide text-emerald-800">Monthly overview</p><p className="mt-1 text-xl font-extrabold">A clearer picture</p></div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-900">Your finances</span>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <StatCard label="Income" value="₱42,500" hint="Money coming in" tone="green" />
                  <StatCard label="Expenses" value="₱18,240" hint="Money going out" tone="rose" />
                </div>
                <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="text-sm font-bold text-slate-800">Monthly category budget</p>
                  <div className="mt-4 flex justify-between text-sm"><span className="font-semibold">Food</span><span className="text-slate-700">₱3,200 / ₱5,000</span></div>
                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-[64%] rounded-full bg-emerald-600" /></div>
                  <p className="mt-2 text-xs text-slate-700">₱1,800 remaining this month</p>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {["Track","Plan","Review"].map((value,index)=><div key={value} className="rounded-xl bg-white p-3 text-center"><span className="block text-[10px] font-bold text-emerald-800">0{index+1}</span><span className="mt-1 block text-xs font-bold text-slate-700">{value}</span></div>)}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/15 bg-emerald-400 px-5 py-4 text-emerald-950 shadow-xl sm:block"><p className="text-[10px] font-extrabold uppercase tracking-wide">One simple habit</p><p className="mt-1 text-sm font-extrabold">Check in. Stay on track.</p></div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">A little more clarity</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Make your money easier to understand.</h2><p className="mt-4 text-base leading-7 text-slate-600">SpendSmart brings everyday money decisions into a straightforward routine. Start with what you earn and spend, then use the monthly view to make a plan that feels realistic.</p></div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">{features.map((feature)=><article key={feature.number} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><p className="text-xs font-extrabold tracking-wide text-emerald-800">{feature.number}</p><h3 className="mt-5 text-lg font-bold text-slate-950">{feature.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p></article>)}</div>
      </section>
      <section className="border-t border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between"><div><h2 className="text-2xl font-extrabold text-slate-950">Start with one month.</h2><p className="mt-2 text-sm text-slate-600">A few useful entries are enough to make the picture clearer.</p></div><Link href="/register" className="w-fit rounded-full bg-emerald-900 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-950">Get started</Link></div></section>
      <footer className="bg-slate-950 px-5 py-7 text-center text-xs text-slate-300">SpendSmart · Personal finance, made clear</footer>
    </main>
  );
}
