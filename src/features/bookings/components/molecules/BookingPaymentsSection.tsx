import { CreditCard } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
import type { BookingPaymentRecord } from "../../types/bookings.types";

export function BookingPaymentsSection({ payments }: { payments: BookingPaymentRecord[] }) {
  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <CreditCard className="size-4" /><span>معاملات الدفع ({payments.length})</span>
      </div>
      {payments.length === 0 ? (
        <p className="text-xs text-muted-foreground text-center py-3">لا توجد معاملات دفع مسجلة لهذا الحجز</p>
      ) : (
        <div className="flex flex-col gap-2">
          {payments.map((p) => (
            <div key={p.id} className="p-3 rounded-lg bg-white dark:bg-card-dark border border-sidebar/10 dark:border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <DetailField label="المبلغ" value={`${p.amount} ${p.currency}`} valueClassName="font-bold" />
              <DetailField label="البوابة / الحالة" value={`${p.provider_code || "—"} • ${p.status || "—"}`} valueClassName="uppercase" />
              <DetailField label="تاريخ السداد" value={p.paid_at ? formatDateToDDMMYYYY(p.paid_at) : "—"} />
              <DetailField label="تاريخ الإنشاء" value={p.created_at ? formatDateToDDMMYYYY(p.created_at) : "—"} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
