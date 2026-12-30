import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import { REFUND_REASON_LABELS } from "../../data/refunds.constants";
import type { Refund } from "../../types/refunds.types";
import { RefundStatusBadge } from "../atoms/RefundStatusBadge";
import { RefundTargetBadge } from "../atoms/RefundTargetBadge";

type Props = { item: Refund; selected: string[]; setSelected: React.Dispatch<React.SetStateAction<string[]>>; onRowClick: (item: Refund) => void };
const shortId = (v?: string | null) => (v ? `${v.slice(0, 8)}...` : "—");

export function RefundsTableRow({ item, selected, setSelected, onRowClick }: Props) {
  const isSelected = selected.includes(item.id);
  const relatedId = item.booking_id || item.order_id || item.security_deposit_id;
  const amountText = `${Number(item.amount || 0).toLocaleString()} ${item.currency || ""}`.trim();

  return (
    <tr onClick={() => onRowClick(item)} className={cn("border-t border-sidebar/20 dark:border-white/10 transition-colors cursor-pointer", isSelected ? "bg-muted/60 dark:bg-popover-dark/40" : "hover:bg-muted/30 dark:hover:bg-card-dark/40")}>
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <Checkbox checked={isSelected} onCheckedChange={() => setSelected((p) => (p.includes(item.id) ? p.filter((i) => i !== item.id) : [...p, item.id]))} />
      </td>
      <td className="p-3 py-5 text-center">
        <div className="flex flex-col items-center gap-1">
          <RefundTargetBadge targetType={item.target_type} />
          <span className="text-[11px] font-mono text-muted-foreground" dir="ltr">{shortId(relatedId)}</span>
        </div>
      </td>
      <td className="p-3 py-5 text-center text-xs font-mono text-sidebar dark:text-white" dir="ltr">{shortId(item.payment_id)}</td>
      <td className="p-3 py-5 text-center text-sm font-semibold tabular-nums text-sidebar dark:text-white whitespace-nowrap" dir="ltr">{amountText}</td>
      <td className="p-3 py-5 text-center text-xs text-sidebar dark:text-white">{REFUND_REASON_LABELS[item.reason] || item.reason || "—"}</td>
      <td className="p-3 py-5 text-center"><RefundStatusBadge status={item.status} /></td>
      <td className="p-3 py-5 text-center text-xs text-sidebar/80 dark:text-white/80 whitespace-nowrap">{item.created_at ? formatDateToDDMMYYYY(item.created_at) : "—"}</td>
    </tr>
  );
}
