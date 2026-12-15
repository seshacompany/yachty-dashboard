import { useState } from "react";
import { ListingSubscriptionsFilterBar } from "../components/molecules/ListingSubscriptionsFilterBar";
import { ListingSubscriptionsTable } from "../components/organisms/ListingSubscriptionsTable";

export function ListingSubscriptionsPage() {
  const [totalCount, setTotalCount] = useState<number | undefined>(undefined);

  return (
    <div className="w-full flex flex-col gap-6">
      <ListingSubscriptionsFilterBar totalCount={totalCount} />
      <ListingSubscriptionsTable onTotalChange={setTotalCount} />
    </div>
  );
}
