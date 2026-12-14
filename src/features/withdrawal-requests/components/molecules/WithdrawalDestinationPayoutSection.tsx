import { AlertTriangle, ArrowUpRight, Landmark } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { getDestinationTypeLabel } from "@/features/payout-destinations/types/payoutDestinations.types";
import type {
  LinkedPayoutRecord,
  WithdrawalDestination,
} from "../../types/withdrawalRequests.types";

type WithdrawalDestinationPayoutSectionProps = {
  destination: WithdrawalDestination | null;
  payout?: LinkedPayoutRecord | null;
};

export function WithdrawalDestinationPayoutSection({
  destination,
  payout,
}: WithdrawalDestinationPayoutSectionProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3 text-xs">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
          <Landmark className="size-4" />
          <span>الحساب البنكي المستلم (Destination)</span>
        </div>

        {!destination ? (
          <p className="text-muted-foreground">لا توجد بيانات حساب بنكي مرتبطة</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">اسم البنك</span>
              <span className="font-semibold text-sidebar dark:text-white">
                {destination.bank_name || "—"}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">صاحب الحساب</span>
              <span className="font-semibold text-sidebar dark:text-white">
                {destination.account_holder || "—"}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">النوع وآخر 4 أرقام</span>
              <span className="font-medium text-sidebar dark:text-white">
                {getDestinationTypeLabel(destination.destination_type)} •{" "}
                <span className="font-mono" dir="ltr">
                  {destination.last4 ? `•••• ${destination.last4}` : "—"}
                </span>
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">المزود والعملة</span>
              <span className="font-mono uppercase font-semibold text-sidebar dark:text-white">
                {destination.provider_code || "—"} ({destination.currency})
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">حالة توثيق الحساب</span>
              <span className="font-semibold text-sidebar dark:text-white">
                {destination.verification_status || "—"}
              </span>
            </div>
          </div>
        )}
      </div>

      {payout && (
        <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3 text-xs">
          <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
            <ArrowUpRight className="size-4" />
            <span>سجل التحويل المالي المرتبط (Linked Payout)</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">المبلغ والحالة</span>
              <span className="font-bold text-sidebar dark:text-white">
                {payout.amount} {payout.currency} ({payout.status || "—"})
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">بوابة الدفع</span>
              <span className="font-mono uppercase font-semibold text-sidebar dark:text-white">
                {payout.provider_code || "—"}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">تاريخ التنفيذ</span>
              <span className="font-medium text-sidebar dark:text-white">
                {payout.processed_at
                  ? formatDateToDDMMYYYY(payout.processed_at)
                  : "—"}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">معرّف التحويل (Payout ID)</span>
              <span
                className="font-mono text-[11px] text-muted-foreground break-all"
                dir="ltr"
              >
                {payout.provider_payout_id || payout.id || "—"}
              </span>
            </div>
          </div>

          {payout.failure_reason && (
            <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30 flex items-start gap-2 text-destructive">
              <AlertTriangle className="size-4 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-0.5">
                <span className="font-bold">سبب فشل التحويل:</span>
                <span>{payout.failure_reason}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
