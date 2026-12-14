import { ClipboardList } from "lucide-react";
import { DialogStateView } from "@/shared/components/DialogStateView";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui/dialog";
import { useOrderDetails } from "../../hooks/useOrderDetails";
import { OrderItemsSection } from "../molecules/OrderItemsSection";
import { OrderPartiesShippingSection } from "../molecules/OrderPartiesShippingSection";
import { OrderPaymentsSection } from "../molecules/OrderPaymentsSection";
import { OrderSummarySection } from "../molecules/OrderSummarySection";

type Props = {
  orderId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function OrderDetailsDialog({ orderId, open, onOpenChange }: Props) {
  const { data, isLoading, isError, error, refetch, isFetching } = useOrderDetails(orderId, open);
  const order = data?.data;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="max-w-4xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl">
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2 text-sidebar dark:text-white">
            <ClipboardList className="size-5 text-primary" />
            <span>{order?.order_number ? `تفاصيل الطلب ${order.order_number}` : "تفاصيل الطلب"}</span>
          </DialogTitle>
          <DialogDescription className="sr-only">التفاصيل الكاملة للطلب والمنتجات والشحن ومعاملات الدفع</DialogDescription>
        </DialogHeader>

        {isLoading || isError || !order ? (
          <DialogStateView isLoading={isLoading} isError={isError || !order} error={error} fallbackMessage="تعذر تحميل تفاصيل الطلب" isFetching={isFetching} onRetry={() => refetch()} />
        ) : (
          <div className="flex flex-col gap-5 pt-2">
            <OrderSummarySection order={order} />
            <OrderItemsSection items={order.items ?? []} orderCurrency={order.currency} />
            <OrderPartiesShippingSection order={order} />
            <OrderPaymentsSection payments={order.payments ?? []} />
            <div className="flex items-center justify-end border-t border-sidebar/10 dark:border-white/10 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="px-6 cursor-pointer">إغلاق</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
