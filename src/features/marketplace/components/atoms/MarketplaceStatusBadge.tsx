import { cn } from "@/lib/utils";
import { MARKETPLACE_STATUS_CONFIG } from "../../data/marketplace.constants";
import type { MarketplaceProductStatus } from "../../types/marketplace.types";

type MarketplaceStatusBadgeProps = {
  status: MarketplaceProductStatus;
  className?: string;
};

export function MarketplaceStatusBadge({
  status,
  className,
}: MarketplaceStatusBadgeProps) {
  const config = MARKETPLACE_STATUS_CONFIG[status] ?? {
    label: status,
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
