import { Gavel } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import { PAYOUT_DESTINATIONS_TABLE_HEADERS } from "../../data/payoutDestinations.constants";
import {
  getDestinationTypeLabel,
  type PayoutDestination,
} from "../../types/payoutDestinations.types";
import { VerificationStatusBadge } from "../atoms/VerificationStatusBadge";

type PayoutDestinationsTableRowProps = {
  destination: PayoutDestination;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onRowClick: (destination: PayoutDestination) => void;
  onOpenDecision: (destination: PayoutDestination) => void;
};

export function PayoutDestinationsTableRow({
  destination,
  selected,
  setSelected,
  onRowClick,
  onOpenDecision,
}: PayoutDestinationsTableRowProps) {
  const isSelected = selected.includes(destination.id);

  const toggleOne = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <tr
      onClick={() => onRowClick(destination)}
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
            onCheckedChange={() => toggleOne(destination.id)}
          />
        </div>
      </td>

      {PAYOUT_DESTINATIONS_TABLE_HEADERS.map(({ key }) => (
        <td key={key} className="p-3 py-5 text-center">
          {key === "bank_holder" ? (
            <div className="flex flex-col items-center gap-1">
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <span className="font-semibold text-sidebar dark:text-white text-sm">
                  {destination.bank_name || "—"}
                </span>
                {destination.is_default && (
                  <span className="rounded-full bg-primary/15 text-primary border border-primary/25 px-2 py-0.5 text-[10px] font-semibold">
                    افتراضي
                  </span>
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                {destination.account_holder || "—"}
              </span>
            </div>
          ) : key === "destination_last4" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-xs font-semibold text-sidebar dark:text-white">
                {getDestinationTypeLabel(destination.destination_type)}
              </span>
              <span
                className="text-xs font-mono text-muted-foreground tracking-wider"
                dir="ltr"
              >
                {destination.last4 ? `•••• ${destination.last4}` : "—"}
              </span>
            </div>
          ) : key === "currency_provider" ? (
            <div className="flex flex-col items-center gap-1">
              <span className="inline-flex items-center rounded-full bg-sky-100 text-sky-800 border border-sky-200 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800 px-2.5 py-0.5 text-xs font-bold">
                {destination.currency || "—"}
              </span>
              <span className="text-[11px] font-mono uppercase text-muted-foreground">
                {destination.provider_code || "—"}
              </span>
            </div>
          ) : key === "user_id" ? (
            <span
              className="inline-block text-xs font-mono text-sidebar/80 dark:text-white/80 max-w-[130px] truncate"
              dir="ltr"
              title={destination.user_id}
            >
              {destination.user_id || "—"}
            </span>
          ) : key === "verification_status" ? (
            <VerificationStatusBadge status={destination.verification_status} />
          ) : key === "created_at" ? (
            <span className="text-xs font-medium text-sidebar/80 dark:text-white/80 whitespace-nowrap">
              {destination.created_at
                ? formatDateToDDMMYYYY(destination.created_at)
                : "—"}
            </span>
          ) : key === "actions" ? (
            <div
              className="flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDecision(destination);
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
