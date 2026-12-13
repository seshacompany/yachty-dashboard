import { CreditCard } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import type { PaymentDetails } from "../../types/payments.types";
import { PaymentTypeBadge } from "../atoms/PaymentTypeBadge";
import { TransactionStatusBadge } from "../atoms/TransactionStatusBadge";

type PaymentInfoSectionProps = {
  payment: PaymentDetails;
};

export function PaymentInfoSection({ payment }: PaymentInfoSectionProps) {
  const billingPeriod =
    payment.billing_period_start && payment.billing_period_end
      ? `${payment.billing_period_start} ← ${payment.billing_period_end}`
      : "—";

  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sidebar/10 dark:border-white/10 pb-2">
        <div className="flex items-center gap-2 text-primary font-bold text-sm">
          <CreditCard className="size-4" />
          <span>معلومات الدفعة</span>
        </div>
        <div className="flex items-center gap-2">
          <PaymentTypeBadge paymentType={payment.payment_type} />
          <TransactionStatusBadge status={payment.status} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">المبلغ المدفوع</span>
          <span className="font-bold text-navy dark:text-coastal-white text-sm">
            {payment.amount || "0.00"} {payment.currency}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">قيمة الرسوم الأساسية (Fee Snapshot)</span>
          <span className="font-semibold text-sidebar dark:text-white">
            {payment.fee_snapshot
              ? `${payment.fee_snapshot} ${payment.currency}`
              : "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">بوابة الدفع</span>
          <span className="font-semibold text-sidebar dark:text-white uppercase">
            {payment.provider_code || "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">تاريخ الدفع الفعلي</span>
          <span className="font-medium text-sidebar dark:text-white">
            {payment.paid_at ? formatDateToDDMMYYYY(payment.paid_at) : "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">تاريخ الإنشاء</span>
          <span className="font-medium text-sidebar dark:text-white">
            {payment.created_at ? formatDateToDDMMYYYY(payment.created_at) : "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">فترة الفوترة</span>
          <span className="font-mono font-medium text-sidebar dark:text-white" dir="ltr">
            {billingPeriod}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">معرّف الدفعة (Payment ID)</span>
          <span className="font-mono text-[11px] text-muted-foreground break-all" dir="ltr">
            {payment.id || "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">معرّف الدافع (Payer ID)</span>
          <span className="font-mono text-[11px] text-muted-foreground break-all" dir="ltr">
            {payment.payer_user_id || "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">معرّف الطلب (Order ID)</span>
          <span className="font-mono text-[11px] text-muted-foreground break-all" dir="ltr">
            {payment.order_id || "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">معرّف الاشتراك (Subscription ID)</span>
          <span className="font-mono text-[11px] text-muted-foreground break-all" dir="ltr">
            {payment.subscription_id || "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">معرّف الحجز (Booking ID)</span>
          <span className="font-mono text-[11px] text-muted-foreground break-all" dir="ltr">
            {payment.booking_id || "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5 sm:col-span-2 md:col-span-3">
          <span className="text-muted-foreground">معرّف المزود (Provider Payment ID)</span>
          <span className="font-mono text-[11px] text-sidebar dark:text-white break-all" dir="ltr">
            {payment.provider_payment_id || "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5 sm:col-span-2 md:col-span-3">
          <span className="text-muted-foreground">مفتاح عدم التكرار (Idempotency Key)</span>
          <span className="font-mono text-[11px] text-muted-foreground break-all" dir="ltr">
            {payment.idempotency_key || "—"}
          </span>
        </div>
      </div>
    </div>
  );
}
