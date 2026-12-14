import { User, Wallet } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
import { getRequesterDisplayName, type WithdrawalRequest } from "../../types/withdrawalRequests.types";
import { WithdrawalStatusBadge } from "../atoms/WithdrawalStatusBadge";

type Props = { request: WithdrawalRequest };

export function WithdrawalSummarySection({ request }: Props) {
  const requesterName = getRequesterDisplayName(request.requester, request.requested_by);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2 border-b border-sidebar/10 dark:border-white/10 pb-2">
          <div className="flex items-center gap-2 text-primary font-bold text-sm"><Wallet className="size-4" /><span>ملخص طلب السحب</span></div>
          <WithdrawalStatusBadge status={request.status} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <DetailField label="المبلغ المطلوب" value={`${request.amount || "0.00"} ${request.currency}`} valueClassName="font-bold text-sm" />
          <DetailField label="تاريخ الطلب" value={request.created_at ? formatDateToDDMMYYYY(request.created_at) : "—"} />
          <DetailField label="تاريخ المراجعة" value={request.reviewed_at ? formatDateToDDMMYYYY(request.reviewed_at) : "—"} />
          <DetailField label="المراجع (Reviewed By)" value={request.reviewed_by || "—"} mono ltr />
          <DetailField label="معرّف المحفظة (Wallet ID)" value={request.wallet_id || "—"} mono ltr className="col-span-2" />
          <DetailField label="معرّف الطلب (Request ID)" value={request.id || "—"} mono ltr className="col-span-2" />
        </div>
      </div>

      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
          <User className="size-4" /><span>بيانات مقدم الطلب</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <DetailField label="الاسم / البريد" value={requesterName} valueClassName="font-semibold" className="col-span-2" />
          <DetailField label="البريد الإلكتروني" value={request.requester?.email || "—"} ltr className="col-span-2" />
          <DetailField label="رقم الهاتف" value={request.requester?.phone || "—"} ltr />
          <DetailField label="نوع الحساب / الحالة" value={`${request.requester?.role || "—"} • ${request.requester?.status || "—"}`} />
          <DetailField label="معرّف المستخدم (User ID)" value={request.requested_by || "—"} mono ltr className="col-span-2" />
        </div>
      </div>
    </div>
  );
}
