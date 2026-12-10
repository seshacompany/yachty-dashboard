import { cn } from "@/lib/utils";
import {
  boatSaleTypeBadgeStyles,
  boatSaleTypeValue,
} from "../../data/tableData";
import type { BoatSaleType } from "../../types";

type SaleTypeBadgeProps = {
  saleType: BoatSaleType | string;
  className?: string;
};

export function SaleTypeBadge({ saleType, className }: SaleTypeBadgeProps) {
  return (
    <span
      className={cn(
        "rounded-full px-3 py-1 text-xs font-semibold border inline-block",
        boatSaleTypeBadgeStyles[saleType as BoatSaleType] ||
          "text-sidebar bg-muted",
        className,
      )}
    >
      {boatSaleTypeValue[saleType as BoatSaleType] || saleType}
    </span>
  );
}
