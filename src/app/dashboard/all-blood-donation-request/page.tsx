"use client";
import { PageTitle } from "@/components/page-title";
import { RequireAuth } from "@/components/require-auth";
import { RequestsPanel } from "@/components/dashboard/requests-panel";
import { useAuth } from "@/lib/auth-context";

function Content() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  return (
    <>
      <PageTitle
        title="All blood donation requests"
        description={isAdmin ? "Manage every request on the platform." : "You can view all requests and update their status."}
      />
      <RequestsPanel endpoint="/donation-requests" canManage={isAdmin} emptyText="No donation requests have been created yet." />
    </>
  );
}

export default function AllRequestsPage() {
  return <RequireAuth roles={["admin", "volunteer"]}><Content /></RequireAuth>;
}
