"use client";
import { useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Pagination } from "@/components/pagination";
import { RequestTable } from "@/components/dashboard/request-table";
import { useApi } from "@/hooks/use-api";
import type { DonationRequest, Paged } from "@/lib/types";

// Paginated + status-filtered list used by "My donation requests" and "All blood donation requests"
export function RequestsPanel({ endpoint, canManage, emptyText }: { endpoint: string; canManage: boolean; emptyText: string }) {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("all");
  const qs = `page=${page}&limit=10${status !== "all" ? `&status=${status}` : ""}`;
  const { data, loading, error, reload } = useApi<Paged<DonationRequest>>(`${endpoint}?${qs}`);

  return (
    <div className="space-y-4">
      <div className="w-full max-w-48">
        <Select value={status} onValueChange={(v) => { setStatus(v); setPage(1); }}>
          <SelectTrigger aria-label="Filter by status"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="inprogress">In progress</SelectItem>
            <SelectItem value="done">Done</SelectItem>
            <SelectItem value="canceled">Canceled</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Card className="overflow-hidden">
        {loading && <div className="space-y-3 p-5">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-10" />)}</div>}
        {error && <p className="p-6 text-sm text-destructive">{error}</p>}
        {data && data.data.length === 0 && (
          <div className="p-10 text-center">
            <p className="font-medium">{status === "all" ? emptyText : `No ${status} requests.`}</p>
            {status === "all" && endpoint.includes("/my") && <Button asChild className="mt-4"><Link href="/dashboard/create-donation-request">Create a request</Link></Button>}
          </div>
        )}
        {data && data.data.length > 0 && (
          <>
            <RequestTable rows={data.data} canManage={canManage} onChanged={reload} />
            <Pagination page={data.page} pages={data.pages} total={data.total} onPage={setPage} />
          </>
        )}
      </Card>
    </div>
  );
}
