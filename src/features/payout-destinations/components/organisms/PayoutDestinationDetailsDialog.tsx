import { Gavel, Landmark } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui/dialog";
import { getDestinationTypeLabel, type PayoutDestination } from "../../types/payoutDestinations.types";
import { VerificationStatusBadge } from "../atoms/VerificationStatusBadge";

type Props = {
  destination: PayoutDestination | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenDecision: (destination: PayoutDestination) => void;
};

export function PayoutDestinationDetailsDialog({ destination, open, onOpenChange, onOpenDecision }: Props) {
  if (!destination) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="max-w-xl bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl">
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2 text-sidebar dark:text-white">
            <Landmark className="size-5 text-primary" /><span>تفاصيل وسيلة السحب</span>
          </DialogTitle>
          <DialogDescription className="sr-only">بيانات الحساب البنكي وحالة التوثيق</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 pt-2">
          <div className="p-4 rounded-xl bg-muted/40 dark:bg-popover-dark/40 border border-sidebar/15 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base text-sidebar dark:text-white">{destination.bank_name || "—"}</span>
                {destination.is_default && <span className="rounded-full bg-primary/15 text-primary border border-primary/25 px-2 py-0.5 text-[10px] font-semibold">افتراضي</span>}
              </div>
              <span className="text-xs text-muted-foreground">{destination.account_holder || "—"}</span>
            </div>
            <VerificationStatusBadge status={destination.verification_status} />
          </div>

          <div className="p-4 rounded-xl bg-muted/25 dark:bg-popover-dark/25 border border-sidebar/10 dark:border-white/10 grid grid-cols-2 gap-3">
            <DetailField label="نوع الوسيلة" value={getDestinationTypeLabel(destination.destination_type)} valueClassName="font-semibold" />
            <DetailField label="آخر 4 أرقام" value={destination.last4 ? `•••• ${destination.last4}` : "—"} mono ltr />
            <DetailField label="العملة" value={destination.currency || "—"} valueClassName="font-bold" />
            <DetailField label="المزود" value={destination.provider_code || "—"} valueClassName="uppercase font-mono" />
            <DetailField label="تاريخ الإضافة" value={destination.created_at ? formatDateToDDMMYYYY(destination.created_at) : "—"} />
            <DetailField label="آخر تحديث" value={destination.updated_at ? formatDateToDDMMYYYY(destination.updated_at) : "—"} />
            <DetailField label="معرّف المستخدم (User ID)" value={destination.user_id || "—"} mono ltr className="col-span-2" />
            <DetailField label="معرّف الوسيلة (Destination ID)" value={destination.id || "—"} mono ltr className="col-span-2" />
          </div>

          <div className="flex items-center justify-between border-t border-sidebar/10 dark:border-white/10 pt-4">
            <Button type="button" onClick={() => onOpenDecision(destination)} className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 cursor-pointer">
              <Gavel className="size-4" /><span>اتخاذ قرار</span>
            </Button>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="px-6 cursor-pointer">إغلاق</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
