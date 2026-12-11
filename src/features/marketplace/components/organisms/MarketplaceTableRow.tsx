import { Gavel, Package } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import { MARKETPLACE_TABLE_HEADERS } from "../../data/marketplace.constants";
import {
  getMarketplaceSellerName,
  type MarketplaceProduct,
} from "../../types/marketplace.types";
import { EquipmentClassBadge } from "../atoms/EquipmentClassBadge";
import { MarketplaceStatusBadge } from "../atoms/MarketplaceStatusBadge";

type MarketplaceTableRowProps = {
  product: MarketplaceProduct;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onRowClick: (product: MarketplaceProduct) => void;
  onOpenDecision: (product: MarketplaceProduct) => void;
};

export function MarketplaceTableRow({
  product,
  selected,
  setSelected,
  onRowClick,
  onOpenDecision,
}: MarketplaceTableRowProps) {
  const isSelected = selected.includes(product.id);
  const thumbnailUrl = product.files_url?.[0]?.url;
  const sellerName = getMarketplaceSellerName(product.seller);

  const toggleOne = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <tr
      onClick={() => onRowClick(product)}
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
            onCheckedChange={() => toggleOne(product.id)}
          />
        </div>
      </td>

      {MARKETPLACE_TABLE_HEADERS.map(({ key }) => (
        <td key={key} className="p-3 py-5 text-center">
          {key === "product" ? (
            <div className="flex items-center justify-center gap-3">
              {thumbnailUrl ? (
                <img
                  src={thumbnailUrl}
                  alt={product.name}
                  className="size-10 rounded-lg object-cover border border-sidebar/15 dark:border-white/10 shrink-0"
                />
              ) : (
                <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Package className="size-5" />
                </div>
              )}
              <div className="flex flex-col items-start text-start max-w-[200px]">
                <span className="font-semibold text-sidebar dark:text-white text-sm truncate w-full">
                  {product.name || "—"}
                </span>
                <span className="text-xs text-muted-foreground truncate w-full">
                  {product.description || "—"}
                </span>
              </div>
            </div>
          ) : key === "equipment_class" ? (
            <EquipmentClassBadge equipmentClass={product.equipment_class} />
          ) : key === "price_stock" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-bold text-sidebar dark:text-white">
                {product.price.toLocaleString()} {product.currency}
              </span>
              <span className="text-xs text-muted-foreground">
                المخزون: {product.stock_quantity}
              </span>
            </div>
          ) : key === "seller" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-medium text-sidebar dark:text-white">
                {sellerName}
              </span>
              {(product.seller?.phone || product.seller?.email) && (
                <span className="text-xs text-muted-foreground" dir="ltr">
                  {product.seller.phone || product.seller.email}
                </span>
              )}
            </div>
          ) : key === "status" ? (
            <MarketplaceStatusBadge status={product.status} />
          ) : key === "created_at" ? (
            <span className="text-xs font-medium text-sidebar/80 dark:text-white/80 whitespace-nowrap">
              {product.created_at
                ? formatDateToDDMMYYYY(product.created_at)
                : "—"}
            </span>
          ) : key === "actions" ? (
            <div
              className="flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDecision(product);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer bg-amber-500/15 text-amber-700 dark:text-amber-400 hover:bg-amber-500 hover:text-white"
                title="اتخاذ قرار"
              >
                <Gavel className="size-3.5" />
                <span>اتخاذ قرار</span>
              </button>
            </div>
          ) : null}
        </td>
      ))}
    </tr>
  );
}
