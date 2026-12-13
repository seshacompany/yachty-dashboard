import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import { PAYMENTS_TABLE_HEADERS } from "../../data/payments.constants";
import {
  getPaymentReference,
  type Payment,
} from "../../types/payments.types";
import { PaymentTypeBadge } from "../atoms/PaymentTypeBadge";
import { TransactionStatusBadge } from "../atoms/TransactionStatusBadge";

type PaymentsTableRowProps = {
  payment: Payment;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onRowClick: (payment: Payment) => void;
};

export function PaymentsTableRow({
  payment,
  selected,
  setSelected,
  onRowClick,
}: PaymentsTableRowProps) {
  const isSelected = selected.includes(payment.id);
  const reference = getPaymentReference(payment);
  const displayDate = payment.paid_at || payment.created_at;

  const toggleOne = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <tr
      onClick={() => onRowClick(payment)}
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
            onCheckedChange={() => toggleOne(payment.id)}
          />
        </div>
      </td>

      {PAYMENTS_TABLE_HEADERS.map(({ key }) => (
        <td key={key} className="p-3 py-5 text-center">
          {key === "payment_type" ? (
            <PaymentTypeBadge paymentType={payment.payment_type} />
          ) : key === "amount" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-bold text-sidebar dark:text-white whitespace-nowrap">
                {payment.amount || "0.00"} {payment.currency}
              </span>
              {payment.fee_snapshot && (
                <span className="text-[11px] text-muted-foreground whitespace-nowrap">
                  الرسوم: {payment.fee_snapshot} {payment.currency}
                </span>
              )}
            </div>
          ) : key === "provider_code" ? (
            <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-mono font-semibold uppercase text-sidebar dark:text-white">
              {payment.provider_code || "—"}
            </span>
          ) : key === "reference" ? (
            reference ? (
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-xs font-semibold text-sidebar dark:text-white">
                  {reference.label}
                </span>
                <span
                  className="text-[11px] font-mono text-muted-foreground max-w-[120px] truncate"
                  dir="ltr"
                  title={reference.id}
                >
                  {reference.id}
                </span>
              </div>
            ) : (
              <span className="text-xs text-muted-foreground">—</span>
            )
          ) : key === "payer_user_id" ? (
            payment.payer_user_id ? (
              <span
                className="inline-block text-xs font-mono text-sidebar/80 dark:text-white/80 max-w-[130px] truncate"
                dir="ltr"
                title={payment.payer_user_id}
              >
                {payment.payer_user_id}
              </span>
            ) : (
              <span className="text-xs text-muted-foreground">—</span>
            )
          ) : key === "status" ? (
            <TransactionStatusBadge status={payment.status} />
          ) : key === "date" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-xs font-medium text-sidebar/80 dark:text-white/80 whitespace-nowrap">
                {displayDate ? formatDateToDDMMYYYY(displayDate) : "—"}
              </span>
              <span className="text-[10px] text-muted-foreground">
                {payment.paid_at ? "تاريخ السداد" : "تاريخ الإنشاء"}
              </span>
            </div>
          ) : null}
        </td>
      ))}
    </tr>
  );
}
