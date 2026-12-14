import { CheckCircle2, User, XCircle } from "lucide-react";
import {
  getCharterOwnerName,
  type CharterOwner,
} from "../../types/charters.types";

type CharterOwnerSectionProps = {
  owner: CharterOwner | null;
  ownerUserId: string;
};

export function CharterOwnerSection({
  owner,
  ownerUserId,
}: CharterOwnerSectionProps) {
  const displayName = getCharterOwnerName(owner);
  const address = owner?.company?.address || owner?.profile?.address || "—";
  const docsSubmitted = Boolean(
    owner?.company?.identity_documents_submitted ??
      owner?.profile?.identity_documents_submitted,
  );

  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <User className="size-4" />
        <span>بيانات المالك / المشغّل</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">الاسم / الشركة</span>
          <span className="font-semibold text-sidebar dark:text-white">
            {displayName}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">رقم الهاتف</span>
          <span className="font-medium text-sidebar dark:text-white" dir="ltr">
            {owner?.phone || "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">البريد الإلكتروني</span>
          <span
            className="font-medium text-sidebar dark:text-white break-all"
            dir="ltr"
          >
            {owner?.email || "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">العنوان</span>
          <span className="font-medium text-sidebar dark:text-white">
            {address}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">مستندات الهوية</span>
          <span className="inline-flex items-center gap-1 font-medium">
            {docsSubmitted ? (
              <>
                <CheckCircle2 className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-600 dark:text-emerald-400">
                  تم التقديم
                </span>
              </>
            ) : (
              <>
                <XCircle className="size-3.5 text-muted-foreground" />
                <span className="text-muted-foreground">غير مكتمل</span>
              </>
            )}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">معرّف المالك (Owner ID)</span>
          <span
            className="font-mono text-[11px] text-muted-foreground break-all"
            dir="ltr"
          >
            {owner?.id || ownerUserId || "—"}
          </span>
        </div>
      </div>
    </div>
  );
}
