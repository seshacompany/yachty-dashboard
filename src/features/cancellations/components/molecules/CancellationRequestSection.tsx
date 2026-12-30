import { Ban } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
import type { CancellationRequest } from "../../types/cancellations.types";
import { CancellationStatusBadge } from "../atoms/CancellationStatusBadge";

export function CancellationRequestSection({ item }: { item: CancellationRequest }) {
  const currency = item.booking?.currency || "";
  const feeRate = item.base_cancellation_fee_rate ? `${Number.parseFloat(item.base_cancellation_fee_rate)}%` : "—";

  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sidebar/10 dark:border-white/10 pb-2">
        <div className="flex items-center gap-2 text-primary font-bold text-sm"><Ban className="size-4" /><span>بيانات طلب الإلغاء</span></div>
        <CancellationStatusBadge status={item.status} />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <DetailField label="رسوم الإلغاء" value={item.cancellation_fee_amount ? `${item.cancellation_fee_amount} ${currency}` : "—"} valueClassName="font-bold" />
        <DetailField label="مبلغ الاسترداد" value={item.refund_amount ? `${item.refund_amount} ${currency}` : "—"} valueClassName="font-bold text-emerald-700 dark:text-emerald-400" />
        <DetailField label="نسبة رسوم الإلغاء" value={feeRate} />
        <DetailField label="تاريخ الطلب" value={item.created_at ? formatDateToDDMMYYYY(item.created_at) : "—"} />
        <DetailField label="تاريخ القرار" value={item.decided_at ? formatDateToDDMMYYYY(item.decided_at) : "—"} />
        <DetailField label="السبب" value={item.reason || "—"} className="col-span-2 sm:col-span-3" />
      </div>
    </div>
  );
}
