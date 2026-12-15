import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PaginationLayout } from "@/layouts/pagination/PaginationLayout";
import { TableLayout } from "@/layouts/table/TableLayout";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { UserIdSearchBar } from "../components/molecules/UserIdSearchBar";
import { EarningDetailsDialog } from "../components/organisms/EarningDetailsDialog";
import { EarningsTableRow } from "../components/organisms/EarningsTableRow";
import { EARNINGS_TABLE_HEADERS } from "../data/wallets.constants";
import { useUserWalletEarnings } from "../hooks/useUserWalletEarnings";
import type { WalletEarning } from "../types/wallets.types";

export function EarningsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const userId = searchParams.get("userId")?.trim() ?? "";
  const page = Number(searchParams.get("page")) || 1;
  const { data, isLoading, isError, error, refetch, isFetching } = useUserWalletEarnings(userId, page);
  const [selectedEarning, setSelectedEarning] = useState<WalletEarning | null>(null);
  const totalPages = data?.meta?.totalPages ?? 1;

  const setPage = (p: number) => setSearchParams((prev) => { const n = new URLSearchParams(prev); n.set("page", String(p)); return n; });

  return (
    <div dir="rtl" className="w-full flex flex-col gap-6">
      <h2 className="text-xl font-bold text-navy dark:text-coastal-white">أرباح العملاء (Earnings){data?.meta?.total !== undefined ? ` (${data.meta.total})` : ""}</h2>
      <UserIdSearchBar />
      {!userId ? (
        <div className="rounded-2xl border border-sidebar/15 dark:border-white/10 bg-card p-10 text-center text-sm text-muted-foreground">أدخل معرّف العميل لعرض الأرباح</div>
      ) : isError ? (
        <TableErrorState error={error} fallbackMessage="تعذر تحميل أرباح العميل" isFetching={isFetching} onRetry={() => refetch()} />
      ) : (
        <>
          <div className="w-full rounded-2xl border border-sidebar/20 dark:border-white/10 bg-card dark:bg-popover-dark/30 overflow-hidden shadow-xs">
            <TableLayout<WalletEarning> headers={EARNINGS_TABLE_HEADERS} data={data?.data ?? []} isLoading={isLoading} skeletonRows={6} emptyMessage="لا توجد أرباح مسجلة لهذا العميل">
              {(row, selected, setSelected) => (
                <EarningsTableRow key={row.id} earning={row} selected={selected} setSelected={setSelected} onRowClick={setSelectedEarning} />
              )}
            </TableLayout>
          </div>
          {totalPages > 1 && <PaginationLayout totalPages={totalPages} currentPage={page} onPageChange={setPage} />}
        </>
      )}
      <EarningDetailsDialog earning={selectedEarning} open={Boolean(selectedEarning)} onOpenChange={(o) => !o && setSelectedEarning(null)} />
    </div>
  );
}
