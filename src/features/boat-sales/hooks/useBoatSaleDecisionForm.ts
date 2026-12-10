import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { BoatSaleDecisionStatus, BoatSaleItem } from "../types";
import { useBoatSaleDecision } from "./useBoatSaleDecision";

export function useBoatSaleDecisionForm(
  sale: BoatSaleItem | null,
  open: boolean,
  onOpenChange: (open: boolean) => void,
) {
  const [selectedStatus, setSelectedStatus] = useState<
    BoatSaleDecisionStatus | ""
  >("");
  const [rejectionReason, setRejectionReason] = useState("");
  const [reasonError, setReasonError] = useState<string | null>(null);

  const { mutate: submitDecision, isPending } = useBoatSaleDecision();

  useEffect(() => {
    if (open && sale) {
      const initialStatus: BoatSaleDecisionStatus =
        sale.status === "approved" ||
        sale.status === "rejected" ||
        sale.status === "suspended"
          ? sale.status
          : "approved";
      setSelectedStatus(initialStatus);
      setRejectionReason(sale.rejection_reason || "");
      setReasonError(null);
    } else if (!open) {
      setSelectedStatus("");
      setRejectionReason("");
      setReasonError(null);
    }
  }, [open, sale]);

  const handleStatusChange = (status: BoatSaleDecisionStatus) => {
    setSelectedStatus(status);
    if (status !== "rejected") {
      setReasonError(null);
    }
  };

  const handleReasonChange = (reason: string) => {
    setRejectionReason(reason);
    if (reasonError) {
      setReasonError(null);
    }
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) return;
    onOpenChange(nextOpen);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!sale?.id) {
      toast.error("معرف اليخت غير متوفر");
      return;
    }

    if (!selectedStatus) {
      toast.error("يرجى اختيار القرار المطلوب");
      return;
    }

    const trimmedReason = rejectionReason.trim();
    if (selectedStatus === "rejected" && !trimmedReason) {
      setReasonError("يرجى كتابة سبب الرفض قبل التأكيد");
      return;
    }

    submitDecision(
      {
        id: sale.id,
        payload:
          selectedStatus === "rejected"
            ? { status: selectedStatus, rejection_reason: trimmedReason }
            : selectedStatus === "suspended" && trimmedReason
              ? { status: selectedStatus, rejection_reason: trimmedReason }
              : { status: selectedStatus },
      },
      { onSuccess: () => onOpenChange(false) },
    );
  };

  return {
    selectedStatus,
    rejectionReason,
    reasonError,
    isPending,
    handleStatusChange,
    handleReasonChange,
    handleOpenChange,
    handleSubmit,
  };
}
