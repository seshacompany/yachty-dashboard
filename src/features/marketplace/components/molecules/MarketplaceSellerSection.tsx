import { Building2, CheckCircle2, XCircle } from "lucide-react";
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
  const displayName = getMarketplaceSellerName(seller);
  const company = seller?.company;

  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <Building2 className="size-4" />
        <span>بيانات البائع</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">الاسم / الشركة</span>
          <span className="font-semibold text-sidebar dark:text-white">
            {displayName}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">رقم الهاتف</span>
          <span className="font-medium text-sidebar dark:text-white" dir="ltr">
            {seller?.phone || "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5 sm:col-span-2">
          <span className="text-muted-foreground">البريد الإلكتروني</span>
          <span
            className="font-medium text-sidebar dark:text-white break-all"
            dir="ltr"
          >
            {seller?.email || "—"}
          </span>
        </div>

        {company && (
          <>
            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">رقم السجل التجاري</span>
              <span className="font-medium text-sidebar dark:text-white">
                {company.registration_number || "—"}
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground">توثيق المستندات</span>
              <span className="inline-flex items-center gap-1 font-medium">
                {company.identity_documents_submitted ? (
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

            <div className="flex flex-col gap-0.5 sm:col-span-2">
              <span className="text-muted-foreground">العنوان</span>
              <span className="font-medium text-sidebar dark:text-white">
                {company.address || "—"}
              </span>
            </div>
          </>
        )}

        <div className="flex flex-col gap-0.5 sm:col-span-2">
          <span className="text-muted-foreground">معرف البائع (User ID)</span>
          <span
            className="font-mono text-[11px] text-muted-foreground break-all"
            dir="ltr"
          >
            {seller?.id || userId || "—"}
          </span>
        </div>
      </div>
    </div>
  );
}
