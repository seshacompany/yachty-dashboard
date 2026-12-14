import { useEffect, useState } from "react";
import type {
  Payout,
  ReconcilePayoutPayload,
  ReconcilePayoutStatus,
} from "../types/payouts.types";
import { useReconcilePayout } from "./useReconcilePayout";

export function usePayoutReconcileForm(
  payout: Payout | null,
  open: boolean,
  onOpenChange: (open: boolean) => void,
) {
  const [selectedStatus, setSelectedStatus] =
    useState<ReconcilePayoutStatus>("completed");
  const [providerPayoutId, setProviderPayoutId] = useState("");
  const [failureReason, setFailureReason] = useState("");
  const [reasonError, setReasonError] = useState<string | null>(null);

  const reconcileMutation = useReconcilePayout();

  useEffect(() => {
    if (!open || !payout) return;
    if (
      payout.status === "processing" ||
      payout.status === "completed" ||
      payout.status === "failed"
    ) {
      setSelectedStatus(payout.status);
    } else {
      setSelectedStatus("completed");
    }
    setProviderPayoutId(payout.provider_payout_id ?? "");
    setFailureReason(payout.failure_reason ?? "");
    setReasonError(null);
  }, [open, payout]);

  const handleStatusChange = (status: ReconcilePayoutStatus) => {
    setSelectedStatus(status);
    setReasonError(null);
    if (status !== "failed") {
      setFailureReason("");
    }
  };

  const handleFailureReasonChange = (value: string) => {
    setFailureReason(value);
    if (reasonError) setReasonError(null);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!reconcileMutation.isPending) {
      onOpenChange(nextOpen);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payout) return;

    const trimmedReason = failureReason.trim();
    if (selectedStatus === "failed" && !trimmedReason) {
      setReasonError("يرجى إدخال سبب فشل التحويل قبل التأكيد");
      return;
    }

    const trimmedProviderId = providerPayoutId.trim();
    const payload: ReconcilePayoutPayload = {
      status: selectedStatus,
      ...(trimmedProviderId ? { provider_payout_id: trimmedProviderId } : {}),
      ...(selectedStatus === "failed" && trimmedReason
        ? { failure_reason: trimmedReason }
        : {}),
    };

    reconcileMutation.mutate(
      { id: payout.id, payload },
      {
        onSuccess: () => {
          onOpenChange(false);
        },
      },
    );
  };

  return {
    selectedStatus,
    providerPayoutId,
    setProviderPayoutId,
    failureReason,
    reasonError,
    isPending: reconcileMutation.isPending,
    handleStatusChange,
    handleFailureReasonChange,
    handleOpenChange,
    handleSubmit,
  };
}
