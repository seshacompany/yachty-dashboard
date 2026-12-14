import { AlertTriangle, ArrowUpRight, Link2 } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import type { Payout } from "../../types/payouts.types";
import { PayoutStatusBadge } from "../atoms/PayoutStatusBadge";

type PayoutSummarySectionProps = {
  payout: Payout;
};

export function PayoutSummarySection({ payout }: PayoutSummarySectionProps) {
  return (
    <div className="flex flex-col gap-4">
      {payout.failure_reason && (
        <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/30 flex items-start gap-2.5 text-destructive text-xs">
          <AlertTriangle className="size-4 shrink-0 mt-0.5" />
          <div className="flex flex-col gap-0.5">
            <span className="font-bold">سبب فشل التحويل:</span>
            <p className="leading-relaxed">{payout.failure_reason}</p>
          </div>
        </div>
      )}

      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sidebar/10 dark:border-white/10 pb-2">
          <div className="flex items-center gap-2 text-primary font-bold text-sm">
            <ArrowUpRight className="size-4" />
            <span>ملخص التحويل المالي</span>
          </div>
          <PayoutStatusBadge status={payout.status} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">المبلغ المحوّل</span>
            <span className="font-bold text-navy dark:text-coastal-white text-sm">
              {payout.amount || "0.00"} {payout.currency}
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">بوابة الدفع</span>
            <span className="font-mono uppercase font-semibold text-sidebar dark:text-white">
              {payout.provider_code || "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">تاريخ المعالجة</span>
            <span className="font-medium text-sidebar dark:text-white">
              {payout.processed_at
                ? formatDateToDDMMYYYY(payout.processed_at)
                : "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">تاريخ الإنشاء</span>
            <span className="font-medium text-sidebar dark:text-white">
              {payout.created_at
                ? formatDateToDDMMYYYY(payout.created_at)
                : "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">آخر تحديث</span>
            <span className="font-medium text-sidebar dark:text-white">
              {payout.updated_at
                ? formatDateToDDMMYYYY(payout.updated_at)
                : "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">معرّف المزود (Provider Payout ID)</span>
            <span
              className="font-mono text-[11px] text-sidebar dark:text-white break-all"
              dir="ltr"
            >
              {payout.provider_payout_id || "—"}
            </span>
          </div>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3 text-xs">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
          <Link2 className="size-4" />
          <span>المعرّفات والمراجع المرتبطة</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">معرّف التحويل (Payout ID)</span>
            <span className="font-mono text-[11px] text-muted-foreground break-all" dir="ltr">
              {payout.id || "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">معرّف المحفظة (Wallet ID)</span>
            <span className="font-mono text-[11px] text-muted-foreground break-all" dir="ltr">
              {payout.wallet_id || "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">معرّف طلب السحب (Withdrawal Request ID)</span>
            <span className="font-mono text-[11px] text-muted-foreground break-all" dir="ltr">
              {payout.withdrawal_request_id || "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">معرّف المستخدم (User ID)</span>
            <span className="font-mono text-[11px] text-muted-foreground break-all" dir="ltr">
              {payout.destination?.user_id || "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5 sm:col-span-2">
            <span className="text-muted-foreground">معرّف وسيلة السحب (Destination ID)</span>
            <span className="font-mono text-[11px] text-muted-foreground break-all" dir="ltr">
              {payout.destination_id || "—"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
