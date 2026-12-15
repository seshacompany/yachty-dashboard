import { Tag, User } from "lucide-react";
import { DetailField } from "@/shared/components/DetailField";
import type { ListingSubscription } from "../../types/listingSubscriptions.types";

type Props = { sub: ListingSubscription };

export function SubscriptionTargetOwnerSection({ sub }: Props) {
  const ownerName = sub.owner?.company_name || sub.owner?.full_name || sub.owner?.email || "—";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-2.5">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
          <Tag className="size-4" /><span>الإعلان المرتبط</span>
        </div>
        <DetailField label="العنوان" value={sub.target?.title || "—"} valueClassName="font-semibold" />
        <DetailField label="حالة الإعلان" value={sub.target?.listing_status || "—"} />
        <DetailField label="معرّف الإعلان" value={sub.target?.id || sub.boat_sale_id || sub.marketplace_product_id || "—"} mono ltr />
      </div>

      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-2.5">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
          <User className="size-4" /><span>بيانات المالك</span>
        </div>
        <DetailField label="الاسم / الشركة" value={ownerName} valueClassName="font-semibold" />
        <DetailField label="البريد الإلكتروني" value={sub.owner?.email || "—"} ltr />
        <DetailField label="معرّف المالك" value={sub.owner?.id || sub.target?.owner_user_id || "—"} mono ltr />
      </div>
    </div>
  );
}
