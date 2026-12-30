import { cn } from "@/lib/utils";
import { CANCELLATION_STATUS_CONFIG } from "../../data/cancellations.constants";
import type { CancellationStatus } from "../../types/cancellations.types";

type Props = { status: CancellationStatus };

export function CancellationStatusBadge({ status }: Props) {
  const config = CANCELLATION_STATUS_CONFIG[status] ?? {
    label: status || "—",
    className: "bg-muted text-muted-foreground border border-border",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        config.className,
      )}
    >
      {config.label}
    </span>
  );
}
