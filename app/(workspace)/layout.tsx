import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/auth";
import WorkspaceNav from "@/components/WorkspaceNav";

export default async function WorkspaceLayout({ children }: { children: ReactNode }) {
  await connection();
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col bg-slate-50 lg:flex-row">
      <WorkspaceNav />
      <div className="min-w-0 flex-1 px-5 py-8 sm:px-8 sm:py-10">{children}</div>
    </main>
  );
}
