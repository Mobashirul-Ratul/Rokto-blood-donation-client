"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Pencil } from "lucide-react";
import { PageTitle } from "@/components/page-title";
import { Field } from "@/components/form-field";
import { BloodGroupSelect } from "@/components/blood-group-select";
import { LocationSelect } from "@/components/location-select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/lib/auth-context";
import { api, uploadImage } from "@/lib/api";
import type { User } from "@/lib/types";

export default function ProfilePage() {
  const { user, refresh } = useAuth();
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState({ name: user?.name ?? "", bloodGroup: user?.bloodGroup ?? "", district: user?.district ?? "", upazila: user?.upazila ?? "" });
  const [file, setFile] = useState<File | null>(null);

  if (!user) return null;

  const reset = () => {
    setF({ name: user.name, bloodGroup: user.bloodGroup, district: user.district, upazila: user.upazila });
    setFile(null);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const avatar = file ? await uploadImage(file) : user.avatar;
      await api<User>("/users/me", { method: "PATCH", body: { ...f, avatar } });
      await refresh();
      toast.success("Profile updated");
      setEditing(false);
      setFile(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save profile");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageTitle title="Profile" description="Your details are used to match you with requests near you.">
        {!editing && <Button onClick={() => { reset(); setEditing(true); }}><Pencil /> Edit</Button>}
      </PageTitle>
      <Card className="max-w-3xl"><CardContent className="p-6">
        <div className="mb-6 flex items-center gap-4">
          <Avatar className="size-20"><AvatarImage src={user.avatar} alt="" /><AvatarFallback className="text-2xl">{user.name.charAt(0).toUpperCase()}</AvatarFallback></Avatar>
          <div><p className="text-lg font-semibold">{user.name}</p><p className="text-sm capitalize text-muted-foreground">{user.role}</p></div>
        </div>
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" htmlFor="pname"><Input id="pname" value={editing ? f.name : user.name} onChange={(e) => setF({ ...f, name: e.target.value })} disabled={!editing} required /></Field>
          <Field label="Email" htmlFor="pemail"><Input id="pemail" value={user.email} disabled /></Field>
          <Field label="Blood group" htmlFor="pbg"><BloodGroupSelect id="pbg" value={editing ? f.bloodGroup : user.bloodGroup} onChange={(v) => setF({ ...f, bloodGroup: v })} disabled={!editing} /></Field>
          <div className="hidden sm:block" />
          <LocationSelect
            district={editing ? f.district : user.district} upazila={editing ? f.upazila : user.upazila}
            onChange={(v) => setF({ ...f, ...v })} disabled={!editing}
          />
          {editing && <Field label="Change avatar" htmlFor="pavatar" className="sm:col-span-2"><Input id="pavatar" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} /></Field>}
          {editing && (
            <div className="flex gap-2 sm:col-span-2">
              <Button type="submit" disabled={busy || !f.district || !f.upazila}>{busy && <Loader2 className="animate-spin" />} Save changes</Button>
              <Button type="button" variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
            </div>
          )}
        </form>
      </CardContent></Card>
    </>
  );
}
