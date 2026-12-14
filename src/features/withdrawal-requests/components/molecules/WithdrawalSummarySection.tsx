import { User, Wallet } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import {
  getRequesterDisplayName,
  type WithdrawalRequest,
} from "../../types/withdrawalRequests.types";
import { WithdrawalStatusBadge } from "../atoms/WithdrawalStatusBadge";

type WithdrawalSummarySectionProps = {
  request: WithdrawalRequest;
};

export function WithdrawalSummarySection({
  request,
}: WithdrawalSummarySectionProps) {
  const requesterName = getRequesterDisplayName(
    request.requester,
    request.requested_by,
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3 text-xs">
        <div className="flex items-center justify-between gap-2 border-b border-sidebar/10 dark:border-white/10 pb-2">
          <div className="flex items-center gap-2 text-primary font-bold text-sm">
            <Wallet className="size-4" />
            <span>ملخص طلب السحب</span>
          </div>
          <WithdrawalStatusBadge status={request.status} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">المبلغ المطلوب</span>
            <span className="font-bold text-navy dark:text-coastal-white text-sm">
              {request.amount || "0.00"} {request.currency}
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">تاريخ الطلب</span>
            <span className="font-medium text-sidebar dark:text-white">
              {request.created_at
                ? formatDateToDDMMYYYY(request.created_at)
                : "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">تاريخ المراجعة</span>
            <span className="font-medium text-sidebar dark:text-white">
              {request.reviewed_at
                ? formatDateToDDMMYYYY(request.reviewed_at)
                : "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">المراجع (Reviewed By)</span>
            <span
              className="font-mono text-[11px] text-muted-foreground truncate"
              dir="ltr"
              title={request.reviewed_by ?? undefined}
            >
              {request.reviewed_by || "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5 col-span-2">
            <span className="text-muted-foreground">معرّف المحفظة (Wallet ID)</span>
            <span
              className="font-mono text-[11px] text-muted-foreground break-all"
              dir="ltr"
            >
              {request.wallet_id || "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5 col-span-2">
            <span className="text-muted-foreground">معرّف الطلب (Request ID)</span>
            <span
              className="font-mono text-[11px] text-muted-foreground break-all"
              dir="ltr"
            >
              {request.id || "—"}
            </span>
          </div>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3 text-xs">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
          <User className="size-4" />
          <span>بيانات مقدم الطلب</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-0.5 col-span-2">
            <span className="text-muted-foreground">الاسم / البريد</span>
            <span className="font-semibold text-sidebar dark:text-white">
              {requesterName}
            </span>
          </div>

          <div className="flex flex-col gap-0.5 col-span-2">
            <span className="text-muted-foreground">البريد الإلكتروني</span>
            <span
              className="font-medium text-sidebar dark:text-white break-all"
              dir="ltr"
            >
              {request.requester?.email || "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">رقم الهاتف</span>
            <span className="font-medium text-sidebar dark:text-white" dir="ltr">
              {request.requester?.phone || "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="text-muted-foreground">نوع الحساب / الحالة</span>
            <span className="font-medium text-sidebar dark:text-white">
              {request.requester?.role || "—"} •{" "}
              {request.requester?.status || "—"}
            </span>
          </div>

          <div className="flex flex-col gap-0.5 col-span-2">
            <span className="text-muted-foreground">معرّف المستخدم (User ID)</span>
            <span
              className="font-mono text-[11px] text-muted-foreground break-all"
              dir="ltr"
            >
              {request.requested_by || "—"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
