import { Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/select";
import { PAYOUT_RECONCILE_STATUS_OPTIONS } from "../../data/payouts.constants";
import { usePayoutReconcileForm } from "../../hooks/usePayoutReconcileForm";
import type {
  Payout,
  ReconcilePayoutStatus,
} from "../../types/payouts.types";
import { PayoutStatusBadge } from "../atoms/PayoutStatusBadge";

type PayoutReconcileDialogProps = {
  payout: Payout | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function PayoutReconcileDialog({
  payout,
  open,
  onOpenChange,
}: PayoutReconcileDialogProps) {
  const {
    selectedStatus,
    providerPayoutId,
    setProviderPayoutId,
    failureReason,
    reasonError,
    isPending,
    handleStatusChange,
    handleFailureReasonChange,
    handleOpenChange,
    handleSubmit,
  } = usePayoutReconcileForm(payout, open, onOpenChange);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        dir="rtl"
        className="max-w-md bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl"
      >
        <DialogHeader className="border-b border-sidebar/20 dark:border-white/10 pb-4">
          <div className="flex items-center gap-2 text-primary">
            <RefreshCw className="size-5 text-primary" aria-hidden />
            <DialogTitle className="text-xl font-bold text-sidebar dark:text-white">
              تسوية وتحديث حالة التحويل
            </DialogTitle>
          </div>
          <DialogDescription className="sr-only">
            تحديث حالة التحويل المالي ومرجع بوابة الدفع
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-2">
          {payout && (
            <div className="p-3 rounded-xl bg-muted/40 dark:bg-popover-dark/40 border border-sidebar/15 dark:border-white/10 flex items-center justify-between gap-3">
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-sm font-bold text-sidebar dark:text-white">
                  {payout.amount} {payout.currency}
                </span>
                <span className="text-xs text-muted-foreground truncate">
                  {payout.destination?.bank_name || payout.provider_code || "—"}
                </span>
              </div>
              <PayoutStatusBadge status={payout.status} />
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-sidebar dark:text-white">
              الحالة الجديدة <span className="text-destructive">*</span>
            </label>
            <Select
              value={selectedStatus}
              onValueChange={(val) =>
                handleStatusChange(val as ReconcilePayoutStatus)
              }
              disabled={isPending}
            >
              <SelectTrigger className="w-full bg-white dark:bg-card-dark text-sidebar dark:text-white border-sidebar/30 dark:border-white/20">
                <SelectValue placeholder="اختر الحالة..." />
              </SelectTrigger>
              <SelectContent
                dir="rtl"
                className="bg-popover dark:bg-card-dark text-sidebar dark:text-white"
              >
                {PAYOUT_RECONCILE_STATUS_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="provider-payout-id"
              className="text-sm font-medium text-sidebar dark:text-white"
            >
              المرجع الخارجي للتحويل (Provider Payout ID)
            </label>
            <Input
              id="provider-payout-id"
              dir="ltr"
              value={providerPayoutId}
              onChange={(e) => setProviderPayoutId(e.target.value)}
              placeholder="po_bank_ref_..."
              disabled={isPending}
              className="bg-white dark:bg-card-dark border-sidebar/30 dark:border-white/20 font-mono text-xs"
            />
          </div>

          {selectedStatus === "failed" && (
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="payout-failure-reason"
                className="text-sm font-medium text-sidebar dark:text-white"
              >
                سبب فشل التحويل <span className="text-destructive">*</span>
              </label>
              <textarea
                id="payout-failure-reason"
                rows={3}
                value={failureReason}
                onChange={(e) => handleFailureReasonChange(e.target.value)}
                placeholder="اكتب سبب فشل التحويل البنكي..."
                disabled={isPending}
                className="w-full rounded-lg border border-sidebar/30 dark:border-white/20 bg-white dark:bg-card-dark p-3 text-sm text-sidebar dark:text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              {reasonError && (
                <p className="text-xs text-destructive font-medium">
                  {reasonError}
                </p>
              )}
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={isPending}
              className="px-5 py-2 cursor-pointer"
            >
              إلغاء
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="bg-primary hover:bg-primary/90 text-white px-5 py-2 flex items-center gap-2 cursor-pointer"
            >
              {isPending && <Loader2 className="size-4 animate-spin" />}
              <span>{isPending ? "جاري الحفظ..." : "تأكيد التسوية"}</span>
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
