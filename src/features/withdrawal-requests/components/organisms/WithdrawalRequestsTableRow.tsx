import { Gavel } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import { WITHDRAWAL_REQUESTS_TABLE_HEADERS } from "../../data/withdrawalRequests.constants";
import {
  getRequesterDisplayName,
  type WithdrawalRequest,
} from "../../types/withdrawalRequests.types";
import { WithdrawalStatusBadge } from "../atoms/WithdrawalStatusBadge";

type WithdrawalRequestsTableRowProps = {
  request: WithdrawalRequest;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onRowClick: (request: WithdrawalRequest) => void;
  onOpenDecision: (request: WithdrawalRequest) => void;
};

export function WithdrawalRequestsTableRow({
  request,
  selected,
  setSelected,
  onRowClick,
  onOpenDecision,
}: WithdrawalRequestsTableRowProps) {
  const isSelected = selected.includes(request.id);
  const requesterName = getRequesterDisplayName(
    request.requester,
    request.requested_by,
  );

  const toggleOne = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <tr
      onClick={() => onRowClick(request)}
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
            onCheckedChange={() => toggleOne(request.id)}
          />
        </div>
      </td>

      {WITHDRAWAL_REQUESTS_TABLE_HEADERS.map(({ key }) => (
        <td key={key} className="p-3 py-5 text-center">
          {key === "amount" ? (
            <span className="text-sm font-bold text-navy dark:text-coastal-white whitespace-nowrap">
              {request.amount || "0.00"} {request.currency}
            </span>
          ) : key === "requester" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-medium text-sidebar dark:text-white max-w-[200px] truncate">
                {requesterName}
              </span>
              {request.requester?.phone && (
                <span className="text-xs text-muted-foreground" dir="ltr">
                  {request.requester.phone}
                </span>
              )}
            </div>
          ) : key === "destination" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-xs font-semibold text-sidebar dark:text-white">
                {request.destination?.bank_name || "—"}
              </span>
              {request.destination && (
                <span className="text-[11px] text-muted-foreground">
                  {request.destination.account_holder || ""}{" "}
                  <span className="font-mono" dir="ltr">
                    •••• {request.destination.last4 || "—"}
                  </span>
                </span>
              )}
            </div>
          ) : key === "status" ? (
            <WithdrawalStatusBadge status={request.status} />
          ) : key === "created_at" ? (
            <span className="text-xs font-medium text-sidebar/80 dark:text-white/80 whitespace-nowrap">
              {request.created_at
                ? formatDateToDDMMYYYY(request.created_at)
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
                  onOpenDecision(request);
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
