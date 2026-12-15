import { cn } from "@/lib/utils";
import { SUBSCRIPTION_TARGET_CONFIG } from "../../data/listingSubscriptions.constants";
import type { SubscriptionTargetType } from "../../types/listingSubscriptions.types";

type Props = { targetType: SubscriptionTargetType };

export function SubscriptionTargetBadge({ targetType }: Props) {
  const config = SUBSCRIPTION_TARGET_CONFIG[targetType] ?? {
    label: targetType || "—",
    className: "bg-muted text-muted-foreground border border-border",
  };

  return (
    <span className={cn("inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap", config.className)}>
      {config.label}
    </span>
  );
}
