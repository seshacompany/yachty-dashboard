import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import type { ListingSubscription } from "../../types/listingSubscriptions.types";
import { SubscriptionStatusBadge } from "../atoms/SubscriptionStatusBadge";
import { SubscriptionTargetBadge } from "../atoms/SubscriptionTargetBadge";

type Props = {
  sub: ListingSubscription;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onRowClick: (sub: ListingSubscription) => void;
};

export function ListingSubscriptionsTableRow({ sub, selected, setSelected, onRowClick }: Props) {
  const isSelected = selected.includes(sub.id);
  const ownerName = sub.owner?.company_name || sub.owner?.full_name || sub.owner?.email || "—";
  const period = sub.current_period_start && sub.current_period_end ? `${sub.current_period_start} ← ${sub.current_period_end}` : "—";

  return (
    <tr onClick={() => onRowClick(sub)} className={cn("border-t border-sidebar/20 dark:border-white/10 transition-colors cursor-pointer", isSelected ? "bg-muted/60 dark:bg-popover-dark/40" : "hover:bg-muted/30 dark:hover:bg-card-dark/40")}>
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <Checkbox checked={isSelected} onCheckedChange={() => setSelected((p) => (p.includes(sub.id) ? p.filter((i) => i !== sub.id) : [...p, sub.id]))} />
      </td>
      <td className="p-3 py-5 text-center"><SubscriptionTargetBadge targetType={sub.target_type} /></td>
      <td className="p-3 py-5 text-center">
        <span className="block text-sm font-semibold text-sidebar dark:text-white max-w-[180px] truncate mx-auto">{sub.target?.title || "—"}</span>
        <span className="block text-[11px] font-mono text-muted-foreground max-w-[140px] truncate mx-auto" dir="ltr">{sub.target?.id || sub.boat_sale_id || sub.marketplace_product_id || "—"}</span>
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-sm font-medium text-sidebar dark:text-white">{ownerName}</span>
        {sub.owner?.email && <span className="block text-[11px] text-muted-foreground max-w-[160px] truncate mx-auto" dir="ltr">{sub.owner.email}</span>}
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-sm font-bold text-sidebar dark:text-white whitespace-nowrap">{sub.monthly_fee || "0.00"} {sub.currency}</span>
        <span className="text-[11px] text-emerald-700 dark:text-emerald-400 whitespace-nowrap">مدفوع: {sub.paid_amount || "0.00"} {sub.currency}</span>
      </td>
      <td className="p-3 py-5 text-center text-xs font-mono text-sidebar/80 dark:text-white/80 whitespace-nowrap" dir="ltr">{period}</td>
      <td className="p-3 py-5 text-center"><SubscriptionStatusBadge status={sub.status} /></td>
      <td className="p-3 py-5 text-center text-xs text-sidebar/80 dark:text-white/80 whitespace-nowrap">{sub.created_at ? formatDateToDDMMYYYY(sub.created_at) : "—"}</td>
    </tr>
  );
}
