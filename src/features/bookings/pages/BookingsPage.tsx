import { useState } from "react";
import { BookingsFilterBar } from "../components/molecules/BookingsFilterBar";
import { BookingsTable } from "../components/organisms/BookingsTable";

export function BookingsPage() {
  const [totalCount, setTotalCount] = useState<number | undefined>(undefined);

  return (
    <div className="w-full flex flex-col gap-6">
      <BookingsFilterBar totalCount={totalCount} />
      <BookingsTable onTotalChange={setTotalCount} />
    </div>
  );
}
