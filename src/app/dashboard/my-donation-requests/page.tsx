"use client";
import { PageTitle } from "@/components/page-title";
import { RequestsPanel } from "@/components/dashboard/requests-panel";

export default function MyRequestsPage() {
  return (
    <>
      <PageTitle title="My donation requests" description="Requests you created. Mark an in-progress request as done or canceled once the donation is settled." />
      <RequestsPanel endpoint="/donation-requests/my" canManage emptyText="You haven't created any requests yet." />
    </>
  );
}
