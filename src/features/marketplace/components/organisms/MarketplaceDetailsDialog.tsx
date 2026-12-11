import { AlertTriangle, Gavel, Package } from "lucide-react";
import { getApiErrorMessage } from "@/lib/axios";
import { Button } from "@/shared/ui/button";
import { Skeleton } from "@/shared/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/ui/dialog";
import { useMarketplaceProductDetails } from "../../hooks/useMarketplaceProductDetails";
import type { MarketplaceProduct } from "../../types/marketplace.types";
import { MarketplaceMediaSection } from "../molecules/MarketplaceMediaSection";
import { MarketplaceProductInfoSection } from "../molecules/MarketplaceProductInfoSection";
import { MarketplaceSellerSection } from "../molecules/MarketplaceSellerSection";

type MarketplaceDetailsDialogProps = {
  productId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenDecision: (product: MarketplaceProduct) => void;
};

export function MarketplaceDetailsDialog({
  productId,
  open,
  onOpenChange,
  onOpenDecision,
}: MarketplaceDetailsDialogProps) {
  const { data, isLoading, isError, error, refetch, isFetching } =
    useMarketplaceProductDetails(productId, open);

  const product = data?.data;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir="rtl"
        className="max-w-3xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl"
      >
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2 text-sidebar dark:text-white">
            <Package className="size-5 text-primary" />
            <span>{product?.name || "تفاصيل المنتج"}</span>
          </DialogTitle>
          <DialogDescription className="sr-only">
            التفاصيل الكاملة للمنتج وبيانات البائع
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex flex-col gap-4 py-4">
            <Skeleton className="h-32 w-full rounded-xl" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Skeleton className="h-48 w-full rounded-xl" />
              <Skeleton className="h-48 w-full rounded-xl" />
            </div>
          </div>
        ) : isError || !product ? (
          <div className="p-8 flex flex-col items-center justify-center gap-4 text-center">
            <p className="text-destructive font-semibold text-sm">
              {getApiErrorMessage(error, "تعذر تحميل تفاصيل المنتج")}
            </p>
            <Button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              className="bg-primary text-white px-5 cursor-pointer"
            >
              {isFetching ? "جاري إعادة المحاولة..." : "إعادة المحاولة"}
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-5 pt-2">
            {product.rejection_reason && (
              <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/30 flex items-start gap-2.5 text-destructive text-sm">
                <AlertTriangle className="size-4.5 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-bold text-xs">سبب الرفض / الإيقاف:</span>
                  <p className="text-xs leading-relaxed">
                    {product.rejection_reason}
                  </p>
                </div>
              </div>
            )}

            <MarketplaceMediaSection
              files={product.files_url ?? []}
              productName={product.name}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <MarketplaceProductInfoSection product={product} />
              <MarketplaceSellerSection
                seller={product.seller}
                userId={product.user_id}
              />
            </div>

            <div className="flex items-center justify-between border-t border-sidebar/10 dark:border-white/10 pt-4">
              <Button
                type="button"
                onClick={() => onOpenDecision(product)}
                className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 cursor-pointer"
              >
                <Gavel className="size-4" />
                <span>اتخاذ قرار</span>
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="px-6 cursor-pointer"
              >
                إغلاق
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
