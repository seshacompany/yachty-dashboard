import { RotateCcw } from "lucide-react";
import { DialogStateView } from "@/shared/components/DialogStateView";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui/dialog";
import { useRefundDetails } from "../../hooks/useRefundDetails";
import { RefundRelationsSection } from "../molecules/RefundRelationsSection";
import { RefundSummarySection } from "../molecules/RefundSummarySection";

type Props = { refundId: string | null; open: boolean; onOpenChange: (open: boolean) => void };

export function RefundDetailsDialog({ refundId, open, onOpenChange }: Props) {
  const { data, isLoading, isError, error, refetch, isFetching } = useRefundDetails(refundId, open);
  const item = data?.data;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="max-w-3xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl">
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2"><RotateCcw className="size-5 text-primary" /><span>تفاصيل الاسترداد المالي</span></DialogTitle>
          <DialogDescription className="sr-only">التفاصيل الكاملة لعملية الاسترداد المالي</DialogDescription>
        </DialogHeader>
        {isLoading || isError || !item ? (
          <DialogStateView isLoading={isLoading} isError={isError || !item} error={error} fallbackMessage="تعذر تحميل تفاصيل الاسترداد" isFetching={isFetching} onRetry={() => refetch()} />
        ) : (
          <div className="flex flex-col gap-5 pt-2">
            <RefundSummarySection refund={item} />
            <RefundRelationsSection refund={item} />
            <div className="flex justify-end border-t border-sidebar/10 dark:border-white/10 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="px-6 cursor-pointer">إغلاق</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

