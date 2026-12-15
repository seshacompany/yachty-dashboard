import { cn } from "@/lib/utils";
import { BOOKING_STATUS_CONFIG } from "../../data/bookings.constants";
import type { BookingStatus } from "../../types/bookings.types";

type Props = { status: BookingStatus };

export function BookingStatusBadge({ status }: Props) {
  const config = BOOKING_STATUS_CONFIG[status] ?? {
    label: status || "—",
    className: "bg-muted text-muted-foreground border border-border",
  };

  return (
    <span className={cn("inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", config.className)}>
      {config.label}
    </span>
  );
}
