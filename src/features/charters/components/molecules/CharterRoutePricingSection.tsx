import { Compass } from "lucide-react";
import type { Charter } from "../../types/charters.types";

type CharterRoutePricingSectionProps = {
  charter: Charter;
};

export function CharterRoutePricingSection({
  charter,
}: CharterRoutePricingSectionProps) {
  const routes = charter.routes ?? [];
  const crew = charter.crew ?? [];
  const depositDisplay =
    charter.deposit_value != null
      ? charter.deposit_type === "percentage"
        ? `${charter.deposit_value}% (نسبة مئوية)`
        : `${charter.deposit_value.toLocaleString()} ${charter.currency}`
      : "—";

  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <Compass className="size-4" />
        <span>مسار الرحلة والطاقم والتسعير</span>
      </div>

      {charter.description && (
        <p className="text-xs leading-relaxed text-sidebar/80 dark:text-white/80">
          {charter.description}
        </p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">السعر اليومي</span>
          <span className="font-bold text-navy dark:text-coastal-white text-sm">
            {charter.daily_price?.toLocaleString() ?? 0} {charter.currency}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">الحد الأدنى للإقامة</span>
          <span className="font-semibold text-sidebar dark:text-white">
            {charter.minimum_stay_days ?? 1} أيام
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">التأمين / العربون</span>
          <span className="font-semibold text-sidebar dark:text-white">
            {depositDisplay}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">الموقع</span>
          <span className="font-medium text-sidebar dark:text-white">
            {charter.location || "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">ميناء الانطلاق</span>
          <span className="font-medium text-sidebar dark:text-white">
            {charter.departure_port || "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">عدد أفراد الطاقم</span>
          <span className="font-medium text-sidebar dark:text-white">
            {charter.crew_count ?? crew.length} أفراد
          </span>
        </div>

        <div className="flex flex-col gap-0.5 sm:col-span-3">
          <span className="text-muted-foreground">تفاصيل الإعاشة والضيافة</span>
          <span className="font-medium text-sidebar dark:text-white">
            {charter.catering_details || "—"}
          </span>
        </div>

        <div className="flex flex-col gap-0.5 sm:col-span-3">
          <span className="text-muted-foreground">حالة التأمين البحري</span>
          <span className="font-medium text-sidebar dark:text-white">
            {charter.insurance_status || "—"}
          </span>
        </div>
      </div>

      {(routes.length > 0 || crew.length > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-sidebar/10 dark:border-white/10 text-xs">
          {routes.length > 0 && (
            <div className="flex flex-col gap-1">
              <span className="text-muted-foreground">مسارات الرحلة</span>
              <div className="flex flex-wrap gap-1.5">
                {routes.map((route) => (
                  <span
                    key={route}
                    className="rounded-md bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-200 px-2 py-0.5 text-[11px] font-medium"
                  >
                    {route}
                  </span>
                ))}
              </div>
            </div>
          )}

          {crew.length > 0 && (
            <div className="flex flex-col gap-1">
              <span className="text-muted-foreground">تشكيل الطاقم</span>
              <div className="flex flex-wrap gap-1.5">
                {crew.map((member) => (
                  <span
                    key={member}
                    className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-sidebar dark:text-white"
                  >
                    {member}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
