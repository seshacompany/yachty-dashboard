import { AlertTriangle, CheckCircle2, Compass, FileCheck2, Gavel, Images, XCircle } from "lucide-react";
import { DialogStateView } from "@/shared/components/DialogStateView";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui/dialog";
import { useCharterDetails } from "../../hooks/useCharterDetails";
import type { Charter } from "../../types/charters.types";
import { CharterStatusBadge } from "../atoms/CharterStatusBadge";
import { CharterMediaSection } from "../molecules/CharterMediaSection";
import { CharterOwnerSection } from "../molecules/CharterOwnerSection";
import { CharterRoutePricingSection } from "../molecules/CharterRoutePricingSection";
import { CharterSpecsSection } from "../molecules/CharterSpecsSection";

type Props = {
  charterId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenDecision: (charter: Charter) => void;
};

export function CharterDetailsDialog({ charterId, open, onOpenChange, onOpenDecision }: Props) {
  const { data, isLoading, isError, error, refetch, isFetching } = useCharterDetails(charterId, open);
  const charter = data?.data;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="max-w-4xl max-h-[90vh] overflow-y-auto bg-popover dark:bg-card-dark text-sidebar dark:text-white p-6 rounded-2xl">
        <DialogHeader className="border-b border-sidebar/10 dark:border-white/10 pb-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2 text-sidebar dark:text-white">
            <Compass className="size-5 text-primary" /><span>{charter ? `${charter.brand} ${charter.model}` : "تفاصيل الرحلة البحرية"}</span>
          </DialogTitle>
          <DialogDescription className="sr-only">التفاصيل الكاملة للرحلة البحرية</DialogDescription>
        </DialogHeader>

        {isLoading || isError || !charter ? (
          <DialogStateView isLoading={isLoading} isError={isError || !charter} error={error} fallbackMessage="تعذر تحميل تفاصيل الرحلة البحرية" isFetching={isFetching} onRetry={() => refetch()} />
        ) : (
          <div className="flex flex-col gap-5 pt-2">
            <div className="p-4 rounded-xl bg-muted/40 dark:bg-popover-dark/40 border border-sidebar/15 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <CharterStatusBadge status={charter.status} />
                <span className="text-lg font-bold text-navy dark:text-coastal-white">{charter.daily_price?.toLocaleString() ?? 0} {charter.currency} / يوم</span>
              </div>
              <Button type="button" onClick={() => onOpenDecision(charter)} className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 cursor-pointer">
                <Gavel className="size-4" /><span>اتخاذ قرار</span>
              </Button>
            </div>
            {charter.rejection_reason && (
              <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/30 flex items-start gap-2.5 text-destructive text-xs">
                <AlertTriangle className="size-4 shrink-0 mt-0.5" /><div><span className="font-bold">سبب الرفض / الإيقاف: </span>{charter.rejection_reason}</div>
              </div>
            )}
            <CharterMediaSection title={`صور اليخت (${charter.media?.length ?? 0})`} icon={Images} files={charter.media ?? []} altPrefix={`${charter.brand} ${charter.model}`} emptyMessage="لا توجد صور مرفقة" />
            <CharterMediaSection
              title="مستندات وترخيص اليخت"
              icon={FileCheck2}
              files={charter.boat_license_images ?? []}
              altPrefix="ترخيص اليخت"
              emptyMessage="لا توجد صور ترخيص مرفقة"
              headerRight={charter.boat_license_images_submitted ? <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-semibold"><CheckCircle2 className="size-3.5" /><span>تم تقديم الترخيص</span></span> : <span className="inline-flex items-center gap-1 text-muted-foreground text-xs"><XCircle className="size-3.5" /><span>لم يتم التقديم</span></span>}
            />
            <CharterSpecsSection charter={charter} />
            <CharterRoutePricingSection charter={charter} />
            <CharterOwnerSection owner={charter.owner} ownerUserId={charter.owner_user_id} />
            <div className="flex items-center justify-end border-t border-sidebar/10 dark:border-white/10 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="px-6 cursor-pointer">إغلاق</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
