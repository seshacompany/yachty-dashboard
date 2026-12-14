import { useEffect, useState } from "react";
import type {
  Charter,
  CharterDecisionStatus,
} from "../types/charters.types";
import { useCharterDecision } from "./useCharterDecision";

export function useCharterDecisionForm(
  charter: Charter | null,
  open: boolean,
  onOpenChange: (open: boolean) => void,
) {
  const [selectedStatus, setSelectedStatus] = useState<
    CharterDecisionStatus | ""
  >("");
  const [rejectionReason, setRejectionReason] = useState("");
  const [reasonError, setReasonError] = useState<string | null>(null);

  const decisionMutation = useCharterDecision();

  useEffect(() => {
    if (!open || !charter) return;
    if (
      charter.status === "approved" ||
      charter.status === "rejected" ||
      charter.status === "suspended"
    ) {
      setSelectedStatus(charter.status);
    } else {
      setSelectedStatus("approved");
    }
    setRejectionReason(charter.rejection_reason ?? "");
    setReasonError(null);
  }, [open, charter]);

  const requiresReason =
    selectedStatus === "rejected" || selectedStatus === "suspended";

  const handleStatusChange = (status: CharterDecisionStatus) => {
    setSelectedStatus(status);
    setReasonError(null);
    if (status === "approved") {
      setRejectionReason("");
    }
  };

  const handleReasonChange = (value: string) => {
    setRejectionReason(value);
    if (reasonError) setReasonError(null);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!decisionMutation.isPending) {
      onOpenChange(nextOpen);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!charter || !selectedStatus) return;

    const trimmedReason = rejectionReason.trim();
    if (requiresReason && !trimmedReason) {
      setReasonError(
        selectedStatus === "rejected"
          ? "يرجى إدخال سبب الرفض قبل التأكيد"
          : "يرجى إدخال سبب الإيقاف قبل التأكيد",
      );
      return;
    }

    decisionMutation.mutate(
      {
        id: charter.id,
        payload: {
          status: selectedStatus,
          ...(requiresReason ? { rejection_reason: trimmedReason } : {}),
        },
      },
      {
        onSuccess: () => {
          onOpenChange(false);
        },
      },
    );
  };

  return {
    selectedStatus,
    rejectionReason,
    reasonError,
    requiresReason,
    isPending: decisionMutation.isPending,
    handleStatusChange,
    handleReasonChange,
    handleOpenChange,
    handleSubmit,
  };
}
