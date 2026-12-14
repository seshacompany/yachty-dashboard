import { ArrowUpRight, RefreshCw } from "lucide-react";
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
import { usePayoutDetails } from "../../hooks/usePayoutDetails";
import type { Payout } from "../../types/payouts.types";
import { PayoutDestinationSection } from "../molecules/PayoutDestinationSection";
import { PayoutSummarySection } from "../molecules/PayoutSummarySection";

type PayoutDetailsDialogProps = {
  payoutId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenReconcile: (payout: Payout) => void;
};

export function PayoutDetailsDialog({
  payoutId,
  open,
  onOpenChange,
  onOpenReconcile,
}: PayoutDetailsDialogProps) {
  const { data, isLoading, isError, error, refetch, isFetching } =
    usePayoutDetails(payoutId, open);

  const payout = data?.data;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir="rtl"
        className="max-w-3xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl"
      >
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2 text-sidebar dark:text-white">
            <ArrowUpRight className="size-5 text-primary" />
            <span>تفاصيل التحويل المالي (Payout)</span>
          </DialogTitle>
          <DialogDescription className="sr-only">
            التفاصيل الكاملة للتحويل المالي والمراجع والحساب البنكي المستلم
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex flex-col gap-4 py-4">
            <Skeleton className="h-44 w-full rounded-xl" />
            <Skeleton className="h-36 w-full rounded-xl" />
            <Skeleton className="h-32 w-full rounded-xl" />
          </div>
        ) : isError || !payout ? (
          <div className="p-8 flex flex-col items-center justify-center gap-4 text-center">
            <p className="text-destructive font-semibold text-sm">
              {getApiErrorMessage(error, "تعذر تحميل تفاصيل التحويل المالي")}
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
            <PayoutSummarySection payout={payout} />

            <PayoutDestinationSection destination={payout.destination} />

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sidebar/10 dark:border-white/10 pt-4">
              <Button
                type="button"
                onClick={() => onOpenReconcile(payout)}
                className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 cursor-pointer"
              >
                <RefreshCw className="size-4" />
                <span>تسوية / تحديث الحالة</span>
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
