import type { Metadata } from "next";
import Link from "next/link";
import RegisterForm from "@/components/RegisterForm";

export const metadata: Metadata = {
  title: "Create an account",
  description: "Create a private SpendSmart account to start organizing income, expenses, and monthly budgets.",
};

export default function RegisterPage() {
  return (
    <main className="mx-auto grid min-h-[calc(100vh-80px)] max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2">
      <section>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">A clearer way to manage money</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">Make every peso easier to follow.</h1>
        <p className="mt-4 max-w-lg text-base leading-7 text-slate-600">Create your account to keep transactions organized, set monthly category limits, and understand where your money is going.</p>
        <ul className="mt-8 space-y-3 text-sm font-medium text-slate-700">
          <li className="flex gap-3"><span className="text-emerald-700">✓</span> Separate income and expense records</li>
          <li className="flex gap-3"><span className="text-emerald-700">✓</span> Monthly budgets with spending progress</li>
          <li className="flex gap-3"><span className="text-emerald-700">✓</span> Private workspace for your account</li>
        </ul>
      </section>
      <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <h2 className="text-2xl font-bold text-slate-950">Create your account</h2>
        <p className="mt-2 text-sm text-slate-600">It only takes a moment to get started.</p>
        <div className="mt-7"><RegisterForm /></div>
        <p className="mt-6 text-center text-sm text-slate-600">Already registered? <Link href="/login" className="font-bold text-emerald-800 hover:underline">Log in</Link></p>
      </section>
    </main>
  );
}
