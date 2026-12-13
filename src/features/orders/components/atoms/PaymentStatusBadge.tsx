import { cn } from "@/lib/utils";
import { PAYMENT_STATUS_CONFIG } from "../../data/orders.constants";
import type { OrderPaymentStatus } from "../../types/orders.types";

type PaymentStatusBadgeProps = {
  status: OrderPaymentStatus | string;
  className?: string;
};

export function PaymentStatusBadge({
  status,
  className,
}: PaymentStatusBadgeProps) {
  const config =
    PAYMENT_STATUS_CONFIG[status as OrderPaymentStatus] ?? {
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
