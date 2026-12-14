import { Gavel, Package } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import { getMarketplaceSellerName, type MarketplaceProduct } from "../../types/marketplace.types";
import { EquipmentClassBadge } from "../atoms/EquipmentClassBadge";
import { MarketplaceStatusBadge } from "../atoms/MarketplaceStatusBadge";

type Props = {
  product: MarketplaceProduct;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onRowClick: (product: MarketplaceProduct) => void;
  onOpenDecision: (product: MarketplaceProduct) => void;
};

export function MarketplaceTableRow({ product, selected, setSelected, onRowClick, onOpenDecision }: Props) {
  const isSelected = selected.includes(product.id);
  const thumb = product.files_url?.[0]?.url;
  const contact = product.seller?.phone || product.seller?.email;

  return (
    <tr
      onClick={() => onRowClick(product)}
      className={cn("border-t border-sidebar/20 dark:border-white/10 transition-colors cursor-pointer", isSelected ? "bg-muted/60 dark:bg-popover-dark/40" : "hover:bg-muted/30 dark:hover:bg-card-dark/40")}
    >
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <Checkbox checked={isSelected} onCheckedChange={() => setSelected((p) => (p.includes(product.id) ? p.filter((i) => i !== product.id) : [...p, product.id]))} />
      </td>
      <td className="p-3 py-5 text-center">
        <div className="flex items-center justify-center gap-3">
          {thumb ? <img src={thumb} alt={product.name} className="size-10 rounded-lg object-cover border border-sidebar/15 dark:border-white/10 shrink-0" /> : <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0"><Package className="size-5" /></div>}
          <div className="flex flex-col items-start text-start max-w-[200px]">
            <span className="font-semibold text-sidebar dark:text-white text-sm truncate w-full">{product.name || "—"}</span>
            <span className="text-xs text-muted-foreground truncate w-full">{product.description || "—"}</span>
          </div>
        </div>
      </td>
      <td className="p-3 py-5 text-center"><EquipmentClassBadge equipmentClass={product.equipment_class} /></td>
      <td className="p-3 py-5 text-center">
        <span className="block text-sm font-bold text-sidebar dark:text-white">{product.price.toLocaleString()} {product.currency}</span>
        <span className="text-xs text-muted-foreground">المخزون: {product.stock_quantity}</span>
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-sm font-medium text-sidebar dark:text-white">{getMarketplaceSellerName(product.seller)}</span>
        {contact && <span className="text-xs text-muted-foreground" dir="ltr">{contact}</span>}
      </td>
      <td className="p-3 py-5 text-center"><MarketplaceStatusBadge status={product.status} /></td>
      <td className="p-3 py-5 text-center text-xs font-medium text-sidebar/80 dark:text-white/80 whitespace-nowrap">{product.created_at ? formatDateToDDMMYYYY(product.created_at) : "—"}</td>
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={(e) => { e.stopPropagation(); onOpenDecision(product); }} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer bg-amber-500/15 text-amber-700 dark:text-amber-400 hover:bg-amber-500 hover:text-white">
          <Gavel className="size-3.5" /><span>اتخاذ قرار</span>
        </button>
      </td>
    </tr>
  );
}
