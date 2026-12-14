import { Gavel } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import { getRequesterDisplayName, type WithdrawalRequest } from "../../types/withdrawalRequests.types";
import { WithdrawalStatusBadge } from "../atoms/WithdrawalStatusBadge";

type Props = {
  request: WithdrawalRequest;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onRowClick: (request: WithdrawalRequest) => void;
  onOpenDecision: (request: WithdrawalRequest) => void;
};

export function WithdrawalRequestsTableRow({ request, selected, setSelected, onRowClick, onOpenDecision }: Props) {
  const isSelected = selected.includes(request.id);
  const requesterName = getRequesterDisplayName(request.requester, request.requested_by);

  return (
    <tr
      onClick={() => onRowClick(request)}
      className={cn("border-t border-sidebar/20 dark:border-white/10 transition-colors cursor-pointer", isSelected ? "bg-muted/60 dark:bg-popover-dark/40" : "hover:bg-muted/30 dark:hover:bg-card-dark/40")}
    >
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <Checkbox checked={isSelected} onCheckedChange={() => setSelected((p) => (p.includes(request.id) ? p.filter((i) => i !== request.id) : [...p, request.id]))} />
      </td>
      <td className="p-3 py-5 text-center text-sm font-bold text-navy dark:text-coastal-white whitespace-nowrap">{request.amount || "0.00"} {request.currency}</td>
      <td className="p-3 py-5 text-center">
        <span className="block text-sm font-medium text-sidebar dark:text-white max-w-[200px] truncate mx-auto">{requesterName}</span>
        {request.requester?.phone && <span className="text-xs text-muted-foreground" dir="ltr">{request.requester.phone}</span>}
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-xs font-semibold text-sidebar dark:text-white">{request.destination?.bank_name || "—"}</span>
        {request.destination && <span className="text-[11px] text-muted-foreground">{request.destination.account_holder || ""} <span className="font-mono" dir="ltr">•••• {request.destination.last4 || "—"}</span></span>}
      </td>
      <td className="p-3 py-5 text-center"><WithdrawalStatusBadge status={request.status} /></td>
      <td className="p-3 py-5 text-center text-xs font-medium text-sidebar/80 dark:text-white/80 whitespace-nowrap">{request.created_at ? formatDateToDDMMYYYY(request.created_at) : "—"}</td>
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={(e) => { e.stopPropagation(); onOpenDecision(request); }} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer bg-amber-500/15 text-amber-700 dark:text-amber-400 hover:bg-amber-500 hover:text-white">
          <Gavel className="size-3.5" /><span>اتخاذ قرار</span>
        </button>
      </td>
    </tr>
  );
}
