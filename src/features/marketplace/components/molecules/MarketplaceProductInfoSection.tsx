import { Package } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import { DetailField } from "@/shared/components/DetailField";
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
      <div className="grid grid-cols-2 gap-3 pt-1">
        <DetailField label="الفئة" value={<EquipmentClassBadge equipmentClass={product.equipment_class} />} />
        <DetailField label="الحالة" value={<MarketplaceStatusBadge status={product.status} />} />
        <DetailField label="السعر" value={`${product.price.toLocaleString()} ${product.currency}`} valueClassName="font-bold" />
        <DetailField label="الكمية بالمخزون" value={`${product.stock_quantity} قطعة`} />
        <DetailField label="مؤهل للسلة المباشرة" value={product.cart_eligible ? "نعم" : "لا"} />
        <DetailField label="تاريخ الإضافة" value={product.created_at ? formatDateToDDMMYYYY(product.created_at) : "—"} />
        {product.approved_at && (
          <DetailField label="تاريخ الاعتماد" value={formatDateToDDMMYYYY(product.approved_at)} className="col-span-2" />
        )}
      </div>
    </div>
  );
}
