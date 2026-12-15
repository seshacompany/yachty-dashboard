import { cn } from "@/lib/utils";
import { BOOKING_LISTING_TYPE_CONFIG } from "../../data/bookings.constants";
import type { BookingListingType } from "../../types/bookings.types";

type Props = { listingType: BookingListingType };

export function BookingListingTypeBadge({ listingType }: Props) {
  const config = BOOKING_LISTING_TYPE_CONFIG[listingType] ?? {
    label: listingType || "—",
    className: "bg-muted text-muted-foreground border border-border",
  };

  return (
    <span className={cn("inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", config.className)}>
      {config.label}
    </span>
  );
}
