import { cn } from "@/lib/utils";
import { REFUND_STATUS_CONFIG } from "../../data/refunds.constants";
import type { RefundStatus } from "../../types/refunds.types";

export function RefundStatusBadge({ status }: { status: RefundStatus }) {
  const cfg = REFUND_STATUS_CONFIG[status] ?? {
    label: status || "—",
    className: "bg-muted text-muted-foreground border border-border",
  };

  return (
    <span className={cn("inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", cfg.className)}>
      {cfg.label}
    </span>
  );
}
