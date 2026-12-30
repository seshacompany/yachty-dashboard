import { DetailField } from "@/shared/components/DetailField";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { REFUND_REASON_LABELS } from "../../data/refunds.constants";
import type { Refund } from "../../types/refunds.types";
import { RefundStatusBadge } from "../atoms/RefundStatusBadge";
import { RefundTargetBadge } from "../atoms/RefundTargetBadge";

export function RefundSummarySection({ refund }: { refund: Refund }) {
  const amountText = `${Number(refund.amount || 0).toLocaleString()} ${refund.currency || ""}`.trim();
  const reasonText = REFUND_REASON_LABELS[refund.reason] || refund.reason || "—";

  return (
    <div className="rounded-xl border border-border/70 bg-muted/20 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <RefundTargetBadge targetType={refund.target_type} />
          <RefundStatusBadge status={refund.status} />
        </div>
        <span className="text-base font-bold tabular-nums" dir="ltr">{amountText}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <DetailField label="معرّف الاسترداد" value={refund.id} mono ltr />
        <DetailField label="سبب الاسترداد" value={reasonText} />
        <DetailField label="ملاحظة" value={refund.note || "—"} className="sm:col-span-2" />
        <DetailField label="تاريخ الإنشاء" value={refund.created_at ? formatDateToDDMMYYYY(refund.created_at) : "—"} />
        <DetailField label="آخر تحديث" value={refund.updated_at ? formatDateToDDMMYYYY(refund.updated_at) : "—"} />
      </div>
    </div>
  );
}
