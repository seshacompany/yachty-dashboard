import { AdminDecisionModal } from "@/shared/components/AdminDecisionModal";
import { DecisionModalFields } from "@/shared/components/DecisionModalFields";
import { PAYOUT_DESTINATION_DECISION_OPTIONS } from "../../data/payoutDestinations.constants";
import { usePayoutDestinationDecisionForm } from "../../hooks/usePayoutDestinationDecisionForm";
import type {
  PayoutDestination,
  PayoutDestinationDecisionStatus,
} from "../../types/payoutDestinations.types";
import { VerificationStatusBadge } from "../atoms/VerificationStatusBadge";

type Props = {
  destination: PayoutDestination | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function PayoutDestinationDecisionDialog({ destination, open, onOpenChange }: Props) {
  const form = usePayoutDestinationDecisionForm(destination, open, onOpenChange);

  return (
    <AdminDecisionModal
      open={open}
      onOpenChange={form.handleOpenChange}
      title="قرار توثيق وسيلة السحب"
      description="توثيق أو رفض وسيلة السحب البنكية"
      isPending={form.isPending}
      canSubmit={Boolean(form.selectedStatus)}
      onSubmit={form.handleSubmit}
      summaryCard={
        destination && (
          <div className="p-3 rounded-xl bg-muted/40 dark:bg-popover-dark/40 border border-sidebar/15 dark:border-white/10 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-sm font-bold text-sidebar dark:text-white truncate">{destination.bank_name || "—"}</span>
              <span className="text-xs text-muted-foreground truncate">{destination.account_holder} • {destination.currency} {destination.last4 ? `(•••• ${destination.last4})` : ""}</span>
            </div>
            <VerificationStatusBadge status={destination.verification_status} />
          </div>
        )
      }
    >
      <DecisionModalFields
        selectLabel="قرار التوثيق"
        selectedStatus={form.selectedStatus}
        options={PAYOUT_DESTINATION_DECISION_OPTIONS}
        isPending={form.isPending}
        onStatusChange={(v) => form.setSelectedStatus(v as PayoutDestinationDecisionStatus)}
      />
    </AdminDecisionModal>
  );
}
