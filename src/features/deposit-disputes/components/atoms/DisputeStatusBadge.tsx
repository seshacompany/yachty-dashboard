import { cn } from "@/lib/utils";
import { DISPUTE_STATUS_CONFIG } from "../../data/depositDisputes.constants";
import type { DisputeStatus } from "../../types/depositDisputes.types";

export function DisputeStatusBadge({ status }: { status: DisputeStatus }) {
  const cfg = DISPUTE_STATUS_CONFIG[status] ?? {
    label: status || "—",
    className: "bg-muted text-muted-foreground border border-border",
  };

  return (
    <span className={cn("inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", cfg.className)}>
      {cfg.label}
    </span>
  );
}
