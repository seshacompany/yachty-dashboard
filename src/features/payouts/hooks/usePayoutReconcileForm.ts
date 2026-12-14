import { useEffect, useState } from "react";
import type {
  Payout,
  PayoutStatus,
  ReconcilePayoutPayload,
  ReconcilePayoutStatus,
} from "../types/payouts.types";
import { useReconcilePayout } from "./useReconcilePayout";

const isReconcilePayoutStatus = (status: PayoutStatus): status is ReconcilePayoutStatus =>
  status === "processing" || status === "completed" || status === "failed";

export function usePayoutReconcileForm(
  payout: Payout | null,
  open: boolean,
  onOpenChange: (open: boolean) => void,
) {
  const [selectedStatus, setSelectedStatus] = useState<ReconcilePayoutStatus>("completed");
  const [providerPayoutId, setProviderPayoutId] = useState("");
  const [failureReason, setFailureReason] = useState("");
  const [reasonError, setReasonError] = useState<string | null>(null);
  const mutation = useReconcilePayout();

  useEffect(() => {
    if (!open || !payout) return;
    setSelectedStatus(isReconcilePayoutStatus(payout.status) ? payout.status : "completed");
    setProviderPayoutId(payout.provider_payout_id ?? "");
    setFailureReason(payout.failure_reason ?? "");
    setReasonError(null);
  }, [open, payout]);

  const handleStatusChange = (status: ReconcilePayoutStatus) => {
    setSelectedStatus(status);
    setReasonError(null);
    if (status !== "failed") setFailureReason("");
  };

  const handleFailureReasonChange = (val: string) => {
    setFailureReason(val);
    if (reasonError) setReasonError(null);
  };

  const handleOpenChange = (next: boolean) => {
    if (!mutation.isPending) onOpenChange(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payout) return;
    const trimmedReason = failureReason.trim();
    if (selectedStatus === "failed" && !trimmedReason) {
      setReasonError("يرجى إدخال سبب فشل التحويل قبل التأكيد");
      return;
    }
    const trimmedRef = providerPayoutId.trim();
    const payload: ReconcilePayoutPayload = {
      status: selectedStatus,
      ...(trimmedRef ? { provider_payout_id: trimmedRef } : {}),
      ...(selectedStatus === "failed" && trimmedReason ? { failure_reason: trimmedReason } : {}),
    };
    mutation.mutate({ id: payout.id, payload }, { onSuccess: () => onOpenChange(false) });
  };

  return { selectedStatus, providerPayoutId, setProviderPayoutId, failureReason, reasonError, isPending: mutation.isPending, handleStatusChange, handleFailureReasonChange, handleOpenChange, handleSubmit };
}
