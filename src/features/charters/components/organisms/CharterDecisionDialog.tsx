import { AdminDecisionModal } from "@/shared/components/AdminDecisionModal";
import { DecisionModalFields } from "@/shared/components/DecisionModalFields";
import { CHARTER_DECISION_OPTIONS } from "../../data/charters.constants";
import { useCharterDecisionForm } from "../../hooks/useCharterDecisionForm";
import {
  getCharterOwnerName,
  type Charter,
  type CharterDecisionStatus,
} from "../../types/charters.types";
import { CharterStatusBadge } from "../atoms/CharterStatusBadge";

type Props = {
  charter: Charter | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CharterDecisionDialog({ charter, open, onOpenChange }: Props) {
  const form = useCharterDecisionForm(charter, open, onOpenChange);

  return (
    <AdminDecisionModal
      open={open}
      onOpenChange={form.handleOpenChange}
      title="اتخاذ قرار بشأن الرحلة البحرية"
      description="تغيير حالة الرحلة البحرية المعروضة"
      isPending={form.isPending}
      canSubmit={Boolean(form.selectedStatus)}
      onSubmit={form.handleSubmit}
      summaryCard={
        charter && (
          <div className="p-3 rounded-xl bg-muted/40 dark:bg-popover-dark/40 border border-sidebar/15 dark:border-white/10 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-sm font-bold text-sidebar dark:text-white truncate">{charter.brand} {charter.model}</span>
              <span className="text-xs text-muted-foreground truncate">{getCharterOwnerName(charter.owner)}</span>
            </div>
            <CharterStatusBadge status={charter.status} />
          </div>
        )
      }
    >
      <DecisionModalFields
        selectLabel="القرار الجديد"
        selectedStatus={form.selectedStatus}
        options={CHARTER_DECISION_OPTIONS}
        isPending={form.isPending}
        onStatusChange={(v) => form.handleStatusChange(v as CharterDecisionStatus)}
        requiresReason={form.requiresReason}
        reasonId="charter-rejection-reason"
        reasonLabel={form.selectedStatus === "rejected" ? "سبب الرفض" : "سبب الإيقاف"}
        reasonPlaceholder={form.selectedStatus === "rejected" ? "اكتب سبب رفض الرحلة البحرية بوضوح للمالك..." : "اكتب سبب إيقاف الرحلة البحرية..."}
        reasonValue={form.rejectionReason}
        reasonError={form.reasonError}
        onReasonChange={form.handleReasonChange}
      />
    </AdminDecisionModal>
  );
}
