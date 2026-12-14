import { useState } from "react";
import { ChartersFilterBar } from "../components/molecules/ChartersFilterBar";
import { ChartersTable } from "../components/organisms/ChartersTable";

export function ChartersPage() {
  const [totalCount, setTotalCount] = useState<number | undefined>(undefined);

  return (
    <div className="w-full flex flex-col gap-6">
      <ChartersFilterBar totalCount={totalCount} />
      <ChartersTable onTotalChange={setTotalCount} />
    </div>
  );
}
