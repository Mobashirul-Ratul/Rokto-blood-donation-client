import { RequireAuth } from "@/components/require-auth";
import { DashboardShell } from "@/components/dashboard/shell";

export const metadata = { title: "Dashboard" };

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth>
      <DashboardShell>{children}</DashboardShell>
    </RequireAuth>
  );
}
