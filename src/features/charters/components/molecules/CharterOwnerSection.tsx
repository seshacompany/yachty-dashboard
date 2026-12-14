import { User } from "lucide-react";
import { DetailField } from "@/shared/components/DetailField";
import { getCharterOwnerName, type CharterOwner } from "../../types/charters.types";

type CharterOwnerSectionProps = {
  owner: CharterOwner | null;
  ownerUserId: string;
};

export function CharterOwnerSection({ owner, ownerUserId }: CharterOwnerSectionProps) {
  const address = owner?.company?.address || owner?.profile?.address || "—";
  const docsOk = Boolean(owner?.company?.identity_documents_submitted ?? owner?.profile?.identity_documents_submitted);

  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <User className="size-4" /><span>بيانات المالك / المشغّل</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <DetailField label="الاسم / الشركة" value={getCharterOwnerName(owner)} valueClassName="font-semibold" />
        <DetailField label="رقم الهاتف" value={owner?.phone || "—"} ltr />
        <DetailField label="البريد الإلكتروني" value={owner?.email || "—"} ltr />
        <DetailField label="العنوان" value={address} />
        <DetailField label="مستندات الهوية" value={docsOk ? "تم التقديم" : "غير مكتمل"} />
        <DetailField label="معرّف المالك (Owner ID)" value={owner?.id || ownerUserId || "—"} mono ltr />
      </div>
    </div>
  );
}
