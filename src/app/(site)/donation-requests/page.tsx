"use client";
import { useState } from "react";
import { PageHeader } from "@/components/site-header";
import { RequestCard } from "@/components/home/latest-requests";
import { Pagination } from "@/components/pagination";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/hooks/use-api";
import type { DonationRequest, Paged } from "@/lib/types";

export default function PublicRequestsPage() {
  const [page, setPage] = useState(1);
  const { data, loading, error } = useApi<Paged<DonationRequest>>(`/donation-requests/public?page=${page}&limit=9`, false);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader title="Blood donation requests" description="These people are waiting for a donor. Open a request to see the details and offer to donate." />
      {loading && <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-52" />)}</div>}
      {error && <p className="text-sm text-destructive">{error}</p>}
      {data && !data.data.length && (
        <Card><CardContent className="p-10 text-center">
          <p className="font-medium">No pending requests right now.</p>
          <p className="mt-1 text-sm text-muted-foreground">Check back soon, or register so you can post a request yourself.</p>
        </CardContent></Card>
      )}
      {data && data.data.length > 0 && (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{data.data.map((r) => <RequestCard key={r._id} r={r} />)}</div>
          <div className="mt-6 rounded-lg border bg-card"><Pagination page={data.page} pages={data.pages} total={data.total} onPage={setPage} /></div>
        </>
      )}
    </div>
  );
}
