import { Ship, User } from "lucide-react";
import { DetailField } from "@/shared/components/DetailField";
import type { Booking, BookingParty } from "../../types/bookings.types";

const getPartyName = (p: BookingParty | null) =>
  p?.company?.company_name || p?.profile?.full_name || p?.email || "—";

export function BookingPartiesSection({ booking }: { booking: Booking }) {
  const l = booking.listing;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-2.5">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2"><Ship className="size-4" /><span>اليخت / الرحلة</span></div>
        <DetailField label="الاسم" value={l ? `${l.brand} ${l.model}` : "—"} valueClassName="font-semibold" />
        <DetailField label="النوع والموقع" value={l ? `${l.boat_type} • ${l.location}` : "—"} />
        <DetailField label="معرّف الإعلان" value={l?.id || booking.boat_rental_id || booking.yacht_charter_id || "—"} mono ltr />
      </div>

      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-2.5">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2"><User className="size-4" /><span>المستأجر</span></div>
        <DetailField label="الاسم / البريد" value={getPartyName(booking.renter)} valueClassName="font-semibold" />
        <DetailField label="الهاتف" value={booking.renter?.phone || "—"} ltr />
        <DetailField label="معرّف المستأجر" value={booking.renter_user_id} mono ltr />
      </div>

      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-2.5">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2"><User className="size-4" /><span>المالك</span></div>
        <DetailField label="الاسم / البريد" value={getPartyName(booking.owner)} valueClassName="font-semibold" />
        <DetailField label="الهاتف" value={booking.owner?.phone || "—"} ltr />
        <DetailField label="معرّف المالك" value={booking.owner_user_id} mono ltr />
      </div>
    </div>
  );
}
