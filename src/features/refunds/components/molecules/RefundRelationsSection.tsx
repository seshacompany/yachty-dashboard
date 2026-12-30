import { DetailField } from "@/shared/components/DetailField";
import { REFUND_TARGET_CONFIG } from "../../data/refunds.constants";
import type { Refund } from "../../types/refunds.types";

export function RefundRelationsSection({ refund }: { refund: Refund }) {
  const targetLabel = REFUND_TARGET_CONFIG[refund.target_type]?.label || refund.target_type || "—";

  return (
    <div className="rounded-xl border border-border/70 bg-muted/20 p-4 space-y-3">
      <h4 className="text-sm font-semibold text-foreground">الهدف والمعرّفات المرتبطة</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <DetailField label="نوع الهدف" value={targetLabel} />
        <DetailField label="معرّف الدفع (Payment ID)" value={refund.payment_id || "—"} mono ltr />
        <DetailField label="معرّف الحجز (Booking ID)" value={refund.booking_id || "—"} mono ltr />
        <DetailField label="معرّف الطلب (Order ID)" value={refund.order_id || "—"} mono ltr />
        <DetailField label="معرّف التأمين (Deposit ID)" value={refund.security_deposit_id || "—"} mono ltr />
      </div>
    </div>
  );
}
