import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import type { WalletEarning } from "../../types/wallets.types";
import { WalletStatusBadge } from "../atoms/WalletStatusBadge";

type Props = {
  earning: WalletEarning;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onRowClick: (earning: WalletEarning) => void;
};

export function EarningsTableRow({ earning, selected, setSelected, onRowClick }: Props) {
  const isSelected = selected.includes(earning.id);
  const refId = earning.order_id || earning.booking_id || "—";

  return (
    <tr onClick={() => onRowClick(earning)} className={cn("border-t border-sidebar/20 dark:border-white/10 transition-colors cursor-pointer", isSelected ? "bg-muted/60 dark:bg-popover-dark/40" : "hover:bg-muted/30 dark:hover:bg-card-dark/40")}>
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <Checkbox checked={isSelected} onCheckedChange={() => setSelected((p) => (p.includes(earning.id) ? p.filter((i) => i !== earning.id) : [...p, earning.id]))} />
      </td>
      <td className="p-3 py-5 text-center text-xs font-semibold uppercase text-sidebar dark:text-white">{earning.source_type || "—"}</td>
      <td className="p-3 py-5 text-center text-sm font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">{earning.amount || "0.00"} {earning.currency}</td>
      <td className="p-3 py-5 text-center">
        <span className="inline-block text-xs font-mono text-muted-foreground max-w-[140px] truncate" dir="ltr" title={refId}>{refId}</span>
      </td>
      <td className="p-3 py-5 text-center"><WalletStatusBadge status={earning.status} /></td>
      <td className="p-3 py-5 text-center text-xs text-sidebar/80 dark:text-white/80 whitespace-nowrap">{earning.available_at ? formatDateToDDMMYYYY(earning.available_at) : "—"}</td>
      <td className="p-3 py-5 text-center text-xs text-sidebar/80 dark:text-white/80 whitespace-nowrap">{earning.created_at ? formatDateToDDMMYYYY(earning.created_at) : "—"}</td>
    </tr>
  );
}
