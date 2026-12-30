import { Eye, Gavel } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Button } from "@/shared/ui/button";
import { Checkbox } from "@/ui/checkbox";
import type { DepositDispute } from "../../types/depositDisputes.types";
import { DisputeDecisionBadge } from "../atoms/DisputeDecisionBadge";
import { DisputeStatusBadge } from "../atoms/DisputeStatusBadge";

type Props = { item: DepositDispute; selected: string[]; setSelected: React.Dispatch<React.SetStateAction<string[]>>; onView: (item: DepositDispute) => void; onDecide: (item: DepositDispute) => void };
const shortId = (v?: string | null) => (v ? `${v.slice(0, 8)}...` : "—");

export function DepositDisputesTableRow({ item, selected, setSelected, onView, onDecide }: Props) {
  const isSelected = selected.includes(item.id);
  const isResolved = item.status === "resolved";
  const ownerLabel = item.owner?.email || item.owner?.phone || shortId(item.owner_user_id);

  return (
    <tr onClick={() => onView(item)} className={cn("border-t border-sidebar/20 dark:border-white/10 transition-colors cursor-pointer", isSelected ? "bg-muted/60 dark:bg-popover-dark/40" : "hover:bg-muted/30 dark:hover:bg-card-dark/40")}>
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <Checkbox checked={isSelected} onCheckedChange={() => setSelected((p) => (p.includes(item.id) ? p.filter((i) => i !== item.id) : [...p, item.id]))} />
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-xs font-mono text-sidebar dark:text-white" dir="ltr">{shortId(item.id)}</span>
        <span className="block text-[11px] font-mono text-muted-foreground" dir="ltr">تأمين: {shortId(item.security_deposit_id)}</span>
      </td>
      <td className="p-3 py-5 text-center text-xs text-sidebar dark:text-white max-w-[160px] truncate" dir="ltr">{ownerLabel}</td>
      <td className="p-3 py-5 text-center"><DisputeStatusBadge status={item.status} /></td>
      <td className="p-3 py-5 text-center"><DisputeDecisionBadge decision={item.decision} /></td>
      <td className="p-3 py-5 text-center text-xs text-sidebar/80 dark:text-white/80 whitespace-nowrap">{item.created_at ? formatDateToDDMMYYYY(item.created_at) : "—"}</td>
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-center gap-1.5">
          <Button type="button" size="sm" variant="outline" onClick={() => onView(item)} className="h-8 px-2.5 text-xs cursor-pointer"><Eye className="size-3.5 me-1" />عرض</Button>
          <Button type="button" size="sm" disabled={isResolved} title={isResolved ? "تم حل النزاع مسبقاً" : "اتخاذ قرار في النزاع"} onClick={() => onDecide(item)} className="h-8 px-2.5 text-xs cursor-pointer disabled:cursor-not-allowed"><Gavel className="size-3.5 me-1" />اتخاذ قرار</Button>
        </div>
      </td>
    </tr>
  );
}
