import {
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  Gavel,
  Images,
  Ship,
  XCircle,
} from "lucide-react";
import { getApiErrorMessage } from "@/lib/axios";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/ui/dialog";
import { useBoatSaleDetails } from "../../../hooks/useBoatSaleDetails";
import type { BoatSaleItem } from "../../../types";
import { BoatSaleStatusBadge } from "../../atoms/BoatSaleStatusBadge";
import { SaleTypeBadge } from "../../atoms/SaleTypeBadge";
import { BoatSaleImageGallery } from "../../molecules/BoatSaleImageGallery";
import { BoatSaleConditionSection } from "./BoatSaleConditionSection";
import { BoatSaleDetailsSkeleton } from "./BoatSaleDetailsSkeleton";
import { BoatSaleEngineSection } from "./BoatSaleEngineSection";
import { BoatSaleHullSection } from "./BoatSaleHullSection";
import { BoatSaleOwnerSection } from "./BoatSaleOwnerSection";

type BoatSaleDetailsDialogProps = {
  saleId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenDecision: (sale: BoatSaleItem) => void;
};

export function BoatSaleDetailsDialog({
  saleId,
  open,
  onOpenChange,
  onOpenDecision,
}: BoatSaleDetailsDialogProps) {
  const { data, isLoading, isError, error, refetch, isFetching } =
    useBoatSaleDetails(saleId, open);

  const sale = data?.data;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir="rtl"
        className="max-w-4xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl"
      >
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2 text-sidebar dark:text-white">
            <Ship className="size-5 text-primary" />
            <span>
              {sale ? `${sale.brand} ${sale.model}` : "تفاصيل اليخت المعروض للبيع"}
            </span>
          </DialogTitle>
          <DialogDescription className="sr-only">
            التفاصيل الكاملة لليخت المعروض للبيع
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <BoatSaleDetailsSkeleton />
        ) : isError || !sale ? (
          <div className="p-8 flex flex-col items-center justify-center gap-4 text-center">
            <p className="text-destructive font-semibold text-sm">
              {getApiErrorMessage(error, "تعذر تحميل تفاصيل اليخت")}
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
            {/* Header & Status Summary */}
            <div className="p-4 rounded-xl bg-muted/40 dark:bg-popover-dark/40 border border-sidebar/15 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <SaleTypeBadge saleType={sale.sale_type} />
                  <BoatSaleStatusBadge status={sale.status} />
                  {sale.negotiable && (
                    <span className="rounded-full px-2.5 py-0.5 text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                      قابل للتفاوض
                    </span>
                  )}
                </div>
                <p className="text-lg font-bold text-navy dark:text-coastal-white">
                  {sale.price.toLocaleString()} {sale.currency}
                </p>
              </div>

              <Button
                type="button"
                onClick={() => onOpenDecision(sale)}
                className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 cursor-pointer shrink-0"
              >
                <Gavel className="size-4" />
                <span>تغيير الحالة / اتخاذ قرار</span>
              </Button>
            </div>

            {sale.rejection_reason && (
              <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/30 flex items-start gap-2.5 text-destructive text-sm">
                <AlertTriangle className="size-4.5 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-bold text-xs">سبب الرفض:</span>
                  <p className="text-xs leading-relaxed">
                    {sale.rejection_reason}
                  </p>
                </div>
              </div>
            )}

            {/* Media & License Documents */}
            <BoatSaleImageGallery
              title={`صور اليخت (${sale.media?.length ?? 0})`}
              icon={Images}
              images={sale.media ?? []}
              altPrefix={`${sale.brand} ${sale.model}`}
              emptyMessage="لا توجد صور مرفقة"
            />

            <BoatSaleImageGallery
              title="مستندات وترخيص اليخت"
              icon={FileCheck2}
              images={sale.boat_license_images ?? []}
              altPrefix="رخصة اليخت"
              emptyMessage="لا توجد صور ترخيص مرفقة"
              headerRight={
                sale.boat_license_images_submitted ? (
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                    <CheckCircle2 className="size-3.5" />
                    <span>تم تقديم الترخيص</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-muted-foreground text-xs">
                    <XCircle className="size-3.5" />
                    <span>لم يتم التقديم</span>
                  </span>
                )
              }
            />

            {/* Specs & Owner Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <BoatSaleHullSection sale={sale} />
              <BoatSaleEngineSection sale={sale} />
              <BoatSaleConditionSection sale={sale} />
              <BoatSaleOwnerSection owner={sale.owner} />
            </div>

            <div className="flex items-center justify-end border-t border-sidebar/10 dark:border-white/10 pt-4">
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
