import { Building2 } from "lucide-react";
import { DetailField } from "@/shared/components/DetailField";
import {
  getMarketplaceSellerName,
  type ProductSeller,
} from "../../types/marketplace.types";

type MarketplaceSellerSectionProps = {
  seller: ProductSeller | null;
  userId: string;
};

export function MarketplaceSellerSection({
  seller,
  userId,
}: MarketplaceSellerSectionProps) {
  const company = seller?.company;

  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <Building2 className="size-4" />
        <span>بيانات البائع</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <DetailField label="الاسم / الشركة" value={getMarketplaceSellerName(seller)} valueClassName="font-semibold" />
        <DetailField label="رقم الهاتف" value={seller?.phone || "—"} ltr />
        <DetailField label="البريد الإلكتروني" value={seller?.email || "—"} ltr className="sm:col-span-2" />
        {company && (
          <>
            <DetailField label="رقم السجل التجاري" value={company.registration_number || "—"} />
            <DetailField label="توثيق المستندات" value={company.identity_documents_submitted ? "تم التقديم" : "غير مكتمل"} />
            <DetailField label="العنوان" value={company.address || "—"} className="sm:col-span-2" />
          </>
        )}
        <DetailField label="معرف البائع (User ID)" value={seller?.id || userId || "—"} mono ltr className="sm:col-span-2" />
      </div>
    </div>
  );
}
