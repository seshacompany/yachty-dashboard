import { CreditCard } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import type { OrderPaymentRecord } from "../../types/orders.types";
import { PaymentStatusBadge } from "../atoms/PaymentStatusBadge";

type OrderPaymentsSectionProps = {
  payments: OrderPaymentRecord[];
};

export function OrderPaymentsSection({ payments }: OrderPaymentsSectionProps) {
  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <CreditCard className="size-4" />
        <span>معاملات الدفع ({payments.length})</span>
      </div>

      {payments.length === 0 ? (
        <p className="text-xs text-muted-foreground text-center py-3">
          لا توجد معاملات دفع مسجلة لهذا الطلب
        </p>
      ) : (
        <div className="flex flex-col gap-2.5">
          {payments.map((payment) => (
            <div
              key={payment.id}
              className="p-3 rounded-lg bg-white dark:bg-card-dark border border-sidebar/10 dark:border-white/10 grid grid-cols-2 sm:grid-cols-5 gap-3 items-center text-xs"
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-muted-foreground">بوابة الدفع / النوع</span>
                <span className="font-semibold text-sidebar dark:text-white uppercase">
                  {payment.provider_code || "—"}
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {payment.payment_type || "—"}
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-muted-foreground">المبلغ</span>
                <span className="font-bold text-sidebar dark:text-white">
                  {payment.amount || "0.00"} {payment.currency}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-muted-foreground">الحالة</span>
                <div>
                  <PaymentStatusBadge status={payment.status} />
                </div>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-muted-foreground">تاريخ السداد</span>
                <span className="font-medium text-sidebar dark:text-white">
                  {payment.paid_at ? formatDateToDDMMYYYY(payment.paid_at) : "—"}
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-muted-foreground">تاريخ الإنشاء</span>
                <span className="font-medium text-sidebar dark:text-white">
                  {payment.created_at
                    ? formatDateToDDMMYYYY(payment.created_at)
                    : "—"}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
