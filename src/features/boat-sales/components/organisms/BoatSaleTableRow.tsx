import { Gavel, Ship } from "lucide-react";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import { headers } from "../../data/tableData";
import { getBoatSaleOwnerName, type BoatSaleItem } from "../../types";
import { BoatSaleStatusBadge } from "../atoms/BoatSaleStatusBadge";
import { SaleTypeBadge } from "../atoms/SaleTypeBadge";

type BoatSaleTableRowProps = {
  sale: BoatSaleItem;
  selected: string[];
  setSelected: (value: React.SetStateAction<string[]>) => void;
  onRowClick: (sale: BoatSaleItem) => void;
  onOpenDecision: (sale: BoatSaleItem) => void;
};

export function BoatSaleTableRow({
  sale,
  selected,
  setSelected,
  onRowClick,
  onOpenDecision,
}: BoatSaleTableRowProps) {
  const isSelected = selected.includes(sale.id);
  const thumbnailUrl = sale.media?.[0]?.url;
  const ownerName = getBoatSaleOwnerName(sale.owner);

  const toggleOne = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  return (
    <tr
      onClick={() => onRowClick(sale)}
      className={cn(
        "border-t py-2 border-sidebar/20 dark:border-white/10 transition-colors cursor-pointer",
        isSelected
          ? "bg-muted/60 dark:bg-popover-dark/40"
          : "hover:bg-muted/30 dark:hover:bg-card-dark/40",
      )}
    >
      <td
        className="p-3 py-5 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center">
          <Checkbox
            checked={isSelected}
            onCheckedChange={() => toggleOne(sale.id)}
          />
        </div>
      </td>

      {headers.map(({ key }) => (
        <td key={key} className="p-3 py-5 text-center">
          {key === "boat" ? (
            <div className="flex items-center justify-center gap-3">
              {thumbnailUrl ? (
                <img
                  src={thumbnailUrl}
                  alt={`${sale.brand} ${sale.model}`}
                  className="size-10 rounded-lg object-cover border border-sidebar/15 dark:border-white/10 shrink-0"
                />
              ) : (
                <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Ship className="size-5" />
                </div>
              )}
              <div className="flex flex-col items-start text-right">
                <span className="font-semibold text-sidebar dark:text-white text-sm">
                  {sale.brand} {sale.model}
                </span>
                <span className="text-xs text-muted-foreground">
                  {sale.boat_type} • {sale.year_built}
                </span>
              </div>
            </div>
          ) : key === "sale_type" ? (
            <SaleTypeBadge saleType={sale.sale_type} />
          ) : key === "owner" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-medium text-sidebar dark:text-white">
                {ownerName}
              </span>
              {(sale.owner?.phone || sale.owner?.email) && (
                <span className="text-xs text-muted-foreground" dir="ltr">
                  {sale.owner.phone || sale.owner.email}
                </span>
              )}
            </div>
          ) : key === "specs_location" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-medium text-sidebar dark:text-white">
                {sale.length_ft} قدم
              </span>
              <span className="text-xs text-muted-foreground">
                {sale.location || "—"}
              </span>
            </div>
          ) : key === "price" ? (
            <div className="flex flex-col items-center gap-1">
              <span className="text-sm font-bold text-sidebar dark:text-white">
                {sale.price.toLocaleString()} {sale.currency}
              </span>
              {sale.negotiable && (
                <span className="rounded-full px-2 py-0.5 text-[10px] font-medium bg-primary/10 text-primary border border-primary/20">
                  قابل للتفاوض
                </span>
              )}
            </div>
          ) : key === "status" ? (
            <BoatSaleStatusBadge status={sale.status} />
          ) : key === "actions" ? (
            <div
              className="flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDecision(sale);
                }}
                className="size-8 rounded-lg flex items-center justify-center transition-all cursor-pointer bg-amber-500/15 text-amber-600 dark:text-amber-400 hover:bg-amber-500 hover:text-white"
                title="تغيير الحالة / اتخاذ قرار"
              >
                <Gavel className="size-4" />
              </button>
            </div>
          ) : null}
        </td>
      ))}
    </tr>
  );
}
