import { useState } from "react";
import { BoatSalesFilterBar } from "../components/organisms/BoatSalesFilterBar";
import { BoatSalesTable } from "../components/organisms/BoatSalesTable";

export function BoatSalesPage() {
  const [totalCount, setTotalCount] = useState<number | undefined>(undefined);

  return (
    <div className="w-full flex flex-col gap-6">
      <BoatSalesFilterBar totalCount={totalCount} />
      <BoatSalesTable onTotalChange={setTotalCount} />
    </div>
  );
}
