import Link from "next/link";
import { cn } from "@/lib/utils";

export function DropMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn('size-7', className)}>
      <defs>
        <linearGradient id="bloodGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF4D4D" />
          <stop offset="50%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
      </defs>

      <path
        d="M12 2.2c3.6 4.3 6.4 7.6 6.4 11.3a6.4 6.4 0 0 1-12.8 0C5.6 9.8 8.4 6.5 12 2.2Z"
        fill="url(#bloodGradient)"
      />

      <path
        d="M9 14.2a3.2 3.2 0 0 0 3 3.2"
        fill="none"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity=".9"
      />
    </svg>
  );
}

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2 font-display text-2xl font-bold tracking-tight", className)}>
      <DropMark className={light ? "text-accent" : "text-primary"} />
      <span className={light ? "text-white" : "text-foreground"}>Rokto</span>
    </Link>
  );
}

export function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("size-4", className)} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
    </svg>
  );
}
