import { Ban } from "lucide-react";
import { DialogStateView } from "@/shared/components/DialogStateView";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui/dialog";
import { useCancellationDetails } from "../../hooks/useCancellationDetails";
import { CancellationBookingSection } from "../molecules/CancellationBookingSection";
import { CancellationPartiesSection } from "../molecules/CancellationPartiesSection";
import { CancellationRequestSection } from "../molecules/CancellationRequestSection";

type Props = { cancellationId: string | null; open: boolean; onOpenChange: (open: boolean) => void };

export function CancellationDetailsDialog({ cancellationId, open, onOpenChange }: Props) {
  const { data, isLoading, isError, error, refetch, isFetching } = useCancellationDetails(cancellationId, open);
  const item = data?.data;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="max-w-4xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl">
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2"><Ban className="size-5 text-primary" /><span>تفاصيل طلب الإلغاء</span></DialogTitle>
          <DialogDescription className="sr-only">التفاصيل الكاملة لطلب الإلغاء والحجز والأطراف</DialogDescription>
        </DialogHeader>
        {isLoading || isError || !item ? (
          <DialogStateView isLoading={isLoading} isError={isError || !item} error={error} fallbackMessage="تعذر تحميل تفاصيل طلب الإلغاء" isFetching={isFetching} onRetry={() => refetch()} />
        ) : (
          <div className="flex flex-col gap-5 pt-2">
            <CancellationRequestSection item={item} />
            <CancellationBookingSection booking={item.booking} />
            <CancellationPartiesSection requester={item.requester} decider={item.decider} />
            <div className="flex justify-end border-t border-sidebar/10 dark:border-white/10 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="px-6 cursor-pointer">إغلاق</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
