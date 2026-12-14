import { AlertTriangle, ArrowUpRight, Landmark } from "lucide-react";
import { getDestinationTypeLabel } from "@/features/payout-destinations/types/payoutDestinations.types";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
import type { LinkedPayoutRecord, WithdrawalDestination } from "../../types/withdrawalRequests.types";

type Props = {
  destination: WithdrawalDestination | null;
  payout?: LinkedPayoutRecord | null;
};

export function WithdrawalDestinationPayoutSection({ destination, payout }: Props) {
  return (
    <div className="flex flex-col gap-4">
      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
          <Landmark className="size-4" /><span>الحساب البنكي المستلم (Destination)</span>
        </div>
        {!destination ? (
          <p className="text-xs text-muted-foreground">لا توجد بيانات حساب بنكي مرتبطة</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <DetailField label="اسم البنك" value={destination.bank_name || "—"} valueClassName="font-semibold" />
            <DetailField label="صاحب الحساب" value={destination.account_holder || "—"} valueClassName="font-semibold" />
            <DetailField label="النوع وآخر 4 أرقام" value={`${getDestinationTypeLabel(destination.destination_type)} • ${destination.last4 ? `•••• ${destination.last4}` : "—"}`} />
            <DetailField label="المزود والعملة" value={`${destination.provider_code || "—"} (${destination.currency})`} valueClassName="uppercase font-mono" />
            <DetailField label="حالة توثيق الحساب" value={destination.verification_status || "—"} />
          </div>
        )}
      </div>

      {payout && (
        <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
            <ArrowUpRight className="size-4" /><span>سجل التحويل المالي المرتبط (Linked Payout)</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <DetailField label="المبلغ والحالة" value={`${payout.amount} ${payout.currency} (${payout.status || "—"})`} valueClassName="font-bold" />
            <DetailField label="بوابة الدفع" value={payout.provider_code || "—"} valueClassName="uppercase font-mono" />
            <DetailField label="تاريخ التنفيذ" value={payout.processed_at ? formatDateToDDMMYYYY(payout.processed_at) : "—"} />
            <DetailField label="معرّف التحويل" value={payout.provider_payout_id || payout.id || "—"} mono ltr />
          </div>
          {payout.failure_reason && (
            <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30 flex items-start gap-2 text-destructive text-xs">
              <AlertTriangle className="size-4 shrink-0 mt-0.5" /><div><span className="font-bold">سبب فشل التحويل: </span>{payout.failure_reason}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
