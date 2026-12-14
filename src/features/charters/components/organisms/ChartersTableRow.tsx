import { Gavel, Ship } from "lucide-react";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import { CHARTERS_TABLE_HEADERS } from "../../data/charters.constants";
import {
  getCharterOwnerName,
  type Charter,
} from "../../types/charters.types";
import { CharterStatusBadge } from "../atoms/CharterStatusBadge";

type ChartersTableRowProps = {
  charter: Charter;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onRowClick: (charter: Charter) => void;
  onOpenDecision: (charter: Charter) => void;
};

export function ChartersTableRow({
  charter,
  selected,
  setSelected,
  onRowClick,
  onOpenDecision,
}: ChartersTableRowProps) {
  const isSelected = selected.includes(charter.id);
  const thumbnailUrl = charter.media?.[0]?.url;
  const ownerName = getCharterOwnerName(charter.owner);

  const toggleOne = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <tr
      onClick={() => onRowClick(charter)}
      className={cn(
        "border-t py-2 border-sidebar/20 dark:border-white/10 transition-colors cursor-pointer",
        isSelected
          ? "bg-muted/60 dark:bg-popover-dark/40"
          : "hover:bg-muted/30 dark:hover:bg-card-dark/40",
      )}
    >
      <td
        className="p-3 py-5 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center">
          <Checkbox
            checked={isSelected}
            onCheckedChange={() => toggleOne(charter.id)}
          />
        </div>
      </td>

      {CHARTERS_TABLE_HEADERS.map(({ key }) => (
        <td key={key} className="p-3 py-5 text-center">
          {key === "yacht" ? (
            <div className="flex items-center justify-center gap-3">
              {thumbnailUrl ? (
                <img
                  src={thumbnailUrl}
                  alt={`${charter.brand} ${charter.model}`}
                  className="size-10 rounded-lg object-cover border border-sidebar/15 dark:border-white/10 shrink-0"
                />
              ) : (
                <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Ship className="size-5" />
                </div>
              )}
              <div className="flex flex-col items-start text-start max-w-[180px]">
                <span className="font-semibold text-sidebar dark:text-white text-sm truncate w-full">
                  {charter.brand} {charter.model}
                </span>
                <span className="text-xs text-muted-foreground truncate w-full">
                  {charter.boat_type || "—"}
                </span>
              </div>
            </div>
          ) : key === "location_port" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-xs font-medium text-sidebar dark:text-white">
                {charter.location || "—"}
              </span>
              <span className="text-[11px] text-muted-foreground">
                {charter.departure_port || "—"}
              </span>
            </div>
          ) : key === "capacity" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-xs font-semibold text-sidebar dark:text-white whitespace-nowrap">
                {charter.max_passengers_day ?? 0} نهار /{" "}
                {charter.max_passengers_overnight ?? 0} مبيت
              </span>
              <span className="text-[11px] text-muted-foreground">
                {charter.cabins ?? 0} كبائن
              </span>
            </div>
          ) : key === "daily_price" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-bold text-sidebar dark:text-white whitespace-nowrap">
                {charter.daily_price?.toLocaleString() ?? 0} {charter.currency}
              </span>
              <span className="text-[11px] text-muted-foreground whitespace-nowrap">
                الحد الأدنى: {charter.minimum_stay_days ?? 1} أيام
              </span>
            </div>
          ) : key === "owner" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-medium text-sidebar dark:text-white">
                {ownerName}
              </span>
              {(charter.owner?.phone || charter.owner?.email) && (
                <span className="text-xs text-muted-foreground" dir="ltr">
                  {charter.owner.phone || charter.owner.email}
                </span>
              )}
            </div>
          ) : key === "status" ? (
            <CharterStatusBadge status={charter.status} />
          ) : key === "actions" ? (
            <div
              className="flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDecision(charter);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer bg-amber-500/15 text-amber-700 dark:text-amber-400 hover:bg-amber-500 hover:text-white"
                title="اتخاذ قرار"
              >
                <Gavel className="size-3.5" />
                <span>اتخاذ قرار</span>
              </button>
            </div>
          ) : null}
        </td>
      ))}
    </tr>
  );
}
