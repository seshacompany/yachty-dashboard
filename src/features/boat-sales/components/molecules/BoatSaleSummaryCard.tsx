import { getBoatSaleOwnerName, type BoatSaleItem } from "../../types";
import { BoatSaleStatusBadge } from "../atoms/BoatSaleStatusBadge";

type BoatSaleSummaryCardProps = {
  sale: BoatSaleItem;
};

export function BoatSaleSummaryCard({ sale }: BoatSaleSummaryCardProps) {
  return (
    <div className="p-3 rounded-lg bg-muted/60 dark:bg-popover-dark/60 text-sm flex flex-col gap-2 border border-sidebar/10 dark:border-white/5">
      <div className="flex justify-between items-center">
        <span className="text-sidebar/70 dark:text-white/60">اليخت:</span>
        <span className="font-semibold text-sidebar dark:text-white">
          {sale.brand} {sale.model}
        </span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sidebar/70 dark:text-white/60">البائع:</span>
        <span className="text-sidebar/90 dark:text-white/80 text-xs">
          {getBoatSaleOwnerName(sale.owner)}
        </span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sidebar/70 dark:text-white/60">
          الحالة الحالية:
        </span>
        <BoatSaleStatusBadge
          status={sale.status}
          className="px-2.5 py-0.5"
        />
      </div>
    </div>
  );
}
