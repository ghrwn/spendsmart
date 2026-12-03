import type { Metadata } from "next";
import TransactionWorkspace from "@/components/TransactionWorkspace";

export const metadata: Metadata = {
  title: "Transactions",
  description: "Create, review, update, and delete your SpendSmart income and expense transactions.",
};

export default function TransactionsPage() {
  return <TransactionWorkspace />;
}
