import { CheckCircle2, Package, XCircle } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import type { MarketplaceProduct } from "../../types/marketplace.types";
import { EquipmentClassBadge } from "../atoms/EquipmentClassBadge";
import { MarketplaceStatusBadge } from "../atoms/MarketplaceStatusBadge";

type MarketplaceProductInfoSectionProps = {
  product: MarketplaceProduct;
};

export function MarketplaceProductInfoSection({
  product,
}: MarketplaceProductInfoSectionProps) {
  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <Package className="size-4" />
        <span>معلومات المنتج</span>
      </div>

      <p className="text-xs leading-relaxed text-sidebar/80 dark:text-white/80">
        {product.description || "لا يوجد وصف متاح"}
      </p>

      <div className="grid grid-cols-2 gap-3 text-xs pt-1">
        <div className="flex flex-col gap-1">
          <span className="text-muted-foreground">الفئة</span>
          <div>
            <EquipmentClassBadge equipmentClass={product.equipment_class} />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-muted-foreground">الحالة</span>
          <div>
            <MarketplaceStatusBadge status={product.status} />
          </div>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">السعر</span>
          <span className="font-bold text-sidebar dark:text-white">
            {product.price.toLocaleString()} {product.currency}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">الكمية بالمخزون</span>
          <span className="font-semibold text-sidebar dark:text-white">
            {product.stock_quantity} قطعة
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">مؤهل للسلة المباشرة</span>
          <span className="inline-flex items-center gap-1 font-medium">
            {product.cart_eligible ? (
              <>
                <CheckCircle2 className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-600 dark:text-emerald-400">نعم</span>
              </>
            ) : (
              <>
                <XCircle className="size-3.5 text-muted-foreground" />
                <span className="text-muted-foreground">لا</span>
              </>
            )}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">تاريخ الإضافة</span>
          <span className="font-medium text-sidebar dark:text-white">
            {product.created_at ? formatDateToDDMMYYYY(product.created_at) : "—"}
          </span>
        </div>

        {product.approved_at && (
          <div className="flex flex-col gap-0.5 col-span-2">
            <span className="text-muted-foreground">تاريخ الاعتماد</span>
            <span className="font-medium text-sidebar dark:text-white">
              {formatDateToDDMMYYYY(product.approved_at)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
