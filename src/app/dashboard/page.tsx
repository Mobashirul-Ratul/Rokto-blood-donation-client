"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { RequestTable } from "@/components/dashboard/request-table";
import { StatsSection } from "@/components/dashboard/stats-section";
import { useApi } from "@/hooks/use-api";
import { useAuth } from "@/lib/auth-context";
import type { DonationRequest } from "@/lib/types";

function RecentRequests() {
  const { data, loading, reload } = useApi<DonationRequest[]>("/donation-requests/my/recent");
  if (loading) return <Skeleton className="h-40" />;
  if (!data?.length) return null; // hidden when the user has made no requests

  return (
    <Card className="overflow-hidden">
      <CardHeader><CardTitle>Your recent donation requests</CardTitle></CardHeader>
      <RequestTable rows={data} canManage onChanged={reload} />
      <div className="border-t p-4"><Button asChild variant="outline"><Link href="/dashboard/my-donation-requests">View my all request</Link></Button></div>
    </Card>
  );
}

export default function DashboardHome() {
  const { user } = useAuth();
  if (!user) return null;
  const staff = user.role === "admin" || user.role === "volunteer";

  return (
    <div className="space-y-8">
      <Card className="border-0 bg-ink text-white"><CardContent className="p-6 sm:p-8">
        <h1 className="text-2xl font-bold sm:text-3xl">Welcome back, {user.name}</h1>
        <p className="mt-2 max-w-xl text-sm text-white/70">
          {staff ? "Here is how the platform is doing today." : "Check on your requests below, or help someone who is waiting for a donor."}
        </p>
        {!staff && <Button asChild variant="accent" className="mt-5"><Link href="/donation-requests">Browse open requests</Link></Button>}
      </CardContent></Card>
      {staff && <StatsSection />}
      <RecentRequests />
    </div>
  );
}
