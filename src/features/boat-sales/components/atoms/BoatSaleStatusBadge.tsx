import { cn } from "@/lib/utils";
import {
  boatSaleStatusBadgeStyles,
  boatSaleStatusValue,
} from "../../data/tableData";
import type { BoatSaleStatus } from "../../types";

type BoatSaleStatusBadgeProps = {
  status: BoatSaleStatus | string;
  className?: string;
};

export function BoatSaleStatusBadge({
  status,
  className,
}: BoatSaleStatusBadgeProps) {
  return (
    <span
      className={cn(
        "rounded-full px-3 py-1 text-xs font-semibold border inline-block",
        boatSaleStatusBadgeStyles[status as BoatSaleStatus] ||
          "text-sidebar bg-muted",
        className,
      )}
    >
      {boatSaleStatusValue[status as BoatSaleStatus] || status}
    </span>
  );
}
