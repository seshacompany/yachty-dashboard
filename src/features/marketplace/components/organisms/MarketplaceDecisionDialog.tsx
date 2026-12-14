import { AdminDecisionModal } from "@/shared/components/AdminDecisionModal";
import { DecisionModalFields } from "@/shared/components/DecisionModalFields";
import { MARKETPLACE_DECISION_OPTIONS } from "../../data/marketplace.constants";
import { useMarketplaceDecisionForm } from "../../hooks/useMarketplaceDecisionForm";
import {
  getMarketplaceSellerName,
  type MarketplaceDecisionStatus,
  type MarketplaceProduct,
} from "../../types/marketplace.types";
import { MarketplaceStatusBadge } from "../atoms/MarketplaceStatusBadge";

type Props = {
  product: MarketplaceProduct | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function MarketplaceDecisionDialog({ product, open, onOpenChange }: Props) {
  const form = useMarketplaceDecisionForm(product, open, onOpenChange);

  return (
    <AdminDecisionModal
      open={open}
      onOpenChange={form.handleOpenChange}
      title="اتخاذ قرار بشأن المنتج"
      description="تغيير حالة منتج المتجر المباشر"
      isPending={form.isPending}
      canSubmit={Boolean(form.selectedStatus)}
      onSubmit={form.handleSubmit}
      summaryCard={
        product && (
          <div className="p-3 rounded-xl bg-muted/40 dark:bg-popover-dark/40 border border-sidebar/15 dark:border-white/10 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-sm font-bold text-sidebar dark:text-white truncate">{product.name}</span>
              <span className="text-xs text-muted-foreground truncate">{getMarketplaceSellerName(product.seller)}</span>
            </div>
            <MarketplaceStatusBadge status={product.status} />
          </div>
        )
      }
    >
      <DecisionModalFields
        selectLabel="القرار الجديد"
        selectedStatus={form.selectedStatus}
        options={MARKETPLACE_DECISION_OPTIONS}
        isPending={form.isPending}
        onStatusChange={(v) => form.handleStatusChange(v as MarketplaceDecisionStatus)}
        requiresReason={form.requiresReason}
        reasonId="marketplace-rejection-reason"
        reasonLabel={form.selectedStatus === "rejected" ? "سبب الرفض" : "سبب الإيقاف"}
        reasonPlaceholder={form.selectedStatus === "rejected" ? "اكتب سبب رفض المنتج بوضوح للبائع..." : "اكتب سبب إيقاف المنتج بوضوح..."}
        reasonValue={form.rejectionReason}
        reasonError={form.reasonError}
        onReasonChange={form.handleReasonChange}
      />
    </AdminDecisionModal>
  );
}
