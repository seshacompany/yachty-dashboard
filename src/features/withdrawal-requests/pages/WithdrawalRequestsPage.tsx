import { useState } from "react";
import { WithdrawalRequestsFilterBar } from "../components/molecules/WithdrawalRequestsFilterBar";
import { WithdrawalRequestsTable } from "../components/organisms/WithdrawalRequestsTable";

export function WithdrawalRequestsPage() {
  const [totalCount, setTotalCount] = useState<number | undefined>(undefined);

  return (
    <div className="w-full flex flex-col gap-6">
      <WithdrawalRequestsFilterBar totalCount={totalCount} />
      <WithdrawalRequestsTable onTotalChange={setTotalCount} />
    </div>
  );
}
