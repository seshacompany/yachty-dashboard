import { MapPin } from "lucide-react";
import { formatDateToDDMMYYYY } from "@/lib/formatDate";
import type { BoatSaleItem } from "../../../types";
import { BoatSaleInfoRow } from "../../molecules/BoatSaleInfoRow";
import { BoatSaleSectionCard } from "../../molecules/BoatSaleSectionCard";

type BoatSaleConditionSectionProps = {
  sale: BoatSaleItem;
};

export function BoatSaleConditionSection({
  sale,
}: BoatSaleConditionSectionProps) {
  return (
    <BoatSaleSectionCard title="الحالة والتجهيزات والموقع" icon={MapPin}>
      <div className="flex flex-col">
        <BoatSaleInfoRow title="الموقع" value={sale.location || "—"} />
        <BoatSaleInfoRow title="الحالة العامة" value={sale.condition || "—"} />
        <BoatSaleInfoRow
          title="عدد الملاك السابقين"
          value={
            sale.previous_owners_count !== null &&
            sale.previous_owners_count !== undefined
              ? sale.previous_owners_count
              : "—"
          }
        />
        <BoatSaleInfoRow
          title="تاريخ آخر صيانة"
          value={
            sale.last_service_date
              ? formatDateToDDMMYYYY(sale.last_service_date)
              : "—"
          }
        />
      </div>

      {Array.isArray(sale.equipment_features) &&
        sale.equipment_features.length > 0 && (
          <div className="pt-2 border-t border-sidebar/10 dark:border-white/10 flex flex-col gap-2">
            <span className="text-xs text-sidebar/70 dark:text-white/60">
              التجهيزات والمميزات:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {sale.equipment_features.map((feature) => (
                <span
                  key={feature}
                  className="rounded-full px-2.5 py-0.5 text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        )}

      {sale.description && (
        <div className="pt-2 border-t border-sidebar/10 dark:border-white/10 flex flex-col gap-1">
          <span className="text-xs text-sidebar/70 dark:text-white/60">
            الوصف:
          </span>
          <p className="text-xs text-sidebar dark:text-white/90 leading-relaxed">
            {sale.description}
          </p>
        </div>
      )}
    </BoatSaleSectionCard>
  );
}
