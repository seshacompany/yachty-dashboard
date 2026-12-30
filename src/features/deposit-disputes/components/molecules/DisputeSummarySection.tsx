import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
import type { DepositDispute } from "../../types/depositDisputes.types";
import { DisputeDecisionBadge } from "../atoms/DisputeDecisionBadge";
import { DisputeStatusBadge } from "../atoms/DisputeStatusBadge";

export function DisputeSummarySection({ item }: { item: DepositDispute }) {
  const dep = item.security_deposit;
  const amountText = dep ? `${Number(dep.amount || 0).toLocaleString()} ${dep.currency || ""}` : "—";

  return (
    <div className="rounded-xl border border-border/70 bg-muted/20 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <DisputeStatusBadge status={item.status} />
          <DisputeDecisionBadge decision={item.decision} />
        </div>
        <span className="text-base font-bold tabular-nums" dir="ltr">{amountText}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <DetailField label="معرّف النزاع" value={item.id} mono ltr />
        <DetailField label="معرّف التأمين" value={item.security_deposit_id} mono ltr />
        <DetailField label="سبب النزاع" value={item.reason || "—"} className="sm:col-span-2" />
        <DetailField label="مبرر القرار" value={item.decision_reason || "—"} className="sm:col-span-2" />
        <DetailField label="تاريخ الإنشاء" value={item.created_at ? formatDateToDDMMYYYY(item.created_at) : "—"} />
        <DetailField label="تاريخ الحل" value={item.resolved_at ? formatDateToDDMMYYYY(item.resolved_at) : "—"} />
      </div>
    </div>
  );
}
