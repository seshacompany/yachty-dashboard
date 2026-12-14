import { useState } from "react";
import { PayoutsFilterBar } from "../components/molecules/PayoutsFilterBar";
import { PayoutsTable } from "../components/organisms/PayoutsTable";

export function PayoutsPage() {
  const [totalCount, setTotalCount] = useState<number | undefined>(undefined);

  return (
    <div className="w-full flex flex-col gap-6">
      <PayoutsFilterBar totalCount={totalCount} />
      <PayoutsTable onTotalChange={setTotalCount} />
    </div>
  );
}
