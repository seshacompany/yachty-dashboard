import { Receipt } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
import type { Order } from "../../types/orders.types";
import { OrderStatusBadge } from "../atoms/OrderStatusBadge";
import { PaymentStatusBadge } from "../atoms/PaymentStatusBadge";

type OrderSummarySectionProps = { order: Order };

export function OrderSummarySection({ order }: OrderSummarySectionProps) {
  const feeRate = order.seller_fee_rate ? `${Number.parseFloat(order.seller_fee_rate)}%` : "—";

  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sidebar/10 dark:border-white/10 pb-2">
        <div className="flex items-center gap-2 text-primary font-bold text-sm">
          <Receipt className="size-4" /><span>ملخص الطلب والبيانات المالية</span>
        </div>
        <div className="flex items-center gap-2">
          <PaymentStatusBadge status={order.payment_status} />
          <OrderStatusBadge status={order.status} />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        <DetailField label="رقم الطلب" value={order.order_number || "—"} mono ltr valueClassName="font-bold text-xs" />
        <DetailField label="المجموع الفرعي" value={`${order.subtotal || "0.00"} ${order.currency}`} />
        <DetailField label="الإجمالي" value={`${order.total || "0.00"} ${order.currency}`} valueClassName="font-bold text-sm" />
        <DetailField label="صافي البائع" value={`${order.seller_net_amount || "0.00"} ${order.currency}`} valueClassName="font-semibold text-emerald-700 dark:text-emerald-400" />
        <DetailField label="نسبة عمولة المنصة" value={feeRate} />
        <DetailField label="قيمة عمولة المنصة" value={`${order.seller_fee_amount || "0.00"} ${order.currency}`} />
        <DetailField label="تاريخ الإنشاء" value={order.created_at ? formatDateToDDMMYYYY(order.created_at) : "—"} />
        <DetailField label="انتهاء مهلة الدفع" value={order.payment_expires_at ? formatDateToDDMMYYYY(order.payment_expires_at) : "—"} />
        {order.completed_at && <DetailField label="تاريخ الاكتمال" value={formatDateToDDMMYYYY(order.completed_at)} />}
      </div>
    </div>
  );
}
