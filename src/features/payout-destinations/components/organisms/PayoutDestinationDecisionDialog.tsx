import { Loader2, ShieldAlert } from "lucide-react";
import { Button } from "@/shared/ui/button";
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
import { PAYOUT_DESTINATION_DECISION_OPTIONS } from "../../data/payoutDestinations.constants";
import { usePayoutDestinationDecisionForm } from "../../hooks/usePayoutDestinationDecisionForm";
import type {
  PayoutDestination,
  PayoutDestinationDecisionStatus,
} from "../../types/payoutDestinations.types";
import { VerificationStatusBadge } from "../atoms/VerificationStatusBadge";

type PayoutDestinationDecisionDialogProps = {
  destination: PayoutDestination | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function PayoutDestinationDecisionDialog({
  destination,
  open,
  onOpenChange,
}: PayoutDestinationDecisionDialogProps) {
  const {
    selectedStatus,
    setSelectedStatus,
    isPending,
    handleOpenChange,
    handleSubmit,
  } = usePayoutDestinationDecisionForm(destination, open, onOpenChange);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        dir="rtl"
        className="max-w-md bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl"
      >
        <DialogHeader className="border-b border-sidebar/20 dark:border-white/10 pb-4">
          <div className="flex items-center gap-2 text-primary">
            <ShieldAlert className="size-5 text-primary" aria-hidden />
            <DialogTitle className="text-xl font-bold text-sidebar dark:text-white">
              قرار توثيق وسيلة السحب
            </DialogTitle>
          </div>
          <DialogDescription className="sr-only">
            توثيق أو رفض وسيلة السحب البنكية
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 pt-2">
          {destination && (
            <div className="p-3 rounded-xl bg-muted/40 dark:bg-popover-dark/40 border border-sidebar/15 dark:border-white/10 flex items-center justify-between gap-3">
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-sm font-bold text-sidebar dark:text-white truncate">
                  {destination.bank_name || "—"}
                </span>
                <span className="text-xs text-muted-foreground truncate">
                  {destination.account_holder} • {destination.currency}{" "}
                  {destination.last4 ? `(•••• ${destination.last4})` : ""}
                </span>
              </div>
              <VerificationStatusBadge
                status={destination.verification_status}
              />
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-sidebar dark:text-white">
              قرار التوثيق <span className="text-destructive">*</span>
            </label>
            <Select
              value={selectedStatus}
              onValueChange={(val) =>
                setSelectedStatus(val as PayoutDestinationDecisionStatus)
              }
              disabled={isPending}
            >
              <SelectTrigger className="w-full bg-white dark:bg-card-dark text-sidebar dark:text-white border-sidebar/30 dark:border-white/20">
                <SelectValue placeholder="اختر القرار..." />
              </SelectTrigger>
              <SelectContent
                dir="rtl"
                className="bg-popover dark:bg-card-dark text-sidebar dark:text-white"
              >
                {PAYOUT_DESTINATION_DECISION_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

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
              disabled={isPending || !selectedStatus}
              className="bg-primary hover:bg-primary/90 text-white px-5 py-2 flex items-center gap-2 cursor-pointer"
            >
              {isPending && <Loader2 className="size-4 animate-spin" />}
              <span>{isPending ? "جاري الحفظ..." : "تأكيد القرار"}</span>
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
