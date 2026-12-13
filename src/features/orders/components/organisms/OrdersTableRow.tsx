import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import { ORDERS_TABLE_HEADERS } from "../../data/orders.constants";
import type { Order } from "../../types/orders.types";
import { OrderStatusBadge } from "../atoms/OrderStatusBadge";
import { PaymentStatusBadge } from "../atoms/PaymentStatusBadge";

type OrdersTableRowProps = {
  order: Order;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onRowClick: (order: Order) => void;
};

export function OrdersTableRow({
  order,
  selected,
  setSelected,
  onRowClick,
}: OrdersTableRowProps) {
  const isSelected = selected.includes(order.id);
  const buyerName =
    order.buyer?.profile?.full_name ||
    order.shipping_name ||
    order.buyer?.email ||
    "—";
  const buyerPhone = order.buyer?.phone || order.shipping_phone;
  const companyName =
    order.company?.company?.company_name || order.company?.email || "—";

  const toggleOne = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <tr
      onClick={() => onRowClick(order)}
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
            onCheckedChange={() => toggleOne(order.id)}
          />
        </div>
      </td>

      {ORDERS_TABLE_HEADERS.map(({ key }) => (
        <td key={key} className="p-3 py-5 text-center">
          {key === "order_number" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span
                className="text-xs font-mono font-bold text-sidebar dark:text-white whitespace-nowrap"
                dir="ltr"
              >
                {order.order_number || "—"}
              </span>
              <span className="text-[11px] text-muted-foreground">
                {order.items?.length || 0} منتجات
              </span>
            </div>
          ) : key === "buyer" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-medium text-sidebar dark:text-white">
                {buyerName}
              </span>
              {buyerPhone && (
                <span className="text-xs text-muted-foreground" dir="ltr">
                  {buyerPhone}
                </span>
              )}
            </div>
          ) : key === "company" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-medium text-sidebar dark:text-white">
                {companyName}
              </span>
              {order.company?.phone && (
                <span className="text-xs text-muted-foreground" dir="ltr">
                  {order.company.phone}
                </span>
              )}
            </div>
          ) : key === "total" ? (
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-sm font-bold text-sidebar dark:text-white whitespace-nowrap">
                {order.total || "0.00"} {order.currency}
              </span>
              <span className="text-[11px] text-muted-foreground whitespace-nowrap">
                صافي البائع: {order.seller_net_amount || "0.00"} {order.currency}
              </span>
            </div>
          ) : key === "payment_status" ? (
            <PaymentStatusBadge status={order.payment_status} />
          ) : key === "status" ? (
            <OrderStatusBadge status={order.status} />
          ) : key === "created_at" ? (
            <span className="text-xs font-medium text-sidebar/80 dark:text-white/80 whitespace-nowrap">
              {order.created_at ? formatDateToDDMMYYYY(order.created_at) : "—"}
            </span>
          ) : null}
        </td>
      ))}
    </tr>
  );
}
