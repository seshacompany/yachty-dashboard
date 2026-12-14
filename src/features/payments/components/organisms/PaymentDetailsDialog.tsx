import { CreditCard } from "lucide-react";
import { DialogStateView } from "@/shared/components/DialogStateView";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui/dialog";
import { usePaymentDetails } from "../../hooks/usePaymentDetails";
import { PaymentInfoSection } from "../molecules/PaymentInfoSection";
import { PaymentWebhookEventsSection } from "../molecules/PaymentWebhookEventsSection";

type Props = {
  paymentId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function PaymentDetailsDialog({ paymentId, open, onOpenChange }: Props) {
  const { data, isLoading, isError, error, refetch, isFetching } = usePaymentDetails(paymentId, open);
  const payment = data?.data;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="max-w-3xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl">
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2 text-sidebar dark:text-white">
            <CreditCard className="size-5 text-primary" /><span>تفاصيل عملية الدفع</span>
          </DialogTitle>
          <DialogDescription className="sr-only">التفاصيل الكاملة لعملية الدفع وسجل أحداث بوابة الدفع</DialogDescription>
        </DialogHeader>

        {isLoading || isError || !payment ? (
          <DialogStateView isLoading={isLoading} isError={isError || !payment} error={error} fallbackMessage="تعذر تحميل تفاصيل عملية الدفع" isFetching={isFetching} onRetry={() => refetch()} />
        ) : (
          <div className="flex flex-col gap-5 pt-2">
            <PaymentInfoSection payment={payment} />
            <PaymentWebhookEventsSection events={payment.webhook_events ?? []} />
            <div className="flex items-center justify-end border-t border-sidebar/10 dark:border-white/10 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="px-6 cursor-pointer">إغلاق</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
