import AuthTabs from "@/components/auth/auth-tabs";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Page() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (session && session.user.role === "admin") redirect("/admin");
  return <AuthTabs />;
}
