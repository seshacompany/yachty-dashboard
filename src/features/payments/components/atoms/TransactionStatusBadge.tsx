import { cn } from "@/lib/utils";
import { PAYMENT_STATUS_BADGE_CONFIG } from "../../data/payments.constants";
import type { PaymentStatus } from "../../types/payments.types";

type TransactionStatusBadgeProps = {
  status: PaymentStatus | string;
  className?: string;
};

export function TransactionStatusBadge({
  status,
  className,
}: TransactionStatusBadgeProps) {
  const config = PAYMENT_STATUS_BADGE_CONFIG[status as PaymentStatus] ?? {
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
