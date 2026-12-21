import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold", {
  variants: {
    variant: {
      default: "border-transparent bg-primary text-primary-foreground",
      secondary: "border-transparent bg-secondary text-secondary-foreground",
      outline: "text-foreground",
      pending: "border-amber-300 bg-amber-50 text-amber-900",
      inprogress: "border-sky-300 bg-sky-50 text-sky-900",
      done: "border-emerald-300 bg-emerald-50 text-emerald-900",
      canceled: "border-rose-300 bg-rose-50 text-rose-900",
      active: "border-emerald-300 bg-emerald-50 text-emerald-900",
      blocked: "border-rose-300 bg-rose-50 text-rose-900",
    },
  },
  defaultVariants: { variant: "default" },
});

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
export { Badge, badgeVariants };
