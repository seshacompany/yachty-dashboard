import { Landmark, Gavel } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/ui/dialog";
import {
  getDestinationTypeLabel,
  type PayoutDestination,
} from "../../types/payoutDestinations.types";
import { VerificationStatusBadge } from "../atoms/VerificationStatusBadge";

type PayoutDestinationDetailsDialogProps = {
  destination: PayoutDestination | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenDecision: (destination: PayoutDestination) => void;
};

export function PayoutDestinationDetailsDialog({
  destination,
  open,
  onOpenChange,
  onOpenDecision,
}: PayoutDestinationDetailsDialogProps) {
  if (!destination) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir="rtl"
        className="max-w-xl bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl"
      >
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2 text-sidebar dark:text-white">
            <Landmark className="size-5 text-primary" />
            <span>تفاصيل وسيلة السحب</span>
          </DialogTitle>
          <DialogDescription className="sr-only">
            بيانات الحساب البنكي وحالة التوثيق
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 pt-2">
          <div className="p-4 rounded-xl bg-muted/40 dark:bg-popover-dark/40 border border-sidebar/15 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <span className="font-bold text-base text-sidebar dark:text-white">
                  {destination.bank_name || "—"}
                </span>
                {destination.is_default && (
                  <span className="rounded-full bg-primary/15 text-primary border border-primary/25 px-2 py-0.5 text-[10px] font-semibold">
                    افتراضي
                  </span>
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                {destination.account_holder || "—"}
              </span>
            </div>

            <VerificationStatusBadge status={destination.verification_status} />
          </div>

          <div className="p-4 rounded-xl bg-muted/25 dark:bg-popover-dark/25 border border-sidebar/10 dark:border-white/10 grid grid-cols-2 gap-3 text-xs">
            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">نوع الوسيلة</span>
              <span className="font-semibold text-sidebar dark:text-white">
                {getDestinationTypeLabel(destination.destination_type)}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">آخر 4 أرقام</span>
              <span className="font-mono font-semibold text-sidebar dark:text-white" dir="ltr">
                {destination.last4 ? `•••• ${destination.last4}` : "—"}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">العملة</span>
              <span className="font-bold text-sidebar dark:text-white">
                {destination.currency || "—"}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">بوابة الدفع / المزود</span>
              <span className="font-mono uppercase font-semibold text-sidebar dark:text-white">
                {destination.provider_code || "—"}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">تاريخ الإضافة</span>
              <span className="font-medium text-sidebar dark:text-white">
                {destination.created_at
                  ? formatDateToDDMMYYYY(destination.created_at)
                  : "—"}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">آخر تحديث</span>
              <span className="font-medium text-sidebar dark:text-white">
                {destination.updated_at
                  ? formatDateToDDMMYYYY(destination.updated_at)
                  : "—"}
              </span>
            </div>

            <div className="flex flex-col gap-0.5 col-span-2">
              <span className="text-muted-foreground">معرّف المستخدم (User ID)</span>
              <span className="font-mono text-[11px] text-muted-foreground break-all" dir="ltr">
                {destination.user_id || "—"}
              </span>
            </div>

            <div className="flex flex-col gap-0.5 col-span-2">
              <span className="text-muted-foreground">معرّف الوسيلة (Destination ID)</span>
              <span className="font-mono text-[11px] text-muted-foreground break-all" dir="ltr">
                {destination.id || "—"}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-sidebar/10 dark:border-white/10 pt-4">
            <Button
              type="button"
              onClick={() => onOpenDecision(destination)}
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
      </DialogContent>
    </Dialog>
  );
}
