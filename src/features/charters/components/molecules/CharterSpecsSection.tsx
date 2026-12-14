import { Ship } from "lucide-react";
import { DetailField } from "@/shared/components/DetailField";
import type { Charter } from "../../types/charters.types";

type CharterSpecsSectionProps = { charter: Charter };

export function CharterSpecsSection({ charter }: CharterSpecsSectionProps) {
  const features = charter.equipment_features ?? [];

  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <Ship className="size-4" /><span>مواصفات اليخت والمحركات</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <DetailField label="النوع والماركة" value={`${charter.boat_type || "—"} • ${charter.brand} ${charter.model}`} valueClassName="font-semibold" />
        <DetailField label="سنة الصنع / الطول" value={`${charter.year_built || "—"} • ${charter.length_ft ?? "—"} قدم`} />
        <DetailField label="السعة (نهار / مبيت)" value={`${charter.max_passengers_day ?? 0} نهار / ${charter.max_passengers_overnight ?? 0} مبيت`} />
        <DetailField label="المحركات والقوة" value={`${charter.engine_count ?? 0} × ${charter.horsepower_per_engine ?? 0} HP`} />
        <DetailField label="السرعة (إبحار / قصوى)" value={`${charter.cruising_speed_knots ?? 0} / ${charter.max_speed_knots ?? 0} عقدة`} />
        <DetailField label="الكبائن / الأسرّة / الحمامات" value={`${charter.cabins ?? 0} كبائن • ${charter.berths ?? 0} أسرّة • ${charter.heads ?? 0} حمام`} />
      </div>
      {features.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-sidebar/10 dark:border-white/10">
          {features.map((f) => (
            <span key={f} className="rounded-full bg-primary/10 text-primary border border-primary/20 px-2.5 py-0.5 text-[11px] font-medium">{f}</span>
          ))}
        </div>
      )}
    </div>
  );
}
