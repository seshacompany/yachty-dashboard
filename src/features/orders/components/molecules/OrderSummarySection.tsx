import { Receipt } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import type { Order } from "../../types/orders.types";
import { OrderStatusBadge } from "../atoms/OrderStatusBadge";
import { PaymentStatusBadge } from "../atoms/PaymentStatusBadge";

type OrderSummarySectionProps = {
  order: Order;
};

export function OrderSummarySection({ order }: OrderSummarySectionProps) {
  const feeRateDisplay = order.seller_fee_rate
    ? `${Number.parseFloat(order.seller_fee_rate)}%`
    : "—";

  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sidebar/10 dark:border-white/10 pb-2">
        <div className="flex items-center gap-2 text-primary font-bold text-sm">
          <Receipt className="size-4" />
          <span>ملخص الطلب والبيانات المالية</span>
        </div>
        <div className="flex items-center gap-2">
          <PaymentStatusBadge status={order.payment_status} />
          <OrderStatusBadge status={order.status} />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">رقم الطلب</span>
          <span className="font-mono font-bold text-sidebar dark:text-white" dir="ltr">
            {order.order_number || "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">المجموع الفرعي</span>
          <span className="font-semibold text-sidebar dark:text-white">
            {order.subtotal || "0.00"} {order.currency}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">الإجمالي</span>
          <span className="font-bold text-navy dark:text-coastal-white text-sm">
            {order.total || "0.00"} {order.currency}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">صافي البائع</span>
          <span className="font-semibold text-emerald-700 dark:text-emerald-400">
            {order.seller_net_amount || "0.00"} {order.currency}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">نسبة عمولة المنصة</span>
          <span className="font-medium text-sidebar dark:text-white">
            {feeRateDisplay}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">قيمة عمولة المنصة</span>
          <span className="font-medium text-sidebar dark:text-white">
            {order.seller_fee_amount || "0.00"} {order.currency}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">تاريخ الإنشاء</span>
          <span className="font-medium text-sidebar dark:text-white">
            {order.created_at ? formatDateToDDMMYYYY(order.created_at) : "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">انتهاء مهلة الدفع</span>
          <span className="font-medium text-sidebar dark:text-white">
            {order.payment_expires_at
              ? formatDateToDDMMYYYY(order.payment_expires_at)
              : "—"}
          </span>
        </div>

        {order.completed_at && (
          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">تاريخ الاكتمال</span>
            <span className="font-medium text-sidebar dark:text-white">
              {formatDateToDDMMYYYY(order.completed_at)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
