"use client";
import { use } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { PageTitle } from "@/components/page-title";
import { RequestForm } from "@/components/dashboard/request-form";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/hooks/use-api";
import { api } from "@/lib/api";
import type { DonationRequest } from "@/lib/types";

export default function EditRequestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { data, loading, error } = useApi<DonationRequest>(`/donation-requests/${id}`);

  return (
    <>
      <PageTitle title="Edit donation request" />
      {loading && <Skeleton className="h-96 max-w-3xl" />}
      {error && <p className="text-sm text-destructive">{error}</p>}
      {data && (
        <RequestForm
          initial={data}
          submitLabel="Update donation request"
          onSubmit={async (v) => {
            await api(`/donation-requests/${id}`, { method: "PATCH", body: v });
            toast.success("Donation request updated");
            router.back();
          }}
        />
      )}
    </>
  );
}
