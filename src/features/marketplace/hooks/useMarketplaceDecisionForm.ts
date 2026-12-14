import { useEffect, useState } from "react";
import type {
  MarketplaceDecisionStatus,
  MarketplaceProduct,
  MarketplaceProductStatus,
} from "../types/marketplace.types";
import { useMarketplaceProductDecision } from "./useMarketplaceProductDecision";

const isMarketplaceDecisionStatus = (
  status: MarketplaceProductStatus,
): status is MarketplaceDecisionStatus =>
  status === "approved" || status === "rejected" || status === "suspended";

export function useMarketplaceDecisionForm(
  product: MarketplaceProduct | null,
  open: boolean,
  onOpenChange: (open: boolean) => void,
) {
  const [selectedStatus, setSelectedStatus] = useState<MarketplaceDecisionStatus | "">("");
  const [rejectionReason, setRejectionReason] = useState("");
  const [reasonError, setReasonError] = useState<string | null>(null);
  const mutation = useMarketplaceProductDecision();

  useEffect(() => {
    if (!open || !product) return;
    setSelectedStatus(isMarketplaceDecisionStatus(product.status) ? product.status : "approved");
    setRejectionReason(product.rejection_reason ?? "");
    setReasonError(null);
  }, [open, product]);

  const requiresReason = selectedStatus === "rejected" || selectedStatus === "suspended";

  const handleStatusChange = (status: MarketplaceDecisionStatus) => {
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
    if (!product || !selectedStatus) return;
    const trimmed = rejectionReason.trim();
    if (requiresReason && !trimmed) {
      setReasonError(selectedStatus === "rejected" ? "يرجى إدخال سبب الرفض قبل التأكيد" : "يرجى إدخال سبب الإيقاف قبل التأكيد");
      return;
    }
    mutation.mutate(
      { id: product.id, payload: { status: selectedStatus, ...(requiresReason ? { rejection_reason: trimmed } : {}) } },
      { onSuccess: () => onOpenChange(false) },
    );
  };

  return { selectedStatus, rejectionReason, reasonError, requiresReason, isPending: mutation.isPending, handleStatusChange, handleReasonChange, handleOpenChange, handleSubmit };
}
