import { Landmark } from "lucide-react";
import { getDestinationTypeLabel } from "@/features/payout-destinations/types/payoutDestinations.types";
import type { PayoutDestinationInfo } from "../../types/payouts.types";

type PayoutDestinationSectionProps = {
  destination: PayoutDestinationInfo | null;
};

export function PayoutDestinationSection({
  destination,
}: PayoutDestinationSectionProps) {
  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3 text-xs">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <Landmark className="size-4" />
        <span>بيانات الحساب البنكي المستلم</span>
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
            <span className="text-muted-foreground">حالة توثيق الحساب</span>
            <span className="font-semibold text-sidebar dark:text-white">
              {destination.verification_status || "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">بوابة الدفع / العملة</span>
            <span className="font-mono uppercase font-semibold text-sidebar dark:text-white">
              {destination.provider_code || "—"} ({destination.currency})
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
