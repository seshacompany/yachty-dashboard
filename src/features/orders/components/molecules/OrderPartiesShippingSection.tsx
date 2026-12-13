import { Building2, MapPin, User } from "lucide-react";
import type { Order } from "../../types/orders.types";

type OrderPartiesShippingSectionProps = {
  order: Order;
};

export function OrderPartiesShippingSection({
  order,
}: OrderPartiesShippingSectionProps) {
  const buyerName =
    order.buyer?.profile?.full_name ||
    order.shipping_name ||
    order.buyer?.email ||
    "—";
  const sellerCompanyName =
    order.company?.company?.company_name || order.company?.email || "—";

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-2.5 text-xs">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
          <User className="size-4" />
          <span>بيانات المشتري</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">الاسم</span>
          <span className="font-semibold text-sidebar dark:text-white">
            {buyerName}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">البريد الإلكتروني</span>
          <span className="font-medium text-sidebar dark:text-white break-all" dir="ltr">
            {order.buyer?.email || "—"}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">رقم الهاتف</span>
          <span className="font-medium text-sidebar dark:text-white" dir="ltr">
            {order.buyer?.phone || order.shipping_phone || "—"}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">معرّف المشتري</span>
          <span className="font-mono text-[11px] text-muted-foreground break-all" dir="ltr">
            {order.buyer_user_id || "—"}
          </span>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-2.5 text-xs">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
          <Building2 className="size-4" />
          <span>الشركة البائعة</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">الشركة / البائع</span>
          <span className="font-semibold text-sidebar dark:text-white">
            {sellerCompanyName}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">البريد الإلكتروني</span>
          <span className="font-medium text-sidebar dark:text-white break-all" dir="ltr">
            {order.company?.email || "—"}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">رقم الهاتف</span>
          <span className="font-medium text-sidebar dark:text-white" dir="ltr">
            {order.company?.phone || "—"}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">معرّف الشركة</span>
          <span className="font-mono text-[11px] text-muted-foreground break-all" dir="ltr">
            {order.user_company_id || "—"}
          </span>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-2.5 text-xs">
        <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
          <MapPin className="size-4" />
          <span>بيانات الشحن والتوصيل</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">اسم المستلم</span>
          <span className="font-semibold text-sidebar dark:text-white">
            {order.shipping_name || "—"}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">هاتف المستلم</span>
          <span className="font-medium text-sidebar dark:text-white" dir="ltr">
            {order.shipping_phone || "—"}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">العنوان</span>
          <span className="font-medium text-sidebar dark:text-white leading-relaxed">
            {order.shipping_address || "—"}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">ملاحظات الشحن</span>
          <span className="font-medium text-sidebar/80 dark:text-white/80 leading-relaxed">
            {order.shipping_notes || "لا توجد ملاحظات"}
          </span>
        </div>
      </div>
    </div>
  );
}
