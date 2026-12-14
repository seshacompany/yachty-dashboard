import { Building2, MapPin, User } from "lucide-react";
import { DetailField } from "@/shared/components/DetailField";
import type { Order } from "../../types/orders.types";

type Props = { order: Order };

export function OrderPartiesShippingSection({ order }: Props) {
  const buyerName = order.buyer?.profile?.full_name || order.shipping_name || order.buyer?.email || "—";
  const sellerName = order.company?.company?.company_name || order.company?.email || "—";

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-2.5">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
          <User className="size-4" /><span>بيانات المشتري</span>
        </div>
        <DetailField label="الاسم" value={buyerName} valueClassName="font-semibold" />
        <DetailField label="البريد الإلكتروني" value={order.buyer?.email || "—"} ltr />
        <DetailField label="رقم الهاتف" value={order.buyer?.phone || order.shipping_phone || "—"} ltr />
        <DetailField label="معرّف المشتري" value={order.buyer_user_id || "—"} mono ltr />
      </div>

      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-2.5">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
          <Building2 className="size-4" /><span>الشركة البائعة</span>
        </div>
        <DetailField label="الشركة / البائع" value={sellerName} valueClassName="font-semibold" />
        <DetailField label="البريد الإلكتروني" value={order.company?.email || "—"} ltr />
        <DetailField label="رقم الهاتف" value={order.company?.phone || "—"} ltr />
        <DetailField label="معرّف الشركة" value={order.user_company_id || "—"} mono ltr />
      </div>

      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-2.5">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
          <MapPin className="size-4" /><span>بيانات الشحن والتوصيل</span>
        </div>
        <DetailField label="اسم المستلم" value={order.shipping_name || "—"} valueClassName="font-semibold" />
        <DetailField label="هاتف المستلم" value={order.shipping_phone || "—"} ltr />
        <DetailField label="العنوان" value={order.shipping_address || "—"} />
        <DetailField label="ملاحظات الشحن" value={order.shipping_notes || "لا توجد ملاحظات"} />
      </div>
    </div>
  );
}
