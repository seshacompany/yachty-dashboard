import { DetailField } from "@/shared/components/DetailField";
import type { DepositBooking, DepositUser } from "../../types/securityDeposits.types";

const getUserName = (u?: DepositUser | null) => u?.profile?.full_name || u?.company?.company_name || "—";

export function DepositPartiesSection({ booking }: { booking: DepositBooking | null }) {
  if (!booking) return null;

  return (
    <div className="rounded-xl border border-border/70 bg-muted/20 p-4 space-y-3">
      <h4 className="text-sm font-semibold text-foreground">الأطراف (المستأجر والمالك)</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <DetailField label="معرّف المستأجر" value={booking.renter_user_id || "—"} mono ltr />
        <DetailField label="المستأجر" value={booking.renter?.email || booking.renter?.phone || getUserName(booking.renter)} ltr />
        <DetailField label="معرّف المالك" value={booking.owner_user_id || "—"} mono ltr />
        <DetailField label="المالك" value={booking.owner?.email || booking.owner?.phone || getUserName(booking.owner)} ltr />
      </div>
    </div>
  );
}
