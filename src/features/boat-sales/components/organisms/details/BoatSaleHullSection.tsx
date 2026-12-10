import { Anchor } from "lucide-react";
import type { BoatSaleItem } from "../../../types";
import { BoatSaleInfoRow } from "../../molecules/BoatSaleInfoRow";
import { BoatSaleSectionCard } from "../../molecules/BoatSaleSectionCard";

type BoatSaleHullSectionProps = {
  sale: BoatSaleItem;
};

export function BoatSaleHullSection({ sale }: BoatSaleHullSectionProps) {
  return (
    <BoatSaleSectionCard title="الهيكل والأبعاد" icon={Anchor}>
      <div className="flex flex-col">
        <BoatSaleInfoRow title="نوع المركب" value={sale.boat_type || "—"} />
        <BoatSaleInfoRow title="سنة الصنع" value={sale.year_built ?? "—"} />
        <BoatSaleInfoRow
          title="حوض البناء"
          value={sale.builder_shipyard || "—"}
        />
        <BoatSaleInfoRow
          title="الطول"
          value={sale.length_ft ? `${sale.length_ft} قدم` : "—"}
        />
        <BoatSaleInfoRow
          title="العرض (Beam)"
          value={sale.beam_ft ? `${sale.beam_ft} قدم` : "—"}
        />
        <BoatSaleInfoRow
          title="الغاطس (Draft)"
          value={sale.draft_ft ? `${sale.draft_ft} قدم` : "—"}
        />
        <BoatSaleInfoRow
          title="مادة الهيكل"
          value={sale.hull_material || "—"}
        />
        <BoatSaleInfoRow
          title="رقم تعريف الهيكل (HIN)"
          value={
            sale.hull_id_number ? (
              <span className="font-mono text-xs" dir="ltr">
                {sale.hull_id_number}
              </span>
            ) : (
              "—"
            )
          }
        />
        <BoatSaleInfoRow
          title="أقصى عدد للركاب"
          value={sale.max_passengers ?? "—"}
        />
        <BoatSaleInfoRow title="الكبائن" value={sale.cabins ?? "—"} />
        <BoatSaleInfoRow title="الأسرّة (Berths)" value={sale.berths ?? "—"} />
        <BoatSaleInfoRow title="دورات المياه" value={sale.heads ?? "—"} />
      </div>
    </BoatSaleSectionCard>
  );
}
