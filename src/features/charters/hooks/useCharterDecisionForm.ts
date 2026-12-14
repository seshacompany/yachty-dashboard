import { useEffect, useState } from "react";
import type { Charter, CharterDecisionStatus, CharterStatus } from "../types/charters.types";
import { useCharterDecision } from "./useCharterDecision";

const isCharterDecisionStatus = (status: CharterStatus): status is CharterDecisionStatus =>
  status === "approved" || status === "rejected" || status === "suspended";

export function useCharterDecisionForm(
  charter: Charter | null,
  open: boolean,
  onOpenChange: (open: boolean) => void,
) {
  const [selectedStatus, setSelectedStatus] = useState<CharterDecisionStatus | "">("");
  const [rejectionReason, setRejectionReason] = useState("");
  const [reasonError, setReasonError] = useState<string | null>(null);
  const mutation = useCharterDecision();

  useEffect(() => {
    if (!open || !charter) return;
    setSelectedStatus(isCharterDecisionStatus(charter.status) ? charter.status : "approved");
    setRejectionReason(charter.rejection_reason ?? "");
    setReasonError(null);
  }, [open, charter]);

  const requiresReason = selectedStatus === "rejected" || selectedStatus === "suspended";

  const handleStatusChange = (status: CharterDecisionStatus) => {
    setSelectedStatus(status);
    setReasonError(null);
    if (status === "approved") setRejectionReason("");
  };

  const handleReasonChange = (val: string) => {
    setRejectionReason(val);
    if (reasonError) setReasonError(null);
  };

  const handleOpenChange = (next: boolean) => {
    if (!mutation.isPending) onOpenChange(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!charter || !selectedStatus) return;
    const trimmed = rejectionReason.trim();
    if (requiresReason && !trimmed) {
      setReasonError(selectedStatus === "rejected" ? "يرجى إدخال سبب الرفض قبل التأكيد" : "يرجى إدخال سبب الإيقاف قبل التأكيد");
      return;
    }
    mutation.mutate(
      { id: charter.id, payload: { status: selectedStatus, ...(requiresReason ? { rejection_reason: trimmed } : {}) } },
      { onSuccess: () => onOpenChange(false) },
    );
  };

  return { selectedStatus, rejectionReason, reasonError, requiresReason, isPending: mutation.isPending, handleStatusChange, handleReasonChange, handleOpenChange, handleSubmit };
}
