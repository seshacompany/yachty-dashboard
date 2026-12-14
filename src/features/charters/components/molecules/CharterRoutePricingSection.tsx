import { Compass } from "lucide-react";
import { DetailField } from "@/shared/components/DetailField";
import type { Charter } from "../../types/charters.types";

type Props = { charter: Charter };

export function CharterRoutePricingSection({ charter }: Props) {
  const routes = charter.routes ?? [];
  const crew = charter.crew ?? [];
  const deposit = charter.deposit_value != null
    ? charter.deposit_type === "percentage"
      ? `${charter.deposit_value}% (نسبة مئوية)`
      : `${charter.deposit_value.toLocaleString()} ${charter.currency}`
    : "—";

  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <Compass className="size-4" /><span>مسار الرحلة والطاقم والتسعير</span>
      </div>
      {charter.description && <p className="text-xs leading-relaxed text-sidebar/80 dark:text-white/80">{charter.description}</p>}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <DetailField label="السعر اليومي" value={`${charter.daily_price?.toLocaleString() ?? 0} ${charter.currency}`} valueClassName="font-bold text-sm" />
        <DetailField label="الحد الأدنى للإقامة" value={`${charter.minimum_stay_days ?? 1} أيام`} />
        <DetailField label="التأمين / العربون" value={deposit} />
        <DetailField label="الموقع" value={charter.location || "—"} />
        <DetailField label="ميناء الانطلاق" value={charter.departure_port || "—"} />
        <DetailField label="عدد أفراد الطاقم" value={`${charter.crew_count ?? crew.length} أفراد`} />
        <DetailField label="تفاصيل الإعاشة والضيافة" value={charter.catering_details || "—"} className="col-span-2 sm:col-span-3" />
        <DetailField label="حالة التأمين البحري" value={charter.insurance_status || "—"} className="col-span-2 sm:col-span-3" />
        {routes.length > 0 && <DetailField label="مسارات الرحلة" value={routes.join(" • ")} className="col-span-2 sm:col-span-3" />}
        {crew.length > 0 && <DetailField label="تشكيل الطاقم" value={crew.join(" • ")} className="col-span-2 sm:col-span-3" />}
      </div>
    </div>
  );
}
