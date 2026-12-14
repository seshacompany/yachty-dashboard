import { Gavel, Ship } from "lucide-react";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import { getCharterOwnerName, type Charter } from "../../types/charters.types";
import { CharterStatusBadge } from "../atoms/CharterStatusBadge";

type Props = {
  charter: Charter;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onRowClick: (charter: Charter) => void;
  onOpenDecision: (charter: Charter) => void;
};

export function ChartersTableRow({ charter, selected, setSelected, onRowClick, onOpenDecision }: Props) {
  const isSelected = selected.includes(charter.id);
  const thumb = charter.media?.[0]?.url;
  const contact = charter.owner?.phone || charter.owner?.email;

  return (
    <tr
      onClick={() => onRowClick(charter)}
      className={cn("border-t border-sidebar/20 dark:border-white/10 transition-colors cursor-pointer", isSelected ? "bg-muted/60 dark:bg-popover-dark/40" : "hover:bg-muted/30 dark:hover:bg-card-dark/40")}
    >
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <Checkbox checked={isSelected} onCheckedChange={() => setSelected((p) => (p.includes(charter.id) ? p.filter((i) => i !== charter.id) : [...p, charter.id]))} />
      </td>
      <td className="p-3 py-5 text-center">
        <div className="flex items-center justify-center gap-3">
          {thumb ? <img src={thumb} alt={`${charter.brand} ${charter.model}`} className="size-10 rounded-lg object-cover border border-sidebar/15 dark:border-white/10 shrink-0" /> : <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0"><Ship className="size-5" /></div>}
          <div className="flex flex-col items-start text-start max-w-[180px]">
            <span className="font-semibold text-sidebar dark:text-white text-sm truncate w-full">{charter.brand} {charter.model}</span>
            <span className="text-xs text-muted-foreground truncate w-full">{charter.boat_type || "—"}</span>
          </div>
        </div>
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-xs font-medium text-sidebar dark:text-white">{charter.location || "—"}</span>
        <span className="text-[11px] text-muted-foreground">{charter.departure_port || "—"}</span>
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-xs font-semibold text-sidebar dark:text-white whitespace-nowrap">{charter.max_passengers_day ?? 0} نهار / {charter.max_passengers_overnight ?? 0} مبيت</span>
        <span className="text-[11px] text-muted-foreground">{charter.cabins ?? 0} كبائن</span>
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-sm font-bold text-sidebar dark:text-white whitespace-nowrap">{charter.daily_price?.toLocaleString() ?? 0} {charter.currency}</span>
        <span className="text-[11px] text-muted-foreground">الحد الأدنى: {charter.minimum_stay_days ?? 1} أيام</span>
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-sm font-medium text-sidebar dark:text-white">{getCharterOwnerName(charter.owner)}</span>
        {contact && <span className="text-xs text-muted-foreground" dir="ltr">{contact}</span>}
      </td>
      <td className="p-3 py-5 text-center"><CharterStatusBadge status={charter.status} /></td>
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={(e) => { e.stopPropagation(); onOpenDecision(charter); }} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer bg-amber-500/15 text-amber-700 dark:text-amber-400 hover:bg-amber-500 hover:text-white">
          <Gavel className="size-3.5" /><span>اتخاذ قرار</span>
        </button>
      </td>
    </tr>
  );
}
