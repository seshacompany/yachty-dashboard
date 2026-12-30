import { cn } from "@/lib/utils";
import { DISPUTE_DECISION_CONFIG } from "../../data/depositDisputes.constants";
import type { DisputeDecision } from "../../types/depositDisputes.types";

export function DisputeDecisionBadge({ decision }: { decision: DisputeDecision | null }) {
  if (!decision) return <span className="text-xs text-muted-foreground">—</span>;
  const cfg = DISPUTE_DECISION_CONFIG[decision] ?? {
    label: decision,
    className: "bg-muted text-muted-foreground border border-border",
  };

  return (
    <span className={cn("inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", cfg.className)}>
      {cfg.label}
    </span>
  );
}
