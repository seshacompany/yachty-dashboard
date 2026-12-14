import { cn } from "@/lib/utils";
import { WITHDRAWAL_STATUS_CONFIG } from "../../data/withdrawalRequests.constants";
import type { WithdrawalStatus } from "../../types/withdrawalRequests.types";

type WithdrawalStatusBadgeProps = {
  status: WithdrawalStatus;
  className?: string;
};

export function WithdrawalStatusBadge({
  status,
  className,
}: WithdrawalStatusBadgeProps) {
  const config = WITHDRAWAL_STATUS_CONFIG[status] ?? {
    label: status || "—",
    className: "bg-muted text-muted-foreground border border-border",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        config.className,
        className,
      )}
    >
      {config.label}
    </span>
  );
}
