"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Field } from "@/components/form-field";
import { BloodGroupSelect } from "@/components/blood-group-select";
import { LocationSelect } from "@/components/location-select";
import { useAuth } from "@/lib/auth-context";
import { uploadImage } from "@/lib/api";

type Errors = Partial<Record<"name" | "email" | "bloodGroup" | "district" | "upazila" | "password" | "confirm", string>>;

export default function RegisterPage() {
  const { user, register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", bloodGroup: "", district: "", upazila: "", password: "", confirm: "" });
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (user) router.replace("/dashboard"); }, [user, router]);

  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.bloodGroup) e.bloodGroup = "Select your blood group";
    if (!form.district) e.district = "Select your district";
    if (!form.upazila) e.upazila = "Select your upazila";
    if (form.password.length < 6) e.password = "Use at least 6 characters";
    if (form.confirm !== form.password) e.confirm = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    try {
      const avatar = avatarFile ? await uploadImage(avatarFile) : "";
      await register({ name: form.name, email: form.email, bloodGroup: form.bloodGroup, district: form.district, upazila: form.upazila, password: form.password, avatar });
      toast.success("Account created. Welcome to Rokto!");
      router.replace("/dashboard");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <h1 className="text-3xl font-bold">Create your donor account</h1>
      <p className="mt-2 text-sm text-muted-foreground">Your blood group and location help us show you requests you can answer.</p>
      <Card className="mt-6"><CardContent className="p-6">
        <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate>
          <Field label="Full name" htmlFor="name" error={errors.name}><Input id="name" value={form.name} onChange={(e) => set("name")(e.target.value)} autoComplete="name" /></Field>
          <Field label="Email" htmlFor="email" error={errors.email}><Input id="email" type="email" value={form.email} onChange={(e) => set("email")(e.target.value)} autoComplete="email" /></Field>
          <Field label="Avatar (optional)" htmlFor="avatar" className="sm:col-span-2">
            <Input id="avatar" type="file" accept="image/*" onChange={(e) => setAvatarFile(e.target.files?.[0] ?? null)} />
          </Field>
          <Field label="Blood group" htmlFor="bloodGroup" error={errors.bloodGroup} className="sm:col-span-2">
            <BloodGroupSelect id="bloodGroup" value={form.bloodGroup} onChange={set("bloodGroup")} />
          </Field>
          <LocationSelect
            district={form.district} upazila={form.upazila}
            onChange={(v) => setForm((f) => ({ ...f, ...v }))}
            errors={{ district: errors.district, upazila: errors.upazila }}
          />
          <Field label="Password" htmlFor="password" error={errors.password}><Input id="password" type="password" value={form.password} onChange={(e) => set("password")(e.target.value)} autoComplete="new-password" /></Field>
          <Field label="Confirm password" htmlFor="confirm" error={errors.confirm}><Input id="confirm" type="password" value={form.confirm} onChange={(e) => set("confirm")(e.target.value)} autoComplete="new-password" /></Field>
          <Button type="submit" className="sm:col-span-2 bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-red-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-lg" disabled={busy}>{busy && <Loader2 className="animate-spin" />} Create account</Button>
        </form>
      </CardContent></Card>
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Already registered? <Link href="/login" className="font-semibold text-red-600 hover:underline">Log in</Link>
      </p>
    </div>
  );
}
