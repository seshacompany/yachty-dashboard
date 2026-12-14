import { AlertTriangle, ArrowUpRight, Link2 } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
import type { Payout } from "../../types/payouts.types";
import { PayoutStatusBadge } from "../atoms/PayoutStatusBadge";

type Props = { payout: Payout };

export function PayoutSummarySection({ payout }: Props) {
  return (
    <div className="flex flex-col gap-4">
      {payout.failure_reason && (
        <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/30 flex items-start gap-2.5 text-destructive text-xs">
          <AlertTriangle className="size-4 shrink-0 mt-0.5" />
          <div><span className="font-bold">سبب فشل التحويل: </span>{payout.failure_reason}</div>
        </div>
      )}

      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sidebar/10 dark:border-white/10 pb-2">
          <div className="flex items-center gap-2 text-primary font-bold text-sm"><ArrowUpRight className="size-4" /><span>ملخص التحويل المالي</span></div>
          <PayoutStatusBadge status={payout.status} />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <DetailField label="المبلغ المحوّل" value={`${payout.amount || "0.00"} ${payout.currency}`} valueClassName="font-bold text-sm" />
          <DetailField label="بوابة الدفع" value={payout.provider_code || "—"} valueClassName="uppercase font-mono" />
          <DetailField label="تاريخ المعالجة" value={payout.processed_at ? formatDateToDDMMYYYY(payout.processed_at) : "—"} />
          <DetailField label="تاريخ الإنشاء" value={payout.created_at ? formatDateToDDMMYYYY(payout.created_at) : "—"} />
          <DetailField label="آخر تحديث" value={payout.updated_at ? formatDateToDDMMYYYY(payout.updated_at) : "—"} />
          <DetailField label="معرّف المزود (Provider Payout ID)" value={payout.provider_payout_id || "—"} mono ltr />
        </div>
      </div>

      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
          <Link2 className="size-4" /><span>المعرّفات والمراجع المرتبطة</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <DetailField label="معرّف التحويل (Payout ID)" value={payout.id || "—"} mono ltr />
          <DetailField label="معرّف المحفظة (Wallet ID)" value={payout.wallet_id || "—"} mono ltr />
          <DetailField label="معرّف طلب السحب (Withdrawal Request ID)" value={payout.withdrawal_request_id || "—"} mono ltr />
          <DetailField label="معرّف المستخدم (User ID)" value={payout.destination?.user_id || "—"} mono ltr />
          <DetailField label="معرّف وسيلة السحب (Destination ID)" value={payout.destination_id || "—"} mono ltr className="sm:col-span-2" />
        </div>
      </div>
    </div>
  );
}
