import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
import type { SecurityDeposit } from "../../types/securityDeposits.types";
import { SecurityDepositStatusBadge } from "../atoms/SecurityDepositStatusBadge";

export function DepositSummarySection({ item }: { item: SecurityDeposit }) {
  const amountText = `${Number(item.amount || 0).toLocaleString()} ${item.currency || ""}`.trim();

  return (
    <div className="rounded-xl border border-border/70 bg-muted/20 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SecurityDepositStatusBadge status={item.status} />
        <span className="text-base font-bold tabular-nums" dir="ltr">{amountText}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <DetailField label="معرّف التأمين" value={item.id} mono ltr />
        <DetailField label="معرّف الحجز" value={item.booking_id || "—"} mono ltr />
        <DetailField label="قرار المالك" value={item.owner_decision || "—"} />
        <DetailField label="تاريخ قرار المالك" value={item.owner_decided_at ? formatDateToDDMMYYYY(item.owner_decided_at) : "—"} />
        <DetailField label="معرّف الاسترداد" value={item.refund_id || "—"} mono ltr />
        <DetailField label="تاريخ الإنشاء" value={item.created_at ? formatDateToDDMMYYYY(item.created_at) : "—"} />
        <DetailField label="آخر تحديث" value={item.updated_at ? formatDateToDDMMYYYY(item.updated_at) : "—"} />
        {item.refund?.note ? <DetailField label="ملاحظة الاسترداد" value={item.refund.note} className="sm:col-span-2" /> : null}
      </div>
    </div>
  );
}
