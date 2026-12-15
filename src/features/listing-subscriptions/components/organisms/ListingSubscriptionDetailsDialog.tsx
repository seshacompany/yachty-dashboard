import { Repeat } from "lucide-react";
import { DialogStateView } from "@/shared/components/DialogStateView";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui/dialog";
import { useListingSubscriptionDetails } from "../../hooks/useListingSubscriptionDetails";
import { SubscriptionPaymentHistorySection } from "../molecules/SubscriptionPaymentHistorySection";
import { SubscriptionSummarySection } from "../molecules/SubscriptionSummarySection";
import { SubscriptionTargetOwnerSection } from "../molecules/SubscriptionTargetOwnerSection";

type Props = { subscriptionId: string | null; open: boolean; onOpenChange: (open: boolean) => void };

export function ListingSubscriptionDetailsDialog({ subscriptionId, open, onOpenChange }: Props) {
  const { data, isLoading, isError, error, refetch, isFetching } = useListingSubscriptionDetails(subscriptionId, open);
  const sub = data?.data;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="max-w-3xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl">
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2"><Repeat className="size-5 text-primary" /><span>تفاصيل اشتراك الإدراج</span></DialogTitle>
          <DialogDescription className="sr-only">التفاصيل الكاملة لاشتراك الإدراج وسجل المدفوعات</DialogDescription>
        </DialogHeader>
        {isLoading || isError || !sub ? (
          <DialogStateView isLoading={isLoading} isError={isError || !sub} error={error} fallbackMessage="تعذر تحميل تفاصيل الاشتراك" isFetching={isFetching} onRetry={() => refetch()} />
        ) : (
          <div className="flex flex-col gap-5 pt-2">
            <SubscriptionSummarySection sub={sub} />
            <SubscriptionTargetOwnerSection sub={sub} />
            <SubscriptionPaymentHistorySection payments={sub.payment_history ?? []} />
            <div className="flex justify-end border-t border-sidebar/10 dark:border-white/10 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="px-6 cursor-pointer">إغلاق</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
