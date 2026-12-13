import { useState } from "react";
import { PaymentsFilterBar } from "../components/molecules/PaymentsFilterBar";
import { PaymentsTable } from "../components/organisms/PaymentsTable";

export function PaymentsPage() {
  const [totalCount, setTotalCount] = useState<number | undefined>(undefined);

  return (
    <div className="w-full flex flex-col gap-6">
      <PaymentsFilterBar totalCount={totalCount} />
      <PaymentsTable onTotalChange={setTotalCount} />
    </div>
  );
}
