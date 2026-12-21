"use client";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { HandCoins, Loader2 } from "lucide-react";
import { RequireAuth } from "@/components/require-auth";
import { PageHeader } from "@/components/site-header";
import { Pagination } from "@/components/pagination";
import { Field } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useApi } from "@/hooks/use-api";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import type { Funding, Paged } from "@/lib/types";

function Content() {
  const [page, setPage] = useState(1);
  const { data, loading, reload } = useApi<Paged<Funding>>(`/funding?page=${page}&limit=10`);
  const [amount, setAmount] = useState("10");
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const handled = useRef(false);

  // Returning from Stripe: confirm the session once, then clean the URL
  useEffect(() => {
    if (handled.current) return;
    const sp = new URLSearchParams(window.location.search);
    const sessionId = sp.get("session_id");
    if (sp.get("canceled")) toast.info("Payment canceled. You were not charged.");
    if (sessionId) {
      handled.current = true;
      api("/funding/confirm", { method: "POST", body: { sessionId } })
        .then(() => { toast.success("Thank you for your contribution!"); reload(); })
        .catch((e) => toast.error(e instanceof Error ? e.message : "Could not confirm payment"));
    }
    if (sessionId || sp.get("canceled")) window.history.replaceState(null, "", "/funding");
  }, [reload]);

  const pay = async () => {
    const value = Number(amount);
    if (!Number.isFinite(value) || value < 1) return toast.error("Enter an amount of at least 1.");
    setBusy(true);
    try {
      const { url } = await api<{ url: string }>("/funding/checkout-session", { method: "POST", body: { amount: value } });
      window.location.href = url;
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not start payment");
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageHeader title="Funding" description="Contributions from our community keep Rokto free for donors and families." />
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button size="lg"><HandCoins /> Give fund</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Give fund</DialogTitle>
              <DialogDescription>You will be taken to Stripe to pay securely. Amounts are in USD.</DialogDescription>
            </DialogHeader>
            <Field label="Amount (USD)" htmlFor="amount"><Input id="amount" type="number" min={1} value={amount} onChange={(e) => setAmount(e.target.value)} /></Field>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={pay} disabled={busy}>{busy && <Loader2 className="animate-spin" />} Continue to payment</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Amount</TableHead><TableHead>Date</TableHead></TableRow></TableHeader>
          <TableBody>
            {loading && Array.from({ length: 4 }).map((_, i) => <TableRow key={i}><TableCell colSpan={3}><Skeleton className="h-5" /></TableCell></TableRow>)}
            {!loading && data?.data.length === 0 && <TableRow><TableCell colSpan={3} className="py-10 text-center text-muted-foreground">No funds yet. Be the first to contribute.</TableCell></TableRow>}
            {data?.data.map((f) => (
              <TableRow key={f._id}>
                <TableCell className="font-medium">{f.userName}</TableCell>
                <TableCell>{f.currency.toUpperCase()} {f.amount.toLocaleString()}</TableCell>
                <TableCell>{formatDate(f.createdAt)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {data && <Pagination page={data.page} pages={data.pages} total={data.total} onPage={setPage} />}
      </Card>
    </div>
  );
}

export default function FundingPage() {
  return <RequireAuth><Content /></RequireAuth>;
}
