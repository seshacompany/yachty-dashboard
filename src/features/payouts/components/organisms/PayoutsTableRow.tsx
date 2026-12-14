import { RefreshCw } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import { PAYOUTS_TABLE_HEADERS } from "../../data/payouts.constants";
import type { Payout } from "../../types/payouts.types";
import { PayoutStatusBadge } from "../atoms/PayoutStatusBadge";

type PayoutsTableRowProps = {
  payout: Payout;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onRowClick: (payout: Payout) => void;
  onOpenReconcile: (payout: Payout) => void;
};

export function PayoutsTableRow({
  payout,
  selected,
  setSelected,
  onRowClick,
  onOpenReconcile,
}: PayoutsTableRowProps) {
  const isSelected = selected.includes(payout.id);
  const displayDate = payout.processed_at || payout.created_at;

  const toggleOne = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <tr
      onClick={() => onRowClick(payout)}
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
            onCheckedChange={() => toggleOne(payout.id)}
          />
        </div>
      </td>

      {PAYOUTS_TABLE_HEADERS.map(({ key }) => (
        <td key={key} className="p-3 py-5 text-center">
          {key === "amount" ? (
            <span className="text-sm font-bold text-navy dark:text-coastal-white whitespace-nowrap">
              {payout.amount || "0.00"} {payout.currency}
            </span>
          ) : key === "destination" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-xs font-semibold text-sidebar dark:text-white">
                {payout.destination?.bank_name || "—"}
              </span>
              {payout.destination && (
                <span className="text-[11px] text-muted-foreground">
                  {payout.destination.account_holder || ""}{" "}
                  <span className="font-mono" dir="ltr">
                    •••• {payout.destination.last4 || "—"}
                  </span>
                </span>
              )}
            </div>
          ) : key === "provider" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-mono font-semibold uppercase text-sidebar dark:text-white">
                {payout.provider_code || "—"}
              </span>
              {payout.provider_payout_id && (
                <span
                  className="text-[11px] font-mono text-muted-foreground max-w-[150px] truncate"
                  dir="ltr"
                  title={payout.provider_payout_id}
                >
                  {payout.provider_payout_id}
                </span>
              )}
            </div>
          ) : key === "status" ? (
            <PayoutStatusBadge status={payout.status} />
          ) : key === "date" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-xs font-medium text-sidebar/80 dark:text-white/80 whitespace-nowrap">
                {displayDate ? formatDateToDDMMYYYY(displayDate) : "—"}
              </span>
              <span className="text-[10px] text-muted-foreground">
                {payout.processed_at ? "تاريخ المعالجة" : "تاريخ الإنشاء"}
              </span>
            </div>
          ) : key === "actions" ? (
            <div
              className="flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenReconcile(payout);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer bg-sky-500/15 text-sky-700 dark:text-sky-300 hover:bg-sky-600 hover:text-white whitespace-nowrap"
                title="تسوية / تحديث الحالة"
              >
                <RefreshCw className="size-3.5" />
                <span>تسوية / تحديث الحالة</span>
              </button>
            </div>
          ) : null}
        </td>
      ))}
    </tr>
  );
}
