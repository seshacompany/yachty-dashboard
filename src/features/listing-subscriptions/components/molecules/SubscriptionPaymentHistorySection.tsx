import { CreditCard } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
import type { SubscriptionPaymentRecord } from "../../types/listingSubscriptions.types";

type Props = { payments: SubscriptionPaymentRecord[] };

export function SubscriptionPaymentHistorySection({ payments }: Props) {
  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <CreditCard className="size-4" /><span>سجل المدفوعات ({payments.length})</span>
      </div>
      {payments.length === 0 ? (
        <p className="text-xs text-muted-foreground text-center py-3">لا توجد مدفوعات مسجلة لهذا الاشتراك</p>
      ) : (
        <div className="flex flex-col gap-2">
          {payments.map((p) => (
            <div key={p.id} className="p-3 rounded-lg bg-white dark:bg-card-dark border border-sidebar/10 dark:border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <DetailField label="المبلغ" value={`${p.amount} ${p.currency}`} valueClassName="font-bold" />
              <DetailField label="البوابة / الحالة" value={`${p.provider_code || "—"} • ${p.status || "—"}`} valueClassName="uppercase" />
              <DetailField label="الفترة" value={p.billing_period_start && p.billing_period_end ? `${p.billing_period_start} ← ${p.billing_period_end}` : "—"} mono ltr />
              <DetailField label="تاريخ الدفع" value={p.paid_at ? formatDateToDDMMYYYY(p.paid_at) : "—"} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
