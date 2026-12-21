import { Badge } from "@/components/ui/badge";

export function StatusBadge({ status }: { status: "pending" | "inprogress" | "done" | "canceled" | "active" | "blocked" }) {
  return <Badge variant={status} className="capitalize">{status}</Badge>;
}
