"use client";
import { useState } from "react";
import { cn, BLOOD_GROUPS } from "@/lib/utils";

const GIVES_TO: Record<string, string[]> = {
  "A+": ["A+", "AB+"],
  "A-": ["A+", "A-", "AB+", "AB-"],
  "B+": ["B+", "AB+"],
  "B-": ["B+", "B-", "AB+", "AB-"],
  "AB+": ["AB+"],
  "AB-": ["AB+", "AB-"],
  "O+": ["O+", "A+", "B+", "AB+"],
  "O-": [...BLOOD_GROUPS],
};

export function CompatibilityBoard() {
  const [selected, setSelected] = useState("O-");
  const gives = GIVES_TO[selected];
  const receives = BLOOD_GROUPS.filter((g) => GIVES_TO[g].includes(selected));

  return (
    <div id="types" className="rounded-xl border border-white/15 bg-ink-soft p-5 sm:p-6">
      <h2 className="font-display text-xl font-bold text-white">Pick a blood type</h2>
      <p className="mt-1 text-sm text-white/70">See who it can give to, and who can give to it.</p>

      <div className="mt-5 grid grid-cols-4 gap-2" role="radiogroup" aria-label="Blood type">
        {BLOOD_GROUPS.map((g) => {
          const isSel = g === selected;
          const isRecipient = gives.includes(g) && !isSel;
          return (
            <button
              key={g}
              role="radio"
              aria-checked={isSel}
              onClick={() => setSelected(g)}
              className={cn(
                "h-16 rounded-lg border font-display text-xl font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer",
                isSel && "border-primary bg-primary text-white",
                isRecipient && "border-accent bg-accent text-accent-foreground",
                !isSel && !isRecipient && "border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
              )}
            >
              {g}
            </button>
          );
        })}
      </div>

      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex gap-3">
          <dt className="w-24 shrink-0 text-white/60">{selected} gives to</dt>
          <dd className="font-semibold text-accent">{gives.join(", ")}</dd>
        </div>
        <div className="flex gap-3">
          <dt className="w-24 shrink-0 text-white/60">{selected} receives from</dt>
          <dd className="font-semibold text-white">{receives.join(", ")}</dd>
        </div>
      </dl>
      <p className="mt-4 text-xs text-white/50">Red marks your pick; yellow marks who it can give red cells to.</p>
    </div>
  );
}
