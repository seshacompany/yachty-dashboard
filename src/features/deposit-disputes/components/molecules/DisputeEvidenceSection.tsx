import { DetailField } from "@/shared/components/DetailField";
import type { DepositDispute } from "../../types/depositDisputes.types";

export function DisputeEvidenceSection({ item }: { item: DepositDispute }) {
  const files = item.files_url ?? [];
  const ownerLabel = item.owner?.email || item.owner?.phone || item.owner_user_id || "—";
  const adminLabel = item.admin?.email || item.admin_user_id || "—";

  return (
    <div className="rounded-xl border border-border/70 bg-muted/20 p-4 space-y-3">
      <h4 className="text-sm font-semibold text-foreground">الأطراف والمرفقات</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <DetailField label="المالك" value={ownerLabel} ltr />
        <DetailField label="المشرف المسؤول" value={adminLabel} ltr />
        <DetailField label="معرّف الحجز" value={item.security_deposit?.booking_id || "—"} mono ltr />
        <DetailField label="حالة التأمين" value={item.security_deposit?.status || "—"} />
      </div>
      {files.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {files.map((f) => (
            <a key={f.public_id} href={f.url} target="_blank" rel="noreferrer" className="block rounded-lg overflow-hidden border border-border hover:opacity-90">
              <img src={f.url} alt="مرفق النزاع" className="h-24 w-full object-cover" />
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
