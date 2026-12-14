import { CreditCard } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
import type { PaymentDetails } from "../../types/payments.types";
import { PaymentTypeBadge } from "../atoms/PaymentTypeBadge";
import { TransactionStatusBadge } from "../atoms/TransactionStatusBadge";

type PaymentInfoSectionProps = { payment: PaymentDetails };

export function PaymentInfoSection({ payment }: PaymentInfoSectionProps) {
  const period =
    payment.billing_period_start && payment.billing_period_end
      ? `${payment.billing_period_start} ← ${payment.billing_period_end}`
      : "—";

  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sidebar/10 dark:border-white/10 pb-2">
        <div className="flex items-center gap-2 text-primary font-bold text-sm">
          <CreditCard className="size-4" /><span>معلومات الدفعة</span>
        </div>
        <div className="flex items-center gap-2">
          <PaymentTypeBadge paymentType={payment.payment_type} />
          <TransactionStatusBadge status={payment.status} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        <DetailField label="المبلغ المدفوع" value={`${payment.amount || "0.00"} ${payment.currency}`} valueClassName="font-bold text-sm" />
        <DetailField label="قيمة الرسوم الأساسية" value={payment.fee_snapshot ? `${payment.fee_snapshot} ${payment.currency}` : "—"} />
        <DetailField label="بوابة الدفع" value={payment.provider_code || "—"} valueClassName="uppercase font-semibold" />
        <DetailField label="تاريخ الدفع الفعلي" value={payment.paid_at ? formatDateToDDMMYYYY(payment.paid_at) : "—"} />
        <DetailField label="تاريخ الإنشاء" value={payment.created_at ? formatDateToDDMMYYYY(payment.created_at) : "—"} />
        <DetailField label="فترة الفوترة" value={period} mono ltr />
        <DetailField label="معرّف الدفعة (Payment ID)" value={payment.id || "—"} mono ltr />
        <DetailField label="معرّف الدافع (Payer ID)" value={payment.payer_user_id || "—"} mono ltr />
        <DetailField label="معرّف الطلب (Order ID)" value={payment.order_id || "—"} mono ltr />
        <DetailField label="معرّف الاشتراك (Subscription ID)" value={payment.subscription_id || "—"} mono ltr />
        <DetailField label="معرّف الحجز (Booking ID)" value={payment.booking_id || "—"} mono ltr />
        <DetailField label="معرّف المزود (Provider Payment ID)" value={payment.provider_payment_id || "—"} mono ltr className="sm:col-span-2 md:col-span-3" />
        <DetailField label="مفتاح عدم التكرار (Idempotency Key)" value={payment.idempotency_key || "—"} mono ltr className="sm:col-span-2 md:col-span-3" />
      </div>
    </div>
  );
}
