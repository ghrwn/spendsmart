import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to your SpendSmart personal finance workspace.",
};

interface LoginPageProps {
  searchParams: Promise<{ created?: string }>;
}

async function LoginContent({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  return (
    <main className="mx-auto grid min-h-[calc(100vh-80px)] max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2">
      <section>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Welcome back</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">Your money, in focus.</h1>
        <p className="mt-4 max-w-lg text-base leading-7 text-slate-600">Sign in to review your latest activity, understand your monthly spending, and keep your budgets on track.</p>
        <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-slate-600">
          <span className="rounded-full bg-emerald-50 px-4 py-2 text-emerald-900">Private account</span>
          <span className="rounded-full bg-slate-100 px-4 py-2">Monthly overview</span>
          <span className="rounded-full bg-slate-100 px-4 py-2">Budget tracking</span>
        </div>
      </section>
      <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <h2 className="text-2xl font-bold text-slate-950">Sign in</h2>
        <p className="mt-2 text-sm text-slate-600">Use the email and password linked to your account.</p>
        {params.created === "1" && <p role="status" className="mt-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">Your account is ready. Sign in to continue.</p>}
        <div className="mt-7"><LoginForm /></div>
        <p className="mt-6 text-center text-sm text-slate-600">New to SpendSmart? <Link href="/register" className="font-bold text-emerald-800 hover:underline">Create an account</Link></p>
      </section>
    </main>
  );
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-5 py-16 text-sm text-slate-500" aria-busy="true">Loading sign-in…</div>}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}
