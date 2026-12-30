import { Scale } from "lucide-react";
import { DialogStateView } from "@/shared/components/DialogStateView";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui/dialog";
import { useDepositDisputeDetails } from "../../hooks/useDepositDisputeDetails";
import { DisputeEvidenceSection } from "../molecules/DisputeEvidenceSection";
import { DisputeSummarySection } from "../molecules/DisputeSummarySection";

type Props = { disputeId: string | null; open: boolean; onOpenChange: (open: boolean) => void };

export function DepositDisputeDetailsDialog({ disputeId, open, onOpenChange }: Props) {
  const { data, isLoading, isError, error, refetch, isFetching } = useDepositDisputeDetails(disputeId, open);
  const item = data?.data;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="max-w-4xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl">
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2"><Scale className="size-5 text-primary" /><span>تفاصيل نزاع مبلغ التأمين</span></DialogTitle>
          <DialogDescription className="sr-only">التفاصيل الكاملة للنزاع والمرفقات ومبلغ التأمين</DialogDescription>
        </DialogHeader>
        {isLoading || isError || !item ? (
          <DialogStateView isLoading={isLoading} isError={isError || !item} error={error} fallbackMessage="تعذر تحميل تفاصيل النزاع" isFetching={isFetching} onRetry={() => refetch()} />
        ) : (
          <div className="flex flex-col gap-5 pt-2">
            <DisputeSummarySection item={item} />
            <DisputeEvidenceSection item={item} />
            <div className="flex justify-end border-t border-sidebar/10 dark:border-white/10 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="px-6 cursor-pointer">إغلاق</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
