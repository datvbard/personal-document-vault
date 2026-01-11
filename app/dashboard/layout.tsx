import { AppShell } from "@/components/layout/app-shell";

/**
 * Dashboard layout wrapper using AppShell
 * Provides consistent sidebar/header across all dashboard pages
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
