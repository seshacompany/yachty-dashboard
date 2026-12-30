import { cn } from "@/lib/utils";
import { REFUND_TARGET_CONFIG } from "../../data/refunds.constants";
import type { RefundTargetType } from "../../types/refunds.types";

export function RefundTargetBadge({ targetType }: { targetType: RefundTargetType }) {
  const cfg = REFUND_TARGET_CONFIG[targetType] ?? {
    label: targetType || "—",
    className: "bg-muted text-muted-foreground border border-border",
  };

  return (
    <span className={cn("inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", cfg.className)}>
      {cfg.label}
    </span>
  );
}
