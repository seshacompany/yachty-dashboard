import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import type { SecurityDeposit } from "../../types/securityDeposits.types";
import { SecurityDepositStatusBadge } from "../atoms/SecurityDepositStatusBadge";

type Props = { item: SecurityDeposit; selected: string[]; setSelected: React.Dispatch<React.SetStateAction<string[]>>; onRowClick: (item: SecurityDeposit) => void };
const shortId = (v?: string | null) => (v ? `${v.slice(0, 8)}...` : "—");

export function SecurityDepositsTableRow({ item, selected, setSelected, onRowClick }: Props) {
  const isSelected = selected.includes(item.id);
  const b = item.booking;
  const renterLabel = b?.renter?.email || b?.renter?.phone || shortId(b?.renter_user_id);
  const ownerLabel = b?.owner?.email || b?.owner?.phone || shortId(b?.owner_user_id);
  const amountText = `${Number(item.amount || 0).toLocaleString()} ${item.currency || ""}`.trim();

  return (
    <tr onClick={() => onRowClick(item)} className={cn("border-t border-sidebar/20 dark:border-white/10 transition-colors cursor-pointer", isSelected ? "bg-muted/60 dark:bg-popover-dark/40" : "hover:bg-muted/30 dark:hover:bg-card-dark/40")}>
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <Checkbox checked={isSelected} onCheckedChange={() => setSelected((p) => (p.includes(item.id) ? p.filter((i) => i !== item.id) : [...p, item.id]))} />
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-xs font-mono text-sidebar dark:text-white" dir="ltr">{shortId(item.id)}</span>
        <span className="block text-[11px] font-mono text-muted-foreground" dir="ltr">حجز: {shortId(item.booking_id)}</span>
      </td>
      <td className="p-3 py-5 text-center text-xs text-sidebar dark:text-white max-w-[160px] truncate" dir="ltr">{renterLabel}</td>
      <td className="p-3 py-5 text-center text-xs text-sidebar dark:text-white max-w-[160px] truncate" dir="ltr">{ownerLabel}</td>
      <td className="p-3 py-5 text-center text-sm font-semibold tabular-nums text-sidebar dark:text-white whitespace-nowrap" dir="ltr">{amountText}</td>
      <td className="p-3 py-5 text-center"><SecurityDepositStatusBadge status={item.status} /></td>
      <td className="p-3 py-5 text-center text-xs text-sidebar/80 dark:text-white/80 whitespace-nowrap">{item.created_at ? formatDateToDDMMYYYY(item.created_at) : "—"}</td>
    </tr>
  );
}
