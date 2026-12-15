import { cn } from "@/lib/utils";
import { SUBSCRIPTION_STATUS_CONFIG } from "../../data/listingSubscriptions.constants";
import type { SubscriptionStatus } from "../../types/listingSubscriptions.types";

type Props = { status: SubscriptionStatus };

export function SubscriptionStatusBadge({ status }: Props) {
  const config = SUBSCRIPTION_STATUS_CONFIG[status] ?? {
    label: status || "—",
    className: "bg-muted text-muted-foreground border border-border",
  };

  return (
    <span className={cn("inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", config.className)}>
      {config.label}
    </span>
  );
}
