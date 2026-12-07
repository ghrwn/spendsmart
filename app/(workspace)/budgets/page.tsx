import type { Metadata } from "next";
import BudgetWorkspace from "@/components/BudgetWorkspace";

export const metadata: Metadata = {
  title: "Monthly budgets",
  description: "Set, edit, and track monthly category spending limits in SpendSmart.",
};

export default function BudgetsPage() {
  return <BudgetWorkspace />;
}
