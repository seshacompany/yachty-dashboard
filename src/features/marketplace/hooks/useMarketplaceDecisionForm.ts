import { useEffect, useState } from "react";
import type {
  MarketplaceDecisionStatus,
  MarketplaceProduct,
} from "../types/marketplace.types";
import { useMarketplaceProductDecision } from "./useMarketplaceProductDecision";

export function useMarketplaceDecisionForm(
  product: MarketplaceProduct | null,
  open: boolean,
  onOpenChange: (open: boolean) => void,
) {
  const [selectedStatus, setSelectedStatus] = useState<
    MarketplaceDecisionStatus | ""
  >("");
  const [rejectionReason, setRejectionReason] = useState("");
  const [reasonError, setReasonError] = useState<string | null>(null);

  const decisionMutation = useMarketplaceProductDecision();

  useEffect(() => {
    if (!open || !product) return;
    if (
      product.status === "approved" ||
      product.status === "rejected" ||
      product.status === "suspended"
    ) {
      setSelectedStatus(product.status);
    } else {
      setSelectedStatus("approved");
    }
    setRejectionReason(product.rejection_reason ?? "");
    setReasonError(null);
  }, [open, product]);

  const requiresReason =
    selectedStatus === "rejected" || selectedStatus === "suspended";

  const handleStatusChange = (status: MarketplaceDecisionStatus) => {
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
    if (!product || !selectedStatus) return;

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
        id: product.id,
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
