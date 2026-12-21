"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Field } from "@/components/form-field";

interface District { id: string; name: string }
interface Upazila { id: string; district_id: string; name: string }

// Keeps district + upazila selects in sync. Values are the *names* (what the API stores).
export function LocationSelect({
  district, upazila, onChange, disabled, districtLabel = "District", upazilaLabel = "Upazila", errors,
}: {
  district: string;
  upazila: string;
  onChange: (v: { district: string; upazila: string }) => void;
  disabled?: boolean;
  districtLabel?: string;
  upazilaLabel?: string;
  errors?: { district?: string; upazila?: string };
}) {
  const [districts, setDistricts] = useState<District[]>([]);
  const [upazilas, setUpazilas] = useState<Upazila[]>([]);

  useEffect(() => {
    api<District[]>("/locations/districts", { auth: false }).then(setDistricts).catch(() => {});
  }, []);

  const districtId = districts.find((d) => d.name === district)?.id;
  useEffect(() => {
    if (!districtId) { setUpazilas([]); return; }
    api<Upazila[]>(`/locations/upazilas?districtId=${districtId}`, { auth: false }).then(setUpazilas).catch(() => {});
  }, [districtId]);

  return (
    <>
      <Field label={districtLabel} htmlFor="district" error={errors?.district}>
        <Select value={district || undefined} onValueChange={(v) => onChange({ district: v, upazila: "" })} disabled={disabled}>
          <SelectTrigger id="district"><SelectValue placeholder="Select district" /></SelectTrigger>
          <SelectContent>
            {districts.map((d) => <SelectItem key={d.id} value={d.name}>{d.name}</SelectItem>)}
          </SelectContent>
        </Select>
      </Field>
      <Field label={upazilaLabel} htmlFor="upazila" error={errors?.upazila}>
        <Select value={upazila || undefined} onValueChange={(v) => onChange({ district, upazila: v })} disabled={disabled || !district}>
          <SelectTrigger id="upazila"><SelectValue placeholder={district ? "Select upazila" : "Select a district first"} /></SelectTrigger>
          <SelectContent>
            {upazilas.map((u) => <SelectItem key={u.id} value={u.name}>{u.name}</SelectItem>)}
          </SelectContent>
        </Select>
      </Field>
    </>
  );
}
