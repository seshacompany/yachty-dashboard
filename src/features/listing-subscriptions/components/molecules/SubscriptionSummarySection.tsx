import { Repeat } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
import type { ListingSubscription } from "../../types/listingSubscriptions.types";
import { SubscriptionStatusBadge } from "../atoms/SubscriptionStatusBadge";
import { SubscriptionTargetBadge } from "../atoms/SubscriptionTargetBadge";

type Props = { sub: ListingSubscription };

export function SubscriptionSummarySection({ sub }: Props) {
  const period = sub.current_period_start && sub.current_period_end ? `${sub.current_period_start} ← ${sub.current_period_end}` : "—";

  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sidebar/10 dark:border-white/10 pb-2">
        <div className="flex items-center gap-2 text-primary font-bold text-sm"><Repeat className="size-4" /><span>ملخص الاشتراك</span></div>
        <div className="flex items-center gap-2">
          <SubscriptionTargetBadge targetType={sub.target_type} />
          <SubscriptionStatusBadge status={sub.status} />
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <DetailField label="الرسوم الشهرية" value={`${sub.monthly_fee || "0.00"} ${sub.currency}`} valueClassName="font-bold" />
        <DetailField label="المبلغ المدفوع" value={`${sub.paid_amount || "0.00"} ${sub.currency}`} valueClassName="font-bold text-emerald-700 dark:text-emerald-400" />
        <DetailField label="فترة الاشتراك" value={period} mono ltr />
        <DetailField label="تاريخ الدفع" value={sub.paid_at ? formatDateToDDMMYYYY(sub.paid_at) : "—"} />
        <DetailField label="موعد الدفع القادم" value={sub.next_payment_at ? formatDateToDDMMYYYY(sub.next_payment_at) : "—"} />
        <DetailField label="تاريخ الإنشاء" value={sub.created_at ? formatDateToDDMMYYYY(sub.created_at) : "—"} />
        <DetailField label="معرّف الاشتراك" value={sub.id} mono ltr className="col-span-2 sm:col-span-3" />
      </div>
    </div>
  );
}
