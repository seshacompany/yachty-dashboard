import { useState } from "react";
import { PayoutDestinationsFilterBar } from "../components/molecules/PayoutDestinationsFilterBar";
import { PayoutDestinationsTable } from "../components/organisms/PayoutDestinationsTable";

export function PayoutDestinationsPage() {
  const [totalCount, setTotalCount] = useState<number | undefined>(undefined);

  return (
    <div className="w-full flex flex-col gap-6">
      <PayoutDestinationsFilterBar totalCount={totalCount} />
      <PayoutDestinationsTable onTotalChange={setTotalCount} />
    </div>
  );
}
