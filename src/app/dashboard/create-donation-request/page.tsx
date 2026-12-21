"use client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { PageTitle } from "@/components/page-title";
import { RequestForm } from "@/components/dashboard/request-form";
import { api } from "@/lib/api";

export default function CreateRequestPage() {
  const router = useRouter();
  return (
    <>
      <PageTitle title="Create donation request" description="Tell donors who needs blood, where, and when. Your request starts as pending." />
      <RequestForm
        submitLabel="Request"
        onSubmit={async (v) => {
          await api("/donation-requests", { method: "POST", body: v });
          toast.success("Donation request created");
          router.push("/dashboard/my-donation-requests");
        }}
      />
    </>
  );
}
