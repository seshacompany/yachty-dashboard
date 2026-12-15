import { Wallet } from "lucide-react";
import { DetailField } from "@/shared/components/DetailField";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui/dialog";
import type { UserWallet } from "../../types/wallets.types";
import { WalletStatusBadge } from "../atoms/WalletStatusBadge";

type Props = { wallet: UserWallet | null; open: boolean; onOpenChange: (open: boolean) => void };

export function WalletDetailsDialog({ wallet, open, onOpenChange }: Props) {
  if (!wallet) return null;
  const b = wallet.breakdown;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="max-w-xl bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl">
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2"><Wallet className="size-5 text-primary" /><span>تفاصيل المحفظة ({wallet.currency})</span></DialogTitle>
          <DialogDescription className="sr-only">تفاصيل أرصدة المحفظة</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-3 pt-2">
          <DetailField label="الحالة" value={<WalletStatusBadge status={wallet.status} />} />
          <DetailField label="العملة" value={wallet.currency || "—"} valueClassName="font-bold" />
          <DetailField label="الرصيد المتاح" value={`${b?.available_balance ?? "0.00"} ${wallet.currency}`} valueClassName="font-bold text-emerald-700 dark:text-emerald-400" />
          <DetailField label="الأرباح المتاحة" value={`${b?.available_earnings ?? "0.00"} ${wallet.currency}`} />
          <DetailField label="الرصيد المعلق" value={`${b?.pending_balance ?? "0.00"} ${wallet.currency}`} />
          <DetailField label="سحوبات معلقة" value={`${b?.pending_withdrawals ?? "0.00"} ${wallet.currency}`} />
          <DetailField label="تحويلات معلقة" value={`${b?.pending_payouts ?? "0.00"} ${wallet.currency}`} />
          <DetailField label="تحويلات مكتملة" value={`${b?.completed_payouts ?? "0.00"} ${wallet.currency}`} />
          <DetailField label="تحويلات نشطة" value={`${b?.active_payouts ?? "0.00"} ${wallet.currency}`} />
          <DetailField label="معرّف المحفظة" value={wallet.wallet_id} mono ltr className="col-span-2" />
          <DetailField label="معرّف المالك" value={wallet.owner_user_id} mono ltr className="col-span-2" />
        </div>
        <div className="flex justify-end border-t border-sidebar/10 dark:border-white/10 pt-4">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="px-6 cursor-pointer">إغلاق</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
