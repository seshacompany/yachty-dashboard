import { Landmark } from "lucide-react";
import { getDestinationTypeLabel } from "@/features/payout-destinations/types/payoutDestinations.types";
import { DetailField } from "@/shared/components/DetailField";
import type { PayoutDestinationInfo } from "../../types/payouts.types";

type Props = { destination: PayoutDestinationInfo | null };

export function PayoutDestinationSection({ destination }: Props) {
  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <Landmark className="size-4" /><span>بيانات الحساب البنكي المستلم</span>
      </div>
      {!destination ? (
        <p className="text-xs text-muted-foreground">لا توجد بيانات حساب بنكي مرتبطة</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <DetailField label="اسم البنك" value={destination.bank_name || "—"} valueClassName="font-semibold" />
          <DetailField label="صاحب الحساب" value={destination.account_holder || "—"} valueClassName="font-semibold" />
          <DetailField label="النوع وآخر 4 أرقام" value={`${getDestinationTypeLabel(destination.destination_type)} • ${destination.last4 ? `•••• ${destination.last4}` : "—"}`} />
          <DetailField label="حالة توثيق الحساب" value={destination.verification_status || "—"} />
          <DetailField label="بوابة الدفع / العملة" value={`${destination.provider_code || "—"} (${destination.currency})`} valueClassName="uppercase font-mono" />
        </div>
      )}
    </div>
  );
}
