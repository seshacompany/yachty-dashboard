import { cn } from "@/lib/utils";
import { CHARTER_STATUS_CONFIG } from "../../data/charters.constants";
import type { CharterStatus } from "../../types/charters.types";

type CharterStatusBadgeProps = {
  status: CharterStatus;
  className?: string;
};

export function CharterStatusBadge({
  status,
  className,
}: CharterStatusBadgeProps) {
  const config = CHARTER_STATUS_CONFIG[status] ?? {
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
