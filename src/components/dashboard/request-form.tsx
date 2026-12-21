"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Field } from "@/components/form-field";
import { BloodGroupSelect } from "@/components/blood-group-select";
import { LocationSelect } from "@/components/location-select";
import { useAuth } from "@/lib/auth-context";
import type { DonationRequest } from "@/lib/types";

const empty = {
  recipientName: "", recipientDistrict: "", recipientUpazila: "", hospitalName: "", fullAddress: "",
  bloodGroup: "", donationDate: "", donationTime: "", requestMessage: "",
};
type FormState = typeof empty;

export function RequestForm({ initial, submitLabel, onSubmit }: { initial?: DonationRequest; submitLabel: string; onSubmit: (v: FormState) => Promise<void> }) {
  const { user } = useAuth();
  const [f, setF] = useState<FormState>(initial ? {
    recipientName: initial.recipientName, recipientDistrict: initial.recipientDistrict, recipientUpazila: initial.recipientUpazila,
    hospitalName: initial.hospitalName, fullAddress: initial.fullAddress, bloodGroup: initial.bloodGroup,
    donationDate: initial.donationDate, donationTime: initial.donationTime, requestMessage: initial.requestMessage,
  } : empty);
  const [busy, setBusy] = useState(false);
  const blocked = user?.status === "blocked";
  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.bloodGroup || !f.recipientDistrict || !f.recipientUpazila) return toast.error("Select the blood group, district and upazila.");
    setBusy(true);
    try {
      await onSubmit(f);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="max-w-3xl"><CardContent className="p-6">
      {blocked && <p className="mb-4 rounded-md border border-rose-300 bg-rose-50 p-3 text-sm text-rose-900">Your account is blocked, so you can&apos;t create or change requests.</p>}
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <Field label="Requester name" htmlFor="rn"><Input id="rn" value={initial?.requesterName ?? user?.name ?? ""} readOnly /></Field>
        <Field label="Requester email" htmlFor="re"><Input id="re" value={initial?.requesterEmail ?? user?.email ?? ""} readOnly /></Field>
        <Field label="Recipient name" htmlFor="recipient" className="sm:col-span-2"><Input id="recipient" required value={f.recipientName} onChange={set("recipientName")} /></Field>
        <LocationSelect
          district={f.recipientDistrict} upazila={f.recipientUpazila}
          onChange={(v) => setF({ ...f, recipientDistrict: v.district, recipientUpazila: v.upazila })}
          districtLabel="Recipient district" upazilaLabel="Recipient upazila"
        />
        <Field label="Hospital name" htmlFor="hospital"><Input id="hospital" required placeholder="Dhaka Medical College Hospital" value={f.hospitalName} onChange={set("hospitalName")} /></Field>
        <Field label="Full address" htmlFor="address"><Input id="address" required placeholder="Zahir Raihan Rd, Dhaka" value={f.fullAddress} onChange={set("fullAddress")} /></Field>
        <Field label="Blood group" htmlFor="bg" className="sm:col-span-2"><BloodGroupSelect id="bg" value={f.bloodGroup} onChange={(v) => setF({ ...f, bloodGroup: v })} /></Field>
        <Field label="Donation date" htmlFor="date"><Input id="date" type="date" required value={f.donationDate} onChange={set("donationDate")} /></Field>
        <Field label="Donation time" htmlFor="time"><Input id="time" type="time" required value={f.donationTime} onChange={set("donationTime")} /></Field>
        <Field label="Why is blood needed?" htmlFor="msg" className="sm:col-span-2"><Textarea id="msg" required rows={5} value={f.requestMessage} onChange={set("requestMessage")} /></Field>
        <Button type="submit" className="sm:col-span-2" disabled={busy || blocked}>{busy && <Loader2 className="animate-spin" />} {submitLabel}</Button>
      </form>
    </CardContent></Card>
  );
}
