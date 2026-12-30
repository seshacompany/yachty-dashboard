import { DetailField } from "@/shared/components/DetailField";
import type { DepositBooking } from "../../types/securityDeposits.types";

export function DepositBookingSection({ booking }: { booking: DepositBooking | null }) {
  if (!booking) return null;
  const listingTitle = booking.listing ? `${booking.listing.brand || ""} ${booking.listing.model || ""}`.trim() : "—";
  const period = `${booking.starts_on} ← ${booking.ends_on}`;

  return (
    <div className="rounded-xl border border-border/70 bg-muted/20 p-4 space-y-3">
      <h4 className="text-sm font-semibold text-foreground">بيانات الحجز المرتبط</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <DetailField label="اليخت / الرحلة" value={listingTitle || "—"} />
        <DetailField label="نوع الإدراج" value={booking.listing_type || "—"} />
        <DetailField label="الفترة" value={period} ltr />
        <DetailField label="حالة الحجز" value={booking.status || "—"} />
        <DetailField label="إجمالي العميل" value={`${Number(booking.customer_total || 0).toLocaleString()} ${booking.currency || ""}`} ltr />
        <DetailField label="الموقع" value={booking.listing?.location || "—"} />
      </div>
    </div>
  );
}
