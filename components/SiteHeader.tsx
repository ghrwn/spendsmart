import Link from "next/link";
import { connection } from "next/server";
import { auth, signOut } from "@/auth";

async function signOutAction() {
  "use server";
  await signOut({ redirectTo: "/" });
}

export default async function SiteHeader() {
  await connection();
  const session = await auth();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3 rounded-lg" aria-label="SpendSmart home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 text-lg font-black text-white">
            S
          </span>
          <span>
            <span className="block text-lg font-extrabold tracking-tight text-slate-900">SpendSmart</span>
            <span className="block text-[11px] font-medium tracking-wide text-slate-700">PERSONAL FINANCE</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-2 text-sm font-semibold">
          {session?.user ? (
            <>
              <Link href="/dashboard" className="rounded-lg px-3 py-2 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800">Dashboard</Link>
              <Link href="/transactions" className="rounded-lg px-3 py-2 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800">Transactions</Link>
              <Link href="/budgets" className="rounded-lg px-3 py-2 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800">Budgets</Link>
              <Link href="/profile" className="rounded-lg px-3 py-2 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800">Profile</Link>
              <form action={signOutAction}>
                <button type="submit" className="rounded-full border border-slate-300 px-4 py-2 text-slate-700 transition hover:border-emerald-700 hover:bg-emerald-50 hover:text-emerald-900">
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-full px-4 py-2 text-slate-700 hover:bg-slate-100">Log in</Link>
              <Link href="/register" className="rounded-full bg-emerald-900 px-5 py-2.5 text-white shadow-sm transition hover:bg-emerald-950">
                Create free account
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
