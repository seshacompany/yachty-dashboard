import { cn } from "@/lib/utils";
import { VERIFICATION_STATUS_CONFIG } from "../../data/payoutDestinations.constants";
import type { PayoutDestinationVerificationStatus } from "../../types/payoutDestinations.types";

type VerificationStatusBadgeProps = {
  status: PayoutDestinationVerificationStatus;
  className?: string;
};

export function VerificationStatusBadge({
  status,
  className,
}: VerificationStatusBadgeProps) {
  const config = VERIFICATION_STATUS_CONFIG[status] ?? {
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
