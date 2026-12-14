import { Ship } from "lucide-react";
import type { Charter } from "../../types/charters.types";

type CharterSpecsSectionProps = {
  charter: Charter;
};

export function CharterSpecsSection({ charter }: CharterSpecsSectionProps) {
  const features = charter.equipment_features ?? [];

  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <Ship className="size-4" />
        <span>مواصفات اليخت والمحركات</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">النوع والماركة</span>
          <span className="font-semibold text-sidebar dark:text-white">
            {charter.boat_type || "—"} • {charter.brand} {charter.model}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">سنة الصنع / الطول</span>
          <span className="font-semibold text-sidebar dark:text-white">
            {charter.year_built || "—"} • {charter.length_ft ?? "—"} قدم
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">السعة (نهار / مبيت)</span>
          <span className="font-semibold text-sidebar dark:text-white">
            {charter.max_passengers_day ?? 0} نهار /{" "}
            {charter.max_passengers_overnight ?? 0} مبيت
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">المحركات والقوة</span>
          <span className="font-medium text-sidebar dark:text-white">
            {charter.engine_count ?? 0} × {charter.horsepower_per_engine ?? 0} HP
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">السرعة (إبحار / قصوى)</span>
          <span className="font-medium text-sidebar dark:text-white">
            {charter.cruising_speed_knots ?? 0} / {charter.max_speed_knots ?? 0}{" "}
            عقدة
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-muted-foreground">الكبائن / الأسرّة / الحمامات</span>
          <span className="font-medium text-sidebar dark:text-white">
            {charter.cabins ?? 0} كبائن • {charter.berths ?? 0} أسرّة •{" "}
            {charter.heads ?? 0} حمام
          </span>
        </div>
      </div>

      {features.length > 0 && (
        <div className="flex flex-col gap-1.5 pt-1 border-t border-sidebar/10 dark:border-white/10">
          <span className="text-xs text-muted-foreground">التجهيزات والمرافق</span>
          <div className="flex flex-wrap gap-1.5">
            {features.map((feature) => (
              <span
                key={feature}
                className="rounded-full bg-primary/10 text-primary border border-primary/20 px-2.5 py-0.5 text-[11px] font-medium"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
