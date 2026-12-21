import { cn } from "@/lib/utils";

export function BloodBadge({ group, className }: { group: string; className?: string }) {
  return (
    <span className={cn("inline-flex min-w-10 items-center justify-center rounded-md bg-primary px-2 py-1 font-display text-sm font-bold text-primary-foreground", className)}>
      {group}
    </span>
  );
}
