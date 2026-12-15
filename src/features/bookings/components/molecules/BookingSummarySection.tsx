import { Calendar } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
import type { Booking } from "../../types/bookings.types";
import { BookingListingTypeBadge } from "../atoms/BookingListingTypeBadge";
import { BookingStatusBadge } from "../atoms/BookingStatusBadge";

export function BookingSummarySection({ booking }: { booking: Booking }) {
  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sidebar/10 dark:border-white/10 pb-2">
        <div className="flex items-center gap-2 text-primary font-bold text-sm"><Calendar className="size-4" /><span>ملخص الحجز والبيانات المالية</span></div>
        <div className="flex items-center gap-2">
          <BookingListingTypeBadge listingType={booking.listing_type} />
          <BookingStatusBadge status={booking.status} />
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        <DetailField label="الفترة" value={`${booking.starts_on} ← ${booking.ends_on}`} mono ltr />
        <DetailField label="عدد الأيام" value={`${booking.rental_days ?? 0} أيام`} />
        <DetailField label="المبلغ الأساسي" value={`${booking.base_amount || "0.00"} ${booking.currency}`} />
        <DetailField label="إجمالي العميل" value={`${booking.customer_total || "0.00"} ${booking.currency}`} valueClassName="font-bold text-sm" />
        <DetailField label="رسوم المستأجر" value={`${booking.renter_fee_amount || "0.00"} ${booking.currency}`} />
        <DetailField label="رسوم المالك" value={`${booking.owner_fee_amount || "0.00"} ${booking.currency}`} />
        <DetailField label="صافي المالك" value={`${booking.owner_net_amount || "0.00"} ${booking.currency}`} valueClassName="font-bold text-emerald-700 dark:text-emerald-400" />
        <DetailField label="التأمين / العربون" value={booking.deposit_amount ? `${booking.deposit_amount} ${booking.currency}` : "—"} />
        <DetailField label="تاريخ الدفع" value={booking.paid_at ? formatDateToDDMMYYYY(booking.paid_at) : "—"} />
        <DetailField label="تاريخ الإنشاء" value={booking.created_at ? formatDateToDDMMYYYY(booking.created_at) : "—"} />
        <DetailField label="معرّف الحجز" value={booking.id} mono ltr className="col-span-2" />
      </div>
    </div>
  );
}
