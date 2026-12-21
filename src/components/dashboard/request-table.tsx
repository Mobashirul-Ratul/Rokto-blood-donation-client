"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Check, Eye, MoreHorizontal, Pencil, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { BloodBadge } from "@/components/blood-badge";
import { StatusBadge } from "@/components/status-badge";
import { api } from "@/lib/api";
import { formatDate, formatTime } from "@/lib/utils";
import type { DonationRequest } from "@/lib/types";

// canManage = edit + delete allowed (owner / admin). Status buttons + view are always available.
export function RequestTable({ rows, canManage, onChanged }: { rows: DonationRequest[]; canManage: boolean; onChanged: () => void }) {
  const [toDelete, setToDelete] = useState<DonationRequest | null>(null);

  const setStatus = async (id: string, status: "done" | "canceled") => {
    try {
      await api(`/donation-requests/${id}/status`, { method: "PATCH", body: { status } });
      toast.success(status === "done" ? "Marked as done" : "Request canceled");
      onChanged();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Update failed");
    }
  };

  const confirmDelete = async () => {
    if (!toDelete) return;
    try {
      await api(`/donation-requests/${toDelete._id}`, { method: "DELETE" });
      toast.success("Request deleted");
      onChanged();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Delete failed");
    } finally {
      setToDelete(null);
    }
  };

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Recipient</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Time</TableHead>
            <TableHead>Blood</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Donor</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r._id}>
              <TableCell className="font-medium">{r.recipientName}</TableCell>
              <TableCell className="whitespace-nowrap">{r.recipientUpazila}, {r.recipientDistrict}</TableCell>
              <TableCell className="whitespace-nowrap">{formatDate(r.donationDate)}</TableCell>
              <TableCell className="whitespace-nowrap">{formatTime(r.donationTime)}</TableCell>
              <TableCell><BloodBadge group={r.bloodGroup} /></TableCell>
              <TableCell>
                <div className="flex flex-col items-start gap-2">
                  <StatusBadge status={r.status} />
                  {r.status === "inprogress" && (
                    <div className="flex gap-1.5">
                      <Button size="sm" variant="outline" onClick={() => setStatus(r._id, "done")}><Check /> Done</Button>
                      <Button size="sm" variant="outline" onClick={() => setStatus(r._id, "canceled")}><X /> Cancel</Button>
                    </div>
                  )}
                </div>
              </TableCell>
              <TableCell className="text-xs">
                {r.status === "inprogress" && r.donor ? <><p className="font-medium">{r.donor.name}</p><p className="text-muted-foreground">{r.donor.email}</p></> : <span className="text-muted-foreground">–</span>}
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" aria-label={`Actions for ${r.recipientName}`}><MoreHorizontal /></Button></DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild><Link href={`/donation-requests/${r._id}`}><Eye /> View</Link></DropdownMenuItem>
                    {canManage && <DropdownMenuItem asChild><Link href={`/dashboard/edit-donation-request/${r._id}`}><Pencil /> Edit</Link></DropdownMenuItem>}
                    {canManage && <DropdownMenuItem className="text-destructive" onSelect={() => setToDelete(r)}><Trash2 /> Delete</DropdownMenuItem>}
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <AlertDialog open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this request?</AlertDialogTitle>
            <AlertDialogDescription>The request for {toDelete?.recipientName} will be removed permanently. This can&apos;t be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep request</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>Delete request</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
