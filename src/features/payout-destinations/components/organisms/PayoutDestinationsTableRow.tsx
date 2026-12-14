import { Gavel } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import { getDestinationTypeLabel, type PayoutDestination } from "../../types/payoutDestinations.types";
import { VerificationStatusBadge } from "../atoms/VerificationStatusBadge";

type Props = {
  destination: PayoutDestination;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onRowClick: (destination: PayoutDestination) => void;
  onOpenDecision: (destination: PayoutDestination) => void;
};

export function PayoutDestinationsTableRow({ destination, selected, setSelected, onRowClick, onOpenDecision }: Props) {
  const isSelected = selected.includes(destination.id);

  return (
    <tr
      onClick={() => onRowClick(destination)}
      className={cn("border-t border-sidebar/20 dark:border-white/10 transition-colors cursor-pointer", isSelected ? "bg-muted/60 dark:bg-popover-dark/40" : "hover:bg-muted/30 dark:hover:bg-card-dark/40")}
    >
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <Checkbox checked={isSelected} onCheckedChange={() => setSelected((p) => (p.includes(destination.id) ? p.filter((i) => i !== destination.id) : [...p, destination.id]))} />
      </td>
      <td className="p-3 py-5 text-center">
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <span className="font-semibold text-sidebar dark:text-white text-sm">{destination.bank_name || "—"}</span>
          {destination.is_default && <span className="rounded-full bg-primary/15 text-primary border border-primary/25 px-2 py-0.5 text-[10px] font-semibold">افتراضي</span>}
        </div>
        <span className="block text-xs text-muted-foreground">{destination.account_holder || "—"}</span>
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-xs font-semibold text-sidebar dark:text-white">{getDestinationTypeLabel(destination.destination_type)}</span>
        <span className="text-xs font-mono text-muted-foreground tracking-wider" dir="ltr">{destination.last4 ? `•••• ${destination.last4}` : "—"}</span>
      </td>
      <td className="p-3 py-5 text-center">
        <span className="inline-flex items-center rounded-full bg-sky-100 text-sky-800 border border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800 px-2.5 py-0.5 text-xs font-bold">{destination.currency || "—"}</span>
        <span className="block text-[11px] font-mono uppercase text-muted-foreground mt-0.5">{destination.provider_code || "—"}</span>
      </td>
      <td className="p-3 py-5 text-center">
        <span className="inline-block text-xs font-mono text-sidebar/80 dark:text-white/80 max-w-[130px] truncate" dir="ltr" title={destination.user_id}>{destination.user_id || "—"}</span>
      </td>
      <td className="p-3 py-5 text-center"><VerificationStatusBadge status={destination.verification_status} /></td>
      <td className="p-3 py-5 text-center text-xs font-medium text-sidebar/80 dark:text-white/80 whitespace-nowrap">{destination.created_at ? formatDateToDDMMYYYY(destination.created_at) : "—"}</td>
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={(e) => { e.stopPropagation(); onOpenDecision(destination); }} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer bg-amber-500/15 text-amber-700 dark:text-amber-400 hover:bg-amber-500 hover:text-white">
          <Gavel className="size-3.5" /><span>اتخاذ قرار</span>
        </button>
      </td>
    </tr>
  );
}
