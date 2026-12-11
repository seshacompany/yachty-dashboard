import { useState } from "react";
import { MarketplaceFilterBar } from "../components/molecules/MarketplaceFilterBar";
import { MarketplaceTable } from "../components/organisms/MarketplaceTable";

export function MarketplaceDirectPage() {
  const [totalCount, setTotalCount] = useState<number | undefined>(undefined);

  return (
    <div className="w-full flex flex-col gap-6">
      <MarketplaceFilterBar totalCount={totalCount} />
      <MarketplaceTable onTotalChange={setTotalCount} />
    </div>
  );
}
