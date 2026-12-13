import { cn } from "@/lib/utils";
import { PAYMENT_TYPE_BADGE_CONFIG } from "../../data/payments.constants";
import type { PaymentType } from "../../types/payments.types";

type PaymentTypeBadgeProps = {
  paymentType: PaymentType | string;
  className?: string;
};

export function PaymentTypeBadge({
  paymentType,
  className,
}: PaymentTypeBadgeProps) {
  const config = PAYMENT_TYPE_BADGE_CONFIG[paymentType as PaymentType] ?? {
    label: paymentType || "—",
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
