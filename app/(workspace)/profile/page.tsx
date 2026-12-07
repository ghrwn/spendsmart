import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { auth } from "@/auth";
import ProfileWorkspace from "@/components/ProfileWorkspace";

export const metadata: Metadata = {
  title: "Profile",
  description: "Manage your SpendSmart account profile.",
};

async function ProfileContent() {
  await connection();
  const session = await auth();
  return (
    <ProfileWorkspace
      initialName={session?.user?.name ?? ""}
      initialEmail={session?.user?.email ?? ""}
    />
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<p className="py-10 text-sm text-slate-500" aria-busy="true">Loading your profile…</p>}>
      <ProfileContent />
    </Suspense>
  );
}
