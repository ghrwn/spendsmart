import type { Metadata } from "next";
import { auth } from "@/auth";
import ProfileWorkspace from "@/components/ProfileWorkspace";

export const metadata: Metadata = {
  title: "Profile",
  description: "Manage your SpendSmart account profile.",
};

export default async function ProfilePage() {
  const session = await auth();
  return (
    <ProfileWorkspace
      initialName={session?.user?.name ?? ""}
      initialEmail={session?.user?.email ?? ""}
    />
  );
}
