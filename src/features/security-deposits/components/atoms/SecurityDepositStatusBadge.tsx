import { cn } from "@/lib/utils";
import { SECURITY_DEPOSIT_STATUS_CONFIG } from "../../data/securityDeposits.constants";
import type { SecurityDepositStatus } from "../../types/securityDeposits.types";

export function SecurityDepositStatusBadge({ status }: { status: SecurityDepositStatus }) {
  const cfg = SECURITY_DEPOSIT_STATUS_CONFIG[status] ?? {
    label: status || "—",
    className: "bg-muted text-muted-foreground border border-border",
  };

  return (
    <span className={cn("inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", cfg.className)}>
      {cfg.label}
    </span>
  );
}
