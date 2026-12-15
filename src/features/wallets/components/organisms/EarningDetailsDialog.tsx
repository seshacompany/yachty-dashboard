import { TrendingUp } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui/dialog";
import type { WalletEarning } from "../../types/wallets.types";
import { WalletStatusBadge } from "../atoms/WalletStatusBadge";

type Props = { earning: WalletEarning | null; open: boolean; onOpenChange: (open: boolean) => void };

export function EarningDetailsDialog({ earning, open, onOpenChange }: Props) {
  if (!earning) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="max-w-xl bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl">
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2"><TrendingUp className="size-5 text-primary" /><span>تفاصيل الربح</span></DialogTitle>
          <DialogDescription className="sr-only">تفاصيل سجل الربح</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-3 pt-2">
          <DetailField label="المبلغ" value={`${earning.amount || "0.00"} ${earning.currency}`} valueClassName="font-bold text-emerald-700 dark:text-emerald-400 text-sm" />
          <DetailField label="الحالة" value={<WalletStatusBadge status={earning.status} />} />
          <DetailField label="المصدر" value={earning.source_type || "—"} valueClassName="uppercase font-semibold" />
          <DetailField label="تاريخ الإتاحة" value={earning.available_at ? formatDateToDDMMYYYY(earning.available_at) : "—"} />
          <DetailField label="تاريخ الإنشاء" value={earning.created_at ? formatDateToDDMMYYYY(earning.created_at) : "—"} />
          <DetailField label="آخر تحديث" value={earning.updated_at ? formatDateToDDMMYYYY(earning.updated_at) : "—"} />
          <DetailField label="معرّف الطلب (Order ID)" value={earning.order_id || "—"} mono ltr className="col-span-2" />
          <DetailField label="معرّف الحجز (Booking ID)" value={earning.booking_id || "—"} mono ltr className="col-span-2" />
          <DetailField label="معرّف المحفظة (Wallet ID)" value={earning.wallet_id} mono ltr className="col-span-2" />
          <DetailField label="معرّف السجل (ID)" value={earning.id} mono ltr className="col-span-2" />
        </div>
        <div className="flex justify-end border-t border-sidebar/10 dark:border-white/10 pt-4">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="px-6 cursor-pointer">إغلاق</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
