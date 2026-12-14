import { AdminDecisionModal } from "@/shared/components/AdminDecisionModal";
import { DecisionModalFields } from "@/shared/components/DecisionModalFields";
import { WITHDRAWAL_DECISION_OPTIONS } from "../../data/withdrawalRequests.constants";
import { useWithdrawalDecisionForm } from "../../hooks/useWithdrawalDecisionForm";
import {
  getRequesterDisplayName,
  type WithdrawalDecisionStatus,
  type WithdrawalRequest,
} from "../../types/withdrawalRequests.types";
import { WithdrawalStatusBadge } from "../atoms/WithdrawalStatusBadge";

type Props = {
  request: WithdrawalRequest | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function WithdrawalDecisionDialog({ request, open, onOpenChange }: Props) {
  const form = useWithdrawalDecisionForm(request, open, onOpenChange);

  return (
    <AdminDecisionModal
      open={open}
      onOpenChange={form.handleOpenChange}
      title="اتخاذ قرار بشأن طلب السحب"
      description="قبول أو رفض طلب السحب المالي"
      isPending={form.isPending}
      canSubmit={Boolean(form.selectedStatus)}
      onSubmit={form.handleSubmit}
      summaryCard={
        request && (
          <div className="p-3 rounded-xl bg-muted/40 dark:bg-popover-dark/40 border border-sidebar/15 dark:border-white/10 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-sm font-bold text-sidebar dark:text-white">{request.amount} {request.currency}</span>
              <span className="text-xs text-muted-foreground truncate">{getRequesterDisplayName(request.requester, request.requested_by)}</span>
            </div>
            <WithdrawalStatusBadge status={request.status} />
          </div>
        )
      }
    >
      <DecisionModalFields
        selectLabel="قرار الإدارة"
        selectedStatus={form.selectedStatus}
        options={WITHDRAWAL_DECISION_OPTIONS}
        isPending={form.isPending}
        onStatusChange={(v) => form.setSelectedStatus(v as WithdrawalDecisionStatus)}
      />
    </AdminDecisionModal>
  );
}
