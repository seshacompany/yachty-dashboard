import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/ui/checkbox";
import type { Order } from "../../types/orders.types";
import { OrderStatusBadge } from "../atoms/OrderStatusBadge";
import { PaymentStatusBadge } from "../atoms/PaymentStatusBadge";

type Props = {
  order: Order;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onRowClick: (order: Order) => void;
};

export function OrdersTableRow({ order, selected, setSelected, onRowClick }: Props) {
  const isSelected = selected.includes(order.id);
  const buyerName = order.buyer?.profile?.full_name || order.shipping_name || order.buyer?.email || "—";
  const buyerPhone = order.buyer?.phone || order.shipping_phone;
  const companyName = order.company?.company?.company_name || order.company?.email || "—";

  return (
    <tr
      onClick={() => onRowClick(order)}
      className={cn("border-t border-sidebar/20 dark:border-white/10 transition-colors cursor-pointer", isSelected ? "bg-muted/60 dark:bg-popover-dark/40" : "hover:bg-muted/30 dark:hover:bg-card-dark/40")}
    >
      <td className="p-3 py-5 text-center" onClick={(e) => e.stopPropagation()}>
        <Checkbox checked={isSelected} onCheckedChange={() => setSelected((p) => (p.includes(order.id) ? p.filter((i) => i !== order.id) : [...p, order.id]))} />
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-xs font-mono font-bold text-sidebar dark:text-white whitespace-nowrap" dir="ltr">{order.order_number || "—"}</span>
        <span className="text-[11px] text-muted-foreground">{order.items?.length || 0} منتجات</span>
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-sm font-medium text-sidebar dark:text-white">{buyerName}</span>
        {buyerPhone && <span className="text-xs text-muted-foreground" dir="ltr">{buyerPhone}</span>}
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-sm font-medium text-sidebar dark:text-white">{companyName}</span>
        {order.company?.phone && <span className="text-xs text-muted-foreground" dir="ltr">{order.company.phone}</span>}
      </td>
      <td className="p-3 py-5 text-center">
        <span className="block text-sm font-bold text-sidebar dark:text-white whitespace-nowrap">{order.total || "0.00"} {order.currency}</span>
        <span className="text-[11px] text-muted-foreground whitespace-nowrap">صافي البائع: {order.seller_net_amount || "0.00"} {order.currency}</span>
      </td>
      <td className="p-3 py-5 text-center"><PaymentStatusBadge status={order.payment_status} /></td>
      <td className="p-3 py-5 text-center"><OrderStatusBadge status={order.status} /></td>
      <td className="p-3 py-5 text-center text-xs font-medium text-sidebar/80 dark:text-white/80 whitespace-nowrap">{order.created_at ? formatDateToDDMMYYYY(order.created_at) : "—"}</td>
    </tr>
  );
}
