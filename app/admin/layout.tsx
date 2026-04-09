import { AppShell } from "@/components/app-shell";
import { AdminThemeProvider } from "@/components/providers/admin-theme-provider";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/");
  if (!session.user || session.user.role !== "admin") redirect("/");

  return (
    <AdminThemeProvider defaultTheme="dark">
      <AppShell user={{ name: session.user.name, email: session.user.email }}>
        {children}
      </AppShell>
    </AdminThemeProvider>
  );
}
