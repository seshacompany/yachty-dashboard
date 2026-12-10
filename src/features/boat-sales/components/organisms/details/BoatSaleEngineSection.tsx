import { Gauge } from "lucide-react";
import type { BoatSaleItem } from "../../../types";
import { BoatSaleInfoRow } from "../../molecules/BoatSaleInfoRow";
import { BoatSaleSectionCard } from "../../molecules/BoatSaleSectionCard";

type BoatSaleEngineSectionProps = {
  sale: BoatSaleItem;
};

export function BoatSaleEngineSection({ sale }: BoatSaleEngineSectionProps) {
  return (
    <BoatSaleSectionCard title="المحرك والأداء" icon={Gauge}>
      <div className="flex flex-col">
        <BoatSaleInfoRow title="عدد المحركات" value={sale.engine_count ?? "—"} />
        <BoatSaleInfoRow
          title="قوة المحرك"
          value={
            sale.horsepower_per_engine
              ? `${sale.horsepower_per_engine} حصان`
              : "—"
          }
        />
        <BoatSaleInfoRow
          title="طراز المحرك"
          value={sale.engine_brand_model || "—"}
        />
        <BoatSaleInfoRow title="نوع الوقود" value={sale.fuel_type || "—"} />
        <BoatSaleInfoRow
          title="ساعات التشغيل"
          value={
            sale.engine_hours !== null && sale.engine_hours !== undefined
              ? `${sale.engine_hours} ساعة`
              : "—"
          }
        />
        <BoatSaleInfoRow
          title="سعة خزان الوقود"
          value={
            sale.fuel_tank_liters ? `${sale.fuel_tank_liters} لتر` : "—"
          }
        />
        <BoatSaleInfoRow
          title="سعة خزان المياه"
          value={
            sale.water_tank_liters ? `${sale.water_tank_liters} لتر` : "—"
          }
        />
        <BoatSaleInfoRow
          title="السرعة البحرية"
          value={
            sale.cruising_speed_knots
              ? `${sale.cruising_speed_knots} عقدة`
              : "—"
          }
        />
        <BoatSaleInfoRow
          title="السرعة القصوى"
          value={sale.max_speed_knots ? `${sale.max_speed_knots} عقدة` : "—"}
        />
      </div>
    </BoatSaleSectionCard>
  );
}
