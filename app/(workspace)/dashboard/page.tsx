import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { auth } from "@/auth";
import DashboardClient from "@/components/DashboardClient";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Review monthly income, expenses, activity, and budget progress in SpendSmart.",
};

async function DashboardContent() {
  // Auth.js may use cryptographic randomness while creating/reading a session.
  // Mark this route segment as request-time work before calling auth().
  await connection();
  const session = await auth();
  return <DashboardClient name={session?.user?.name ?? "there"} />;
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<p className="py-10 text-sm text-slate-500" aria-busy="true">Loading your dashboard…</p>}>
      <DashboardContent />
    </Suspense>
  );
}
