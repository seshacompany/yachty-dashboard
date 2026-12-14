import { AdminDecisionModal } from "@/shared/components/AdminDecisionModal";
import { DecisionModalFields } from "@/shared/components/DecisionModalFields";
import { Input } from "@/shared/ui/input";
import { PAYOUT_RECONCILE_STATUS_OPTIONS } from "../../data/payouts.constants";
import { usePayoutReconcileForm } from "../../hooks/usePayoutReconcileForm";
import type { Payout, ReconcilePayoutStatus } from "../../types/payouts.types";
import { PayoutStatusBadge } from "../atoms/PayoutStatusBadge";

type Props = {
  payout: Payout | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function PayoutReconcileDialog({ payout, open, onOpenChange }: Props) {
  const form = usePayoutReconcileForm(payout, open, onOpenChange);

  return (
    <AdminDecisionModal
      open={open}
      onOpenChange={form.handleOpenChange}
      title="تسوية وتحديث حالة التحويل"
      description="تحديث حالة التحويل المالي ومرجع بوابة الدفع"
      isPending={form.isPending}
      canSubmit={Boolean(form.selectedStatus)}
      onSubmit={form.handleSubmit}
      summaryCard={
        payout && (
          <div className="p-3 rounded-xl bg-muted/40 dark:bg-popover-dark/40 border border-sidebar/15 dark:border-white/10 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-sm font-bold text-sidebar dark:text-white">{payout.amount} {payout.currency}</span>
              <span className="text-xs text-muted-foreground truncate">{payout.destination?.bank_name || payout.provider_code || "—"}</span>
            </div>
            <PayoutStatusBadge status={payout.status} />
          </div>
        )
      }
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="provider-payout-id" className="text-sm font-medium text-sidebar dark:text-white">
          المرجع الخارجي للتحويل (Provider Payout ID)
        </label>
        <Input id="provider-payout-id" dir="ltr" value={form.providerPayoutId} onChange={(e) => form.setProviderPayoutId(e.target.value)} placeholder="po_bank_ref_..." disabled={form.isPending} className="bg-white dark:bg-card-dark border-sidebar/30 dark:border-white/20 font-mono text-xs" />
      </div>

      <DecisionModalFields
        selectLabel="الحالة الجديدة"
        selectedStatus={form.selectedStatus}
        options={PAYOUT_RECONCILE_STATUS_OPTIONS}
        isPending={form.isPending}
        onStatusChange={(v) => form.handleStatusChange(v as ReconcilePayoutStatus)}
        requiresReason={form.selectedStatus === "failed"}
        reasonId="payout-failure-reason"
        reasonLabel="سبب فشل التحويل"
        reasonPlaceholder="اكتب سبب فشل التحويل البنكي..."
        reasonValue={form.failureReason}
        reasonError={form.reasonError}
        onReasonChange={form.handleFailureReasonChange}
      />
    </AdminDecisionModal>
  );
}
