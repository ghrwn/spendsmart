import type { Metadata } from "next";
import { auth } from "@/auth";
import DashboardClient from "@/components/DashboardClient";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Review monthly income, expenses, activity, and budget progress in SpendSmart.",
};

export default async function DashboardPage() {
  const session = await auth();
  return <DashboardClient name={session?.user?.name ?? "there"} />;
}
