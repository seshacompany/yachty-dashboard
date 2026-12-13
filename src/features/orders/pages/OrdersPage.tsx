import { useState } from "react";
import { OrdersFilterBar } from "../components/molecules/OrdersFilterBar";
import { OrdersTable } from "../components/organisms/OrdersTable";

export function OrdersPage() {
  const [totalCount, setTotalCount] = useState<number | undefined>(undefined);

  return (
    <div className="w-full flex flex-col gap-6">
      <OrdersFilterBar totalCount={totalCount} />
      <OrdersTable onTotalChange={setTotalCount} />
    </div>
  );
}
