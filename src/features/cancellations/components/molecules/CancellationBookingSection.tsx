import { Ship } from "lucide-react";
import { DetailField } from "@/shared/components/DetailField";
import type { CancellationBooking } from "../../types/cancellations.types";

export function CancellationBookingSection({ booking }: { booking: CancellationBooking | null }) {
  if (!booking) return null;
  const l = booking.listing;
  const p = booking.price_breakdown;
  const c = p?.currency || booking.currency || "";

  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <Ship className="size-4" /><span>الحجز وتفاصيل التسعير</span>
      </div>
      <div className="flex items-center gap-3">
        {l?.image_url && <img src={l.image_url} alt={l.model} className="size-12 rounded-lg object-cover shrink-0" />}
        <div className="text-xs">
          <p className="font-bold text-sm text-sidebar dark:text-white">{l ? `${l.brand} ${l.model}` : "—"}</p>
          <p className="text-muted-foreground">{booking.listing_type} • {l?.location || "—"}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <DetailField label="الفترة" value={`${booking.starts_on} ← ${booking.ends_on}`} mono ltr />
        <DetailField label="الأيام / الأفراد" value={`${booking.rental_days ?? 0} أيام • ${booking.group_size ?? "—"}`} />
        <DetailField label="وقت الانطلاق" value={booking.departure_time || "—"} />
        <DetailField label="حالة الحجز" value={booking.status || "—"} />
        <DetailField label="السعر اليومي" value={p?.daily_price ? `${p.daily_price} ${c}` : "—"} />
        <DetailField label="المبلغ الأساسي" value={p?.base_amount ? `${p.base_amount} ${c}` : "—"} />
        <DetailField label="رسوم المستأجر" value={p?.renter_fee_amount ? `${p.renter_fee_amount} ${c}` : "—"} />
        <DetailField label="إجمالي العميل" value={p?.customer_total ? `${p.customer_total} ${c}` : "—"} valueClassName="font-bold" />
        <DetailField label="رسوم المالك" value={p?.owner_fee_amount ? `${p.owner_fee_amount} ${c}` : "—"} />
        <DetailField label="صافي المالك" value={p?.owner_net_amount ? `${p.owner_net_amount} ${c}` : "—"} />
        <DetailField label="العربون" value={p?.deposit_amount ? `${p.deposit_amount} ${c}` : "—"} />
      </div>
    </div>
  );
}
