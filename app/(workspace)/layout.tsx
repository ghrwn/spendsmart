import type { ReactNode } from "react";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/auth";
import WorkspaceNav from "@/components/WorkspaceNav";

async function ProtectedWorkspace({ children }: { children: ReactNode }) {
  await connection();
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col bg-slate-50 lg:flex-row">
      <WorkspaceNav />
      <div className="min-w-0 flex-1 px-5 py-8 sm:px-8 sm:py-10">
        {children}
      </div>
    </main>
  );
}

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto min-h-[60vh] max-w-7xl px-5 py-12 sm:px-8" aria-busy="true">
          <div className="h-8 w-48 animate-pulse rounded bg-slate-200" />
          <div className="mt-5 h-4 w-80 max-w-full animate-pulse rounded bg-slate-100" />
        </div>
      }
    >
      <ProtectedWorkspace>{children}</ProtectedWorkspace>
    </Suspense>
  );
}
