import { useState } from "react";
import { CancellationsFilterBar } from "../components/molecules/CancellationsFilterBar";
import { CancellationsTable } from "../components/organisms/CancellationsTable";

export function CancellationsPage() {
  const [totalCount, setTotalCount] = useState<number | undefined>(undefined);

  return (
    <div className="w-full flex flex-col gap-6">
      <CancellationsFilterBar totalCount={totalCount} />
      <CancellationsTable onTotalChange={setTotalCount} />
    </div>
  );
}
