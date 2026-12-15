import { Ship } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import type { Booking } from "../../types/bookings.types";
import { BookingListingTypeBadge } from "../atoms/BookingListingTypeBadge";
import { BookingStatusBadge } from "../atoms/BookingStatusBadge";

type Props = { booking: Booking; selected: string[]; setSelected: React.Dispatch<React.SetStateAction<string[]>>; onRowClick: (b: Booking) => void };

export function BookingsTableRow({ booking, selected, setSelected, onRowClick }: Props) {
  const isSelected = selected.includes(booking.id);
  const l = booking.listing;

  return (
    <tr onClick={() => onRowClick(booking)} className={cn("border-t border-sidebar/20 dark:border-white/10 transition-colors cursor-pointer", isSelected ? "bg-muted/60 dark:bg-popover-dark/40" : "hover:bg-muted/30 dark:hover:bg-card-dark/40")}>
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <Checkbox checked={isSelected} onCheckedChange={() => setSelected((p) => (p.includes(booking.id) ? p.filter((i) => i !== booking.id) : [...p, booking.id]))} />
      </td>
      <td className="p-3 py-5 text-center"><BookingListingTypeBadge listingType={booking.listing_type} /></td>
      <td className="p-3 py-5 text-center">
        <div className="flex items-center justify-center gap-2.5">
          {l?.image_url ? <img src={l.image_url} alt={l.model} className="size-9 rounded-lg object-cover shrink-0" /> : <div className="size-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0"><Ship className="size-4" /></div>}
          <div className="text-start max-w-[160px]">
            <span className="block text-sm font-semibold text-sidebar dark:text-white truncate">{l ? `${l.brand} ${l.model}` : "—"}</span>
            <span className="block text-[11px] text-muted-foreground truncate">{l?.location || "—"}</span>
          </div>
        </div>
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-xs font-mono text-sidebar dark:text-white whitespace-nowrap" dir="ltr">{booking.starts_on} ← {booking.ends_on}</span>
        <span className="text-[11px] text-muted-foreground">{booking.rental_days ?? 0} أيام</span>
      </td>
      <td className="p-3 py-5 text-center text-sm font-bold text-sidebar dark:text-white whitespace-nowrap">{booking.customer_total || "0.00"} {booking.currency}</td>
      <td className="p-3 py-5 text-center"><BookingStatusBadge status={booking.status} /></td>
      <td className="p-3 py-5 text-center text-xs text-sidebar/80 dark:text-white/80 whitespace-nowrap">{booking.created_at ? formatDateToDDMMYYYY(booking.created_at) : "—"}</td>
    </tr>
  );
}
