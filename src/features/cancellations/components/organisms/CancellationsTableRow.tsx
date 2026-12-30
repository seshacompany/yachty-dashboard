import { Ship } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import type { CancellationRequest } from "../../types/cancellations.types";
import { CancellationStatusBadge } from "../atoms/CancellationStatusBadge";

type Props = { item: CancellationRequest; selected: string[]; setSelected: React.Dispatch<React.SetStateAction<string[]>>; onRowClick: (item: CancellationRequest) => void };

export function CancellationsTableRow({ item, selected, setSelected, onRowClick }: Props) {
  const isSelected = selected.includes(item.id);
  const b = item.booking;
  const l = b?.listing;
  const cur = b?.currency || "";

  return (
    <tr onClick={() => onRowClick(item)} className={cn("border-t border-sidebar/20 dark:border-white/10 transition-colors cursor-pointer", isSelected ? "bg-muted/60 dark:bg-popover-dark/40" : "hover:bg-muted/30 dark:hover:bg-card-dark/40")}>
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <Checkbox checked={isSelected} onCheckedChange={() => setSelected((p) => (p.includes(item.id) ? p.filter((i) => i !== item.id) : [...p, item.id]))} />
      </td>
      <td className="p-3 py-5 text-center">
        <div className="flex items-center justify-center gap-2">
          <Ship className="size-4 text-primary shrink-0" />
          <div className="text-start max-w-[160px]">
            <span className="block text-sm font-semibold text-sidebar dark:text-white truncate">{l ? `${l.brand} ${l.model}` : "—"}</span>
            <span className="text-[11px] uppercase text-muted-foreground">{b?.listing_type || "—"}</span>
          </div>
        </div>
      </td>
      <td className="p-3 py-5 text-center text-xs text-sidebar dark:text-white" dir="ltr">{item.requester?.email || item.requester?.phone || "—"}</td>
      <td className="p-3 py-5 text-center">
        <span className="block text-xs font-mono text-sidebar dark:text-white whitespace-nowrap" dir="ltr">{b ? `${b.starts_on} ← ${b.ends_on}` : "—"}</span>
        <span className="text-[11px] text-muted-foreground">{b?.rental_days ?? 0} أيام</span>
      </td>
      <td className="p-3 py-5 text-center"><CancellationStatusBadge status={item.status} /></td>
      <td className="p-3 py-5 text-center">
        <span className="block text-xs font-semibold text-sidebar dark:text-white">{item.cancellation_fee_amount ? `${item.cancellation_fee_amount} ${cur}` : "—"}</span>
        <span className="text-[11px] text-emerald-700 dark:text-emerald-400">استرداد: {item.refund_amount ? `${item.refund_amount} ${cur}` : "—"}</span>
      </td>
      <td className="p-3 py-5 text-center text-xs text-sidebar/80 dark:text-white/80 whitespace-nowrap">{item.created_at ? formatDateToDDMMYYYY(item.created_at) : "—"}</td>
    </tr>
  );
}
