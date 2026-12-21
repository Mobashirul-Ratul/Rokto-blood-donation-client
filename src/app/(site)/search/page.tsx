"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Download, Loader2, Mail, MapPin, Search, UserX } from "lucide-react";
import { PageHeader } from "@/components/site-header";
import { BloodGroupSelect } from "@/components/blood-group-select";
import { LocationSelect } from "@/components/location-select";
import { BloodBadge } from "@/components/blood-badge";
import { Field } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { api } from "@/lib/api";
import type { User } from "@/lib/types";

type Donor = Pick<User, "_id" | "name" | "email" | "avatar" | "bloodGroup" | "district" | "upazila">;

export default function SearchPage() {
  const [f, setF] = useState({ bloodGroup: "", district: "", upazila: "" });
  const [donors, setDonors] = useState<Donor[] | null>(null);
  const [busy, setBusy] = useState(false);

  const onSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.bloodGroup && !f.district) {
      toast.error("Choose a blood group or a district to search.");
      return;
    }
    setBusy(true);
    try {
      const qs = new URLSearchParams(Object.entries(f).filter(([, v]) => v)).toString();
      setDonors(await api<Donor[]>(`/donors/search?${qs}`, { auth: false }));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Search failed");
    } finally {
      setBusy(false);
    }
  };

  const downloadPdf = async () => {
    if (!donors?.length) return;
    const [{ default: jsPDF }, { default: autoTable }] = await Promise.all([import("jspdf"), import("jspdf-autotable")]);
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Rokto – Donor search results", 14, 18);
    doc.setFontSize(10);
    const filters = [f.bloodGroup, f.upazila, f.district].filter(Boolean).join(", ");
    doc.text(`Filters: ${filters || "none"}   |   ${new Date().toLocaleDateString("en-GB")}`, 14, 25);
    autoTable(doc, {
      startY: 31,
      head: [["Name", "Email", "Blood group", "District", "Upazila"]],
      body: donors.map((d) => [d.name, d.email, d.bloodGroup, d.district, d.upazila]),
      headStyles: { fillColor: [168, 16, 43] },
    });
    doc.save("donor-search-results.pdf");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader title="Search donors" description="Filter by blood group and location. Only active donors appear in the results." />
      <Card><CardContent className="p-6">
        <form onSubmit={onSearch} className="grid gap-4 md:grid-cols-4 md:items-end">
          <Field label="Blood group" htmlFor="sbg"><BloodGroupSelect id="sbg" value={f.bloodGroup} onChange={(v) => setF({ ...f, bloodGroup: v })} /></Field>
          <LocationSelect district={f.district} upazila={f.upazila} onChange={(v) => setF({ ...f, ...v })} />
          <Button type="submit" disabled={busy}>{busy ? <Loader2 className="animate-spin" /> : <Search />} Search</Button>
        </form>
      </CardContent></Card>

      {donors && (
        <section className="mt-10" aria-live="polite">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold">{donors.length} {donors.length === 1 ? "donor" : "donors"} found</h2>
            {donors.length > 0 && <Button variant="outline" onClick={downloadPdf}><Download /> Download PDF</Button>}
          </div>
          {donors.length === 0 ? (
            <Card><CardContent className="flex flex-col items-center gap-2 p-10 text-center">
              <UserX className="size-8 text-muted-foreground" />
              <p className="font-medium">No donors match these filters.</p>
              <p className="text-sm text-muted-foreground">Try a nearby upazila or remove the location to widen the search.</p>
            </CardContent></Card>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {donors.map((d) => (
                <Card key={d._id} className="h-full"><CardContent className="flex h-full items-center gap-4 p-5">
                  <Avatar className="size-14"><AvatarImage src={d.avatar} alt="" /><AvatarFallback>{d.name.charAt(0).toUpperCase()}</AvatarFallback></Avatar>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="truncate font-semibold">{d.name}</p>
                    <p className="flex items-center gap-1.5 truncate text-xs text-muted-foreground"><Mail className="size-3.5 shrink-0" /> {d.email}</p>
                    <p className="flex items-center gap-1.5 truncate text-xs text-muted-foreground"><MapPin className="size-3.5 shrink-0" /> {d.upazila}, {d.district}</p>
                  </div>
                  <BloodBadge group={d.bloodGroup} />
                </CardContent></Card>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
