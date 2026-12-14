import { Gavel, Wallet } from "lucide-react";
import { getApiErrorMessage } from "@/lib/axios";
import { Button } from "@/shared/ui/button";
import { Skeleton } from "@/shared/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/ui/dialog";
import { useWithdrawalRequestDetails } from "../../hooks/useWithdrawalRequestDetails";
import type { WithdrawalRequest } from "../../types/withdrawalRequests.types";
import { WithdrawalDestinationPayoutSection } from "../molecules/WithdrawalDestinationPayoutSection";
import { WithdrawalSummarySection } from "../molecules/WithdrawalSummarySection";

type WithdrawalDetailsDialogProps = {
  requestId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenDecision: (request: WithdrawalRequest) => void;
};

export function WithdrawalDetailsDialog({
  requestId,
  open,
  onOpenChange,
  onOpenDecision,
}: WithdrawalDetailsDialogProps) {
  const { data, isLoading, isError, error, refetch, isFetching } =
    useWithdrawalRequestDetails(requestId, open);

  const request = data?.data;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir="rtl"
        className="max-w-3xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl"
      >
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2 text-sidebar dark:text-white">
            <Wallet className="size-5 text-primary" />
            <span>تفاصيل طلب السحب</span>
          </DialogTitle>
          <DialogDescription className="sr-only">
            التفاصيل الكاملة لطلب السحب والحساب البنكي وسجل التحويل
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex flex-col gap-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Skeleton className="h-48 w-full rounded-xl" />
              <Skeleton className="h-48 w-full rounded-xl" />
            </div>
            <Skeleton className="h-32 w-full rounded-xl" />
          </div>
        ) : isError || !request ? (
          <div className="p-8 flex flex-col items-center justify-center gap-4 text-center">
            <p className="text-destructive font-semibold text-sm">
              {getApiErrorMessage(error, "تعذر تحميل تفاصيل طلب السحب")}
            </p>
            <Button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              className="bg-primary text-white px-5 cursor-pointer"
            >
              {isFetching ? "جاري إعادة المحاولة..." : "إعادة المحاولة"}
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-5 pt-2">
            <WithdrawalSummarySection request={request} />

            <WithdrawalDestinationPayoutSection
              destination={request.destination}
              payout={request.payout}
            />

            <div className="flex items-center justify-between border-t border-sidebar/10 dark:border-white/10 pt-4">
              <Button
                type="button"
                onClick={() => onOpenDecision(request)}
                className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 cursor-pointer"
              >
                <Gavel className="size-4" />
                <span>اتخاذ قرار</span>
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="px-6 cursor-pointer"
              >
                إغلاق
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
