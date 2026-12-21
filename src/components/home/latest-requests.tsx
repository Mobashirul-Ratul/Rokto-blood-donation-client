"use client";
import Link from "next/link";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { BloodBadge } from "@/components/blood-badge";
import { useApi } from "@/hooks/use-api";
import { formatDate, formatTime } from "@/lib/utils";
import type { DonationRequest, Paged } from "@/lib/types";

export function RequestCard({ r }: { r: DonationRequest }) {
  return (
    <Card className="flex h-full flex-col">
      <CardContent className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold leading-tight">{r.recipientName}</h3>
          <BloodBadge group={r.bloodGroup} />
        </div>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0" /> {r.recipientUpazila}, {r.recipientDistrict}</li>
          <li className="flex gap-2"><CalendarDays className="mt-0.5 size-4 shrink-0" /> {formatDate(r.donationDate)}</li>
          <li className="flex gap-2"><Clock className="mt-0.5 size-4 shrink-0" /> {formatTime(r.donationTime)}</li>
        </ul>
        <Button asChild variant="outline" className="mt-auto w-full"><Link href={`/donation-requests/${r._id}`}>View</Link></Button>
      </CardContent>
    </Card>
  );
}

export function LatestRequests() {
  const { data, loading, error } = useApi<Paged<DonationRequest>>("/donation-requests/public?limit=3", false);

  if (loading) return <div className="grid gap-5 md:grid-cols-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-52" />)}</div>;
  if (error) return <p className="text-sm text-muted-foreground">Requests could not be loaded right now. {error}</p>;
  if (!data?.data.length) {
    return (
      <Card><CardContent className="p-8 text-center">
        <p className="font-medium">No one is waiting on a donor right now.</p>
        <p className="mt-1 text-sm text-muted-foreground">Open requests will appear here as soon as they are posted.</p>
      </CardContent></Card>
    );
  }
  return <div className="grid gap-5 md:grid-cols-3">{data.data.map((r) => <RequestCard key={r._id} r={r} />)}</div>;
}
