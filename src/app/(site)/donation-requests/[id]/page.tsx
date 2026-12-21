"use client";
import { use, useState } from "react";
import { toast } from "sonner";
import { Building2, CalendarDays, Clock, Loader2, MapPin, MessageSquareText, User } from "lucide-react";
import { RequireAuth } from "@/components/require-auth";
import { BloodBadge } from "@/components/blood-badge";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field } from "@/components/form-field";
import { useApi } from "@/hooks/use-api";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import { formatDate, formatTime } from "@/lib/utils";
import type { DonationRequest } from "@/lib/types";

function Detail({ icon: Icon, label, children }: { icon: React.ElementType; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
      <div><p className="text-xs text-muted-foreground">{label}</p><p className="text-sm font-medium">{children}</p></div>
    </div>
  );
}

function Content({ id }: { id: string }) {
  const { user } = useAuth();
  const { data: r, loading, error, reload } = useApi<DonationRequest>(`/donation-requests/${id}`);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const confirm = async () => {
    setBusy(true);
    try {
      await api(`/donation-requests/${id}/donate`, { method: "PATCH" });
      toast.success("Thank you! The request is now in progress.");
      setOpen(false);
      reload();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not confirm donation");
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <div className="mx-auto max-w-3xl space-y-4 px-4 py-12"><Skeleton className="h-10 w-2/3" /><Skeleton className="h-72" /></div>;
  if (error || !r) return <p className="px-4 py-16 text-center text-sm text-destructive">{error || "Request not found"}</p>;

  const blocked = user?.status === "blocked";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Request for {r.recipientName}</h1>
        <div className="flex items-center gap-2"><BloodBadge group={r.bloodGroup} className="text-base" /><StatusBadge status={r.status} /></div>
      </div>
      <Card><CardContent className="grid gap-6 p-6 sm:grid-cols-2">
        <Detail icon={MapPin} label="Location">{r.recipientUpazila}, {r.recipientDistrict}</Detail>
        <Detail icon={Building2} label="Hospital">{r.hospitalName}</Detail>
        <Detail icon={MapPin} label="Full address">{r.fullAddress}</Detail>
        <Detail icon={CalendarDays} label="Donation date">{formatDate(r.donationDate)}</Detail>
        <Detail icon={Clock} label="Donation time">{formatTime(r.donationTime)}</Detail>
        <Detail icon={User} label="Requested by">{r.requesterName} ({r.requesterEmail})</Detail>
        <div className="sm:col-span-2"><Detail icon={MessageSquareText} label="Why blood is needed"><span className="whitespace-pre-wrap font-normal leading-relaxed">{r.requestMessage}</span></Detail></div>
        {r.donor && <div className="sm:col-span-2"><Detail icon={User} label="Donor">{r.donor.name} ({r.donor.email})</Detail></div>}
      </CardContent></Card>

      <div className="mt-6">
        {r.status === "pending" ? (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild><Button size="lg" disabled={blocked}>Donate</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirm your donation</DialogTitle>
                <DialogDescription>Your name and email will be shared with the requester so they can reach you.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Field label="Donor name" htmlFor="dn"><Input id="dn" value={user?.name ?? ""} readOnly /></Field>
                <Field label="Donor email" htmlFor="de"><Input id="de" value={user?.email ?? ""} readOnly /></Field>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button onClick={confirm} disabled={busy}>{busy && <Loader2 className="animate-spin" />} Confirm donation</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        ) : (
          <p className="text-sm text-muted-foreground">This request is {r.status === "inprogress" ? "already being handled by a donor" : r.status}, so it can&apos;t take new donors.</p>
        )}
        {blocked && <p className="mt-2 text-sm text-destructive">Your account is blocked, so you can&apos;t donate.</p>}
      </div>
    </div>
  );
}

export default function RequestDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <RequireAuth><Content id={id} /></RequireAuth>;
}
