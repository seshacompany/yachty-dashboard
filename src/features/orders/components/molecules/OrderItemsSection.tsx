import { Package } from "lucide-react";
import type { OrderItem } from "../../types/orders.types";

type OrderItemsSectionProps = {
  items: OrderItem[];
  orderCurrency: string;
};

export function OrderItemsSection({
  items,
  orderCurrency,
}: OrderItemsSectionProps) {
  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <Package className="size-4" />
        <span>المنتجات المطلوبة ({items.length})</span>
      </div>

      {items.length === 0 ? (
        <p className="text-xs text-muted-foreground text-center py-3">
          لا توجد منتجات مسجلة في هذا الطلب
        </p>
      ) : (
        <div className="flex flex-col gap-2.5">
          {items.map((item) => {
            const currency = item.currency || orderCurrency;
            return (
              <div
                key={item.id}
                className="p-3 rounded-lg bg-white dark:bg-card-dark border border-sidebar/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item.image_url ? (
                    <img
                      src={item.image_url}
                      alt={item.product_name_snapshot}
                      className="size-11 rounded-lg object-cover border border-sidebar/15 dark:border-white/10 shrink-0"
                    />
                  ) : (
                    <div className="size-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Package className="size-5" />
                    </div>
                  )}
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-sm font-semibold text-sidebar dark:text-white truncate">
                      {item.product_name_snapshot || "—"}
                    </span>
                    <span
                      className="text-[11px] font-mono text-muted-foreground truncate"
                      dir="ltr"
                    >
                      ID: {item.product_id || "—"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 text-xs shrink-0">
                  <div className="flex flex-col items-start sm:items-end">
                    <span className="text-muted-foreground">سعر الوحدة × الكمية</span>
                    <span className="font-medium text-sidebar dark:text-white">
                      {item.unit_price} {currency} × {item.quantity}
                    </span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-muted-foreground">الإجمالي</span>
                    <span className="font-bold text-sidebar dark:text-white">
                      {item.line_total} {currency}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
